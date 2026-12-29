// app/brick-block/block-wall-calculator/block-wall-calculator-client.tsx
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
  LayoutGrid,
  RefreshCw,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";

type WallType = "partition" | "standard" | "retaining" | "reinforced";

type BlockDepthKey = "4" | "6" | "8" | "10" | "12";

type GroutMode = "none" | "partial" | "full";

type Props = {
  initialLength: string;
  initialHeight: string;
  initialOpeningArea: string;
  initialWallType: string;
  initialDepth: string;
  initialGrout: string;
  initialWaste: string;
  initialUnit: string;
};

type Result = {
  grossWallArea: number;
  openingArea: number;
  netWallArea: number;
  blocksPerSqFt: number;
  blocksPerSqM: number;
  courses: number;
  blocksBase: number;
  blocksWithWaste: number;
  halfBlocks: number;
  mortarBags: number;
  mortarLabel: string;
  groutVolume: number;
  groutUnit: string;
  verticalBars: number;
  rebarLength: number;
  steps: string[];
};

const WALL_TYPES: Record<
  WallType,
  {
    label: string;
    defaultDepth: BlockDepthKey;
    defaultGrout: GroutMode;
    rebar: boolean;
    note: string;
  }
> = {
  partition: {
    label: "Interior / non-bearing partition",
    defaultDepth: "4",
    defaultGrout: "none",
    rebar: false,
    note: "Light dividing walls; typically hollow block without reinforcement",
  },
  standard: {
    label: "Standard CMU wall (exterior / load-bearing)",
    defaultDepth: "8",
    defaultGrout: "partial",
    rebar: true,
    note: "Most common 8-inch block wall with periodic vertical cells grouted",
  },
  retaining: {
    label: "Retaining wall block",
    defaultDepth: "8",
    defaultGrout: "full",
    rebar: true,
    note: "Earth-retaining wall; full grouting and structural engineering recommended",
  },
  reinforced: {
    label: "Fully reinforced & grouted wall",
    defaultDepth: "12",
    defaultGrout: "full",
    rebar: true,
    note: "Heavy structural or high-load wall with all cores grouted and rebar",
  },
};

/** Nominal 8 × 16 in block face with 3/8 in mortar joint => 1.125 blocks/sq ft. */
const BLOCK_DEPTHS: Record<
  BlockDepthKey,
  { label: string; depthIn: number; coverageSqftPerBag: number }
> = {
  "4": { label: '4" block (100 mm) — 8 × 16 in face', depthIn: 4, coverageSqftPerBag: 26.7 },
  "6": { label: '6" block (150 mm) — 8 × 16 in face', depthIn: 6, coverageSqftPerBag: 24.9 },
  "8": {
    label: '8" block (200 mm) — 8 × 16 in face (most common)',
    depthIn: 8,
    coverageSqftPerBag: 22.2,
  },
  "10": { label: '10" block (250 mm) — 8 × 16 in face', depthIn: 10, coverageSqftPerBag: 19.6 },
  "12": { label: '12" block (300 mm) — 8 × 16 in face', depthIn: 12, coverageSqftPerBag: 17.8 },
};

const GROUT_OPTIONS: Record<GroutMode, { label: string; factor: number }> = {
  none: { label: "None (hollow cores)", factor: 0 },
  partial: { label: "Partial (vertical cells + bond beam)", factor: 0.4 },
  full: { label: "Full (all cores grouted)", factor: 1 },
};

const BLOCKS_PER_SQ_FT = 144 / (16 * 8); // 1.125
const SQ_FT_PER_SQ_M = 10.7639104167;
const FT_PER_M = 3.28084;
const CU_FT_PER_CU_YD = 27;
const CU_M_PER_CU_FT = 0.0283168;
const MAX_DIMENSION = 100000;

function isWallType(value: string): value is WallType {
  return Object.prototype.hasOwnProperty.call(WALL_TYPES, value);
}

function isBlockDepth(value: string): value is BlockDepthKey {
  return Object.prototype.hasOwnProperty.call(BLOCK_DEPTHS, value);
}

function isGroutMode(value: string): value is GroutMode {
  return Object.prototype.hasOwnProperty.call(GROUT_OPTIONS, value);
}

function parsePositive(value: string): number | null {
  if (!value.trim()) return null;
  const number = Number(value);
  return Number.isFinite(number) && number > 0 && number <= MAX_DIMENSION
    ? number
    : null;
}

