// app/concrete/concrete-calculator/concrete-calculator-client.tsx
"use client";

import { useId, useMemo, useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  LayoutGrid,
  RefreshCw,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";
type PourShape = "rectangular" | "circular";

type Props = {
  initialShape?: string;
  initialLength: string;
  initialWidth: string;
  initialDiameter?: string;
  initialThickness: string;
  initialSlabCount: string;
  initialMixRatio: string;
  initialWaste: string;
  initialUnit: string;
};

type Result = {
  shape: PourShape;
  volumePerPour: number;
  totalVolume: number;
  volumeWithWaste: number;
  volumeCuYd: number;
  volumeCuM: number;
  volumeCuFt: number;
  premixBags80Lb: number;
  premixBags60Lb: number;
  premixBags40Lb: number;
  premixBags25Kg: number;
  estimatedConcreteWeightLb: number;
  estimatedConcreteWeightKg: number;
  dryVolume: number;
  cementVolume: number;
  cementBags: number;
  cementWeight: number;
  sandVolume: number;
  sandWeight: number;
  aggregateVolume: number;
  aggregateWeight: number;
  waterVolume: number;
  totalBatchWeight: number;
  mixLabel: string;
  steps: string[];
};

const MIX_RATIOS = {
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

type MixKey = keyof typeof MIX_RATIOS;

const DRY_VOLUME_FACTOR = 1.54;
const CEMENT_DENSITY_MET = 1440; // kg/m³
const CEMENT_BAG_KG = 50;
const CEMENT_BAG_LB = 94;
const SAND_DENSITY_LB_FT3 = 100;
const AGGREGATE_DENSITY_LB_FT3 = 100;
const SAND_DENSITY_MET = 1600; // kg/m³
const AGGREGATE_DENSITY_MET = 1600; // kg/m³
const WATER_PER_CEMENT = 0.5; // w/c ratio
const WATER_LB_PER_GAL = 8.34;

// Standard pre-mixed concrete bag yields
const PREMIX_YIELD_80LB_CUFT = 0.6; // ~45 bags per cubic yard
const PREMIX_YIELD_60LB_CUFT = 0.45; // ~60 bags per cubic yard
const PREMIX_YIELD_40LB_CUFT = 0.3; // ~90 bags per cubic yard
const PREMIX_YIELD_25KG_CUM = 0.0125; // ~80 bags per cubic meter

const CU_FT_PER_CU_YD = 27;
const CU_FT_PER_CU_M = 35.3147;
const CONCRETE_DENSITY_LB_CUFT = 148.15; // ~4,000 lb per yd³
const CONCRETE_DENSITY_KG_CUM = 2400; // ~2,400 kg per m³

const MAX_DIMENSION = 100000;
const MAX_SLABS = 500;
const DEFAULT_MIX: MixKey = "1:2:3";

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

function isShape(value?: string): value is PourShape {
  return value === "rectangular" || value === "circular";
}

function formatNumber(value: number, decimals = 2) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
  }).format(value);
}

