// app/brick-block/cinder-block-calculator/cinder-block-calculator-client.tsx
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
  LayoutGrid,
  RefreshCw,
  Ruler,
  Scale,
  Shield,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";
type WallApplication = "interior" | "exterior" | "garden";
type HeightMode = "height" | "courses";

type Props = {
  initialLength: string;
  initialHeight: string;
  initialCourses: string;
  initialHeightMode: string;
  initialOpeningArea: string;
  initialDepth: string;
  initialApplication: string;
  initialCap: string;
  initialWaste: string;
  initialUnit: string;
};

type Result = {
  grossArea: number;
  openingArea: number;
  wallArea: number;
  wallHeightDisplay: number;
  baseBlocks: number;
  totalBlocks: number;
  halfBlocks: number;
  capBlocks: number;
  courses: number;
  blocksPerCourse: number;
  mortarBags: number;
  mortarLabel: string;
  totalWeightLbs: number;
  wallPsf: number;
  deadLoadPerLF: number;
  steps: string[];
};

const BLOCK_DEPTHS: Record<
  string,
  { label: string; depthIn: number; weightLbs: number; coverageSqftPerBag: number }
> = {
  "4": { label: '4" cinder block (100 mm)', depthIn: 4, weightLbs: 25, coverageSqftPerBag: 26.7 },
  "6": { label: '6" cinder block (150 mm)', depthIn: 6, weightLbs: 30, coverageSqftPerBag: 24.9 },
  "8": { label: '8" cinder block (200 mm) — most common', depthIn: 8, weightLbs: 35, coverageSqftPerBag: 22.2 },
  "10": { label: '10" cinder block (250 mm)', depthIn: 10, weightLbs: 42, coverageSqftPerBag: 19.6 },
  "12": { label: '12" cinder block (300 mm)', depthIn: 12, weightLbs: 48, coverageSqftPerBag: 17.8 },
};

const APPLICATIONS: Record<
  WallApplication,
  {
    label: string;
    defaultWaste: number;
    defaultDepth: string;
    includeCapDefault: boolean;
    hint: string;
  }
> = {
  interior: {
    label: "Interior partition",
    defaultWaste: 3,
    defaultDepth: "4",
    includeCapDefault: false,
    hint: "Light, non-structural partitions. Typically 4\" or 6\" hollow block.",
  },
  exterior: {
    label: "Exterior / foundation wall",
    defaultWaste: 5,
    defaultDepth: "8",
    includeCapDefault: false,
    hint: "Standard 8\" block. Often grouted and reinforced — use the Concrete Block Calculator for grout and rebar.",
  },
  garden: {
    label: "Garden / landscape wall",
    defaultWaste: 5,
    defaultDepth: "8",
    includeCapDefault: true,
    hint: "Low decorative walls. Cap blocks finish the top and shed water.",
  },
};

const BLOCKS_PER_SQFT = 144 / (16 * 8); // 1.125 for standard 8x16 face
const HALF_BLOCK_FACTOR = 0.1;
const CAP_BLOCK_LENGTH_IN = 16;
const COURSE_HEIGHT_IN = 8;
const MAX_DIMENSION = 100000;
const SQFT_PER_SQM = 10.7639104167;
const LBS_PER_KG = 2.20462;
const FT_PER_M = 3.28084;

function isHeightMode(value: string): value is HeightMode {
  return value === "height" || value === "courses";
}

function isApplication(value: string): value is WallApplication {
  return value === "interior" || value === "exterior" || value === "garden";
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
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: decimals }).format(value);
}

