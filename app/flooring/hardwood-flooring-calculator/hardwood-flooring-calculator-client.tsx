// app/flooring/hardwood-flooring-calculator/hardwood-flooring-calculator-client.tsx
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

type BoardWidthKey =
  | "strip-2-25"
  | "plank-3-25"
  | "plank-3-5"
  | "plank-4"
  | "plank-5"
  | "plank-6"
  | "plank-7"
  | "plank-8"
  | "custom";

type Props = {
  initialLength: string;
  initialWidth: string;
  initialDeductArea: string;
  initialBoardWidth: string;
  initialCustomWidth: string;
  initialWaste: string;
  initialBoxCoverage: string;
  initialInstallRate?: string;
  initialUnit: string;
};

type Result = {
  grossArea: number;
  netArea: number;
  areaWithWaste: number;
  boardWidthIn: number;
  linearFeet: number;
  linearFeetWithWaste: number;
  boxesNeeded: number;
  billedArea: number;
  estimatedInstallCost: number;
  areaUnit: string;
  linearUnit: string;
  steps: string[];
};

const BOARD_WIDTHS: Record<
  BoardWidthKey,
  { label: string; widthIn: number }
> = {
  "strip-2-25": {
    label: '2.25" Strip (Traditional Oak)',
    widthIn: 2.25,
  },
  "plank-3-25": {
    label: '3.25" Plank (Most Common)',
    widthIn: 3.25,
  },
  "plank-3-5": { label: '3.5" Plank', widthIn: 3.5 },
  "plank-4": { label: '4" Plank', widthIn: 4 },
  "plank-5": { label: '5" Wide Plank', widthIn: 5 },
  "plank-6": { label: '6" Wide Plank', widthIn: 6 },
  "plank-7": { label: '7" Extra-Wide Plank', widthIn: 7 },
  "plank-8": { label: '8" Extra-Wide Plank', widthIn: 8 },
  custom: { label: "Custom Width", widthIn: 0 },
};

const CM_PER_INCH = 2.54;
const MAX_DIMENSION = 100000;

function isBoardWidth(value: string): value is BoardWidthKey {
  return Object.prototype.hasOwnProperty.call(BOARD_WIDTHS, value);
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

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}

