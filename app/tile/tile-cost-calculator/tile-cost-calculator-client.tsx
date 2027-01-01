// app/tile/tile-cost-calculator/tile-cost-calculator-client.tsx
"use client";

import { useId, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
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
type LaborMode = "per-sqft" | "hourly";
type TilePresetKey = "custom" | "ceramic" | "porcelain" | "stone";

type TilePresetConfig = {
  label: string;
  boxPrice: string;
  boxCoverageSqFt: string;
  floorLaborPerSqFt: string;
  wallLaborPerSqFt: string;
  settingMaterialsPerSqFt: string;
};

const TILE_PRESETS: Record<Exclude<TilePresetKey, "custom">, TilePresetConfig> = {
  ceramic: {
    label: "Ceramic",
    boxPrice: "35",
    boxCoverageSqFt: "10",
    floorLaborPerSqFt: "8",
    wallLaborPerSqFt: "11",
    settingMaterialsPerSqFt: "2",
  },
  porcelain: {
    label: "Porcelain",
    boxPrice: "65",
    boxCoverageSqFt: "10",
    floorLaborPerSqFt: "9",
    wallLaborPerSqFt: "12",
    settingMaterialsPerSqFt: "2",
  },
  stone: {
    label: "Natural Stone",
    boxPrice: "150",
    boxCoverageSqFt: "10",
    floorLaborPerSqFt: "11",
    wallLaborPerSqFt: "14",
    settingMaterialsPerSqFt: "3",
  },
};

type Props = {
  initialRoomLength: string;
  initialRoomWidth: string;
  initialWallArea?: string;
  initialBoxPrice: string;
  initialBoxCoverage: string;
  initialWaste: string;
  initialLaborMode?: string;
  initialLaborRate: string;
  initialWallLaborRate?: string;
  initialLaborHours?: string;
  initialLaborHourlyRate?: string;
  initialMaterialRate: string;
  initialWaterproofingRate?: string;
  initialRemovalRate?: string;
  initialTaxRate?: string;
  initialContingency?: string;
  initialUnit: string;
};

type Result = {
  floorArea: number;
  wallArea: number;
  totalArea: number;
  areaWithWaste: number;
  boxesNeeded: number;
  tileCost: number;
  materialCost: number;
  waterproofingCost: number;
  goodsSubtotal: number;
  taxAmount: number;
  diyTotal: number;
  diyCostPerArea: number;
  floorLaborCost: number;
  wallLaborCost: number;
  laborCost: number;
  removalCost: number;
  beforeContingency: number;
  contingencyAmount: number;
  totalCost: number;
  costPerSqFt: number;
  areaUnit: string;
  steps: string[];
};

const MAX_DIMENSION = 100000;
const MAX_RATE = 100000;
const SQ_FT_PER_SQ_M = 10.7639104167;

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

function parseNonNegative(value: string): number {
  if (!value.trim()) return 0;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0
    ? Math.min(number, MAX_RATE)
    : 0;
}

function parsePercent(value: string): number | null {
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
    minimumFractionDigits: decimals === 0 ? 0 : 2,
    maximumFractionDigits: decimals,
  }).format(value);
}

