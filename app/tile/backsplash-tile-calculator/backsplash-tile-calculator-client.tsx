// app/tile/backsplash-tile-calculator/backsplash-tile-calculator-client.tsx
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

type TileSizeKey =
  | "3x6"
  | "4x4"
  | "3x12"
  | "2x8"
  | "2x2"
  | "12x12"
  | "custom";

type Props = {
  initialLength: string;
  initialHeight: string;
  initialDeductArea: string;
  initialTileSize: string;
  initialCustomWidth: string;
  initialCustomLength: string;
  initialWaste: string;
  initialBoxCoverage: string;
  initialUnit: string;
};

type Result = {
  grossArea: number;
  netArea: number;
  tileArea: number;
  baseTiles: number;
  tilesWithWaste: number;
  boxesNeeded: number;
  areaUnit: string;
  tileAreaUnit: string;
  steps: string[];
};

const TILE_SIZES: Record<
  TileSizeKey,
  { label: string; width: number; length: number; unit: UnitSystem }
> = {
  "3x6": { label: '3" × 6" (Subway)', width: 3, length: 6, unit: "imperial" },
  "4x4": { label: '4" × 4"', width: 4, length: 4, unit: "imperial" },
  "3x12": {
    label: '3" × 12" (Long Subway)',
    width: 3,
    length: 12,
    unit: "imperial",
  },
  "2x8": {
    label: '2" × 8" (Thin Subway)',
    width: 2,
    length: 8,
    unit: "imperial",
  },
  "2x2": { label: '2" × 2" (Mosaic)', width: 2, length: 2, unit: "imperial" },
  "12x12": { label: '12" × 12"', width: 12, length: 12, unit: "imperial" },
  custom: { label: "Custom Size", width: 0, length: 0, unit: "imperial" },
};

const SQ_FT_PER_SQ_M = 10.7639104167;
const SQ_IN_PER_SQ_FT = 144;
const MAX_DIMENSION = 100000;

function isTileSize(value: string): value is TileSizeKey {
  return Object.prototype.hasOwnProperty.call(TILE_SIZES, value);
}

function parsePositive(value: string): number | null {
  if (!value.trim()) return null;
  const number = Number(value);
  return Number.isFinite(number) && number > 0 && number <= MAX_DIMENSION
    ? number
    : null;
}

