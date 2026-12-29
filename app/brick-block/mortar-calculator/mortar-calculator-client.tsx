// app/brick-block/mortar-calculator/mortar-calculator-client.tsx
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

type WallType =
  | "brick-single"
  | "brick-double"
  | "block-4"
  | "block-6"
  | "block-8"
  | "block-10"
  | "block-12";

type JointKey = "0.125" | "0.25" | "0.375" | "0.5";

type Props = {
  initialLength: string;
  initialHeight: string;
  initialOpeningArea: string;
  initialWallType: string;
  initialJoint: string;
  initialWaste: string;
  initialUnit: string;
};

type Result = {
  wallArea: number;
  grossWallArea: number;
  openingArea: number;
  mortarVolumeCuFt: number;
  mortarVolumeCuM: number;
  bags: number;
  mortarRateCuFtPerSqFt: number;
  mortarRateCuMPerSqM: number;
  unitsNeeded: number;
  steps: string[];
};

/**
 * Mortar rates are calibrated for standard 3/8-inch joints (empirical masonry
 * estimating values):
 *   - Brick, single wythe (3-5/8"): ~0.0204 cu ft per sq ft of wall
 *   - Block, 8" CMU: ~0.024 cu ft per sq ft of wall
 *
 * Rates scale linearly with wall thickness (multi-wythe, block depth) and
 * with joint thickness (thicker joints use more mortar).
 */
const WALL_TYPES: Record<
  WallType,
  {
    label: string;
    masonry: "brick" | "block";
    thicknessIn: number;
    mortarRateCuFtPerSqFt: number;
    unitsPerSqFt: number;
  }
> = {
  "brick-single": {
    label: "Brick — single wythe (3-5/8 in)",
    masonry: "brick",
    thicknessIn: 3.625,
    mortarRateCuFtPerSqFt: 0.0204,
    unitsPerSqFt: 6.857,
  },
  "brick-double": {
    label: "Brick — double wythe (8 in)",
    masonry: "brick",
    thicknessIn: 8,
    mortarRateCuFtPerSqFt: 0.041,
    unitsPerSqFt: 13.714,
  },
  "block-4": {
    label: 'Concrete block — 4" CMU',
    masonry: "block",
    thicknessIn: 4,
    mortarRateCuFtPerSqFt: 0.015,
    unitsPerSqFt: 1.125,
  },
  "block-6": {
    label: 'Concrete block — 6" CMU',
    masonry: "block",
    thicknessIn: 6,
    mortarRateCuFtPerSqFt: 0.02,
    unitsPerSqFt: 1.125,
  },
  "block-8": {
    label: 'Concrete block — 8" CMU (standard)',
    masonry: "block",
    thicknessIn: 8,
    mortarRateCuFtPerSqFt: 0.024,
    unitsPerSqFt: 1.125,
  },
  "block-10": {
    label: 'Concrete block — 10" CMU',
    masonry: "block",
    thicknessIn: 10,
    mortarRateCuFtPerSqFt: 0.028,
    unitsPerSqFt: 1.125,
  },
  "block-12": {
    label: 'Concrete block — 12" CMU',
    masonry: "block",
    thicknessIn: 12,
    mortarRateCuFtPerSqFt: 0.032,
    unitsPerSqFt: 1.125,
  },
};

const JOINT_OPTIONS: Record<JointKey, { label: string; valueIn: number }> = {
  "0.125": { label: '1/8" joint', valueIn: 0.125 },
  "0.25": { label: '1/4" joint', valueIn: 0.25 },
  "0.375": { label: '3/8" joint (standard)', valueIn: 0.375 },
  "0.5": { label: '1/2" joint', valueIn: 0.5 },
};

const STANDARD_JOINT_IN = 0.375;
const BAG_VOLUME_CU_FT = 0.7; // 80 lb pre-blended mortar mix
const BAG_VOLUME_CU_M = 0.0136; // 25 kg pre-blended mortar mix
const CU_FT_PER_CU_M = 35.3147;
const SQ_FT_PER_SQ_M = 10.7639;
const MAX_DIMENSION = 100000;

function isWallType(value: string): value is WallType {
  return Object.prototype.hasOwnProperty.call(WALL_TYPES, value);
}

