// app/tile/tile-cost-calculator/tile-cost-calculator-client.tsx
"use client";

import { useId, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  DollarSign,
  LayoutGrid,
  RefreshCw,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";

type Props = {
  initialRoomLength: string;
  initialRoomWidth: string;
  initialBoxPrice: string;
  initialBoxCoverage: string;
  initialWaste: string;
  initialLaborRate: string;
  initialMaterialRate: string;
  initialUnit: string;
  visual?: ReactNode;
};

type Result = {
  totalArea: number;
  areaWithWaste: number;
  boxesNeeded: number;
  tileCost: number;
  laborCost: number;
  materialCost: number;
  totalCost: number;
  costPerSqFt: number;
  areaUnit: string;
  steps: string[];
};

const MAX_DIMENSION = 100000;
const MAX_RATE = 100000;
const SQ_FT_PER_SQ_M = 10.7639104167;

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
  return Number.isFinite(number) && number >= 0
    ? Math.min(number, MAX_RATE)
    : 0;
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

function formatMoney(value: number, decimals = 2) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: decimals,
  }).format(value);
}

function calculate(
  lengthRaw: string,
  widthRaw: string,
  boxPriceRaw: string,
  boxCoverageRaw: string,
  wasteRaw: string,
  laborRateRaw: string,
  materialRateRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const length = parsePositive(lengthRaw);
  const width = parsePositive(widthRaw);
  const boxPrice = parseNonNegative(boxPriceRaw);
  const boxCoverage = parsePositive(boxCoverageRaw);
  const waste = parseWaste(wasteRaw);
  const laborRate = parseNonNegative(laborRateRaw);
  const materialRate = parseNonNegative(materialRateRaw);

  if (length === null || width === null) {
    return { error: "Enter valid room dimensions greater than zero." };
  }
  if (boxCoverage === null) {
    return { error: "Enter the box coverage (sq ft or sq m per box)." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }

  const totalArea = length * width;
  const areaWithWaste = totalArea * (1 + waste / 100);

  const boxesNeeded = Math.ceil(areaWithWaste / boxCoverage);
  const tileCost = boxesNeeded * boxPrice;

  const laborCost = totalArea * laborRate;
  const materialCost = totalArea * materialRate;

  const totalCost = tileCost + laborCost + materialCost;
  const costPerSqFt = totalArea > 0 ? totalCost / totalArea : 0;

  const isMetric = unit === "metric";
  const areaUnit = isMetric ? "sq m" : "sq ft";
  const lengthUnit = isMetric ? "m" : "ft";

  const steps: string[] = [
    `Net area: ${formatNumber(length)} ${lengthUnit} × ${formatNumber(width)} ${lengthUnit} = ${formatNumber(totalArea)} ${areaUnit}.`,
    `Add ${waste}% waste: ${formatNumber(totalArea)} ${areaUnit} × ${formatNumber(1 + waste / 100, 3)} = ${formatNumber(areaWithWaste)} ${areaUnit}.`,
    `Boxes needed: ceil(${formatNumber(areaWithWaste)} ${areaUnit} ÷ ${formatNumber(boxCoverage)} ${areaUnit}/box) = ${boxesNeeded} boxes.`,
    `Tile cost: ${boxesNeeded} boxes × ${formatMoney(boxPrice)} = ${formatMoney(tileCost)}.`,
  ];

  if (laborRate > 0) {
    steps.push(
      `Labor cost: ${formatNumber(totalArea)} ${areaUnit} × ${formatMoney(laborRate)}/${areaUnit} = ${formatMoney(laborCost)}.`,
    );
  }
  if (materialRate > 0) {
    steps.push(
      `Materials cost (thinset/grout): ${formatNumber(totalArea)} ${areaUnit} × ${formatMoney(materialRate)}/${areaUnit} = ${formatMoney(materialCost)}.`,
    );
  }

  steps.push(
    `Total cost: ${formatMoney(tileCost)} + ${formatMoney(laborCost)} + ${formatMoney(materialCost)} = ${formatMoney(totalCost)}.`,
  );
  steps.push(
    `Cost per ${areaUnit}: ${formatMoney(totalCost)} ÷ ${formatNumber(totalArea)} ${areaUnit} = ${formatMoney(costPerSqFt)}.`,
  );

  return {
    result: {
      totalArea,
      areaWithWaste,
      boxesNeeded,
      tileCost,
      laborCost,
      materialCost,
      totalCost,
      costPerSqFt,
      areaUnit,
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

export default function TileCostCalculatorClient({
  initialRoomLength,
  initialRoomWidth,
  initialBoxPrice,
  initialBoxCoverage,
  initialWaste,
  initialLaborRate,
  initialMaterialRate,
  initialUnit,
  visual,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [roomLength, setRoomLength] = useState(initialRoomLength);
  const [roomWidth, setRoomWidth] = useState(initialRoomWidth);
  const [boxPrice, setBoxPrice] = useState(initialBoxPrice || "25");
  const [boxCoverage, setBoxCoverage] = useState(initialBoxCoverage || "10");
  const [waste, setWaste] = useState(initialWaste || "10");
  const [laborRate, setLaborRate] = useState(initialLaborRate || "5");
  const [materialRate, setMaterialRate] = useState(initialMaterialRate || "2");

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

  const initialCalculation = useMemo(() => {
    if (!initialRoomLength || !initialRoomWidth) return null;
    const attempt = calculate(
      initialRoomLength,
      initialRoomWidth,
      initialBoxPrice || "25",
      initialBoxCoverage || "10",
      initialWaste || "10",
      initialLaborRate || "5",
      initialMaterialRate || "2",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialRoomLength,
    initialRoomWidth,
    initialBoxPrice,
    initialBoxCoverage,
    initialWaste,
    initialLaborRate,
    initialMaterialRate,
    initialUnit,
  ]);

  const [hasCalculated, setHasCalculated] = useState(
    Boolean(initialRoomLength && initialRoomWidth && initialCalculation),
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
    if (roomLength.trim()) url.searchParams.set("rl", roomLength.trim());
    if (roomWidth.trim()) url.searchParams.set("rw", roomWidth.trim());
    if (boxPrice.trim()) url.searchParams.set("bp", boxPrice.trim());
    if (boxCoverage.trim()) url.searchParams.set("bc", boxCoverage.trim());
    if (waste.trim()) url.searchParams.set("w", waste.trim());
    if (laborRate.trim()) url.searchParams.set("lr", laborRate.trim());
    if (materialRate.trim()) url.searchParams.set("mr", materialRate.trim());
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
      roomLength,
      roomWidth,
      boxPrice,
      boxCoverage,
      waste,
      laborRate,
      materialRate,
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
    setRoomLength("");
    setRoomWidth("");
    setBoxPrice("25");
    setBoxCoverage("10");
    setWaste("10");
    setLaborRate("5");
    setMaterialRate("2");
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
    const linearFactor = unit === "imperial" ? 0.3048 : 1 / 0.3048;
    const areaFactor =
      unit === "imperial" ? 1 / SQ_FT_PER_SQ_M : SQ_FT_PER_SQ_M;
    const rateFactor =
      unit === "imperial" ? SQ_FT_PER_SQ_M : 1 / SQ_FT_PER_SQ_M;

    setRoomLength((c) => convertValue(c, linearFactor));
    setRoomWidth((c) => convertValue(c, linearFactor));
    setBoxCoverage((c) => convertValue(c, areaFactor));
    setLaborRate((c) => convertValue(c, rateFactor));
    setMaterialRate((c) => convertValue(c, rateFactor));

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

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label
                htmlFor={`${id}-room-length`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Room Length ({dimensionUnit})
              </label>
              <input
                id={`${id}-room-length`}
                type="number"
                min="0"
                step="any"
                required
                value={roomLength}
                onChange={(e) => {
                  setRoomLength(e.target.value);
                  clearComputedState();
                }}
                placeholder="e.g. 10"
                className={inputClass}
              />
            </div>
            <div>
              <label
                htmlFor={`${id}-room-width`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Room Width ({dimensionUnit})
              </label>
              <input
                id={`${id}-room-width`}
                type="number"
                min="0"
                step="any"
                required
                value={roomWidth}
                onChange={(e) => {
                  setRoomWidth(e.target.value);
                  clearComputedState();
                }}
                placeholder="e.g. 12"
                className={inputClass}
              />
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-3">
            <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Tile Pricing
            </p>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label
                  htmlFor={`${id}-box-price`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Price per Box ($)
                </label>
                <input
                  id={`${id}-box-price`}
                  type="number"
                  min="0"
                  step="any"
                  required
                  value={boxPrice}
                  onChange={(e) => {
                    setBoxPrice(e.target.value);
                    clearComputedState();
                  }}
                  placeholder="e.g. 25"
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor={`${id}-box-coverage`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Coverage per Box ({areaUnit})
                </label>
                <input
                  id={`${id}-box-coverage`}
                  type="number"
                  min="0"
                  step="any"
                  required
                  value={boxCoverage}
                  onChange={(e) => {
                    setBoxCoverage(e.target.value);
                    clearComputedState();
                  }}
                  placeholder="e.g. 10"
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label
                htmlFor={`${id}-waste`}
                className="mb-1 block text-xs font-semibold text-slate-700"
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
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-3">
            <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Installation Costs (Optional)
            </p>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label
                  htmlFor={`${id}-labor-rate`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Labor Rate ($/{areaUnit})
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
                  placeholder="e.g. 5"
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor={`${id}-material-rate`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Materials Rate ($/{areaUnit})
                </label>
                <input
                  id={`${id}-material-rate`}
                  type="number"
                  min="0"
                  step="any"
                  value={materialRate}
                  onChange={(e) => {
                    setMaterialRate(e.target.value);
                    clearComputedState();
                  }}
                  placeholder="e.g. 2"
                  className={inputClass}
                />
              </div>
            </div>
            <p className="text-[10px] text-slate-500">
              Enter 0 to exclude labor or setting materials from the total.
            </p>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <DollarSign aria-hidden="true" className="h-5 w-5" />
            Calculate Total Cost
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
            Cost Estimate Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Total Estimated Cost
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {formatMoney(displayedResult.totalCost)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Tiles + Labor + Materials
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Cost per {displayedResult.areaUnit}
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatMoney(displayedResult.costPerSqFt)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Based on net area
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3 text-center">
                  <p className="text-[11px] font-bold uppercase text-slate-600">
                    Tile Cost
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-blue-900">
                    {formatMoney(displayedResult.tileCost)}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-500">
                    {displayedResult.boxesNeeded} boxes
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-3 text-center">
                  <p className="text-[11px] font-bold uppercase text-slate-600">
                    Labor Cost
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-emerald-900">
                    {displayedResult.laborCost > 0
                      ? formatMoney(displayedResult.laborCost)
                      : "—"}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-500">
                    {displayedResult.laborCost > 0 ? "Included" : "Excluded"}
                  </p>
                </div>
                <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-3 text-center">
                  <p className="text-[11px] font-bold uppercase text-slate-600">
                    Materials
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-amber-900">
                    {displayedResult.materialCost > 0
                      ? formatMoney(displayedResult.materialCost)
                      : "—"}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-500">
                    {displayedResult.materialCost > 0
                      ? "Thinset & Grout"
                      : "Excluded"}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-900">
                  Project Details
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Net Room Area</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.totalArea)}{" "}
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
                    <dt className="text-slate-600">Box Coverage</dt>
                    <dd className="font-semibold text-slate-900">
                      {boxCoverage} {displayedResult.areaUnit} / box
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">Boxes Needed</dt>
                    <dd className="font-semibold text-slate-900">
                      {displayedResult.boxesNeeded} boxes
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
                Estimate only. Currency values are displayed in USD. Material
                and labor costs vary by region, tile type, pattern complexity,
                and site conditions, and exclude sales tax, delivery fees,
                demolition, and substrate repairs unless added to your rates.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <DollarSign
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your tile cost estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter room dimensions, tile box pricing, and optional labor or
                material rates to calculate total cost.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}