function calculate(
  shape: PourShape,
  lengthRaw: string,
  widthRaw: string,
  diameterRaw: string,
  thicknessRaw: string,
  slabCountRaw: string,
  mixRaw: string,
  wasteRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const thickness = parsePositive(thicknessRaw);
  const slabCount = parseSlabCount(slabCountRaw, 1);
  const waste = parseWaste(wasteRaw);

  let length: number | null = null;
  let width: number | null = null;
  let diameter: number | null = null;

  if (shape === "rectangular") {
    length = parsePositive(lengthRaw);
    width = parsePositive(widthRaw);
    if (length === null || width === null) {
      return {
        error: `Enter a length and width greater than zero and no greater than ${MAX_DIMENSION}.`,
      };
    }
  } else {
    diameter = parsePositive(diameterRaw);
    if (diameter === null) {
      return {
        error: `Enter a diameter greater than zero and no greater than ${MAX_DIMENSION}.`,
      };
    }
  }

  if (thickness === null) {
    return {
      error: `Enter a ${shape === "rectangular" ? "thickness" : "depth / height"} greater than zero and no greater than ${MAX_DIMENSION}.`,
    };
  }
  if (slabCount === null) {
    return {
      error: `Number of identical pours must be between 1 and ${MAX_SLABS}.`,
    };
  }
  if (!isMixKey(mixRaw)) {
    return { error: "Select a valid mix ratio." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }

  const isImperial = unit === "imperial";

  // Convert thickness/depth to base unit (ft or m)
  const depthDim = isImperial ? thickness / 12 : thickness / 100;

  let volumePerPour = 0;
  if (shape === "rectangular" && length !== null && width !== null) {
    volumePerPour = length * width * depthDim;
  } else if (shape === "circular" && diameter !== null) {
    const diameterDim = isImperial ? diameter / 12 : diameter / 100;
    const radiusDim = diameterDim / 2;
    volumePerPour = Math.PI * radiusDim * radiusDim * depthDim;
  }

  const totalVolume = volumePerPour * slabCount;

  if (!Number.isFinite(totalVolume) || totalVolume <= 0) {
    return {
      error:
        "These dimensions are too large to calculate. Check your measurements.",
    };
  }

  const volumeWithWaste = totalVolume * (1 + waste / 100);
  const volumeCuFt = isImperial
    ? volumeWithWaste
    : volumeWithWaste * CU_FT_PER_CU_M;
  const volumeCuYd = volumeCuFt / CU_FT_PER_CU_YD;
  const volumeCuM = isImperial
    ? volumeWithWaste / CU_FT_PER_CU_M
    : volumeWithWaste;

  const premixBags80Lb = Math.ceil(volumeCuFt / PREMIX_YIELD_80LB_CUFT);
  const premixBags60Lb = Math.ceil(volumeCuFt / PREMIX_YIELD_60LB_CUFT);
  const premixBags40Lb = Math.ceil(volumeCuFt / PREMIX_YIELD_40LB_CUFT);
  const premixBags25Kg = Math.ceil(volumeCuM / PREMIX_YIELD_25KG_CUM);

  const estimatedConcreteWeightLb = volumeCuFt * CONCRETE_DENSITY_LB_CUFT;
  const estimatedConcreteWeightKg = volumeCuM * CONCRETE_DENSITY_KG_CUM;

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
    cementBags = cementVolume; // 1 bag (94 lb) ≈ 1 ft³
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
  const totalBatchWeight =
    cementWeight + sandWeight + aggregateWeight + waterWeight;

  const lengthUnit = isImperial ? "ft" : "m";
  const smallUnit = isImperial ? "in" : "cm";
  const volumeUnit = isImperial ? "ft³" : "m³";
  const weightUnit = isImperial ? "lb" : "kg";
  const waterUnit = isImperial ? "gal" : "L";
  const bagWeight = isImperial ? `${CEMENT_BAG_LB} lb` : `${CEMENT_BAG_KG} kg`;

  const dimensionStep =
    shape === "rectangular" && length !== null && width !== null
      ? `Volume per pour: ${formatNumber(length)} ${lengthUnit} × ${formatNumber(width)} ${lengthUnit} × ${formatNumber(depthDim, 4)} ${lengthUnit} = ${formatNumber(volumePerPour, 3)} ${volumeUnit}.`
      : `Volume per column/pier: π × (${formatNumber((diameter ?? 0) / 2)} ${smallUnit} in ${lengthUnit})² × ${formatNumber(depthDim, 4)} ${lengthUnit} = ${formatNumber(volumePerPour, 3)} ${volumeUnit}.`;

  return {
    result: {
      shape,
      volumePerPour,
      totalVolume,
      volumeWithWaste,
      volumeCuYd,
      volumeCuM,
      volumeCuFt,
      premixBags80Lb,
      premixBags60Lb,
      premixBags40Lb,
      premixBags25Kg,
      estimatedConcreteWeightLb,
      estimatedConcreteWeightKg,
      dryVolume,
      cementVolume,
      cementBags,
      cementWeight,
      sandVolume,
      sandWeight,
      aggregateVolume,
      aggregateWeight,
      waterVolume,
      totalBatchWeight,
      mixLabel: mix.label,
      steps: [
        `${shape === "rectangular" ? "Thickness" : "Depth / height"}: ${thickness} ${smallUnit} = ${formatNumber(depthDim, 4)} ${lengthUnit}.`,
        dimensionStep,
        `Total wet volume for ${slabCount} pour${slabCount === 1 ? "" : "s"}: ${formatNumber(volumePerPour, 3)} × ${slabCount} = ${formatNumber(totalVolume, 3)} ${volumeUnit}.`,
        `With ${waste}% waste: ${formatNumber(totalVolume, 3)} × ${formatNumber(1 + waste / 100, 3)} = ${formatNumber(volumeWithWaste, 3)} ${volumeUnit} (${formatNumber(volumeCuYd, 2)} yd³ / ${formatNumber(volumeCuM, 2)} m³).`,
        isImperial
          ? `Pre-mixed bags: ceil(${formatNumber(volumeCuFt, 2)} ft³ ÷ 0.60) = ${premixBags80Lb} bags (80 lb) or ${premixBags60Lb} bags (60 lb).`
          : `Pre-mixed bags: ceil(${formatNumber(volumeCuM, 3)} m³ ÷ 0.0125) = ${premixBags25Kg} bags (25 kg).`,
        `Dry batch volume (×${DRY_VOLUME_FACTOR}): ${formatNumber(volumeWithWaste, 3)} × ${DRY_VOLUME_FACTOR} = ${formatNumber(dryVolume, 3)} ${volumeUnit}.`,
        `Mix ratio ${mix.label} (total parts = ${totalParts}): ${formatNumber(Math.ceil(cementBags), 0)} bags (${formatNumber(cementBags, 2)} exact) of ${bagWeight} cement, ${formatNumber(sandVolume, 2)} ${volumeUnit} sand, ${formatNumber(aggregateVolume, 2)} ${volumeUnit} aggregate, and ${formatNumber(waterVolume, 1)} ${waterUnit} water.`,
      ],
    },
  };
}

function convertValue(value: string, factor: number) {
  if (!value.trim()) return "";
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return "";
  return Number((parsed * factor).toFixed(4)).toString();
}

export default function ConcreteCalculatorClient({
  initialShape,
  initialLength,
  initialWidth,
  initialDiameter = "",
  initialThickness,
  initialSlabCount,
  initialMixRatio,
  initialWaste,
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [shape, setShape] = useState<PourShape>(
    isShape(initialShape) ? initialShape : "rectangular",
  );
  const [length, setLength] = useState(initialLength);
  const [width, setWidth] = useState(initialWidth);
  const [diameter, setDiameter] = useState(initialDiameter);
  const [thickness, setThickness] = useState(initialThickness);
  const [slabCount, setSlabCount] = useState(initialSlabCount || "1");
  const [mixRatio, setMixRatio] = useState<MixKey>(
    isMixKey(initialMixRatio) ? initialMixRatio : DEFAULT_MIX,
  );
  const [waste, setWaste] = useState(initialWaste || "10");
  const [unit, setUnit] = useState<UnitSystem>(
    initialUnit === "metric" ? "metric" : "imperial",
  );
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100";

  const isImperial = unit === "imperial";
  const lengthUnit = isImperial ? "feet" : "metres";
  const smallUnit = isImperial ? "inches" : "centimeters";
  const volumeUnitLarge = isImperial ? "yd³" : "m³";
  const volumeBaseUnit = isImperial ? "ft³" : "m³";
  const weightUnit = isImperial ? "lb" : "kg";
  const waterUnit = isImperial ? "gallons" : "liters";

  const initialCalculation = useMemo(() => {
    const activeShape = isShape(initialShape) ? initialShape : "rectangular";
    const hasDims =
      activeShape === "rectangular"
        ? Boolean(initialLength && initialWidth && initialThickness)
        : Boolean(initialDiameter && initialThickness);
    if (!hasDims) return null;

    const attempt = calculate(
      activeShape,
      initialLength,
      initialWidth,
      initialDiameter,
      initialThickness,
      initialSlabCount || "1",
      isMixKey(initialMixRatio) ? initialMixRatio : DEFAULT_MIX,
      initialWaste || "10",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialShape,
    initialLength,
    initialWidth,
    initialDiameter,
    initialThickness,
    initialSlabCount,
    initialMixRatio,
    initialWaste,
    initialUnit,
  ]);

  const [hasCalculated, setHasCalculated] = useState(
    Boolean(initialCalculation),
  );
  const displayedResult = result ?? (hasCalculated ? initialCalculation : null);

  function createShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("s", shape);
    if (shape === "rectangular") {
      if (length.trim()) url.searchParams.set("l", length.trim());
      if (width.trim()) url.searchParams.set("w", width.trim());
    } else if (diameter.trim()) {
      url.searchParams.set("d", diameter.trim());
    }
    if (thickness.trim()) url.searchParams.set("t", thickness.trim());
    if (slabCount.trim()) url.searchParams.set("n", slabCount.trim());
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
      shape,
      length,
      width,
      diameter,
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

  function handleReset() {
    setShape("rectangular");
    setLength("");
    setWidth("");
    setDiameter("");
    setThickness("");
    setSlabCount("1");
    setMixRatio(DEFAULT_MIX);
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
    const smallFactor = unit === "imperial" ? 2.54 : 1 / 2.54;

    setLength((current) => convertValue(current, lengthFactor));
    setWidth((current) => convertValue(current, lengthFactor));
    setDiameter((current) => convertValue(current, smallFactor));
    setThickness((current) => convertValue(current, smallFactor));
    setUnit(nextUnit);
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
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
            <LayoutGrid aria-hidden="true" className="h-5 w-5 text-red-700" />
            Concrete Calculator Inputs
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
          {/* Shape selector */}
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-slate-800">
              Project shape
            </legend>
            <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
              {(
                [
                  ["rectangular", "Slab / Footing / Wall"],
                  ["circular", "Column / Sonotube"],
                ] as const
              ).map(([option, label]) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={shape === option}
                  onClick={() => {
                    setShape(option);
                    setResult(null);
                    setHasCalculated(false);
                    setError("");
                    setCopied(false);
                  }}
                  className={`flex-1 rounded-md py-2 text-xs font-semibold sm:text-sm ${
                    shape === option
                      ? "bg-white text-red-700 shadow-sm"
                      : "text-slate-600"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>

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
                  {option === "imperial" ? "Imperial (ft / in)" : "Metric (m / cm)"}
                </button>
              ))}
            </div>
          </fieldset>

          {shape === "rectangular" ? (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor={`${id}-length`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Length ({lengthUnit})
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
                    setResult(null);
                    setHasCalculated(false);
                    setCopied(false);
                  }}
                  placeholder={isImperial ? "e.g. 10" : "e.g. 3.6"}
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor={`${id}-width`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Width ({lengthUnit})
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
                    setResult(null);
                    setHasCalculated(false);
                    setCopied(false);
                  }}
                  placeholder={isImperial ? "e.g. 10" : "e.g. 3.6"}
                  className={inputClass}
                />
              </div>
            </div>
          ) : (
            <div>
              <label
                htmlFor={`${id}-diameter`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Column / Sonotube diameter ({smallUnit})
              </label>
              <input
                id={`${id}-diameter`}
                name="diameter"
                type="number"
                min="0"
                max={MAX_DIMENSION}
                step="any"
                inputMode="decimal"
                required
                value={diameter}
                onChange={(e) => {
                  setDiameter(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                  setCopied(false);
                }}
                placeholder={isImperial ? "e.g. 12" : "e.g. 30"}
                className={inputClass}
              />
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Common Sonotube / pier diameters: 8, 10, 12, 16, 18, or 24 in.
              </p>
            </div>
          )}

          {/* Thickness / Depth */}
          <div>
            <label
              htmlFor={`${id}-thickness`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              {shape === "rectangular" ? "Thickness" : "Depth / height"} (
              {smallUnit})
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
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder={isImperial ? "e.g. 4" : "e.g. 10"}
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              {shape === "rectangular"
                ? "Typical: 4 in (10 cm) patios, 5–6 in (13–15 cm) driveways, 8–12 in (20–30 cm) footings."
                : "Enter total depth or height in inches (e.g. 36 in = 3 ft deep post hole)."}
            </p>
          </div>

          {/* Number of pours */}
          <div>
            <label
              htmlFor={`${id}-slab-count`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Number of identical pours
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
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder="e.g. 1"
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Use 1 for a single slab. Increase for identical footings, piers,
              or fence posts.
            </p>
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
              Site-batch mix ratio (cement : sand : aggregate)
            </label>
            <select
              id={`${id}-mix`}
              value={mixRatio}
              onChange={(e) => {
                setMixRatio(e.target.value as MixKey);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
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
              1:2:3 (M15) is standard for residential slabs; 1:1.5:3 (M20) for
              structural pours.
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
                setResult(null);
                setHasCalculated(false);
              }}
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              5–10% for formed slabs, 10–15% for uneven subgrade or pump loss.
            </p>
          </div>

            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <LayoutGrid aria-hidden="true" className="h-5 w-5" />
            Calculate Concrete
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
            Concrete Calculation Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              {/* Primary cards */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Concrete needed (ready-mix)
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {formatNumber(
                      isImperial
                        ? displayedResult.volumeCuYd
                        : displayedResult.volumeCuM,
                      2,
                    )}{" "}
                    <span className="text-xl font-bold">{volumeUnitLarge}</span>
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {formatNumber(displayedResult.volumeCuFt, 1)} ft³ ·{" "}
                    {formatNumber(displayedResult.volumeCuM, 2)} m³ (incl.{" "}
                    {waste}% waste)
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    {isImperial
                      ? "Pre-mixed bags (80 lb)"
                      : "Pre-mixed bags (25 kg)"}
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(
                      isImperial
                        ? displayedResult.premixBags80Lb
                        : displayedResult.premixBags25Kg,
                      0,
                    )}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {isImperial
                      ? `or ${formatNumber(displayedResult.premixBags60Lb, 0)} × 60-lb / ${formatNumber(displayedResult.premixBags40Lb, 0)} × 40-lb bags`
                      : `≈ ${formatNumber(displayedResult.estimatedConcreteWeightKg, 0)} kg total concrete weight`}
                  </p>
                </div>
              </div>

              {/* Secondary quick stats */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                  <p className="text-[11px] font-bold uppercase text-slate-600">
                    Est. concrete weight
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-slate-900">
                    {formatNumber(
                      isImperial
                        ? displayedResult.estimatedConcreteWeightLb
                        : displayedResult.estimatedConcreteWeightKg,
                      0,
                    )}{" "}
                    {weightUnit}
                  </p>
                </div>
                <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-3 text-center">
                  <p className="text-[11px] font-bold uppercase text-slate-600">
                    Site-batch cement
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-amber-900">
                    {formatNumber(Math.ceil(displayedResult.cementBags), 0)}{" "}
                    bags
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-500">
                    {isImperial ? "94 lb" : "50 kg"} (
                    {formatNumber(displayedResult.cementBags, 2)} exact)
                  </p>
                </div>
                <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3 text-center">
                  <p className="text-[11px] font-bold uppercase text-slate-600">
                    Cubic yards / meters
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-blue-900">
                    {formatNumber(displayedResult.volumeCuYd, 2)} yd³
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-500">
                    {formatNumber(displayedResult.volumeCuM, 2)} m³
                  </p>
                </div>
              </div>

              {/* Material breakdown */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-900">
                  Volume, bags &amp; site-batch material breakdown
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Volume per pour</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.volumePerPour, 3)}{" "}
                      {volumeBaseUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Total wet volume ({slabCount} pour
                      {slabCount === "1" ? "" : "s"})
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.totalVolume, 3)}{" "}
                      {volumeBaseUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Volume with {waste}% waste
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.volumeCuYd, 2)} yd³ ·{" "}
                      {formatNumber(displayedResult.volumeCuFt, 2)} ft³ ·{" "}
                      {formatNumber(displayedResult.volumeCuM, 2)} m³
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Pre-mixed concrete bags (all-in-one)
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {displayedResult.premixBags80Lb} × 80 lb ·{" "}
                      {displayedResult.premixBags60Lb} × 60 lb ·{" "}
                      {displayedResult.premixBags40Lb} × 40 lb
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Site-batch mix ratio ({displayedResult.mixLabel})
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      Dry vol: {formatNumber(displayedResult.dryVolume, 2)}{" "}
                      {volumeBaseUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Cement (for site mixing)</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(Math.ceil(displayedResult.cementBags), 0)}{" "}
                      bags ({formatNumber(displayedResult.cementBags, 2)} exact
                      · {formatNumber(displayedResult.cementWeight, 0)}{" "}
                      {weightUnit})
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Sand</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.sandVolume, 2)}{" "}
                      {volumeBaseUnit}
                      <span className="ml-1 text-xs font-normal text-slate-500">
                        ({formatNumber(displayedResult.sandWeight, 0)}{" "}
                        {weightUnit})
                      </span>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Coarse aggregate / gravel</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.aggregateVolume, 2)}{" "}
                      {volumeBaseUnit}
                      <span className="ml-1 text-xs font-normal text-slate-500">
                        ({formatNumber(displayedResult.aggregateWeight, 0)}{" "}
                        {weightUnit})
                      </span>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">Mixing water (w/c = 0.5)</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.waterVolume, 1)} {waterUnit}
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
                Estimate only. Pre-mixed bag yields assume 0.60 ft³ per 80-lb
                bag, 0.45 ft³ per 60-lb bag, 0.30 ft³ per 40-lb bag, and 0.0125
                m³ per 25-kg bag. Site-batch calculations assume normal-weight
                concrete (~4,000 lb/yd³ or 2,400 kg/m³), dry-volume factor 1.54,
                and w/c ratio 0.5. Confirm final quantities and mix strength
                with your ready-mix supplier or structural engineer.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <LayoutGrid
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your concrete estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter your slab or column dimensions, set your waste allowance,
                and calculate cubic yards, pre-mixed bags, and batch materials.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}