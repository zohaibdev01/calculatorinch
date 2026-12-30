// app/paint/ceiling-paint-calculator/ceiling-paint-calculator-client.tsx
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
  initialWidth: string;
  initialCeilingCount: string;
  initialFixtureArea: string;
  initialSkylightArea: string;
  initialCoats: string;
  initialCoverage: string;
  initialWaste: string;
  initialUnit: string;
};

type Result = {
  areaPerCeiling: number;
  grossCeilingArea: number;
  fixtureArea: number;
  skylightArea: number;
  netCeilingArea: number;
  paintArea: number;
  paintVolume: number;
  containers: number;
  containerLabel: string;
  steps: string[];
};

const DEFAULT_COVERAGE_SQFT_PER_GAL = 350;
const DEFAULT_COVERAGE_SQM_PER_L = 8.6;
const COVERAGE_CONVERSION_IMP_TO_MET = 0.02454;
const COVERAGE_CONVERSION_MET_TO_IMP = 40.746;

const CAN_SIZE_GALLONS = 1;
const BUCKET_SIZE_LITERS = 4;

const MAX_DIMENSION = 100000;
const MAX_CEILINGS = 20;

function parsePositive(value: string): number | null {
  if (!value.trim()) return null;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 && n <= MAX_DIMENSION ? n : null;
}

function parseCount(value: string, fallback = 1, max = MAX_CEILINGS): number | null {
  if (!value.trim()) return fallback;
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= max ? n : null;
}

function parseNonNegative(value: string, fallback = 0): number | null {
  if (!value.trim()) return fallback;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 && n <= MAX_DIMENSION * MAX_DIMENSION
    ? n
    : null;
}

