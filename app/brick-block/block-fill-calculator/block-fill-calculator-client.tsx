// app/brick-block/block-fill-calculator/block-fill-calculator-client.tsx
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

type BlockWidth = "4" | "6" | "8" | "10" | "12";

type Props = {
  initialLength: string;
  initialHeight: string;
  initialOpeningArea: string;
  initialBlockWidth: string;
  initialFill: string;
  initialWaste: string;
  initialUnit: string;
};

type Result = {
  grossWallArea: number;
  openingArea: number;
  netWallArea: number;
  blocks: number;
  coreVolumePerBlock: number;
  fillVolumePerBlock: number;
  totalGroutVolume: number;
  groutVolumeCuYd: number;
  groutVolumeCuM: number;
  bags: number;
  bagYield: number;
  steps: string[];
};

const BLOCK_WIDTHS: Record<
  BlockWidth,
  { label: string; coreCuFt: number; note: string }
> = {
  "4": { label: '4" CMU', coreCuFt: 0.12, note: "Thin partition block" },
  "6": { label: '6" CMU', coreCuFt: 0.2, note: "Light-duty partition" },
  "8": {
    label: '8" CMU (standard)',
    coreCuFt: 0.26,
    note: "Most common structural block",
  },
  "10": { label: '10" CMU', coreCuFt: 0.32, note: "Thicker structural wall" },
  "12": { label: '12" CMU', coreCuFt: 0.39, note: "Heavy structural wall" },
};

const BLOCKS_PER_SQ_FT = 1.125; // standard 8×16 in face with 3/8 in joints
const SQ_FT_PER_SQ_M = 10.7639;
const CU_FT_PER_CU_M = 35.3147;
const CU_FT_PER_CU_YD = 27;
const BAG_YIELD_CU_FT = 0.65; // 80 lb core-fill grout
const BAG_YIELD_CU_M = 0.0127; // 25 kg core-fill grout
const MAX_DIMENSION = 100000;

function isBlockWidth(value: string): value is BlockWidth {
  return Object.prototype.hasOwnProperty.call(BLOCK_WIDTHS, value);
}

function parsePositive(value: string): number | null {
  if (!value.trim()) return null;
  const number = Number(value);
  return Number.isFinite(number) && number > 0 && number <= MAX_DIMENSION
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

function formatNumber(value: number, decimals = 2) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
  }).format(value);
}

