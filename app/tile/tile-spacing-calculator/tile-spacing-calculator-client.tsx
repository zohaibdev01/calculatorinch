// app/tile/tile-spacing-calculator/tile-spacing-calculator-client.tsx
"use client";

import { useId, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Grid3X3,
  LayoutGrid,
  RefreshCw,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";

type Props = {
  initialRoomLength: string;
  initialRoomWidth: string;
  initialTileLength: string;
  initialTileWidth: string;
  initialGap: string;
  initialUnit: string;
  visual?: ReactNode;
};

type LayoutResult = {
  fullTiles: number;
  edgeCut: number;
  edgeTotalTiles: number;
  centeredCut: number;
  centeredTotalTiles: number;
  isEdgeCutSmall: boolean;
  isCenteredCutSmall: boolean;
};

type Result = {
  lengthLayout: LayoutResult;
  widthLayout: LayoutResult;
  totalTilesEdge: number;
  totalTilesCentered: number;
  unitLabel: string;
  roomUnitLabel: string;
};

const MAX_DIMENSION = 100000;
const SMALL_CUT_THRESHOLD = 0.5;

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

function formatNumber(value: number, decimals = 2) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
  }).format(value);
}

function calculateLayout(room: number, tile: number, gap: number): LayoutResult {
  const moduleSize = tile + gap;
  const edgeFullTiles = Math.max(0, Math.floor((room + gap) / moduleSize));
  const usedBeforeFinalGap = edgeFullTiles * tile + edgeFullTiles * gap;
  const remaining = Math.max(0, room - usedBeforeFinalGap);

  const edgeCut = remaining > 0.0001 ? remaining : 0;
  const edgeTotalTiles = edgeFullTiles + (edgeCut > 0 ? 1 : 0);

  let centeredFullTiles = Math.max(
    0,
    Math.floor((room - gap) / moduleSize),
  );
  let cut = (room - centeredFullTiles * tile - (centeredFullTiles + 1) * gap) / 2;

  if (cut < 0 && centeredFullTiles > 0) {
    centeredFullTiles -= 1;
    cut = (room - centeredFullTiles * tile - (centeredFullTiles + 1) * gap) / 2;
  }

  const centeredCut = cut > 0.0001 ? cut : 0;
  const centeredTotalTiles = centeredFullTiles + (centeredCut > 0 ? 2 : 0);

  const isEdgeCutSmall = edgeCut > 0 && edgeCut < tile * SMALL_CUT_THRESHOLD;
  const isCenteredCutSmall =
    centeredCut > 0 && centeredCut < tile * SMALL_CUT_THRESHOLD;

  return {
    fullTiles: edgeFullTiles,
    edgeCut,
    edgeTotalTiles,
    centeredCut,
    centeredTotalTiles,
    isEdgeCutSmall,
    isCenteredCutSmall,
  };
}

function calculate(
  roomLengthRaw: string,
  roomWidthRaw: string,
  tileLengthRaw: string,
  tileWidthRaw: string,
  gapRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const roomLength = parsePositive(roomLengthRaw);
  const roomWidth = parsePositive(roomWidthRaw);
  const tileLength = parsePositive(tileLengthRaw);
  const tileWidth = parsePositive(tileWidthRaw);
  const gap = parseNonNegative(gapRaw);

  if (roomLength === null || roomWidth === null) {
    return { error: "Enter valid room dimensions greater than zero." };
  }
  if (tileLength === null || tileWidth === null) {
    return { error: "Enter valid tile dimensions greater than zero." };
  }
  if (gap === null) {
    return { error: "Grout gap cannot be negative." };
  }

  const isMetric = unit === "metric";
  const roomLengthInTileUnits = isMetric ? roomLength * 100 : roomLength * 12;
  const roomWidthInTileUnits = isMetric ? roomWidth * 100 : roomWidth * 12;

  const lengthLayout = calculateLayout(
    roomLengthInTileUnits,
    tileLength,
    gap,
  );
  const widthLayout = calculateLayout(roomWidthInTileUnits, tileWidth, gap);

  const totalTilesEdge = lengthLayout.edgeTotalTiles * widthLayout.edgeTotalTiles;
  const totalTilesCentered =
    lengthLayout.centeredTotalTiles * widthLayout.centeredTotalTiles;

  const unitLabel = isMetric ? "cm" : "in";
  const roomUnitLabel = isMetric ? "m" : "ft";

  return {
    result: {
      lengthLayout,
      widthLayout,
      totalTilesEdge,
      totalTilesCentered,
      unitLabel,
      roomUnitLabel,
    },
  };
}

function convertValue(value: string, factor: number) {
  if (!value.trim()) return "";
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return "";
  return Number((parsed * factor).toFixed(4)).toString();
}