function parseCoats(value: string): Coats | null {
  const n = Number(value);
  return n === 1 || n === 2 || n === 3 ? (n as Coats) : null;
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
  widthRaw: string,
  pitchFactor: number,
  ceilingCountRaw: string,
  fixtureAreaRaw: string,
  skylightAreaRaw: string,
  coatsRaw: string,
  coverageRaw: string,
  wasteRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const length = parsePositive(lengthRaw);
  const width = parsePositive(widthRaw);
  const ceilingCount = parseCount(ceilingCountRaw, 1, MAX_CEILINGS);
  const fixtureArea = parseNonNegative(fixtureAreaRaw, 0);
  const skylightArea = parseNonNegative(skylightAreaRaw, 0);
  const coats = parseCoats(coatsRaw);
  const coverage = parsePositive(coverageRaw);
  const waste = parseWaste(wasteRaw);

  if (length === null || width === null) {
    return {
      error: `Enter a ceiling length and width greater than zero and no greater than ${MAX_DIMENSION}.`,
    };
  }
  if (ceilingCount === null) {
    return { error: "Number of identical ceilings must be between 1 and 20." };
  }
  if (fixtureArea === null) {
    return { error: "Enter a valid fixture deduction area of zero or greater." };
  }
  if (skylightArea === null) {
    return { error: "Enter a valid skylight deduction area of zero or greater." };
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

  const areaPerCeiling = length * width * pitchFactor;
  const grossCeilingArea = areaPerCeiling * ceilingCount;

  if (!Number.isFinite(grossCeilingArea) || grossCeilingArea <= 0) {
    return {
      error: "These dimensions are too large to calculate. Check your measurements.",
    };
  }

  const totalFixtures = fixtureArea * ceilingCount;
  const totalSkylights = skylightArea * ceilingCount;
  const totalDeductions = totalFixtures + totalSkylights;

  if (totalDeductions >= grossCeilingArea) {
    return {
      error:
        "Fixtures and skylights add up to more than the ceiling area. Check your inputs.",
    };
  }

  const netCeilingArea = grossCeilingArea - totalDeductions;
  const paintArea = netCeilingArea * coats;
  const paintVolume = (paintArea / coverage) * (1 + waste / 100);

  const containerSize =
    unit === "imperial" ? CAN_SIZE_GALLONS : BUCKET_SIZE_LITERS;
  const containers = Math.ceil(paintVolume / containerSize);
  const containerLabel =
    unit === "imperial"
      ? `${CAN_SIZE_GALLONS}-gallon cans`
      : `${BUCKET_SIZE_LITERS}-liter buckets`;

  const areaLabel = unit === "imperial" ? "sq ft" : "sq m";
  const lengthUnit = unit === "imperial" ? "ft" : "m";
  const volumeLabel = unit === "imperial" ? "gallons" : "liters";
  const coverageLabel =
    unit === "imperial" ? "sq ft/gallon" : "sq m/liter";

  const pitchStep =
    pitchFactor > 1
      ? `Ceiling area per ceiling (with ${formatNumber(pitchFactor, 2)}× slope factor): ${formatNumber(length)} ${lengthUnit} × ${formatNumber(width)} ${lengthUnit} × ${formatNumber(pitchFactor, 2)} = ${formatNumber(areaPerCeiling)} ${areaLabel}.`
      : `Ceiling area per ceiling: ${formatNumber(length)} ${lengthUnit} × ${formatNumber(width)} ${lengthUnit} = ${formatNumber(areaPerCeiling)} ${areaLabel}.`;

  return {
    result: {
      areaPerCeiling,
      grossCeilingArea,
      fixtureArea: totalFixtures,
      skylightArea: totalSkylights,
      netCeilingArea,
      paintArea,
      paintVolume,
      containers,
      containerLabel,
      steps: [
        pitchStep,
        `Gross ceiling area for ${ceilingCount} ceiling${ceilingCount === 1 ? "" : "s"}: ${formatNumber(areaPerCeiling)} × ${ceilingCount} = ${formatNumber(grossCeilingArea)} ${areaLabel}.`,
        `Deductions — fixtures: ${formatNumber(totalFixtures)} ${areaLabel}; skylights: ${formatNumber(totalSkylights)} ${areaLabel}.`,
        `Net paintable ceiling area: ${formatNumber(grossCeilingArea)} − ${formatNumber(totalDeductions)} = ${formatNumber(netCeilingArea)} ${areaLabel}.`,
        `Paint area with ${coats} coat${coats === 1 ? "" : "s"}: ${formatNumber(netCeilingArea)} × ${coats} = ${formatNumber(paintArea)} ${areaLabel}.`,
        `Paint volume at ${formatNumber(coverage, 2)} ${coverageLabel}: ${formatNumber(paintArea / coverage, 3)} ${volumeLabel}.`,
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

export default function CeilingPaintCalculatorClient({
  initialLength,
  initialWidth,
  initialCeilingCount,
  initialFixtureArea,
  initialSkylightArea,
  initialCoats,
  initialCoverage,
  initialWaste,
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [length, setLength] = useState(initialLength);
  const [width, setWidth] = useState(initialWidth);
  const [pitchFactor, setPitchFactor] = useState<number>(1);
  const [texturePreset, setTexturePreset] = useState<string>("smooth");
  const [ceilingCount, setCeilingCount] = useState(initialCeilingCount || "1");
  const [fixtureArea, setFixtureArea] = useState(initialFixtureArea);
  const [skylightArea, setSkylightArea] = useState(initialSkylightArea);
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
    if (!initialLength || !initialWidth) return null;
    const attempt = calculate(
      initialLength,
      initialWidth,
      1,
      initialCeilingCount || "1",
      initialFixtureArea || "0",
      initialSkylightArea || "0",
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
    initialWidth,
    initialCeilingCount,
    initialFixtureArea,
    initialSkylightArea,
    initialCoats,
    initialCoverage,
    initialWaste,
    initialUnit,
  ]);

  const [hasCalculated, setHasCalculated] = useState(
    Boolean(initialLength && initialWidth && initialCalculation),
  );
  const displayedResult = result ?? (hasCalculated ? initialCalculation : null);

  function handleTextureChange(nextTexture: string) {
    setTexturePreset(nextTexture);
    setResult(null);
    setHasCalculated(false);
    setCopied(false);

    if (unit === "imperial") {
      if (nextTexture === "smooth") setCoverage("350");
      else if (nextTexture === "textured") setCoverage("325");
      else if (nextTexture === "popcorn") setCoverage("275");
    } else {
      if (nextTexture === "smooth") setCoverage("8.6");
      else if (nextTexture === "textured") setCoverage("8.0");
      else if (nextTexture === "popcorn") setCoverage("6.7");
    }
  }

  function createShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    if (length.trim()) url.searchParams.set("l", length.trim());
    if (width.trim()) url.searchParams.set("w", width.trim());
    if (pitchFactor !== 1) url.searchParams.set("pitch", String(pitchFactor));
    if (ceilingCount.trim()) url.searchParams.set("n", ceilingCount.trim());
    if (fixtureArea.trim()) url.searchParams.set("fix", fixtureArea.trim());
    if (skylightArea.trim()) url.searchParams.set("sky", skylightArea.trim());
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
      width,
      pitchFactor,
      ceilingCount,
      fixtureArea,
      skylightArea,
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
    setWidth("");
    setPitchFactor(1);
    setTexturePreset("smooth");
    setCeilingCount("1");
    setFixtureArea("");
    setSkylightArea("");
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
    setWidth((current) => convertValue(current, lengthFactor));
    setFixtureArea((current) => convertValue(current, areaFactor));
    setSkylightArea((current) => convertValue(current, areaFactor));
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
            Ceiling Paint Calculator Inputs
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
                Ceiling length ({dimensionUnit})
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
                placeholder={isImperial ? "e.g. 15" : "e.g. 4.5"}
                className={inputClass}
              />
            </div>
            <div>
              <label
                htmlFor={`${id}-width`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Ceiling width ({dimensionUnit})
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
                placeholder={isImperial ? "e.g. 20" : "e.g. 6"}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor={`${id}-pitch`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Ceiling style / slope
              </label>
              <select
                id={`${id}-pitch`}
                value={String(pitchFactor)}
                onChange={(e) => {
                  setPitchFactor(Number(e.target.value));
                  setResult(null);
                  setHasCalculated(false);
                }}
                className={inputClass}
              >
                <option value="1">Flat ceiling (1.00×)</option>
                <option value="1.12">Vaulted 6/12 pitch (1.12×)</option>
                <option value="1.25">Vaulted 9/12 pitch (1.25×)</option>
                <option value="1.41">Cathedral 12/12 pitch (1.41×)</option>
              </select>
            </div>
            <div>
              <label
                htmlFor={`${id}-texture`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Surface texture preset
              </label>
              <select
                id={`${id}-texture`}
                value={texturePreset}
                onChange={(e) => handleTextureChange(e.target.value)}
                className={inputClass}
              >
                <option value="smooth">Smooth drywall</option>
                <option value="textured">Orange peel / textured</option>
                <option value="popcorn">Popcorn / acoustic</option>
              </select>
            </div>
          </div>

          <div className="pt-1">
            <button
              type="button"
              onClick={() => setShowAdvanced((prev) => !prev)}
              aria-expanded={showAdvanced}
              className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <span>Advanced options (count, fixtures, skylights, coats, waste, coverage)</span>
              <span className="text-slate-500">{showAdvanced ? "Hide -" : "Show +"}</span>
            </button>
          </div>

          {showAdvanced && (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
          <div>
            <label
              htmlFor={`${id}-ceiling-count`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Number of identical ceilings
            </label>
            <input
              id={`${id}-ceiling-count`}
              name="ceilingCount"
              type="number"
              min="1"
              max={MAX_CEILINGS}
              step="1"
              inputMode="numeric"
              value={ceilingCount}
              onChange={(e) => {
                setCeilingCount(e.target.value);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder="e.g. 1"
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Enter how many identical ceilings share these dimensions (1–20).
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor={`${id}-fixture-area`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Fixture area per ceiling ({areaUnit})
              </label>
              <input
                id={`${id}-fixture-area`}
                name="fixtureArea"
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                value={fixtureArea}
                onChange={(e) => {
                  setFixtureArea(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                  setCopied(false);
                }}
                placeholder={isImperial ? "e.g. 2" : "e.g. 0.2"}
                className={inputClass}
              />
            </div>
            <div>
              <label
                htmlFor={`${id}-skylight-area`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Skylight area per ceiling ({areaUnit})
              </label>
              <input
                id={`${id}-skylight-area`}
                name="skylightArea"
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                value={skylightArea}
                onChange={(e) => {
                  setSkylightArea(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                  setCopied(false);
                }}
                placeholder={isImperial ? "e.g. 8" : "e.g. 0.75"}
                className={inputClass}
              />
            </div>
          </div>
          <p className="text-xs leading-5 text-slate-500">
            Optional. Deduct large light fixtures, skylights, attic hatches, or
            other non-painted areas per ceiling.
          </p>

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
              Flat ceiling paint typically covers ~
              {DEFAULT_COVERAGE_SQFT_PER_GAL} sq ft per gallon (~{" "}
              {DEFAULT_COVERAGE_SQM_PER_L} sq m per liter). Check the product
              label.
            </p>
          </div>

            </div>
          )}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <LayoutGrid aria-hidden="true" className="h-5 w-5" />
            Calculate Ceiling Paint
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
            Ceiling Paint Calculation Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Total ceiling paint needed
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
                  Ceiling details
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Area per ceiling</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.areaPerCeiling)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Gross ceiling area ({ceilingCount} ceiling
                      {ceilingCount === "1" ? "" : "s"})
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.grossCeilingArea)}{" "}
                      {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Fixtures deducted</dt>
                    <dd className="font-semibold text-slate-900">
                      −{formatNumber(displayedResult.fixtureArea)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Skylights deducted</dt>
                    <dd className="font-semibold text-slate-900">
                      −{formatNumber(displayedResult.skylightArea)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Net ceiling area</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.netCeilingArea)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Paint area ({coats} coat{coats === "1" ? "" : "s"})
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.paintArea)} {areaUnit}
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
                Estimate only. Ceiling paint is typically flat white — it
                absorbs less light and hides surface imperfections. Actual
                coverage depends on brand, texture, and application method.
                Wall paint, trim, and doors are not included — use the linked
                calculators for those. Confirm quantities with your supplier
                before ordering.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <LayoutGrid
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your ceiling paint estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter ceiling dimensions, number of identical ceilings, and
                deduction area for fixtures and skylights.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}