function calculate(
  lengthRaw: string,
  heightRaw: string,
  openingAreaRaw: string,
  blockWidth: BlockWidth,
  fillRaw: string,
  wasteRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const length = parsePositive(lengthRaw);
  const height = parsePositive(heightRaw);
  const openingInput =
    openingAreaRaw.trim() === "" ? 0 : Number(openingAreaRaw);
  const fill = parsePercent(fillRaw);
  const waste = parsePercent(wasteRaw);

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
  if (fill === null) {
    return { error: "Enter a fill percentage from 0% to 100%." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }

  const grossWallArea = length * height;
  if (!Number.isFinite(grossWallArea) || grossWallArea <= 0) {
    return {
      error:
        "These dimensions are too large to calculate. Check your measurements.",
    };
  }
  if (openingInput >= grossWallArea) {
    return {
      error: "Total opening area must be smaller than the gross wall area.",
    };
  }

  const openingArea = openingInput;
  const netWallArea = grossWallArea - openingArea;

  const blocksPerArea =
    unit === "imperial" ? BLOCKS_PER_SQ_FT : BLOCKS_PER_SQ_FT * SQ_FT_PER_SQ_M;
  const blocks = Math.ceil(netWallArea * blocksPerArea);

  const width = BLOCK_WIDTHS[blockWidth];
  const coreVolumePerBlock =
    unit === "imperial" ? width.coreCuFt : width.coreCuFt * 0.0283168;

  const fillVolumePerBlock = coreVolumePerBlock * (fill / 100);
  const totalGroutVolume = blocks * fillVolumePerBlock * (1 + waste / 100);

  const bagYield = unit === "imperial" ? BAG_YIELD_CU_FT : BAG_YIELD_CU_M;
  const bags = Math.ceil(totalGroutVolume / bagYield);

  const groutVolumeCuYd =
    unit === "imperial"
      ? totalGroutVolume / CU_FT_PER_CU_YD
      : totalGroutVolume / 0.764555;
  const groutVolumeCuM =
    unit === "imperial" ? totalGroutVolume / CU_FT_PER_CU_M : totalGroutVolume;

  const areaLabel = unit === "imperial" ? "sq ft" : "sq m";
  const dimLabel = unit === "imperial" ? "ft" : "m";
  const volumeLabel = unit === "imperial" ? "cu ft" : "cu m";
  const coreVolLabel = unit === "imperial" ? "cu ft" : "m³";
  const bagLabel = unit === "imperial" ? "80 lb bag" : "25 kg bag";

  const steps: string[] = [
    `Gross wall area: ${formatNumber(length)} ${dimLabel} × ${formatNumber(height)} ${dimLabel} = ${formatNumber(grossWallArea)} ${areaLabel}.`,
    `Openings deducted: ${formatNumber(openingArea)} ${areaLabel}. Net wall area: ${formatNumber(netWallArea)} ${areaLabel}.`,
    `Blocks (estimated): ceil(${formatNumber(netWallArea)} ${areaLabel} × ${formatNumber(blocksPerArea, 3)} blocks/${areaLabel}) = ${formatNumber(blocks, 0)} blocks.`,
    `Core volume per ${width.label}: ${formatNumber(coreVolumePerBlock, 4)} ${coreVolLabel} (both cores, nominal).`,
    `Fill percentage: ${fill}% → ${formatNumber(fillVolumePerBlock, 4)} ${coreVolLabel} per block.`,
    `Total grout volume: ${formatNumber(blocks, 0)} × ${formatNumber(fillVolumePerBlock, 4)} × ${formatNumber(1 + waste / 100, 3)} = ${formatNumber(totalGroutVolume, 3)} ${volumeLabel} (includes ${waste}% waste).`,
    unit === "imperial"
      ? `Grout volume in cubic yards: ${formatNumber(totalGroutVolume, 3)} cu ft ÷ 27 = ${formatNumber(groutVolumeCuYd, 3)} cu yd.`
      : `Grout volume in cubic metres: ${formatNumber(totalGroutVolume, 3)} m³.`,
    `Bags: ${formatNumber(totalGroutVolume, 3)} ${volumeLabel} ÷ ${formatNumber(bagYield, 4)} ${volumeLabel}/${bagLabel} = ${bags} bags (rounded up).`,
  ];

  return {
    result: {
      grossWallArea,
      openingArea,
      netWallArea,
      blocks,
      coreVolumePerBlock,
      fillVolumePerBlock,
      totalGroutVolume,
      groutVolumeCuYd,
      groutVolumeCuM,
      bags,
      bagYield,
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

export default function BlockFillCalculatorClient({
  initialLength,
  initialHeight,
  initialOpeningArea,
  initialBlockWidth,
  initialFill,
  initialWaste,
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [length, setLength] = useState(initialLength);
  const [height, setHeight] = useState(initialHeight);
  const [openingArea, setOpeningArea] = useState(initialOpeningArea);
  const [blockWidth, setBlockWidth] = useState<BlockWidth>(
    isBlockWidth(initialBlockWidth) ? initialBlockWidth : "8",
  );
  const [fill, setFill] = useState(initialFill || "100");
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
  const volumeLabel = unit === "imperial" ? "cu ft" : "m³";
  const bagLabel = unit === "imperial" ? "80 lb bag" : "25 kg bag";

  const initialCalculation = useMemo(() => {
    if (!initialLength || !initialHeight) return null;
    const attempt = calculate(
      initialLength,
      initialHeight,
      initialOpeningArea || "0",
      isBlockWidth(initialBlockWidth) ? initialBlockWidth : "8",
      initialFill || "100",
      initialWaste || "10",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialLength,
    initialHeight,
    initialOpeningArea,
    initialBlockWidth,
    initialFill,
    initialWaste,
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
    url.searchParams.set("bw", blockWidth);
    url.searchParams.set("fill", fill.trim() || "0");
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
      height,
      openingArea,
      blockWidth,
      fill,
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
    setHeight("");
    setOpeningArea("");
    setBlockWidth("8");
    setFill("100");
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
            Block Fill Inputs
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
            <span>Advanced Options (Openings, Fill % &amp; Waste)</span>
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
              number of blocks to fill.
            </p>
          </div>

          {/* Block width */}
          <div>
            <label
              htmlFor={`${id}-block-width`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Block width
            </label>
            <select
              id={`${id}-block-width`}
              value={blockWidth}
              onChange={(event) => {
                setBlockWidth(event.target.value as BlockWidth);
                setResult(null);
                setHasCalculated(false);
              }}
              className={inputClass}
            >
              {Object.entries(BLOCK_WIDTHS).map(([key, b]) => (
                <option key={key} value={key}>
                  {b.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Core volume is nominal, both cells. {BLOCK_WIDTHS[blockWidth].note}
              . Wider blocks hold more grout.
            </p>
          </div>

          {/* Fill percentage */}
          <div>
            <label
              htmlFor={`${id}-fill`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Fill percentage (%)
            </label>
            <input
              id={`${id}-fill`}
              name="fill"
              type="number"
              min="0"
              max="100"
              step="any"
              inputMode="decimal"
              value={fill}
              onChange={(event) => {
                setFill(event.target.value);
                setResult(null);
                setHasCalculated(false);
              }}
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Use 100% for full grout, 50% for alternate cores, or 25% for
              rebar cells at 32 in on center. Follow the engineered fill
              pattern.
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
              A 5%–10% allowance is common for spillage, pump loss, and grout
              that runs into joints.
            </p>
          </div>

            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <LayoutGrid aria-hidden="true" className="h-5 w-5" />
            Calculate Block Fill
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
            Block Fill Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              {/* Primary cards */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Total grout volume
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {formatNumber(displayedResult.totalGroutVolume, 3)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {volumeLabel} — includes waste
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    {bagLabel}s needed
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(displayedResult.bags, 0)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Based on {formatNumber(displayedResult.bagYield, 3)}{" "}
                    {volumeLabel} per bag
                  </p>
                </div>
              </div>

              {/* Secondary cards */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                  <p className="text-[11px] font-bold uppercase text-slate-600">
                    Blocks (estimated)
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-slate-900">
                    {formatNumber(displayedResult.blocks, 0)}
                  </p>
                </div>
                <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-3 text-center">
                  <p className="text-[11px] font-bold uppercase text-slate-600">
                    Core volume / block
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-amber-900">
                    {formatNumber(displayedResult.coreVolumePerBlock, 3)}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-500">
                    {volumeLabel}
                  </p>
                </div>
                <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3 text-center">
                  <p className="text-[11px] font-bold uppercase text-slate-600">
                    Grout (cu yd)
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-blue-900">
                    {formatNumber(displayedResult.groutVolumeCuYd, 3)}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-500">bulk order</p>
                </div>
              </div>

              {/* Details */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-900">
                  Fill details
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Gross wall area</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.grossWallArea)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Openings deducted</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.openingArea)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Net wall area</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.netWallArea)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Block width</dt>
                    <dd className="font-semibold text-slate-900">
                      {BLOCK_WIDTHS[blockWidth].label}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Fill volume per block</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.fillVolumePerBlock, 4)}{" "}
                      {volumeLabel}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">
                      Grout volume in cubic metres
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.groutVolumeCuM, 3)} m³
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
                Estimate only. Core volumes are nominal and vary by block
                manufacturer, weight class, and core geometry. Bag yield
                assumes ≈0.65 cu ft per 80-lb bag or 0.0127 m³ per 25-kg bag of
                pre-blended core-fill grout. Grout for bond beams, collar
                joints, and reinforced lintels is measured separately. Confirm
                the core volume, fill pattern, and grout specification with
                your block supplier and structural engineer before ordering.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <LayoutGrid
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your block fill estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter wall dimensions, choose a block width, set the fill
                percentage and waste, and calculate grout volume and bags.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}