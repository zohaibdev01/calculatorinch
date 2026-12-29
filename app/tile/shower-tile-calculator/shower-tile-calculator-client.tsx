// app/tile/shower-tile-calculator/shower-tile-calculator-client.tsx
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
  | "12x24"
  | "24x24"
  | "6x6"
  | "3x6"
  | "4x4"
  | "2x2"
  | "30x60"
  | "custom";

type Props = {
  initialFloorLength: string;
  initialFloorWidth: string;
  initialWall1Length: string;
  initialWall1Height: string;
  initialWall2Length: string;
  initialWall2Height: string;
  initialWall3Length: string;
  initialWall3Height: string;
  initialDeductArea: string;
  initialTileSize: string;
  initialCustomWidth: string;
  initialCustomLength: string;
  initialWaste: string;
  initialBoxCoverage: string;
  initialUnit: string;
};

type Result = {
  floorArea: number;
  grossWallArea: number;
  netWallArea: number;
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
  "3x6": { label: '3" × 6" (Subway)', width: 3, length: 6, unit: "imperial" },
  "4x4": { label: '4" × 4"', width: 4, length: 4, unit: "imperial" },
  "2x2": { label: '2" × 2" (Mosaic)', width: 2, length: 2, unit: "imperial" },
  "30x60": { label: "30 cm × 60 cm", width: 30, length: 60, unit: "metric" },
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
  flRaw: string,
  fwRaw: string,
  w1lRaw: string,
  w1hRaw: string,
  w2lRaw: string,
  w2hRaw: string,
  w3lRaw: string,
  w3hRaw: string,
  deductAreaRaw: string,
  tileSizeKey: TileSizeKey,
  customWidthRaw: string,
  customLengthRaw: string,
  wasteRaw: string,
  boxCoverageRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const fl = parsePositive(flRaw);
  const fw = parsePositive(fwRaw);

  const w1l = parseNonNegative(w1lRaw);
  const w1h = parseNonNegative(w1hRaw);
  const w2l = parseNonNegative(w2lRaw);
  const w2h = parseNonNegative(w2hRaw);
  const w3l = parseNonNegative(w3lRaw);
  const w3h = parseNonNegative(w3hRaw);

  const deductArea = parseNonNegative(deductAreaRaw);
  const waste = parseWaste(wasteRaw);
  const boxCoverage = parseNonNegative(boxCoverageRaw);

  if (fl === null || fw === null) {
    return { error: "Enter valid shower floor dimensions greater than zero." };
  }
  if (
    w1l === null ||
    w1h === null ||
    w2l === null ||
    w2h === null ||
    w3l === null ||
    w3h === null
  ) {
    return { error: "Enter valid shower wall dimensions of zero or greater." };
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

  const floorArea = fl * fw;
  const grossWallArea = w1l * w1h + w2l * w2h + w3l * w3h;

  if (deductArea >= grossWallArea && grossWallArea > 0) {
    return { error: "Deducted area must be smaller than the total wall area." };
  }

  const netWallArea =
    grossWallArea > 0 ? Math.max(0, grossWallArea - deductArea) : 0;
  const totalArea = floorArea + netWallArea;

  if (totalArea <= 0) {
    return { error: "Total area must be greater than zero." };
  }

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
    `Floor area: ${formatNumber(fl)} ${lengthUnit} × ${formatNumber(fw)} ${lengthUnit} = ${formatNumber(floorArea)} ${areaUnit}.`,
  ];

  if (grossWallArea > 0) {
    steps.push(
      `Wall area: ${formatNumber(grossWallArea)} ${areaUnit}.`,
    );
    steps.push(
      `Deducted openings: ${formatNumber(deductArea)} ${areaUnit}. Net wall area: ${formatNumber(netWallArea)} ${areaUnit}.`,
    );
  } else {
    steps.push("Wall area: 0 (skipped).");
  }

  steps.push(
    `Total area: ${formatNumber(floorArea)} + ${formatNumber(netWallArea)} = ${formatNumber(totalArea)} ${areaUnit}.`,
  );
  steps.push(
    `Tile size: ${formatNumber(tileWidth)} ${tileDimUnit} × ${formatNumber(tileLength)} ${tileDimUnit}. Tile area: ${formatNumber(tileArea, 3)} ${tileAreaUnit}.`,
  );
  steps.push(
    `Base tiles: ${formatNumber(totalArea)} ${areaUnit} ÷ ${formatNumber(tileArea, 3)} ${tileAreaUnit} = ${formatNumber(baseTiles, 1)} tiles.`,
  );
  steps.push(
    `Waste allowance ${waste}% → ${formatNumber(tilesWithWaste, 0)} tiles (rounded up).`,
  );

  if (boxCoverage > 0) {
    steps.push(
      `Boxes needed: ceil(${formatNumber(totalArea)} ${areaUnit} × ${formatNumber(1 + waste / 100, 3)} ÷ ${formatNumber(boxCoverage)} ${areaUnit}/box) = ${boxesNeeded} boxes.`,
    );
  }

  return {
    result: {
      floorArea,
      grossWallArea,
      netWallArea,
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

export default function ShowerTileCalculatorClient({
  initialFloorLength,
  initialFloorWidth,
  initialWall1Length,
  initialWall1Height,
  initialWall2Length,
  initialWall2Height,
  initialWall3Length,
  initialWall3Height,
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

  const [floorLength, setFloorLength] = useState(initialFloorLength);
  const [floorWidth, setFloorWidth] = useState(initialFloorWidth);

  const [wall1Length, setWall1Length] = useState(initialWall1Length);
  const [wall1Height, setWall1Height] = useState(initialWall1Height);
  const [wall2Length, setWall2Length] = useState(initialWall2Length);
  const [wall2Height, setWall2Height] = useState(initialWall2Height);
  const [wall3Length, setWall3Length] = useState(initialWall3Length);
  const [wall3Height, setWall3Height] = useState(initialWall3Height);

  const [deductArea, setDeductArea] = useState(initialDeductArea);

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
  const smallInputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100";

  const areaUnit = unit === "imperial" ? "sq ft" : "sq m";
  const dimensionUnit = unit === "imperial" ? "feet" : "metres";

  const initialCalculation = useMemo(() => {
    if (!initialFloorLength || !initialFloorWidth) return null;
    const attempt = calculate(
      initialFloorLength,
      initialFloorWidth,
      initialWall1Length || "0",
      initialWall1Height || "0",
      initialWall2Length || "0",
      initialWall2Height || "0",
      initialWall3Length || "0",
      initialWall3Height || "0",
      initialDeductArea || "0",
      isTileSize(initialTileSize) ? initialTileSize : "12x12",
      initialCustomWidth || "12",
      initialCustomLength || "12",
      initialWaste || "10",
      initialBoxCoverage || "10",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialFloorLength,
    initialFloorWidth,
    initialWall1Length,
    initialWall1Height,
    initialWall2Length,
    initialWall2Height,
    initialWall3Length,
    initialWall3Height,
    initialDeductArea,
    initialTileSize,
    initialCustomWidth,
    initialCustomLength,
    initialWaste,
    initialBoxCoverage,
    initialUnit,
  ]);

  const [hasCalculated, setHasCalculated] = useState(
    Boolean(initialFloorLength && initialFloorWidth && initialCalculation),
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
    if (floorLength.trim()) url.searchParams.set("fl", floorLength.trim());
    if (floorWidth.trim()) url.searchParams.set("fw", floorWidth.trim());

    if (wall1Length.trim()) url.searchParams.set("w1l", wall1Length.trim());
    if (wall1Height.trim()) url.searchParams.set("w1h", wall1Height.trim());
    if (wall2Length.trim()) url.searchParams.set("w2l", wall2Length.trim());
    if (wall2Height.trim()) url.searchParams.set("w2h", wall2Height.trim());
    if (wall3Length.trim()) url.searchParams.set("w3l", wall3Length.trim());
    if (wall3Height.trim()) url.searchParams.set("w3h", wall3Height.trim());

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
      floorLength,
      floorWidth,
      wall1Length,
      wall1Height,
      wall2Length,
      wall2Height,
      wall3Length,
      wall3Height,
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
    setFloorLength("");
    setFloorWidth("");
    setWall1Length("");
    setWall1Height("");
    setWall2Length("");
    setWall2Height("");
    setWall3Length("");
    setWall3Height("");
    setDeductArea("");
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

    setFloorLength((c) => convertValue(c, lengthFactor));
    setFloorWidth((c) => convertValue(c, lengthFactor));
    setWall1Length((c) => convertValue(c, lengthFactor));
    setWall1Height((c) => convertValue(c, lengthFactor));
    setWall2Length((c) => convertValue(c, lengthFactor));
    setWall2Height((c) => convertValue(c, lengthFactor));
    setWall3Length((c) => convertValue(c, lengthFactor));
    setWall3Height((c) => convertValue(c, lengthFactor));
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
            Shower Inputs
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

          {/* Floor Inputs */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
            <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Shower Floor
            </p>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label
                  htmlFor={`${id}-floor-length`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Length ({dimensionUnit})
                </label>
                <input
                  id={`${id}-floor-length`}
                  type="number"
                  min="0"
                  step="any"
                  required
                  value={floorLength}
                  onChange={(e) => {
                    setFloorLength(e.target.value);
                    clearComputedState();
                  }}
                  placeholder={unit === "imperial" ? "e.g. 4" : "e.g. 1.2"}
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor={`${id}-floor-width`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Width ({dimensionUnit})
                </label>
                <input
                  id={`${id}-floor-width`}
                  type="number"
                  min="0"
                  step="any"
                  required
                  value={floorWidth}
                  onChange={(e) => {
                    setFloorWidth(e.target.value);
                    clearComputedState();
                  }}
                  placeholder={unit === "imperial" ? "e.g. 4" : "e.g. 1.2"}
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Walls Inputs */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-3">
            <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Shower Walls ({dimensionUnit}: Length × Height)
            </p>

            {/* Wall 1 */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label
                  htmlFor={`${id}-w1l`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Wall 1 Length
                </label>
                <input
                  id={`${id}-w1l`}
                  type="number"
                  min="0"
                  step="any"
                  value={wall1Length}
                  onChange={(e) => {
                    setWall1Length(e.target.value);
                    clearComputedState();
                  }}
                  placeholder="e.g. 4"
                  className={smallInputClass}
                />
              </div>
              <div>
                <label
                  htmlFor={`${id}-w1h`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Wall 1 Height
                </label>
                <input
                  id={`${id}-w1h`}
                  type="number"
                  min="0"
                  step="any"
                  value={wall1Height}
                  onChange={(e) => {
                    setWall1Height(e.target.value);
                    clearComputedState();
                  }}
                  placeholder="e.g. 8"
                  className={smallInputClass}
                />
              </div>
            </div>

            {/* Wall 2 */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label
                  htmlFor={`${id}-w2l`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Wall 2 Length
                </label>
                <input
                  id={`${id}-w2l`}
                  type="number"
                  min="0"
                  step="any"
                  value={wall2Length}
                  onChange={(e) => {
                    setWall2Length(e.target.value);
                    clearComputedState();
                  }}
                  placeholder="e.g. 4"
                  className={smallInputClass}
                />
              </div>
              <div>
                <label
                  htmlFor={`${id}-w2h`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Wall 2 Height
                </label>
                <input
                  id={`${id}-w2h`}
                  type="number"
                  min="0"
                  step="any"
                  value={wall2Height}
                  onChange={(e) => {
                    setWall2Height(e.target.value);
                    clearComputedState();
                  }}
                  placeholder="e.g. 8"
                  className={smallInputClass}
                />
              </div>
            </div>

            {/* Wall 3 (Optional) */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label
                  htmlFor={`${id}-w3l`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Wall 3 (Opt.) Length
                </label>
                <input
                  id={`${id}-w3l`}
                  type="number"
                  min="0"
                  step="any"
                  value={wall3Length}
                  onChange={(e) => {
                    setWall3Length(e.target.value);
                    clearComputedState();
                  }}
                  placeholder="e.g. 4"
                  className={smallInputClass}
                />
              </div>
              <div>
                <label
                  htmlFor={`${id}-w3h`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Wall 3 (Opt.) Height
                </label>
                <input
                  id={`${id}-w3h`}
                  type="number"
                  min="0"
                  step="any"
                  value={wall3Height}
                  onChange={(e) => {
                    setWall3Height(e.target.value);
                    clearComputedState();
                  }}
                  placeholder="e.g. 8"
                  className={smallInputClass}
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            aria-expanded={showAdvanced}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <span>Advanced Options (Deductions, Tile Size, Waste &amp; Box)</span>
            <span className="text-slate-500">{showAdvanced ? "Hide" : "Show"}</span>
          </button>

          {showAdvanced && (
            <div className="space-y-4">
          {/* Deductions */}
          <div>
            <label
              htmlFor={`${id}-deduct`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Deduct Door/Window Area ({areaUnit})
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
              placeholder="e.g. 14"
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
              10% is standard. Use 15% for diagonal layouts or many corners and
              niches.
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
            Calculate Shower Tiles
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
            Shower Tile Results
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
                    <dt className="text-slate-600">Floor Area</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.floorArea)}{" "}
                      {displayedResult.areaUnit}
                    </dd>
                  </div>
                  {displayedResult.grossWallArea > 0 && (
                    <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                      <dt className="text-slate-600">Net Wall Area</dt>
                      <dd className="font-semibold text-slate-900">
                        {formatNumber(displayedResult.netWallArea)}{" "}
                        {displayedResult.areaUnit}
                      </dd>
                    </div>
                  )}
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
                Estimate only. Shower tile quantities are rounded up. Box
                coverage varies by manufacturer. Account for cuts, corners, and
                future repairs by keeping a few spare tiles. Ensure proper
                waterproofing behind the tile.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Grid3X3
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your shower tile estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter your shower floor and wall dimensions, deduct openings, and
                calculate.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}