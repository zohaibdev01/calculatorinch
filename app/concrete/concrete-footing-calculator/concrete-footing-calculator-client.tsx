// app/concrete/concrete-footing-calculator/concrete-footing-calculator-client.tsx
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
  Truck,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";
type Application = "pad" | "strip" | "volume";

type Props = {
  initialApplication: string;
  initialLength: string;
  initialWidth: string;
  initialDepth: string;
  initialCount: string;
  initialVolume: string;
  initialMix: string;
  initialWaste: string;
  initialUnit: string;
};

type Result = {
  // Volume
  volumePerFooting: number; // ft³ or m³
  totalVolume: number;      // ft³ or m³
  volumeWithWaste: number;  // ft³ or m³
  volumeYd3: number;        // cubic yards (imperial only, 0 for metric)

  // Bagged concrete (imperial) / 25 kg bags (metric)
  bags80lb: number;         // imperial only
  bags60lb: number;         // imperial only
  bags40lb: number;         // imperial only
  bags25kg: number;         // metric only

  // Mix materials (site mixing)
  dryFactor: number;
  dryVolume: number;
  cementVolume: number;
  cementKg: number;
  cementBags: number;
  cementBagsCeil: number;
  sandVolume: number;
  sandWeightKg: number;
  sandWeightLb: number;
  aggregateVolume: number;
  aggregateWeightKg: number;
  aggregateWeightLb: number;

  // Concrete total weight
  concreteWeightKg: number;
  concreteWeightLb: number;

  // Meta
  mixLabel: string;
  mixParts: { cement: number; sand: number; aggregate: number; total: number };
  bagWeightKg: number;
  bagWeightLb: number;
  steps: string[];
};

const MIX_CONCRETE = {
  "1:1:2":   { cement: 1, sand: 1,   aggregate: 2, label: "1 : 1 : 2 (M25)"   },
  "1:1.5:3": { cement: 1, sand: 1.5, aggregate: 3, label: "1 : 1.5 : 3 (M20)" },
  "1:2:3":   { cement: 1, sand: 2,   aggregate: 3, label: "1 : 2 : 3 (M15)"   },
  "1:2:4":   { cement: 1, sand: 2,   aggregate: 4, label: "1 : 2 : 4 (M10)"   },
  "1:3:6":   { cement: 1, sand: 3,   aggregate: 6, label: "1 : 3 : 6 (M7.5)"  },
} as const;

type ConcreteMixKey = keyof typeof MIX_CONCRETE;
const DEFAULT_CONCRETE_MIX: ConcreteMixKey = "1:2:3";

const DRY_FACTOR_CONCRETE = 1.54;
const CEMENT_DENSITY_KG_M3 = 1440;
const CEMENT_BAG_LB = 94;
const CEMENT_BAG_KG = 50;

const SAND_DENSITY_LB_FT3 = 100;
const SAND_DENSITY_KG_M3 = 1600;
const AGG_DENSITY_LB_FT3 = 100;
const AGG_DENSITY_KG_M3 = 1600;
const CONCRETE_DENSITY_LB_FT3 = 150;
const CONCRETE_DENSITY_KG_M3 = 2400;

const BAG_80LB_FT3 = 0.6;
const BAG_60LB_FT3 = 0.45;
const BAG_40LB_FT3 = 0.3;
const BAG_25KG_M3 = 0.0125;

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

function formatNumber(value: number, decimals = 2) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
  }).format(value);
}