function parseNonNegative(value: string): number | null {
  if (!value.trim()) return 0;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 && number <= MAX_DIMENSION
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

function calculate(
  lengthRaw: string,
  heightRaw: string,
  deductAreaRaw: string,
  tileSizeKey: TileSizeKey,
  customWidthRaw: string,
  customLengthRaw: string,
  wasteRaw: string,
  boxCoverageRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const length = parsePositive(lengthRaw);
  const height = parsePositive(heightRaw);
  const deductArea = parseNonNegative(deductAreaRaw);
  const waste = parseWaste(wasteRaw);
  const boxCoverage = parseNonNegative(boxCoverageRaw);

  if (length === null || height === null) {
    return { error: "Enter a length and height greater than zero." };
  }
  if (deductArea === null) {
    return { error: "Enter a valid deducted opening area of zero or greater." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }
  if (boxCoverage === null) {
    return { error: "Box coverage cannot be negative." };
  }

  const grossArea = length * height;
  if (deductArea >= grossArea) {
    return { error: "Deducted area must be smaller than the total area." };
  }

  const netArea = grossArea - deductArea;
  const isMetric = unit === "metric";

  let tileWidth = 0;
  let tileLength = 0;

  if (tileSizeKey === "custom") {
    const cw = parsePositive(customWidthRaw);
    const cl = parsePositive(customLengthRaw);
    if (cw === null || cl === null) {
      return { error: "Enter valid custom tile dimensions greater than zero." };
    }
    tileWidth = cw;
    tileLength = cl;
  } else {
    const preset = TILE_SIZES[tileSizeKey];
    tileWidth = preset.width;
    tileLength = preset.length;
  }

  const tileArea = isMetric
    ? (tileWidth * tileLength) / 10000
    : (tileWidth * tileLength) / SQ_IN_PER_SQ_FT;

  if (tileArea <= 0) {
    return { error: "Tile area must be greater than zero." };
  }

  const baseTiles = netArea / tileArea;
  const tilesWithWaste = Math.ceil(baseTiles * (1 + waste / 100));

  let boxesNeeded = 0;
  if (boxCoverage > 0) {
    boxesNeeded = Math.ceil((netArea * (1 + waste / 100)) / boxCoverage);
  }

  const areaUnit = isMetric ? "sq m" : "sq ft";
  const tileAreaUnit = isMetric ? "sq m" : "sq ft";
  const lengthUnit = isMetric ? "m" : "ft";
  const tileDimUnit = isMetric ? "cm" : "in";

  const steps: string[] = [
    `Gross wall area: ${formatNumber(length)} ${lengthUnit} × ${formatNumber(height)} ${lengthUnit} = ${formatNumber(grossArea)} ${areaUnit}.`,
    `Deducted area: ${formatNumber(deductArea)} ${areaUnit}. Net wall area: ${formatNumber(netArea)} ${areaUnit}.`,
    `Tile size: ${formatNumber(tileWidth)} ${tileDimUnit} × ${formatNumber(tileLength)} ${tileDimUnit}. Tile area: ${formatNumber(tileArea, 3)} ${tileAreaUnit}.`,
    `Base tiles: ${formatNumber(netArea)} ${areaUnit} ÷ ${formatNumber(tileArea, 3)} ${tileAreaUnit} = ${formatNumber(baseTiles, 1)} tiles.`,
    `Waste allowance ${waste}% → ${formatNumber(tilesWithWaste, 0)} tiles (rounded up).`,
  ];

  if (boxCoverage > 0) {
    steps.push(
      `Boxes needed: ceil(${formatNumber(netArea)} ${areaUnit} × ${formatNumber(1 + waste / 100, 3)} ÷ ${formatNumber(boxCoverage)} ${areaUnit}/box) = ${boxesNeeded} boxes.`,
    );
  }

  return {
    result: {
      grossArea,
      netArea,
      tileArea,
      baseTiles,
      tilesWithWaste,
      boxesNeeded,
      areaUnit,
      tileAreaUnit,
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

export default function BacksplashTileCalculatorClient({
  initialLength,
  initialHeight,
  initialDeductArea,
  initialTileSize,
  initialCustomWidth,
  initialCustomLength,
  initialWaste,
  initialBoxCoverage,
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [length, setLength] = useState(initialLength);
  const [height, setHeight] = useState(initialHeight);
  const [deductArea, setDeductArea] = useState(initialDeductArea);

  const [tileSize, setTileSize] = useState<TileSizeKey>(
    isTileSize(initialTileSize) ? initialTileSize : "3x6",
  );
  const [customWidth, setCustomWidth] = useState(initialCustomWidth || "3");
  const [customLength, setCustomLength] = useState(initialCustomLength || "6");
  const [waste, setWaste] = useState(initialWaste || "10");
  const [boxCoverage, setBoxCoverage] = useState(initialBoxCoverage || "10");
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
      initialDeductArea || "0",
      isTileSize(initialTileSize) ? initialTileSize : "3x6",
      initialCustomWidth || "3",
      initialCustomLength || "6",
      initialWaste || "10",
      initialBoxCoverage || "10",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialLength,
    initialHeight,
    initialDeductArea,
    initialTileSize,
    initialCustomWidth,
    initialCustomLength,
    initialWaste,
    initialBoxCoverage,
    initialUnit,
  ]);

  const [hasCalculated, setHasCalculated] = useState(
    Boolean(initialLength && initialHeight && initialCalculation),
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
    if (height.trim()) url.searchParams.set("h", height.trim());
    if (deductArea.trim()) url.searchParams.set("da", deductArea.trim());
    url.searchParams.set("size", tileSize);
    if (tileSize === "custom") {
      if (customWidth.trim()) url.searchParams.set("cw", customWidth.trim());
      if (customLength.trim()) url.searchParams.set("cl", customLength.trim());
    }
    url.searchParams.set("waste", waste.trim() || "0");
    url.searchParams.set("box", boxCoverage.trim() || "0");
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
      deductArea,
      tileSize,
      customWidth,
      customLength,
      waste,
      boxCoverage,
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
    setDeductArea("");
    setTileSize("3x6");
    setCustomWidth("3");
    setCustomLength("6");
    setWaste("10");
    setBoxCoverage("10");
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
    const areaFactor =
      unit === "imperial" ? 1 / SQ_FT_PER_SQ_M : SQ_FT_PER_SQ_M;
    const tileDimFactor = unit === "imperial" ? 2.54 : 1 / 2.54;

    setLength((c) => convertValue(c, lengthFactor));
    setHeight((c) => convertValue(c, lengthFactor));
    setDeductArea((c) => convertValue(c, areaFactor));
    setBoxCoverage((c) => convertValue(c, areaFactor));
    if (tileSize === "custom") {
      setCustomWidth((c) => convertValue(c, tileDimFactor));
      setCustomLength((c) => convertValue(c, tileDimFactor));
    }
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
            Backsplash Inputs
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
              Backsplash Length ({dimensionUnit})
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
              placeholder={unit === "imperial" ? "e.g. 10" : "e.g. 3"}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor={`${id}-height`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Backsplash Height ({dimensionUnit})
            </label>
            <input
              id={`${id}-height`}
              type="number"
              min="0"
              step="any"
              required
              value={height}
              onChange={(e) => {
                setHeight(e.target.value);
                clearComputedState();
              }}
              placeholder={
                unit === "imperial" ? "e.g. 1.5 (for 18 in)" : "e.g. 0.45 (for 45 cm)"
              }
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500">
              Standard height is 18 to 24 inches (1.5 to 2 ft).
            </p>
          </div>

          <div>
            <label
              htmlFor={`${id}-deduct`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Deduct Area (Hood/Window) ({areaUnit})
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
              placeholder="e.g. 3"
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500">
              Optional. Deduct large range hoods or windows.
            </p>
          </div>

          <div>
            <label
              htmlFor={`${id}-tile-size`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Tile Size
            </label>
            <select
              id={`${id}-tile-size`}
              value={tileSize}
              onChange={(event) => {
                setTileSize(event.target.value as TileSizeKey);
                clearComputedState();
              }}
              className={inputClass}
            >
              {Object.entries(TILE_SIZES).map(([key, size]) => (
                <option key={key} value={key}>
                  {size.label}
                </option>
              ))}
            </select>
          </div>

          {tileSize === "custom" && (
            <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div>
                <label
                  htmlFor={`${id}-custom-width`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Tile Width ({unit === "imperial" ? "in" : "cm"})
                </label>
                <input
                  id={`${id}-custom-width`}
                  type="number"
                  min="0"
                  step="any"
                  required
                  value={customWidth}
                  onChange={(e) => {
                    setCustomWidth(e.target.value);
                    clearComputedState();
                  }}
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor={`${id}-custom-length`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Tile Length ({unit === "imperial" ? "in" : "cm"})
                </label>
                <input
                  id={`${id}-custom-length`}
                  type="number"
                  min="0"
                  step="any"
                  required
                  value={customLength}
                  onChange={(e) => {
                    setCustomLength(e.target.value);
                    clearComputedState();
                  }}
                  className={inputClass}
                />
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            aria-expanded={showAdvanced}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <span>Advanced Options (Waste &amp; Box Coverage)</span>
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
              onChange={(event) => {
                setWaste(event.target.value);
                clearComputedState();
              }}
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500">
              10% is standard. Use 15% for diagonal layouts or many outlets.
            </p>
          </div>

          <div>
            <label
              htmlFor={`${id}-box`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Box Coverage ({areaUnit})
            </label>
            <input
              id={`${id}-box`}
              type="number"
              min="0"
              step="any"
              value={boxCoverage}
              onChange={(event) => {
                setBoxCoverage(event.target.value);
                clearComputedState();
              }}
              placeholder="e.g. 10"
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500">
              Optional. Check the box label. Leave as 0 if unknown.
            </p>
          </div>

            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <Grid3X3 aria-hidden="true" className="h-5 w-5" />
            Calculate Backsplash Tiles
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
            Backsplash Tile Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Tiles Needed (with waste)
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {formatNumber(displayedResult.tilesWithWaste, 0)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">Individual tiles</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Net Area
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(displayedResult.netArea, 2)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {displayedResult.areaUnit}
                  </p>
                </div>
              </div>

              {displayedResult.boxesNeeded > 0 && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-emerald-800">
                    Boxes to Order
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-emerald-950">
                    {displayedResult.boxesNeeded}
                  </p>
                  <p className="mt-1 text-xs text-emerald-700">
                    Based on {boxCoverage} {areaUnit} per box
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
                    <dt className="text-slate-600">Tile Size</dt>
                    <dd className="font-semibold text-slate-900">
                      {tileSize === "custom"
                        ? `${customWidth} × ${customLength} ${unit === "imperial" ? "in" : "cm"}`
                        : TILE_SIZES[tileSize].label}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Tile Area</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.tileArea, 3)}{" "}
                      {displayedResult.tileAreaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">Base Tiles (no waste)</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.baseTiles, 1)}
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
                Estimate only. Backsplash tile quantities are rounded up. Box
                coverage varies by manufacturer; always check the actual square
                footage on the box label. Account for cuts around outlets,
                windows, and future repairs by keeping a few spare tiles.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Grid3X3
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your backsplash tile estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter your backsplash dimensions, deduct openings, and
                calculate.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}