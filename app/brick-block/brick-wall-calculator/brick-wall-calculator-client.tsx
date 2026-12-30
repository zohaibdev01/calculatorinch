// app/brick-block/brick-wall-calculator/brick-wall-calculator-client.tsx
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
  ShieldCheck,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";
type BrickType = "modular" | "standard" | "queen" | "king" | "roman";
type WallType = "veneer" | "solid" | "cavity";

type Props = {
  initialLength: string;
  initialHeight: string;
  initialOpeningArea: string;
  initialBrickType: string;
  initialWallType: string;
  initialJoint: string;
  initialWaste: string;
  initialUnit: string;
};

type Result = {
  wallArea: number;
  grossWallArea: number;
  openingArea: number;
  wallThicknessIn: number;
  layers: number;
  bricksPerLayer: number;
  bricksPerArea: number;
  baseBricks: number;
  totalBricks: number;
  mortarBags: number;
  courses: number;
  bricksPerCourse: number;
  wallTies: number;
  steps: string[];
};

const BRICK_TYPES: Record<
  BrickType,
  { label: string; faceLengthIn: number; faceHeightIn: number }
> = {
  modular: { label: "Modular (7 5/8 × 2 1/4 in face)", faceLengthIn: 7.625, faceHeightIn: 2.25 },
  standard: { label: "Standard (8 1/2 × 2 1/2 in face)", faceLengthIn: 8.5, faceHeightIn: 2.5 },
  queen: { label: "Queen (7 5/8 × 2 3/4 in face)", faceLengthIn: 7.625, faceHeightIn: 2.75 },
  king: { label: "King (9 5/8 × 2 3/4 in face)", faceLengthIn: 9.625, faceHeightIn: 2.75 },
  roman: { label: "Roman (11 5/8 × 1 5/8 in face)", faceLengthIn: 11.625, faceHeightIn: 1.625 },
};

const WALL_TYPES: Record<
  WallType,
  {
    label: string;
    shortLabel: string;
    layers: number;
    thicknessIn: number;
    mortarCoverageImperial: number; // sq ft per 80-lb bag
    mortarCoverageMetric: number;   // sq m per 25-kg bag
  }
> = {
  veneer: {
    label: "Veneer / Single Wythe (~3.5 in thick)",
    shortLabel: "Veneer",
    layers: 1,
    thicknessIn: 3.625,
    mortarCoverageImperial: 30,
    mortarCoverageMetric: 2.8,
  },
  solid: {
    label: "Solid / Double Wythe (~7.5 in thick)",
    shortLabel: "Solid",
    layers: 2,
    thicknessIn: 7.625,
    mortarCoverageImperial: 18,
    mortarCoverageMetric: 1.7,
  },
  cavity: {
    label: "Cavity Wall (~11 in thick)",
    shortLabel: "Cavity",
    layers: 2,
    thicknessIn: 10.875,
    mortarCoverageImperial: 18,
    mortarCoverageMetric: 1.7,
  },
};

const WALL_TIE_SPACING_SQFT = 2.67; // 16" × 24" spacing per tie
const MAX_DIMENSION = 100000;

function isBrickType(value: string): value is BrickType {
  return Object.prototype.hasOwnProperty.call(BRICK_TYPES, value);
}

function isWallType(value: string): value is WallType {
  return Object.prototype.hasOwnProperty.call(WALL_TYPES, value);
}

function parsePositive(value: string): number | null {
  if (!value.trim()) return null;
  const number = Number(value);
  return Number.isFinite(number) && number > 0 && number <= MAX_DIMENSION ? number : null;
}

function parseWaste(value: string): number | null {
  if (!value.trim()) return 0;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 && number <= 100 ? number : null;
}

function parseJoint(value: string, unit: UnitSystem): number | null {
  if (!value.trim()) return null;
  const number = Number(value);
  if (!Number.isFinite(number) || number <= 0) return null;
  // Convert to inches for calculation
  return unit === "imperial" ? number : number / 25.4;
}

function formatNumber(value: number, decimals = 2) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
  }).format(value);
}