function parseWaste(value: string): number | null {
  if (!value.trim()) return 0;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 && number <= 100
    ? number
    : null;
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
  wallType: WallType,
  depthKey: BlockDepthKey,
  groutMode: GroutMode,
  wasteRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const length = parsePositive(lengthRaw);
  const height = parsePositive(heightRaw);
  const openingInput =
    openingAreaRaw.trim() === "" ? 0 : Number(openingAreaRaw);
  const waste = parseWaste(wasteRaw);

  if (length === null || height === null) {
    return {
      error: `Enter a length and height greater than zero and no greater than ${MAX_DIMENSION}.`,
    };
  }
  if (
    !Number.isFinite(openingInput) ||
    openingInput < 0 ||
    openingInput > MAX_DIMENSION * MAX_DIMENSION
  ) {
    return { error: "Enter a valid opening area of zero or greater." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }

  const grossWallArea = length * height;
  if (!Number.isFinite(grossWallArea) || grossWallArea <= 0) {
    return {
      error:
        "These dimensions are too large to calculate. Check your measurements.",
    };
  }
  if (openingInput >= grossWallArea) {
    return {
      error: "Total opening area must be smaller than the gross wall area.",
    };
  }

  const openingArea = openingInput;
  const netWallArea = grossWallArea - openingArea;

  const lengthFt = unit === "imperial" ? length : length * FT_PER_M;
  const heightFt = unit === "imperial" ? height : height * FT_PER_M;
  const netAreaSqFt =
    unit === "imperial" ? netWallArea : netWallArea * SQ_FT_PER_SQ_M;

  const wall = WALL_TYPES[wallType];
  const depth = BLOCK_DEPTHS[depthKey];
  const grout = GROUT_OPTIONS[groutMode];

  const blocksPerSqFt = BLOCKS_PER_SQ_FT;
  const blocksPerSqM = blocksPerSqFt * SQ_FT_PER_SQ_M;

  const blocksBase = netAreaSqFt * blocksPerSqFt;
  const blocksWithWaste = Math.ceil(blocksBase * (1 + waste / 100));
  const halfBlocks = Math.ceil(blocksWithWaste * 0.1);
  const courses = Math.ceil((heightFt * 12) / 8);

  const mortarBags80lb =
    (netAreaSqFt / depth.coverageSqftPerBag) * (1 + waste / 100);
  const mortarBags =
    unit === "imperial"
      ? Math.ceil(mortarBags80lb)
      : Math.ceil(mortarBags80lb * 1.4545);
  const mortarLabel = unit === "imperial" ? "80-lb bags" : "25-kg bags";

  const groutCuFt =
    netAreaSqFt * (0.3 * (depth.depthIn / 8)) * grout.factor * (1 + waste / 100);
  const groutVolume =
    unit === "imperial"
      ? groutCuFt / CU_FT_PER_CU_YD
      : groutCuFt * CU_M_PER_CU_FT;
  const groutUnit = unit === "imperial" ? "cu yd" : "m³";

  const verticalBars = wall.rebar ? Math.ceil(lengthFt / 4) + 1 : 0;
  const rebarLengthFt = wall.rebar
    ? verticalBars * (heightFt + 2) + (lengthFt + 2)
    : 0;
  const rebarLength =
    unit === "imperial" ? rebarLengthFt : rebarLengthFt / FT_PER_M;

  const areaLabel = unit === "imperial" ? "sq ft" : "sq m";
  const dimLabel = unit === "imperial" ? "ft" : "m";
  const rebarLabel = unit === "imperial" ? "ft" : "m";

  const steps: string[] = [
    `Gross wall area: ${formatNumber(length)} ${dimLabel} × ${formatNumber(height)} ${dimLabel} = ${formatNumber(grossWallArea)} ${areaLabel}.`,
    `Openings deducted: ${formatNumber(openingArea)} ${areaLabel}. Net wall area: ${formatNumber(netWallArea)} ${areaLabel}.`,
    `Block coverage: 1.125 blocks per sq ft (${formatNumber(blocksPerSqM, 2)} per sq m) for nominal 8 × 16 in face with 3/8 in joints.`,
    `Base blocks: ${formatNumber(netAreaSqFt)} sq ft × 1.125 = ${formatNumber(blocksBase, 1)} blocks (${courses} courses of 8 in).`,
    `Waste allowance ${waste}% → ${formatNumber(blocksWithWaste, 0)} full blocks plus ~${halfBlocks} half blocks.`,
    `Mortar estimate: ${mortarBags} ${mortarLabel} (based on ${formatNumber(depth.coverageSqftPerBag, 1)} sq ft per 80-lb bag for ${depth.depthIn}" block).`,
  ];

  if (grout.factor > 0) {
    steps.push(
      `Grout (${grout.label.toLowerCase()}): ${formatNumber(groutVolume, 2)} ${groutUnit} including ${waste}% waste.`,
    );
  } else {
    steps.push("Grout: none (hollow block cores).");
  }

  if (wall.rebar) {
    steps.push(
      `Rebar estimate: ${verticalBars} vertical #4 bars (@ 4 ft O.C.) + top bond beam ≈ ${formatNumber(rebarLength, 1)} ${rebarLabel} total.`,
    );
  } else {
    steps.push("Rebar: not included for a non-bearing partition.");
  }

  return {
    result: {
      grossWallArea,
      openingArea,
      netWallArea,
      blocksPerSqFt,
      blocksPerSqM,
      courses,
      blocksBase,
      blocksWithWaste,
      halfBlocks,
      mortarBags,
      mortarLabel,
      groutVolume,
      groutUnit,
      verticalBars,
      rebarLength,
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

export default function BlockWallCalculatorClient({
  initialLength,
  initialHeight,
  initialOpeningArea,
  initialWallType,
  initialDepth,
  initialGrout,
  initialWaste,
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [length, setLength] = useState(initialLength);
  const [height, setHeight] = useState(initialHeight);
  const [openingArea, setOpeningArea] = useState(initialOpeningArea);
  const [wallType, setWallType] = useState<WallType>(
    isWallType(initialWallType) ? initialWallType : "standard",
  );
  const [depthKey, setDepthKey] = useState<BlockDepthKey>(
    isBlockDepth(initialDepth)
      ? initialDepth
      : WALL_TYPES[isWallType(initialWallType) ? initialWallType : "standard"]
          .defaultDepth,
  );
  const [groutMode, setGroutMode] = useState<GroutMode>(
    isGroutMode(initialGrout)
      ? initialGrout
      : WALL_TYPES[isWallType(initialWallType) ? initialWallType : "standard"]
          .defaultGrout,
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

  const areaUnit = unit === "imperial" ? "sq ft" : "sq m";
  const dimensionUnit = unit === "imperial" ? "feet" : "metres";
  const rebarUnit = unit === "imperial" ? "ft total" : "m total";

  const initialCalculation = useMemo(() => {
    if (!initialLength || !initialHeight) return null;
    const resolvedWall = isWallType(initialWallType)
      ? initialWallType
      : "standard";
    const resolvedDepth = isBlockDepth(initialDepth)
      ? initialDepth
      : WALL_TYPES[resolvedWall].defaultDepth;
    const resolvedGrout = isGroutMode(initialGrout)
      ? initialGrout
      : WALL_TYPES[resolvedWall].defaultGrout;

    const attempt = calculate(
      initialLength,
      initialHeight,
      initialOpeningArea || "0",
      resolvedWall,
      resolvedDepth,
      resolvedGrout,
      initialWaste || "5",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialLength,
    initialHeight,
    initialOpeningArea,
    initialWallType,
    initialDepth,
    initialGrout,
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
    url.searchParams.set("wt", wallType);
    url.searchParams.set("depth", depthKey);
    url.searchParams.set("grout", groutMode);
    url.searchParams.set("waste", waste.trim() || "0");
    url.searchParams.set("u", unit);
    return url;
  }

  function syncUrl() {
    const url = createShareUrl();
    router.replace(`${pathname}${url.search}`, { scroll: false });
  }

  function handleWallTypeChange(nextType: WallType) {
    setWallType(nextType);
    setDepthKey(WALL_TYPES[nextType].defaultDepth);
    setGroutMode(WALL_TYPES[nextType].defaultGrout);
    setResult(null);
    setHasCalculated(false);
    setCopied(false);
  }

  function handleCalculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const attempt = calculate(
      length,
      height,
      openingArea,
      wallType,
      depthKey,
      groutMode,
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
    setWallType("standard");
    setDepthKey(WALL_TYPES.standard.defaultDepth);
    setGroutMode(WALL_TYPES.standard.defaultGrout);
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
        "Clipboard access was blocked. You can copy the URL from your browser address bar.",
      );
    }
  }

  function handleUnitChange(nextUnit: UnitSystem) {
    if (nextUnit === unit) return;
    const factor = unit === "imperial" ? 0.3048 : 1 / 0.3048;
    setLength((current) => convertValue(current, factor));
    setHeight((current) => convertValue(current, factor));
    setOpeningArea((current) => convertValue(current, factor * factor));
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
          <h2
            id={`${id}-inputs`}
            className="flex items-center gap-2 text-lg font-bold text-slate-900"
          >
            <LayoutGrid aria-hidden="true" className="h-5 w-5 text-red-700" />
            Block Wall Inputs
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
              name="length"
              type="number"
              min="0"
              max={MAX_DIMENSION}
              step="any"
              inputMode="decimal"
              required
              value={length}
              onChange={(event) => {
                setLength(event.target.value);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder={unit === "imperial" ? "e.g. 24" : "e.g. 7.5"}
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
              name="height"
              type="number"
              min="0"
              max={MAX_DIMENSION}
              step="any"
              inputMode="decimal"
              required
              value={height}
              onChange={(event) => {
                setHeight(event.target.value);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder={unit === "imperial" ? "e.g. 8" : "e.g. 2.4"}
              className={inputClass}
            />
          </div>

          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            aria-expanded={showAdvanced}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <span>Advanced Options (Openings, Wall Type, Grout &amp; Waste)</span>
            <span className="text-slate-500">{showAdvanced ? "Hide" : "Show"}</span>
          </button>

          {showAdvanced && (
            <div className="space-y-4">
          <div>
            <label
              htmlFor={`${id}-opening-area`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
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
              onChange={(event) => {
                setOpeningArea(event.target.value);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder={unit === "imperial" ? "e.g. 24" : "e.g. 2.2"}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor={`${id}-wall-type`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Wall type
            </label>
            <select
              id={`${id}-wall-type`}
              value={wallType}
              onChange={(event) =>
                handleWallTypeChange(event.target.value as WallType)
              }
              className={inputClass}
            >
              {Object.entries(WALL_TYPES).map(([key, w]) => (
                <option key={key} value={key}>
                  {w.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              {WALL_TYPES[wallType].note}.
            </p>
          </div>

          <div>
            <label
              htmlFor={`${id}-depth`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Block depth (thickness)
            </label>
            <select
              id={`${id}-depth`}
              value={depthKey}
              onChange={(event) => {
                setDepthKey(event.target.value as BlockDepthKey);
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

          <div>
            <label
              htmlFor={`${id}-grout`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Core grouting
            </label>
            <select
              id={`${id}-grout`}
              value={groutMode}
              onChange={(event) => {
                setGroutMode(event.target.value as GroutMode);
                setResult(null);
                setHasCalculated(false);
              }}
              className={inputClass}
            >
              {Object.entries(GROUT_OPTIONS).map(([key, g]) => (
                <option key={key} value={key}>
                  {g.label}
                </option>
              ))}
            </select>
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
              name="waste"
              type="number"
              min="0"
              max="100"
              step="any"
              inputMode="decimal"
              value={waste}
              onChange={(event) => {
                setWaste(event.target.value);
                setResult(null);
                setHasCalculated(false);
              }}
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500">
              3%–5% for straightforward block walls; higher for corners or
              cuts.
            </p>
          </div>

            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <BrickWall aria-hidden="true" className="h-5 w-5" />
            Calculate Block Wall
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
            Block Wall Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Blocks needed (with waste)
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {formatNumber(displayedResult.blocksWithWaste, 0)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    + {formatNumber(displayedResult.halfBlocks, 0)} half blocks
                    ({displayedResult.courses} courses)
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Coverage rate
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(
                      unit === "imperial"
                        ? displayedResult.blocksPerSqFt
                        : displayedResult.blocksPerSqM,
                      2,
                    )}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    blocks / {areaUnit}
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-3 text-center">
                  <p className="text-[11px] font-bold uppercase text-slate-600">
                    Grout fill
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-amber-900">
                    {displayedResult.groutVolume > 0
                      ? formatNumber(displayedResult.groutVolume, 2)
                      : "—"}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-500">
                    {displayedResult.groutVolume > 0
                      ? displayedResult.groutUnit
                      : "hollow"}
                  </p>
                </div>
                <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3 text-center">
                  <p className="text-[11px] font-bold uppercase text-slate-600">
                    Rebar estimate
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-blue-900">
                    {displayedResult.rebarLength > 0
                      ? formatNumber(displayedResult.rebarLength, 1)
                      : "—"}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-500">
                    {displayedResult.rebarLength > 0
                      ? `${rebarUnit} (${displayedResult.verticalBars} vert.)`
                      : "n/a"}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                  <p className="text-[11px] font-bold uppercase text-slate-600">
                    Mortar (approx.)
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-slate-900">
                    {displayedResult.mortarBags}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-500">
                    {displayedResult.mortarLabel}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-900">
                  Wall details
                </h3>
                <dl className="space-y-2 text-sm">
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
                      {formatNumber(displayedResult.netWallArea)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Wall type</dt>
                    <dd className="font-semibold text-slate-900">
                      {WALL_TYPES[wallType].label.split(" (")[0]}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">Blocks before waste</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.blocksBase, 1)}
                    </dd>
                  </div>
                </dl>
              </div>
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
                Estimate only. Block counts assume standard nominal 8 × 16 in
                CMU faces with 3/8 in mortar joints. Grout fill and rebar
                figures are planning estimates and do not replace structural
                engineering, soil pressure calculations, footing design, or
                local building code requirements for load-bearing or retaining
                walls.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <BrickWall
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your block wall estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter wall dimensions, choose a wall type and block depth, and
                calculate blocks, mortar, grout, and rebar.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}