function calculate(
  lengthRaw: string,
  widthRaw: string,
  wallAreaRaw: string,
  boxPriceRaw: string,
  boxCoverageRaw: string,
  wasteRaw: string,
  laborMode: LaborMode,
  laborRateRaw: string,
  wallLaborRateRaw: string,
  laborHoursRaw: string,
  laborHourlyRateRaw: string,
  materialRateRaw: string,
  waterproofingRateRaw: string,
  removalRateRaw: string,
  taxRateRaw: string,
  contingencyRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const length = parsePositive(lengthRaw);
  const width = parsePositive(widthRaw);
  const wallArea = parseNonNegative(wallAreaRaw);
  const boxPrice = parseNonNegative(boxPriceRaw);
  const boxCoverage = parsePositive(boxCoverageRaw);
  const waste = parsePercent(wasteRaw);
  const laborRate = parseNonNegative(laborRateRaw);
  const wallLaborRate = parseNonNegative(wallLaborRateRaw);
  const laborHours = parseNonNegative(laborHoursRaw);
  const laborHourlyRate = parseNonNegative(laborHourlyRateRaw);
  const materialRate = parseNonNegative(materialRateRaw);
  const waterproofingRate = parseNonNegative(waterproofingRateRaw);
  const removalRate = parseNonNegative(removalRateRaw);
  const taxRate = parsePercent(taxRateRaw);
  const contingencyPercent = parsePercent(contingencyRaw);

  if (length === null || width === null) {
    return { error: "Enter valid floor dimensions greater than zero." };
  }
  if (boxCoverage === null) {
    return { error: "Enter the box coverage (sq ft or sq m per box)." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }
  if (taxRate === null) {
    return { error: "Sales tax must be between 0% and 100%." };
  }
  if (contingencyPercent === null) {
    return { error: "Contingency must be between 0% and 100%." };
  }

  const floorArea = length * width;
  const totalArea = floorArea + wallArea;
  const areaWithWaste = totalArea * (1 + waste / 100);

  const boxesNeeded = Math.ceil(areaWithWaste / boxCoverage);
  const tileCost = boxesNeeded * boxPrice;

  const materialCost = totalArea * materialRate;
  const waterproofingCost = wallArea > 0 ? wallArea * waterproofingRate : 0;
  const goodsSubtotal = tileCost + materialCost + waterproofingCost;
  const taxAmount = goodsSubtotal * (taxRate / 100);
  const diyTotal = goodsSubtotal + taxAmount;
  const diyCostPerArea = totalArea > 0 ? diyTotal / totalArea : 0;

  const floorLaborCost =
    laborMode === "hourly"
      ? laborHours * laborHourlyRate
      : floorArea * laborRate;
  const wallLaborCost =
    laborMode === "hourly" ? 0 : wallArea * wallLaborRate;
  const laborCost = floorLaborCost + wallLaborCost;
  const removalCost = totalArea * removalRate;

  const beforeContingency = diyTotal + laborCost + removalCost;
  const contingencyAmount = beforeContingency * (contingencyPercent / 100);
  const totalCost = beforeContingency + contingencyAmount;
  const costPerSqFt = totalArea > 0 ? totalCost / totalArea : 0;

  const isMetric = unit === "metric";
  const areaUnit = isMetric ? "sq m" : "sq ft";
  const lengthUnit = isMetric ? "m" : "ft";

  const steps: string[] = [
    `Floor area: ${formatNumber(length)} ${lengthUnit} × ${formatNumber(width)} ${lengthUnit} = ${formatNumber(floorArea)} ${areaUnit}.`,
  ];

  if (wallArea > 0) {
    steps.push(
      `Shower / wall area: +${formatNumber(wallArea)} ${areaUnit} → Total tile area = ${formatNumber(totalArea)} ${areaUnit}.`,
    );
  }

  steps.push(
    `Add ${waste}% waste: ${formatNumber(totalArea)} ${areaUnit} × ${formatNumber(1 + waste / 100, 3)} = ${formatNumber(areaWithWaste)} ${areaUnit}.`,
    `Boxes needed: ceil(${formatNumber(areaWithWaste)} ${areaUnit} ÷ ${formatNumber(boxCoverage)} ${areaUnit}/box) = ${boxesNeeded} boxes.`,
    `Tile cost: ${boxesNeeded} boxes × ${formatMoney(boxPrice)} = ${formatMoney(tileCost)}.`,
  );

  if (materialCost > 0) {
    steps.push(
      `Setting materials (thinset/grout): ${formatNumber(totalArea)} ${areaUnit} × ${formatMoney(materialRate)}/${areaUnit} = ${formatMoney(materialCost)}.`,
    );
  }
  if (waterproofingCost > 0) {
    steps.push(
      `Shower / wall waterproofing: ${formatNumber(wallArea)} ${areaUnit} × ${formatMoney(waterproofingRate)}/${areaUnit} = ${formatMoney(waterproofingCost)}.`,
    );
  }
  if (taxAmount > 0) {
    steps.push(
      `Sales tax (${taxRate}% on goods): ${formatMoney(taxAmount)}.`,
    );
  }

  steps.push(
    `DIY Total (tiles + setting materials + tax): ${formatMoney(diyTotal)} (${formatMoney(diyCostPerArea)}/${areaUnit}).`,
  );

  if (laborMode === "hourly" && laborCost > 0) {
    steps.push(
      `Labor (hourly): ${formatNumber(laborHours, 1)} hrs × ${formatMoney(laborHourlyRate)}/hr = ${formatMoney(laborCost)}.`,
    );
  } else {
    if (floorLaborCost > 0) {
      steps.push(
        `Floor labor: ${formatNumber(floorArea)} ${areaUnit} × ${formatMoney(laborRate)}/${areaUnit} = ${formatMoney(floorLaborCost)}.`,
      );
    }
    if (wallLaborCost > 0) {
      steps.push(
        `Shower / wall labor: ${formatNumber(wallArea)} ${areaUnit} × ${formatMoney(wallLaborRate)}/${areaUnit} = ${formatMoney(wallLaborCost)}.`,
      );
    }
  }
  if (removalCost > 0) {
    steps.push(
      `Old tile removal: ${formatNumber(totalArea)} ${areaUnit} × ${formatMoney(removalRate)}/${areaUnit} = ${formatMoney(removalCost)}.`,
    );
  }
  if (contingencyAmount > 0) {
    steps.push(
      `Contingency (${contingencyPercent}%): ${formatMoney(contingencyAmount)}.`,
    );
  }

  steps.push(
    `Pro Installed Total: ${formatMoney(totalCost)} (${formatMoney(costPerSqFt)}/${areaUnit} net).`,
  );

  return {
    result: {
      floorArea,
      wallArea,
      totalArea,
      areaWithWaste,
      boxesNeeded,
      tileCost,
      materialCost,
      waterproofingCost,
      goodsSubtotal,
      taxAmount,
      diyTotal,
      diyCostPerArea,
      floorLaborCost,
      wallLaborCost,
      laborCost,
      removalCost,
      beforeContingency,
      contingencyAmount,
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
  initialWallArea = "",
  initialBoxPrice,
  initialBoxCoverage,
  initialWaste,
  initialLaborMode = "",
  initialLaborRate,
  initialWallLaborRate = "",
  initialLaborHours = "",
  initialLaborHourlyRate = "",
  initialMaterialRate,
  initialWaterproofingRate = "",
  initialRemovalRate = "",
  initialTaxRate = "",
  initialContingency = "",
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [preset, setPreset] = useState<TilePresetKey>("custom");
  const [roomLength, setRoomLength] = useState(initialRoomLength);
  const [roomWidth, setRoomWidth] = useState(initialRoomWidth);
  const [wallArea, setWallArea] = useState(initialWallArea);
  const [boxPrice, setBoxPrice] = useState(initialBoxPrice || "25");
  const [boxCoverage, setBoxCoverage] = useState(initialBoxCoverage || "10");
  const [waste, setWaste] = useState(initialWaste || "10");
  const [laborMode, setLaborMode] = useState<LaborMode>(
    parseLaborMode(initialLaborMode),
  );
  const [laborRate, setLaborRate] = useState(initialLaborRate || "5");
  const [wallLaborRate, setWallLaborRate] = useState(
    initialWallLaborRate || "11",
  );
  const [laborHours, setLaborHours] = useState(initialLaborHours);
  const [laborHourlyRate, setLaborHourlyRate] = useState(
    initialLaborHourlyRate,
  );
  const [materialRate, setMaterialRate] = useState(initialMaterialRate || "2");
  const [waterproofingRate, setWaterproofingRate] = useState(
    initialWaterproofingRate,
  );
  const [removalRate, setRemovalRate] = useState(initialRemovalRate);
  const [taxRate, setTaxRate] = useState(initialTaxRate);
  const [contingency, setContingency] = useState(initialContingency || "0");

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
    if (!initialRoomLength || !initialRoomWidth) return null;
    const attempt = calculate(
      initialRoomLength,
      initialRoomWidth,
      initialWallArea,
      initialBoxPrice || "25",
      initialBoxCoverage || "10",
      initialWaste || "10",
      parseLaborMode(initialLaborMode),
      initialLaborRate || "5",
      initialWallLaborRate || "11",
      initialLaborHours,
      initialLaborHourlyRate,
      initialMaterialRate || "2",
      initialWaterproofingRate,
      initialRemovalRate,
      initialTaxRate,
      initialContingency || "0",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialRoomLength,
    initialRoomWidth,
    initialWallArea,
    initialBoxPrice,
    initialBoxCoverage,
    initialWaste,
    initialLaborMode,
    initialLaborRate,
    initialWallLaborRate,
    initialLaborHours,
    initialLaborHourlyRate,
    initialMaterialRate,
    initialWaterproofingRate,
    initialRemovalRate,
    initialTaxRate,
    initialContingency,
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

  function applyPreset(nextPreset: Exclude<TilePresetKey, "custom">) {
    const cfg = TILE_PRESETS[nextPreset];
    const rateFactor = unit === "metric" ? SQ_FT_PER_SQ_M : 1;
    const covFactor = unit === "metric" ? 1 / SQ_FT_PER_SQ_M : 1;

    setPreset(nextPreset);
    setBoxPrice(cfg.boxPrice);
    setBoxCoverage(convertValue(cfg.boxCoverageSqFt, covFactor));
    setLaborMode("per-sqft");
    setLaborRate(convertValue(cfg.floorLaborPerSqFt, rateFactor));
    setWallLaborRate(convertValue(cfg.wallLaborPerSqFt, rateFactor));
    setMaterialRate(convertValue(cfg.settingMaterialsPerSqFt, rateFactor));
    clearComputedState();
  }

  function createShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    if (roomLength.trim()) url.searchParams.set("rl", roomLength.trim());
    if (roomWidth.trim()) url.searchParams.set("rw", roomWidth.trim());
    if (wallArea.trim()) url.searchParams.set("wa", wallArea.trim());
    if (boxPrice.trim()) url.searchParams.set("bp", boxPrice.trim());
    if (boxCoverage.trim()) url.searchParams.set("bc", boxCoverage.trim());
    if (waste.trim()) url.searchParams.set("w", waste.trim());
    url.searchParams.set("lm", laborMode);
    if (laborRate.trim()) url.searchParams.set("lr", laborRate.trim());
    if (wallLaborRate.trim()) url.searchParams.set("wlr", wallLaborRate.trim());
    if (laborHours.trim()) url.searchParams.set("lh", laborHours.trim());
    if (laborHourlyRate.trim())
      url.searchParams.set("lhr", laborHourlyRate.trim());
    if (materialRate.trim()) url.searchParams.set("mr", materialRate.trim());
    if (waterproofingRate.trim())
      url.searchParams.set("wp", waterproofingRate.trim());
    if (removalRate.trim()) url.searchParams.set("rr", removalRate.trim());
    if (taxRate.trim()) url.searchParams.set("tax", taxRate.trim());
    if (contingency.trim() && contingency.trim() !== "0")
      url.searchParams.set("cont", contingency.trim());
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
      wallArea,
      boxPrice,
      boxCoverage,
      waste,
      laborMode,
      laborRate,
      wallLaborRate,
      laborHours,
      laborHourlyRate,
      materialRate,
      waterproofingRate,
      removalRate,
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
    setPreset("custom");
    setRoomLength("");
    setRoomWidth("");
    setWallArea("");
    setBoxPrice("25");
    setBoxCoverage("10");
    setWaste("10");
    setLaborMode("per-sqft");
    setLaborRate("5");
    setWallLaborRate("11");
    setLaborHours("");
    setLaborHourlyRate("");
    setMaterialRate("2");
    setWaterproofingRate("");
    setRemovalRate("");
    setTaxRate("");
    setContingency("0");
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
    setWallArea((c) => convertValue(c, areaFactor));
    setBoxCoverage((c) => convertValue(c, areaFactor));
    setLaborRate((c) => convertValue(c, rateFactor));
    setWallLaborRate((c) => convertValue(c, rateFactor));
    setMaterialRate((c) => convertValue(c, rateFactor));
    setWaterproofingRate((c) => convertValue(c, rateFactor));
    setRemovalRate((c) => convertValue(c, rateFactor));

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

          {/* ——— Tile Material Preset ——— */}
          <fieldset>
            <legend className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
              Tile Material Preset (All rates editable)
            </legend>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                Object.keys(TILE_PRESETS) as Array<
                  Exclude<TilePresetKey, "custom">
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
                  {TILE_PRESETS[key].label}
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
                Floor Length ({dimensionUnit})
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
                Floor Width ({dimensionUnit})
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

          <div>
            <label
              htmlFor={`${id}-wall-area`}
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              Shower / Wall Tile Area ({areaUnit}, optional)
            </label>
            <input
              id={`${id}-wall-area`}
              type="number"
              min="0"
              step="any"
              value={wallArea}
              onChange={(e) => {
                setWallArea(e.target.value);
                clearComputedState();
              }}
              placeholder="e.g. 80 (for shower walls or backsplash)"
              className={inputClass}
            />
          </div>

          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            aria-expanded={showAdvanced}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <span>Advanced Options (Pricing, Labor, Tax &amp; Extras)</span>
            <span className="text-slate-500">{showAdvanced ? "Hide" : "Show"}</span>
          </button>

          {showAdvanced && (
            <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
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
                    setPreset("custom");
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
            <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Installation, Labor &amp; Prep
            </p>

            <fieldset>
              <legend className="mb-1 block text-xs font-semibold text-slate-700">
                Labor Billing Basis
              </legend>
              <div className="flex rounded-lg border border-slate-200 bg-white p-1">
                {(
                  [
                    { value: "per-sqft", label: `Per ${areaUnit}` },
                    { value: "hourly", label: "Hourly ($/hr)" },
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
                    className={`flex-1 rounded-md py-1.5 text-xs font-semibold ${
                      laborMode === opt.value
                        ? "bg-red-50 text-red-700 shadow-sm"
                        : "text-slate-600"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </fieldset>

            {laborMode === "per-sqft" ? (
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label
                    htmlFor={`${id}-labor-rate`}
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    Floor Labor ($/{areaUnit})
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
                    placeholder="e.g. 5"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`${id}-wall-labor-rate`}
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    Shower/Wall ($/{areaUnit})
                  </label>
                  <input
                    id={`${id}-wall-labor-rate`}
                    type="number"
                    min="0"
                    step="any"
                    value={wallLaborRate}
                    onChange={(e) => {
                      setWallLaborRate(e.target.value);
                      setPreset("custom");
                      clearComputedState();
                    }}
                    placeholder="e.g. 11"
                    className={inputClass}
                  />
                </div>
              </div>
            ) : (
              <div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label
                      htmlFor={`${id}-labor-hours`}
                      className="mb-1 block text-xs font-semibold text-slate-700"
                    >
                      Labor Hours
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
                      placeholder="e.g. 12"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`${id}-labor-hourly`}
                      className="mb-1 block text-xs font-semibold text-slate-700"
                    >
                      Hourly Rate ($/hr)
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
                      placeholder="e.g. 90"
                      className={inputClass}
                    />
                  </div>
                </div>
                <p className="mt-1 text-[10px] text-slate-500">
                  Hourly ($60–$120/hr, Angi Sep 10, 2027 secondary) is an
                  alternative to per-{areaUnit} billing, not additive.
                </p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label
                  htmlFor={`${id}-material-rate`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Thinset &amp; Grout ($/{areaUnit})
                </label>
                <input
                  id={`${id}-material-rate`}
                  type="number"
                  min="0"
                  step="any"
                  value={materialRate}
                  onChange={(e) => {
                    setMaterialRate(e.target.value);
                    setPreset("custom");
                    clearComputedState();
                  }}
                  placeholder="e.g. 2"
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor={`${id}-removal-rate`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Old Tile Removal ($/{areaUnit})
                </label>
                <input
                  id={`${id}-removal-rate`}
                  type="number"
                  min="0"
                  step="any"
                  value={removalRate}
                  onChange={(e) => {
                    setRemovalRate(e.target.value);
                    clearComputedState();
                  }}
                  placeholder="e.g. 3.50"
                  className={inputClass}
                />
              </div>
            </div>

            {parseNonNegative(wallArea) > 0 && (
              <div>
                <label
                  htmlFor={`${id}-waterproofing`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Waterproofing Rate ($/{areaUnit}, optional)
                </label>
                <input
                  id={`${id}-waterproofing`}
                  type="number"
                  min="0"
                  step="any"
                  value={waterproofingRate}
                  onChange={(e) => {
                    setWaterproofingRate(e.target.value);
                    clearComputedState();
                  }}
                  placeholder="Enter local quote"
                  className={inputClass}
                />
                <p className="mt-1 text-[10px] text-slate-500">
                  No 2027 dated figure found — keep editable user rate, default
                  blank.
                </p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label
                  htmlFor={`${id}-tax`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Sales Tax (% on goods)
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
              </div>
              <div>
                <label
                  htmlFor={`${id}-contingency`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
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
                  placeholder="0"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

            </div>
          )}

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
            Cost Estimate Results (DIY vs Pro)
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
                    {formatMoney(displayedResult.totalCost)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {formatMoney(displayedResult.costPerSqFt)}/
                    {displayedResult.areaUnit} net
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    DIY (Tile + Materials)
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-emerald-950 sm:text-3xl">
                    {formatMoney(displayedResult.diyTotal)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {formatMoney(displayedResult.diyCostPerArea)}/
                    {displayedResult.areaUnit} net
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Boxes Needed
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-slate-950 sm:text-3xl">
                    {displayedResult.boxesNeeded}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {formatNumber(displayedResult.areaWithWaste)}{" "}
                    {displayedResult.areaUnit} w/ waste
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
                    {displayedResult.laborCost > 0
                      ? laborMode === "hourly"
                        ? "Hourly basis"
                        : "Included"
                      : "Excluded (DIY)"}
                  </p>
                </div>
                <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-3 text-center">
                  <p className="text-[11px] font-bold uppercase text-slate-600">
                    Setting Materials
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
                  Project Details &amp; Line Items
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Floor Area</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.floorArea)}{" "}
                      {displayedResult.areaUnit}
                    </dd>
                  </div>
                  {displayedResult.wallArea > 0 && (
                    <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                      <dt className="text-slate-600">Shower / Wall Area</dt>
                      <dd className="font-semibold text-slate-900">
                        {formatNumber(displayedResult.wallArea)}{" "}
                        {displayedResult.areaUnit}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Total Area with Waste ({waste}%)
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.areaWithWaste)}{" "}
                      {displayedResult.areaUnit} ({displayedResult.boxesNeeded}{" "}
                      boxes)
                    </dd>
                  </div>
                  {displayedResult.waterproofingCost > 0 && (
                    <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                      <dt className="text-slate-600">Waterproofing</dt>
                      <dd className="font-semibold text-slate-900">
                        {formatMoney(displayedResult.waterproofingCost)}
                      </dd>
                    </div>
                  )}
                  {displayedResult.taxAmount > 0 && (
                    <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                      <dt className="text-slate-600">
                        Sales Tax ({taxRate}%)
                      </dt>
                      <dd className="font-semibold text-slate-900">
                        {formatMoney(displayedResult.taxAmount)}
                      </dd>
                    </div>
                  )}
                  {displayedResult.removalCost > 0 && (
                    <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                      <dt className="text-slate-600">Old Tile Removal</dt>
                      <dd className="font-semibold text-slate-900">
                        {formatMoney(displayedResult.removalCost)}
                      </dd>
                    </div>
                  )}
                  {displayedResult.contingencyAmount > 0 && (
                    <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                      <dt className="text-slate-600">
                        Contingency ({contingency}%)
                      </dt>
                      <dd className="font-semibold text-slate-900">
                        {formatMoney(displayedResult.contingencyAmount)}
                      </dd>
                    </div>
                  )}
                </dl>
                <p className="mt-3 text-xs text-slate-600">
                  Need exact thinset &amp; grout bag counts for{" "}
                  {formatNumber(displayedResult.totalArea)}{" "}
                  {displayedResult.areaUnit}? Use our{" "}
                  <Link
                    href="/tile/tile-grout-calculator"
                    className="font-semibold text-red-700 underline hover:text-red-800"
                  >
                    Tile Grout Calculator
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/tile/tile-adhesive-calculator"
                    className="font-semibold text-red-700 underline hover:text-red-800"
                  >
                    Tile Adhesive Calculator
                  </Link>
                  .
                </p>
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
                Estimate only. Currency values are displayed in USD. Material
                and labor costs vary by region, tile type, pattern complexity,
                and site conditions.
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
                Choose a tile preset or enter floor and shower/wall dimensions
                to compare DIY vs Pro installation totals.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
