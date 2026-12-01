// app/concrete/concrete-yard-calculator/concrete-yard-calculator-client.tsx
"use client";

import { useId, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  RefreshCw,
  Truck,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";
type ShapeType = "rectangular" | "round" | "volume";

type Props = {
  initialShape: string;
  initialLength: string;
  initialWidth: string;
  initialThickness: string;
  initialDiameter: string;
  initialHeight: string;
  initialVolume: string;
  initialPourCount: string;
  initialWaste: string;
  initialUnit: string;
  visual?: ReactNode;
};

type Result = {
  volumePerPour: number;      // base unit (ft³ or m³)
  totalVolume: number;        // base unit
  volumeWithWaste: number;    // base unit
  cubicYards: number;         // yd³ (always computed)
  cubicMeters: number;        // m³ (always computed)
  volumeLarge: number;        // yd³ (imperial) or m³ (metric) — for headline
  truckLoads: number;         // 8 yd³ trucks (or 6.12 m³ metric trucks)
  bagEquivalent80lb: number;  // equivalent 80 lb bags
  bagEquivalent40kg: number;  // equivalent 40 kg bags
  totalWeightLb: number;      // total weight, pounds
  totalWeightKg: number;      // total weight, kg
  steps: string[];
};

const FT3_PER_YD3 = 27;
const M3_PER_YD3 = 0.764555;
const YD3_PER_M3 = 1 / M3_PER_YD3;

// Truck capacity: 8 yd³ (imperial) or 6.12 m³ (metric equivalent)
const TRUCK_CAPACITY_YD3 = 8;
const TRUCK_CAPACITY_M3 = TRUCK_CAPACITY_YD3 * M3_PER_YD3;

// Concrete density
const CONCRETE_LB_PER_YD3 = 4050;
const CONCRETE_KG_PER_M3 = 2400;

// Bag yields
const BAG80LB_YIELD_FT3 = 0.60;
const BAG40KG_YIELD_M3 = 0.0185;

const MAX_DIMENSION = 100000;
const MAX_POURS = 200;

function parsePositive(value: string): number | null {
  if (!value.trim()) return null;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 && n <= MAX_DIMENSION ? n : null;
}

function parsePourCount(value: string, fallback = 1): number | null {
  if (!value.trim()) return fallback;
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= MAX_POURS ? n : null;
}

function parseWaste(value: string): number | null {
  if (!value.trim()) return 0;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 && n <= 100 ? n : null;
}

function formatNumber(value: number, decimals = 2) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
  }).format(value);
}