function calculate(
  application: Application,
  lengthRaw: string,
  widthRaw: string,
  depthRaw: string,
  countRaw: string,
  volumeRaw: string,
  concreteMixRaw: string,
  wasteRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const waste = parseWaste(wasteRaw);
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }

  const count = parseCount(countRaw, 1);
  if (count === null) {
    return { error: "Number of identical footings must be between 1 and 200." };
  }

  const isImperial = unit === "imperial";
  const baseUnit = isImperial ? "ft³" : "m³";
  const dimUnit = isImperial ? "ft" : "m";
  const depthUnit = isImperial ? "in" : "cm";
  const steps: string[] = [];

  const mixKey: ConcreteMixKey = isConcreteMix(concreteMixRaw)
    ? concreteMixRaw
    : DEFAULT_CONCRETE_MIX;
  const mix = MIX_CONCRETE[mixKey];
  const mixLabel = mix.label;
  const mixParts = {
    cement: mix.cement,
    sand: mix.sand,
    aggregate: mix.aggregate,
    total: mix.cement + mix.sand + mix.aggregate,
  };

  let volumePerFooting: number;

  if (application === "pad" || application === "strip") {
    const L = parsePositive(lengthRaw);
    const W = parsePositive(widthRaw);
    const D = parsePositive(depthRaw);
    if (L === null || W === null || D === null) {
      return {
        error: "Enter a length, width, and depth greater than zero.",
      };
    }
    const dDim = isImperial ? D / 12 : D / 100;
    volumePerFooting = L * W * dDim;

    steps.push(
      `Depth: ${formatNumber(D)} ${depthUnit} = ${formatNumber(dDim, 4)} ${dimUnit}.`,
    );
    steps.push(
      `Wet volume per ${application === "pad" ? "pad" : "strip footing"}: ${formatNumber(L)} × ${formatNumber(W)} × ${formatNumber(dDim, 4)} = ${formatNumber(volumePerFooting, 3)} ${baseUnit}.`,
    );
  } else {
    const V = parsePositive(volumeRaw);
    if (V === null) {
      return {
        error: `Enter a concrete volume greater than zero (in ${isImperial ? "yd³" : "m³"}).`,
      };
    }
    volumePerFooting = isImperial ? V * 27 : V;
    steps.push(
      `Entered volume: ${formatNumber(V, 3)} ${isImperial ? "yd³" : "m³"} = ${formatNumber(volumePerFooting, 3)} ${baseUnit}.`,
    );
  }

  const effectiveCount = application === "volume" ? 1 : count;
  const totalVolume = volumePerFooting * effectiveCount;
  if (!Number.isFinite(totalVolume) || totalVolume <= 0) {
    return {
      error: "These inputs produce an invalid volume. Check your measurements.",
    };
  }

  const volumeWithWaste = totalVolume * (1 + waste / 100);
  const volumeYd3 = isImperial ? volumeWithWaste / 27 : 0;

  let bags80lb = 0;
  let bags60lb = 0;
  let bags40lb = 0;
  let bags25kg = 0;
  if (isImperial) {
    bags80lb = Math.ceil(volumeWithWaste / BAG_80LB_FT3);
    bags60lb = Math.ceil(volumeWithWaste / BAG_60LB_FT3);
    bags40lb = Math.ceil(volumeWithWaste / BAG_40LB_FT3);
  } else {
    bags25kg = Math.ceil(volumeWithWaste / BAG_25KG_M3);
  }

  const dryVolume = volumeWithWaste * DRY_FACTOR_CONCRETE;
  const cementVolume = (dryVolume * mixParts.cement) / mixParts.total;
  const sandVolume = (dryVolume * mixParts.sand) / mixParts.total;
  const aggregateVolume = (dryVolume * mixParts.aggregate) / mixParts.total;

  let cementKg: number;
  let cementBags: number;
  let sandWeightKg: number;
  let sandWeightLb: number;
  let aggregateWeightKg: number;
  let aggregateWeightLb: number;
  let bagWeightKg: number;
  let bagWeightLb: number;

  if (isImperial) {
    cementBags = cementVolume;
    cementKg = cementBags * CEMENT_BAG_LB * KG_PER_LB;
    sandWeightLb = sandVolume * SAND_DENSITY_LB_FT3;
    sandWeightKg = sandWeightLb * KG_PER_LB;
    aggregateWeightLb = aggregateVolume * AGG_DENSITY_LB_FT3;
    aggregateWeightKg = aggregateWeightLb * KG_PER_LB;
    bagWeightLb = CEMENT_BAG_LB;
    bagWeightKg = CEMENT_BAG_LB * KG_PER_LB;
  } else {
    cementKg = cementVolume * CEMENT_DENSITY_KG_M3;
    cementBags = cementKg / CEMENT_BAG_KG;
    sandWeightKg = sandVolume * SAND_DENSITY_KG_M3;
    sandWeightLb = sandWeightKg * LB_PER_KG;
    aggregateWeightKg = aggregateVolume * AGG_DENSITY_KG_M3;
    aggregateWeightLb = aggregateWeightKg * LB_PER_KG;
    bagWeightKg = CEMENT_BAG_KG;
    bagWeightLb = CEMENT_BAG_KG * LB_PER_KG;
  }

  const cementBagsCeil = Math.ceil(cementBags);

  const concreteWeightLb = isImperial
    ? volumeWithWaste * CONCRETE_DENSITY_LB_FT3
    : volumeWithWaste * CONCRETE_DENSITY_KG_M3 * LB_PER_KG;
  const concreteWeightKg = isImperial
    ? concreteWeightLb * KG_PER_LB
    : volumeWithWaste * CONCRETE_DENSITY_KG_M3;

  if (application !== "volume") {
    steps.push(
      effectiveCount > 1
        ? `Total wet volume for ${effectiveCount} footings: ${formatNumber(volumePerFooting, 3)} × ${effectiveCount} = ${formatNumber(totalVolume, 3)} ${baseUnit}.`
        : `Total wet volume: ${formatNumber(totalVolume, 3)} ${baseUnit}.`,
    );
  }
  steps.push(
    `With ${waste}% waste: ${formatNumber(totalVolume, 3)} × ${formatNumber(1 + waste / 100, 3)} = ${formatNumber(volumeWithWaste, 3)} ${baseUnit}.`,
  );
  if (isImperial) {
    steps.push(
      `Concrete volume in cubic yards: ${formatNumber(volumeWithWaste, 3)} ÷ 27 = ${formatNumber(volumeYd3, 3)} yd³ (ready-mix order).`,
    );
    steps.push(
      `Bagged concrete (80 lb): ${formatNumber(volumeWithWaste, 3)} ÷ ${BAG_80LB_FT3} = ${formatNumber(volumeWithWaste / BAG_80LB_FT3, 1)} bags → ${bags80lb} bags.`,
    );
  } else {
    steps.push(
      `Bagged concrete (25 kg): ${formatNumber(volumeWithWaste, 3)} ÷ ${BAG_25KG_M3} = ${formatNumber(volumeWithWaste / BAG_25KG_M3, 1)} bags → ${bags25kg} bags.`,
    );
  }
  steps.push(
    `Dry volume (×${DRY_FACTOR_CONCRETE}): ${formatNumber(volumeWithWaste, 3)} × ${DRY_FACTOR_CONCRETE} = ${formatNumber(dryVolume, 3)} ${baseUnit}.`,
  );
  steps.push(`Mix ratio ${mixLabel} — total parts = ${mixParts.total}.`);
  steps.push(
    `Cement volume: ${formatNumber(dryVolume, 3)} × ${mixParts.cement}/${mixParts.total} = ${formatNumber(cementVolume, 3)} ${baseUnit}.`,
  );
  steps.push(
    isImperial
      ? `Cement bags (1 ft³ per 94 lb bag): ${formatNumber(cementBags, 2)} → ${cementBagsCeil} bags rounded up.`
      : `Cement weight: ${formatNumber(cementVolume, 3)} × ${CEMENT_DENSITY_KG_M3} = ${formatNumber(cementKg, 1)} kg → ${formatNumber(cementBags, 2)} bags of 50 kg → ${cementBagsCeil} bags rounded up.`,
  );
  steps.push(
    `Sand volume: ${formatNumber(dryVolume, 3)} × ${mixParts.sand}/${mixParts.total} = ${formatNumber(sandVolume, 3)} ${baseUnit} (${formatNumber(isImperial ? sandWeightLb : sandWeightKg, 0)} ${isImperial ? "lb" : "kg"}).`,
  );
  steps.push(
    `Aggregate volume: ${formatNumber(dryVolume, 3)} × ${mixParts.aggregate}/${mixParts.total} = ${formatNumber(aggregateVolume, 3)} ${baseUnit} (${formatNumber(isImperial ? aggregateWeightLb : aggregateWeightKg, 0)} ${isImperial ? "lb" : "kg"}).`,
  );
  steps.push(
    `Total concrete weight: ${formatNumber(isImperial ? concreteWeightLb : concreteWeightKg, 0)} ${isImperial ? "lb" : "kg"}.`,
  );

  return {
    result: {
      volumePerFooting,
      totalVolume,
      volumeWithWaste,
      volumeYd3,
      bags80lb,
      bags60lb,
      bags40lb,
      bags25kg,
      dryFactor: DRY_FACTOR_CONCRETE,
      dryVolume,
      cementVolume,
      cementKg,
      cementBags,
      cementBagsCeil,
      sandVolume,
      sandWeightKg,
      sandWeightLb,
      aggregateVolume,
      aggregateWeightKg,
      aggregateWeightLb,
      concreteWeightKg,
      concreteWeightLb,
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

export default function ConcreteFootingCalculatorClient({
  initialApplication,
  initialLength,
  initialWidth,
  initialDepth,
  initialCount,
  initialVolume,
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
    initialApplication === "strip"
      ? "strip"
      : initialApplication === "volume"
        ? "volume"
        : "pad";
  const initialConcreteMix: ConcreteMixKey = isConcreteMix(initialMix)
    ? initialMix
    : DEFAULT_CONCRETE_MIX;
  const initialWasteNormalized = initialWaste || "10";
  const initialCountNormalized = initialCount || "1";

  const [application, setApplication] = useState<Application>(
    initialApplicationTyped,
  );
  const [length, setLength] = useState(initialLength);
  const [width, setWidth] = useState(initialWidth);
  const [depth, setDepth] = useState(initialDepth);
  const [count, setCount] = useState(initialCountNormalized);
  const [volume, setVolume] = useState(initialVolume);
  const [concreteMix, setConcreteMix] =
    useState<ConcreteMixKey>(initialConcreteMix);
  const [waste, setWaste] = useState(initialWasteNormalized);
  const [unit, setUnit] = useState<UnitSystem>(initialUnitTyped);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100";

  const isImperial = unit === "imperial";
  const dimUnit = isImperial ? "ft" : "m";
  const depthUnit = isImperial ? "in" : "cm";
  const volumeUnit = isImperial ? "yd³" : "m³";
  const weightUnit = isImperial ? "lb" : "kg";

  const initialCalculation = useMemo(() => {
    const attempt = calculate(
      initialApplicationTyped,
      initialLength,
      initialWidth,
      initialDepth,
      initialCountNormalized,
      initialVolume,
      initialConcreteMix,
      initialWasteNormalized,
      initialUnitTyped,
    );
    return "result" in attempt ? attempt.result : null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hasInitialInputs =
    initialApplicationTyped === "volume"
      ? Boolean(initialVolume)
      : Boolean(initialLength && initialWidth && initialDepth);

  const [hasCalculated, setHasCalculated] = useState(
    Boolean(hasInitialInputs && initialCalculation),
  );
  const displayedResult = result ?? (hasCalculated ? initialCalculation : null);

  function createShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("app", application);
    if (application === "volume") {
      if (volume.trim()) url.searchParams.set("v", volume.trim());
    } else {
      if (length.trim()) url.searchParams.set("l", length.trim());
      if (width.trim()) url.searchParams.set("w", width.trim());
      if (depth.trim()) url.searchParams.set("d", depth.trim());
    }
    url.searchParams.set("n", count.trim() || "1");
    url.searchParams.set("m", concreteMix);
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
      depth,
      count,
      volume,
      concreteMix,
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
    setApplication("pad");
    setLength("");
    setWidth("");
    setDepth("");
    setCount("1");
    setVolume("");
    setConcreteMix(DEFAULT_CONCRETE_MIX);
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
    const depthFactor = unit === "imperial" ? 2.54 : 1 / 2.54;
    const volumeFactor = unit === "imperial" ? 0.764555 : 1 / 0.764555;

    setLength((c) => convertValue(c, lengthFactor));
    setWidth((c) => convertValue(c, lengthFactor));
    setDepth((c) => convertValue(c, depthFactor));
    setVolume((c) => convertValue(c, volumeFactor));
    setUnit(nextUnit);
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
  }

  const activeMixLabel = MIX_CONCRETE[concreteMix].label;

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
            Footing Calculator Inputs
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

          {/* Footing type */}
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-slate-800">
              Footing type
            </legend>
            <div className="grid grid-cols-3 gap-1.5">
              {(["pad", "strip", "volume"] as const).map((option) => (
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
                  {option === "pad"
                    ? "Pad / Isolated"
                    : option === "strip"
                      ? "Strip / Wall"
                      : "Direct volume"}
                </button>
              ))}
            </div>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Pad footings sit under individual columns. Strip footings run
              continuously under walls. Direct volume accepts yd³ or m³.
            </p>
          </fieldset>

          {/* Application-specific inputs */}
          {application !== "volume" && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor={`${id}-length`}
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    {application === "strip"
                      ? `Total length (${dimUnit})`
                      : `Length (${dimUnit})`}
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
                    placeholder={isImperial ? "e.g. 2" : "e.g. 0.6"}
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
                    placeholder={isImperial ? "e.g. 2" : "e.g. 0.6"}
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor={`${id}-depth`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Depth / thickness ({depthUnit})
                </label>
                <input
                  id={`${id}-depth`}
                  type="number"
                  min="0"
                  max={MAX_DIMENSION}
                  step="any"
                  inputMode="decimal"
                  required
                  value={depth}
                  onChange={(e) => {
                    setDepth(e.target.value);
                    setResult(null);
                    setHasCalculated(false);
                    setCopied(false);
                  }}
                  placeholder={isImperial ? "e.g. 12" : "e.g. 30"}
                  className={inputClass}
                />
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Typical: 8–12 in (20–30 cm) for light footings, 12–24 in
                  (30–60 cm) for heavier loads. Must sit below local frost line.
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
                Total concrete volume ({volumeUnit})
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
                placeholder={isImperial ? "e.g. 0.65" : "e.g. 0.5"}
                className={inputClass}
              />
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Total wet volume of finished concrete across all footings. Mix
                ratio below is used to derive cement, sand, and aggregate.
              </p>
            </div>
          )}

          {/* Count — hidden for volume mode */}
          {application !== "volume" && (
            <div>
              <label
                htmlFor={`${id}-count`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Number of identical footings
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
              {application === "strip" && (
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  For strip footings, enter total linear length in the
                  &quot;length&quot; field and use count = 1.
                </p>
              )}
            </div>
          )}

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
              Mix ratio (cement : sand : aggregate)
            </label>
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
            <p className="mt-1 text-xs leading-5 text-slate-500">
              {activeMixLabel} — cement : sand : aggregate.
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
              5–10% for formed footings, 10–15% if the excavation is rough or
              uneven.
            </p>
          </div>

            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <Truck aria-hidden="true" className="h-5 w-5" />
            Calculate Footing Concrete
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
            Footing Concrete Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              {/* Primary cards */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Ready-mix concrete
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {formatNumber(
                      isImperial
                        ? displayedResult.volumeYd3
                        : displayedResult.volumeWithWaste,
                      3,
                    )}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {isImperial ? "cubic yards (yd³)" : "cubic metres (m³)"}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    {isImperial ? "80 lb bags needed" : "25 kg bags needed"}
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {isImperial
                      ? displayedResult.bags80lb
                      : displayedResult.bags25kg}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {isImperial
                      ? "bagged concrete mix"
                      : "bagged concrete mix (25 kg)"}
                  </p>
                </div>
              </div>

              {/* Detail table */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-900">
                  Volume &amp; material breakdown
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Wet volume per footing</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.volumePerFooting, 3)}{" "}
                      {isImperial ? "ft³" : "m³"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Total wet volume</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.totalVolume, 3)}{" "}
                      {isImperial ? "ft³" : "m³"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">With {waste}% waste</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.volumeWithWaste, 3)}{" "}
                      {isImperial ? "ft³" : "m³"}
                    </dd>
                  </div>
                  {isImperial && (
                    <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                      <dt className="text-slate-600">
                        Ready-mix volume (yd³)
                      </dt>
                      <dd className="font-semibold text-slate-900">
                        {formatNumber(displayedResult.volumeYd3, 3)} yd³
                      </dd>
                    </div>
                  )}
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
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2 bg-red-50/60 -mx-2 px-2 py-1 rounded">
                    <dt className="font-semibold text-slate-800">
                      Cement bags
                    </dt>
                    <dd className="font-bold text-red-900">
                      {displayedResult.cementBagsCeil} bags
                      <span className="ml-1 text-xs font-normal text-slate-600">
                        ({formatNumber(
                          isImperial
                            ? displayedResult.cementKg / KG_PER_LB
                            : displayedResult.cementKg,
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
                        ({formatNumber(
                          isImperial
                            ? displayedResult.sandWeightLb
                            : displayedResult.sandWeightKg,
                          0,
                        )}{" "}
                        {weightUnit})
                      </span>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Aggregate</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.aggregateVolume, 3)}{" "}
                      {isImperial ? "ft³" : "m³"}
                      <span className="ml-1 text-xs font-normal text-slate-500">
                        ({formatNumber(
                          isImperial
                            ? displayedResult.aggregateWeightLb
                            : displayedResult.aggregateWeightKg,
                          0,
                        )}{" "}
                        {weightUnit})
                      </span>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">Total concrete weight</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(
                        isImperial
                          ? displayedResult.concreteWeightLb
                          : displayedResult.concreteWeightKg,
                        0,
                      )}{" "}
                      {weightUnit}
                    </dd>
                  </div>
                </dl>

                {/* Alternative bag sizes (imperial only) */}
                {isImperial && (
                  <div className="mt-3 rounded-lg bg-slate-50 p-3 text-xs text-slate-700">
                    <p className="font-bold text-slate-800">
                      Alternative bag sizes:
                    </p>
                    <p className="mt-1">
                      60 lb bags:{" "}
                      <strong>{displayedResult.bags60lb}</strong> · 40 lb bags:{" "}
                      <strong>{displayedResult.bags40lb}</strong> · 80 lb bags:{" "}
                      <strong>{displayedResult.bags80lb}</strong>
                    </p>
                  </div>
                )}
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
                {displayedResult.dryFactor} for concrete. Imperial assumes 1
                bag of cement = 94 lb ≈ 1 ft³, and concrete density ≈ 150
                lb/ft³. Metric assumes cement density ≈ 1,440 kg/m³, 50 kg
                cement bags, and concrete density ≈ 2,400 kg/m³. Real footing
                quantities depend on excavation dimensions, soil conditions,
                and batching method. Local code may require a minimum footing
                size and depth below frost line. Confirm with a structural
                engineer or your concrete supplier before ordering.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Package
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your footing concrete estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Choose a footing type (pad, strip, or direct volume), enter
                dimensions, and pick a mix ratio to calculate concrete volume,
                bags, and materials.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}