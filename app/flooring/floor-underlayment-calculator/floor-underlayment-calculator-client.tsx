// app/flooring/floor-underlayment-calculator/floor-underlayment-calculator-client.tsx
"use client";

import { useId, useMemo, useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Grid3X3,
  LayoutGrid,
  RefreshCw,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";

type UnderlaymentKind = "roll" | "sheet" | "custom";

type UnderlaymentKey =
  | "foam-100"
  | "foam-200"
  | "cork-100"
  | "felt-360"
  | "rubber-100"
  | "plywood-4x8"
  | "plywood-4x4"
  | "cement-board"
  | "custom";

type Props = {
  initialLength: string;
  initialWidth: string;
  initialDeductArea: string;
  initialUnderlayment: string;
  initialCustomCoverage: string;
  initialWaste: string;
  initialUnit: string;
};

type Preset = {
  label: string;
  kind: UnderlaymentKind;
  coverageSqFt: number;
  rollWidthFt?: number;
};

type Result = {
  grossArea: number;
  netArea: number;
  areaWithWaste: number;
  coverageInUserUnit: number;
  unitsNeeded: number;
  pieces: number | null;
  linearNoWaste: number | null;
  linearWithWaste: number | null;
  areaUnit: string;
  linearUnit: string;
  kind: UnderlaymentKind;
  steps: string[];
};

const PRESETS: Record<Exclude<UnderlaymentKey, "custom">, Preset> = {
  "foam-100": {
    label: "Foam Roll — 100 sq ft (3.5 ft × 28.6 ft)",
    kind: "roll",
    coverageSqFt: 100,
    rollWidthFt: 3.5,
  },
  "foam-200": {
    label: "Foam Roll — 200 sq ft (3.5 ft × 57 ft)",
    kind: "roll",
    coverageSqFt: 200,
    rollWidthFt: 3.5,
  },
  "cork-100": {
    label: "Cork Roll — 100 sq ft (3.5 ft × 28.6 ft)",
    kind: "roll",
    coverageSqFt: 100,
    rollWidthFt: 3.5,
  },
  "felt-360": {
    label: "Felt Roll — 360 sq ft (6 ft × 60 ft)",
    kind: "roll",
    coverageSqFt: 360,
    rollWidthFt: 6,
  },
  "rubber-100": {
    label: "Rubber Roll — 100 sq ft (4 ft × 25 ft)",
    kind: "roll",
    coverageSqFt: 100,
    rollWidthFt: 4,
  },
  "plywood-4x8": {
    label: "Plywood Sheet — 4 ft × 8 ft (32 sq ft)",
    kind: "sheet",
    coverageSqFt: 32,
  },
  "plywood-4x4": {
    label: "Plywood Sheet — 4 ft × 4 ft (16 sq ft)",
    kind: "sheet",
    coverageSqFt: 16,
  },
  "cement-board": {
    label: "Cement Board Sheet — 3 ft × 5 ft (15 sq ft)",
    kind: "sheet",
    coverageSqFt: 15,
  },
};

const SQ_FT_PER_SQ_M = 10.7639;
const FT_PER_M = 3.28084;
const MAX_DIMENSION = 100000;

const UNDERLAYMENT_OPTIONS: {
  key: UnderlaymentKey;
  label: string;
}[] = [
  { key: "foam-100", label: PRESETS["foam-100"].label },
  { key: "foam-200", label: PRESETS["foam-200"].label },
  { key: "cork-100", label: PRESETS["cork-100"].label },
  { key: "felt-360", label: PRESETS["felt-360"].label },
  { key: "rubber-100", label: PRESETS["rubber-100"].label },
  { key: "plywood-4x8", label: PRESETS["plywood-4x8"].label },
  { key: "plywood-4x4", label: PRESETS["plywood-4x4"].label },
  { key: "cement-board", label: PRESETS["cement-board"].label },
  { key: "custom", label: "Custom (enter coverage below)" },
];

function isUnderlaymentKey(value: string): value is UnderlaymentKey {
  return (
    value === "custom" ||
    Object.prototype.hasOwnProperty.call(PRESETS, value)
  );
}

function parsePositive(value: string): number | null {
  if (!value.trim()) return null;
  const number = Number(value);
  return Number.isFinite(number) && number > 0 && number <= MAX_DIMENSION
    ? number
    : null;
}

function parseNonNegative(value: string): number {
  if (!value.trim()) return 0;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : 0;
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
  widthRaw: string,
  deductAreaRaw: string,
  underlaymentKey: UnderlaymentKey,
  customCoverageRaw: string,
  wasteRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const length = parsePositive(lengthRaw);
  const width = parsePositive(widthRaw);
  const deductArea = parseNonNegative(deductAreaRaw);
  const waste = parseWaste(wasteRaw);

  if (length === null || width === null) {
    return { error: "Enter a length and width greater than zero." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }

  const grossArea = length * width;
  if (deductArea >= grossArea) {
    return { error: "Deducted area must be smaller than the total area." };
  }

  const netArea = grossArea - deductArea;
  const areaWithWaste = netArea * (1 + waste / 100);
  const isMetric = unit === "metric";

  let kind: UnderlaymentKind = "custom";
  let coverageSqFt = 0;
  let rollWidthFt: number | undefined;

  if (underlaymentKey === "custom") {
    const rawCoverage = parsePositive(customCoverageRaw);
    if (rawCoverage === null) {
      return {
        error:
          "Enter the coverage per roll or sheet (greater than zero) for custom underlayment.",
      };
    }
    // Custom coverage is entered in the user's unit (sq ft or sq m).
    coverageSqFt = isMetric ? rawCoverage * SQ_FT_PER_SQ_M : rawCoverage;
    kind = "custom";
  } else {
    const preset = PRESETS[underlaymentKey];
    kind = preset.kind;
    coverageSqFt = preset.coverageSqFt;
    rollWidthFt = preset.rollWidthFt;
  }

  if (coverageSqFt <= 0) {
    return { error: "Coverage must be greater than zero." };
  }

  // Coverage in the user's area unit
  const coverageInUserUnit = isMetric
    ? coverageSqFt / SQ_FT_PER_SQ_M
    : coverageSqFt;

  const unitsNeeded = Math.ceil(areaWithWaste / coverageInUserUnit);

  // Roll-specific: pieces side-by-side and linear feet of roll
  let pieces: number | null = null;
  let linearNoWaste: number | null = null;
  let linearWithWaste: number | null = null;

  if (kind === "roll" && rollWidthFt && rollWidthFt > 0) {
    const rollWidthInUserUnit = isMetric
      ? rollWidthFt / FT_PER_M
      : rollWidthFt;
    pieces = Math.max(1, Math.ceil(width / rollWidthInUserUnit));
    linearNoWaste = pieces * length;
    linearWithWaste = linearNoWaste * (1 + waste / 100);
  }

  const areaUnit = isMetric ? "sq m" : "sq ft";
  const lengthUnit = isMetric ? "m" : "ft";
  const linearUnit = isMetric ? "lin m" : "lin ft";

  const unitLabel =
    kind === "roll" ? "rolls" : kind === "sheet" ? "sheets" : "units";

  const steps: string[] = [
    `Gross floor area: ${formatNumber(length)} ${lengthUnit} × ${formatNumber(width)} ${lengthUnit} = ${formatNumber(grossArea)} ${areaUnit}.`,
    `Deducted area: ${formatNumber(deductArea)} ${areaUnit}. Net floor area: ${formatNumber(netArea)} ${areaUnit}.`,
    `Coverage per ${kind === "sheet" ? "sheet" : "roll/unit"}: ${formatNumber(coverageInUserUnit, 2)} ${areaUnit}.`,
    `Area with ${waste}% waste: ${formatNumber(areaWithWaste)} ${areaUnit}.`,
    `Underlayment needed: ceil(${formatNumber(areaWithWaste)} ${areaUnit} ÷ ${formatNumber(coverageInUserUnit, 2)} ${areaUnit}) = ${unitsNeeded} ${unitLabel}.`,
  ];

  if (kind === "roll" && linearNoWaste !== null && linearWithWaste !== null) {
    const rollWidthInUserUnit = isMetric
      ? (rollWidthFt ?? 0) / FT_PER_M
      : rollWidthFt ?? 0;
    steps.push(
      `Roll width: ${formatNumber(rollWidthInUserUnit, 2)} ${lengthUnit}. Room width ÷ roll width = ${formatNumber(width / rollWidthInUserUnit, 2)} → ${pieces} strip${(pieces ?? 1) > 1 ? "s" : ""} side-by-side.`,
    );
    steps.push(
      `Linear ${linearUnit} of roll: ${pieces} × ${formatNumber(length)} ${lengthUnit} = ${formatNumber(linearNoWaste, 1)} ${linearUnit} (no waste), × ${formatNumber(1 + waste / 100, 3)} = ${formatNumber(linearWithWaste, 1)} ${linearUnit} with waste.`,
    );
  }

  return {
    result: {
      grossArea,
      netArea,
      areaWithWaste,
      coverageInUserUnit,
      unitsNeeded,
      pieces,
      linearNoWaste,
      linearWithWaste,
      areaUnit,
      linearUnit,
      kind,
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

function primaryLabel(kind: UnderlaymentKind): string {
  if (kind === "roll") return "Rolls Needed";
  if (kind === "sheet") return "Sheets Needed";
  return "Units Needed";
}

export default function FloorUnderlaymentCalculatorClient({
  initialLength,
  initialWidth,
  initialDeductArea,
  initialUnderlayment,
  initialCustomCoverage,
  initialWaste,
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [length, setLength] = useState(initialLength);
  const [width, setWidth] = useState(initialWidth);
  const [deductArea, setDeductArea] = useState(initialDeductArea);
  const [underlayment, setUnderlayment] = useState<UnderlaymentKey>(
    isUnderlaymentKey(initialUnderlayment) ? initialUnderlayment : "foam-100",
  );
  const [customCoverage, setCustomCoverage] = useState(
    initialCustomCoverage || "",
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
    if (!initialLength || !initialWidth) return null;
    const attempt = calculate(
      initialLength,
      initialWidth,
      initialDeductArea || "0",
      isUnderlaymentKey(initialUnderlayment) ? initialUnderlayment : "foam-100",
      initialCustomCoverage || "",
      initialWaste || "10",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialLength,
    initialWidth,
    initialDeductArea,
    initialUnderlayment,
    initialCustomCoverage,
    initialWaste,
    initialUnit,
  ]);

  const [hasCalculated, setHasCalculated] = useState(
    Boolean(initialLength && initialWidth && initialCalculation),
  );
  const displayedResult = result ?? (hasCalculated ? initialCalculation : null);

  function createShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    if (length.trim()) url.searchParams.set("l", length.trim());
    if (width.trim()) url.searchParams.set("w", width.trim());
    if (deductArea.trim()) url.searchParams.set("da", deductArea.trim());
    url.searchParams.set("type", underlayment);
    if (underlayment === "custom" && customCoverage.trim()) {
      url.searchParams.set("cov", customCoverage.trim());
    }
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
      deductArea,
      underlayment,
      customCoverage,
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
    setDeductArea("");
    setUnderlayment("foam-100");
    setCustomCoverage("");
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

    setLength((c) => convertValue(c, lengthFactor));
    setWidth((c) => convertValue(c, lengthFactor));
    setDeductArea((c) => convertValue(c, areaFactor));
    if (customCoverage.trim()) {
      setCustomCoverage((c) => convertValue(c, areaFactor));
    }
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
            Underlayment Inputs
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
              Room Length ({dimensionUnit})
            </label>
            <input
              id={`${id}-length`}
              type="number"
              min="0"
              step="any"
              required
              value={length}
              onChange={(e) => {
                setLength(e.target.value);
                setResult(null);
                setHasCalculated(false);
              }}
              placeholder="e.g. 12"
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor={`${id}-width`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Room Width ({dimensionUnit})
            </label>
            <input
              id={`${id}-width`}
              type="number"
              min="0"
              step="any"
              required
              value={width}
              onChange={(e) => {
                setWidth(e.target.value);
                setResult(null);
                setHasCalculated(false);
              }}
              placeholder="e.g. 10"
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor={`${id}-deduct`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Deduct Area (Island / Cabinet) ({areaUnit})
            </label>
            <input
              id={`${id}-deduct`}
              type="number"
              min="0"
              step="any"
              value={deductArea}
              onChange={(e) => {
                setDeductArea(e.target.value);
                setResult(null);
                setHasCalculated(false);
              }}
              placeholder="e.g. 12"
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500">
              Optional. Deduct areas you won&apos;t cover with underlayment.
            </p>
          </div>

          <div>
            <label
              htmlFor={`${id}-underlayment`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Underlayment Type
            </label>
            <select
              id={`${id}-underlayment`}
              value={underlayment}
              onChange={(event) =>
                setUnderlayment(event.target.value as UnderlaymentKey)
              }
              className={inputClass}
            >
              {UNDERLAYMENT_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {opt.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs text-slate-500">
              Presets are listed in imperial (US products). Metric mode
              converts coverage and roll widths automatically.
            </p>
          </div>

          {underlayment === "custom" && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <label
                htmlFor={`${id}-custom-coverage`}
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Coverage per Roll/Sheet ({areaUnit})
              </label>
              <input
                id={`${id}-custom-coverage`}
                type="number"
                min="0"
                step="any"
                required
                value={customCoverage}
                onChange={(e) => setCustomCoverage(e.target.value)}
                placeholder={unit === "imperial" ? "e.g. 100" : "e.g. 9.29"}
                className={inputClass}
              />
              <p className="mt-1 text-xs text-slate-500">
                Enter the coverage printed on the product label.
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            aria-expanded={showAdvanced}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <span>Advanced Options (Waste Allowance)</span>
            <span className="text-slate-500">{showAdvanced ? "Hide" : "Show"}</span>
          </button>

          {showAdvanced && (
            <div className="space-y-4">
          <div>
            <label
              htmlFor={`${id}-waste`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Waste Allowance (%)
            </label>
            <input
              id={`${id}-waste`}
              type="number"
              min="0"
              max="100"
              step="any"
              value={waste}
              onChange={(event) => setWaste(event.target.value)}
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500">
              10% standard. Use 15% for rooms wider than the roll (extra seam
              overlap) or many cuts.
            </p>
          </div>

            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <Grid3X3 aria-hidden="true" className="h-5 w-5" />
            Calculate Underlayment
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
            Underlayment Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    {primaryLabel(displayedResult.kind)}
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {formatNumber(displayedResult.unitsNeeded, 0)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Coverage: {formatNumber(displayedResult.coverageInUserUnit, 2)}{" "}
                    {displayedResult.areaUnit} per{" "}
                    {displayedResult.kind === "sheet" ? "sheet" : "unit"}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Area with Waste
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(displayedResult.areaWithWaste, 2)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {displayedResult.areaUnit}
                  </p>
                </div>
              </div>

              {displayedResult.linearWithWaste !== null && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-emerald-800">
                    Linear Feet of Roll
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-emerald-950">
                    {formatNumber(displayedResult.linearWithWaste, 1)}
                  </p>
                  <p className="mt-1 text-xs text-emerald-700">
                    {displayedResult.linearUnit} with waste ·{" "}
                    {displayedResult.pieces} strip
                    {(displayedResult.pieces ?? 1) > 1 ? "s" : ""} side-by-side
                  </p>
                </div>
              )}

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-900">
                  Calculation Details
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Gross Area</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.grossArea)}{" "}
                      {displayedResult.areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Net Area</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.netArea)}{" "}
                      {displayedResult.areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Coverage per Roll/Sheet
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.coverageInUserUnit, 2)}{" "}
                      {displayedResult.areaUnit}
                    </dd>
                  </div>
                  {displayedResult.linearNoWaste !== null && (
                    <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                      <dt className="text-slate-600">
                        Linear Roll (no waste)
                      </dt>
                      <dd className="font-semibold text-slate-900">
                        {formatNumber(displayedResult.linearNoWaste, 1)}{" "}
                        {displayedResult.linearUnit}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">
                      Waste Allowance
                    </dt>
                    <dd className="font-semibold text-slate-900">{waste}%</dd>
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
                Estimate only. Underlayment quantities are rounded up. Roll
                coverage is usually listed on the label but real-world overlap
                (4–6 inches at seams) and trimming can reduce effective
                coverage. For rooms wider than the roll, add extra waste. Do not
                install underlayment under glue-down or nail-down floors — it is
                only for floating installations.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Grid3X3
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your underlayment estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter your room dimensions, select underlayment type, and
                calculate.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}