function calculate(
  lengthRaw: string,
  widthRaw: string,
  deductAreaRaw: string,
  boardWidthKey: BoardWidthKey,
  customWidthRaw: string,
  wasteRaw: string,
  boxCoverageRaw: string,
  installRateRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const length = parsePositive(lengthRaw);
  const width = parsePositive(widthRaw);
  const deductArea = parseNonNegative(deductAreaRaw);
  const waste = parseWaste(wasteRaw);
  const boxCoverage = boxCoverageRaw.trim() ? Number(boxCoverageRaw) : 0;
  const installRate = parseNonNegative(installRateRaw);

  if (length === null || width === null) {
    return { error: "Enter a length and width greater than zero." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }
  if (!Number.isFinite(boxCoverage) || boxCoverage < 0) {
    return { error: "Box coverage must be a non-negative number." };
  }

  const grossArea = length * width;
  if (deductArea >= grossArea) {
    return { error: "Deducted area must be smaller than the total area." };
  }

  const netArea = grossArea - deductArea;
  const areaWithWaste = netArea * (1 + waste / 100);
  const isMetric = unit === "metric";

  let boardWidthIn = 0;
  if (boardWidthKey === "custom") {
    const rawCustom = parsePositive(customWidthRaw) || 0;
    if (rawCustom <= 0) {
      return { error: "Enter a valid custom board width." };
    }
    boardWidthIn = isMetric ? rawCustom / CM_PER_INCH : rawCustom;
  } else {
    boardWidthIn = BOARD_WIDTHS[boardWidthKey].widthIn;
  }

  if (boardWidthIn <= 0) {
    return { error: "Board width must be greater than zero." };
  }

  const boardWidthInLinearUnit = isMetric
    ? (boardWidthIn * CM_PER_INCH) / 100
    : boardWidthIn / 12;

  const linearFeet = netArea / boardWidthInLinearUnit;
  const linearFeetWithWaste = areaWithWaste / boardWidthInLinearUnit;

  let boxesNeeded = 0;
  if (boxCoverage > 0) {
    boxesNeeded = Math.ceil(areaWithWaste / boxCoverage);
  }

  const billedArea =
    boxesNeeded > 0 ? boxesNeeded * boxCoverage : areaWithWaste;
  const estimatedInstallCost = installRate > 0 ? billedArea * installRate : 0;

  const areaUnit = isMetric ? "sq m" : "sq ft";
  const lengthUnit = isMetric ? "m" : "ft";
  const linearUnit = isMetric ? "lin m" : "lin ft";
  const boardWidthUnit = isMetric ? "mm" : "in";
  const boardWidthDisplay = isMetric
    ? boardWidthIn * CM_PER_INCH * 10
    : boardWidthIn;

  const steps: string[] = [
    `Gross floor area: ${formatNumber(length)} ${lengthUnit} × ${formatNumber(width)} ${lengthUnit} = ${formatNumber(grossArea)} ${areaUnit}.`,
    `Deducted area: ${formatNumber(deductArea)} ${areaUnit}. Net floor area: ${formatNumber(netArea)} ${areaUnit}.`,
    `Board width selected: ${formatNumber(boardWidthDisplay, 2)} ${boardWidthUnit}.`,
    `Linear feet of board: ${formatNumber(netArea)} ${areaUnit} × 12 ÷ ${formatNumber(boardWidthIn, 2)} in = ${formatNumber(linearFeet, 1)} ${linearUnit} (no waste).`,
    `Waste allowance ${waste}% → area with waste: ${formatNumber(areaWithWaste, 2)} ${areaUnit}, linear feet with waste: ${formatNumber(linearFeetWithWaste, 1)} ${linearUnit}.`,
  ];

  if (boxCoverage > 0) {
    steps.push(
      `Boxes needed: ceil(${formatNumber(areaWithWaste)} ${areaUnit} ÷ ${formatNumber(boxCoverage)} ${areaUnit}/box) = ${boxesNeeded} boxes.`,
    );
  }

  if (installRate > 0) {
    steps.push(
      `Estimated installation / material total: ${formatNumber(billedArea, 2)} ${areaUnit} × ${formatCurrency(installRate)}/${areaUnit} = ${formatCurrency(estimatedInstallCost)}.`,
    );
  }

  return {
    result: {
      grossArea,
      netArea,
      areaWithWaste,
      boardWidthIn,
      linearFeet,
      linearFeetWithWaste,
      boxesNeeded,
      billedArea,
      estimatedInstallCost,
      areaUnit,
      linearUnit,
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

function formatBoardWidth(
  boardWidthKey: BoardWidthKey,
  customWidth: string,
  unit: UnitSystem,
) {
  if (boardWidthKey === "custom") {
    return `${customWidth} ${unit === "imperial" ? "in" : "cm"}`;
  }
  const preset = BOARD_WIDTHS[boardWidthKey];
  if (unit === "metric") {
    return `${formatNumber(preset.widthIn * CM_PER_INCH, 2)} cm`;
  }
  return `${preset.widthIn} in`;
}

export default function HardwoodFlooringCalculatorClient({
  initialLength,
  initialWidth,
  initialDeductArea,
  initialBoardWidth,
  initialCustomWidth,
  initialWaste,
  initialBoxCoverage,
  initialInstallRate,
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [length, setLength] = useState(initialLength);
  const [width, setWidth] = useState(initialWidth);
  const [deductArea, setDeductArea] = useState(initialDeductArea);

  const [boardWidth, setBoardWidth] = useState<BoardWidthKey>(
    isBoardWidth(initialBoardWidth) ? initialBoardWidth : "plank-3-25",
  );
  const [customWidth, setCustomWidth] = useState(initialCustomWidth || "3.25");
  const [waste, setWaste] = useState(initialWaste || "10");
  const [boxCoverage, setBoxCoverage] = useState(initialBoxCoverage || "20");
  const [installRate, setInstallRate] = useState(initialInstallRate || "");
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
      isBoardWidth(initialBoardWidth) ? initialBoardWidth : "plank-3-25",
      initialCustomWidth || "3.25",
      initialWaste || "10",
      initialBoxCoverage || "20",
      initialInstallRate || "0",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialLength,
    initialWidth,
    initialDeductArea,
    initialBoardWidth,
    initialCustomWidth,
    initialWaste,
    initialBoxCoverage,
    initialInstallRate,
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
    url.searchParams.set("bw", boardWidth);
    if (boardWidth === "custom") {
      url.searchParams.set("cw", customWidth.trim());
    }
    url.searchParams.set("waste", waste.trim() || "0");
    url.searchParams.set("box", boxCoverage.trim() || "0");
    if (installRate.trim()) {
      url.searchParams.set("rate", installRate.trim());
    }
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
      boardWidth,
      customWidth,
      waste,
      boxCoverage,
      installRate,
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
    setBoardWidth("plank-3-25");
    setCustomWidth("3.25");
    setWaste("10");
    setBoxCoverage("20");
    setInstallRate("");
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
    const boardWidthFactor = unit === "imperial" ? CM_PER_INCH : 1 / CM_PER_INCH;

    setLength((c) => convertValue(c, lengthFactor));
    setWidth((c) => convertValue(c, lengthFactor));
    setDeductArea((c) => convertValue(c, areaFactor));
    setBoxCoverage((c) => convertValue(c, areaFactor));
    setCustomWidth((c) => convertValue(c, boardWidthFactor));
    setUnit(nextUnit);
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
  }

  const primaryValue =
    displayedResult && displayedResult.boxesNeeded > 0
      ? displayedResult.boxesNeeded
      : displayedResult?.areaWithWaste ?? 0;

  const primaryLabel =
    displayedResult && displayedResult.boxesNeeded > 0
      ? "Boxes to Order"
      : "Square Feet to Order (with waste)";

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
            Hardwood Inputs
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
              Optional. Deduct islands, cabinets, or other fixed structures.
            </p>
          </div>

          <div>
            <label
              htmlFor={`${id}-board-width`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Board Width
            </label>
            <select
              id={`${id}-board-width`}
              value={boardWidth}
              onChange={(event) =>
                setBoardWidth(event.target.value as BoardWidthKey)
              }
              className={inputClass}
            >
              {Object.entries(BOARD_WIDTHS).map(([key, size]) => (
                <option key={key} value={key}>
                  {size.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs text-slate-500">
              Hardwood is sold in random lengths. This width drives the linear
              feet estimate.
            </p>
          </div>

          {boardWidth === "custom" && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <label
                htmlFor={`${id}-custom-width`}
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Custom Board Width ({unit === "imperial" ? "in" : "cm"})
              </label>
              <input
                id={`${id}-custom-width`}
                type="number"
                min="0"
                step="any"
                required
                value={customWidth}
                onChange={(e) => setCustomWidth(e.target.value)}
                className={inputClass}
              />
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            aria-expanded={showAdvanced}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <span>Advanced Options (Waste, Box Coverage &amp; Price)</span>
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
              10% standard, 15% for diagonal, 20% for herringbone or many rooms.
            </p>
          </div>

          <div>
            <label
              htmlFor={`${id}-box`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Box Coverage ({areaUnit} per box)
            </label>
            <input
              id={`${id}-box`}
              type="number"
              min="0"
              step="any"
              value={boxCoverage}
              onChange={(event) => setBoxCoverage(event.target.value)}
              placeholder="e.g. 20"
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500">
              Check the box label. Common solid/engineered hardwood coverage is
              18–24 sq ft. Leave as 0 if unknown.
            </p>
          </div>

          <div>
            <label
              htmlFor={`${id}-rate`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Install / Material Rate per {areaUnit} ($) — Optional
            </label>
            <input
              id={`${id}-rate`}
              type="number"
              min="0"
              step="any"
              value={installRate}
              onChange={(event) => setInstallRate(event.target.value)}
              placeholder="e.g. 4.50"
              className={inputClass}
            />
          </div>

            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <Grid3X3 aria-hidden="true" className="h-5 w-5" />
            Calculate Hardwood Flooring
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
            Hardwood Flooring Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    {primaryLabel}
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {formatNumber(
                      primaryValue,
                      displayedResult.boxesNeeded > 0 ? 0 : 2,
                    )}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {displayedResult.boxesNeeded > 0
                      ? `Based on ${boxCoverage} ${areaUnit} per box`
                      : displayedResult.areaUnit}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Linear Feet of Board
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(displayedResult.linearFeetWithWaste, 1)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {displayedResult.linearUnit} (with waste)
                  </p>
                </div>
              </div>

              {displayedResult.boxesNeeded > 0 && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-emerald-800">
                    Total Area with Waste
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-emerald-950">
                    {formatNumber(displayedResult.areaWithWaste, 2)}
                  </p>
                  <p className="mt-1 text-xs text-emerald-700">
                    {displayedResult.areaUnit}
                  </p>
                </div>
              )}

              {displayedResult.estimatedInstallCost > 0 && (
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Estimated Rate / Installation Total
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-slate-950">
                    {formatCurrency(displayedResult.estimatedInstallCost)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    For {formatNumber(displayedResult.billedArea, 2)}{" "}
                    {displayedResult.areaUnit} at{" "}
                    {formatCurrency(Number(installRate))}/{areaUnit}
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
                    <dt className="text-slate-600">Board Width</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatBoardWidth(boardWidth, customWidth, unit)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Linear Feet (no waste)
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.linearFeet, 1)}{" "}
                      {displayedResult.linearUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">
                      Linear Feet (with waste)
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.linearFeetWithWaste, 1)}{" "}
                      {displayedResult.linearUnit}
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
                Estimate only. Hardwood flooring ships as random-length boards,
                so the box count is an approximation — verify the coverage
                printed on the actual carton. Acclimate wood flooring in the
                room for 3–7 days before installation, and order all boxes from
                the same mill run to guarantee a color match. Keep one spare box
                from the same run for future repairs.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Grid3X3
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your hardwood flooring estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter your room dimensions, choose a board width, and calculate.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}