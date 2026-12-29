// app/brick-block/concrete-block-calculator/concrete-block-calculator-client.tsx
"use client";

import { useId, useMemo, useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  BrickWall,
  Check,
  CheckCircle2,
  Copy,
  Droplets,
  LayoutGrid,
  RefreshCw,
  Shield,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";
type Grouting = "none" | "partial" | "full";
type Reinforcement = "none" | "standard";

type Props = {
  initialLength: string;
  initialHeight: string;
  initialOpeningArea: string;
  initialDepth: string;
  initialGrouting: string;
  initialReinforcement: string;
  initialWaste: string;
  initialUnit: string;
};

type Result = {
  grossArea: number;
  openingArea: number;
  wallArea: number;
  baseBlocks: number;
  totalBlocks: number;
  halfBlocks: number;
  courses: number;
  blocksPerCourse: number;
  mortarBags: number;
  mortarLabel: string;
  groutCuFt: number;
  groutDisplay: number;
  groutUnit: string;
  verticalBars: number;
  verticalRebarFt: number;
  horizontalRebarFt: number;
  ladderRebarFt: number;
  bondBeamBlocks: number;
  steps: string[];
};

const BLOCK_DEPTHS: Record<
  string,
  { label: string; depthIn: number; coverageSqftPerBag: number }
> = {
  "4": { label: '4" CMU (100 mm)', depthIn: 4, coverageSqftPerBag: 26.7 },
  "6": { label: '6" CMU (150 mm)', depthIn: 6, coverageSqftPerBag: 24.9 },
  "8": {
    label: '8" CMU (200 mm) — most common',
    depthIn: 8,
    coverageSqftPerBag: 22.2,
  },
  "10": { label: '10" CMU (250 mm)', depthIn: 10, coverageSqftPerBag: 19.6 },
  "12": { label: '12" CMU (300 mm)', depthIn: 12, coverageSqftPerBag: 17.8 },
};

// Standard 8x16 nominal face (incl. 3/8" joint) => 1.125 blocks per sq ft
const BLOCKS_PER_SQFT = 144 / (16 * 8); // 1.125
const MAX_DIMENSION = 100000;
const SQFT_PER_SQM = 10.7639104167;

function isGrouting(value: string): value is Grouting {
  return value === "none" || value === "partial" || value === "full";
}

function isReinforcement(value: string): value is Reinforcement {
  return value === "none" || value === "standard";
}

function parsePositive(value: string, max = MAX_DIMENSION): number | null {
  if (!value.trim()) return null;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 && n <= max ? n : null;
}

function parseNonNegative(value: string, max = 1000): number | null {
  if (!value.trim()) return 0;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 && n <= max ? n : null;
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
  depthKey: string,
  grouting: Grouting,
  reinforcement: Reinforcement,
  wasteRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const length = parsePositive(lengthRaw);
  const height = parsePositive(heightRaw);
  const openingInput =
    openingAreaRaw.trim() === "" ? 0 : Number(openingAreaRaw);
  const waste = parseNonNegative(wasteRaw, 100);

  if (length === null || height === null) {
    return {
      error: `Enter a wall length and height greater than zero (max ${MAX_DIMENSION}).`,
    };
  }
  if (!Number.isFinite(openingInput) || openingInput < 0) {
    return { error: "Enter a valid opening area of zero or greater." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }
  if (!BLOCK_DEPTHS[depthKey]) {
    return { error: "Select a valid block depth." };
  }

  const depth = BLOCK_DEPTHS[depthKey];

  // Convert to feet for internal math
  const lengthFt = unit === "imperial" ? length : length * 3.28084;
  const heightFt = unit === "imperial" ? height : height * 3.28084;
  const openingSqft =
    unit === "imperial" ? openingInput : openingInput * SQFT_PER_SQM;

  const grossArea = lengthFt * heightFt;
  if (!Number.isFinite(grossArea) || grossArea <= 0) {
    return { error: "These dimensions are too large to calculate." };
  }
  if (openingSqft >= grossArea) {
    return {
      error: "Total opening area must be smaller than the gross wall area.",
    };
  }

  const wallArea = grossArea - openingSqft;

  // Block quantity
  const baseBlocks = wallArea * BLOCKS_PER_SQFT;
  const totalBlocks = Math.ceil(baseBlocks * (1 + waste / 100));
  const halfBlocks = Math.ceil(totalBlocks * 0.1);

  // Courses & per-course
  const courses = Math.ceil((heightFt * 12) / 8);
  const blocksPerCourse = Math.ceil((lengthFt * 12) / 16);

  // Mortar — 80-lb bag imperial, 25-kg bag metric
  const coverage = depth.coverageSqftPerBag;
  const mortarBags80lb = (wallArea / coverage) * (1 + waste / 100);
  const mortarBagsMetric = mortarBags80lb * 1.4545;
  const mortarBags =
    unit === "imperial"
      ? Math.ceil(mortarBags80lb)
      : Math.ceil(mortarBagsMetric);
  const mortarLabel = unit === "imperial" ? "80-lb bags" : "25-kg bags";

  // Grout — cubic feet per sq ft of wall, fully grouted
  const groutCuFtPerSqft = 0.3 * (depth.depthIn / 8);
  const groutFactor = grouting === "none" ? 0 : grouting === "partial" ? 0.4 : 1;
  const groutCuFt =
    wallArea * groutCuFtPerSqft * groutFactor * (1 + waste / 100);
  const groutCuYd = groutCuFt / 27;
  const groutM3 = groutCuFt * 0.0283168;
  const groutDisplay = unit === "imperial" ? groutCuYd : groutM3;
  const groutUnit = unit === "imperial" ? "cu yd" : "m³";

  // Rebar & bond beam
  let verticalBars = 0;
  let verticalRebarFt = 0;
  let horizontalRebarFt = 0;
  let ladderRebarFt = 0;
  let bondBeamBlocks = 0;

  if (reinforcement === "standard") {
    verticalBars = Math.ceil(lengthFt / 4) + 1;
    verticalRebarFt = verticalBars * (heightFt + 2);
    horizontalRebarFt = lengthFt + 2;
    bondBeamBlocks = blocksPerCourse;
    const ladderCourses = Math.max(0, Math.floor((courses - 1) / 2));
    ladderRebarFt = ladderCourses * lengthFt;
  }

  // Display conversions
  const areaDisplay =
    unit === "imperial" ? wallArea : wallArea / SQFT_PER_SQM;
  const grossDisplay =
    unit === "imperial" ? grossArea : grossArea / SQFT_PER_SQM;
  const openingDisplay =
    unit === "imperial" ? openingSqft : openingSqft / SQFT_PER_SQM;
  const areaUnit = unit === "imperial" ? "sq ft" : "sq m";
  const linearUnit = unit === "imperial" ? "ft" : "m";
  const verticalRebarDisplay =
    unit === "imperial" ? verticalRebarFt : verticalRebarFt / 3.28084;
  const horizontalRebarDisplay =
    unit === "imperial" ? horizontalRebarFt : horizontalRebarFt / 3.28084;
  const ladderDisplay =
    unit === "imperial" ? ladderRebarFt : ladderRebarFt / 3.28084;

  const steps: string[] = [
    `Gross wall area: ${formatNumber(grossDisplay)} ${areaUnit}.`,
    `Openings deducted: ${formatNumber(openingDisplay)} ${areaUnit}. Net wall area: ${formatNumber(areaDisplay)} ${areaUnit}.`,
    `Block coverage rate: 1.125 blocks per sq ft (≈ 12.11 per sq m; nominal 8 × 16 in face incl. 3/8 in joint).`,
    `Base block quantity: ${formatNumber(areaDisplay)} ${areaUnit} × 1.125 = ${formatNumber(baseBlocks, 0)} blocks.`,
    `Waste allowance: ${waste}%. Total blocks to order: ${totalBlocks}.`,
    `Approx. courses: ${courses} (8 in / 203 mm nominal height). Approx. blocks per course: ${blocksPerCourse}.`,
    `Mortar estimate: ${mortarBags} ${mortarLabel} (based on ${formatNumber(coverage, 1)} sq ft coverage per 80-lb bag for ${depth.depthIn}" CMU).`,
  ];

  if (grouting !== "none") {
    steps.push(
      `Grout: ${grouting === "partial" ? "partial (verticals + bond beam)" : "fully grouted"} — ${formatNumber(groutDisplay)} ${groutUnit}.`,
    );
  }

  if (reinforcement === "standard") {
    steps.push(
      `Vertical rebar: ${verticalBars} × #4 bars (~${formatNumber(verticalRebarDisplay)} ${linearUnit} total, incl. 2 ft / 0.6 m laps).`,
    );
    steps.push(
      `Horizontal bond beam rebar: ~${formatNumber(horizontalRebarDisplay)} ${linearUnit} in top bond beam (${bondBeamBlocks} bond beam blocks).`,
    );
    steps.push(
      `Ladder (bed-joint) reinforcement: ~${formatNumber(ladderDisplay)} ${linearUnit} (every other course).`,
    );
  }

  return {
    result: {
      grossArea: grossDisplay,
      openingArea: openingDisplay,
      wallArea: areaDisplay,
      baseBlocks,
      totalBlocks,
      halfBlocks,
      courses,
      blocksPerCourse,
      mortarBags,
      mortarLabel,
      groutCuFt,
      groutDisplay,
      groutUnit,
      verticalBars,
      verticalRebarFt: verticalRebarDisplay,
      horizontalRebarFt: horizontalRebarDisplay,
      ladderRebarFt: ladderDisplay,
      bondBeamBlocks,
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

export default function ConcreteBlockCalculatorClient({
  initialLength,
  initialHeight,
  initialOpeningArea,
  initialDepth,
  initialGrouting,
  initialReinforcement,
  initialWaste,
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [length, setLength] = useState(initialLength);
  const [height, setHeight] = useState(initialHeight);
  const [openingArea, setOpeningArea] = useState(initialOpeningArea);
  const [depthKey, setDepthKey] = useState(
    BLOCK_DEPTHS[initialDepth] ? initialDepth : "8",
  );
  const [grouting, setGrouting] = useState<Grouting>(
    isGrouting(initialGrouting) ? initialGrouting : "none",
  );
  const [reinforcement, setReinforcement] = useState<Reinforcement>(
    isReinforcement(initialReinforcement) ? initialReinforcement : "none",
  );
  const [waste, setWaste] = useState(initialWaste || "5");
  const [unit, setUnit] = useState<UnitSystem>(
    initialUnit === "metric" ? "metric" : "imperial",
  );
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100";

  const dimensionUnit = unit === "imperial" ? "feet" : "metres";
  const areaUnit = unit === "imperial" ? "sq ft" : "sq m";

  const initialCalculation = useMemo(() => {
    if (!initialLength || !initialHeight) return null;
    const attempt = calculate(
      initialLength,
      initialHeight,
      initialOpeningArea || "0",
      BLOCK_DEPTHS[initialDepth] ? initialDepth : "8",
      isGrouting(initialGrouting) ? initialGrouting : "none",
      isReinforcement(initialReinforcement) ? initialReinforcement : "none",
      initialWaste || "5",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialLength,
    initialHeight,
    initialOpeningArea,
    initialDepth,
    initialGrouting,
    initialReinforcement,
    initialWaste,
    initialUnit,
  ]);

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
    url.searchParams.set("depth", depthKey);
    url.searchParams.set("grout", grouting);
    url.searchParams.set("rebar", reinforcement);
    url.searchParams.set("waste", waste.trim() || "5");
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
      height,
      openingArea,
      depthKey,
      grouting,
      reinforcement,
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
    setLength("");
    setHeight("");
    setOpeningArea("");
    setDepthKey("8");
    setGrouting("none");
    setReinforcement("none");
    setWaste("5");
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
        "Clipboard access was blocked. Copy the URL from the address bar.",
      );
    }
  }

  function handleUnitChange(nextUnit: UnitSystem) {
    if (nextUnit === unit) return;
    const factor = unit === "imperial" ? 0.3048 : 1 / 0.3048;
    setLength((v) => convertValue(v, factor));
    setHeight((v) => convertValue(v, factor));
    setOpeningArea((v) => convertValue(v, factor * factor));
    setUnit(nextUnit);
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
  }

  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
      {/* INPUTS */}
      <section
        aria-labelledby={`${id}-inputs`}
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:col-span-5"
      >
        <div className="mb-5 flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <h2
            id={`${id}-inputs`}
            className="flex items-center gap-2 text-lg font-bold text-slate-900"
          >
            <BrickWall aria-hidden="true" className="h-5 w-5 text-red-700" />
            Concrete Block Inputs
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

          <div>
            <label
              htmlFor={`${id}-length`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Wall length ({dimensionUnit})
            </label>
            <input
              id={`${id}-length`}
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              required
              value={length}
              onChange={(e) => {
                setLength(e.target.value);
                setResult(null);
                setHasCalculated(false);
              }}
              placeholder={unit === "imperial" ? "e.g. 20" : "e.g. 6"}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor={`${id}-height`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Wall height ({dimensionUnit})
            </label>
            <input
              id={`${id}-height`}
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              required
              value={height}
              onChange={(e) => {
                setHeight(e.target.value);
                setResult(null);
                setHasCalculated(false);
              }}
              placeholder={unit === "imperial" ? "e.g. 8" : "e.g. 2.4"}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor={`${id}-depth`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Block depth (wall thickness)
            </label>
            <select
              id={`${id}-depth`}
              value={depthKey}
              onChange={(e) => {
                setDepthKey(e.target.value);
                setResult(null);
                setHasCalculated(false);
              }}
              className={inputClass}
            >
              {Object.entries(BLOCK_DEPTHS).map(([key, b]) => (
                <option key={key} value={key}>
                  {b.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              8&quot; is the most common block for exterior and structural
              walls.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            aria-expanded={showAdvanced}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <span>Advanced Options (Openings, Grouting, Rebar &amp; Waste)</span>
            <span className="text-slate-500">{showAdvanced ? "Hide" : "Show"}</span>
          </button>

          {showAdvanced && (
            <div className="space-y-4">
          <div>
            <label
              htmlFor={`${id}-opening`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Total door/window opening area ({areaUnit})
            </label>
            <input
              id={`${id}-opening`}
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={openingArea}
              onChange={(e) => {
                setOpeningArea(e.target.value);
                setResult(null);
                setHasCalculated(false);
              }}
              placeholder={unit === "imperial" ? "e.g. 42" : "e.g. 3.9"}
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Optional. Combined area of all doors, windows, and other
              openings.
            </p>
          </div>

          <div>
            <label
              htmlFor={`${id}-grouting`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Grouting
            </label>
            <select
              id={`${id}-grouting`}
              value={grouting}
              onChange={(e) => {
                setGrouting(e.target.value as Grouting);
                setResult(null);
                setHasCalculated(false);
              }}
              className={inputClass}
            >
              <option value="none">None — hollow block only</option>
              <option value="partial">Partial — verticals + bond beam</option>
              <option value="full">Fully grouted</option>
            </select>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Grout is often required in reinforced walls and at corners.
            </p>
          </div>

          <div>
            <label
              htmlFor={`${id}-rebar`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Reinforcement
            </label>
            <select
              id={`${id}-rebar`}
              value={reinforcement}
              onChange={(e) => {
                setReinforcement(e.target.value as Reinforcement);
                setResult(null);
                setHasCalculated(false);
              }}
              className={inputClass}
            >
              <option value="none">None</option>
              <option value="standard">
                Standard — #4 verticals @ 4&apos; O.C. + top bond beam
              </option>
            </select>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Standard covers typical residential / light-commercial reinforced
              walls. Taller or structural walls may need more.
            </p>
          </div>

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
            <p className="mt-1 text-xs text-slate-500">
              3%–5% is typical for straightforward CMU walls. Add more for
              complex geometry.
            </p>
          </div>

            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <LayoutGrid aria-hidden="true" className="h-5 w-5" />
            Calculate Concrete Blocks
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

      {/* RESULTS */}
      <section
        aria-labelledby={`${id}-results`}
        className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 shadow-sm sm:p-6 lg:col-span-7"
      >
        <div className="mb-4 flex items-center gap-2 border-b border-slate-200 pb-3">
          <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-red-700" />
          <h2 id={`${id}-results`} className="text-lg font-bold text-slate-900">
            Concrete Block Calculation Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              {/* Headline */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Concrete blocks needed
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {formatNumber(displayedResult.totalBlocks, 0)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Includes waste allowance
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Mortar bags
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(displayedResult.mortarBags, 0)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {displayedResult.mortarLabel}
                  </p>
                </div>
              </div>

              {/* Grout + Rebar summary */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                  <p className="flex items-center justify-center gap-1 text-[10px] font-bold uppercase text-slate-500">
                    <Droplets aria-hidden="true" className="h-3 w-3" /> Grout
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-900">
                    {formatNumber(displayedResult.groutDisplay, 2)}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {displayedResult.groutUnit}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                  <p className="flex items-center justify-center gap-1 text-[10px] font-bold uppercase text-slate-500">
                    <Shield aria-hidden="true" className="h-3 w-3" /> Vert. bars
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-900">
                    {formatNumber(displayedResult.verticalBars, 0)}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {unit === "imperial" ? "#4 @ 4' O.C." : "#4 @ 1.2 m O.C."}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                  <p className="text-[10px] font-bold uppercase text-slate-500">
                    Courses
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-900">
                    {formatNumber(displayedResult.courses, 0)}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {displayedResult.blocksPerCourse} blocks/course
                  </p>
                </div>
              </div>

              {/* Wall details */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-900">
                  <BrickWall
                    aria-hidden="true"
                    className="h-4 w-4 text-red-700"
                  />
                  Wall details
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Gross wall area</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.grossArea)} {areaUnit}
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
                    <dt className="text-slate-600">
                      Base blocks (before waste)
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.baseBlocks, 0)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">
                      Half blocks (10% of total)
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.halfBlocks, 0)}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Reinforcement details */}
              {reinforcement !== "none" && (
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-900">
                    <Shield aria-hidden="true" className="h-4 w-4 text-red-700" />
                    Reinforcement takeoff
                  </h3>
                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                      <dt className="text-slate-600">Vertical rebar (#4)</dt>
                      <dd className="font-semibold text-slate-900">
                        {displayedResult.verticalBars} bars ·{" "}
                        {formatNumber(displayedResult.verticalRebarFt)}{" "}
                        {unit === "imperial" ? "ft" : "m"}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                      <dt className="text-slate-600">
                        Horizontal bond beam rebar
                      </dt>
                      <dd className="font-semibold text-slate-900">
                        {formatNumber(displayedResult.horizontalRebarFt)}{" "}
                        {unit === "imperial" ? "ft" : "m"}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                      <dt className="text-slate-600">
                        Bond beam blocks (top course)
                      </dt>
                      <dd className="font-semibold text-slate-900">
                        {formatNumber(displayedResult.bondBeamBlocks, 0)}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-slate-600">
                        Ladder (bed joint) reinforcement
                      </dt>
                      <dd className="font-semibold text-slate-900">
                        {formatNumber(displayedResult.ladderRebarFt)}{" "}
                        {unit === "imperial" ? "ft" : "m"}
                      </dd>
                    </div>
                  </dl>
                </div>
              )}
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

              <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
                Estimate only. Actual quantities vary with block dimensions,
                joint thickness, grouting requirements, reinforcement design, and
                site conditions. Grout and rebar estimates are based on typical
                residential practice (verticals at 4 ft O.C., top bond beam) and
                should be confirmed by a structural engineer for load-bearing or
                retaining walls. Check block and mortar coverage with your
                supplier before ordering.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[320px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <BrickWall
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your concrete block estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter wall dimensions, choose block depth, and pick a grouting +
                reinforcement option.
              </p>
              <div className="mt-4 rounded-lg bg-slate-50 p-3 text-xs leading-5 text-slate-600">
                Tip: Standard 8&quot; × 8&quot; × 16&quot; CMU covers 1.125
                blocks per square foot.
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}