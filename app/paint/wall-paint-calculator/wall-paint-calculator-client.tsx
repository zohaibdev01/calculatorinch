// app/paint/wall-paint-calculator/wall-paint-calculator-client.tsx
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
type Coats = 1 | 2 | 3;

type Props = {
  initialLength: string;
  initialHeight: string;
  initialWallCount: string;
  initialDoors: string;
  initialWindows: string;
  initialAdditionalOpening: string;
  initialCoats: string;
  initialCoverage: string;
  initialWaste: string;
  initialUnit: string;
};

type Result = {
  areaPerWall: number;
  grossWallArea: number;
  doorsArea: number;
  windowsArea: number;
  additionalArea: number;
  netWallArea: number;
  totalPaintArea: number;
  paintVolume: number;
  containers: number;
  containerLabel: string;
  steps: string[];
};

const DOOR_AREA_SQFT = 21;
const DOOR_AREA_SQM = 1.95;
const WINDOW_AREA_SQFT = 15;
const WINDOW_AREA_SQM = 1.4;

const DEFAULT_COVERAGE_SQFT_PER_GAL = 350;
const DEFAULT_COVERAGE_SQM_PER_L = 8.6;
const COVERAGE_CONVERSION_IMP_TO_MET = 0.02454;
const COVERAGE_CONVERSION_MET_TO_IMP = 40.746;

const CAN_SIZE_GALLONS = 1;
const BUCKET_SIZE_LITERS = 4;

const MAX_DIMENSION = 100000;
const MAX_COUNT = 100;
const MAX_WALLS = 50;

function parsePositive(value: string): number | null {
  if (!value.trim()) return null;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 && n <= MAX_DIMENSION ? n : null;
}

function parseNonNegativeInt(
  value: string,
  fallback = 0,
  max = MAX_COUNT,
): number | null {
  if (!value.trim()) return fallback;
  const n = Number(value);
  return Number.isInteger(n) && n >= 0 && n <= max ? n : null;
}

function parseCoats(value: string): Coats | null {
  const n = Number(value);
  return n === 1 || n === 2 || n === 3 ? (n as Coats) : null;
}

