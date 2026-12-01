// app/flooring/floor-area-calculator/floor-area-calculator-client.tsx
"use client";

import { useId, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  Grid3X3,
  LayoutGrid,
  RefreshCw,
  Square,
  Triangle,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";

type ShapeKey = "rectangle" | "l-shape" | "circle" | "triangle";

type Props = {
  initialShape: string;
  initialRectLength: string;
  initialRectWidth: string;
  initialOuterLength: string;
  initialOuterWidth: string;
  initialCutoutLength: string;
  initialCutoutWidth: string;
  initialDiameter: string;
  initialBase: string;
  initialHeight: string;
  initialCount: string;
  initialDeduct: string;
  initialUnit: string;
  visual?: ReactNode;
};

type Result = {
  singleArea: number;
  totalArea: number;
  netArea: number;
  perimeter: number | null;
  areaUnit: string;
  crossAreaUnit: string;
  crossAreaValue: number;
  perimeterUnit: string;
  steps: string[];
};

const SQ_FT_PER_SQ_M = 10.7639104167;
const SQ_FT_PER_SQ_YD = 9;
const MAX_DIMENSION = 100000;
const PI = Math.PI;

const SHAPES: Record<ShapeKey, { label: string; description: string }> = {
  rectangle: {
    label: "Rectangle",
    description: "Standard rectangular room — L × W",
  },
  "l-shape": {
    label: "L-Shape",
    description: "Outer rectangle minus a corner cutout",
  },
  circle: {
    label: "Circle",
    description: "Round rooms, turrets, curved alcoves — π/4 × D²",
  },
  triangle: {
    label: "Triangle",
    description: "Angled bay windows, corner rooms — ½ × B × H",
  },
};

function isShape(value: string): value is ShapeKey {
  return Object.prototype.hasOwnProperty.call(SHAPES, value);
}

function parsePositive(value: string): number | null {
  if (!value.trim()) return null;
  const number = Number(value);
  return Number.isFinite(number) && number > 0 && number <= MAX_DIMENSION
    ? number
    : null;
}

function parseNonNegative(value: string): number | null {
  if (!value.trim()) return 0;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 && number <= MAX_DIMENSION * 10
    ? number
    : null;
}

function formatNumber(value: number, decimals = 2) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
  }).format(value);
}

