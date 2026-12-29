// app/brick-block/brick-calculator/brick-calculator-client.tsx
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

type BrickType =
  | "modular"
  | "standard"
  | "queen"
  | "king"
  | "roman"
  | "norman"
  | "utility"
  | "closure";

type JointKey = "0.25" | "0.375" | "0.5";
type BondKey = "running" | "stack" | "common" | "english" | "flemish";

type Props = {
  initialLength: string;
  initialHeight: string;
  initialOpeningArea: string;
  initialBrickType: string;
  initialJoint: string;
  initialBond: string;
  initialWaste: string;
  initialUnit: string;
};

type Result = {
  grossWallArea: number;
  openingArea: number;
  netWallArea: number;
  bricksPerSqFt: number;
  bricksPerSqM: number;
  bricksBase: number;
  bondCorrectionPct: number;
  bricksAfterBond: number;
  bricksWithWaste: number;
  mortarBags: number;
  steps: string[];
};

/** Brick face dimensions in inches (length × height). */
const BRICK_TYPES: Record<
  BrickType,
  { label: string; lengthIn: number; heightIn: number; bricksPerBag: number }
> = {
  modular: {
    label: "Modular — 7⅝ × 2¼ in (most common US)",
    lengthIn: 7.625,
    heightIn: 2.25,
    bricksPerBag: 163,
  },
  standard: {
    label: "Standard — 8 × 2¼ in (non-modular)",
    lengthIn: 8,
    heightIn: 2.25,
    bricksPerBag: 163,
  },
  queen: {
    label: "Queen — 7⅝ × 2¾ in",
    lengthIn: 7.625,
    heightIn: 2.75,
    bricksPerBag: 143,
  },
  king: {
    label: "King — 9⅝ × 2¾ in",
    lengthIn: 9.625,
    heightIn: 2.75,
    bricksPerBag: 127,
  },
  roman: {
    label: "Roman — 11⅝ × 1⅝ in",
    lengthIn: 11.625,
    heightIn: 1.625,
    bricksPerBag: 191,
  },
  norman: {
    label: "Norman — 11⅝ × 2¼ in",
    lengthIn: 11.625,
    heightIn: 2.25,
    bricksPerBag: 163,
  },
  utility: {
    label: "Utility — 11⅝ × 3⅝ in",
    lengthIn: 11.625,
    heightIn: 3.625,
    bricksPerBag: 114,
  },
  closure: {
    label: "Closure — 7⅝ × 3⅝ in",
    lengthIn: 7.625,
    heightIn: 3.625,
    bricksPerBag: 143,
  },
};

const JOINT_OPTIONS: Record<JointKey, { label: string; valueIn: number }> = {
  "0.25": { label: '1/4" joint', valueIn: 0.25 },
  "0.375": { label: '3/8" joint (standard)', valueIn: 0.375 },
  "0.5": { label: '1/2" joint', valueIn: 0.5 },
};

/** Bond-pattern correction factors (applied to net brick count before waste). */
const BOND_OPTIONS: Record<
  BondKey,
  { label: string; correctionPct: number; note: string }
> = {
  running: {
    label: "Running bond (stretcher)",
    correctionPct: 0,
    note: "Most common; no quantity correction",
  },
  stack: {
    label: "Stack bond",
    correctionPct: 0,
    note: "Aligned joints; same face count, more waste in practice",
  },
  common: {
    label: "Common bond (headers every 5th course)",
    correctionPct: 20,
    note: "Full headers add ~20% bricks",
  },
  english: {
    label: "English bond (headers every 2nd course)",
    correctionPct: 50,
    note: "Full headers add ~50% bricks",
  },
  flemish: {
    label: "Flemish bond (alternate headers)",
    correctionPct: 33.33,
    note: "Full headers add ~33% bricks",
  },
};

const SQ_FT_PER_SQ_M = 10.7639;
const MAX_DIMENSION = 100000;

