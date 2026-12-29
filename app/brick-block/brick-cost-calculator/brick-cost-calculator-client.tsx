// app/brick-block/brick-cost-calculator/brick-cost-calculator-client.tsx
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
  LayoutGrid,
  RefreshCw,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";
type PriceUnit = "each" | "per1000";

type BrickType =
  | "modular"
  | "queen"
  | "king"
  | "roman"
  | "norman"
  | "utility";

type Props = {
  initialLength: string;
  initialHeight: string;
  initialOpeningArea: string;
  initialBrickType: string;
  initialBrickPrice: string;
  initialPriceUnit: string;
  initialWaste: string;
  initialMortarCost: string;
  initialLaborCost: string;
  initialUnit: string;
};

type Result = {
  grossWallAreaSqFt: number;
  openingAreaSqFt: number;
  netWallAreaSqFt: number;
  bricksPerSqFt: number;
  bricksWithoutWaste: number;
  bricksWithWaste: number;
  brickCost: number;
  mortarBags: number;
  mortarCost: number;
  laborCost: number;
  totalCost: number;
  costPerSqFt: number;
  includesMortar: boolean;
  includesLabor: boolean;
  steps: string[];
};

/** Brick coverage per sq ft of wall face for standard 3/8" joints. */
const BRICK_TYPES: Record<
  BrickType,
  { label: string; bricksPerSqFt: number; note: string }
> = {
  modular: {
    label: "Modular — 7⅝ × 2¼ in (most common)",
    bricksPerSqFt: 6.857,
    note: "Standard US brick",
  },
  queen: {
    label: "Queen — 7⅝ × 2¾ in",
    bricksPerSqFt: 5.76,
    note: "Taller modular",
  },
  king: {
    label: "King — 9⅝ × 2¾ in",
    bricksPerSqFt: 4.608,
    note: "Longer brick",
  },
  roman: {
    label: "Roman — 11⅝ × 1⅝ in",
    bricksPerSqFt: 6.0,
    note: "Long, thin brick",
  },
  norman: {
    label: "Norman — 11⅝ × 2¼ in",
    bricksPerSqFt: 4.571,
    note: "Long, standard height",
  },
  utility: {
    label: "Utility — 11⅝ × 3⅝ in",
    bricksPerSqFt: 3.0,
    note: "Large utility brick",
  },
};

const SQ_FT_PER_SQ_M = 10.7639;
const MAX_DIMENSION = 100000;
const MAX_PRICE = 1_000_000;
const MAX_COST = 1_000_000;

/**
 * Mortar bags per sq ft for a single-wythe brick wall with 3/8" joints:
 *   base rate 0.0204 cu ft/sq ft ÷ 0.7 cu ft per 80-lb bag ≈ 0.02914 bags/sq ft
 * (≈ 3 bags per 100 sq ft).
 */
const MORTAR_BAGS_PER_SQ_FT = 0.0204 / 0.7;

function isBrickType(value: string): value is BrickType {
  return Object.prototype.hasOwnProperty.call(BRICK_TYPES, value);
}

function isPriceUnit(value: string): value is PriceUnit {
  return value === "each" || value === "per1000";
}

function parsePositive(value: string): number | null {
  if (!value.trim()) return null;
  const number = Number(value);
  return Number.isFinite(number) && number > 0 && number <= MAX_DIMENSION
    ? number
    : null;
}

