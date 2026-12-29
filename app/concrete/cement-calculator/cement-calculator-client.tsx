// app/concrete/cement-calculator/cement-calculator-client.tsx
"use client";

import { useId, useMemo, useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Package,
  RefreshCw,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";
type Application = "concrete" | "mortar" | "volume";

type Props = {
  initialApplication: string;
  initialLength: string;
  initialWidth: string;
  initialThickness: string;
  initialArea: string;
  initialVolume: string;
  initialCount: string;
  initialMix: string;
  initialWaste: string;
  initialUnit: string;
};

type Result = {
  wetPerPour: number; // ft³ or m³
  totalWet: number;
  wetWithWaste: number;
  dryFactor: number;
  dryVolume: number;
  cementVolume: number; // ft³ or m³
  cementKg: number; // metric only
  cementBags: number; // raw (not rounded)
  cementBagsCeil: number; // rounded up
  cementWeightKg: number;
  cementWeightLb: number;
  sandVolume: number;
  sandWeightKg: number;
  sandWeightLb: number;
  aggregateVolume: number; // 0 if mortar
  aggregateWeightKg: number;
  aggregateWeightLb: number;
  mixLabel: string;
  mixParts: { cement: number; sand: number; aggregate: number; total: number };
  bagWeightKg: number;
  bagWeightLb: number;
  steps: string[];
};

const MIX_CONCRETE = {
  "1:1:2": { cement: 1, sand: 1, aggregate: 2, label: "1 : 1 : 2 (M25)" },
  "1:1.5:3": {
    cement: 1,
    sand: 1.5,
    aggregate: 3,
    label: "1 : 1.5 : 3 (M20)",
  },
  "1:2:3": { cement: 1, sand: 2, aggregate: 3, label: "1 : 2 : 3 (M15)" },
  "1:2:4": { cement: 1, sand: 2, aggregate: 4, label: "1 : 2 : 4 (M10)" },
  "1:3:6": { cement: 1, sand: 3, aggregate: 6, label: "1 : 3 : 6 (M7.5)" },
} as const;

const MIX_MORTAR = {
  "1:3": { cement: 1, sand: 3, label: "1 : 3 (rich mortar / plaster)" },
  "1:4": { cement: 1, sand: 4, label: "1 : 4 (standard plaster)" },
  "1:5": { cement: 1, sand: 5, label: "1 : 5 (external plaster / brick)" },
  "1:6": { cement: 1, sand: 6, label: "1 : 6 (light brick mortar)" },
} as const;

type ConcreteMixKey = keyof typeof MIX_CONCRETE;
type MortarMixKey = keyof typeof MIX_MORTAR;

const DEFAULT_CONCRETE_MIX: ConcreteMixKey = "1:2:3";
const DEFAULT_MORTAR_MIX: MortarMixKey = "1:4";

const DRY_FACTOR_CONCRETE = 1.54;
const DRY_FACTOR_MORTAR = 1.33;

const CEMENT_DENSITY_KG_M3 = 1440;
const CEMENT_BAG_LB = 94;
const CEMENT_BAG_KG = 50;

const SAND_DENSITY_LB_FT3 = 100;
const SAND_DENSITY_KG_M3 = 1600;
const AGG_DENSITY_LB_FT3 = 100;
const AGG_DENSITY_KG_M3 = 1600;

const LB_PER_KG = 2.20462;
const KG_PER_LB = 0.453592;

const MAX_DIMENSION = 100000;
const MAX_COUNT = 200;

function parsePositive(value: string): number | null {
  if (!value.trim()) return null;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 && n <= MAX_DIMENSION ? n : null;
}

function parseCount(value: string, fallback = 1): number | null {
  if (!value.trim()) return fallback;
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= MAX_COUNT ? n : null;
}

function parseWaste(value: string): number | null {
  if (!value.trim()) return 0;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 && n <= 100 ? n : null;
}

function isConcreteMix(v: string): v is ConcreteMixKey {
  return Object.prototype.hasOwnProperty.call(MIX_CONCRETE, v);
}

function isMortarMix(v: string): v is MortarMixKey {
  return Object.prototype.hasOwnProperty.call(MIX_MORTAR, v);
}

function formatNumber(value: number, decimals = 2) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
  }).format(value);
}

