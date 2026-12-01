// app/flooring/flooring-cost-calculator/flooring-cost-calculator-client.tsx
"use client";

import { useId, useMemo, useState, type FormEvent, type ReactNode } from "react";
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

type Props = {
  initialLength: string;
  initialWidth: string;
  initialDeductArea: string;
  initialWaste: string;
  initialMaterialCost: string;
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
  visual?: ReactNode;
};

type Result = {
  grossArea: number;
  netArea: number;
  materialArea: number;
  materialTotal: number;
  underlaymentTotal: number;
  suppliesTotal: number;
  laborTotal: number;
  removalTotal: number;
  goodsSubtotal: number;
  laborSubtotal: number;
  taxAmount: number;
  beforeContingency: number;
  contingencyAmount: number;
  grandTotal: number;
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
    minimumFractionDigits: 2,
    maximumFractionDigits: decimals,
  }).format(value);
}

function calculate(
  lengthRaw: string,
  widthRaw: string,
  deductAreaRaw: string,
  wasteRaw: string,
  materialCostRaw: string,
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
  const beforeContingency = goodsSubtotal + laborSubtotal + taxAmount;
  const contingencyAmount = beforeContingency * (contingencyPercent / 100);
  const grandTotal = beforeContingency + contingencyAmount;
  const costPerArea = grandTotal / netArea;

  const isMetric = unit === "metric";
  const areaUnit = isMetric ? "sq m" : "sq ft";
  const perAreaUnit = isMetric ? "per sq m" : "per sq ft";

  const steps: string[] = [
    `Net floor area: ${formatNumber(grossArea)} − ${formatNumber(deductArea)} = ${formatNumber(netArea)} ${areaUnit}.`,
    `Material area with ${waste}% waste: ${formatNumber(netArea)} × ${formatNumber(1 + waste / 100, 3)} = ${formatNumber(materialArea)} ${areaUnit}.`,
    `Material cost: ${formatNumber(materialArea)} × ${formatCurrency(materialCost)} = ${formatCurrency(materialTotal)}.`,
  ];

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
    `Total project cost: ${formatCurrency(grandTotal)} — ${formatCurrency(costPerArea)} ${perAreaUnit}.`,
  );

  return {
    result: {
      grossArea,
      netArea,
      materialArea,
      materialTotal,
      underlaymentTotal,
      suppliesTotal,
      laborTotal,
      removalTotal,
      goodsSubtotal,
      laborSubtotal,
      taxAmount,
      beforeContingency,
      contingencyAmount,
      grandTotal,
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
  visual,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [length, setLength] = useState(initialLength);
  const [width, setWidth] = useState(initialWidth);
  const [deductArea, setDeductArea] = useState(initialDeductArea);
  const [waste, setWaste] = useState(initialWaste || "10");
  const [materialCost, setMaterialCost] = useState(initialMaterialCost);
  const [underlaymentCost, setUnderlaymentCost] = useState(
    initialUnderlaymentCost,
  );
  const [suppliesCost, setSuppliesCost] = useState(initialSuppliesCost);
  const [laborMode, setLaborMode] = useState<LaborMode>(
    parseLaborMode(initialLaborMode),
  );
  const [laborRate, setLaborRate] = useState(initialLaborRate);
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

  function createShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    if (length.trim()) url.searchParams.set("l", length.trim());
    if (width.trim()) url.searchParams.set("w", width.trim());
    if (deductArea.trim()) url.searchParams.set("da", deductArea.trim());
    url.searchParams.set("waste", waste.trim() || "10");
    if (materialCost.trim()) url.searchParams.set("mc", materialCost.trim());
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
    setLength("");
    setWidth("");
    setDeductArea("");
    setWaste("10");
    setMaterialCost("");
    setUnderlaymentCost("");
    setSuppliesCost("");
    setLaborMode("per-sqft");
    setLaborRate("");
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
    setMaterialCost((c) => convertValue(c, pricePerAreaFactor));
    setUnderlaymentCost((c) => convertValue(c, pricePerAreaFactor));
    setSuppliesCost((c) => convertValue(c, pricePerAreaFactor));
    setLaborRate((c) => convertValue(c, pricePerAreaFactor));
    setRemovalCost((c) => convertValue(c, pricePerAreaFactor));

    setUnit(nextUnit);
    clearComputedState();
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
                    clearComputedState();
                  }}
                  placeholder="e.g. 4.50"
                  className={inputClass}
                />
              </div>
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
                  onChange={(e) => {
                    setWaste(e.target.value);
                    clearComputedState();
                  }}
                  className={inputClass}
                />
                <p className="mt-1 text-xs text-slate-500">
                  10% standard. Waste is charged on material but not labor.
                </p>
              </div>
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
                    clearComputedState();
                  }}
                  placeholder="e.g. 0.50"
                  className={inputClass}
                />
                <p className="mt-1 text-xs text-slate-500">
                  Optional. Leave blank for glue-down or attached-pad flooring.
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
                      clearComputedState();
                    }}
                    placeholder="e.g. 2.50"
                    className={inputClass}
                  />
                  <p className="mt-1 text-xs text-slate-500">
                    Typical install labor runs $2–$5 {perAreaUnit}. Leave
                    blank or 0 for DIY.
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
                  Optional. Leave blank if you&apos;re keeping the old floor or
                  removing it yourself.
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
                  Labor is typically not taxed.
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
                  5–10% buffer for subfloor repairs, transitions, and
                  surprises. Set to 0 to skip.
                </p>
              </div>
            </div>
          </div>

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
            Flooring Cost Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Total Project Cost
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {formatCurrency(displayedResult.grandTotal, 2)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    All-in, including {formatNumber(contingency, 0)}%
                    contingency
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Cost per {areaUnit}
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatCurrency(displayedResult.costPerArea, 2)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {displayedResult.perAreaUnit}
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
                      with waste)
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
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="font-semibold text-slate-800">
                      Subtotal
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatCurrency(displayedResult.beforeContingency)}
                    </dd>
                  </div>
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
                    <dt className="font-bold text-red-950">Total Project Cost</dt>
                    <dd className="font-extrabold text-red-950">
                      {formatCurrency(displayedResult.grandTotal)}
                    </dd>
                  </div>
                </dl>
              </div>

              {visual}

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
                Enter room dimensions, material cost, and labor to see the
                full project breakdown.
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