function parseNonNegative(value: string, fallback = 0): number | null {
  if (!value.trim()) return fallback;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 && n <= MAX_DIMENSION * MAX_DIMENSION
    ? n
    : null;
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
  lengthRaw: string,
  heightRaw: string,
  wallCountRaw: string,
  doorsRaw: string,
  windowsRaw: string,
  additionalOpeningRaw: string,
  coatsRaw: string,
  coverageRaw: string,
  wasteRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const length = parsePositive(lengthRaw);
  const height = parsePositive(heightRaw);
  const wallCount = parseNonNegativeInt(wallCountRaw, 1, MAX_WALLS);
  const doors = parseNonNegativeInt(doorsRaw, 0);
  const windows = parseNonNegativeInt(windowsRaw, 0);
  const additionalOpening = parseNonNegative(additionalOpeningRaw, 0);
  const coats = parseCoats(coatsRaw);
  const coverage = parsePositive(coverageRaw);
  const waste = parseWaste(wasteRaw);

  if (length === null || height === null) {
    return {
      error: `Enter a wall length and height greater than zero and no greater than ${MAX_DIMENSION}.`,
    };
  }
  if (wallCount === null || wallCount < 1) {
    return { error: "Number of identical walls must be between 1 and 50." };
  }
  if (doors === null) {
    return { error: "Enter a valid number of doors (0 to 100)." };
  }
  if (windows === null) {
    return { error: "Enter a valid number of windows (0 to 100)." };
  }
  if (additionalOpening === null) {
    return { error: "Enter a valid additional opening area of zero or greater." };
  }
  if (coats === null) {
    return { error: "Choose 1, 2, or 3 coats." };
  }
  if (coverage === null) {
    return { error: "Enter a valid paint coverage rate greater than zero." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }

  const areaPerWall = length * height;
  const grossWallArea = areaPerWall * wallCount;

  if (!Number.isFinite(grossWallArea) || grossWallArea <= 0) {
    return {
      error: "These dimensions are too large to calculate. Check your measurements.",
    };
  }

  const doorAreaUnit = unit === "imperial" ? DOOR_AREA_SQFT : DOOR_AREA_SQM;
  const windowAreaUnit = unit === "imperial" ? WINDOW_AREA_SQFT : WINDOW_AREA_SQM;

  const doorsArea = doors * doorAreaUnit;
  const windowsArea = windows * windowAreaUnit;
  const totalDeductions = doorsArea + windowsArea + additionalOpening;

  if (totalDeductions >= grossWallArea) {
    return {
      error:
        "Doors, windows, and openings add up to more than the total wall area. Check your inputs.",
    };
  }

  const netWallArea = grossWallArea - totalDeductions;
  const totalPaintArea = netWallArea * coats;
  const paintVolume = (totalPaintArea / coverage) * (1 + waste / 100);

  const containers =
    unit === "imperial"
      ? Math.ceil(paintVolume / CAN_SIZE_GALLONS)
      : Math.ceil(paintVolume / BUCKET_SIZE_LITERS);

  const containerLabel =
    unit === "imperial"
      ? `${CAN_SIZE_GALLONS}-gallon cans`
      : `${BUCKET_SIZE_LITERS}-liter buckets`;

  const areaLabel = unit === "imperial" ? "sq ft" : "sq m";
  const lengthUnit = unit === "imperial" ? "ft" : "m";
  const volumeLabel = unit === "imperial" ? "gallons" : "liters";
  const coverageLabel = unit === "imperial" ? "sq ft/gallon" : "sq m/liter";

  return {
    result: {
      areaPerWall,
      grossWallArea,
      doorsArea,
      windowsArea,
      additionalArea: additionalOpening,
      netWallArea,
      totalPaintArea,
      paintVolume,
      containers,
      containerLabel,
      steps: [
        `Wall face area: ${formatNumber(length)} ${lengthUnit} × ${formatNumber(height)} ${lengthUnit} = ${formatNumber(areaPerWall)} ${areaLabel}.`,
        `Gross wall area for ${wallCount} wall${wallCount === 1 ? "" : "s"}: ${formatNumber(areaPerWall)} × ${wallCount} = ${formatNumber(grossWallArea)} ${areaLabel}.`,
        `Deductions — ${doors} door${doors === 1 ? "" : "s"}: ${formatNumber(doorsArea)} ${areaLabel}; ${windows} window${windows === 1 ? "" : "s"}: ${formatNumber(windowsArea)} ${areaLabel}; additional openings: ${formatNumber(additionalOpening)} ${areaLabel}.`,
        `Net paintable wall area: ${formatNumber(grossWallArea)} − ${formatNumber(totalDeductions)} = ${formatNumber(netWallArea)} ${areaLabel}.`,
        `Total paint area with ${coats} coat${coats === 1 ? "" : "s"}: ${formatNumber(netWallArea)} × ${coats} = ${formatNumber(totalPaintArea)} ${areaLabel}.`,
        `Paint volume at ${formatNumber(coverage, 2)} ${coverageLabel}: ${formatNumber(totalPaintArea)} ÷ ${formatNumber(coverage, 2)} = ${formatNumber(totalPaintArea / coverage, 3)} ${volumeLabel}.`,
        `With ${waste}% waste: ${formatNumber(paintVolume, 3)} ${volumeLabel}.`,
        `Estimated order quantity: ${containers} × ${containerLabel} (rounded up).`,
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

export default function WallPaintCalculatorClient({
  initialLength,
  initialHeight,
  initialWallCount,
  initialDoors,
  initialWindows,
  initialAdditionalOpening,
  initialCoats,
  initialCoverage,
  initialWaste,
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [length, setLength] = useState(initialLength);
  const [height, setHeight] = useState(initialHeight);
  const [wallCount, setWallCount] = useState(initialWallCount || "1");
  const [doors, setDoors] = useState(initialDoors || "0");
  const [windows, setWindows] = useState(initialWindows || "0");
  const [additionalOpening, setAdditionalOpening] = useState(
    initialAdditionalOpening,
  );
  const [coats, setCoats] = useState<string>(initialCoats || "2");
  const [coverage, setCoverage] = useState(
    initialCoverage ||
      (initialUnit === "metric"
        ? String(DEFAULT_COVERAGE_SQM_PER_L)
        : String(DEFAULT_COVERAGE_SQFT_PER_GAL)),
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
  const areaUnit = isImperial ? "sq ft" : "sq m";
  const dimensionUnit = isImperial ? "feet" : "metres";
  const volumeLabel = isImperial ? "gallons" : "liters";
  const coverageLabel = isImperial ? "sq ft / gallon" : "sq m / liter";

  const initialCalculation = useMemo(() => {
    if (!initialLength || !initialHeight) return null;
    const attempt = calculate(
      initialLength,
      initialHeight,
      initialWallCount || "1",
      initialDoors || "0",
      initialWindows || "0",
      initialAdditionalOpening || "0",
      initialCoats || "2",
      initialCoverage ||
        (initialUnit === "metric"
          ? String(DEFAULT_COVERAGE_SQM_PER_L)
          : String(DEFAULT_COVERAGE_SQFT_PER_GAL)),
      initialWaste || "10",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialLength,
    initialHeight,
    initialWallCount,
    initialDoors,
    initialWindows,
    initialAdditionalOpening,
    initialCoats,
    initialCoverage,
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
    if (wallCount.trim()) url.searchParams.set("n", wallCount.trim());
    if (doors.trim()) url.searchParams.set("d", doors.trim());
    if (windows.trim()) url.searchParams.set("win", windows.trim());
    if (additionalOpening.trim())
      url.searchParams.set("oa", additionalOpening.trim());
    url.searchParams.set("coats", coats);
    url.searchParams.set("cov", coverage.trim());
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
      wallCount,
      doors,
      windows,
      additionalOpening,
      coats,
      coverage,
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
    setWallCount("1");
    setDoors("0");
    setWindows("0");
    setAdditionalOpening("");
    setCoats("2");
    setCoverage(
      unit === "metric"
        ? String(DEFAULT_COVERAGE_SQM_PER_L)
        : String(DEFAULT_COVERAGE_SQFT_PER_GAL),
    );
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
    const areaFactor = lengthFactor * lengthFactor;
    const coverageFactor =
      unit === "imperial"
        ? COVERAGE_CONVERSION_IMP_TO_MET
        : COVERAGE_CONVERSION_MET_TO_IMP;

    setLength((current) => convertValue(current, lengthFactor));
    setHeight((current) => convertValue(current, lengthFactor));
    setAdditionalOpening((current) => convertValue(current, areaFactor));
    setCoverage((current) => convertValue(current, coverageFactor));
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
            Wall Paint Calculator Inputs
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

          <div className="grid grid-cols-2 gap-3">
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
                onChange={(e) => {
                  setLength(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                  setCopied(false);
                }}
                placeholder={isImperial ? "e.g. 12" : "e.g. 3.6"}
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
                onChange={(e) => {
                  setHeight(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                  setCopied(false);
                }}
                placeholder={isImperial ? "e.g. 8" : "e.g. 2.4"}
                className={inputClass}
              />
            </div>
          </div>

          <div className="pt-1">
            <button
              type="button"
              onClick={() => setShowAdvanced((prev) => !prev)}
              aria-expanded={showAdvanced}
              className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <span>Advanced options (wall count, doors, windows, coats, waste, coverage)</span>
              <span className="text-slate-500">{showAdvanced ? "Hide -" : "Show +"}</span>
            </button>
          </div>

          {showAdvanced && (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
          <div>
            <label
              htmlFor={`${id}-wall-count`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Number of identical walls
            </label>
            <input
              id={`${id}-wall-count`}
              name="wallCount"
              type="number"
              min="1"
              max={MAX_WALLS}
              step="1"
              inputMode="numeric"
              value={wallCount}
              onChange={(e) => {
                setWallCount(e.target.value);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder="e.g. 1"
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Enter how many walls share the same dimensions (1–50). Use 1 for
              a single accent wall, or 4 for a rectangular room with equal
              wall heights.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor={`${id}-doors`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Doors (total)
              </label>
              <input
                id={`${id}-doors`}
                name="doors"
                type="number"
                min="0"
                max={MAX_COUNT}
                step="1"
                inputMode="numeric"
                value={doors}
                onChange={(e) => {
                  setDoors(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                  setCopied(false);
                }}
                placeholder="e.g. 0"
                className={inputClass}
              />
            </div>
            <div>
              <label
                htmlFor={`${id}-windows`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Windows (total)
              </label>
              <input
                id={`${id}-windows`}
                name="windows"
                type="number"
                min="0"
                max={MAX_COUNT}
                step="1"
                inputMode="numeric"
                value={windows}
                onChange={(e) => {
                  setWindows(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                  setCopied(false);
                }}
                placeholder="e.g. 0"
                className={inputClass}
              />
            </div>
          </div>
          <p className="text-xs leading-5 text-slate-500">
            Each door deducts {isImperial ? "21 sq ft" : "1.95 sq m"}, each
            window {isImperial ? "15 sq ft" : "1.4 sq m"} — standard sizes.
            Enter the total across all walls.
          </p>

          <div>
            <label
              htmlFor={`${id}-additional-opening`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Additional opening area ({areaUnit})
            </label>
            <input
              id={`${id}-additional-opening`}
              name="additionalOpening"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={additionalOpening}
              onChange={(e) => {
                setAdditionalOpening(e.target.value);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder={isImperial ? "e.g. 24" : "e.g. 2.2"}
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Optional. Sliding doors, bay windows, or other non-standard
              openings to deduct across all painted walls.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor={`${id}-coats`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Number of coats
              </label>
              <select
                id={`${id}-coats`}
                value={coats}
                onChange={(e) => {
                  setCoats(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                }}
                className={inputClass}
              >
                <option value="1">1 coat</option>
                <option value="2">2 coats (standard)</option>
                <option value="3">3 coats</option>
              </select>
            </div>
            <div>
              <label
                htmlFor={`${id}-waste`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Waste / extra (%)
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
            </div>
          </div>

          <div>
            <label
              htmlFor={`${id}-coverage`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Paint coverage rate ({coverageLabel})
            </label>
            <input
              id={`${id}-coverage`}
              name="coverage"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              required
              value={coverage}
              onChange={(e) => {
                setCoverage(e.target.value);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder={
                isImperial
                  ? String(DEFAULT_COVERAGE_SQFT_PER_GAL)
                  : String(DEFAULT_COVERAGE_SQM_PER_L)
              }
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Typical latex paint: ~{DEFAULT_COVERAGE_SQFT_PER_GAL} sq ft per
              gallon (~{DEFAULT_COVERAGE_SQM_PER_L} sq m per liter). Check the
              product label — coverage varies by brand, sheen, and surface.
            </p>
          </div>

            </div>
          )}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <LayoutGrid aria-hidden="true" className="h-5 w-5" />
            Calculate Wall Paint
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
            Wall Paint Calculation Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Total paint needed
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {formatNumber(displayedResult.paintVolume, 2)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {volumeLabel} — includes {waste}% waste
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Estimated containers
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(displayedResult.containers, 0)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {displayedResult.containerLabel} (rounded up)
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-900">
                  Wall details
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Area per wall</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.areaPerWall)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Gross wall area ({wallCount} wall
                      {wallCount === "1" ? "" : "s"})
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.grossWallArea)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Doors deducted</dt>
                    <dd className="font-semibold text-slate-900">
                      −{formatNumber(displayedResult.doorsArea)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Windows deducted</dt>
                    <dd className="font-semibold text-slate-900">
                      −{formatNumber(displayedResult.windowsArea)} {areaUnit}
                    </dd>
                  </div>
                  {displayedResult.additionalArea > 0 && (
                    <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                      <dt className="text-slate-600">Additional openings</dt>
                      <dd className="font-semibold text-slate-900">
                        −{formatNumber(displayedResult.additionalArea)} {areaUnit}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Net wall area</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.netWallArea)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Total paint area ({coats} coat{coats === "1" ? "" : "s"})
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.totalPaintArea)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">Coverage rate</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(Number(coverage), 2)} {coverageLabel}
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
                Estimate only. Deductions assume a standard interior door of{" "}
                {isImperial ? "21 sq ft (3 × 7 ft)" : "1.95 sq m (0.9 × 2.1 m)"}{" "}
                and a standard window of{" "}
                {isImperial ? "15 sq ft (3 × 5 ft)" : "1.4 sq m (1.2 × 1.5 m)"}.
                Actual coverage depends on paint brand, sheen, surface texture,
                and application method. Ceilings, trim, and exterior surfaces
                are not included — use the linked calculators for those.
                Confirm quantities with your supplier before ordering.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <LayoutGrid
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your wall paint estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter your wall dimensions, number of identical walls, doors,
                windows, and coverage rate, then calculate.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}