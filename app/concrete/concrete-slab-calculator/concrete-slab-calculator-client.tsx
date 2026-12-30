// app/concrete/concrete-slab-calculator/concrete-slab-calculator-client.tsx
"use client";

import { useId, useMemo, useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Layers,
  RefreshCw,
  Truck,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";

type Props = {
  initialSlabType: string;
  initialLength: string;
  initialWidth: string;
  initialThickness: string;
  initialSlabCount: string;
  initialMixRatio: string;
  initialWaste: string;
  initialUnit: string;
};

type Result = {
  volumePerSlab: number;      // base unit (ft³ or m³)
  totalVolume: number;        // base unit
  volumeWithWaste: number;    // base unit
  cubicYards: number;
  cubicMeters: number;
  volumeLarge: number;        // yd³ or m³
  truckLoads: number;
  dryVolume: number;
  cementVolume: number;
  cementBags: number;
  cementWeight: number;
  sandVolume: number;
  sandWeight: number;
  aggregateVolume: number;
  aggregateWeight: number;
  waterVolume: number;
  totalWeight: number;
  mixLabel: string;
  steps: string[];
};

const MIX_RATIOS = {
  "1:1:2":   { cement: 1, sand: 1,   aggregate: 2, label: "1 : 1 : 2 (M25)"   },
  "1:1.5:3": { cement: 1, sand: 1.5, aggregate: 3, label: "1 : 1.5 : 3 (M20)" },
  "1:2:3":   { cement: 1, sand: 2,   aggregate: 3, label: "1 : 2 : 3 (M15)"   },
  "1:2:4":   { cement: 1, sand: 2,   aggregate: 4, label: "1 : 2 : 4 (M10)"   },
  "1:3:6":   { cement: 1, sand: 3,   aggregate: 6, label: "1 : 3 : 6 (M7.5)"  },
} as const;

type MixKey = keyof typeof MIX_RATIOS;

const SLAB_TYPES = {
  patio:    { label: "Patio",        thickness: { imperial: 4, metric: 10 }, mix: "1:2:3"   as MixKey, hint: "Light foot traffic"   },
  walkway:  { label: "Walkway",      thickness: { imperial: 4, metric: 10 }, mix: "1:2:3"   as MixKey, hint: "Light foot traffic"   },
  shed:     { label: "Shed floor",   thickness: { imperial: 4, metric: 10 }, mix: "1:2:3"   as MixKey, hint: "Light storage"        },
  driveway: { label: "Driveway",     thickness: { imperial: 5, metric: 13 }, mix: "1:1.5:3" as MixKey, hint: "Cars, light trucks"   },
  garage:   { label: "Garage floor", thickness: { imperial: 6, metric: 15 }, mix: "1:1.5:3" as MixKey, hint: "Vehicle storage"      },
  hottub:   { label: "Hot tub pad",  thickness: { imperial: 6, metric: 15 }, mix: "1:1.5:3" as MixKey, hint: "Heavy point load"     },
  custom:   { label: "Custom",       thickness: { imperial: 0, metric: 0 },  mix: "1:2:3"   as MixKey, hint: "Your own dimensions"  },
} as const;

type SlabTypeKey = keyof typeof SLAB_TYPES;

const DRY_VOLUME_FACTOR = 1.54;
const CEMENT_DENSITY_MET = 1440;
const CEMENT_BAG_KG = 50;
const CEMENT_BAG_LB = 94;
const SAND_DENSITY_LB_FT3 = 100;
const AGGREGATE_DENSITY_LB_FT3 = 100;
const SAND_DENSITY_MET = 1600;
const AGGREGATE_DENSITY_MET = 1600;
const WATER_PER_CEMENT = 0.5;
const WATER_LB_PER_GAL = 8.34;

const FT3_PER_YD3 = 27;
const M3_PER_YD3 = 0.764555;
const YD3_PER_M3 = 1 / M3_PER_YD3;
const TRUCK_CAPACITY_YD3 = 8;
const TRUCK_CAPACITY_M3 = TRUCK_CAPACITY_YD3 * M3_PER_YD3;

const DEFAULT_MIX: MixKey = "1:2:3";

const MAX_DIMENSION = 100000;
const MAX_SLABS = 100;

function parsePositive(value: string): number | null {
  if (!value.trim()) return null;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 && n <= MAX_DIMENSION ? n : null;
}

function parseSlabCount(value: string, fallback = 1): number | null {
  if (!value.trim()) return fallback;
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= MAX_SLABS ? n : null;
}

function parseWaste(value: string): number | null {
  if (!value.trim()) return 0;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 && n <= 100 ? n : null;
}

function isMixKey(value: string): value is MixKey {
  return Object.prototype.hasOwnProperty.call(MIX_RATIOS, value);
}

function isSlabTypeKey(value: string): value is SlabTypeKey {
  return Object.prototype.hasOwnProperty.call(SLAB_TYPES, value);
}

function formatNumber(value: number, decimals = 2) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
  }).format(value);
}