function calculate(
  lengthRaw: string,
  heightRaw: string,
  coursesRaw: string,
  heightMode: HeightMode,
  openingAreaRaw: string,
  depthKey: string,
  includeCap: boolean,
  wasteRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const length = parsePositive(lengthRaw);
  if (length === null) {
    return { error: `Enter a wall length greater than zero (max ${MAX_DIMENSION}).` };
  }
  if (!BLOCK_DEPTHS[depthKey]) return { error: "Select a valid block depth." };

  let heightFt: number;
  let courses: number;

  if (heightMode === "courses") {
    const coursesInput = parsePositive(coursesRaw, 100);
    if (coursesInput === null) {
      return { error: "Enter a number of courses (1–100)." };
    }
    courses = Math.ceil(coursesInput);
    heightFt = (courses * COURSE_HEIGHT_IN) / 12;
  } else {
    const height = parsePositive(heightRaw);
    if (height === null) {
      return { error: `Enter a wall height greater than zero (max ${MAX_DIMENSION}).` };
    }
    heightFt = unit === "imperial" ? height : height * FT_PER_M;
    courses = Math.ceil((heightFt * 12) / COURSE_HEIGHT_IN);
  }

  const openingInput = openingAreaRaw.trim() === "" ? 0 : Number(openingAreaRaw);
  if (!Number.isFinite(openingInput) || openingInput < 0) {
    return { error: "Enter a valid opening area of zero or greater." };
  }
  const waste = parseNonNegative(wasteRaw, 100);
  if (waste === null) return { error: "Enter a waste allowance from 0% to 100%." };

  const depth = BLOCK_DEPTHS[depthKey];
  const lengthFt = unit === "imperial" ? length : length * FT_PER_M;
  const openingSqft = unit === "imperial" ? openingInput : openingInput * SQFT_PER_SQM;

  const grossArea = lengthFt * heightFt;
  if (!Number.isFinite(grossArea) || grossArea <= 0) {
    return { error: "These dimensions are too large to calculate." };
  }
  if (openingSqft >= grossArea) {
    return { error: "Total opening area must be smaller than the gross wall area." };
  }

  const wallArea = grossArea - openingSqft;

  const baseBlocks = wallArea * BLOCKS_PER_SQFT;
  const totalBlocks = Math.ceil(baseBlocks * (1 + waste / 100));
  const halfBlocks = Math.ceil(totalBlocks * HALF_BLOCK_FACTOR);
  const blocksPerCourse = Math.ceil((lengthFt * 12) / 16);

  const capBlocks = includeCap ? Math.ceil((lengthFt * 12) / CAP_BLOCK_LENGTH_IN) : 0;

  // Mortar
  const coverage = depth.coverageSqftPerBag;
  const mortarBags80lb = (wallArea / coverage) * (1 + waste / 100);
  const mortarBagsMetric = mortarBags80lb * 1.4545;
  const mortarBags = unit === "imperial" ? Math.ceil(mortarBags80lb) : Math.ceil(mortarBagsMetric);
  const mortarLabel = unit === "imperial" ? "80-lb bags" : "25-kg bags";

  // Weight (add ~3% for mortar on top of hollow block weight)
  const totalWeightLbs = totalBlocks * depth.weightLbs * 1.03;
  const wallPsf = totalWeightLbs / wallArea;
  const deadLoadPerLF = totalWeightLbs / lengthFt;

  const lengthDisplay = unit === "imperial" ? lengthFt : lengthFt / FT_PER_M;
  const wallHeightDisplay = unit === "imperial" ? heightFt : heightFt / FT_PER_M;
  const linearUnit = unit === "imperial" ? "ft" : "m";
  const areaDisplay = unit === "imperial" ? wallArea : wallArea / SQFT_PER_SQM;
  const grossDisplay = unit === "imperial" ? grossArea : grossArea / SQFT_PER_SQM;
  const openingDisplay = unit === "imperial" ? openingSqft : openingSqft / SQFT_PER_SQM;
  const areaUnit = unit === "imperial" ? "sq ft" : "sq m";

  const weightDisplay = unit === "imperial" ? totalWeightLbs : totalWeightLbs / LBS_PER_KG;
  const weightUnit = unit === "imperial" ? "lb" : "kg";
  const psfDisplay = unit === "imperial" ? wallPsf : (wallPsf / LBS_PER_KG) * SQFT_PER_SQM;
  const psfUnit = unit === "imperial" ? "psf" : "kg/m²";
  const deadLoadDisplay = unit === "imperial" ? deadLoadPerLF : (deadLoadPerLF / LBS_PER_KG) * FT_PER_M;
  const deadLoadUnit = unit === "imperial" ? "lb/ft" : "kg/m";

  const steps: string[] = [
    `Wall height: ${courses} courses × 8 in = ${formatNumber(wallHeightDisplay)} ${linearUnit}.`,
    `Gross wall area: ${formatNumber(lengthDisplay)} ${linearUnit} × ${formatNumber(wallHeightDisplay)} ${linearUnit} = ${formatNumber(grossDisplay)} ${areaUnit}.`,
    `Openings deducted: ${formatNumber(openingDisplay)} ${areaUnit}. Net area: ${formatNumber(areaDisplay)} ${areaUnit}.`,
    `Coverage rate: 1.125 cinder blocks per sq ft (≈ 12.11 per sq m; nominal 8 × 16 in face, 3/8 in joints).`,
    `Base block count: ${formatNumber(areaDisplay)} ${areaUnit} × 1.125 = ${formatNumber(baseBlocks, 0)} blocks.`,
    `Waste allowance: ${waste}%. Order ${totalBlocks} standard blocks plus ~${halfBlocks} half blocks.`,
  ];

  if (includeCap) {
    steps.push(
      `Cap blocks: ceil(${formatNumber(lengthFt * 12)} in ÷ 16 in for ${formatNumber(lengthDisplay)} ${linearUnit}) = ${capBlocks} caps for one top row.`,
    );
  }

  steps.push(
    `Mortar: ${mortarBags} ${mortarLabel} (${formatNumber(coverage, 1)} sq ft per 80-lb bag for ${depth.depthIn}" block).`,
  );
  steps.push(
    `Total wall weight: ${totalBlocks} × ${depth.weightLbs} lb × 1.03 (mortar) ≈ ${formatNumber(weightDisplay, 0)} ${weightUnit}.`,
  );
  steps.push(
    `Wall dead load: ${formatNumber(psfDisplay, 1)} ${psfUnit} (${formatNumber(deadLoadDisplay, 1)} ${deadLoadUnit} per linear ${linearUnit}).`,
  );

  return {
    result: {
      grossArea: grossDisplay,
      openingArea: openingDisplay,
      wallArea: areaDisplay,
      wallHeightDisplay,
      baseBlocks,
      totalBlocks,
      halfBlocks,
      capBlocks,
      courses,
      blocksPerCourse,
      mortarBags,
      mortarLabel,
      totalWeightLbs,
      wallPsf: psfDisplay,
      deadLoadPerLF: deadLoadDisplay,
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

export default function CinderBlockCalculatorClient({
  initialLength,
  initialHeight,
  initialCourses,
  initialHeightMode,
  initialOpeningArea,
  initialDepth,
  initialApplication,
  initialCap,
  initialWaste,
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [length, setLength] = useState(initialLength);
  const [height, setHeight] = useState(initialHeight);
  const [courses, setCourses] = useState(initialCourses);
  const [heightMode, setHeightMode] = useState<HeightMode>(
    isHeightMode(initialHeightMode) ? initialHeightMode : "height",
  );
  const [openingArea, setOpeningArea] = useState(initialOpeningArea);
  const [depthKey, setDepthKey] = useState(BLOCK_DEPTHS[initialDepth] ? initialDepth : "8");
  const [application, setApplication] = useState<WallApplication>(
    isApplication(initialApplication) ? initialApplication : "garden",
  );
  const [includeCap, setIncludeCap] = useState(
    initialCap === "true" || (initialCap === "" && APPLICATIONS["garden"].includeCapDefault),
  );
  const [waste, setWaste] = useState(
    initialWaste || String(APPLICATIONS["garden"].defaultWaste),
  );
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
    if (!initialLength || (!initialHeight && !initialCourses)) return null;
    const attempt = calculate(
      initialLength,
      initialHeight,
      initialCourses,
      isHeightMode(initialHeightMode) ? initialHeightMode : "height",
      initialOpeningArea || "0",
      BLOCK_DEPTHS[initialDepth] ? initialDepth : "8",
      initialCap === "true" || (initialCap === "" && APPLICATIONS["garden"].includeCapDefault),
      initialWaste || "5",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialLength,
    initialHeight,
    initialCourses,
    initialHeightMode,
    initialOpeningArea,
    initialDepth,
    initialCap,
    initialWaste,
    initialUnit,
  ]);

  const [hasCalculated, setHasCalculated] = useState(
    Boolean(initialLength && (initialHeight || initialCourses) && initialCalculation),
  );
  const displayedResult = result ?? (hasCalculated ? initialCalculation : null);

  function createShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    if (length.trim()) url.searchParams.set("l", length.trim());
    if (heightMode === "courses") {
      if (courses.trim()) url.searchParams.set("c", courses.trim());
    } else {
      if (height.trim()) url.searchParams.set("h", height.trim());
    }
    url.searchParams.set("hm", heightMode);
    if (openingArea.trim()) url.searchParams.set("oa", openingArea.trim());
    url.searchParams.set("depth", depthKey);
    url.searchParams.set("app", application);
    url.searchParams.set("cap", includeCap ? "true" : "false");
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
      courses,
      heightMode,
      openingArea,
      depthKey,
      includeCap,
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
    setCourses("");
    setHeightMode("height");
    setOpeningArea("");
    setDepthKey("8");
    setApplication("garden");
    setIncludeCap(true);
    setWaste(String(APPLICATIONS["garden"].defaultWaste));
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
      setError("Clipboard access was blocked. Copy the URL from the address bar.");
    }
  }

  function handleApplicationChange(next: WallApplication) {
    setApplication(next);
    setWaste(String(APPLICATIONS[next].defaultWaste));
    if (next === "garden") setIncludeCap(true);
    setResult(null);
    setHasCalculated(false);
    setCopied(false);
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
          <h2 id={`${id}-inputs`} className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <Layers aria-hidden="true" className="h-5 w-5 text-red-700" />
            Cinder Block Inputs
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
            <label htmlFor={`${id}-application`} className="mb-1.5 block text-sm font-semibold text-slate-800">
              Wall application
            </label>
            <select
              id={`${id}-application`}
              value={application}
              onChange={(e) => handleApplicationChange(e.target.value as WallApplication)}
              className={inputClass}
            >
              {Object.entries(APPLICATIONS).map(([key, a]) => (
                <option key={key} value={key}>
                  {a.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs leading-5 text-slate-500">{APPLICATIONS[application].hint}</p>
          </div>

          <div>
            <label htmlFor={`${id}-length`} className="mb-1.5 block text-sm font-semibold text-slate-800">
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

          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-slate-800">Specify height by</legend>
            <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
              {(["height", "courses"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={heightMode === option}
                  onClick={() => {
                    setHeightMode(option);
                    setResult(null);
                    setHasCalculated(false);
                  }}
                  className={`flex-1 rounded-md py-2 text-sm font-semibold ${
                    heightMode === option ? "bg-white text-red-700 shadow-sm" : "text-slate-600"
                  }`}
                >
                  {option === "height" ? `Wall height (${dimensionUnit})` : "Number of courses"}
                </button>
              ))}
            </div>
          </fieldset>

          {heightMode === "height" ? (
            <div>
              <label htmlFor={`${id}-height`} className="mb-1.5 block text-sm font-semibold text-slate-800">
                Wall height ({dimensionUnit})
              </label>
              <input
                id={`${id}-height`}
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                value={height}
                onChange={(e) => {
                  setHeight(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                }}
                placeholder={unit === "imperial" ? "e.g. 8" : "e.g. 2.4"}
                className={inputClass}
              />
              <p className="mt-1 text-xs text-slate-500">Each course is 8 inches (nominal) tall.</p>
            </div>
          ) : (
            <div>
              <label htmlFor={`${id}-courses`} className="mb-1.5 block text-sm font-semibold text-slate-800">
                Number of courses
              </label>
              <input
                id={`${id}-courses`}
                type="number"
                min="1"
                max="100"
                step="1"
                inputMode="numeric"
                value={courses}
                onChange={(e) => {
                  setCourses(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                }}
                placeholder="e.g. 12"
                className={inputClass}
              />
              <p className="mt-1 text-xs text-slate-500">
                {courses && Number(courses) > 0
                  ? `≈ ${formatNumber((Number(courses) * 8) / 12)} ft (${formatNumber(Number(courses) * 8 * 25.4, 0)} mm) tall.`
                  : "8 in per course. A typical garden wall is 3–6 courses."}
              </p>
            </div>
          )}

          <div>
            <label htmlFor={`${id}-depth`} className="mb-1.5 block text-sm font-semibold text-slate-800">
              Block depth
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
          </div>

          <div className="pt-1">
            <button
              type="button"
              onClick={() => setShowAdvanced((prev) => !prev)}
              aria-expanded={showAdvanced}
              className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <span>Advanced options (openings, cap blocks, waste)</span>
              <span className="text-slate-500">{showAdvanced ? "Hide -" : "Show +"}</span>
            </button>
          </div>

          {showAdvanced && (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
          <div>
            <label htmlFor={`${id}-opening`} className="mb-1.5 block text-sm font-semibold text-slate-800">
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
              placeholder={unit === "imperial" ? "e.g. 24" : "e.g. 2.2"}
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Optional. Combined area of doors, windows, and other openings.
            </p>
          </div>

          <div>
            <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
              <input
                type="checkbox"
                checked={includeCap}
                onChange={(e) => {
                  setIncludeCap(e.target.checked);
                  setResult(null);
                  setHasCalculated(false);
                }}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-red-700 focus:ring-red-600"
              />
              <span>
                <span className="block text-sm font-semibold text-slate-800">
                  Include cap blocks
                </span>
                <span className="block text-xs leading-5 text-slate-500">
                  Adds one top row of 16-inch cap blocks. Recommended for garden walls.
                </span>
              </span>
            </label>
          </div>

          <div>
            <label htmlFor={`${id}-waste`} className="mb-1.5 block text-sm font-semibold text-slate-800">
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
              3% for interior partitions, 5% for exterior/garden walls. Higher for complex geometry.
            </p>
          </div>

            </div>
          )}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <LayoutGrid aria-hidden="true" className="h-5 w-5" />
            Calculate Cinder Blocks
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
            Cinder Block Calculation Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              {/* Headline */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">Cinder blocks needed</p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {formatNumber(displayedResult.totalBlocks, 0)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    + {formatNumber(displayedResult.halfBlocks, 0)} half blocks
                    {displayedResult.capBlocks > 0 ? ` + ${displayedResult.capBlocks} caps` : ""}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">Mortar bags</p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(displayedResult.mortarBags, 0)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">{displayedResult.mortarLabel}</p>
                </div>
              </div>

              {/* Weight summary */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                  <p className="flex items-center justify-center gap-1 text-[10px] font-bold uppercase text-slate-500">
                    <Scale aria-hidden="true" className="h-3 w-3" /> Total weight
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-900">
                    {unit === "imperial"
                      ? formatNumber(displayedResult.totalWeightLbs / 2000, 2)
                      : formatNumber(displayedResult.totalWeightLbs / LBS_PER_KG, 0)}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {unit === "imperial" ? "US tons" : "kg"}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                  <p className="text-[10px] font-bold uppercase text-slate-500">Wall weight</p>
                  <p className="mt-1 text-xl font-bold text-slate-900">
                    {formatNumber(displayedResult.wallPsf, 1)}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {unit === "imperial" ? "psf" : "kg/m²"}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                  <p className="text-[10px] font-bold uppercase text-slate-500">Dead load</p>
                  <p className="mt-1 text-xl font-bold text-slate-900">
                    {formatNumber(displayedResult.deadLoadPerLF, 0)}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {unit === "imperial" ? "lb/ft" : "kg/m"}
                  </p>
                </div>
              </div>

              {/* Wall details */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Ruler aria-hidden="true" className="h-4 w-4 text-red-700" />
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
                    <dt className="text-slate-600">Wall height</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.wallHeightDisplay)}{" "}
                      {unit === "imperial" ? "ft" : "m"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Courses (rows)</dt>
                    <dd className="font-semibold text-slate-900">{displayedResult.courses}</dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Blocks per course</dt>
                    <dd className="font-semibold text-slate-900">{displayedResult.blocksPerCourse}</dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Base blocks (before waste)</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.baseBlocks, 0)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">Half blocks (10% of total)</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.halfBlocks, 0)}
                    </dd>
                  </div>
                </dl>
              </div>

              {includeCap && displayedResult.capBlocks > 0 && (
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-900">
                    <Shield aria-hidden="true" className="h-4 w-4 text-red-700" />
                    Cap blocks
                  </h3>
                  <p className="text-sm text-slate-700">
                    <strong className="text-slate-900">{displayedResult.capBlocks}</strong> cap
                    blocks for a single top row. Cap blocks (typically 8×16×2 or 8×16×4 inch) finish
                    the wall top and help shed water — essential for garden and landscape walls.
                  </p>
                </div>
              )}
              {/* Steps */}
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
                Estimate only. Cinder block quantities, weights, and cap-block counts vary with actual
                unit dimensions and joint workmanship. Weight figures assume hollow 8 × 8 × 16 inch
                blocks with typical cinder/fly-ash aggregate. Grouted or reinforced walls weigh
                significantly more — use the Concrete Block Calculator for grout and rebar. Confirm all
                quantities and dead loads with your supplier and, for structural or retaining walls,
                with a licensed engineer.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[320px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Layers aria-hidden="true" className="mb-3 h-10 w-10 text-red-300" />
              <h3 className="text-sm font-bold text-slate-800">Your cinder block estimate will appear here</h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter wall length, then specify height in feet/metres or by number of courses.
              </p>
              <div className="mt-4 rounded-lg bg-slate-50 p-3 text-xs leading-5 text-slate-600">
                Tip: A typical garden wall is 3–6 courses (2–4 ft) tall and finishes with cap blocks.
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}