// app/paint/paint-coverage-calculator/paint-coverage-calculator-client.tsx
"use client";

import { useId, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  LayoutGrid,
  RefreshCw,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";
type Mode = "area-to-paint" | "paint-to-area";
type Coats = 1 | 2 | 3;

type Props = {
  initialMode: string;
  initialArea: string;
  initialCoats: string;
  initialPaintVolume: string;
  initialCoverage: string;
  initialWaste: string;
  initialUnit: string;
  visual?: ReactNode;
};

type AreaToPaintResult = {
  mode: "area-to-paint";
  area: number;
  totalPaintArea: number;
  paintVolumeBase: number;
  paintVolumeWithWaste: number;
  containers: number;
  containerLabel: string;
  coverage: number;
};

type PaintToAreaResult = {
  mode: "paint-to-area";
  paintVolume: number;
  coverage: number;
  areaOneCoat: number;
  areaTwoCoats: number;
  areaThreeCoats: number;
  areaPerContainer: number;
  containerLabel: string;
};

type Result = AreaToPaintResult | PaintToAreaResult;

const DEFAULT_COVERAGE_SQFT_PER_GAL = 350;
const DEFAULT_COVERAGE_SQM_PER_L = 8.6;
const COVERAGE_CONVERSION_IMP_TO_MET = 0.02454;
const COVERAGE_CONVERSION_MET_TO_IMP = 40.746;

const CAN_SIZE_GALLONS = 1;
const BUCKET_SIZE_LITERS = 4;

const MAX_VALUE = 1_000_000;

function parsePositive(value: string): number | null {
  if (!value.trim()) return null;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 && n <= MAX_VALUE ? n : null;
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

function calculateAreaToPaint(
  areaRaw: string,
  coatsRaw: string,
  coverageRaw: string,
  wasteRaw: string,
  unit: UnitSystem,
): { result: AreaToPaintResult } | { error: string } {
  const area = parsePositive(areaRaw);
  const coats = parseCoats(coatsRaw);
  const coverage = parsePositive(coverageRaw);
  const waste = parseWaste(wasteRaw);

  if (area === null) {
    return { error: "Enter a positive paint area greater than zero." };
  }
  if (coats === null) {
    return { error: "Choose 1, 2, or 3 coats." };
  }
  if (coverage === null) {
    return { error: "Enter a valid coverage rate greater than zero." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }

  const totalPaintArea = area * coats;
  const paintVolumeBase = totalPaintArea / coverage;
  const paintVolumeWithWaste = paintVolumeBase * (1 + waste / 100);
  const containerSize =
    unit === "imperial" ? CAN_SIZE_GALLONS : BUCKET_SIZE_LITERS;
  const containers = Math.ceil(paintVolumeWithWaste / containerSize);
  const containerLabel =
    unit === "imperial"
      ? `${CAN_SIZE_GALLONS}-gallon cans`
      : `${BUCKET_SIZE_LITERS}-liter buckets`;

  return {
    result: {
      mode: "area-to-paint",
      area,
      totalPaintArea,
      paintVolumeBase,
      paintVolumeWithWaste,
      containers,
      containerLabel,
      coverage,
    },
  };
}

function calculatePaintToArea(
  paintVolumeRaw: string,
  coverageRaw: string,
  unit: UnitSystem,
): { result: PaintToAreaResult } | { error: string } {
  const paintVolume = parsePositive(paintVolumeRaw);
  const coverage = parsePositive(coverageRaw);

  if (paintVolume === null) {
    return { error: "Enter a paint quantity greater than zero." };
  }
  if (coverage === null) {
    return { error: "Enter a valid coverage rate greater than zero." };
  }

  const containerSize =
    unit === "imperial" ? CAN_SIZE_GALLONS : BUCKET_SIZE_LITERS;
  const containerLabel =
    unit === "imperial"
      ? `${CAN_SIZE_GALLONS}-gallon`
      : `${BUCKET_SIZE_LITERS}-liter`;

  return {
    result: {
      mode: "paint-to-area",
      paintVolume,
      coverage,
      areaOneCoat: paintVolume * coverage,
      areaTwoCoats: (paintVolume * coverage) / 2,
      areaThreeCoats: (paintVolume * coverage) / 3,
      areaPerContainer: containerSize * coverage,
      containerLabel,
    },
  };
}

function convertValue(value: string, factor: number) {
  if (!value.trim()) return "";
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return "";
  return Number((parsed * factor).toFixed(4)).toString();
}

export default function PaintCoverageCalculatorClient({
  initialMode,
  initialArea,
  initialCoats,
  initialPaintVolume,
  initialCoverage,
  initialWaste,
  initialUnit,
  visual,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [mode, setMode] = useState<Mode>(
    initialMode === "paint-to-area" ? "paint-to-area" : "area-to-paint",
  );
  const [area, setArea] = useState(initialArea);
  const [coats, setCoats] = useState<string>(initialCoats || "2");
  const [paintVolume, setPaintVolume] = useState(initialPaintVolume);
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
  const [result, setResult] = useState<Result | null>(null);

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100";

  const isImperial = unit === "imperial";
  const areaUnit = isImperial ? "sq ft" : "sq m";
  const volumeLabel = isImperial ? "gallons" : "liters";
  const coverageLabel = isImperial ? "sq ft / gallon" : "sq m / liter";

  const initialCalculation = useMemo(() => {
    const attempt =
      mode === "area-to-paint"
        ? calculateAreaToPaint(
            initialArea,
            initialCoats || "2",
            initialCoverage ||
              (initialUnit === "metric"
                ? String(DEFAULT_COVERAGE_SQM_PER_L)
                : String(DEFAULT_COVERAGE_SQFT_PER_GAL)),
            initialWaste || "10",
            initialUnit === "metric" ? "metric" : "imperial",
          )
        : calculatePaintToArea(
            initialPaintVolume,
            initialCoverage ||
              (initialUnit === "metric"
                ? String(DEFAULT_COVERAGE_SQM_PER_L)
                : String(DEFAULT_COVERAGE_SQFT_PER_GAL)),
            initialUnit === "metric" ? "metric" : "imperial",
          );
    return "result" in attempt ? attempt.result : null;
  }, [
    mode,
    initialArea,
    initialCoats,
    initialPaintVolume,
    initialCoverage,
    initialWaste,
    initialUnit,
  ]);

  const [hasCalculated, setHasCalculated] = useState(
    Boolean(initialCalculation),
  );
  const displayedResult = result ?? (hasCalculated ? initialCalculation : null);

  function createShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("mode", mode);
    if (mode === "area-to-paint") {
      if (area.trim()) url.searchParams.set("a", area.trim());
      url.searchParams.set("coats", coats);
      url.searchParams.set("waste", waste.trim() || "0");
    } else {
      if (paintVolume.trim()) url.searchParams.set("v", paintVolume.trim());
    }
    url.searchParams.set("cov", coverage.trim());
    url.searchParams.set("u", unit);
    return url;
  }

  function syncUrl() {
    const url = createShareUrl();
    router.replace(`${pathname}${url.search}`, { scroll: false });
  }

  function handleCalculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const attempt =
      mode === "area-to-paint"
        ? calculateAreaToPaint(area, coats, coverage, waste, unit)
        : calculatePaintToArea(paintVolume, coverage, unit);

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
    setArea("");
    setCoats("2");
    setPaintVolume("");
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
    const areaFactor = nextUnit === "metric" ? 0.0929 : 10.7639;
    const volumeFactor = nextUnit === "metric" ? 3.78541 : 1 / 3.78541;
    const coverageFactor =
      unit === "imperial"
        ? COVERAGE_CONVERSION_IMP_TO_MET
        : COVERAGE_CONVERSION_MET_TO_IMP;

    setArea((c) => convertValue(c, areaFactor));
    setPaintVolume((c) => convertValue(c, volumeFactor));
    setCoverage((c) => convertValue(c, coverageFactor));
    setUnit(nextUnit);
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
  }

  function switchMode(nextMode: Mode) {
    setMode(nextMode);
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
  }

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
            Paint Coverage Inputs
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
              What do you want to calculate?
            </legend>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                aria-pressed={mode === "area-to-paint"}
                onClick={() => switchMode("area-to-paint")}
                className={`rounded-lg border-2 px-3 py-3 text-left text-xs font-semibold transition ${
                  mode === "area-to-paint"
                    ? "border-red-600 bg-red-50 text-red-800"
                    : "border-slate-200 bg-white text-slate-700 hover:border-red-300"
                }`}
              >
                <span className="block text-base">Area → Paint</span>
                <span className="mt-1 block font-normal text-slate-600">
                  How much paint for X sq ft?
                </span>
              </button>
              <button
                type="button"
                aria-pressed={mode === "paint-to-area"}
                onClick={() => switchMode("paint-to-area")}
                className={`rounded-lg border-2 px-3 py-3 text-left text-xs font-semibold transition ${
                  mode === "paint-to-area"
                    ? "border-red-600 bg-red-50 text-red-800"
                    : "border-slate-200 bg-white text-slate-700 hover:border-red-300"
                }`}
              >
                <span className="block text-base">Paint → Area</span>
                <span className="mt-1 block font-normal text-slate-600">
                  How far will X gal go?
                </span>
              </button>
            </div>
          </fieldset>

          {mode === "area-to-paint" ? (
            <>
              <div>
                <label
                  htmlFor={`${id}-area`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Paint area per coat ({areaUnit})
                </label>
                <input
                  id={`${id}-area`}
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  required
                  value={area}
                  onChange={(e) => {
                    setArea(e.target.value);
                    setResult(null);
                    setHasCalculated(false);
                    setCopied(false);
                  }}
                  placeholder={isImperial ? "e.g. 1200" : "e.g. 110"}
                  className={inputClass}
                />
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
                    <option value="2">2 coats</option>
                    <option value="3">3 coats</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor={`${id}-waste`}
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Waste (%)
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
                </div>
              </div>
            </>
          ) : (
            <div>
              <label
                htmlFor={`${id}-volume`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Paint quantity available ({volumeLabel})
              </label>
              <input
                id={`${id}-volume`}
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                required
                value={paintVolume}
                onChange={(e) => {
                  setPaintVolume(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                  setCopied(false);
                }}
                placeholder={isImperial ? "e.g. 2" : "e.g. 8"}
                className={inputClass}
              />
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter how much paint you have on hand. The calculator will show
                how much area it can cover.
              </p>
            </div>
          )}

          <div>
            <label
              htmlFor={`${id}-coverage`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Coverage rate ({coverageLabel})
            </label>
            <input
              id={`${id}-coverage`}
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
              Check the product label — coverage varies by paint brand, sheen,
              and surface. Typical interior latex: ~
              {DEFAULT_COVERAGE_SQFT_PER_GAL} sq ft/gal.
            </p>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <LayoutGrid aria-hidden="true" className="h-5 w-5" />
            {mode === "area-to-paint"
              ? "Calculate Paint Needed"
              : "Calculate Area Covered"}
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
            Coverage Calculation Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              {displayedResult.mode === "area-to-paint" ? (
                <>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                      <p className="text-xs font-bold uppercase text-slate-600">
                        Paint needed
                      </p>
                      <p className="mt-1 text-3xl font-extrabold text-red-950">
                        {formatNumber(displayedResult.paintVolumeWithWaste, 2)}
                      </p>
                      <p className="mt-1 text-xs text-slate-600">
                        {volumeLabel} — includes {waste}% waste
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                      <p className="text-xs font-bold uppercase text-slate-600">
                        Containers to buy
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
                      Calculation details
                    </h3>
                    <dl className="space-y-2 text-sm">
                      <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                        <dt className="text-slate-600">Paint area (per coat)</dt>
                        <dd className="font-semibold text-slate-900">
                          {formatNumber(displayedResult.area)} {areaUnit}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                        <dt className="text-slate-600">
                          Total paint area ({coats} coat
                          {coats === "1" ? "" : "s"})
                        </dt>
                        <dd className="font-semibold text-slate-900">
                          {formatNumber(displayedResult.totalPaintArea)}{" "}
                          {areaUnit}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                        <dt className="text-slate-600">Coverage rate</dt>
                        <dd className="font-semibold text-slate-900">
                          {formatNumber(displayedResult.coverage, 2)}{" "}
                          {coverageLabel}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                        <dt className="text-slate-600">Base paint volume</dt>
                        <dd className="font-semibold text-slate-900">
                          {formatNumber(displayedResult.paintVolumeBase, 3)}{" "}
                          {volumeLabel}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-slate-600">With waste</dt>
                        <dd className="font-semibold text-slate-900">
                          {formatNumber(
                            displayedResult.paintVolumeWithWaste,
                            3,
                          )}{" "}
                          {volumeLabel}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </>
              ) : (
                <>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-center">
                      <p className="text-[10px] font-bold uppercase text-slate-600">
                        1 coat
                      </p>
                      <p className="mt-1 text-2xl font-extrabold text-red-950">
                        {formatNumber(displayedResult.areaOneCoat, 0)}
                      </p>
                      <p className="mt-1 text-[10px] text-slate-600">
                        {areaUnit}
                      </p>
                    </div>
                    <div className="rounded-xl border border-sky-200 bg-sky-50 p-3 text-center">
                      <p className="text-[10px] font-bold uppercase text-slate-600">
                        2 coats
                      </p>
                      <p className="mt-1 text-2xl font-extrabold text-sky-950">
                        {formatNumber(displayedResult.areaTwoCoats, 0)}
                      </p>
                      <p className="mt-1 text-[10px] text-slate-600">
                        {areaUnit}
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-300 bg-white p-3 text-center">
                      <p className="text-[10px] font-bold uppercase text-slate-600">
                        3 coats
                      </p>
                      <p className="mt-1 text-2xl font-extrabold text-slate-950">
                        {formatNumber(displayedResult.areaThreeCoats, 0)}
                      </p>
                      <p className="mt-1 text-[10px] text-slate-600">
                        {areaUnit}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <h3 className="mb-2 text-sm font-bold text-slate-900">
                      Coverage details
                    </h3>
                    <dl className="space-y-2 text-sm">
                      <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                        <dt className="text-slate-600">Paint quantity</dt>
                        <dd className="font-semibold text-slate-900">
                          {formatNumber(displayedResult.paintVolume, 2)}{" "}
                          {volumeLabel}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                        <dt className="text-slate-600">Coverage rate</dt>
                        <dd className="font-semibold text-slate-900">
                          {formatNumber(displayedResult.coverage, 2)}{" "}
                          {coverageLabel}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                        <dt className="text-slate-600">
                          Area per {displayedResult.containerLabel}
                        </dt>
                        <dd className="font-semibold text-slate-900">
                          {formatNumber(displayedResult.areaPerContainer, 0)}{" "}
                          {areaUnit}
                          <span className="text-xs text-slate-500">
                            {" "}
                            (1 coat)
                          </span>
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-slate-600">Equivalent cans</dt>
                        <dd className="font-semibold text-slate-900">
                          {isImperial
                            ? `${displayedResult.paintVolume.toFixed(2)} gallons`
                            : `${displayedResult.paintVolume.toFixed(2)} liters`}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </>
              )}

              {visual}

              <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
                Estimate only. Coverage figures vary by paint brand, sheen,
                color, surface texture, and application method. Textured,
                porous, or unpainted surfaces reduce coverage significantly —
                a gallon of paint may cover only 60–70% of the label rate on
                rough surfaces. Always verify with the product label and, for
                larger projects, test a small area first. This calculator does
                not account for primer or multiple colors — use the other paint
                calculators for those workflows.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <LayoutGrid
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your coverage calculation will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Choose a mode, enter your area or paint quantity, and calculate
                to see the result.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}