function calculate(
  shape: ShapeKey,
  rectLengthRaw: string,
  rectWidthRaw: string,
  outerLengthRaw: string,
  outerWidthRaw: string,
  cutoutLengthRaw: string,
  cutoutWidthRaw: string,
  diameterRaw: string,
  baseRaw: string,
  heightRaw: string,
  countRaw: string,
  deductRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const count = parsePositive(countRaw) ?? 1;
  const deductArea = parseNonNegative(deductRaw);
  const isMetric = unit === "metric";

  if (!Number.isInteger(count) || count < 1) {
    return { error: "Number of identical shapes must be a whole number of 1 or more." };
  }
  if (deductArea === null) {
    return { error: "Enter a valid non-negative deduction area." };
  }

  let singleArea = 0;
  let perimeter: number | null = null;
  let shapeDescription = "";

  if (shape === "rectangle") {
    const length = parsePositive(rectLengthRaw);
    const width = parsePositive(rectWidthRaw);
    if (length === null || width === null) {
      return { error: "Enter a length and width greater than zero." };
    }
    singleArea = length * width;
    perimeter = 2 * (length + width);
    shapeDescription = `Rectangle ${formatNumber(length)} × ${formatNumber(width)}`;
  } else if (shape === "l-shape") {
    const outerL = parsePositive(outerLengthRaw);
    const outerW = parsePositive(outerWidthRaw);
    const cutoutL = parseNonNegative(cutoutLengthRaw);
    const cutoutW = parseNonNegative(cutoutWidthRaw);

    if (outerL === null || outerW === null) {
      return { error: "Enter outer length and width greater than zero." };
    }
    if (cutoutL === null || cutoutW === null) {
      return { error: "Enter valid non-negative cutout dimensions." };
    }
    if ((cutoutL > 0) !== (cutoutW > 0)) {
      return {
        error: "Enter both cutout dimensions, or leave both blank.",
      };
    }
    if (cutoutL >= outerL || cutoutW >= outerW) {
      return {
        error: "Cutout must be smaller than the outer dimensions.",
      };
    }
    singleArea = outerL * outerW - cutoutL * cutoutW;
    perimeter = 2 * (outerL + outerW);
    shapeDescription =
      cutoutL > 0
        ? `L-shape outer ${formatNumber(outerL)} × ${formatNumber(outerW)}, cutout ${formatNumber(cutoutL)} × ${formatNumber(cutoutW)}`
        : `Rectangle (no cutout) ${formatNumber(outerL)} × ${formatNumber(outerW)}`;
  } else if (shape === "circle") {
    const diameter = parsePositive(diameterRaw);
    if (diameter === null) {
      return { error: "Enter a diameter greater than zero." };
    }
    singleArea = (PI / 4) * diameter * diameter;
    perimeter = PI * diameter;
    shapeDescription = `Circle with diameter ${formatNumber(diameter)}`;
  } else if (shape === "triangle") {
    const base = parsePositive(baseRaw);
    const height = parsePositive(heightRaw);
    if (base === null || height === null) {
      return { error: "Enter a base and height greater than zero." };
    }
    singleArea = 0.5 * base * height;
    perimeter = null;
    shapeDescription = `Triangle base ${formatNumber(base)} × height ${formatNumber(height)}`;
  } else {
    return { error: "Select a valid shape." };
  }

  if (singleArea <= 0) {
    return { error: "Calculated area must be greater than zero." };
  }

  const totalArea = singleArea * count;
  if (deductArea >= totalArea) {
    return { error: "Deducted area must be smaller than the total area." };
  }
  const netArea = totalArea - deductArea;

  let crossAreaValue = 0;
  let crossAreaUnit = "";
  if (isMetric) {
    crossAreaValue = netArea * SQ_FT_PER_SQ_M;
    crossAreaUnit = "sq ft";
  } else {
    crossAreaValue = netArea / SQ_FT_PER_SQ_M;
    crossAreaUnit = "sq m";
  }

  const areaUnit = isMetric ? "sq m" : "sq ft";
  const perimeterUnit = isMetric ? "lin m" : "lin ft";

  const steps: string[] = [
    `Shape: ${shapeDescription}.`,
    `Area of one shape: ${formatNumber(singleArea)} ${areaUnit}.`,
    count > 1
      ? `Multiplied by ${count} identical shapes: ${formatNumber(totalArea)} ${areaUnit}.`
      : `Single shape total: ${formatNumber(totalArea)} ${areaUnit}.`,
  ];

  if (deductArea > 0) {
    steps.push(
      `Deducted area: ${formatNumber(deductArea)} ${areaUnit}. Net floor area: ${formatNumber(netArea)} ${areaUnit}.`,
    );
  } else {
    steps.push(`Net floor area: ${formatNumber(netArea)} ${areaUnit}.`);
  }

  if (perimeter !== null) {
    steps.push(
      `Perimeter of one shape: ${formatNumber(perimeter)} ${perimeterUnit}.`,
    );
  }

  if (isMetric) {
    steps.push(
      `Cross-conversion: ${formatNumber(netArea)} sq m × 10.7639 = ${formatNumber(crossAreaValue)} sq ft.`,
    );
  } else {
    steps.push(
      `Cross-conversion: ${formatNumber(netArea)} sq ft ÷ 10.7639 = ${formatNumber(crossAreaValue)} sq m. Also ${formatNumber(netArea / SQ_FT_PER_SQ_YD)} sq yd.`,
    );
  }

  return {
    result: {
      singleArea,
      totalArea,
      netArea,
      perimeter,
      areaUnit,
      crossAreaUnit,
      crossAreaValue,
      perimeterUnit,
      steps,
    },
  };
}

function convertValue(value: string, factor: number) {
  if (!value.trim()) return "";
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return "";
  return Number((parsed * factor).toFixed(4)).toString();
}