function calculate(
  shape: ShapeType,
  lengthRaw: string,
  widthRaw: string,
  thicknessRaw: string,
  diameterRaw: string,
  heightRaw: string,
  volumeRaw: string,
  pourCountRaw: string,
  wasteRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const pourCount = parsePourCount(pourCountRaw, 1);
  const waste = parseWaste(wasteRaw);

  if (pourCount === null) {
    return { error: "Number of identical pours must be between 1 and 200." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }

  const isImperial = unit === "imperial";
  const baseVolumeUnit = isImperial ? "ft³" : "m³";
  const dimensionUnit = isImperial ? "ft" : "m";
  const thicknessUnit = isImperial ? "in" : "cm";

  let volumePerPour: number;
  const steps: string[] = [];

  if (shape === "rectangular") {
    const L = parsePositive(lengthRaw);
    const W = parsePositive(widthRaw);
    const T = parsePositive(thicknessRaw);

    if (L === null || W === null) {
      return {
        error: `Enter a length and width greater than zero and no greater than ${MAX_DIMENSION}.`,
      };
    }
    if (T === null) {
      return {
        error: `Enter a thickness greater than zero and no greater than ${MAX_DIMENSION}.`,
      };
    }

    const thicknessDim = isImperial ? T / 12 : T / 100;
    volumePerPour = L * W * thicknessDim;

    steps.push(
      `Thickness: ${formatNumber(T)} ${thicknessUnit} = ${formatNumber(thicknessDim, 4)} ${dimensionUnit}.`,
    );
    steps.push(
      `Volume per pour: ${formatNumber(L)} × ${formatNumber(W)} × ${formatNumber(thicknessDim, 4)} = ${formatNumber(volumePerPour, 3)} ${baseVolumeUnit}.`,
    );
  } else if (shape === "round") {
    const D = parsePositive(diameterRaw);
    const H = parsePositive(heightRaw);

    if (D === null) {
      return {
        error: `Enter a diameter greater than zero and no greater than ${MAX_DIMENSION}.`,
      };
    }
    if (H === null) {
      return {
        error: `Enter a height greater than zero and no greater than ${MAX_DIMENSION}.`,
      };
    }

    const diameterDim = isImperial ? D / 12 : D / 100;
    volumePerPour = Math.PI * Math.pow(diameterDim / 2, 2) * H;

    steps.push(
      `Diameter: ${formatNumber(D)} ${thicknessUnit} = ${formatNumber(diameterDim, 4)} ${dimensionUnit} (radius ${formatNumber(diameterDim / 2, 4)} ${dimensionUnit}).`,
    );
    steps.push(
      `Volume per pour (cylinder): π × (${formatNumber(diameterDim / 2, 4)})² × ${formatNumber(H)} = ${formatNumber(volumePerPour, 3)} ${baseVolumeUnit}.`,
    );
  } else {
    const V = parsePositive(volumeRaw);
    if (V === null) {
      return {
        error: `Enter a total volume greater than zero (in ${isImperial ? "yd³" : "m³"}).`,
      };
    }
    volumePerPour = isImperial ? V * FT3_PER_YD3 : V;
    steps.push(
      `Entered volume per pour: ${formatNumber(V, 3)} ${isImperial ? "yd³" : "m³"} = ${formatNumber(volumePerPour, 3)} ${baseVolumeUnit}.`,
    );
  }

  if (!Number.isFinite(volumePerPour) || volumePerPour <= 0) {
    return {
      error: "These inputs produce an invalid volume. Check your measurements.",
    };
  }

  const totalVolume = volumePerPour * pourCount;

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

  const truckLoads = isImperial
    ? Math.ceil(cubicYards / TRUCK_CAPACITY_YD3)
    : Math.ceil(cubicMeters / TRUCK_CAPACITY_M3);

  const volumeInFt3 = isImperial
    ? volumeWithWaste
    : cubicMeters * YD3_PER_M3 * FT3_PER_YD3;
  const bagEquivalent80lb = Math.ceil(volumeInFt3 / BAG80LB_YIELD_FT3);
  const bagEquivalent40kg = Math.ceil(cubicMeters / BAG40KG_YIELD_M3);

  const totalWeightLb = cubicYards * CONCRETE_LB_PER_YD3;
  const totalWeightKg = cubicMeters * CONCRETE_KG_PER_M3;

  steps.push(
    pourCount > 1
      ? `Total volume for ${pourCount} pours: ${formatNumber(volumePerPour, 3)} × ${pourCount} = ${formatNumber(totalVolume, 3)} ${baseVolumeUnit}.`
      : `Total volume: ${formatNumber(totalVolume, 3)} ${baseVolumeUnit}.`,
  );
  steps.push(
    `With ${waste}% waste: ${formatNumber(totalVolume, 3)} × ${1 + waste / 100} = ${formatNumber(volumeWithWaste, 3)} ${baseVolumeUnit}.`,
  );
  steps.push(
    isImperial
      ? `Cubic yards: ${formatNumber(volumeWithWaste, 3)} ÷ 27 = ${formatNumber(cubicYards, 3)} yd³ (≈ ${formatNumber(cubicMeters, 3)} m³).`
      : `Cubic meters: ${formatNumber(volumeWithWaste, 3)} m³ (≈ ${formatNumber(cubicYards, 3)} yd³).`,
  );
  steps.push(
    `Ready-mix trucks needed (${formatNumber(isImperial ? TRUCK_CAPACITY_YD3 : TRUCK_CAPACITY_M3, 2)} ${isImperial ? "yd³" : "m³"} per truck): ${formatNumber(volumeLarge, 3)} ÷ ${formatNumber(isImperial ? TRUCK_CAPACITY_YD3 : TRUCK_CAPACITY_M3, 2)} = ${formatNumber(volumeLarge / (isImperial ? TRUCK_CAPACITY_YD3 : TRUCK_CAPACITY_M3), 2)} → rounded up to ${truckLoads} truck${truckLoads === 1 ? "" : "s"}.`,
  );
  steps.push(
    `Equivalent bags of 80 lb mix: ${formatNumber(volumeInFt3, 3)} ft³ ÷ 0.60 ft³/bag = ${formatNumber(volumeInFt3 / BAG80LB_YIELD_FT3, 1)} → ${bagEquivalent80lb} bags.`,
  );
  steps.push(
    `Equivalent bags of 40 kg mix: ${formatNumber(cubicMeters, 3)} m³ ÷ 0.0185 m³/bag = ${formatNumber(cubicMeters / BAG40KG_YIELD_M3, 1)} → ${bagEquivalent40kg} bags.`,
  );
  steps.push(
    `Total weight (at ${CONCRETE_LB_PER_YD3} lb/yd³): ${formatNumber(cubicYards, 3)} × ${CONCRETE_LB_PER_YD3} = ${formatNumber(totalWeightLb, 0)} lb (≈ ${formatNumber(totalWeightKg, 0)} kg).`,
  );

  return {
    result: {
      volumePerPour,
      totalVolume,
      volumeWithWaste,
      cubicYards,
      cubicMeters,
      volumeLarge,
      truckLoads,
      bagEquivalent80lb,
      bagEquivalent40kg,
      totalWeightLb,
      totalWeightKg,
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

export default function ConcreteYardCalculatorClient({
  initialShape,
  initialLength,
  initialWidth,
  initialThickness,
  initialDiameter,
  initialHeight,
  initialVolume,
  initialPourCount,
  initialWaste,
  initialUnit,
  visual,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const initialShapeTyped: ShapeType =
    initialShape === "round"
      ? "round"
      : initialShape === "volume"
        ? "volume"
        : "rectangular";

  const [shape, setShape] = useState<ShapeType>(initialShapeTyped);
  const [length, setLength] = useState(initialLength);
  const [width, setWidth] = useState(initialWidth);
  const [thickness, setThickness] = useState(initialThickness);
  const [diameter, setDiameter] = useState(initialDiameter);
  const [height, setHeight] = useState(initialHeight);
  const [volume, setVolume] = useState(initialVolume);
  const [pourCount, setPourCount] = useState(initialPourCount || "1");
  const [waste, setWaste] = useState(initialWaste || "10");
  const [unit, setUnit] = useState<UnitSystem>(
    initialUnit === "metric" ? "metric" : "imperial",
  );
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100";

  const isImperial = unit === "imperial";
  const dimensionUnit = isImperial ? "ft" : "m";
  const thicknessUnit = isImperial ? "in" : "cm";
  const volumeLargeUnit = isImperial ? "yd³" : "m³";
  const volumeBaseUnit = isImperial ? "ft³" : "m³";

  const initialCalculation = useMemo(() => {
    const hasRect = initialLength && initialWidth && initialThickness;
    const hasRound = initialDiameter && initialHeight;
    const hasVol = Boolean(initialVolume);
    if (
      (initialShapeTyped === "rectangular" && !hasRect) ||
      (initialShapeTyped === "round" && !hasRound) ||
      (initialShapeTyped === "volume" && !hasVol)
    ) {
      return null;
    }
    const attempt = calculate(
      initialShapeTyped,
      initialLength,
      initialWidth,
      initialThickness,
      initialDiameter,
      initialHeight,
      initialVolume,
      initialPourCount || "1",
      initialWaste || "10",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hasInitialInputs =
    initialShapeTyped === "rectangular"
      ? Boolean(initialLength && initialWidth && initialThickness)
      : initialShapeTyped === "round"
        ? Boolean(initialDiameter && initialHeight)
        : Boolean(initialVolume);

  const [hasCalculated, setHasCalculated] = useState(
    Boolean(hasInitialInputs && initialCalculation),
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
    url.searchParams.set("shape", shape);
    if (shape === "rectangular") {
      if (length.trim()) url.searchParams.set("l", length.trim());
      if (width.trim()) url.searchParams.set("w", width.trim());
      if (thickness.trim()) url.searchParams.set("t", thickness.trim());
    } else if (shape === "round") {
      if (diameter.trim()) url.searchParams.set("d", diameter.trim());
      if (height.trim()) url.searchParams.set("h", height.trim());
    } else {
      if (volume.trim()) url.searchParams.set("v", volume.trim());
    }
    url.searchParams.set("n", pourCount.trim() || "1");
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
      thickness,
      diameter,
      height,
      volume,
      pourCount,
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
    setThickness("");
    setDiameter("");
    setHeight("");
    setVolume("");
    setPourCount("1");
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
    const volumeFactor = unit === "imperial" ? M3_PER_YD3 : YD3_PER_M3;

    setLength((c) => convertValue(c, lengthFactor));
    setWidth((c) => convertValue(c, lengthFactor));
    setThickness((c) => convertValue(c, thicknessFactor));
    setDiameter((c) => convertValue(c, thicknessFactor));
    setHeight((c) => convertValue(c, lengthFactor));
    setVolume((c) => convertValue(c, volumeFactor));
    setUnit(nextUnit);
    clearComputedState();
  }

  return (
    <div className="grid gap-5 lg:grid-cols-12">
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
            <Truck aria-hidden="true" className="h-5 w-5 text-red-700" />
            Concrete Yard Inputs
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

          {/* Shape */}
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-slate-800">
              Pour shape
            </legend>
            <div className="grid grid-cols-3 gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1">
              {(["rectangular", "round", "volume"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={shape === option}
                  onClick={() => {
                    setShape(option);
                    clearComputedState();
                  }}
                  className={`rounded-md py-2 text-xs font-semibold ${
                    shape === option
                      ? "bg-white text-red-700 shadow-sm"
                      : "text-slate-600"
                  }`}
                >
                  {option === "rectangular"
                    ? "Rectangular"
                    : option === "round"
                      ? "Round"
                      : "Direct volume"}
                </button>
              ))}
            </div>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Rectangular = slab, footing, wall, driveway. Round = column,
              pier, post. Direct = you already know the volume.
            </p>
          </fieldset>

          {shape === "rectangular" && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor={`${id}-length`}
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Length ({dimensionUnit})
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
                    placeholder={isImperial ? "e.g. 10" : "e.g. 3.6"}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`${id}-width`}
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Width ({dimensionUnit})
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
                    placeholder={isImperial ? "e.g. 10" : "e.g. 3.6"}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor={`${id}-thickness`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Thickness ({thicknessUnit})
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
                  Typical: 4 in patios, 5–6 in driveways, 8–12 in footings.
                </p>
              </div>
            </>
          )}

          {shape === "round" && (
            <>
              <div>
                <label
                  htmlFor={`${id}-diameter`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Diameter ({thicknessUnit})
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
                    clearComputedState();
                  }}
                  placeholder={isImperial ? "e.g. 12" : "e.g. 30"}
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor={`${id}-height`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Height ({dimensionUnit})
                </label>
                <input
                  id={`${id}-height`}
                  name="height"
                  type="number"
                  min="0"
                  max={MAX_DIMENSION}
                  step="any"
                  inputMode="decimal"
                  required
                  value={height}
                  onChange={(e) => {
                    setHeight(e.target.value);
                    clearComputedState();
                  }}
                  placeholder={isImperial ? "e.g. 8" : "e.g. 2.4"}
                  className={inputClass}
                />
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Round column volume uses π × (radius)² × height.
                </p>
              </div>
            </>
          )}

          {shape === "volume" && (
            <div>
              <label
                htmlFor={`${id}-volume`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Volume per pour ({volumeLargeUnit})
              </label>
              <input
                id={`${id}-volume`}
                name="volume"
                type="number"
                min="0"
                max={MAX_DIMENSION}
                step="any"
                inputMode="decimal"
                required
                value={volume}
                onChange={(e) => {
                  setVolume(e.target.value);
                  clearComputedState();
                }}
                placeholder={isImperial ? "e.g. 1.23" : "e.g. 0.94"}
                className={inputClass}
              />
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Already have a volume in {volumeLargeUnit}? Enter it here.
              </p>
            </div>
          )}

          {/* Number of pours */}
          <div>
            <label
              htmlFor={`${id}-pour-count`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Number of identical pours
            </label>
            <input
              id={`${id}-pour-count`}
              name="pourCount"
              type="number"
              min="1"
              max={MAX_POURS}
              step="1"
              inputMode="numeric"
              value={pourCount}
              onChange={(e) => {
                setPourCount(e.target.value);
                clearComputedState();
              }}
              placeholder="e.g. 1"
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Use 1 for a single pour, or increase for identical footings,
              piers, or pads.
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
              5–10% for formed slabs, 10–15% for uneven subgrade or pump loss.
            </p>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <Truck aria-hidden="true" className="h-5 w-5" />
            Calculate Cubic Yards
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
            Cubic Yard Results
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
                    Ready-mix trucks
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {displayedResult.truckLoads}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    ≈ {isImperial ? "8 yd³" : "6.12 m³"} per truck
                  </p>
                </div>
              </div>

              {/* Conversion summary */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-900">
                  Volume conversions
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
                      Total volume ({pourCount} pour
                      {pourCount === "1" ? "" : "s"})
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.totalVolume, 3)}{" "}
                      {volumeBaseUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      With {waste}% waste
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.volumeWithWaste, 3)}{" "}
                      {volumeBaseUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2 bg-green-50/60 -mx-2 px-2 py-1 rounded">
                    <dt className="font-semibold text-slate-800">
                      Cubic yards
                    </dt>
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
                    <dt className="text-slate-600">Equivalent 80 lb bags</dt>
                    <dd className="font-semibold text-slate-900">
                      {displayedResult.bagEquivalent80lb} bags
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Equivalent 40 kg bags</dt>
                    <dd className="font-semibold text-slate-900">
                      {displayedResult.bagEquivalent40kg} bags
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">Estimated weight</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.totalWeightLb, 0)} lb
                      <span className="ml-1 text-xs font-normal text-slate-500">
                        (≈ {formatNumber(displayedResult.totalWeightKg, 0)} kg)
                      </span>
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Visual */}
              {visual}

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
                Estimate only. Weight uses normal‑weight concrete (≈ 4,050
                lb/yd³ or 2,400 kg/m³). Truck capacity assumed at 8 yd³
                (6.12 m³) — confirm with your supplier, since local weight
                laws and truck sizes vary. Bag equivalents assume 0.60 ft³
                per 80 lb bag and 0.0185 m³ per 40 kg bag. Round up before
                ordering — ready‑mix suppliers may require a minimum yardage
                and charge short‑load fees.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Truck
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your cubic yard estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Pick a shape, enter dimensions, choose your waste allowance,
                and click Calculate Cubic Yards.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}