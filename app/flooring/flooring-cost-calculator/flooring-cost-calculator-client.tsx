// app/flooring/flooring-cost-calculator/flooring-cost-calculator-client.tsx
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
type LaborMode = "per-sqft" | "hourly";
type MaterialPresetKey =
  | "custom"
  | "laminate"
  | "hardwood"
  | "vinyl"
  | "carpet"
  | "tile";

type PresetConfig = {
  label: string;
  materialPerSqFt: string;
  laborPerSqFt: string;
  underlaymentPerSqFt: string;
  boxCoverageSqFt: string;
};

const MATERIAL_PRESETS: Record<Exclude<MaterialPresetKey, "custom">, PresetConfig> = {
  laminate: {
    label: "Laminate",
    materialPerSqFt: "4.00",
    laborPerSqFt: "4.50",
    underlaymentPerSqFt: "0.50",
    boxCoverageSqFt: "20",
  },
  hardwood: {
    label: "Hardwood",
    materialPerSqFt: "9.50",
    laborPerSqFt: "6.50",
    underlaymentPerSqFt: "0.50",
    boxCoverageSqFt: "20",
  },
  vinyl: {
    label: "Vinyl (LVP/LVT)",
    materialPerSqFt: "6.00",
    laborPerSqFt: "4.00",
    underlaymentPerSqFt: "0",
    boxCoverageSqFt: "20",
  },
  carpet: {
    label: "Carpet",
    materialPerSqFt: "3.00",
    laborPerSqFt: "2.00",
    underlaymentPerSqFt: "1.00",
    boxCoverageSqFt: "",
  },
  tile: {
    label: "Tile",
    materialPerSqFt: "5.00",
    laborPerSqFt: "9.00",
    underlaymentPerSqFt: "0",
    boxCoverageSqFt: "15",
  },
};

const COMPARISON_BENCHMARKS = [
  {
    name: "Laminate",
    diyLow: 1,
    diyHigh: 6,
    installedLow: 4,
    installedHigh: 14,
    sourceLabel: "HomeGuide Feb 5, 2027",
  },
  {
    name: "Vinyl (LVP / LVT)",
    diyLow: 2,
    diyHigh: 10,
    installedLow: 4,
    installedHigh: 16,
    sourceLabel: "HomeGuide Feb 5, 2027",
  },
  {
    name: "Hardwood (Solid)",
    diyLow: 4,
    diyHigh: 15,
    installedLow: 11,
    installedHigh: 25,
    sourceLabel: "HomeGuide Feb 5, 2027",
  },
] as const;

type Props = {
  initialLength: string;
  initialWidth: string;
  initialDeductArea: string;
  initialWaste: string;
  initialMaterialCost: string;
  initialBoxCoverage?: string;
  initialUnderlaymentCost: string;
  initialSuppliesCost: string;
  initialLaborMode: string;
  initialLaborRate: string;
  initialLaborHours: string;
  initialLaborHourlyRate: string;
  initialRemovalCost: string;
  initialTaxRate: string;
  initialContingency: string;
  initialUnit: string;
};

type Result = {
  grossArea: number;
  netArea: number;
  netAreaSqFt: number;
  materialArea: number;
  materialAreaSqFt: number;
  boxesNeeded: number | null;
  materialTotal: number;
  underlaymentTotal: number;
  suppliesTotal: number;
  laborTotal: number;
  removalTotal: number;
  goodsSubtotal: number;
  laborSubtotal: number;
  taxAmount: number;
  diyTotal: number;
  diyCostPerArea: number;
  beforeContingency: number;
  contingencyAmount: number;
  grandTotal: number;
  laborSavings: number;
  costPerArea: number;
  areaUnit: string;
  perAreaUnit: string;
  steps: string[];
};

const SQ_FT_PER_SQ_M = 10.7639104167;
const MAX_DIMENSION = 100000;
const MAX_MONEY = 1_000_000_000;

function parseLaborMode(value: string): LaborMode {
  return value === "hourly" || value === "hr" ? "hourly" : "per-sqft";
}

function parsePositive(value: string): number | null {
  if (!value.trim()) return null;
  const number = Number(value);
  return Number.isFinite(number) && number > 0 && number <= MAX_DIMENSION
    ? number
    : null;
}

function parsePositiveRate(value: string): number | null {
  if (!value.trim()) return null;
  const number = Number(value);
  return Number.isFinite(number) && number > 0 && number <= MAX_MONEY
    ? number
    : null;
}