export default function FloorAreaCalculatorClient({
  initialShape,
  initialRectLength,
  initialRectWidth,
  initialOuterLength,
  initialOuterWidth,
  initialCutoutLength,
  initialCutoutWidth,
  initialDiameter,
  initialBase,
  initialHeight,
  initialCount,
  initialDeduct,
  initialUnit,
  visual,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [shape, setShape] = useState<ShapeKey>(
    isShape(initialShape) ? initialShape : "rectangle",
  );
  const [rectLength, setRectLength] = useState(initialRectLength);
  const [rectWidth, setRectWidth] = useState(initialRectWidth);
  const [outerLength, setOuterLength] = useState(initialOuterLength);
  const [outerWidth, setOuterWidth] = useState(initialOuterWidth);
  const [cutoutLength, setCutoutLength] = useState(initialCutoutLength);
  const [cutoutWidth, setCutoutWidth] = useState(initialCutoutWidth);
  const [diameter, setDiameter] = useState(initialDiameter);
  const [base, setBase] = useState(initialBase);
  const [height, setHeight] = useState(initialHeight);
  const [count, setCount] = useState(initialCount || "1");
  const [deduct, setDeduct] = useState(initialDeduct || "");
  const [unit, setUnit] = useState<UnitSystem>(
    initialUnit === "metric" ? "metric" : "imperial",
  );
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100";

  const areaUnit = unit === "imperial" ? "sq ft" : "sq m";
  const dimensionUnit = unit === "imperial" ? "feet" : "metres";

  const initialCalculation = useMemo(() => {
    const resolvedShape = isShape(initialShape) ? initialShape : "rectangle";
    const hasPrimaryInput =
      (resolvedShape === "rectangle" && (initialRectLength || initialRectWidth)) ||
      (resolvedShape === "l-shape" && (initialOuterLength || initialOuterWidth)) ||
      (resolvedShape === "circle" && initialDiameter) ||
      (resolvedShape === "triangle" && (initialBase || initialHeight));
    if (!hasPrimaryInput) return null;
    const attempt = calculate(
      resolvedShape,
      initialRectLength,
      initialRectWidth,
      initialOuterLength,
      initialOuterWidth,
      initialCutoutLength,
      initialCutoutWidth,
      initialDiameter,
      initialBase,
      initialHeight,
      initialCount || "1",
      initialDeduct || "0",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialShape,
    initialRectLength,
    initialRectWidth,
    initialOuterLength,
    initialOuterWidth,
    initialCutoutLength,
    initialCutoutWidth,
    initialDiameter,
    initialBase,
    initialHeight,
    initialCount,
    initialDeduct,
    initialUnit,
  ]);

  const [hasCalculated, setHasCalculated] = useState(Boolean(initialCalculation));
  const displayedResult = result ?? (hasCalculated ? initialCalculation : null);

  function clearComputedState() {
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
  }

  function createShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("sh", shape);
    if (shape === "rectangle") {
      if (rectLength.trim()) url.searchParams.set("rl", rectLength.trim());
      if (rectWidth.trim()) url.searchParams.set("rw", rectWidth.trim());
    } else if (shape === "l-shape") {
      if (outerLength.trim()) url.searchParams.set("ol", outerLength.trim());
      if (outerWidth.trim()) url.searchParams.set("ow", outerWidth.trim());
      if (cutoutLength.trim()) url.searchParams.set("cl", cutoutLength.trim());
      if (cutoutWidth.trim()) url.searchParams.set("cw", cutoutWidth.trim());
    } else if (shape === "circle") {
      if (diameter.trim()) url.searchParams.set("cd", diameter.trim());
    } else if (shape === "triangle") {
      if (base.trim()) url.searchParams.set("tb", base.trim());
      if (height.trim()) url.searchParams.set("th", height.trim());
    }
    if (count.trim() && count.trim() !== "1") {
      url.searchParams.set("n", count.trim());
    }
    if (deduct.trim()) url.searchParams.set("da", deduct.trim());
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
      rectLength,
      rectWidth,
      outerLength,
      outerWidth,
      cutoutLength,
      cutoutWidth,
      diameter,
      base,
      height,
      count,
      deduct,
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
    setShape("rectangle");
    setRectLength("");
    setRectWidth("");
    setOuterLength("");
    setOuterWidth("");
    setCutoutLength("");
    setCutoutWidth("");
    setDiameter("");
    setBase("");
    setHeight("");
    setCount("1");
    setDeduct("");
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
    const areaFactor = lengthFactor * lengthFactor;

    setRectLength((c) => convertValue(c, lengthFactor));
    setRectWidth((c) => convertValue(c, lengthFactor));
    setOuterLength((c) => convertValue(c, lengthFactor));
    setOuterWidth((c) => convertValue(c, lengthFactor));
    setCutoutLength((c) => convertValue(c, lengthFactor));
    setCutoutWidth((c) => convertValue(c, lengthFactor));
    setDiameter((c) => convertValue(c, lengthFactor));
    setBase((c) => convertValue(c, lengthFactor));
    setHeight((c) => convertValue(c, lengthFactor));
    setDeduct((c) => convertValue(c, areaFactor));
    setUnit(nextUnit);
    clearComputedState();
  }

  const shapeOptions: { key: ShapeKey; icon: ReactNode; label: string }[] = [
    { key: "rectangle", icon: <Square className="h-4 w-4" />, label: "Rectangle" },
    { key: "l-shape", icon: <Grid3X3 className="h-4 w-4" />, label: "L-Shape" },
    { key: "circle", icon: <Circle className="h-4 w-4" />, label: "Circle" },
    { key: "triangle", icon: <Triangle className="h-4 w-4" />, label: "Triangle" },
  ];

  return (
    <div className="grid gap-5 lg:grid-cols-12">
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
            Floor Area Inputs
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

          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-slate-800">
              Floor shape
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {shapeOptions.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => {
                    setShape(opt.key);
                    clearComputedState();
                  }}
                  aria-pressed={shape === opt.key}
                  className={`flex items-center justify-center gap-1.5 rounded-lg border py-2 text-xs font-semibold transition ${
                    shape === opt.key
                      ? "border-red-600 bg-red-50 text-red-800"
                      : "border-slate-300 bg-white text-slate-700 hover:border-red-400"
                  }`}
                >
                  {opt.icon}
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
            <p className="mt-1.5 text-xs text-slate-500">
              {SHAPES[shape].description}
            </p>
          </fieldset>

          {shape === "rectangle" && (
            <>
              <div>
                <label
                  htmlFor={`${id}-rect-length`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Length ({dimensionUnit})
                </label>
                <input
                  id={`${id}-rect-length`}
                  type="number"
                  min="0"
                  step="any"
                  required
                  value={rectLength}
                  onChange={(e) => {
                    setRectLength(e.target.value);
                    clearComputedState();
                  }}
                  placeholder="e.g. 12"
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor={`${id}-rect-width`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Width ({dimensionUnit})
                </label>
                <input
                  id={`${id}-rect-width`}
                  type="number"
                  min="0"
                  step="any"
                  required
                  value={rectWidth}
                  onChange={(e) => {
                    setRectWidth(e.target.value);
                    clearComputedState();
                  }}
                  placeholder="e.g. 10"
                  className={inputClass}
                />
              </div>
            </>
          )}

          {shape === "l-shape" && (
            <>
              <div className="rounded-lg border border-teal-200 bg-teal-50/60 p-3">
                <p className="mb-2 text-xs font-bold text-teal-900">
                  Outer Bounding Rectangle
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label
                      htmlFor={`${id}-outer-length`}
                      className="mb-1 block text-[11px] font-semibold text-slate-700"
                    >
                      Outer Length ({dimensionUnit})
                    </label>
                    <input
                      id={`${id}-outer-length`}
                      type="number"
                      min="0"
                      step="any"
                      required
                      value={outerLength}
                      onChange={(e) => {
                        setOuterLength(e.target.value);
                        clearComputedState();
                      }}
                      placeholder="e.g. 14"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`${id}-outer-width`}
                      className="mb-1 block text-[11px] font-semibold text-slate-700"
                    >
                      Outer Width ({dimensionUnit})
                    </label>
                    <input
                      id={`${id}-outer-width`}
                      type="number"
                      min="0"
                      step="any"
                      required
                      value={outerWidth}
                      onChange={(e) => {
                        setOuterWidth(e.target.value);
                        clearComputedState();
                      }}
                      placeholder="e.g. 12"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
              <div className="rounded-lg border border-red-200 bg-red-50/60 p-3">
                <p className="mb-2 text-xs font-bold text-red-900">
                  Corner Cutout (optional)
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label
                      htmlFor={`${id}-cutout-length`}
                      className="mb-1 block text-[11px] font-semibold text-slate-700"
                    >
                      Cutout Length
                    </label>
                    <input
                      id={`${id}-cutout-length`}
                      type="number"
                      min="0"
                      step="any"
                      value={cutoutLength}
                      onChange={(e) => {
                        setCutoutLength(e.target.value);
                        clearComputedState();
                      }}
                      placeholder="e.g. 4"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`${id}-cutout-width`}
                      className="mb-1 block text-[11px] font-semibold text-slate-700"
                    >
                      Cutout Width
                    </label>
                    <input
                      id={`${id}-cutout-width`}
                      type="number"
                      min="0"
                      step="any"
                      value={cutoutWidth}
                      onChange={(e) => {
                        setCutoutWidth(e.target.value);
                        clearComputedState();
                      }}
                      placeholder="e.g. 3"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          {shape === "circle" && (
            <div>
              <label
                htmlFor={`${id}-diameter`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Diameter ({dimensionUnit})
              </label>
              <input
                id={`${id}-diameter`}
                type="number"
                min="0"
                step="any"
                required
                value={diameter}
                onChange={(e) => {
                  setDiameter(e.target.value);
                  clearComputedState();
                }}
                placeholder="e.g. 10"
                className={inputClass}
              />
              <p className="mt-1 text-xs text-slate-500">
                Measure across the widest point of the circle.
              </p>
            </div>
          )}

          {shape === "triangle" && (
            <>
              <div>
                <label
                  htmlFor={`${id}-base`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Base ({dimensionUnit})
                </label>
                <input
                  id={`${id}-base`}
                  type="number"
                  min="0"
                  step="any"
                  required
                  value={base}
                  onChange={(e) => {
                    setBase(e.target.value);
                    clearComputedState();
                  }}
                  placeholder="e.g. 8"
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
                  type="number"
                  min="0"
                  step="any"
                  required
                  value={height}
                  onChange={(e) => {
                    setHeight(e.target.value);
                    clearComputedState();
                  }}
                  placeholder="e.g. 6"
                  className={inputClass}
                />
                <p className="mt-1 text-xs text-slate-500">
                  Height is measured perpendicular to the base.
                </p>
              </div>
            </>
          )}

          <div>
            <label
              htmlFor={`${id}-count`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Number of Identical Shapes
            </label>
            <input
              id={`${id}-count`}
              type="number"
              min="1"
              step="1"
              value={count}
              onChange={(e) => {
                setCount(e.target.value);
                clearComputedState();
              }}
              placeholder="1"
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500">
              Use this for multiple identical rooms (e.g., 3 identical
              bedrooms). Leave as 1 for a single room.
            </p>
          </div>

          <div>
            <label
              htmlFor={`${id}-deduct`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Deduction Area ({areaUnit})
            </label>
            <input
              id={`${id}-deduct`}
              type="number"
              min="0"
              step="any"
              value={deduct}
              onChange={(e) => {
                setDeduct(e.target.value);
                clearComputedState();
              }}
              placeholder="e.g. 12"
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500">
              Optional. Deduct columns, stairwells, cabinets, or areas you
              won&apos;t cover.
            </p>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <Grid3X3 aria-hidden="true" className="h-5 w-5" />
            Calculate Floor Area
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

      <section
        aria-labelledby={`${id}-results`}
        className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 shadow-sm sm:p-6 lg:col-span-7"
      >
        <div className="mb-4 flex items-center gap-2 border-b border-slate-200 pb-3">
          <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-red-700" />
          <h2 id={`${id}-results`} className="text-lg font-bold text-slate-900">
            Floor Area Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Net Floor Area
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {formatNumber(displayedResult.netArea, 2)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {displayedResult.areaUnit}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Cross-Conversion
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(displayedResult.crossAreaValue, 2)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {displayedResult.crossAreaUnit}
                  </p>
                </div>
              </div>

              {unit === "imperial" && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-emerald-800">
                    In Square Yards
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-emerald-950">
                    {formatNumber(displayedResult.netArea / SQ_FT_PER_SQ_YD, 2)}
                  </p>
                  <p className="mt-1 text-xs text-emerald-700">sq yd</p>
                </div>
              )}

              {displayedResult.perimeter !== null && (
                <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-blue-800">
                    Perimeter (per shape)
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-blue-950">
                    {formatNumber(displayedResult.perimeter, 2)}
                  </p>
                  <p className="mt-1 text-xs text-blue-700">
                    {displayedResult.perimeterUnit} — useful for baseboard/trim
                  </p>
                </div>
              )}

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-900">
                  Calculation Details
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Area per Shape</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.singleArea)}{" "}
                      {displayedResult.areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Count</dt>
                    <dd className="font-semibold text-slate-900">{count}</dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Total Area (before deduction)
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.totalArea)}{" "}
                      {displayedResult.areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">
                      Net Area (after deduction)
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.netArea)}{" "}
                      {displayedResult.areaUnit}
                    </dd>
                  </div>
                </dl>
              </div>

              {visual}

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

              <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
                Floor area only — this does not include a waste allowance. To
                estimate flooring materials (planks, boxes, tile, carpet), use
                the respective flooring calculator and add 10–15% waste for
                cuts and future repairs.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Grid3X3
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your floor area will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Select a shape, enter its dimensions, and calculate.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}