function calculate(
  lengthRaw: string,
  widthRaw: string,
  thicknessRaw: string,
  slabCountRaw: string,
  mixRaw: string,
  wasteRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const length = parsePositive(lengthRaw);
  const width = parsePositive(widthRaw);
  const thickness = parsePositive(thicknessRaw);
  const slabCount = parseSlabCount(slabCountRaw, 1);
  const waste = parseWaste(wasteRaw);

  if (length === null || width === null) {
    return {
      error: `Enter a slab length and width greater than zero and no greater than ${MAX_DIMENSION}.`,
    };
  }
  if (thickness === null) {
    return {
      error: `Enter a slab thickness greater than zero and no greater than ${MAX_DIMENSION}.`,
    };
  }
  if (slabCount === null) {
    return { error: "Number of identical slabs must be between 1 and 100." };
  }
  if (!isMixKey(mixRaw)) {
    return { error: "Select a valid mix ratio." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }

  const isImperial = unit === "imperial";
  const thicknessDim = isImperial ? thickness / 12 : thickness / 100;

  const volumePerSlab = length * width * thicknessDim;
  const totalVolume = volumePerSlab * slabCount;

  if (!Number.isFinite(totalVolume) || totalVolume <= 0) {
    return {
      error: "These dimensions are too large to calculate. Check your measurements.",
    };
  }

  const volumeWithWaste = totalVolume * (1 + waste / 100);
  const cubicYards = isImperial
    ? volumeWithWaste / FT3_PER_YD3
    : volumeWithWaste * YD3_PER_M3;
  const cubicMeters = isImperial
    ? cubicYards * M3_PER_YD3
    : volumeWithWaste;
  const volumeLarge = isImperial ? cubicYards : cubicMeters;

  const dryVolume = volumeWithWaste * DRY_VOLUME_FACTOR;

  const mix = MIX_RATIOS[mixRaw];
  const totalParts = mix.cement + mix.sand + mix.aggregate;

  const cementVolume = (dryVolume * mix.cement) / totalParts;
  const sandVolume = (dryVolume * mix.sand) / totalParts;
  const aggregateVolume = (dryVolume * mix.aggregate) / totalParts;

  let cementBags: number;
  let cementWeight: number;
  let sandWeight: number;
  let aggregateWeight: number;
  let waterVolume: number;

  if (isImperial) {
    cementBags = cementVolume; // 1 bag ≈ 1 ft³
    cementWeight = cementBags * CEMENT_BAG_LB;
    sandWeight = sandVolume * SAND_DENSITY_LB_FT3;
    aggregateWeight = aggregateVolume * AGGREGATE_DENSITY_LB_FT3;
    waterVolume = (cementWeight * WATER_PER_CEMENT) / WATER_LB_PER_GAL;
  } else {
    cementBags = (cementVolume * CEMENT_DENSITY_MET) / CEMENT_BAG_KG;
    cementWeight = cementBags * CEMENT_BAG_KG;
    sandWeight = sandVolume * SAND_DENSITY_MET;
    aggregateWeight = aggregateVolume * AGGREGATE_DENSITY_MET;
    waterVolume = cementWeight * WATER_PER_CEMENT;
  }

  const waterWeight = isImperial ? waterVolume * WATER_LB_PER_GAL : waterVolume;
  const totalWeight = cementWeight + sandWeight + aggregateWeight + waterWeight;

  const truckLoads = isImperial
    ? Math.ceil(cubicYards / TRUCK_CAPACITY_YD3)
    : Math.ceil(cubicMeters / TRUCK_CAPACITY_M3);

  const lengthUnit = isImperial ? "ft" : "m";
  const thicknessUnit = isImperial ? "in" : "cm";
  const volumeUnit = isImperial ? "ft³" : "m³";
  const weightUnit = isImperial ? "lb" : "kg";
  const waterUnit = isImperial ? "gal" : "L";
  const bagWeight = isImperial ? `${CEMENT_BAG_LB} lb` : `${CEMENT_BAG_KG} kg`;

  return {
    result: {
      volumePerSlab,
      totalVolume,
      volumeWithWaste,
      cubicYards,
      cubicMeters,
      volumeLarge,
      truckLoads,
      dryVolume,
      cementVolume,
      cementBags,
      cementWeight,
      sandVolume,
      sandWeight,
      aggregateVolume,
      aggregateWeight,
      waterVolume,
      totalWeight,
      mixLabel: mix.label,
      steps: [
        `Thickness: ${formatNumber(thickness)} ${thicknessUnit} = ${formatNumber(thicknessDim, 4)} ${lengthUnit}.`,
        `Volume per slab: ${formatNumber(length)} × ${formatNumber(width)} × ${formatNumber(thicknessDim, 4)} = ${formatNumber(volumePerSlab, 3)} ${volumeUnit}.`,
        `Total volume for ${slabCount} slab${slabCount === 1 ? "" : "s"}: ${formatNumber(volumePerSlab, 3)} × ${slabCount} = ${formatNumber(totalVolume, 3)} ${volumeUnit}.`,
        `With ${waste}% waste: ${formatNumber(totalVolume, 3)} × ${1 + waste / 100} = ${formatNumber(volumeWithWaste, 3)} ${volumeUnit}.`,
        isImperial
          ? `Cubic yards: ${formatNumber(volumeWithWaste, 3)} ÷ 27 = ${formatNumber(cubicYards, 3)} yd³ (≈ ${formatNumber(cubicMeters, 3)} m³).`
          : `Cubic meters: ${formatNumber(volumeWithWaste, 3)} m³ (≈ ${formatNumber(cubicYards, 3)} yd³).`,
        `Ready-mix trucks needed (${formatNumber(isImperial ? TRUCK_CAPACITY_YD3 : TRUCK_CAPACITY_M3, 2)} ${isImperial ? "yd³" : "m³"} per truck): ${formatNumber(volumeLarge, 3)} ÷ ${formatNumber(isImperial ? TRUCK_CAPACITY_YD3 : TRUCK_CAPACITY_M3, 2)} = ${formatNumber(volumeLarge / (isImperial ? TRUCK_CAPACITY_YD3 : TRUCK_CAPACITY_M3), 2)} → rounded up to ${truckLoads} truck${truckLoads === 1 ? "" : "s"}.`,
        `Dry volume (×${DRY_VOLUME_FACTOR}): ${formatNumber(volumeWithWaste, 3)} × ${DRY_VOLUME_FACTOR} = ${formatNumber(dryVolume, 3)} ${volumeUnit}.`,
        `Mix ratio ${mix.label} — total parts = ${totalParts}.`,
        `Cement volume: ${formatNumber(dryVolume, 3)} × ${mix.cement}/${totalParts} = ${formatNumber(cementVolume, 3)} ${volumeUnit} → ${formatNumber(cementBags, 2)} bags of ${bagWeight} (${formatNumber(cementWeight, 0)} ${weightUnit}).`,
        `Sand volume: ${formatNumber(dryVolume, 3)} × ${mix.sand}/${totalParts} = ${formatNumber(sandVolume, 3)} ${volumeUnit} (${formatNumber(sandWeight, 0)} ${weightUnit}).`,
        `Aggregate volume: ${formatNumber(dryVolume, 3)} × ${mix.aggregate}/${totalParts} = ${formatNumber(aggregateVolume, 3)} ${volumeUnit} (${formatNumber(aggregateWeight, 0)} ${weightUnit}).`,
        `Water (w/c = ${WATER_PER_CEMENT}): ${formatNumber(waterVolume, 1)} ${waterUnit}.`,
        `Total material weight: ${formatNumber(totalWeight, 0)} ${weightUnit}.`,
      ],
    },
  };
}

function convertValue(value: string, factor: number) {
  if (!value.trim()) return "";
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return "";
  return Number((parsed * factor).toFixed(6)).toString();
}

export default function ConcreteSlabCalculatorClient({
  initialSlabType,
  initialLength,
  initialWidth,
  initialThickness,
  initialSlabCount,
  initialMixRatio,
  initialWaste,
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const initialUnitTyped: UnitSystem =
    initialUnit === "metric" ? "metric" : "imperial";
  const initialSlabTypeTyped: SlabTypeKey = isSlabTypeKey(initialSlabType)
    ? initialSlabType
    : "custom";

  const [slabType, setSlabType] = useState<SlabTypeKey>(initialSlabTypeTyped);
  const [length, setLength] = useState(initialLength);
  const [width, setWidth] = useState(initialWidth);

  const resolvedInitialThickness = (() => {
    if (initialThickness) return initialThickness;
    if (
      initialSlabTypeTyped !== "custom" &&
      SLAB_TYPES[initialSlabTypeTyped].thickness[initialUnitTyped] > 0
    ) {
      return String(SLAB_TYPES[initialSlabTypeTyped].thickness[initialUnitTyped]);
    }
    return "";
  })();

  const resolvedInitialMix: MixKey = isMixKey(initialMixRatio)
    ? initialMixRatio
    : initialSlabTypeTyped !== "custom"
      ? SLAB_TYPES[initialSlabTypeTyped].mix
      : DEFAULT_MIX;

  const [thickness, setThickness] = useState(resolvedInitialThickness);
  const [slabCount, setSlabCount] = useState(initialSlabCount || "1");
  const [mixRatio, setMixRatio] = useState<MixKey>(resolvedInitialMix);
  const [waste, setWaste] = useState(initialWaste || "10");
  const [unit, setUnit] = useState<UnitSystem>(initialUnitTyped);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100";

  const isImperial = unit === "imperial";
  const dimensionUnit = isImperial ? "feet" : "metres";
  const thicknessUnit = isImperial ? "inches" : "centimeters";
  const volumeLargeUnit = isImperial ? "yd³" : "m³";
  const volumeBaseUnit = isImperial ? "ft³" : "m³";
  const weightUnit = isImperial ? "lb" : "kg";
  const waterUnit = isImperial ? "gallons" : "liters";

  const initialCalculation = useMemo(() => {
    if (!resolvedInitialThickness || !initialLength || !initialWidth) return null;
    const attempt = calculate(
      initialLength,
      initialWidth,
      resolvedInitialThickness,
      initialSlabCount || "1",
      resolvedInitialMix,
      initialWaste || "10",
      initialUnitTyped,
    );
    return "result" in attempt ? attempt.result : null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [hasCalculated, setHasCalculated] = useState(
    Boolean(initialLength && initialWidth && resolvedInitialThickness && initialCalculation),
  );
  const displayedResult =
    result ?? (hasCalculated ? initialCalculation : null);

  function clearComputedState() {
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
  }

  function createShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("st", slabType);
    if (length.trim()) url.searchParams.set("l", length.trim());
    if (width.trim()) url.searchParams.set("w", width.trim());
    if (thickness.trim()) url.searchParams.set("t", thickness.trim());
    url.searchParams.set("n", slabCount.trim() || "1");
    url.searchParams.set("m", mixRatio);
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
      length,
      width,
      thickness,
      slabCount,
      mixRatio,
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

  function handleSlabTypeChange(key: SlabTypeKey) {
    setSlabType(key);
    if (key !== "custom") {
      const preset = SLAB_TYPES[key];
      if (preset.thickness[unit] > 0) {
        setThickness(String(preset.thickness[unit]));
      }
      setMixRatio(preset.mix);
    }
    clearComputedState();
  }

  function handleReset() {
    setSlabType("custom");
    setLength("");
    setWidth("");
    setThickness("");
    setSlabCount("1");
    setMixRatio(DEFAULT_MIX);
    setWaste("10");
    clearComputedState();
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

    setLength((c) => convertValue(c, lengthFactor));
    setWidth((c) => convertValue(c, lengthFactor));
    setThickness((c) => convertValue(c, thicknessFactor));
    setUnit(nextUnit);
    clearComputedState();
  }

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
            <Layers aria-hidden="true" className="h-5 w-5 text-red-700" />
            Slab Calculator Inputs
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

          {/* Slab type */}
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-slate-800">
              Slab type (sets recommended thickness &amp; mix)
            </legend>
            <div className="grid grid-cols-3 gap-1.5">
              {(Object.keys(SLAB_TYPES) as SlabTypeKey[]).map((key) => {
                const preset = SLAB_TYPES[key];
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={slabType === key}
                    onClick={() => handleSlabTypeChange(key)}
                    className={`rounded-lg border px-2 py-2 text-center transition ${
                      slabType === key
                        ? "border-red-500 bg-red-50 text-red-800"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <div className="text-xs font-bold">{preset.label}</div>
                    {key !== "custom" && (
                      <div className="mt-0.5 text-[10px] text-slate-500">
                        {preset.thickness[unit]} {thicknessUnit} · {preset.hint}
                      </div>
                    )}
                    {key === "custom" && (
                      <div className="mt-0.5 text-[10px] text-slate-500">
                        your own values
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Length + Width */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor={`${id}-length`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Slab length ({dimensionUnit})
              </label>
              <input
                id={`${id}-length`}
                name="length"
                type="number"
                min="0"
                max={MAX_DIMENSION}
                step="any"
                inputMode="decimal"
                required
                value={length}
                onChange={(e) => {
                  setLength(e.target.value);
                  clearComputedState();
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
                Slab width ({dimensionUnit})
              </label>
              <input
                id={`${id}-width`}
                name="width"
                type="number"
                min="0"
                max={MAX_DIMENSION}
                step="any"
                inputMode="decimal"
                required
                value={width}
                onChange={(e) => {
                  setWidth(e.target.value);
                  clearComputedState();
                }}
                placeholder={isImperial ? "e.g. 10" : "e.g. 3"}
                className={inputClass}
              />
            </div>
          </div>

          {/* Thickness */}
          <div>
            <label
              htmlFor={`${id}-thickness`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Slab thickness ({thicknessUnit})
            </label>
            <input
              id={`${id}-thickness`}
              name="thickness"
              type="number"
              min="0"
              max={MAX_DIMENSION}
              step="any"
              inputMode="decimal"
              required
              value={thickness}
              onChange={(e) => {
                setThickness(e.target.value);
                clearComputedState();
              }}
              placeholder={isImperial ? "e.g. 4" : "e.g. 10"}
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Typical: 4 in (10 cm) patio · 5 in (13 cm) driveway · 6 in (15 cm)
              garage floor.
            </p>
          </div>

          {/* Number of slabs */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setShowAdvanced((prev) => !prev)}
              aria-expanded={showAdvanced}
              className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <span>Advanced options (slab count, mix ratio, waste)</span>
              <span className="text-slate-500">{showAdvanced ? "Hide -" : "Show +"}</span>
            </button>
          </div>

          {showAdvanced && (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
          <div>
            <label
              htmlFor={`${id}-slab-count`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Number of identical slabs
            </label>
            <input
              id={`${id}-slab-count`}
              name="slabCount"
              type="number"
              min="1"
              max={MAX_SLABS}
              step="1"
              inputMode="numeric"
              value={slabCount}
              onChange={(e) => {
                setSlabCount(e.target.value);
                clearComputedState();
              }}
              placeholder="e.g. 1"
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Use 1 for a single slab. Increase for multiple identical pads or
              step slabs.
            </p>
          </div>

          {/* Mix ratio */}
          <div>
            <label
              htmlFor={`${id}-mix`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Concrete mix ratio
            </label>
            <select
              id={`${id}-mix`}
              value={mixRatio}
              onChange={(e) => {
                setMixRatio(e.target.value as MixKey);
                clearComputedState();
              }}
              className={inputClass}
            >
              {Object.entries(MIX_RATIOS).map(([key, value]) => (
                <option key={key} value={key}>
                  {value.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              1:2:3 for patios/walkways · 1:1.5:3 for driveways/garages.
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
              name="waste"
              type="number"
              min="0"
              max="100"
              step="any"
              inputMode="decimal"
              value={waste}
              onChange={(e) => {
                setWaste(e.target.value);
                clearComputedState();
              }}
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              10% is typical for formed slabs. Use 15% for uneven subgrade.
            </p>
          </div>

            </div>
          )}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <Layers aria-hidden="true" className="h-5 w-5" />
            Calculate Slab Concrete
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
            Slab Concrete Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              {/* Primary cards */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Total concrete needed
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {formatNumber(displayedResult.volumeLarge, 2)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {volumeLargeUnit} — includes {waste}% waste
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Cement bags needed
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(Math.ceil(displayedResult.cementBags), 0)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {isImperial ? "94 lb bags" : "50 kg bags"} (rounded up)
                  </p>
                </div>
              </div>

              {/* Volume & materials */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-900">
                  Volume &amp; material details
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Volume per slab</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.volumePerSlab, 3)}{" "}
                      {volumeBaseUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Total volume ({slabCount} slab
                      {slabCount === "1" ? "" : "s"})
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.totalVolume, 3)}{" "}
                      {volumeBaseUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">With {waste}% waste</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.volumeWithWaste, 3)}{" "}
                      {volumeBaseUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2 bg-green-50/60 -mx-2 px-2 py-1 rounded">
                    <dt className="font-semibold text-slate-800">Cubic yards</dt>
                    <dd className="font-bold text-green-900">
                      {formatNumber(displayedResult.cubicYards, 3)} yd³
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Cubic meters</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.cubicMeters, 3)} m³
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="flex items-center gap-1 text-slate-600">
                      <Truck aria-hidden="true" className="h-3.5 w-3.5" />
                      Ready-mix trucks
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {displayedResult.truckLoads}
                      <span className="ml-1 text-xs font-normal text-slate-500">
                        (≈ {isImperial ? "8 yd³" : "6.12 m³"} each)
                      </span>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Dry volume (×1.54)</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.dryVolume, 3)}{" "}
                      {volumeBaseUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Mix ratio</dt>
                    <dd className="font-semibold text-slate-900">
                      {displayedResult.mixLabel}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Cement</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.cementBags, 2)} bags
                      <span className="ml-1 text-xs font-normal text-slate-500">
                        ({formatNumber(displayedResult.cementWeight, 0)} {weightUnit})
                      </span>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Sand</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.sandVolume, 3)}{" "}
                      {volumeBaseUnit}
                      <span className="ml-1 text-xs font-normal text-slate-500">
                        ({formatNumber(displayedResult.sandWeight, 0)} {weightUnit})
                      </span>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Aggregate</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.aggregateVolume, 3)}{" "}
                      {volumeBaseUnit}
                      <span className="ml-1 text-xs font-normal text-slate-500">
                        ({formatNumber(displayedResult.aggregateWeight, 0)} {weightUnit})
                      </span>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Water (w/c = 0.5)</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.waterVolume, 1)} {waterUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">Total material weight</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.totalWeight, 0)} {weightUnit}
                    </dd>
                  </div>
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
                Estimate only. Assumes normal‑weight concrete (≈ 4,050 lb/yd³
                or 2,400 kg/m³), dry‑volume factor 1.54, and w/c ratio 0.5.
                Truck capacity shown as 8 yd³ (6.12 m³) — confirm with your
                supplier. Thickness recommendations are typical residential
                guidance, not engineering design. Structural slabs, frost
                footings, and structural footings must follow the engineer&apos;s
                specification. Round cement bags up before ordering.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Layers
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your slab concrete estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Pick a slab type (or Custom), enter the dimensions, then click
                Calculate Slab Concrete.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}