function parseNonNegative(value: string): number | null {
  if (!value.trim()) return 0;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 && number <= MAX_MONEY
    ? number
    : null;
}

function parsePercent(value: string): number | null {
  if (!value.trim()) return 0;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 && number <= 100
    ? number
    : null;
}

function formatNumber(value: number | string, decimals = 2) {
  const numericValue =
    typeof value === "number"
      ? value
      : value.trim() === ""
        ? 0
        : Number(value);
  const safeValue = Number.isFinite(numericValue) ? numericValue : 0;

  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
  }).format(safeValue);
}

function formatCurrency(value: number, decimals = 2) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: decimals === 0 ? 0 : 2,
    maximumFractionDigits: decimals,
  }).format(value);
}

function calculate(
  lengthRaw: string,
  widthRaw: string,
  deductAreaRaw: string,
  wasteRaw: string,
  materialCostRaw: string,
  boxCoverageRaw: string,
  underlaymentCostRaw: string,
  suppliesCostRaw: string,
  laborMode: LaborMode,
  laborRateRaw: string,
  laborHoursRaw: string,
  laborHourlyRateRaw: string,
  removalCostRaw: string,
  taxRateRaw: string,
  contingencyRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const length = parsePositive(lengthRaw);
  const width = parsePositive(widthRaw);
  const deductArea = parseNonNegative(deductAreaRaw);
  const waste = parsePercent(wasteRaw);
  const materialCost = parsePositiveRate(materialCostRaw);
  const boxCoverage = boxCoverageRaw.trim()
    ? parsePositive(boxCoverageRaw)
    : null;
  const underlaymentCost = parseNonNegative(underlaymentCostRaw);
  const suppliesCost = parseNonNegative(suppliesCostRaw);
  const laborRate = parseNonNegative(laborRateRaw);
  const laborHours = parseNonNegative(laborHoursRaw);
  const laborHourlyRate = parseNonNegative(laborHourlyRateRaw);
  const removalCost = parseNonNegative(removalCostRaw);
  const taxRate = parsePercent(taxRateRaw);
  const contingencyPercent = parsePercent(contingencyRaw);

  if (length === null || width === null) {
    return { error: "Enter a length and width greater than zero." };
  }
  if (deductArea === null) {
    return { error: "Enter a valid non-negative deduction area." };
  }
  if (waste === null) {
    return { error: "Waste allowance must be between 0 and 100%." };
  }
  if (materialCost === null) {
    return {
      error:
        "Enter the flooring material cost per unit area (greater than zero).",
    };
  }
  if (boxCoverageRaw.trim() && boxCoverage === null) {
    return { error: "Box coverage must be greater than zero if entered." };
  }
  if (
    underlaymentCost === null ||
    suppliesCost === null ||
    laborRate === null ||
    laborHours === null ||
    laborHourlyRate === null ||
    removalCost === null
  ) {
    return { error: "Enter valid non-negative cost and hour values." };
  }
  if (taxRate === null) {
    return { error: "Tax rate must be between 0 and 100%." };
  }
  if (contingencyPercent === null) {
    return { error: "Contingency must be between 0 and 100%." };
  }

  const grossArea = length * width;
  if (deductArea >= grossArea) {
    return { error: "Deducted area must be smaller than the total area." };
  }

  const netArea = grossArea - deductArea;
  const materialArea = netArea * (1 + waste / 100);
  const boxesNeeded =
    boxCoverage && boxCoverage > 0 ? Math.ceil(materialArea / boxCoverage) : null;

  const isMetric = unit === "metric";
  const netAreaSqFt = isMetric ? netArea * SQ_FT_PER_SQ_M : netArea;
  const materialAreaSqFt = isMetric
    ? materialArea * SQ_FT_PER_SQ_M
    : materialArea;

  const materialTotal = materialArea * materialCost;
  const underlaymentTotal = netArea * underlaymentCost;
  const suppliesTotal = netArea * suppliesCost;
  const removalTotal = netArea * removalCost;

  const laborTotal =
    laborMode === "hourly"
      ? laborHours * laborHourlyRate
      : netArea * laborRate;

  const goodsSubtotal = materialTotal + underlaymentTotal + suppliesTotal;
  const laborSubtotal = laborTotal + removalTotal;
  const taxAmount = goodsSubtotal * (taxRate / 100);
  const diyTotal = goodsSubtotal + taxAmount;
  const diyCostPerArea = diyTotal / netArea;
  const beforeContingency = goodsSubtotal + laborSubtotal + taxAmount;
  const contingencyAmount = beforeContingency * (contingencyPercent / 100);
  const grandTotal = beforeContingency + contingencyAmount;
  const laborSavings = Math.max(0, grandTotal - diyTotal);
  const costPerArea = grandTotal / netArea;

  const areaUnit = isMetric ? "sq m" : "sq ft";
  const perAreaUnit = isMetric ? "per sq m" : "per sq ft";

  const steps: string[] = [
    `Net floor area: ${formatNumber(grossArea)} − ${formatNumber(deductArea)} = ${formatNumber(netArea)} ${areaUnit}.`,
    `Material area with ${waste}% waste: ${formatNumber(netArea)} × ${formatNumber(1 + waste / 100, 3)} = ${formatNumber(materialArea)} ${areaUnit}.`,
  ];

  if (boxesNeeded !== null && boxCoverage !== null) {
    steps.push(
      `Boxes / cartons needed: ceil(${formatNumber(materialArea)} ÷ ${formatNumber(boxCoverage)}) = ${boxesNeeded} boxes.`,
    );
  }

  steps.push(
    `Material cost: ${formatNumber(materialArea)} × ${formatCurrency(materialCost)} = ${formatCurrency(materialTotal)}.`,
  );

  if (underlaymentTotal > 0) {
    steps.push(
      `Underlayment: ${formatNumber(netArea)} × ${formatCurrency(underlaymentCost)} = ${formatCurrency(underlaymentTotal)}.`,
    );
  }
  if (suppliesTotal > 0) {
    steps.push(
      `Adhesive / supplies: ${formatNumber(netArea)} × ${formatCurrency(suppliesCost)} = ${formatCurrency(suppliesTotal)}.`,
    );
  }
  if (laborTotal > 0) {
    if (laborMode === "hourly") {
      steps.push(
        `Labor (hourly): ${formatNumber(laborHours, 1)} hrs × ${formatCurrency(laborHourlyRate)}/hr = ${formatCurrency(laborTotal)}.`,
      );
    } else {
      steps.push(
        `Labor (${perAreaUnit}): ${formatNumber(netArea)} × ${formatCurrency(laborRate)} = ${formatCurrency(laborTotal)}.`,
      );
    }
  }
  if (removalTotal > 0) {
    steps.push(
      `Old flooring removal: ${formatNumber(netArea)} × ${formatCurrency(removalCost)} = ${formatCurrency(removalTotal)}.`,
    );
  }
  steps.push(
    `Goods subtotal (materials + underlayment + supplies): ${formatCurrency(goodsSubtotal)}.`,
  );
  if (taxAmount > 0) {
    steps.push(
      `Sales tax (${taxRate}% on goods): ${formatCurrency(taxAmount)}.`,
    );
  }
  steps.push(
    `DIY total (goods + tax, excluding labor/removal): ${formatCurrency(diyTotal)} (${formatCurrency(diyCostPerArea)} ${perAreaUnit}).`,
  );
  steps.push(
    `Services subtotal (labor + removal): ${formatCurrency(laborSubtotal)}.`,
  );
  steps.push(
    `Subtotal before contingency: ${formatCurrency(beforeContingency)}.`,
  );
  if (contingencyAmount > 0) {
    steps.push(
      `Contingency (${contingencyPercent}%): ${formatCurrency(contingencyAmount)}.`,
    );
  }
  steps.push(
    `Pro installed total: ${formatCurrency(grandTotal)} — ${formatCurrency(costPerArea)} ${perAreaUnit}.`,
  );

  return {
    result: {
      grossArea,
      netArea,
      netAreaSqFt,
      materialArea,
      materialAreaSqFt,
      boxesNeeded,
      materialTotal,
      underlaymentTotal,
      suppliesTotal,
      laborTotal,
      removalTotal,
      goodsSubtotal,
      laborSubtotal,
      taxAmount,
      diyTotal,
      diyCostPerArea,
      beforeContingency,
      contingencyAmount,
      grandTotal,
      laborSavings,
      costPerArea,
      areaUnit,
      perAreaUnit,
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

export default function FlooringCostCalculatorClient({
  initialLength,
  initialWidth,
  initialDeductArea,
  initialWaste,
  initialMaterialCost,
  initialBoxCoverage = "",
  initialUnderlaymentCost,
  initialSuppliesCost,
  initialLaborMode,
  initialLaborRate,
  initialLaborHours,
  initialLaborHourlyRate,
  initialRemovalCost,
  initialTaxRate,
  initialContingency,
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [preset, setPreset] = useState<MaterialPresetKey>(
    initialMaterialCost ? "custom" : "laminate",
  );
  const [length, setLength] = useState(initialLength);
  const [width, setWidth] = useState(initialWidth);
  const [deductArea, setDeductArea] = useState(initialDeductArea);
  const [waste, setWaste] = useState(initialWaste || "10");
  const [materialCost, setMaterialCost] = useState(
    initialMaterialCost || MATERIAL_PRESETS.laminate.materialPerSqFt,
  );
  const [boxCoverage, setBoxCoverage] = useState(
    initialBoxCoverage || MATERIAL_PRESETS.laminate.boxCoverageSqFt,
  );
  const [underlaymentCost, setUnderlaymentCost] = useState(
    initialUnderlaymentCost || MATERIAL_PRESETS.laminate.underlaymentPerSqFt,
  );
  const [suppliesCost, setSuppliesCost] = useState(initialSuppliesCost);
  const [laborMode, setLaborMode] = useState<LaborMode>(
    parseLaborMode(initialLaborMode),
  );
  const [laborRate, setLaborRate] = useState(
    initialLaborRate || MATERIAL_PRESETS.laminate.laborPerSqFt,
  );
  const [laborHours, setLaborHours] = useState(initialLaborHours);
  const [laborHourlyRate, setLaborHourlyRate] = useState(
    initialLaborHourlyRate,
  );
  const [removalCost, setRemovalCost] = useState(initialRemovalCost);
  const [taxRate, setTaxRate] = useState(initialTaxRate);
  const [contingency, setContingency] = useState(initialContingency || "5");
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
  const perAreaUnit = unit === "imperial" ? "per sq ft" : "per sq m";

  const initialCalculation = useMemo(() => {
    if (!initialLength || !initialWidth || !initialMaterialCost) return null;
    const attempt = calculate(
      initialLength,
      initialWidth,
      initialDeductArea || "0",
      initialWaste || "10",
      initialMaterialCost,
      initialBoxCoverage || "",
      initialUnderlaymentCost || "0",
      initialSuppliesCost || "0",
      parseLaborMode(initialLaborMode),
      initialLaborRate || "0",
      initialLaborHours || "0",
      initialLaborHourlyRate || "0",
      initialRemovalCost || "0",
      initialTaxRate || "0",
      initialContingency || "5",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialLength,
    initialWidth,
    initialDeductArea,
    initialWaste,
    initialMaterialCost,
    initialBoxCoverage,
    initialUnderlaymentCost,
    initialSuppliesCost,
    initialLaborMode,
    initialLaborRate,
    initialLaborHours,
    initialLaborHourlyRate,
    initialRemovalCost,
    initialTaxRate,
    initialContingency,
    initialUnit,
  ]);

  const [hasCalculated, setHasCalculated] = useState(
    Boolean(
      initialLength &&
        initialWidth &&
        initialMaterialCost &&
        initialCalculation,
    ),
  );
  const displayedResult = result ?? (hasCalculated ? initialCalculation : null);

  function clearComputedState() {
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
  }

  function applyPreset(nextPreset: Exclude<MaterialPresetKey, "custom">) {
    const cfg = MATERIAL_PRESETS[nextPreset];
    const rateFactor = unit === "metric" ? SQ_FT_PER_SQ_M : 1;
    const covFactor = unit === "metric" ? 1 / SQ_FT_PER_SQ_M : 1;

    setPreset(nextPreset);
    setMaterialCost(convertValue(cfg.materialPerSqFt, rateFactor));
    setLaborMode("per-sqft");
    setLaborRate(convertValue(cfg.laborPerSqFt, rateFactor));
    setUnderlaymentCost(convertValue(cfg.underlaymentPerSqFt, rateFactor));
    setBoxCoverage(
      cfg.boxCoverageSqFt ? convertValue(cfg.boxCoverageSqFt, covFactor) : "",
    );
    clearComputedState();
  }

  function createShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    if (length.trim()) url.searchParams.set("l", length.trim());
    if (width.trim()) url.searchParams.set("w", width.trim());
    if (deductArea.trim()) url.searchParams.set("da", deductArea.trim());
    url.searchParams.set("waste", waste.trim() || "10");
    if (materialCost.trim()) url.searchParams.set("mc", materialCost.trim());
    if (boxCoverage.trim()) url.searchParams.set("bc", boxCoverage.trim());
    if (underlaymentCost.trim())
      url.searchParams.set("uc", underlaymentCost.trim());
    if (suppliesCost.trim()) url.searchParams.set("sc", suppliesCost.trim());
    url.searchParams.set("lm", laborMode);
    if (laborRate.trim()) url.searchParams.set("lr", laborRate.trim());
    if (laborHours.trim()) url.searchParams.set("lh", laborHours.trim());
    if (laborHourlyRate.trim())
      url.searchParams.set("lhr", laborHourlyRate.trim());
    if (removalCost.trim()) url.searchParams.set("rc", removalCost.trim());
    if (taxRate.trim()) url.searchParams.set("tax", taxRate.trim());
    url.searchParams.set("cont", contingency.trim() || "5");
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
      waste,
      materialCost,
      boxCoverage,
      underlaymentCost,
      suppliesCost,
      laborMode,
      laborRate,
      laborHours,
      laborHourlyRate,
      removalCost,
      taxRate,
      contingency,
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
    setPreset("laminate");
    setLength("");
    setWidth("");
    setDeductArea("");
    setWaste("10");
    setMaterialCost(MATERIAL_PRESETS.laminate.materialPerSqFt);
    setBoxCoverage(MATERIAL_PRESETS.laminate.boxCoverageSqFt);
    setUnderlaymentCost(MATERIAL_PRESETS.laminate.underlaymentPerSqFt);
    setSuppliesCost("");
    setLaborMode("per-sqft");
    setLaborRate(MATERIAL_PRESETS.laminate.laborPerSqFt);
    setLaborHours("");
    setLaborHourlyRate("");
    setRemovalCost("");
    setTaxRate("");
    setContingency("5");
    clearComputedState();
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
    const pricePerAreaFactor =
      unit === "imperial" ? SQ_FT_PER_SQ_M : 1 / SQ_FT_PER_SQ_M;

    setLength((c) => convertValue(c, lengthFactor));
    setWidth((c) => convertValue(c, lengthFactor));
    setDeductArea((c) => convertValue(c, areaFactor));
    setBoxCoverage((c) => convertValue(c, areaFactor));
    setMaterialCost((c) => convertValue(c, pricePerAreaFactor));
    setUnderlaymentCost((c) => convertValue(c, pricePerAreaFactor));
    setSuppliesCost((c) => convertValue(c, pricePerAreaFactor));
    setLaborRate((c) => convertValue(c, pricePerAreaFactor));
    setRemovalCost((c) => convertValue(c, pricePerAreaFactor));

    setUnit(nextUnit);
    clearComputedState();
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
            Cost Inputs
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

          {/* ——— Material Preset ——— */}
          <fieldset className="border-t border-slate-100 pt-4">
            <legend className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Material Preset (Default: Laminate — all rates editable)
            </legend>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                Object.keys(MATERIAL_PRESETS) as Array<
                  Exclude<MaterialPresetKey, "custom">
                >
              ).map((key) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={preset === key}
                  onClick={() => applyPreset(key)}
                  className={`rounded-lg border px-2 py-2 text-xs font-semibold transition ${
                    preset === key
                      ? "border-red-600 bg-red-50 text-red-800"
                      : "border-slate-200 bg-white text-slate-700 hover:border-red-300"
                  }`}
                >
                  {MATERIAL_PRESETS[key].label}
                </button>
              ))}
            </div>
          </fieldset>

          {/* ——— Room Dimensions ——— */}
          <div className="border-t border-slate-100 pt-4">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              1 · Room Dimensions
            </p>
            <div className="space-y-3">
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
                    clearComputedState();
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
                    clearComputedState();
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
                  Deduct Area ({areaUnit})
                </label>
                <input
                  id={`${id}-deduct`}
                  type="number"
                  min="0"
                  step="any"
                  value={deductArea}
                  onChange={(e) => {
                    setDeductArea(e.target.value);
                    clearComputedState();
                  }}
                  placeholder="e.g. 12"
                  className={inputClass}
                />
                <p className="mt-1 text-xs text-slate-500">
                  Optional. Deduct islands, cabinets, or areas you won&apos;t
                  cover.
                </p>
              </div>
            </div>
          </div>

          {/* ——— Material Costs ——— */}
          <div className="border-t border-slate-100 pt-4">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              2 · Material &amp; Supplies
            </p>
            <div className="space-y-3">
              <div>
                <label
                  htmlFor={`${id}-material`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Flooring Price ($ {perAreaUnit}) *
                </label>
                <input
                  id={`${id}-material`}
                  type="number"
                  min="0"
                  step="any"
                  required
                  value={materialCost}
                  onChange={(e) => {
                    setMaterialCost(e.target.value);
                    setPreset("custom");
                    clearComputedState();
                  }}
                  placeholder="e.g. 4.00"
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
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
                    value={waste}
                    onChange={(e) => {
                      setWaste(e.target.value);
                      clearComputedState();
                    }}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`${id}-box-coverage`}
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Coverage / Box ({areaUnit})
                  </label>
                  <input
                    id={`${id}-box-coverage`}
                    type="number"
                    min="0"
                    step="any"
                    value={boxCoverage}
                    onChange={(e) => {
                      setBoxCoverage(e.target.value);
                      clearComputedState();
                    }}
                    placeholder="e.g. 20"
                    className={inputClass}
                  />
                </div>
              </div>
              <p className="text-xs text-slate-500">
                10% standard waste. Enter box coverage to see whole cartons
                needed.
              </p>
              <div>
                <label
                  htmlFor={`${id}-underlayment`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Underlayment Cost ($ {perAreaUnit})
                </label>
                <input
                  id={`${id}-underlayment`}
                  type="number"
                  min="0"
                  step="any"
                  value={underlaymentCost}
                  onChange={(e) => {
                    setUnderlaymentCost(e.target.value);
                    setPreset("custom");
                    clearComputedState();
                  }}
                  placeholder="e.g. 0.50"
                  className={inputClass}
                />
                <p className="mt-1 text-xs text-slate-500">
                  Optional. Leave blank or 0 for glue-down or attached-pad
                  flooring.
                </p>
              </div>
              <div>
                <label
                  htmlFor={`${id}-supplies`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Adhesive / Supplies ($ {perAreaUnit})
                </label>
                <input
                  id={`${id}-supplies`}
                  type="number"
                  min="0"
                  step="any"
                  value={suppliesCost}
                  onChange={(e) => {
                    setSuppliesCost(e.target.value);
                    clearComputedState();
                  }}
                  placeholder="e.g. 0.30"
                  className={inputClass}
                />
                <p className="mt-1 text-xs text-slate-500">
                  Optional. Adhesive, trowels, spacers, transition strips, trim.
                </p>
              </div>
            </div>
          </div>

          {/* ——— Labor ——— */}
          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            aria-expanded={showAdvanced}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <span>Advanced Options (Labor, Removal, Tax &amp; Contingency)</span>
            <span className="text-slate-500">{showAdvanced ? "Hide" : "Show"}</span>
          </button>

          {showAdvanced && (
            <div className="space-y-4">
          <div className="border-t border-slate-100 pt-4">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              3 · Labor &amp; Services
            </p>
            <div className="space-y-3">
              <fieldset>
                <legend className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Labor Pricing Method
                </legend>
                <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
                  {(
                    [
                      { value: "per-sqft", label: `Per ${areaUnit}` },
                      { value: "hourly", label: "Hourly" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={laborMode === opt.value}
                      onClick={() => {
                        setLaborMode(opt.value);
                        clearComputedState();
                      }}
                      className={`flex-1 rounded-md py-2 text-xs font-semibold ${
                        laborMode === opt.value
                          ? "bg-white text-red-700 shadow-sm"
                          : "text-slate-600"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </fieldset>

              {laborMode === "per-sqft" ? (
                <div>
                  <label
                    htmlFor={`${id}-labor-rate`}
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Labor Rate ($ {perAreaUnit})
                  </label>
                  <input
                    id={`${id}-labor-rate`}
                    type="number"
                    min="0"
                    step="any"
                    value={laborRate}
                    onChange={(e) => {
                      setLaborRate(e.target.value);
                      setPreset("custom");
                      clearComputedState();
                    }}
                    placeholder="e.g. 4.50"
                    className={inputClass}
                  />
                  <p className="mt-1 text-xs text-slate-500">
                    DIY vs Pro totals both show in results automatically.
                  </p>
                </div>
              ) : (
                <>
                  <div>
                    <label
                      htmlFor={`${id}-labor-hours`}
                      className="mb-1.5 block text-sm font-semibold text-slate-800"
                    >
                      Estimated Labor Hours
                    </label>
                    <input
                      id={`${id}-labor-hours`}
                      type="number"
                      min="0"
                      step="any"
                      value={laborHours}
                      onChange={(e) => {
                        setLaborHours(e.target.value);
                        clearComputedState();
                      }}
                      placeholder="e.g. 16"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`${id}-labor-hourly`}
                      className="mb-1.5 block text-sm font-semibold text-slate-800"
                    >
                      Hourly Rate ($ per hour)
                    </label>
                    <input
                      id={`${id}-labor-hourly`}
                      type="number"
                      min="0"
                      step="any"
                      value={laborHourlyRate}
                      onChange={(e) => {
                        setLaborHourlyRate(e.target.value);
                        clearComputedState();
                      }}
                      placeholder="e.g. 40"
                      className={inputClass}
                    />
                  </div>
                </>
              )}

              <div>
                <label
                  htmlFor={`${id}-removal`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Old Flooring Removal ($ {perAreaUnit})
                </label>
                <input
                  id={`${id}-removal`}
                  type="number"
                  min="0"
                  step="any"
                  value={removalCost}
                  onChange={(e) => {
                    setRemovalCost(e.target.value);
                    clearComputedState();
                  }}
                  placeholder="e.g. 1.50"
                  className={inputClass}
                />
                <p className="mt-1 text-xs text-slate-500">
                  Optional. Carpet removal ~$0.70–$1.60/sq ft; tile removal
                  ~$2–$7/sq ft (HomeGuide Feb 5, 2027).
                </p>
              </div>
            </div>
          </div>

          {/* ——— Tax & Contingency ——— */}
          <div className="border-t border-slate-100 pt-4">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              4 · Tax &amp; Contingency
            </p>
            <div className="space-y-3">
              <div>
                <label
                  htmlFor={`${id}-tax`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Sales Tax Rate (%)
                </label>
                <input
                  id={`${id}-tax`}
                  type="number"
                  min="0"
                  max="100"
                  step="any"
                  value={taxRate}
                  onChange={(e) => {
                    setTaxRate(e.target.value);
                    clearComputedState();
                  }}
                  placeholder="e.g. 7"
                  className={inputClass}
                />
                <p className="mt-1 text-xs text-slate-500">
                  Applied to goods only (material, underlayment, supplies).
                </p>
              </div>
              <div>
                <label
                  htmlFor={`${id}-contingency`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Contingency (%)
                </label>
                <input
                  id={`${id}-contingency`}
                  type="number"
                  min="0"
                  max="100"
                  step="any"
                  value={contingency}
                  onChange={(e) => {
                    setContingency(e.target.value);
                    clearComputedState();
                  }}
                  className={inputClass}
                />
                <p className="mt-1 text-xs text-slate-500">
                  5–10% buffer for subfloor repairs and transitions.
                </p>
              </div>
            </div>
          </div>

            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <Grid3X3 aria-hidden="true" className="h-5 w-5" />
            Calculate Flooring Cost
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
            Flooring Cost Results (DIY vs Pro)
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Pro Installed Total
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-red-950 sm:text-3xl">
                    {formatCurrency(displayedResult.grandTotal, 2)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {formatCurrency(displayedResult.costPerArea, 2)}{" "}
                    {displayedResult.perAreaUnit}
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    DIY (Materials Only)
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-emerald-950 sm:text-3xl">
                    {formatCurrency(displayedResult.diyTotal, 2)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {formatCurrency(displayedResult.diyCostPerArea, 2)}{" "}
                    {displayedResult.perAreaUnit}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    {displayedResult.boxesNeeded !== null
                      ? "Boxes / Cartons"
                      : "Labor Difference"}
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-slate-950 sm:text-3xl">
                    {displayedResult.boxesNeeded !== null
                      ? `${displayedResult.boxesNeeded}`
                      : formatCurrency(displayedResult.laborSavings, 0)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {displayedResult.boxesNeeded !== null
                      ? `${formatNumber(displayedResult.materialArea)} ${areaUnit} w/ waste`
                      : "DIY vs Pro spread"}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-3 text-sm font-bold text-slate-900">
                  Cost Breakdown
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Flooring Material (
                      {formatNumber(displayedResult.materialArea)} {areaUnit}{" "}
                      with waste
                      {displayedResult.boxesNeeded !== null
                        ? ` · ${displayedResult.boxesNeeded} boxes`
                        : ""}
                      )
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatCurrency(displayedResult.materialTotal)}
                    </dd>
                  </div>
                  {displayedResult.underlaymentTotal > 0 && (
                    <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                      <dt className="text-slate-600">Underlayment</dt>
                      <dd className="font-semibold text-slate-900">
                        {formatCurrency(displayedResult.underlaymentTotal)}
                      </dd>
                    </div>
                  )}
                  {displayedResult.suppliesTotal > 0 && (
                    <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                      <dt className="text-slate-600">
                        Adhesive / Supplies
                      </dt>
                      <dd className="font-semibold text-slate-900">
                        {formatCurrency(displayedResult.suppliesTotal)}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="font-semibold text-slate-800">
                      Goods Subtotal
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatCurrency(displayedResult.goodsSubtotal)}
                    </dd>
                  </div>
                  {displayedResult.taxAmount > 0 && (
                    <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                      <dt className="text-slate-600">
                        Sales Tax ({formatNumber(taxRate, 2)}%)
                      </dt>
                      <dd className="font-semibold text-slate-900">
                        {formatCurrency(displayedResult.taxAmount)}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-3 border-b border-slate-100 bg-emerald-50/50 px-2 py-1.5">
                    <dt className="font-semibold text-emerald-950">
                      DIY Total (Materials + Tax)
                    </dt>
                    <dd className="font-bold text-emerald-950">
                      {formatCurrency(displayedResult.diyTotal)}
                    </dd>
                  </div>
                  {displayedResult.laborTotal > 0 && (
                    <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                      <dt className="text-slate-600">
                        Labor
                        {laborMode === "hourly"
                          ? ` (${formatNumber(laborHours, 1)} hrs)`
                          : ` (${netLaborLabel(laborRate, areaUnit)})`}
                      </dt>
                      <dd className="font-semibold text-slate-900">
                        {formatCurrency(displayedResult.laborTotal)}
                      </dd>
                    </div>
                  )}
                  {displayedResult.removalTotal > 0 && (
                    <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                      <dt className="text-slate-600">
                        Old Flooring Removal
                      </dt>
                      <dd className="font-semibold text-slate-900">
                        {formatCurrency(displayedResult.removalTotal)}
                      </dd>
                    </div>
                  )}
                  {displayedResult.contingencyAmount > 0 && (
                    <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                      <dt className="text-slate-600">
                        Contingency ({formatNumber(contingency, 2)}%)
                      </dt>
                      <dd className="font-semibold text-slate-900">
                        {formatCurrency(displayedResult.contingencyAmount)}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-3 rounded-lg bg-red-50 px-2 py-2">
                    <dt className="font-bold text-red-950">
                      Pro Installed Total
                    </dt>
                    <dd className="font-extrabold text-red-950">
                      {formatCurrency(displayedResult.grandTotal)}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Side-by-side material comparison at entered area */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-1 text-sm font-bold text-slate-900">
                  Material Comparison at {formatNumber(displayedResult.netArea)}{" "}
                  {areaUnit} (Derived from 2027 Ranges)
                </h3>
                <p className="mb-3 text-xs text-slate-500">
                  Derived by multiplying your entered area by sourced 2027
                  HomeGuide Feb 5, 2027 per-sq-ft ranges (DIY material includes{" "}
                  {formatNumber(waste, 0)}% waste).
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50 text-slate-700">
                      <tr>
                        <th className="p-2 font-semibold">Material</th>
                        <th className="p-2 font-semibold">DIY Material (Derived)</th>
                        <th className="p-2 font-semibold">Pro Installed (Derived)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {COMPARISON_BENCHMARKS.map((row) => (
                        <tr key={row.name}>
                          <td className="p-2 font-semibold text-slate-800">
                            {row.name}
                          </td>
                          <td className="p-2 text-slate-600">
                            {formatCurrency(
                              row.diyLow * displayedResult.materialAreaSqFt,
                              0,
                            )}
                            –
                            {formatCurrency(
                              row.diyHigh * displayedResult.materialAreaSqFt,
                              0,
                            )}
                          </td>
                          <td className="p-2 font-semibold text-slate-900">
                            {formatCurrency(
                              row.installedLow * displayedResult.netAreaSqFt,
                              0,
                            )}
                            –
                            {formatCurrency(
                              row.installedHigh * displayedResult.netAreaSqFt,
                              0,
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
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
                Estimate only. Actual flooring costs vary by region, material
                grade, subfloor condition, room complexity, and installer rates.
                Get 2–3 local quotes before committing to a budget. Materials
                are priced with waste included because you must buy whole boxes
                or rolls. Labor is typically charged on net area, not on waste.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Grid3X3
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your flooring cost estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Choose a material preset or enter room dimensions, material
                cost, and labor to compare DIY vs Pro totals.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function netLaborLabel(rate: string, areaUnit: string) {
  return rate.trim() ? `$${formatNumber(rate)}/${areaUnit}` : "DIY";
}
