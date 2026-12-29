// app/flooring/carpet-calculator/carpet-calculator-client.tsx
"use client";

import { useId, useMemo, useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  DollarSign,
  Grid3X3,
  LayoutGrid,
  RefreshCw,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";

type RollWidthKey = "roll-12" | "roll-15" | "custom";

type CostUnit = "sqyd" | "sqft" | "sqm";

type Props = {
  initialLength: string;
  initialWidth: string;
  initialDeductArea: string;
  initialRollWidth: string;
  initialCustomWidth: string;
  initialWaste: string;
  initialPadCoverage: string;
  initialCarpetCostPerUnit?: string;
  initialInstallCostPerUnit?: string;
  initialCostUnit?: string;
  initialUnit: string;
};

type Result = {
  grossArea: number;
  netArea: number;
  areaWithWaste: number;
  squareYards: number;
  netSquareYards: number;
  rollWidthInRoomUnit: number;
  pieces: number;
  linearNoWaste: number;
  linearWithWaste: number;
  padRolls: number;
  carpetCost: number;
  installCost: number;
  totalCost: number;
  billedAreaLabel: string;
  billedAreaValue: number;
  costUnitLabel: string;
  areaUnit: string;
  primaryAreaUnit: string;
  linearUnit: string;
  steps: string[];
};

const SQ_FT_PER_SQ_YD = 9;
const SQ_FT_PER_SQ_M = 10.7639104167;
const FT_PER_M = 3.280839895;
const MAX_DIMENSION = 100000;

const ROLL_WIDTHS_FT: Record<Exclude<RollWidthKey, "custom">, number> = {
  "roll-12": 12,
  "roll-15": 15,
};

function isRollWidthKey(value: string): value is RollWidthKey {
  return value === "roll-12" || value === "roll-15" || value === "custom";
}

function isCostUnit(value: string): value is CostUnit {
  return value === "sqyd" || value === "sqft" || value === "sqm";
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

function formatMoney(value: number) {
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
  rollWidthKey: RollWidthKey,
  customWidthRaw: string,
  wasteRaw: string,
  padCoverageRaw: string,
  carpetRateRaw: string,
  installRateRaw: string,
  costUnit: CostUnit,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const length = parsePositive(lengthRaw);
  const width = parsePositive(widthRaw);
  const deductArea = parseNonNegative(deductAreaRaw);
  const waste = parseWaste(wasteRaw);
  const padCoverage = padCoverageRaw.trim() ? Number(padCoverageRaw) : 0;
  const carpetRate = parseNonNegative(carpetRateRaw);
  const installRate = parseNonNegative(installRateRaw);

  if (length === null || width === null) {
    return { error: "Enter a length and width greater than zero." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }
  if (!Number.isFinite(padCoverage) || padCoverage < 0) {
    return { error: "Pad coverage must be a non-negative number." };
  }

  const grossArea = length * width;
  if (deductArea >= grossArea) {
    return { error: "Deducted area must be smaller than the total area." };
  }

  const netArea = grossArea - deductArea;
  const areaWithWaste = netArea * (1 + waste / 100);
  const isMetric = unit === "metric";

  let rollWidthInRoomUnit = 0;
  if (rollWidthKey === "custom") {
    const rawCustom = parsePositive(customWidthRaw) || 0;
    if (rawCustom <= 0) {
      return { error: "Enter a valid custom roll width." };
    }
    rollWidthInRoomUnit = rawCustom;
  } else {
    const ft = ROLL_WIDTHS_FT[rollWidthKey];
    rollWidthInRoomUnit = isMetric ? ft / FT_PER_M : ft;
  }

  if (rollWidthInRoomUnit <= 0) {
    return { error: "Roll width must be greater than zero." };
  }

  const pieces = Math.max(1, Math.ceil(width / rollWidthInRoomUnit));
  const linearNoWaste = pieces * length;
  const linearWithWaste = linearNoWaste * (1 + waste / 100);

  // Convert areaWithWaste to sq ft so cost calculation works accurately across any unit choice
  const areaWithWasteSqFt = isMetric
    ? areaWithWaste * SQ_FT_PER_SQ_M
    : areaWithWaste;
  const netAreaSqFt = isMetric ? netArea * SQ_FT_PER_SQ_M : netArea;

  const squareYards = areaWithWasteSqFt / SQ_FT_PER_SQ_YD;
  const netSquareYards = netAreaSqFt / SQ_FT_PER_SQ_YD;

  let padRolls = 0;
  if (padCoverage > 0) {
    if (isMetric) {
      padRolls = Math.ceil(netArea / padCoverage);
    } else {
      padRolls = Math.ceil(netSquareYards / padCoverage);
    }
  }

  let billedAreaValue = 0;
  let costUnitLabel = "sq yd";
  if (costUnit === "sqft") {
    billedAreaValue = areaWithWasteSqFt;
    costUnitLabel = "sq ft";
  } else if (costUnit === "sqm") {
    billedAreaValue = areaWithWasteSqFt / SQ_FT_PER_SQ_M;
    costUnitLabel = "sq m";
  } else {
    billedAreaValue = areaWithWasteSqFt / SQ_FT_PER_SQ_YD;
    costUnitLabel = "sq yd";
  }

  const carpetCost = billedAreaValue * carpetRate;
  const installCost = billedAreaValue * installRate;
  const totalCost = carpetCost + installCost;

  const areaUnit = isMetric ? "sq m" : "sq ft";
  const primaryAreaUnit = isMetric ? "sq m" : "sq yd";
  const lengthUnit = isMetric ? "m" : "ft";
  const linearUnit = isMetric ? "lin m" : "lin ft";
  const primaryAreaValue = isMetric ? areaWithWaste : squareYards;

  const steps: string[] = [
    `Gross floor area: ${formatNumber(length)} ${lengthUnit} × ${formatNumber(width)} ${lengthUnit} = ${formatNumber(grossArea)} ${areaUnit}.`,
    `Deducted area: ${formatNumber(deductArea)} ${areaUnit}. Net area: ${formatNumber(netArea)} ${areaUnit}.`,
    isMetric
      ? `Carpet to order with ${waste}% waste = ${formatNumber(primaryAreaValue, 2)} sq m.`
      : `Area with ${waste}% waste: ${formatNumber(areaWithWaste)} sq ft ÷ 9 = ${formatNumber(primaryAreaValue, 2)} sq yd to order.`,
    `Roll width: ${formatNumber(rollWidthInRoomUnit, 2)} ${lengthUnit}. Room width ÷ roll width = ${formatNumber(width / rollWidthInRoomUnit, 2)} → ${pieces} piece${pieces > 1 ? "s" : ""} needed.`,
    `Linear ${linearUnit} of roll: ${pieces} × ${formatNumber(length)} ${lengthUnit} = ${formatNumber(linearNoWaste)} ${linearUnit} (no waste), × ${formatNumber(1 + waste / 100, 3)} = ${formatNumber(linearWithWaste, 1)} ${linearUnit} with waste.`,
  ];

  if (padRolls > 0) {
    steps.push(
      isMetric
        ? `Carpet pad: ${formatNumber(netArea)} sq m ÷ ${formatNumber(padCoverage)} sq m/roll = ${padRolls} rolls.`
        : `Carpet pad: ${formatNumber(netSquareYards, 2)} sq yd ÷ ${formatNumber(padCoverage)} sq yd/roll = ${padRolls} rolls.`,
    );
  }

  if (carpetRate > 0 || installRate > 0) {
    steps.push(
      `Carpet cost: ${formatNumber(billedAreaValue, 2)} ${costUnitLabel} × ${formatMoney(carpetRate)} = ${formatMoney(carpetCost)}.`,
    );
    if (installRate > 0) {
      steps.push(
        `Installation / pad cost: ${formatNumber(billedAreaValue, 2)} ${costUnitLabel} × ${formatMoney(installRate)} = ${formatMoney(installCost)}. Total cost = ${formatMoney(totalCost)}.`,
      );
    }
  }

  return {
    result: {
      grossArea,
      netArea,
      areaWithWaste,
      squareYards,
      netSquareYards,
      rollWidthInRoomUnit,
      pieces,
      linearNoWaste,
      linearWithWaste,
      padRolls,
      carpetCost,
      installCost,
      totalCost,
      billedAreaLabel: costUnitLabel,
      billedAreaValue,
      costUnitLabel,
      areaUnit,
      primaryAreaUnit,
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

function formatRollWidth(
  rollWidthKey: RollWidthKey,
  customWidth: string,
  unit: UnitSystem,
) {
  if (rollWidthKey === "custom") {
    return `${customWidth} ${unit === "imperial" ? "ft" : "m"}`;
  }
  const ft = ROLL_WIDTHS_FT[rollWidthKey];
  if (unit === "metric") {
    return `${formatNumber(ft / FT_PER_M, 2)} m`;
  }
  return `${ft} ft`;
}

export default function CarpetCalculatorClient({
  initialLength,
  initialWidth,
  initialDeductArea,
  initialRollWidth,
  initialCustomWidth,
  initialWaste,
  initialPadCoverage,
  initialCarpetCostPerUnit,
  initialInstallCostPerUnit,
  initialCostUnit,
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [length, setLength] = useState(initialLength);
  const [width, setWidth] = useState(initialWidth);
  const [deductArea, setDeductArea] = useState(initialDeductArea);

  const [rollWidth, setRollWidth] = useState<RollWidthKey>(
    isRollWidthKey(initialRollWidth) ? initialRollWidth : "roll-12",
  );
  const [customWidth, setCustomWidth] = useState(initialCustomWidth || "12");
  const [waste, setWaste] = useState(initialWaste || "10");
  const [padCoverage, setPadCoverage] = useState(initialPadCoverage || "20");

  const [carpetCostPerUnit, setCarpetCostPerUnit] = useState(
    initialCarpetCostPerUnit || "",
  );
  const [installCostPerUnit, setInstallCostPerUnit] = useState(
    initialInstallCostPerUnit || "",
  );
  const [costUnit, setCostUnit] = useState<CostUnit>(
    isCostUnit(initialCostUnit || "")
      ? (initialCostUnit as CostUnit)
      : initialUnit === "metric"
        ? "sqm"
        : "sqyd",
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

  const areaUnit = unit === "imperial" ? "sq ft" : "sq m";
  const dimensionUnit = unit === "imperial" ? "feet" : "metres";
  const primaryAreaUnit = unit === "imperial" ? "sq yd" : "sq m";
  const padUnit = unit === "imperial" ? "sq yd" : "sq m";

  const costUnitDisplay =
    costUnit === "sqft" ? "sq ft" : costUnit === "sqm" ? "sq m" : "sq yd";

  const initialCalculation = useMemo(() => {
    if (!initialLength || !initialWidth) return null;
    const attempt = calculate(
      initialLength,
      initialWidth,
      initialDeductArea || "0",
      isRollWidthKey(initialRollWidth) ? initialRollWidth : "roll-12",
      initialCustomWidth || "12",
      initialWaste || "10",
      initialPadCoverage || "20",
      initialCarpetCostPerUnit || "0",
      initialInstallCostPerUnit || "0",
      isCostUnit(initialCostUnit || "")
        ? (initialCostUnit as CostUnit)
        : initialUnit === "metric"
          ? "sqm"
          : "sqyd",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialLength,
    initialWidth,
    initialDeductArea,
    initialRollWidth,
    initialCustomWidth,
    initialWaste,
    initialPadCoverage,
    initialCarpetCostPerUnit,
    initialInstallCostPerUnit,
    initialCostUnit,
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
    url.searchParams.set("rw", rollWidth);
    if (rollWidth === "custom") {
      url.searchParams.set("cw", customWidth.trim());
    }
    url.searchParams.set("waste", waste.trim() || "0");
    url.searchParams.set("pad", padCoverage.trim() || "0");
    if (carpetCostPerUnit.trim()) {
      url.searchParams.set("crate", carpetCostPerUnit.trim());
    }
    if (installCostPerUnit.trim()) {
      url.searchParams.set("irate", installCostPerUnit.trim());
    }
    if (carpetCostPerUnit.trim() || installCostPerUnit.trim()) {
      url.searchParams.set("cunit", costUnit);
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
      rollWidth,
      customWidth,
      waste,
      padCoverage,
      carpetCostPerUnit,
      installCostPerUnit,
      costUnit,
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
    setRollWidth("roll-12");
    setCustomWidth("12");
    setWaste("10");
    setPadCoverage("20");
    setCarpetCostPerUnit("");
    setInstallCostPerUnit("");
    setCostUnit(unit === "metric" ? "sqm" : "sqyd");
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

    if (rollWidth === "custom") {
      setCustomWidth((c) => convertValue(c, lengthFactor));
    }
    if (padCoverage.trim()) {
      if (unit === "imperial") {
        setPadCoverage((c) => convertValue(c, 0.836127));
      } else {
        setPadCoverage((c) => convertValue(c, 1.19599));
      }
    }

    setCostUnit(nextUnit === "metric" ? "sqm" : "sqyd");
    setUnit(nextUnit);
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
  }

  const primaryValue = displayedResult
    ? unit === "imperial"
      ? displayedResult.squareYards
      : displayedResult.areaWithWaste
    : 0;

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
            Carpet Inputs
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
              Optional. Deduct islands, cabinets, or fixed structures. Note:
              deductions reduce area but not roll length if the room still
              needs one piece.
            </p>
          </div>

          <div>
            <label
              htmlFor={`${id}-roll-width`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Carpet Roll Width
            </label>
            <select
              id={`${id}-roll-width`}
              value={rollWidth}
              onChange={(event) =>
                setRollWidth(event.target.value as RollWidthKey)
              }
              className={inputClass}
            >
              <option value="roll-12">
                {unit === "imperial"
                  ? "12 ft (Standard)"
                  : "3.66 m (Standard — 12 ft)"}
              </option>
              <option value="roll-15">
                {unit === "imperial"
                  ? "15 ft (Wide)"
                  : "4.57 m (Wide — 15 ft)"}
              </option>
              <option value="custom">Custom Width</option>
            </select>
            <p className="mt-1 text-xs text-slate-500">
              Most residential carpet comes on 12 ft or 15 ft wide rolls. Pick
              the width that fits your room best to minimize seams and waste.
            </p>
          </div>

          {rollWidth === "custom" && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <label
                htmlFor={`${id}-custom-width`}
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Custom Roll Width ({unit === "imperial" ? "ft" : "m"})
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
            <span>Advanced Options (Waste, Pad &amp; Pricing)</span>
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
              10% standard, 15% for patterned carpet, 20% for stairs or complex
              rooms.
            </p>
          </div>

          <div>
            <label
              htmlFor={`${id}-pad`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Carpet Pad Coverage ({padUnit} per roll)
            </label>
            <input
              id={`${id}-pad`}
              type="number"
              min="0"
              step="any"
              value={padCoverage}
              onChange={(event) => setPadCoverage(event.target.value)}
              placeholder="e.g. 20"
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500">
              Optional. Common carpet pad rolls cover 20 sq yd. Leave as 0 to
              skip the pad estimate.
            </p>
          </div>

          {/* Cost Calculation Section */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-3.5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                <DollarSign
                  aria-hidden="true"
                  className="h-4 w-4 text-red-700"
                />
                Carpet Cost Calculation
              </span>
              <select
                aria-label="Cost price unit"
                value={costUnit}
                onChange={(e) => {
                  setCostUnit(e.target.value as CostUnit);
                  setResult(null);
                  setHasCalculated(false);
                }}
                className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-slate-700"
              >
                <option value="sqyd">Per sq yd</option>
                <option value="sqft">Per sq ft</option>
                <option value="sqm">Per sq m</option>
              </select>
            </div>

            <div>
              <label
                htmlFor={`${id}-carpet-rate`}
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Carpet Price per {costUnitDisplay} ($)
              </label>
              <input
                id={`${id}-carpet-rate`}
                type="number"
                min="0"
                step="any"
                value={carpetCostPerUnit}
                onChange={(e) => {
                  setCarpetCostPerUnit(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                }}
                placeholder={costUnit === "sqyd" ? "e.g. 25" : "e.g. 2.75"}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor={`${id}-install-rate`}
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Installation / Pad Cost per {costUnitDisplay} ($) — Optional
              </label>
              <input
                id={`${id}-install-rate`}
                type="number"
                min="0"
                step="any"
                value={installCostPerUnit}
                onChange={(e) => {
                  setInstallCostPerUnit(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                }}
                placeholder={costUnit === "sqyd" ? "e.g. 8" : "e.g. 0.90"}
                className={inputClass}
              />
            </div>
          </div>

            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <Grid3X3 aria-hidden="true" className="h-5 w-5" />
            Calculate Carpet &amp; Cost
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
            Carpet &amp; Cost Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Carpet to Order (with waste)
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {formatNumber(primaryValue, 2)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {primaryAreaUnit}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Linear Feet of Roll
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(displayedResult.linearWithWaste, 1)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {displayedResult.linearUnit} (with waste)
                  </p>
                </div>
              </div>

              {/* Cost Summary Card */}
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg bg-white/90 p-3 text-center border border-emerald-100">
                    <p className="text-xs font-bold uppercase text-slate-600">
                      Estimated Carpet Cost
                    </p>
                    <p className="mt-1 text-2xl font-extrabold text-emerald-950">
                      {formatMoney(displayedResult.carpetCost)}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {formatNumber(displayedResult.billedAreaValue, 2)}{" "}
                      {displayedResult.billedAreaLabel}
                    </p>
                  </div>
                  <div className="rounded-lg bg-white/90 p-3 text-center border border-emerald-100">
                    <p className="text-xs font-bold uppercase text-slate-600">
                      Total Cost (Carpet + Install)
                    </p>
                    <p className="mt-1 text-2xl font-extrabold text-slate-950">
                      {formatMoney(displayedResult.totalCost)}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Install/Pad: {formatMoney(displayedResult.installCost)}
                    </p>
                  </div>
                </div>
              </div>

              {displayedResult.padRolls > 0 && (
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Carpet Pad Rolls
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-slate-950">
                    {displayedResult.padRolls}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Based on {padCoverage} {padUnit} per roll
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
                      Area with Waste ({waste}%)
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.areaWithWaste)}{" "}
                      {displayedResult.areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Roll Width</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatRollWidth(rollWidth, customWidth, unit)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Pieces Needed</dt>
                    <dd className="font-semibold text-slate-900">
                      {displayedResult.pieces}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Linear Roll (no waste)
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.linearNoWaste, 1)}{" "}
                      {displayedResult.linearUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Linear Roll (with waste)
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.linearWithWaste, 1)}{" "}
                      {displayedResult.linearUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Carpet Cost</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatMoney(displayedResult.carpetCost)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">
                      Total Cost (Carpet + Install/Pad)
                    </dt>
                    <dd className="font-bold text-slate-950">
                      {formatMoney(displayedResult.totalCost)}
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
                Estimate only. Carpet is sold by the square yard (or square
                meter) on rolls, and final quantity and cost depend on pile
                direction, seams, old carpet removal, stairs, and installer
                quotes.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Grid3X3
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your carpet and cost estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter your room dimensions, choose a roll width, enter cost per
                sq yd/sq ft, and calculate.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}