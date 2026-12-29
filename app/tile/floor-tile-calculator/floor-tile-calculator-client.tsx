// app/tile/floor-tile-calculator/floor-tile-calculator-client.tsx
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
type AreaMode = "dimensions" | "direct";
type BoxMode = "area" | "tiles";

type TileSizeKey =
  | "12x12"
  | "12x24"
  | "18x18"
  | "24x24"
  | "6x24"
  | "8x8"
  | "36x36"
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
  grossArea: number;
  subtractedArea: number;
  totalArea: number;
  tileArea: number;
  effectiveTileArea: number;
  baseTiles: number;
  tilesWithWaste: number;
  boxesNeeded: number;
  materialsCost: number | null;
  materialCostPerSqUnit: number | null;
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
  "18x18": { label: '18" × 18"', width: 18, length: 18, unit: "imperial" },
  "24x24": { label: '24" × 24"', width: 24, length: 24, unit: "imperial" },
  "6x24": { label: '6" × 24" (Plank)', width: 6, length: 24, unit: "imperial" },
  "8x8": { label: '8" × 8"', width: 8, length: 8, unit: "imperial" },
  "36x36": { label: '36" × 36" (Large)', width: 36, length: 36, unit: "imperial" },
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

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function calculate(
  areaMode: AreaMode,
  lengthRaw: string,
  widthRaw: string,
  directAreaRaw: string,
  subtractAreaRaw: string,
  tileSizeKey: TileSizeKey,
  customWidthRaw: string,
  customLengthRaw: string,
  groutGapRaw: string,
  wasteRaw: string,
  boxMode: BoxMode,
  boxCoverageRaw: string,
  tilesPerBoxRaw: string,
  pricePerBoxRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const isMetric = unit === "metric";
  const areaUnit = isMetric ? "sq m" : "sq ft";
  const tileAreaUnit = isMetric ? "sq m" : "sq ft";
  const lengthUnit = isMetric ? "m" : "ft";
  const tileDimUnit = isMetric ? "cm" : "in";
  const gapUnit = isMetric ? "mm" : "in";

  let grossArea = 0;
  const steps: string[] = [];

  if (areaMode === "dimensions") {
    const length = parsePositive(lengthRaw);
    const width = parsePositive(widthRaw);
    if (length === null || width === null) {
      return { error: "Enter a length and width greater than zero." };
    }
    grossArea = length * width;
    steps.push(
      `Gross floor area: ${formatNumber(length)} ${lengthUnit} × ${formatNumber(width)} ${lengthUnit} = ${formatNumber(grossArea)} ${areaUnit}.`,
    );
  } else {
    const directArea = parsePositive(directAreaRaw);
    if (directArea === null) {
      return { error: `Enter a total floor area greater than zero (${areaUnit}).` };
    }
    grossArea = directArea;
    steps.push(`Gross floor area entered: ${formatNumber(grossArea)} ${areaUnit}.`);
  }

  const subtractedArea = parseNonNegative(subtractAreaRaw);
  if (subtractedArea === null) {
    return { error: "Subtract fixtures area cannot be negative." };
  }
  if (subtractedArea >= grossArea) {
    return {
      error: "Subtracted fixture area must be smaller than the gross floor area.",
    };
  }

  const totalArea = grossArea - subtractedArea;
  if (subtractedArea > 0) {
    steps.push(
      `Net floor area (after subtracting ${formatNumber(subtractedArea)} ${areaUnit} fixtures): ${formatNumber(totalArea)} ${areaUnit}.`,
    );
  }

  const waste = parseWaste(wasteRaw);
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }

  const groutGap = parseNonNegative(groutGapRaw);
  if (groutGap === null || groutGap > 50) {
    return { error: "Enter a valid grout gap (0 or positive)." };
  }

  const boxCoverage = parseNonNegative(boxCoverageRaw);
  const tilesPerBox = parseNonNegative(tilesPerBoxRaw);
  if (boxCoverage === null || tilesPerBox === null) {
    return { error: "Box coverage or tiles per box cannot be negative." };
  }

  const pricePerBox = parseNonNegative(pricePerBoxRaw);
  if (pricePerBox === null) {
    return { error: "Price per box cannot be negative." };
  }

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
    if (preset.unit === "metric" && !isMetric) {
      tileWidth = preset.width / 2.54;
      tileLength = preset.length / 2.54;
    } else if (preset.unit === "imperial" && isMetric) {
      tileWidth = preset.width * 2.54;
      tileLength = preset.length * 2.54;
    } else {
      tileWidth = preset.width;
      tileLength = preset.length;
    }
  }

  const tileArea = isMetric
    ? (tileWidth * tileLength) / 10000
    : (tileWidth * tileLength) / SQ_IN_PER_SQ_FT;

  const gapInTileUnit = isMetric ? groutGap / 10 : groutGap; // mm -> cm, in -> in
  const effectiveTileArea = isMetric
    ? ((tileWidth + gapInTileUnit) * (tileLength + gapInTileUnit)) / 10000
    : ((tileWidth + gapInTileUnit) * (tileLength + gapInTileUnit)) / SQ_IN_PER_SQ_FT;

  if (tileArea <= 0 || effectiveTileArea <= 0) {
    return { error: "Tile area must be greater than zero." };
  }

  const baseTiles = totalArea / effectiveTileArea;
  const tilesWithWaste = Math.ceil(baseTiles * (1 + waste / 100));

  let boxesNeeded = 0;
  if (boxMode === "area" && boxCoverage > 0) {
    boxesNeeded = Math.ceil((totalArea * (1 + waste / 100)) / boxCoverage);
  } else if (boxMode === "tiles" && tilesPerBox > 0) {
    boxesNeeded = Math.ceil(tilesWithWaste / tilesPerBox);
  }

  const materialsCost =
    pricePerBox > 0 && boxesNeeded > 0 ? boxesNeeded * pricePerBox : null;
  const materialCostPerSqUnit =
    materialsCost !== null && totalArea > 0 ? materialsCost / totalArea : null;

  steps.push(
    `Tile size: ${formatNumber(tileWidth)} ${tileDimUnit} × ${formatNumber(tileLength)} ${tileDimUnit} (${formatNumber(tileArea, 3)} ${tileAreaUnit}/tile)${groutGap > 0 ? ` + ${formatNumber(groutGap, 3)} ${gapUnit} grout gap` : ""}.`,
    `Base tiles: ${formatNumber(totalArea)} ${areaUnit} ÷ ${formatNumber(effectiveTileArea, 3)} ${tileAreaUnit} = ${formatNumber(baseTiles, 1)} tiles.`,
    `Waste allowance ${waste}% → ${formatNumber(tilesWithWaste, 0)} tiles (rounded up).`,
  );

  if (boxMode === "area" && boxCoverage > 0) {
    steps.push(
      `Boxes needed: ceil(${formatNumber(totalArea)} ${areaUnit} × ${formatNumber(1 + waste / 100, 3)} ÷ ${formatNumber(boxCoverage)} ${areaUnit}/box) = ${boxesNeeded} boxes.`,
    );
  } else if (boxMode === "tiles" && tilesPerBox > 0) {
    steps.push(
      `Boxes needed: ceil(${tilesWithWaste} tiles ÷ ${formatNumber(tilesPerBox, 0)} tiles/box) = ${boxesNeeded} boxes.`,
    );
  }

  if (materialsCost !== null) {
    steps.push(
      `Tile material cost only: ${boxesNeeded} boxes × ${formatCurrency(pricePerBox)} = ${formatCurrency(materialsCost)} (${formatCurrency(materialCostPerSqUnit ?? 0)}/${areaUnit}, excl. labor, thinset & grout).`,
    );
  }

  return {
    result: {
      grossArea,
      subtractedArea,
      totalArea,
      tileArea,
      effectiveTileArea,
      baseTiles,
      tilesWithWaste,
      boxesNeeded,
      materialsCost,
      materialCostPerSqUnit,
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

export default function FloorTileCalculatorClient({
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

  const [areaMode, setAreaMode] = useState<AreaMode>("dimensions");
  const [length, setLength] = useState(initialLength);
  const [width, setWidth] = useState(initialWidth);
  const [directArea, setDirectArea] = useState("");
  const [subtractArea, setSubtractArea] = useState("");
  const [tileSize, setTileSize] = useState<TileSizeKey>(
    isTileSize(initialTileSize) ? initialTileSize : "12x12",
  );
  const [customWidth, setCustomWidth] = useState(initialCustomWidth || "12");
  const [customLength, setCustomLength] = useState(initialCustomLength || "12");
  const [groutGap, setGroutGap] = useState("0");
  const [waste, setWaste] = useState(initialWaste || "10");
  const [boxMode, setBoxMode] = useState<BoxMode>("area");
  const [boxCoverage, setBoxCoverage] = useState(initialBoxCoverage || "10");
  const [tilesPerBox, setTilesPerBox] = useState("10");
  const [pricePerBox, setPricePerBox] = useState("");
  const [unit, setUnit] = useState<UnitSystem>(
    initialUnit === "metric" ? "metric" : "imperial",
  );
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100";

  const presetBtnClass = (active: boolean) =>
    `rounded-md border px-2 py-0.5 text-[11px] font-medium transition ${
      active
        ? "border-red-400 bg-red-50 text-red-700"
        : "border-slate-200 bg-white text-slate-600 hover:border-red-300 hover:text-red-700"
    }`;

  const areaUnit = unit === "imperial" ? "sq ft" : "sq m";
  const dimensionUnit = unit === "imperial" ? "feet" : "metres";

  const initialCalculation = useMemo(() => {
    if (!initialLength || !initialWidth) return null;
    const attempt = calculate(
      "dimensions",
      initialLength,
      initialWidth,
      "",
      "",
      isTileSize(initialTileSize) ? initialTileSize : "12x12",
      initialCustomWidth || "12",
      initialCustomLength || "12",
      "0",
      initialWaste || "10",
      "area",
      initialBoxCoverage || "10",
      "10",
      "",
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
      areaMode,
      length,
      width,
      directArea,
      subtractArea,
      tileSize,
      customWidth,
      customLength,
      groutGap,
      waste,
      boxMode,
      boxCoverage,
      tilesPerBox,
      pricePerBox,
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
    setAreaMode("dimensions");
    setLength("");
    setWidth("");
    setDirectArea("");
    setSubtractArea("");
    setTileSize("12x12");
    setCustomWidth(unit === "imperial" ? "12" : "30");
    setCustomLength(unit === "imperial" ? "12" : "30");
    setGroutGap("0");
    setWaste("10");
    setBoxMode("area");
    setBoxCoverage(unit === "imperial" ? "10" : "1");
    setTilesPerBox("10");
    setPricePerBox("");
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
    const gapFactor = unit === "imperial" ? 25.4 : 1 / 25.4;

    setLength((current) => convertValue(current, lengthFactor));
    setWidth((current) => convertValue(current, lengthFactor));
    setDirectArea((current) => convertValue(current, areaFactor));
    setSubtractArea((current) => convertValue(current, areaFactor));
    setBoxCoverage((current) => convertValue(current, areaFactor));
    setGroutGap((current) =>
      current.trim() === "" || Number(current) === 0
        ? "0"
        : convertValue(current, gapFactor),
    );
    if (tileSize === "custom") {
      setCustomWidth((current) => convertValue(current, tileDimFactor));
      setCustomLength((current) => convertValue(current, tileDimFactor));
    }
    setUnit(nextUnit);
    clearComputedState();
  }

  const gapPresets =
    unit === "imperial"
      ? [
          { label: "Narrow (0\")", value: "0" },
          { label: '1/8"', value: "0.125" },
          { label: '3/16"', value: "0.1875" },
          { label: '1/4"', value: "0.25" },
        ]
      : [
          { label: "Narrow (0 mm)", value: "0" },
          { label: "3 mm", value: "3" },
          { label: "5 mm", value: "5" },
          { label: "6 mm", value: "6" },
        ];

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
            Floor Tile Inputs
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

          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-slate-800">
              Room entry mode
            </legend>
            <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
              <button
                type="button"
                aria-pressed={areaMode === "dimensions"}
                onClick={() => {
                  setAreaMode("dimensions");
                  clearComputedState();
                }}
                className={`flex-1 rounded-md py-1.5 text-xs font-semibold ${
                  areaMode === "dimensions"
                    ? "bg-white text-red-700 shadow-sm"
                    : "text-slate-600"
                }`}
              >
                Length × Width
              </button>
              <button
                type="button"
                aria-pressed={areaMode === "direct"}
                onClick={() => {
                  setAreaMode("direct");
                  clearComputedState();
                }}
                className={`flex-1 rounded-md py-1.5 text-xs font-semibold ${
                  areaMode === "direct"
                    ? "bg-white text-red-700 shadow-sm"
                    : "text-slate-600"
                }`}
              >
                Direct Total Area
              </button>
            </div>
          </fieldset>

          {areaMode === "dimensions" ? (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor={`${id}-length`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Length ({dimensionUnit})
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
                  placeholder={unit === "imperial" ? "e.g. 12" : "e.g. 4"}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor={`${id}-width`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Width ({dimensionUnit})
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
                  placeholder={unit === "imperial" ? "e.g. 10" : "e.g. 3"}
                  className={inputClass}
                />
              </div>
            </div>
          ) : (
            <div>
              <label
                htmlFor={`${id}-direct-area`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Total Floor Area ({areaUnit})
              </label>
              <input
                id={`${id}-direct-area`}
                type="number"
                min="0"
                max={MAX_DIMENSION}
                step="any"
                inputMode="decimal"
                required
                value={directArea}
                onChange={(event) => {
                  setDirectArea(event.target.value);
                  clearComputedState();
                }}
                placeholder={unit === "imperial" ? "e.g. 120 (great for L-shapes)" : "e.g. 12"}
                className={inputClass}
              />
            </div>
          )}

          <div>
            <label
              htmlFor={`${id}-subtract`}
              className="mb-1.5 flex justify-between gap-2 text-sm font-semibold text-slate-800"
            >
              Subtract Fixtures ({areaUnit})
              <span className="text-[11px] font-normal text-slate-500">
                Optional (tub, island)
              </span>
            </label>
            <input
              id={`${id}-subtract`}
              type="number"
              min="0"
              max={MAX_DIMENSION}
              step="any"
              inputMode="decimal"
              value={subtractArea}
              onChange={(event) => {
                setSubtractArea(event.target.value);
                clearComputedState();
              }}
              placeholder={unit === "imperial" ? "e.g. 12.5 for 5×2.5 tub" : "e.g. 1.2"}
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

          <div>
            <label
              htmlFor={`${id}-grout`}
              className="mb-1.5 flex justify-between gap-2 text-sm font-semibold text-slate-800"
            >
              Grout Gap ({unit === "imperial" ? "in" : "mm"})
              <span className="text-[11px] font-normal text-slate-500">
                Check bag/box label
              </span>
            </label>
            <input
              id={`${id}-grout`}
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={groutGap}
              onChange={(event) => {
                setGroutGap(event.target.value);
                clearComputedState();
              }}
              placeholder="0"
              className={inputClass}
            />
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {gapPresets.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => {
                    setGroutGap(p.value);
                    clearComputedState();
                  }}
                  className={presetBtnClass(groutGap === p.value)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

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
              10% is standard. Use 15% for diagonal or herringbone layouts.
            </p>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label
                htmlFor={`${id}-box`}
                className="text-sm font-semibold text-slate-800"
              >
                {boxMode === "area" ? `Box Coverage (${areaUnit})` : "Tiles per Box"}
              </label>
              <div className="flex rounded-md border border-slate-200 bg-slate-50 p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => {
                    setBoxMode("area");
                    clearComputedState();
                  }}
                  className={`rounded px-2 py-0.5 font-semibold ${
                    boxMode === "area" ? "bg-white text-red-700 shadow-xs" : "text-slate-500"
                  }`}
                >
                  {areaUnit}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setBoxMode("tiles");
                    clearComputedState();
                  }}
                  className={`rounded px-2 py-0.5 font-semibold ${
                    boxMode === "tiles" ? "bg-white text-red-700 shadow-xs" : "text-slate-500"
                  }`}
                >
                  Tiles/box
                </button>
              </div>
            </div>
            <input
              id={`${id}-box`}
              name="box"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={boxMode === "area" ? boxCoverage : tilesPerBox}
              onChange={(event) => {
                if (boxMode === "area") {
                  setBoxCoverage(event.target.value);
                } else {
                  setTilesPerBox(event.target.value);
                }
                clearComputedState();
              }}
              placeholder="e.g. 10"
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500">
              Check your box label (default 10 {areaUnit}). Leave as 0 if unknown.
            </p>
          </div>

          <div>
            <label
              htmlFor={`${id}-box-price`}
              className="mb-1.5 flex justify-between gap-2 text-sm font-semibold text-slate-800"
            >
              Price per Box ($ USD)
              <span className="text-[11px] font-normal text-slate-500">
                Optional (tile material only)
              </span>
            </label>
            <input
              id={`${id}-box-price`}
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={pricePerBox}
              onChange={(event) => {
                setPricePerBox(event.target.value);
                clearComputedState();
              }}
              placeholder="e.g. 45.00"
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
            Calculate Floor Tiles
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
            Floor Tile Results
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
                    Net Floor Area
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(displayedResult.totalArea, 2)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {displayedResult.areaUnit}
                    {displayedResult.subtractedArea > 0
                      ? ` (minus ${formatNumber(displayedResult.subtractedArea)} ${displayedResult.areaUnit})`
                      : ""}
                  </p>
                </div>
              </div>

              {displayedResult.boxesNeeded > 0 && (
                <div
                  className={`grid gap-3 ${
                    displayedResult.materialsCost !== null ? "sm:grid-cols-2" : ""
                  }`}
                >
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
                    <p className="text-xs font-bold uppercase text-emerald-800">
                      Boxes to Order
                    </p>
                    <p className="mt-1 text-3xl font-extrabold text-emerald-950">
                      {displayedResult.boxesNeeded}
                    </p>
                    <p className="mt-1 text-xs text-emerald-700">
                      {boxMode === "area"
                        ? `Based on ${boxCoverage} ${areaUnit} per box`
                        : `Based on ${tilesPerBox} tiles per box`}
                    </p>
                  </div>

                  {displayedResult.materialsCost !== null && (
                    <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                      <p className="text-xs font-bold uppercase text-slate-600">
                        Tile Material Cost Only
                      </p>
                      <p className="mt-1 text-3xl font-extrabold text-slate-950">
                        {formatCurrency(displayedResult.materialsCost)}
                      </p>
                      <p className="mt-1 text-xs text-slate-600">
                        {formatCurrency(displayedResult.materialCostPerSqUnit ?? 0)} /{" "}
                        {displayedResult.areaUnit} (excl. labor &amp; mortar)
                      </p>
                    </div>
                  )}
                </div>
              )}

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-900">
                  Calculation Details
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
                Estimate only. Floor tile quantities are rounded up. Box coverage
                varies by manufacturer; always check the actual square footage or
                piece count on the box label and keep extra tiles from the same dye lot.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Grid3X3
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your floor tile estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter room dimensions or direct total area, subtract built-in fixtures,
                and calculate tiles, boxes, and material cost.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}