export default function TileSpacingCalculatorClient({
  initialRoomLength,
  initialRoomWidth,
  initialTileLength,
  initialTileWidth,
  initialGap,
  initialUnit,
  visual,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [roomLength, setRoomLength] = useState(initialRoomLength);
  const [roomWidth, setRoomWidth] = useState(initialRoomWidth);
  const [tileLength, setTileLength] = useState(initialTileLength || "12");
  const [tileWidth, setTileWidth] = useState(initialTileWidth || "12");
  const [gap, setGap] = useState(initialGap || "0.125");

  const [unit, setUnit] = useState<UnitSystem>(
    initialUnit === "metric" ? "metric" : "imperial",
  );
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100";

  const roomUnit = unit === "imperial" ? "feet" : "metres";
  const tileUnit = unit === "imperial" ? "inches" : "cm";

  const initialCalculation = useMemo(() => {
    if (!initialRoomLength || !initialRoomWidth) return null;
    const attempt = calculate(
      initialRoomLength,
      initialRoomWidth,
      initialTileLength || "12",
      initialTileWidth || "12",
      initialGap || "0.125",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialRoomLength,
    initialRoomWidth,
    initialTileLength,
    initialTileWidth,
    initialGap,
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
    if (tileLength.trim()) url.searchParams.set("tl", tileLength.trim());
    if (tileWidth.trim()) url.searchParams.set("tw", tileWidth.trim());
    url.searchParams.set("gap", gap.trim() || "0");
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
      tileLength,
      tileWidth,
      gap,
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
    setTileLength("12");
    setTileWidth("12");
    setGap("0.125");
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
    const factor = unit === "imperial" ? 0.3048 : 1 / 0.3048;
    setRoomLength((c) => convertValue(c, factor));
    setRoomWidth((c) => convertValue(c, factor));

    if (nextUnit === "metric") {
      setTileLength((c) => convertValue(c, 2.54));
      setTileWidth((c) => convertValue(c, 2.54));
      setGap((c) => convertValue(c, 2.54));
    } else {
      setTileLength((c) => convertValue(c, 1 / 2.54));
      setTileWidth((c) => convertValue(c, 1 / 2.54));
      setGap((c) => convertValue(c, 1 / 2.54));
    }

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
            Spacing Inputs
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
                Room Length ({roomUnit})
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
                Room Width ({roomUnit})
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

          <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div className="col-span-2">
              <p className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Tile Dimensions ({tileUnit})
              </p>
            </div>
            <div>
              <label
                htmlFor={`${id}-tile-length`}
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Tile Length
              </label>
              <input
                id={`${id}-tile-length`}
                type="number"
                min="0"
                step="any"
                required
                value={tileLength}
                onChange={(e) => {
                  setTileLength(e.target.value);
                  clearComputedState();
                }}
                className={inputClass}
              />
            </div>
            <div>
              <label
                htmlFor={`${id}-tile-width`}
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Tile Width
              </label>
              <input
                id={`${id}-tile-width`}
                type="number"
                min="0"
                step="any"
                required
                value={tileWidth}
                onChange={(e) => {
                  setTileWidth(e.target.value);
                  clearComputedState();
                }}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor={`${id}-gap`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Grout Gap ({tileUnit})
            </label>
            <input
              id={`${id}-gap`}
              type="number"
              min="0"
              step="any"
              required
              value={gap}
              onChange={(e) => {
                setGap(e.target.value);
                clearComputedState();
              }}
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500">
              Standard is 1/8&quot; (0.125 in) or 1/16&quot; (0.0625 in). Use
              3/16&quot; or 1/4&quot; when wider joints fit the tile edge.
            </p>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <Grid3X3 aria-hidden="true" className="h-5 w-5" />
            Calculate Layout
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
            Layout Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              {/* Length Layout Card */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-3 text-sm font-bold text-slate-900 flex items-center justify-between">
                  <span>Across the Length ({displayedResult.roomUnitLabel})</span>
                  <span className="text-xs font-normal text-slate-500">
                    Edge vs. Centered
                  </span>
                </h3>

                <div className="grid gap-3 sm:grid-cols-2">
                  {/* Edge Start */}
                  <div
                    className={`rounded-lg border p-3 ${
                      displayedResult.lengthLayout.isEdgeCutSmall
                        ? "border-red-300 bg-red-50"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    <p className="text-xs font-bold uppercase text-slate-600 mb-1">
                      Edge Start
                    </p>
                    <p className="text-sm text-slate-700">
                      {displayedResult.lengthLayout.fullTiles} Full +{" "}
                      {displayedResult.lengthLayout.edgeCut > 0
                        ? "1 Cut"
                        : "0 Cuts"}
                    </p>
                    <p className="mt-1 text-lg font-bold text-slate-900">
                      Cut: {formatNumber(displayedResult.lengthLayout.edgeCut, 2)}{" "}
                      {displayedResult.unitLabel}
                    </p>
                    {displayedResult.lengthLayout.isEdgeCutSmall && (
                      <p className="mt-1 text-[10px] font-semibold text-red-600">
                        ⚠ Cut is less than 1/2 tile
                      </p>
                    )}
                  </div>

                  {/* Centered */}
                  <div
                    className={`rounded-lg border p-3 ${
                      displayedResult.lengthLayout.isCenteredCutSmall
                        ? "border-red-300 bg-red-50"
                        : "border-emerald-200 bg-emerald-50"
                    }`}
                  >
                    <p className="text-xs font-bold uppercase text-emerald-800 mb-1">
                      Centered
                    </p>
                    <p className="text-sm text-slate-700">
                      {Math.max(
                        0,
                        displayedResult.lengthLayout.centeredTotalTiles -
                          (displayedResult.lengthLayout.centeredCut > 0 ? 2 : 0),
                      )}{" "}
                      Full +{" "}
                      {displayedResult.lengthLayout.centeredCut > 0
                        ? "2 Cuts"
                        : "0 Cuts"}
                    </p>
                    <p className="mt-1 text-lg font-bold text-emerald-900">
                      Cut:{" "}
                      {formatNumber(displayedResult.lengthLayout.centeredCut, 2)}{" "}
                      {displayedResult.unitLabel} ea.
                    </p>
                    {displayedResult.lengthLayout.isCenteredCutSmall && (
                      <p className="mt-1 text-[10px] font-semibold text-red-600">
                        ⚠ Cut is less than 1/2 tile
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Width Layout Card */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-3 text-sm font-bold text-slate-900 flex items-center justify-between">
                  <span>Across the Width ({displayedResult.roomUnitLabel})</span>
                  <span className="text-xs font-normal text-slate-500">
                    Edge vs. Centered
                  </span>
                </h3>

                <div className="grid gap-3 sm:grid-cols-2">
                  {/* Edge Start */}
                  <div
                    className={`rounded-lg border p-3 ${
                      displayedResult.widthLayout.isEdgeCutSmall
                        ? "border-red-300 bg-red-50"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    <p className="text-xs font-bold uppercase text-slate-600 mb-1">
                      Edge Start
                    </p>
                    <p className="text-sm text-slate-700">
                      {displayedResult.widthLayout.fullTiles} Full +{" "}
                      {displayedResult.widthLayout.edgeCut > 0
                        ? "1 Cut"
                        : "0 Cuts"}
                    </p>
                    <p className="mt-1 text-lg font-bold text-slate-900">
                      Cut: {formatNumber(displayedResult.widthLayout.edgeCut, 2)}{" "}
                      {displayedResult.unitLabel}
                    </p>
                    {displayedResult.widthLayout.isEdgeCutSmall && (
                      <p className="mt-1 text-[10px] font-semibold text-red-600">
                        ⚠ Cut is less than 1/2 tile
                      </p>
                    )}
                  </div>

                  {/* Centered */}
                  <div
                    className={`rounded-lg border p-3 ${
                      displayedResult.widthLayout.isCenteredCutSmall
                        ? "border-red-300 bg-red-50"
                        : "border-emerald-200 bg-emerald-50"
                    }`}
                  >
                    <p className="text-xs font-bold uppercase text-emerald-800 mb-1">
                      Centered
                    </p>
                    <p className="text-sm text-slate-700">
                      {Math.max(
                        0,
                        displayedResult.widthLayout.centeredTotalTiles -
                          (displayedResult.widthLayout.centeredCut > 0 ? 2 : 0),
                      )}{" "}
                      Full +{" "}
                      {displayedResult.widthLayout.centeredCut > 0
                        ? "2 Cuts"
                        : "0 Cuts"}
                    </p>
                    <p className="mt-1 text-lg font-bold text-emerald-900">
                      Cut:{" "}
                      {formatNumber(displayedResult.widthLayout.centeredCut, 2)}{" "}
                      {displayedResult.unitLabel} ea.
                    </p>
                    {displayedResult.widthLayout.isCenteredCutSmall && (
                      <p className="mt-1 text-[10px] font-semibold text-red-600">
                        ⚠ Cut is less than 1/2 tile
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Total Tiles Summary */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Total Tiles (Edge Layout)
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {displayedResult.totalTilesEdge}
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-emerald-800">
                    Total Tiles (Centered)
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-emerald-950">
                    {displayedResult.totalTilesCentered}
                  </p>
                </div>
              </div>

              {visual}

              <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
                Note: A centered layout places cut tiles on both ends of a row
                or column instead of one side, which can increase the tile
                count. Avoid cuts smaller than half a tile width where
                visibility is high, and add waste allowance for cuts, breakage,
                and patterns.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Grid3X3
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your layout estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter room and tile dimensions to compare edge-start vs
                centered layouts.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}