function calculate(
  lengthRaw: string,
  heightRaw: string,
  openingAreaRaw: string,
  brickType: BrickType,
  wallType: WallType,
  jointRaw: string,
  wasteRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const length = parsePositive(lengthRaw);
  const height = parsePositive(heightRaw);
  const openingAreaInput = openingAreaRaw.trim() === "" ? 0 : Number(openingAreaRaw);
  const waste = parseWaste(wasteRaw);
  const jointIn = parseJoint(jointRaw, unit);

  if (length === null || height === null) {
    return { error: `Enter a length and height greater than zero and no greater than ${MAX_DIMENSION}.` };
  }
  if (!Number.isFinite(openingAreaInput) || openingAreaInput < 0 || openingAreaInput > MAX_DIMENSION * MAX_DIMENSION) {
    return { error: "Enter a valid opening area of zero or greater." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }
  if (jointIn === null || jointIn > 1) {
    return { error: "Enter a valid mortar joint thickness (e.g., 0.375 in or 10 mm)." };
  }

  const grossWallArea = length * height;
  if (!Number.isFinite(grossWallArea) || grossWallArea <= 0) {
    return { error: "These dimensions are too large to calculate. Check your measurements." };
  }
  if (openingAreaInput >= grossWallArea) {
    return { error: "Total opening area must be smaller than the gross wall area." };
  }

  const openingArea = openingAreaInput;
  const wallArea = grossWallArea - openingArea;

  const brick = BRICK_TYPES[brickType];
  const wall = WALL_TYPES[wallType];

  // Face area with mortar joint
  const nominalFaceAreaSqIn = (brick.faceLengthIn + jointIn) * (brick.faceHeightIn + jointIn);
  const bricksPerSqFtPerLayer = 144 / nominalFaceAreaSqIn;
  const bricksPerSqMPerLayer = bricksPerSqFtPerLayer * 10.7639104167;

  const ratePerLayer = unit === "imperial" ? bricksPerSqFtPerLayer : bricksPerSqMPerLayer;
  const totalRate = ratePerLayer * wall.layers;

  const baseBricks = wallArea * totalRate;
  const totalBricks = Math.ceil(baseBricks * (1 + waste / 100));

  const mortarCoverage = unit === "imperial" ? wall.mortarCoverageImperial : wall.mortarCoverageMetric;
  const mortarBags = Math.ceil((wallArea / mortarCoverage) * (1 + waste / 100));

  // Courses and per-course bricks
  const heightInches = unit === "imperial" ? height * 12 : height * 39.3701;
  const lengthInches = unit === "imperial" ? length * 12 : length * 39.3701;
  const courses = Math.ceil(heightInches / (brick.faceHeightIn + jointIn));
  const bricksPerCourse = Math.ceil((lengthInches / (brick.faceLengthIn + jointIn)) * wall.layers);

  // Wall ties for cavity walls
  const wallTies =
    wallType === "cavity"
      ? Math.ceil((wallArea / WALL_TIE_SPACING_SQFT) * (1 + waste / 100))
      : 0;

  const areaLabel = unit === "imperial" ? "sq ft" : "sq m";
  const lengthUnit = unit === "imperial" ? "ft" : "m";
  const rateLabel = unit === "imperial" ? "bricks/sq ft" : "bricks/sq m";
  const jointDisplay =
    unit === "imperial" ? `${jointIn.toFixed(3).replace(/\.?0+$/, "")} in` : `${jointRaw} mm`;

  const steps: string[] = [
    `Gross wall area: ${formatNumber(length)} ${lengthUnit} × ${formatNumber(height)} ${lengthUnit} = ${formatNumber(grossWallArea)} ${areaLabel}.`,
    `Openings deducted: ${formatNumber(openingArea)} ${areaLabel}. Net wall area: ${formatNumber(wallArea)} ${areaLabel}.`,
    `Selected wall type: ${wall.label} → ${wall.layers} wythe${wall.layers > 1 ? "s" : ""}.`,
    `Bricks per ${areaLabel} per wythe (face + ${jointDisplay} joint): ${formatNumber(ratePerLayer, 2)}.`,
    `Total coverage rate (${wall.layers} wythe${wall.layers > 1 ? "s" : ""}): ${formatNumber(totalRate, 2)} ${rateLabel}.`,
    `Base brick quantity: ${formatNumber(wallArea)} × ${formatNumber(totalRate, 2)} = ${formatNumber(baseBricks, 2)} bricks.`,
    `Waste allowance: ${waste}%.`,
    `Estimated order quantity: ${totalBricks} bricks.`,
    `Approximate courses (rows): ${courses}. Approximate bricks per course: ${bricksPerCourse}.`,
  ];

  if (wallType === "cavity") {
    steps.push(`Estimated wall ties (16 in × 24 in spacing): ${wallTies}.`);
  }

  return {
    result: {
      wallArea,
      grossWallArea,
      openingArea,
      wallThicknessIn: wall.thicknessIn,
      layers: wall.layers,
      bricksPerLayer: ratePerLayer,
      bricksPerArea: totalRate,
      baseBricks,
      totalBricks,
      mortarBags,
      courses,
      bricksPerCourse,
      wallTies,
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

export default function BrickWallCalculatorClient({
  initialLength,
  initialHeight,
  initialOpeningArea,
  initialBrickType,
  initialWallType,
  initialJoint,
  initialWaste,
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [length, setLength] = useState(initialLength);
  const [height, setHeight] = useState(initialHeight);
  const [openingArea, setOpeningArea] = useState(initialOpeningArea);
  const [brickType, setBrickType] = useState<BrickType>(
    isBrickType(initialBrickType) ? initialBrickType : "modular",
  );
  const [wallType, setWallType] = useState<WallType>(
    isWallType(initialWallType) ? initialWallType : "veneer",
  );
  const [joint, setJoint] = useState(
    initialJoint ||
      (initialUnit === "metric" ? "10" : "0.375"),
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

  const areaUnit = unit === "imperial" ? "sq ft" : "sq m";
  const dimensionUnit = unit === "imperial" ? "feet" : "metres";
  const jointUnit = unit === "imperial" ? "inches" : "mm";
  const mortarBagLabel = unit === "imperial" ? "80-lb bag" : "25-kg bag";

  const initialCalculation = useMemo(() => {
    if (!initialLength || !initialHeight) return null;
    const attempt = calculate(
      initialLength,
      initialHeight,
      initialOpeningArea || "0",
      isBrickType(initialBrickType) ? initialBrickType : "modular",
      isWallType(initialWallType) ? initialWallType : "veneer",
      initialJoint || (initialUnit === "metric" ? "10" : "0.375"),
      initialWaste || "10",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [initialLength, initialHeight, initialOpeningArea, initialBrickType, initialWallType, initialJoint, initialWaste, initialUnit]);

  const [hasCalculated, setHasCalculated] = useState(
    Boolean(initialLength && initialHeight && initialCalculation),
  );
  const displayedResult = result ?? (hasCalculated ? initialCalculation : null);

  function createShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    if (length.trim()) url.searchParams.set("l", length.trim());
    if (height.trim()) url.searchParams.set("h", height.trim());
    if (openingArea.trim()) url.searchParams.set("oa", openingArea.trim());
    url.searchParams.set("type", brickType);
    url.searchParams.set("wall", wallType);
    url.searchParams.set("joint", joint.trim() || (unit === "metric" ? "10" : "0.375"));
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
    const attempt = calculate(length, height, openingArea, brickType, wallType, joint, waste, unit);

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
    setLength("");
    setHeight("");
    setOpeningArea("");
    setBrickType("modular");
    setWallType("veneer");
    setJoint(unit === "metric" ? "10" : "0.375");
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
      setError("Clipboard access was blocked. You can copy the URL from your browser address bar.");
    }
  }

  function handleUnitChange(nextUnit: UnitSystem) {
    if (nextUnit === unit) return;
    const factor = unit === "imperial" ? 0.3048 : 1 / 0.3048;
    const jointFactor = unit === "imperial" ? 25.4 : 1 / 25.4;
    setLength((current) => convertValue(current, factor));
    setHeight((current) => convertValue(current, factor));
    setOpeningArea((current) => convertValue(current, factor * factor));
    setJoint((current) => convertValue(current, jointFactor) || (nextUnit === "metric" ? "10" : "0.375"));
    setUnit(nextUnit);
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
  }

  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
      <section
        aria-labelledby={`${id}-inputs`}
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:col-span-5"
      >
        <div className="mb-5 flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <h2 id={`${id}-inputs`} className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <LayoutGrid aria-hidden="true" className="h-5 w-5 text-red-700" />
            Brick Wall Calculator Inputs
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
          <div role="alert" className="mb-4 flex gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
            <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleCalculate} className="space-y-4">
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-slate-800">Measurement system</legend>
            <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
              {(["imperial", "metric"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={unit === option}
                  onClick={() => handleUnitChange(option)}
                  className={`flex-1 rounded-md py-2 text-sm font-semibold ${
                    unit === option ? "bg-white text-red-700 shadow-sm" : "text-slate-600"
                  }`}
                >
                  {option === "imperial" ? "Imperial (ft)" : "Metric (m)"}
                </button>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor={`${id}-length`} className="mb-1.5 block text-sm font-semibold text-slate-800">
              Wall length ({dimensionUnit})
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
              placeholder={unit === "imperial" ? "e.g. 20" : "e.g. 6"}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor={`${id}-height`} className="mb-1.5 block text-sm font-semibold text-slate-800">
              Wall height ({dimensionUnit})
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
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder={unit === "imperial" ? "e.g. 8" : "e.g. 2.4"}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor={`${id}-wall-type`} className="mb-1.5 block text-sm font-semibold text-slate-800">
              Wall type / thickness
            </label>
            <select
              id={`${id}-wall-type`}
              value={wallType}
              onChange={(e) => {
                setWallType(e.target.value as WallType);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              className={inputClass}
            >
              {Object.entries(WALL_TYPES).map(([key, wall]) => (
                <option key={key} value={key}>
                  {wall.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Wall type determines whether you need a single wythe (1 layer) or double wythe (2 layers) of brick.
            </p>
          </div>

          <div className="pt-1">
            <button
              type="button"
              onClick={() => setShowAdvanced((prev) => !prev)}
              aria-expanded={showAdvanced}
              className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <span>Advanced options (brick size, mortar joint, openings, waste)</span>
              <span className="text-slate-500">{showAdvanced ? "Hide -" : "Show +"}</span>
            </button>
          </div>

          {showAdvanced && (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
          <div>
            <label htmlFor={`${id}-brick`} className="mb-1.5 block text-sm font-semibold text-slate-800">
              Brick size
            </label>
            <select
              id={`${id}-brick`}
              value={brickType}
              onChange={(e) => {
                setBrickType(e.target.value as BrickType);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              className={inputClass}
            >
              {Object.entries(BRICK_TYPES).map(([key, brick]) => (
                <option key={key} value={key}>
                  {brick.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`${id}-joint`} className="mb-1.5 block text-sm font-semibold text-slate-800">
              Mortar joint thickness ({jointUnit})
            </label>
            <input
              id={`${id}-joint`}
              name="joint"
              type="number"
              min="0.01"
              step="any"
              inputMode="decimal"
              value={joint}
              onChange={(e) => {
                setJoint(e.target.value);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder={unit === "imperial" ? "e.g. 0.375" : "e.g. 10"}
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500">
              Standard masonry joint is 3/8 in (10 mm). Common options: 1/4 in, 3/8 in, 1/2 in.
            </p>
          </div>

          <div>
            <label htmlFor={`${id}-opening-area`} className="mb-1.5 block text-sm font-semibold text-slate-800">
              Total door and window area ({areaUnit})
            </label>
            <input
              id={`${id}-opening-area`}
              name="openingArea"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={openingArea}
              onChange={(e) => {
                setOpeningArea(e.target.value);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder={unit === "imperial" ? "e.g. 24" : "e.g. 2.2"}
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Optional. Enter the combined area of all doors, windows, and other openings.
            </p>
          </div>

          <div>
            <label htmlFor={`${id}-waste`} className="mb-1.5 block text-sm font-semibold text-slate-800">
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
            <p className="mt-1 text-xs text-slate-500">
              A 5%–10% allowance is a common starting point; project needs vary.
            </p>
          </div>

            </div>
          )}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <LayoutGrid aria-hidden="true" className="h-5 w-5" />
            Calculate Brick Wall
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
            Brick Wall Calculation Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              {/* Headline AEO blocks */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">Estimated bricks required</p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {formatNumber(displayedResult.totalBricks, 0)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">Includes your waste allowance</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">Estimated mortar bags</p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(displayedResult.mortarBags, 0)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Based on {mortarBagLabel} coverage assumption
                  </p>
                </div>
              </div>

              {/* Secondary metrics */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                  <p className="text-[10px] font-bold uppercase text-slate-500">Approx. courses</p>
                  <p className="mt-1 text-xl font-bold text-slate-900">
                    {formatNumber(displayedResult.courses, 0)}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                  <p className="text-[10px] font-bold uppercase text-slate-500">Bricks per course</p>
                  <p className="mt-1 text-xl font-bold text-slate-900">
                    {formatNumber(displayedResult.bricksPerCourse, 0)}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                  <p className="text-[10px] font-bold uppercase text-slate-500">
                    {wallType === "cavity" ? "Wall ties" : "Wythes"}
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-900">
                    {wallType === "cavity"
                      ? formatNumber(displayedResult.wallTies, 0)
                      : displayedResult.layers}
                  </p>
                </div>
              </div>

              {/* Wall details */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-900">
                  <ShieldCheck aria-hidden="true" className="h-4 w-4 text-red-700" />
                  Wall details
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Wall type</dt>
                    <dd className="font-semibold text-slate-900">{WALL_TYPES[wallType].shortLabel}</dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Nominal wall thickness</dt>
                    <dd className="font-semibold text-slate-900">
                      {unit === "imperial"
                        ? `${formatNumber(displayedResult.wallThicknessIn)} in`
                        : `${formatNumber(displayedResult.wallThicknessIn * 25.4, 0)} mm`}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Wythes (layers)</dt>
                    <dd className="font-semibold text-slate-900">{displayedResult.layers}</dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Gross wall area</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.grossWallArea)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Openings deducted</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.openingArea)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Net wall area</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.wallArea)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Bricks per {areaUnit} (per wythe)</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.bricksPerLayer, 2)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Total coverage rate</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.bricksPerArea, 2)} / {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">Base brick quantity</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.baseBricks, 0)}
                    </dd>
                  </div>
                </dl>
              </div>
              {/* Calculation steps */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900">
                  <ArrowRight aria-hidden="true" className="h-4 w-4 text-red-700" />
                  Calculation steps
                </h3>
                <ol className="space-y-2 text-sm leading-6 text-slate-700">
                  {displayedResult.steps.map((step, index) => (
                    <li key={`${index}-${step}`} className="flex gap-2">
                      <span className="font-bold text-red-700">{index + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
                Estimate only. Mortar yield is assumed to be{" "}
                {unit === "imperial"
                  ? `${WALL_TYPES[wallType].mortarCoverageImperial} sq ft per 80-lb`
                  : `${WALL_TYPES[wallType].mortarCoverageMetric} sq m per 25-kg`}{" "}
                bag for a {WALL_TYPES[wallType].shortLabel.toLowerCase()} wall. Actual yield varies by
                product, joint size, workmanship, and wall details. Check the manufacturer&apos;s coverage
                and confirm quantities with your supplier.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <LayoutGrid aria-hidden="true" className="mb-3 h-10 w-10 text-red-300" />
              <h3 className="text-sm font-bold text-slate-800">Your brick wall estimate will appear here</h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter your wall dimensions, select a wall type and brick size, and calculate.
              </p>
              <div className="mt-4 rounded-lg bg-slate-50 p-3 text-xs leading-5 text-slate-600">
                Tip: Wall type determines whether bricks are doubled (double wythe or cavity walls).
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}