function calculate(
  application: Application,
  lengthRaw: string,
  widthRaw: string,
  thicknessRaw: string,
  areaRaw: string,
  volumeRaw: string,
  countRaw: string,
  concreteMixRaw: string,
  mortarMixRaw: string,
  wasteRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const count = parseCount(countRaw, 1);
  const waste = parseWaste(wasteRaw);

  if (count === null) {
    return { error: "Number of identical pours must be between 1 and 200." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }

  const isImperial = unit === "imperial";
  const baseUnit = isImperial ? "ft³" : "m³";
  const dimUnit = isImperial ? "ft" : "m";
  const thickUnit = isImperial ? "in" : "cm";
  const steps: string[] = [];

  let wetPerPour: number;
  let dryFactor: number;
  let mixLabel: string;
  let mixParts: {
    cement: number;
    sand: number;
    aggregate: number;
    total: number;
  };

  if (application === "concrete" || application === "volume") {
    const mixKey: ConcreteMixKey = isConcreteMix(concreteMixRaw)
      ? concreteMixRaw
      : DEFAULT_CONCRETE_MIX;
    const mix = MIX_CONCRETE[mixKey];
    mixLabel = mix.label;
    mixParts = {
      cement: mix.cement,
      sand: mix.sand,
      aggregate: mix.aggregate,
      total: mix.cement + mix.sand + mix.aggregate,
    };
    dryFactor = DRY_FACTOR_CONCRETE;

    if (application === "concrete") {
      const L = parsePositive(lengthRaw);
      const W = parsePositive(widthRaw);
      const T = parsePositive(thicknessRaw);
      if (L === null || W === null || T === null) {
        return {
          error: "Enter a length, width, and thickness greater than zero.",
        };
      }
      const tDim = isImperial ? T / 12 : T / 100;
      wetPerPour = L * W * tDim;
      steps.push(
        `Thickness: ${formatNumber(T)} ${thickUnit} = ${formatNumber(tDim, 4)} ${dimUnit}.`,
      );
      steps.push(
        `Wet volume per pour: ${formatNumber(L)} × ${formatNumber(W)} × ${formatNumber(tDim, 4)} = ${formatNumber(wetPerPour, 3)} ${baseUnit}.`,
      );
    } else {
      const V = parsePositive(volumeRaw);
      if (V === null) {
        return {
          error: `Enter a wet volume greater than zero (in ${isImperial ? "yd³" : "m³"}).`,
        };
      }
      wetPerPour = isImperial ? V * 27 : V;
      steps.push(
        `Entered volume per pour: ${formatNumber(V, 3)} ${isImperial ? "yd³" : "m³"} = ${formatNumber(wetPerPour, 3)} ${baseUnit}.`,
      );
    }
  } else {
    const mixKey: MortarMixKey = isMortarMix(mortarMixRaw)
      ? mortarMixRaw
      : DEFAULT_MORTAR_MIX;
    const mix = MIX_MORTAR[mixKey];
    mixLabel = mix.label;
    mixParts = {
      cement: mix.cement,
      sand: mix.sand,
      aggregate: 0,
      total: mix.cement + mix.sand,
    };
    dryFactor = DRY_FACTOR_MORTAR;

    const A = parsePositive(areaRaw);
    const T = parsePositive(thicknessRaw);
    if (A === null || T === null) {
      return {
        error: "Enter an area and thickness greater than zero.",
      };
    }
    const tDim = isImperial ? T / 12 : T / 100;
    wetPerPour = A * tDim;
    steps.push(
      `Thickness: ${formatNumber(T)} ${thickUnit} = ${formatNumber(tDim, 4)} ${dimUnit}.`,
    );
    steps.push(
      `Wet volume per area: ${formatNumber(A)} ${isImperial ? "ft²" : "m²"} × ${formatNumber(tDim, 4)} ${dimUnit} = ${formatNumber(wetPerPour, 3)} ${baseUnit}.`,
    );
  }

  const totalWet = wetPerPour * count;
  if (!Number.isFinite(totalWet) || totalWet <= 0) {
    return {
      error: "These inputs produce an invalid volume. Check your measurements.",
    };
  }

  const wetWithWaste = totalWet * (1 + waste / 100);
  const dryVolume = wetWithWaste * dryFactor;

  const cementVolume = (dryVolume * mixParts.cement) / mixParts.total;
  const sandVolume = (dryVolume * mixParts.sand) / mixParts.total;
  const aggregateVolume =
    mixParts.aggregate > 0
      ? (dryVolume * mixParts.aggregate) / mixParts.total
      : 0;

  let cementKg: number;
  let cementBags: number;
  let cementWeightKg: number;
  let cementWeightLb: number;
  let sandWeightKg: number;
  let sandWeightLb: number;
  let aggregateWeightKg: number;
  let aggregateWeightLb: number;
  let bagWeightKg: number;
  let bagWeightLb: number;

  if (isImperial) {
    cementBags = cementVolume;
    cementWeightLb = cementBags * CEMENT_BAG_LB;
    cementWeightKg = cementWeightLb * KG_PER_LB;
    cementKg = cementWeightKg;
    bagWeightLb = CEMENT_BAG_LB;
    bagWeightKg = CEMENT_BAG_LB * KG_PER_LB;

    sandWeightLb = sandVolume * SAND_DENSITY_LB_FT3;
    sandWeightKg = sandWeightLb * KG_PER_LB;
    aggregateWeightLb = aggregateVolume * AGG_DENSITY_LB_FT3;
    aggregateWeightKg = aggregateWeightLb * KG_PER_LB;
  } else {
    cementKg = cementVolume * CEMENT_DENSITY_KG_M3;
    cementBags = cementKg / CEMENT_BAG_KG;
    cementWeightKg = cementKg;
    cementWeightLb = cementKg * LB_PER_KG;
    bagWeightKg = CEMENT_BAG_KG;
    bagWeightLb = CEMENT_BAG_KG * LB_PER_KG;

    sandWeightKg = sandVolume * SAND_DENSITY_KG_M3;
    sandWeightLb = sandWeightKg * LB_PER_KG;
    aggregateWeightKg = aggregateVolume * AGG_DENSITY_KG_M3;
    aggregateWeightLb = aggregateWeightKg * LB_PER_KG;
  }

  const cementBagsCeil = Math.ceil(cementBags);

  steps.push(
    count > 1
      ? `Total wet volume for ${count} pours: ${formatNumber(wetPerPour, 3)} × ${count} = ${formatNumber(totalWet, 3)} ${baseUnit}.`
      : `Total wet volume: ${formatNumber(totalWet, 3)} ${baseUnit}.`,
  );
  steps.push(
    `With ${waste}% waste: ${formatNumber(totalWet, 3)} × ${formatNumber(1 + waste / 100, 3)} = ${formatNumber(wetWithWaste, 3)} ${baseUnit}.`,
  );
  steps.push(
    `Dry volume (×${dryFactor}): ${formatNumber(wetWithWaste, 3)} × ${dryFactor} = ${formatNumber(dryVolume, 3)} ${baseUnit}.`,
  );
  steps.push(`Mix ratio ${mixLabel} — total parts = ${mixParts.total}.`);
  steps.push(
    `Cement volume: ${formatNumber(dryVolume, 3)} × ${mixParts.cement}/${mixParts.total} = ${formatNumber(cementVolume, 3)} ${baseUnit}.`,
  );
  steps.push(
    isImperial
      ? `Cement bags (1 ft³ per 94 lb bag): ${formatNumber(cementVolume, 3)} = ${formatNumber(cementBags, 2)} bags → ${cementBagsCeil} bags rounded up.`
      : `Cement weight: ${formatNumber(cementVolume, 3)} × ${CEMENT_DENSITY_KG_M3} = ${formatNumber(cementKg, 1)} kg → ${formatNumber(cementBags, 2)} bags of 50 kg → ${cementBagsCeil} bags rounded up.`,
  );
  steps.push(
    `Sand volume: ${formatNumber(dryVolume, 3)} × ${mixParts.sand}/${mixParts.total} = ${formatNumber(sandVolume, 3)} ${baseUnit} (${formatNumber(isImperial ? sandWeightLb : sandWeightKg, 0)} ${isImperial ? "lb" : "kg"}).`,
  );
  if (aggregateVolume > 0) {
    steps.push(
      `Aggregate volume: ${formatNumber(dryVolume, 3)} × ${mixParts.aggregate}/${mixParts.total} = ${formatNumber(aggregateVolume, 3)} ${baseUnit} (${formatNumber(isImperial ? aggregateWeightLb : aggregateWeightKg, 0)} ${isImperial ? "lb" : "kg"}).`,
    );
  }

  return {
    result: {
      wetPerPour,
      totalWet,
      wetWithWaste,
      dryFactor,
      dryVolume,
      cementVolume,
      cementKg,
      cementBags,
      cementBagsCeil,
      cementWeightKg,
      cementWeightLb,
      sandVolume,
      sandWeightKg,
      sandWeightLb,
      aggregateVolume,
      aggregateWeightKg,
      aggregateWeightLb,
      mixLabel,
      mixParts,
      bagWeightKg,
      bagWeightLb,
      steps,
    },
  };
}

function convertValue(value: string, factor: number) {
  if (!value.trim()) return "";
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return "";
  return Number((parsed * factor).toFixed(6)).toString();
}

export default function CementCalculatorClient({
  initialApplication,
  initialLength,
  initialWidth,
  initialThickness,
  initialArea,
  initialVolume,
  initialCount,
  initialMix,
  initialWaste,
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const initialUnitTyped: UnitSystem =
    initialUnit === "metric" ? "metric" : "imperial";
  const initialApplicationTyped: Application =
    initialApplication === "mortar"
      ? "mortar"
      : initialApplication === "volume"
        ? "volume"
        : "concrete";

  const initialConcreteMix: ConcreteMixKey = isConcreteMix(initialMix)
    ? initialMix
    : DEFAULT_CONCRETE_MIX;
  const initialMortarMix: MortarMixKey = isMortarMix(initialMix)
    ? initialMix
    : DEFAULT_MORTAR_MIX;

  const [application, setApplication] =
    useState<Application>(initialApplicationTyped);
  const [length, setLength] = useState(initialLength);
  const [width, setWidth] = useState(initialWidth);
  const [thickness, setThickness] = useState(initialThickness);
  const [area, setArea] = useState(initialArea);
  const [volume, setVolume] = useState(initialVolume);
  const [count, setCount] = useState(initialCount || "1");
  const [concreteMix, setConcreteMix] =
    useState<ConcreteMixKey>(initialConcreteMix);
  const [mortarMix, setMortarMix] = useState<MortarMixKey>(initialMortarMix);
  const [waste, setWaste] = useState(initialWaste || "10");
  const [unit, setUnit] = useState<UnitSystem>(initialUnitTyped);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100";

  const isImperial = unit === "imperial";
  const dimUnit = isImperial ? "ft" : "m";
  const thickUnit = isImperial ? "in" : "cm";
  const areaUnit = isImperial ? "ft²" : "m²";
  const volumeUnit = isImperial ? "yd³" : "m³";
  const weightUnit = isImperial ? "lb" : "kg";

  const initialCalculation = useMemo(() => {
    const attempt = calculate(
      initialApplicationTyped,
      initialLength,
      initialWidth,
      initialThickness,
      initialArea,
      initialVolume,
      initialCount || "1",
      initialConcreteMix,
      initialMortarMix,
      initialWaste || "10",
      initialUnitTyped,
    );
    return "result" in attempt ? attempt.result : null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hasInitialInputs =
    initialApplicationTyped === "concrete"
      ? Boolean(initialLength && initialWidth && initialThickness)
      : initialApplicationTyped === "mortar"
        ? Boolean(initialArea && initialThickness)
        : Boolean(initialVolume);

  const [hasCalculated, setHasCalculated] = useState(
    Boolean(hasInitialInputs && initialCalculation),
  );
  const displayedResult = result ?? (hasCalculated ? initialCalculation : null);

  function createShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("app", application);
    if (application === "concrete") {
      if (length.trim()) url.searchParams.set("l", length.trim());
      if (width.trim()) url.searchParams.set("w", width.trim());
      if (thickness.trim()) url.searchParams.set("t", thickness.trim());
    } else if (application === "mortar") {
      if (area.trim()) url.searchParams.set("a", area.trim());
      if (thickness.trim()) url.searchParams.set("t", thickness.trim());
    } else {
      if (volume.trim()) url.searchParams.set("v", volume.trim());
    }
    url.searchParams.set("n", count.trim() || "1");
    url.searchParams.set(
      "m",
      application === "mortar" ? mortarMix : concreteMix,
    );
    url.searchParams.set("waste", waste.trim() || "0");
    url.searchParams.set("u", unit);
    return url;
  }

  function syncUrl() {
    const url = createShareUrl();
    router.replace(`${pathname}${url.search}`, { scroll: false });
  }

  function handleCalculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const attempt = calculate(
      application,
      length,
      width,
      thickness,
      area,
      volume,
      count,
      concreteMix,
      mortarMix,
      waste,
      unit,
    );

    if ("error" in attempt) {
      setError(attempt.error);
      setResult(null);
      setHasCalculated(false);
      return;
    }

    setError("");
    setResult(attempt.result);
    setHasCalculated(true);
    syncUrl();
  }

  function handleReset() {
    setApplication("concrete");
    setLength("");
    setWidth("");
    setThickness("");
    setArea("");
    setVolume("");
    setCount("1");
    setConcreteMix(DEFAULT_CONCRETE_MIX);
    setMortarMix(DEFAULT_MORTAR_MIX);
    setWaste("10");
    setError("");
    setResult(null);
    setHasCalculated(false);
    setCopied(false);
    router.replace(pathname, { scroll: false });
  }

  async function handleCopy() {
    try {
      const url = createShareUrl();
      await navigator.clipboard.writeText(url.toString());
      router.replace(`${pathname}${url.search}`, { scroll: false });
      setCopied(true);
      setError("");
    } catch {
      setCopied(false);
      setError(
        "Clipboard access was blocked. You can copy the URL from your browser address bar.",
      );
    }
  }

  function handleUnitChange(nextUnit: UnitSystem) {
    if (nextUnit === unit) return;
    const lengthFactor = unit === "imperial" ? 0.3048 : 1 / 0.3048;
    const thicknessFactor = unit === "imperial" ? 2.54 : 1 / 2.54;
    const areaFactor = lengthFactor * lengthFactor;
    const volumeFactor = unit === "imperial" ? 0.764555 : 1 / 0.764555;

    setLength((c) => convertValue(c, lengthFactor));
    setWidth((c) => convertValue(c, lengthFactor));
    setThickness((c) => convertValue(c, thicknessFactor));
    setArea((c) => convertValue(c, areaFactor));
    setVolume((c) => convertValue(c, volumeFactor));
    setUnit(nextUnit);
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
  }

  const activeMixLabel =
    application === "mortar"
      ? MIX_MORTAR[mortarMix].label
      : MIX_CONCRETE[concreteMix].label;

  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
      {/* INPUT PANEL */}
      <section
        aria-labelledby={`${id}-inputs`}
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:col-span-5"
      >
        <div className="mb-5 flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <h2
            id={`${id}-inputs`}
            className="flex items-center gap-2 text-lg font-bold text-slate-900"
          >
            <Package aria-hidden="true" className="h-5 w-5 text-red-700" />
            Cement Calculator Inputs
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
          >
            <RefreshCw aria-hidden="true" className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-4 flex gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800"
          >
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0"
            />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleCalculate} className="space-y-4">
          {/* Unit system */}
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-slate-800">
              Measurement system
            </legend>
            <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
              {(["imperial", "metric"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={unit === option}
                  onClick={() => handleUnitChange(option)}
                  className={`flex-1 rounded-md py-2 text-sm font-semibold ${
                    unit === option
                      ? "bg-white text-red-700 shadow-sm"
                      : "text-slate-600"
                  }`}
                >
                  {option === "imperial" ? "Imperial (ft)" : "Metric (m)"}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Application */}
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-slate-800">
              What are you making?
            </legend>
            <div className="grid grid-cols-3 gap-1.5">
              {(["concrete", "mortar", "volume"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={application === option}
                  onClick={() => {
                    setApplication(option);
                    setResult(null);
                    setHasCalculated(false);
                    setError("");
                    setCopied(false);
                  }}
                  className={`rounded-lg border px-2 py-2 text-center text-xs font-bold transition ${
                    application === option
                      ? "border-red-500 bg-red-50 text-red-800"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }`}
                >
                  {option === "concrete"
                    ? "Concrete"
                    : option === "mortar"
                      ? "Mortar / Plaster"
                      : "Direct volume"}
                </button>
              ))}
            </div>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Concrete uses cement : sand : aggregate. Mortar/plaster uses
              cement : sand. Direct volume accepts wet volume in yd³ or m³.
            </p>
          </fieldset>

          {/* Application-specific inputs */}
          {application === "concrete" && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor={`${id}-length`}
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Length ({dimUnit})
                  </label>
                  <input
                    id={`${id}-length`}
                    type="number"
                    min="0"
                    max={MAX_DIMENSION}
                    step="any"
                    inputMode="decimal"
                    required
                    value={length}
                    onChange={(e) => {
                      setLength(e.target.value);
                      setResult(null);
                      setHasCalculated(false);
                      setCopied(false);
                    }}
                    placeholder={isImperial ? "e.g. 10" : "e.g. 3"}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`${id}-width`}
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Width ({dimUnit})
                  </label>
                  <input
                    id={`${id}-width`}
                    type="number"
                    min="0"
                    max={MAX_DIMENSION}
                    step="any"
                    inputMode="decimal"
                    required
                    value={width}
                    onChange={(e) => {
                      setWidth(e.target.value);
                      setResult(null);
                      setHasCalculated(false);
                      setCopied(false);
                    }}
                    placeholder={isImperial ? "e.g. 10" : "e.g. 3"}
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor={`${id}-thickness`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Thickness ({thickUnit})
                </label>
                <input
                  id={`${id}-thickness`}
                  type="number"
                  min="0"
                  max={MAX_DIMENSION}
                  step="any"
                  inputMode="decimal"
                  required
                  value={thickness}
                  onChange={(e) => {
                    setThickness(e.target.value);
                    setResult(null);
                    setHasCalculated(false);
                    setCopied(false);
                  }}
                  placeholder={isImperial ? "e.g. 4" : "e.g. 10"}
                  className={inputClass}
                />
              </div>
            </>
          )}

          {application === "mortar" && (
            <>
              <div>
                <label
                  htmlFor={`${id}-area`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Wall / floor area ({areaUnit})
                </label>
                <input
                  id={`${id}-area`}
                  type="number"
                  min="0"
                  max={MAX_DIMENSION}
                  step="any"
                  inputMode="decimal"
                  required
                  value={area}
                  onChange={(e) => {
                    setArea(e.target.value);
                    setResult(null);
                    setHasCalculated(false);
                    setCopied(false);
                  }}
                  placeholder={isImperial ? "e.g. 100" : "e.g. 9.3"}
                  className={inputClass}
                />
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Measure area as wall length × height, or floor length × width.
                </p>
              </div>
              <div>
                <label
                  htmlFor={`${id}-thickness`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Plaster / screed thickness ({thickUnit})
                </label>
                <input
                  id={`${id}-thickness`}
                  type="number"
                  min="0"
                  max={MAX_DIMENSION}
                  step="any"
                  inputMode="decimal"
                  required
                  value={thickness}
                  onChange={(e) => {
                    setThickness(e.target.value);
                    setResult(null);
                    setHasCalculated(false);
                    setCopied(false);
                  }}
                  placeholder={isImperial ? "e.g. 0.5" : "e.g. 1.2"}
                  className={inputClass}
                />
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Typical: 3/8–1/2 in (10–12 mm) interior plaster, 1/2–5/8 in
                  (12–15 mm) exterior, 2 in (5 cm) screed.
                </p>
              </div>
            </>
          )}

          {application === "volume" && (
            <div>
              <label
                htmlFor={`${id}-volume`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Wet volume per pour ({volumeUnit})
              </label>
              <input
                id={`${id}-volume`}
                type="number"
                min="0"
                max={MAX_DIMENSION}
                step="any"
                inputMode="decimal"
                required
                value={volume}
                onChange={(e) => {
                  setVolume(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                  setCopied(false);
                }}
                placeholder={isImperial ? "e.g. 1.23" : "e.g. 0.94"}
                className={inputClass}
              />
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Wet volume of finished concrete. Assumes concrete mix
                (cement : sand : aggregate) below.
              </p>
            </div>
          )}

          {/* Count */}
          <div>
            <label
              htmlFor={`${id}-count`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Number of identical pours
            </label>
            <input
              id={`${id}-count`}
              type="number"
              min="1"
              max={MAX_COUNT}
              step="1"
              inputMode="numeric"
              value={count}
              onChange={(e) => {
                setCount(e.target.value);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder="e.g. 1"
              className={inputClass}
            />
          </div>

          {/* Mix ratio */}
          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            aria-expanded={showAdvanced}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <span>Advanced Options (Mix Ratio &amp; Waste)</span>
            <span className="text-slate-500">{showAdvanced ? "Hide" : "Show"}</span>
          </button>

          {showAdvanced && (
            <div className="space-y-4">
          <div>
            <label
              htmlFor={`${id}-mix`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              {application === "mortar"
                ? "Mix ratio (cement : sand)"
                : "Mix ratio (cement : sand : aggregate)"}
            </label>
            {application === "mortar" ? (
              <select
                id={`${id}-mix`}
                value={mortarMix}
                onChange={(e) => {
                  setMortarMix(e.target.value as MortarMixKey);
                  setResult(null);
                  setHasCalculated(false);
                  setCopied(false);
                }}
                className={inputClass}
              >
                {Object.entries(MIX_MORTAR).map(([key, value]) => (
                  <option key={key} value={key}>
                    {value.label}
                  </option>
                ))}
              </select>
            ) : (
              <select
                id={`${id}-mix`}
                value={concreteMix}
                onChange={(e) => {
                  setConcreteMix(e.target.value as ConcreteMixKey);
                  setResult(null);
                  setHasCalculated(false);
                  setCopied(false);
                }}
                className={inputClass}
              >
                {Object.entries(MIX_CONCRETE).map(([key, value]) => (
                  <option key={key} value={key}>
                    {value.label}
                  </option>
                ))}
              </select>
            )}
            <p className="mt-1 text-xs leading-5 text-slate-500">
              {activeMixLabel} —{" "}
              {application === "mortar"
                ? "cement : sand"
                : "cement : sand : aggregate"}
              .
            </p>
          </div>

          {/* Waste */}
          <div>
            <label
              htmlFor={`${id}-waste`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Waste allowance (%)
            </label>
            <input
              id={`${id}-waste`}
              type="number"
              min="0"
              max="100"
              step="any"
              inputMode="decimal"
              value={waste}
              onChange={(e) => {
                setWaste(e.target.value);
                setResult(null);
                setHasCalculated(false);
              }}
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              5–10% for formed pours, 10–15% for plaster (losses + touch-ups).
            </p>
          </div>

            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <Package aria-hidden="true" className="h-5 w-5" />
            Calculate Cement Bags
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
          >
            {copied ? (
              <Check aria-hidden="true" className="h-4 w-4 text-green-700" />
            ) : (
              <Copy aria-hidden="true" className="h-4 w-4" />
            )}
            {copied ? "Share link copied" : "Copy shareable link"}
          </button>
        </form>
      </section>

      {/* RESULTS PANEL */}
      <section
        aria-labelledby={`${id}-results`}
        className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 shadow-sm sm:p-6 lg:col-span-7"
      >
        <div className="mb-4 flex items-center gap-2 border-b border-slate-200 pb-3">
          <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-red-700" />
          <h2 id={`${id}-results`} className="text-lg font-bold text-slate-900">
            Cement Calculation Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              {/* Primary cards */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Cement bags needed
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {displayedResult.cementBagsCeil}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {isImperial ? "94 lb bags" : "50 kg bags"} (rounded up ·{" "}
                    {formatNumber(displayedResult.cementBags, 2)} exact)
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Total cement weight
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(
                      isImperial
                        ? displayedResult.cementWeightLb
                        : displayedResult.cementWeightKg,
                      0,
                    )}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {weightUnit} — order weight
                  </p>
                </div>
              </div>

              {/* Detail table */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-900">
                  Mix details &amp; material breakdown
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Wet volume per pour</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.wetPerPour, 3)}{" "}
                      {isImperial ? "ft³" : "m³"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Total wet volume ({count} pour
                      {count === "1" ? "" : "s"})
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.totalWet, 3)}{" "}
                      {isImperial ? "ft³" : "m³"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">With {waste}% waste</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.wetWithWaste, 3)}{" "}
                      {isImperial ? "ft³" : "m³"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Dry volume (×{displayedResult.dryFactor})
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.dryVolume, 3)}{" "}
                      {isImperial ? "ft³" : "m³"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Mix ratio</dt>
                    <dd className="font-semibold text-slate-900">
                      {displayedResult.mixLabel}
                    </dd>
                  </div>
                  <div className="-mx-2 flex justify-between gap-3 rounded border-b border-slate-100 bg-red-50/60 px-2 pb-2 pt-1">
                    <dt className="font-semibold text-slate-800">
                      Cement bags
                    </dt>
                    <dd className="font-bold text-red-900">
                      {displayedResult.cementBagsCeil} bags
                      <span className="ml-1 text-xs font-normal text-slate-600">
                        (
                        {formatNumber(
                          isImperial
                            ? displayedResult.cementWeightLb
                            : displayedResult.cementWeightKg,
                          0,
                        )}{" "}
                        {weightUnit})
                      </span>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Sand</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.sandVolume, 3)}{" "}
                      {isImperial ? "ft³" : "m³"}
                      <span className="ml-1 text-xs font-normal text-slate-500">
                        (
                        {formatNumber(
                          isImperial
                            ? displayedResult.sandWeightLb
                            : displayedResult.sandWeightKg,
                          0,
                        )}{" "}
                        {weightUnit})
                      </span>
                    </dd>
                  </div>
                  {displayedResult.aggregateVolume > 0 && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-slate-600">Aggregate</dt>
                      <dd className="font-semibold text-slate-900">
                        {formatNumber(displayedResult.aggregateVolume, 3)}{" "}
                        {isImperial ? "ft³" : "m³"}
                        <span className="ml-1 text-xs font-normal text-slate-500">
                          (
                          {formatNumber(
                            isImperial
                              ? displayedResult.aggregateWeightLb
                              : displayedResult.aggregateWeightKg,
                            0,
                          )}{" "}
                          {weightUnit})
                        </span>
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              {/* Visual */}
              {/* Steps */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900">
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 text-red-700"
                  />
                  Calculation steps
                </h3>
                <ol className="space-y-2 text-sm leading-6 text-slate-700">
                  {displayedResult.steps.map((step, index) => (
                    <li key={`${index}-${step}`} className="flex gap-2">
                      <span className="font-bold text-red-700">
                        {index + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Disclaimer */}
              <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
                Estimate only. Dry volume factor assumed at{" "}
                {displayedResult.dryFactor} for{" "}
                {application === "mortar" ? "mortar/plaster" : "concrete"}.
                Imperial assumes 1 bag of cement = 94 lb ≈ 1 ft³. Metric assumes
                cement density ≈ 1,440 kg/m³ and 50 kg bags. Real cement
                quantities depend on moisture content of sand, brand of cement,
                and batching method. Confirm with your supplier before ordering.
                For mortar mixes, consider adding 15% waste for site losses.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Package
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your cement estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Choose your application (concrete, mortar, or volume), enter the
                dimensions, and pick a mix ratio to calculate cement bags.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}