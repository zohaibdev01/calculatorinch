// app/tile/tile-calculator/tile-calculator-client.tsx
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
  | "12x12"
  | "24x24"
  | "12x24"
  | "6x6"
  | "18x18"
  | "3x6"
  | "30x30"
  | "60x60"
  | "custom";

type Props = {
  initialLength: string;
  initialWidth: string;
  initialTileSize: string;
  initialCustomWidth: string;
  initialCustomLength: string;
  initialWaste: string;
  initialBoxCoverage: string;
  initialUnit: string;
};

type Result = {
  totalArea: number;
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
  "12x12": { label: '12" × 12"', width: 12, length: 12, unit: "imperial" },
  "12x24": { label: '12" × 24"', width: 12, length: 24, unit: "imperial" },
  "24x24": { label: '24" × 24"', width: 24, length: 24, unit: "imperial" },
  "6x6": { label: '6" × 6"', width: 6, length: 6, unit: "imperial" },
  "18x18": { label: '18" × 18"', width: 18, length: 18, unit: "imperial" },
  "3x6": { label: '3" × 6" (Subway)', width: 3, length: 6, unit: "imperial" },
  "30x30": { label: "30 cm × 30 cm", width: 30, length: 30, unit: "metric" },
  "60x60": { label: "60 cm × 60 cm", width: 60, length: 60, unit: "metric" },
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

function parseWaste(value: string): number | null {
  if (!value.trim()) return 0;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 && number <= 100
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

function formatNumber(value: number, decimals = 2) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
  }).format(value);
}

function calculate(
  lengthRaw: string,
  widthRaw: string,
  tileSizeKey: TileSizeKey,
  customWidthRaw: string,
  customLengthRaw: string,
  wasteRaw: string,
  boxCoverageRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const length = parsePositive(lengthRaw);
  const width = parsePositive(widthRaw);
  const waste = parseWaste(wasteRaw);
  const boxCoverage = parseNonNegative(boxCoverageRaw);

  if (length === null || width === null) {
    return { error: "Enter a length and width greater than zero." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }
  if (boxCoverage === null) {
    return { error: "Box coverage cannot be negative." };
  }

  const totalArea = length * width;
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

  const baseTiles = totalArea / tileArea;
  const tilesWithWaste = Math.ceil(baseTiles * (1 + waste / 100));

  let boxesNeeded = 0;
  if (boxCoverage > 0) {
    boxesNeeded = Math.ceil((totalArea * (1 + waste / 100)) / boxCoverage);
  }

  const areaUnit = isMetric ? "sq m" : "sq ft";
  const tileAreaUnit = isMetric ? "sq m" : "sq ft";
  const lengthUnit = isMetric ? "m" : "ft";
  const tileDimUnit = isMetric ? "cm" : "in";

  const steps: string[] = [
    `Total area: ${formatNumber(length)} ${lengthUnit} × ${formatNumber(width)} ${lengthUnit} = ${formatNumber(totalArea)} ${areaUnit}.`,
    `Tile size: ${formatNumber(tileWidth)} ${tileDimUnit} × ${formatNumber(tileLength)} ${tileDimUnit}.`,
    `Tile area: ${formatNumber(tileArea, 3)} ${tileAreaUnit}.`,
    `Base tiles: ${formatNumber(totalArea)} ${areaUnit} ÷ ${formatNumber(tileArea, 3)} ${tileAreaUnit} = ${formatNumber(baseTiles, 1)} tiles.`,
    `Waste allowance ${waste}% → ${formatNumber(tilesWithWaste, 0)} tiles (rounded up).`,
  ];

  if (boxCoverage > 0) {
    steps.push(
      `Boxes needed: ceil(${formatNumber(totalArea)} ${areaUnit} × ${formatNumber(1 + waste / 100, 3)} ÷ ${formatNumber(boxCoverage)} ${areaUnit}/box) = ${boxesNeeded} boxes.`,
    );
  }

  return {
    result: {
      totalArea,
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

export default function TileCalculatorClient({
  initialLength,
  initialWidth,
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
  const [width, setWidth] = useState(initialWidth);
  const [tileSize, setTileSize] = useState<TileSizeKey>(
    isTileSize(initialTileSize) ? initialTileSize : "12x12",
  );
  const [customWidth, setCustomWidth] = useState(initialCustomWidth || "12");
  const [customLength, setCustomLength] = useState(initialCustomLength || "12");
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
    if (!initialLength || !initialWidth) return null;
    const attempt = calculate(
      initialLength,
      initialWidth,
      isTileSize(initialTileSize) ? initialTileSize : "12x12",
      initialCustomWidth || "12",
      initialCustomLength || "12",
      initialWaste || "10",
      initialBoxCoverage || "10",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialLength,
    initialWidth,
    initialTileSize,
    initialCustomWidth,
    initialCustomLength,
    initialWaste,
    initialBoxCoverage,
    initialUnit,
  ]);

  const [hasCalculated, setHasCalculated] = useState(
    Boolean(initialLength && initialWidth && initialCalculation),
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
      width,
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
    setWidth("");
    setTileSize("12x12");
    setCustomWidth("12");
    setCustomLength("12");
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

    setLength((current) => convertValue(current, lengthFactor));
    setWidth((current) => convertValue(current, lengthFactor));
    setBoxCoverage((current) => convertValue(current, areaFactor));
    if (tileSize === "custom") {
      setCustomWidth((current) => convertValue(current, tileDimFactor));
      setCustomLength((current) => convertValue(current, tileDimFactor));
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
            Tile Calculator Inputs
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
                clearComputedState();
              }}
              placeholder={unit === "imperial" ? "e.g. 10" : "e.g. 3"}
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
              name="width"
              type="number"
              min="0"
              max={MAX_DIMENSION}
              step="any"
              inputMode="decimal"
              required
              value={width}
              onChange={(event) => {
                setWidth(event.target.value);
                clearComputedState();
              }}
              placeholder={unit === "imperial" ? "e.g. 12" : "e.g. 4"}
              className={inputClass}
            />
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
              name="waste"
              type="number"
              min="0"
              max="100"
              step="any"
              inputMode="decimal"
              value={waste}
              onChange={(event) => {
                setWaste(event.target.value);
                clearComputedState();
              }}
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500">
              10% is standard. Use 15% for diagonal or herringbone patterns.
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
              name="box"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={boxCoverage}
              onChange={(event) => {
                setBoxCoverage(event.target.value);
                clearComputedState();
              }}
              placeholder="e.g. 10"
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500">
              Optional. Check the box label (e.g., 10 sq ft). Leave as 0 if
              unknown.
            </p>
          </div>

            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <Grid3X3 aria-hidden="true" className="h-5 w-5" />
            Calculate Tiles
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
            Tile Calculation Results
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
                  <p className="mt-1 text-xs text-slate-600">
                    Individual tiles to purchase
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Total Area
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(displayedResult.totalArea, 2)}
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
                    <dt className="text-slate-600">Room Area</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.totalArea)}{" "}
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
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Base Tiles (no waste)</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.baseTiles, 1)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">Waste Included</dt>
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
                Estimate only. Tile quantities are rounded up. Box coverage
                varies by manufacturer; always check the actual square footage on
                the box label. Account for cuts, corners, and future repairs by
                keeping a few spare tiles.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Grid3X3
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your tile estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter your room dimensions, select a tile size, and calculate
                how many tiles or boxes you need.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}