function isJointKey(value: string): value is JointKey {
  return Object.prototype.hasOwnProperty.call(JOINT_OPTIONS, value);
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
  jointKey: JointKey,
  wasteRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const length = parsePositive(lengthRaw);
  const height = parsePositive(heightRaw);
  const openingAreaInput =
    openingAreaRaw.trim() === "" ? 0 : Number(openingAreaRaw);
  const waste = parseWaste(wasteRaw);

  if (length === null || height === null) {
    return {
      error: `Enter a length and height greater than zero and no greater than ${MAX_DIMENSION}.`,
    };
  }
  if (
    !Number.isFinite(openingAreaInput) ||
    openingAreaInput < 0 ||
    openingAreaInput > MAX_DIMENSION * MAX_DIMENSION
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

  if (openingAreaInput >= grossWallArea) {
    return {
      error: "Total opening area must be smaller than the gross wall area.",
    };
  }
  const openingArea = openingAreaInput;
  const wallArea = grossWallArea - openingArea;

  const wall = WALL_TYPES[wallType];
  const joint = JOINT_OPTIONS[jointKey];

  // Base rate is calibrated for 3/8" joints; scale linearly with joint thickness.
  const jointFactor = joint.valueIn / STANDARD_JOINT_IN;

  // Imperial: area in sq ft, mortar volume in cu ft.
  const mortarRateCuFtPerSqFt = wall.mortarRateCuFtPerSqFt * jointFactor;
  const mortarVolumeCuFtBase = wallArea * mortarRateCuFtPerSqFt;
  const mortarVolumeCuFt = mortarVolumeCuFtBase * (1 + waste / 100);
  const bagsImperial = Math.ceil(mortarVolumeCuFt / BAG_VOLUME_CU_FT);
  const unitsNeeded = Math.ceil(
    wallArea * wall.unitsPerSqFt * (1 + waste / 100),
  );

  // Metric equivalents (always populated so the UI can switch units).
  const mortarRateCuMPerSqM =
    (mortarRateCuFtPerSqFt / CU_FT_PER_CU_M) * SQ_FT_PER_SQ_M;
  const mortarVolumeCuM = mortarVolumeCuFt / CU_FT_PER_CU_M;
  const bagsMetric = Math.ceil(mortarVolumeCuM / BAG_VOLUME_CU_M);

  const bags = unit === "imperial" ? bagsImperial : bagsMetric;

  const areaLabel = unit === "imperial" ? "sq ft" : "sq m";
  const lengthUnit = unit === "imperial" ? "ft" : "m";
  const volumeLabel = unit === "imperial" ? "cu ft" : "cu m";
  const shownVolume =
    unit === "imperial" ? mortarVolumeCuFt : mortarVolumeCuM;
  const shownRate =
    unit === "imperial" ? mortarRateCuFtPerSqFt : mortarRateCuMPerSqM;

  return {
    result: {
      wallArea,
      grossWallArea,
      openingArea,
      mortarVolumeCuFt,
      mortarVolumeCuM,
      bags,
      mortarRateCuFtPerSqFt,
      mortarRateCuMPerSqM,
      unitsNeeded,
      steps: [
        `Gross wall area: ${formatNumber(length)} ${lengthUnit} × ${formatNumber(height)} ${lengthUnit} = ${formatNumber(grossWallArea)} ${areaLabel}.`,
        `Opening area deducted: ${formatNumber(openingArea)} ${areaLabel}. Net wall area: ${formatNumber(wallArea)} ${areaLabel}.`,
        `Base mortar rate for ${joint.label} adjusted for wall thickness: ${formatNumber(shownRate, 4)} ${volumeLabel}/${areaLabel}.`,
        `Mortar volume: ${formatNumber(wallArea)} ${areaLabel} × ${formatNumber(shownRate, 4)} ${volumeLabel}/${areaLabel} = ${formatNumber(shownVolume, 3)} ${volumeLabel}.`,
        `Waste allowance: ${waste}% → ${formatNumber(shownVolume, 3)} ${volumeLabel} total.`,
        `Estimated bags: ${bags} × ${unit === "imperial" ? "80 lb" : "25 kg"} pre-blended mortar bags (${formatNumber(shownVolume, 3)} ${volumeLabel} ÷ ${formatNumber(unit === "imperial" ? BAG_VOLUME_CU_FT : BAG_VOLUME_CU_M, 4)} ${volumeLabel}/bag).`,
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

export default function MortarCalculatorClient({
  initialLength,
  initialHeight,
  initialOpeningArea,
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
  const [wallType, setWallType] = useState<WallType>(
    isWallType(initialWallType) ? initialWallType : "brick-single",
  );
  const [jointKey, setJointKey] = useState<JointKey>(
    isJointKey(initialJoint) ? initialJoint : "0.375",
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
  const volumeLabel = unit === "imperial" ? "cu ft" : "cu m";
  const bagLabel = unit === "imperial" ? "80 lb bag" : "25 kg bag";

  const initialCalculation = useMemo(() => {
    if (!initialLength || !initialHeight) return null;
    const attempt = calculate(
      initialLength,
      initialHeight,
      initialOpeningArea || "0",
      isWallType(initialWallType) ? initialWallType : "brick-single",
      isJointKey(initialJoint) ? initialJoint : "0.375",
      initialWaste || "10",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialLength,
    initialHeight,
    initialOpeningArea,
    initialWallType,
    initialJoint,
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
    url.searchParams.set("type", wallType);
    url.searchParams.set("joint", jointKey);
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
      wallType,
      jointKey,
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
    setWallType("brick-single");
    setJointKey("0.375");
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
            Mortar Calculator Inputs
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
            <span>Advanced Options (Openings, Wall Type, Joint &amp; Waste)</span>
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
              Optional. Deducting openings reduces the number of masonry units
              and therefore the amount of mortar needed in the joints.
            </p>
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
              onChange={(event) => {
                setWallType(event.target.value as WallType);
                setResult(null);
                setHasCalculated(false);
              }}
              className={inputClass}
            >
              {Object.entries(WALL_TYPES).map(([key, wall]) => (
                <option key={key} value={key}>
                  {wall.label}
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
              {Object.entries(JOINT_OPTIONS).map(([key, joint]) => (
                <option key={key} value={key}>
                  {joint.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              The standard masonry joint is 3/8 inch. Thicker joints consume
              more mortar volume.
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
              A 5%–10% allowance is a common starting point for spillage and
              mixing loss; project needs vary.
            </p>
          </div>

            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <LayoutGrid aria-hidden="true" className="h-5 w-5" />
            Calculate Mortar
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
            Mortar Calculation Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Total mortar volume
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {formatNumber(
                      unit === "imperial"
                        ? displayedResult.mortarVolumeCuFt
                        : displayedResult.mortarVolumeCuM,
                      3,
                    )}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {volumeLabel} — includes waste allowance
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Pre-blended {bagLabel}s
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(displayedResult.bags, 0)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Based on an approximate yield per bag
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
                      {formatNumber(displayedResult.wallArea)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Wall type</dt>
                    <dd className="font-semibold text-slate-900">
                      {WALL_TYPES[wallType].label}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Joint thickness</dt>
                    <dd className="font-semibold text-slate-900">
                      {JOINT_OPTIONS[jointKey].label}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Mortar coverage rate</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(
                        unit === "imperial"
                          ? displayedResult.mortarRateCuFtPerSqFt
                          : displayedResult.mortarRateCuMPerSqM,
                        4,
                      )}{" "}
                      {volumeLabel} / {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">
                      Estimated masonry units (for reference)
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.unitsNeeded, 0)}{" "}
                      {WALL_TYPES[wallType].masonry === "brick"
                        ? "bricks"
                        : "blocks"}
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
                Estimate only. Pre-blended mortar yield is assumed to be 0.7 cu
                ft per 80-lb bag or 0.0136 cu m per 25-kg bag. Actual yield
                varies by mix type, product brand, joint thickness, and
                workmanship. Site-mixed mortar (cement + lime + sand) and
                core-fill grout for reinforced walls are not included. Verify
                the bag label and project specification, and confirm quantities
                with your supplier.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <LayoutGrid
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your mortar estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter your wall dimensions, choose a wall type and joint
                thickness, and calculate your estimate.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}