function isBrickType(value: string): value is BrickType {
  return Object.prototype.hasOwnProperty.call(BRICK_TYPES, value);
}
function isJointKey(value: string): value is JointKey {
  return Object.prototype.hasOwnProperty.call(JOINT_OPTIONS, value);
}
function isBondKey(value: string): value is BondKey {
  return Object.prototype.hasOwnProperty.call(BOND_OPTIONS, value);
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
  brickType: BrickType,
  jointKey: JointKey,
  bondKey: BondKey,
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
      error: "These dimensions are too large to calculate. Check your measurements.",
    };
  }
  if (openingInput >= grossWallArea) {
    return {
      error: "Total opening area must be smaller than the gross wall area.",
    };
  }

  const openingArea = openingInput;
  const netWallArea = grossWallArea - openingArea;

  const brick = BRICK_TYPES[brickType];
  const joint = JOINT_OPTIONS[jointKey];
  const bond = BOND_OPTIONS[bondKey];

  const moduleLengthIn = brick.lengthIn + joint.valueIn;
  const moduleHeightIn = brick.heightIn + joint.valueIn;
  const moduleAreaSqIn = moduleLengthIn * moduleHeightIn;
  const bricksPerSqFt = 144 / moduleAreaSqIn;
  const bricksPerSqM = bricksPerSqFt * SQ_FT_PER_SQ_M;

  const coverage = unit === "imperial" ? bricksPerSqFt : bricksPerSqM;

  const bricksBase = netWallArea * coverage;
  const bricksAfterBond = bricksBase * (1 + bond.correctionPct / 100);
  const bricksWithWaste = Math.ceil(bricksAfterBond * (1 + waste / 100));

  const mortarBags = Math.ceil(bricksWithWaste / brick.bricksPerBag);

  const areaLabel = unit === "imperial" ? "sq ft" : "sq m";
  const dimLabel = unit === "imperial" ? "ft" : "m";

  const steps: string[] = [
    `Gross wall area: ${formatNumber(length)} ${dimLabel} × ${formatNumber(height)} ${dimLabel} = ${formatNumber(grossWallArea)} ${areaLabel}.`,
    `Openings deducted: ${formatNumber(openingArea)} ${areaLabel}. Net wall area: ${formatNumber(netWallArea)} ${areaLabel}.`,
    `Module size for ${brick.label} with ${joint.label}: (${formatNumber(brick.lengthIn, 3)} + ${formatNumber(joint.valueIn, 3)}) × (${formatNumber(brick.heightIn, 3)} + ${formatNumber(joint.valueIn, 3)}) = ${formatNumber(moduleAreaSqIn, 3)} sq in.`,
    `Coverage: 144 ÷ ${formatNumber(moduleAreaSqIn, 3)} = ${formatNumber(bricksPerSqFt, 3)} bricks/sq ft (${formatNumber(bricksPerSqM, 3)} bricks/m²).`,
    `Bricks before bond correction: ${formatNumber(netWallArea)} ${areaLabel} × ${formatNumber(coverage, 3)} = ${formatNumber(bricksBase, 1)} bricks.`,
    `Bond pattern: ${bond.label} — ${bond.note}. Correction: +${formatNumber(bond.correctionPct, 1)}% → ${formatNumber(bricksAfterBond, 1)} bricks.`,
    `Waste allowance: ${waste}% → ${formatNumber(bricksWithWaste, 0)} bricks (rounded up).`,
    `Approximate mortar bags (80-lb, ${brick.bricksPerBag} bricks/bag): ceil(${formatNumber(bricksWithWaste, 0)} ÷ ${brick.bricksPerBag}) = ${mortarBags} bags.`,
  ];

  return {
    result: {
      grossWallArea,
      openingArea,
      netWallArea,
      bricksPerSqFt,
      bricksPerSqM,
      bricksBase,
      bondCorrectionPct: bond.correctionPct,
      bricksAfterBond,
      bricksWithWaste,
      mortarBags,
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

export default function BrickCalculatorClient({
  initialLength,
  initialHeight,
  initialOpeningArea,
  initialBrickType,
  initialJoint,
  initialBond,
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
  const [jointKey, setJointKey] = useState<JointKey>(
    isJointKey(initialJoint) ? initialJoint : "0.375",
  );
  const [bondKey, setBondKey] = useState<BondKey>(
    isBondKey(initialBond) ? initialBond : "running",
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

  const initialCalculation = useMemo(() => {
    if (!initialLength || !initialHeight) return null;
    const attempt = calculate(
      initialLength,
      initialHeight,
      initialOpeningArea || "0",
      isBrickType(initialBrickType) ? initialBrickType : "modular",
      isJointKey(initialJoint) ? initialJoint : "0.375",
      isBondKey(initialBond) ? initialBond : "running",
      initialWaste || "10",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialLength,
    initialHeight,
    initialOpeningArea,
    initialBrickType,
    initialJoint,
    initialBond,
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
    url.searchParams.set("type", brickType);
    url.searchParams.set("joint", jointKey);
    url.searchParams.set("bond", bondKey);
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
      height,
      openingArea,
      brickType,
      jointKey,
      bondKey,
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
    setBrickType("modular");
    setJointKey("0.375");
    setBondKey("running");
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
            <LayoutGrid aria-hidden="true" className="h-5 w-5 text-red-700" />
            Brick Calculator Inputs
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
            <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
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
            <span>Advanced Options (Openings, Brick Type, Joint &amp; Waste)</span>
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
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Optional. Deduct doors, windows, and other openings.
            </p>
          </div>

          <div>
            <label
              htmlFor={`${id}-brick-type`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Brick type
            </label>
            <select
              id={`${id}-brick-type`}
              value={brickType}
              onChange={(event) => {
                setBrickType(event.target.value as BrickType);
                setResult(null);
                setHasCalculated(false);
              }}
              className={inputClass}
            >
              {Object.entries(BRICK_TYPES).map(([key, b]) => (
                <option key={key} value={key}>
                  {b.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor={`${id}-joint`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Mortar joint thickness
            </label>
            <select
              id={`${id}-joint`}
              value={jointKey}
              onChange={(event) => {
                setJointKey(event.target.value as JointKey);
                setResult(null);
                setHasCalculated(false);
              }}
              className={inputClass}
            >
              {Object.entries(JOINT_OPTIONS).map(([key, j]) => (
                <option key={key} value={key}>
                  {j.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor={`${id}-bond`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Bond pattern
            </label>
            <select
              id={`${id}-bond`}
              value={bondKey}
              onChange={(event) => {
                setBondKey(event.target.value as BondKey);
                setResult(null);
                setHasCalculated(false);
              }}
              className={inputClass}
            >
              {Object.entries(BOND_OPTIONS).map(([key, b]) => (
                <option key={key} value={key}>
                  {b.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Running bond is the base. Bonds with full headers require more
              bricks because each header exposes the short end.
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
              5%–10% is common for cuts and breakage; use 15%+ for complex
              patterns.
            </p>
          </div>

            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <LayoutGrid aria-hidden="true" className="h-5 w-5" />
            Calculate Bricks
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
            Brick Calculation Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Bricks needed (with waste)
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {formatNumber(displayedResult.bricksWithWaste, 0)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Rounded up to whole bricks
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Coverage rate
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(
                      unit === "imperial"
                        ? displayedResult.bricksPerSqFt
                        : displayedResult.bricksPerSqM,
                      2,
                    )}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    bricks / {areaUnit}
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                  <p className="text-[11px] font-bold uppercase text-slate-600">
                    Net wall area
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-slate-900">
                    {formatNumber(displayedResult.netWallArea)}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-500">{areaUnit}</p>
                </div>
                <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-3 text-center">
                  <p className="text-[11px] font-bold uppercase text-slate-600">
                    Bond correction
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-amber-900">
                    +{formatNumber(displayedResult.bondCorrectionPct, 1)}%
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-500">
                    {BOND_OPTIONS[bondKey].label.split(" (")[0]}
                  </p>
                </div>
                <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3 text-center">
                  <p className="text-[11px] font-bold uppercase text-slate-600">
                    Mortar (approx.)
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-blue-900">
                    {displayedResult.mortarBags}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-500">80-lb bags</p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-900">
                  Project details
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
                    <dt className="text-slate-600">Brick type</dt>
                    <dd className="font-semibold text-slate-900">
                      {BRICK_TYPES[brickType].label.split(" — ")[0]}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Joint thickness</dt>
                    <dd className="font-semibold text-slate-900">
                      {JOINT_OPTIONS[jointKey].label}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Bricks before bond</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.bricksBase, 1)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">Bricks after bond</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.bricksAfterBond, 1)}
                    </dd>
                  </div>
                </dl>
              </div>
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
                Estimate only. Coverage rates assume the selected brick face
                size and joint thickness. Bond correction follows BIA
                Technical Note 10 for full-header bonds. Mortar bags are
                approximate (80-lb pre-blended mix) and depend on joint depth,
                workmanship, and product yield. Confirm the brick size and
                coverage with your manufacturer and use the Mortar Calculator
                for a detailed mortar estimate.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <LayoutGrid aria-hidden="true" className="mb-3 h-10 w-10 text-red-300" />
              <h3 className="text-sm font-bold text-slate-800">
                Your brick estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter wall dimensions, choose a brick type, joint, and bond
                pattern, and calculate the brick count.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}