function parseNonNegative(value: string, max: number): number | null {
  if (!value.trim()) return 0;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 && number <= max
    ? number
    : null;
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
  heightRaw: string,
  openingAreaRaw: string,
  brickType: BrickType,
  brickPriceRaw: string,
  priceUnit: PriceUnit,
  wasteRaw: string,
  mortarCostRaw: string,
  laborCostRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const length = parsePositive(lengthRaw);
  const height = parsePositive(heightRaw);
  const openingInput =
    openingAreaRaw.trim() === "" ? 0 : Number(openingAreaRaw);
  const brickPrice = parseNonNegative(brickPriceRaw, MAX_PRICE);
  const waste = parseWaste(wasteRaw);
  const mortarBagPrice = parseNonNegative(mortarCostRaw, MAX_COST);
  const laborRate = parseNonNegative(laborCostRaw, MAX_COST);

  if (length === null || height === null) {
    return {
      error: `Enter a length and height greater than zero and no greater than ${MAX_DIMENSION}.`,
    };
  }
  if (
    !Number.isFinite(openingInput) ||
    openingInput < 0 ||
    openingInput > MAX_DIMENSION * MAX_DIMENSION
  ) {
    return { error: "Enter a valid opening area of zero or greater." };
  }
  if (brickPrice === null) {
    return { error: "Enter a valid non-negative brick price." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }
  if (mortarBagPrice === null) {
    return { error: "Enter a valid mortar cost per bag (or leave blank)." };
  }
  if (laborRate === null) {
    return {
      error: "Enter a valid labor cost per square foot (or leave blank).",
    };
  }

  // Convert dimensions to sq ft internally (sq ft is the estimating base).
  const lengthFt = unit === "imperial" ? length : length * 3.28084;
  const heightFt = unit === "imperial" ? height : height * 3.28084;
  const openingSqFt =
    unit === "imperial" ? openingInput : openingInput * SQ_FT_PER_SQ_M;

  const grossWallAreaSqFt = lengthFt * heightFt;
  if (!Number.isFinite(grossWallAreaSqFt) || grossWallAreaSqFt <= 0) {
    return {
      error:
        "These dimensions are too large to calculate. Check your measurements.",
    };
  }
  if (openingSqFt >= grossWallAreaSqFt) {
    return {
      error: "Total opening area must be smaller than the gross wall area.",
    };
  }

  const netWallAreaSqFt = grossWallAreaSqFt - openingSqFt;
  const brick = BRICK_TYPES[brickType];

  const bricksWithoutWaste = netWallAreaSqFt * brick.bricksPerSqFt;
  const bricksWithWaste = Math.ceil(bricksWithoutWaste * (1 + waste / 100));

  const pricePerBrick = priceUnit === "per1000" ? brickPrice / 1000 : brickPrice;
  const brickCost = bricksWithWaste * pricePerBrick;

  const includesMortar = mortarBagPrice > 0;
  const mortarBags = includesMortar
    ? Math.ceil(netWallAreaSqFt * MORTAR_BAGS_PER_SQ_FT * (1 + waste / 100))
    : 0;
  const mortarCost = includesMortar ? mortarBags * mortarBagPrice : 0;

  const includesLabor = laborRate > 0;
  const laborCost = includesLabor ? netWallAreaSqFt * laborRate : 0;

  const totalCost = brickCost + mortarCost + laborCost;
  const costPerSqFt = netWallAreaSqFt > 0 ? totalCost / netWallAreaSqFt : 0;

  const areaLabel = unit === "imperial" ? "sq ft" : "sq m";
  const dimLabel = unit === "imperial" ? "ft" : "m";
  const netAreaDisplay =
    unit === "imperial" ? netWallAreaSqFt : netWallAreaSqFt / SQ_FT_PER_SQ_M;
  const grossAreaDisplay =
    unit === "imperial"
      ? grossWallAreaSqFt
      : grossWallAreaSqFt / SQ_FT_PER_SQ_M;
  const openingDisplay =
    unit === "imperial" ? openingSqFt : openingSqFt / SQ_FT_PER_SQ_M;
  const costPerAreaDisplay =
    unit === "imperial" ? costPerSqFt : costPerSqFt * SQ_FT_PER_SQ_M;

  const steps: string[] = [
    `Gross wall area: ${formatNumber(length)} ${dimLabel} × ${formatNumber(height)} ${dimLabel} = ${formatNumber(grossAreaDisplay)} ${areaLabel}.`,
    `Openings deducted: ${formatNumber(openingDisplay)} ${areaLabel}. Net wall area: ${formatNumber(netAreaDisplay)} ${areaLabel}.`,
    `Brick coverage for ${brick.label}: ${formatNumber(brick.bricksPerSqFt, 3)} bricks per sq ft (3/8" joints).`,
    `Bricks before waste: ${formatNumber(netWallAreaSqFt)} sq ft × ${formatNumber(brick.bricksPerSqFt, 3)} = ${formatNumber(bricksWithoutWaste, 1)} bricks.`,
    `Waste allowance ${waste}% → ${formatNumber(bricksWithWaste, 0)} bricks (rounded up).`,
    `Brick cost: ${formatNumber(bricksWithWaste, 0)} × ${formatMoney(pricePerBrick, 3)} per brick = ${formatMoney(brickCost)}.`,
  ];

  if (includesMortar) {
    steps.push(
      `Mortar bags (single wythe, 3/8" joints, 80-lb bags): ceil(${formatNumber(netWallAreaSqFt)} sq ft × ${formatNumber(MORTAR_BAGS_PER_SQ_FT, 4)} × ${formatNumber(1 + waste / 100, 3)}) = ${mortarBags} bags.`,
    );
    steps.push(
      `Mortar cost: ${mortarBags} bags × ${formatMoney(mortarBagPrice)} = ${formatMoney(mortarCost)}.`,
    );
  } else {
    steps.push("Mortar cost: not included (bag price left blank or zero).");
  }

  if (includesLabor) {
    steps.push(
      `Labor cost: ${formatNumber(netWallAreaSqFt)} sq ft × ${formatMoney(laborRate)}/sq ft = ${formatMoney(laborCost)}.`,
    );
  } else {
    steps.push("Labor cost: not included (rate left blank or zero).");
  }

  steps.push(
    `Total estimate: ${formatMoney(brickCost)} (bricks) + ${formatMoney(mortarCost)} (mortar) + ${formatMoney(laborCost)} (labor) = ${formatMoney(totalCost)}.`,
  );
  steps.push(
    `Cost per ${unit === "imperial" ? "sq ft" : "sq m"}: ${formatMoney(totalCost)} ÷ ${formatNumber(unit === "imperial" ? netWallAreaSqFt : netWallAreaSqFt / SQ_FT_PER_SQ_M)} = ${formatMoney(costPerAreaDisplay)}.`,
  );

  return {
    result: {
      grossWallAreaSqFt,
      openingAreaSqFt: openingSqFt,
      netWallAreaSqFt,
      bricksPerSqFt: brick.bricksPerSqFt,
      bricksWithoutWaste,
      bricksWithWaste,
      brickCost,
      mortarBags,
      mortarCost,
      laborCost,
      totalCost,
      costPerSqFt,
      includesMortar,
      includesLabor,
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

export default function BrickCostCalculatorClient({
  initialLength,
  initialHeight,
  initialOpeningArea,
  initialBrickType,
  initialBrickPrice,
  initialPriceUnit,
  initialWaste,
  initialMortarCost,
  initialLaborCost,
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [length, setLength] = useState(initialLength);
  const [height, setHeight] = useState(initialHeight);
  const [openingArea, setOpeningArea] = useState(initialOpeningArea);
  const [brickType, setBrickType] = useState<BrickType>(
    isBrickType(initialBrickType) ? initialBrickType : "modular",
  );
  const [brickPrice, setBrickPrice] = useState(initialBrickPrice || "0.60");
  const [priceUnit, setPriceUnit] = useState<PriceUnit>(
    isPriceUnit(initialPriceUnit) ? initialPriceUnit : "each",
  );
  const [waste, setWaste] = useState(initialWaste || "10");
  const [mortarCost, setMortarCost] = useState(
    initialMortarCost === "" ? "10" : initialMortarCost,
  );
  const [laborCost, setLaborCost] = useState(
    initialLaborCost === "" ? "5" : initialLaborCost,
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

  const initialCalculation = useMemo(() => {
    if (!initialLength || !initialHeight) return null;
    const attempt = calculate(
      initialLength,
      initialHeight,
      initialOpeningArea || "0",
      isBrickType(initialBrickType) ? initialBrickType : "modular",
      initialBrickPrice || "0.60",
      isPriceUnit(initialPriceUnit) ? initialPriceUnit : "each",
      initialWaste || "10",
      initialMortarCost === "" ? "10" : initialMortarCost,
      initialLaborCost === "" ? "5" : initialLaborCost,
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialLength,
    initialHeight,
    initialOpeningArea,
    initialBrickType,
    initialBrickPrice,
    initialPriceUnit,
    initialWaste,
    initialMortarCost,
    initialLaborCost,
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
    if (openingArea.trim()) url.searchParams.set("oa", openingArea.trim());
    url.searchParams.set("bt", brickType);
    url.searchParams.set("bp", brickPrice.trim() || "0");
    url.searchParams.set("bpu", priceUnit);
    url.searchParams.set("waste", waste.trim() || "0");
    url.searchParams.set("mc", mortarCost.trim());
    url.searchParams.set("lc", laborCost.trim());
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
      openingArea,
      brickType,
      brickPrice,
      priceUnit,
      waste,
      mortarCost,
      laborCost,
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
    setOpeningArea("");
    setBrickType("modular");
    setBrickPrice("0.60");
    setPriceUnit("each");
    setWaste("10");
    setMortarCost("10");
    setLaborCost("5");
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
    const factor = unit === "imperial" ? 0.3048 : 1 / 0.3048;
    setLength((current) => convertValue(current, factor));
    setHeight((current) => convertValue(current, factor));
    setOpeningArea((current) => convertValue(current, factor * factor));
    setUnit(nextUnit);
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
  }

  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
      {/* ── INPUTS ───────────────────────────────────────────── */}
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
            Brick Cost Inputs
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
          {/* Unit system */}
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

          {/* Length */}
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
              onChange={(event) => {
                setLength(event.target.value);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder={unit === "imperial" ? "e.g. 20" : "e.g. 6"}
              className={inputClass}
            />
          </div>

          {/* Height */}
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
              onChange={(event) => {
                setHeight(event.target.value);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder={unit === "imperial" ? "e.g. 8" : "e.g. 2.4"}
              className={inputClass}
            />
          </div>

          {/* Openings */}
          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            aria-expanded={showAdvanced}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <span>Advanced Options (Openings, Brick Type, Pricing &amp; Waste)</span>
            <span className="text-slate-500">{showAdvanced ? "Hide" : "Show"}</span>
          </button>

          {showAdvanced && (
            <div className="space-y-4">
          <div>
            <label
              htmlFor={`${id}-opening-area`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Total door and window area ({areaUnit})
            </label>
            <input
              id={`${id}-opening-area`}
              name="openingArea"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={openingArea}
              onChange={(event) => {
                setOpeningArea(event.target.value);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder={unit === "imperial" ? "e.g. 24" : "e.g. 2.2"}
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Optional. Deducting openings reduces the net wall area and the
              brick quantity.
            </p>
          </div>

          {/* Brick type */}
          <div>
            <label
              htmlFor={`${id}-brick-type`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Brick type (size)
            </label>
            <select
              id={`${id}-brick-type`}
              value={brickType}
              onChange={(event) => {
                setBrickType(event.target.value as BrickType);
                setResult(null);
                setHasCalculated(false);
              }}
              className={inputClass}
            >
              {Object.entries(BRICK_TYPES).map(([key, b]) => (
                <option key={key} value={key}>
                  {b.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Coverage assumes standard 3/8-inch joints.{" "}
              {BRICK_TYPES[brickType].note}.
            </p>
          </div>

          {/* Brick price + unit */}
          <div>
            <label
              htmlFor={`${id}-brick-price`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Brick price ($)
            </label>
            <div className="flex gap-2">
              <input
                id={`${id}-brick-price`}
                name="brickPrice"
                type="number"
                min="0"
                max={MAX_PRICE}
                step="any"
                inputMode="decimal"
                value={brickPrice}
                onChange={(event) => {
                  setBrickPrice(event.target.value);
                  setResult(null);
                  setHasCalculated(false);
                }}
                placeholder="e.g. 0.60"
                className={inputClass}
              />
              <select
                aria-label="Brick price unit"
                value={priceUnit}
                onChange={(event) => {
                  setPriceUnit(event.target.value as PriceUnit);
                  setResult(null);
                  setHasCalculated(false);
                }}
                className="w-40 rounded-lg border border-slate-300 bg-white px-2 py-2.5 text-sm text-slate-900 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100"
              >
                <option value="each">per brick</option>
                <option value="per1000">per 1,000</option>
              </select>
            </div>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              US retail is commonly $0.35–$0.90 per brick, or $350–$900 per
              1,000. Use your local quote.
            </p>
          </div>

          {/* Waste */}
          <div>
            <label
              htmlFor={`${id}-waste`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Waste allowance (%)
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
              onChange={(event) => {
                setWaste(event.target.value);
                setResult(null);
                setHasCalculated(false);
              }}
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500">
              5%–10% is common for breakage and cutting. Higher for intricate
              bond patterns.
            </p>
          </div>

          {/* Mortar cost per bag */}
          <div>
            <label
              htmlFor={`${id}-mortar-cost`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Mortar cost per 80-lb bag ($)
            </label>
            <input
              id={`${id}-mortar-cost`}
              name="mortarCost"
              type="number"
              min="0"
              max={MAX_COST}
              step="any"
              inputMode="decimal"
              value={mortarCost}
              onChange={(event) => {
                setMortarCost(event.target.value);
                setResult(null);
                setHasCalculated(false);
              }}
              placeholder="e.g. 10"
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Leave blank or enter 0 to exclude mortar. Bag count ≈ 3 per 100
              sq ft for single-wythe brick with 3/8-inch joints.
            </p>
          </div>

          {/* Labor cost per sq ft */}
          <div>
            <label
              htmlFor={`${id}-labor-cost`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Labor cost per {areaUnit} ($)
            </label>
            <input
              id={`${id}-labor-cost`}
              name="laborCost"
              type="number"
              min="0"
              max={MAX_COST}
              step="any"
              inputMode="decimal"
              value={laborCost}
              onChange={(event) => {
                setLaborCost(event.target.value);
                setResult(null);
                setHasCalculated(false);
              }}
              placeholder="e.g. 5"
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Typical brick masonry labor is $5–$15 per sq ft installed,
              depending on region and detail. Leave blank or 0 to exclude.
            </p>
          </div>

            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <DollarSign aria-hidden="true" className="h-5 w-5" />
            Calculate Brick Cost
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

      {/* ── RESULTS ──────────────────────────────────────────── */}
      <section
        aria-labelledby={`${id}-results`}
        className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 shadow-sm sm:p-6 lg:col-span-7"
      >
        <div className="mb-4 flex items-center gap-2 border-b border-slate-200 pb-3">
          <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-red-700" />
          <h2 id={`${id}-results`} className="text-lg font-bold text-slate-900">
            Brick Cost Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              {/* Primary cards */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Total estimated cost
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {formatMoney(displayedResult.totalCost)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Bricks + mortar + labor
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Bricks needed (w/ waste)
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(displayedResult.bricksWithWaste, 0)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {BRICK_TYPES[brickType].label.split(" — ")[0]} ·{" "}
                    {formatNumber(displayedResult.bricksPerSqFt, 2)}/sq ft
                  </p>
                </div>
              </div>

              {/* Secondary cards */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-red-100 bg-red-50/50 p-3 text-center">
                  <p className="text-[11px] font-bold uppercase text-slate-600">
                    Brick cost
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-red-900">
                    {formatMoney(displayedResult.brickCost)}
                  </p>
                </div>
                <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-3 text-center">
                  <p className="text-[11px] font-bold uppercase text-slate-600">
                    Mortar cost
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-amber-900">
                    {displayedResult.includesMortar
                      ? formatMoney(displayedResult.mortarCost)
                      : "—"}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-500">
                    {displayedResult.includesMortar
                      ? `${displayedResult.mortarBags} bags`
                      : "excluded"}
                  </p>
                </div>
                <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3 text-center">
                  <p className="text-[11px] font-bold uppercase text-slate-600">
                    Labor cost
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-blue-900">
                    {displayedResult.includesLabor
                      ? formatMoney(displayedResult.laborCost)
                      : "—"}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-500">
                    {displayedResult.includesLabor ? "included" : "excluded"}
                  </p>
                </div>
              </div>

              {/* Details */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-900">
                  Project details
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Gross wall area</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(
                        unit === "imperial"
                          ? displayedResult.grossWallAreaSqFt
                          : displayedResult.grossWallAreaSqFt / SQ_FT_PER_SQ_M,
                      )}{" "}
                      {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Openings deducted</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(
                        unit === "imperial"
                          ? displayedResult.openingAreaSqFt
                          : displayedResult.openingAreaSqFt / SQ_FT_PER_SQ_M,
                      )}{" "}
                      {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Net wall area</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(
                        unit === "imperial"
                          ? displayedResult.netWallAreaSqFt
                          : displayedResult.netWallAreaSqFt / SQ_FT_PER_SQ_M,
                      )}{" "}
                      {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Bricks per sq ft</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.bricksPerSqFt, 3)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Bricks before waste</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.bricksWithoutWaste, 1)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Bricks after waste</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.bricksWithWaste, 0)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">Cost per {areaUnit}</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatMoney(
                        unit === "imperial"
                          ? displayedResult.costPerSqFt
                          : displayedResult.costPerSqFt * SQ_FT_PER_SQ_M,
                      )}
                    </dd>
                  </div>
                </dl>
              </div>
              {/* Calculation steps */}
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

              {/* Disclaimer */}
              <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
                Estimate only, in USD. Brick prices, mortar bag prices, and
                labor rates vary by region, supplier, and project complexity.
                Excludes tax, delivery, scaffolding, permits, and site
                preparation. Mortar is estimated as ≈3 bags of 80-lb
                pre-blended mix per 100 sq ft for single-wythe brick with
                3/8-inch joints. Confirm all quantities and prices with your
                supplier and contractor before ordering.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <DollarSign
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your brick cost estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter wall dimensions, choose a brick type, set the brick price
                and waste, and calculate your estimate.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}