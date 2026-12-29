// app/tile/tile-grout-calculator/tile-grout-calculator-client.tsx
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

type Props = {
  initialRoomLength: string;
  initialRoomWidth: string;
  initialTileLength: string;
  initialTileWidth: string;
  initialTileThickness: string;
  initialJointWidth: string;
  initialWaste: string;
  initialBagSize: string;
  initialUnit: string;
};

type Result = {
  totalArea: number;
  tileArea: number;
  groutWeight: number;
  bagsNeeded: number;
  weightUnit: string;
  areaUnit: string;
  steps: string[];
};

const MAX_DIMENSION = 100000;

// Standard cementitious grout density: ~100 lb/cu ft or ~1600 kg/m³
const GROUT_DENSITY_IMPERIAL = 100; // lb/cu ft
const GROUT_DENSITY_METRIC = 1600; // kg/m³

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

function formatNumber(value: number, decimals = 2) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
  }).format(value);
}

function calculate(
  roomLengthRaw: string,
  roomWidthRaw: string,
  tileLengthRaw: string,
  tileWidthRaw: string,
  tileThicknessRaw: string,
  jointWidthRaw: string,
  wasteRaw: string,
  bagSizeRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const roomLength = parsePositive(roomLengthRaw);
  const roomWidth = parsePositive(roomWidthRaw);
  const tileLength = parsePositive(tileLengthRaw);
  const tileWidth = parsePositive(tileWidthRaw);
  const tileThickness = parsePositive(tileThicknessRaw);
  const jointWidth = parsePositive(jointWidthRaw);
  const waste = parseWaste(wasteRaw);
  const bagSize = parsePositive(bagSizeRaw);

  if (roomLength === null || roomWidth === null) {
    return { error: "Enter valid room dimensions greater than zero." };
  }
  if (
    tileLength === null ||
    tileWidth === null ||
    tileThickness === null ||
    jointWidth === null
  ) {
    return {
      error:
        "Enter valid tile dimensions, thickness, and joint width greater than zero.",
    };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }
  if (bagSize === null) {
    return { error: "Enter a valid bag size greater than zero." };
  }

  const totalArea = roomLength * roomWidth;
  const isMetric = unit === "metric";
  const tileArea = tileLength * tileWidth;

  let groutWeight = 0;

  if (isMetric) {
    // Room in m², Tile dims, thickness, and joint in mm
    const volume =
      totalArea *
      tileThickness *
      jointWidth *
      ((tileLength + tileWidth) / tileArea) *
      1e-6;
    groutWeight = volume * GROUT_DENSITY_METRIC * (1 + waste / 100);
  } else {
    // Room in sq ft, Tile dims, thickness, and joint in inches
    const areaSqIn = totalArea * 144;
    const volumeCuIn =
      areaSqIn *
      tileThickness *
      jointWidth *
      ((tileLength + tileWidth) / tileArea);
    const volumeCuFt = volumeCuIn / 1728;
    groutWeight = volumeCuFt * GROUT_DENSITY_IMPERIAL * (1 + waste / 100);
  }

  const bagsNeeded = Math.ceil(groutWeight / bagSize);

  const areaUnit = isMetric ? "sq m" : "sq ft";
  const lengthUnit = isMetric ? "m" : "ft";
  const tileDimUnit = isMetric ? "mm" : "in";
  const weightUnit = isMetric ? "kg" : "lbs";

  const steps: string[] = [
    `Total area: ${formatNumber(roomLength)} ${lengthUnit} × ${formatNumber(roomWidth)} ${lengthUnit} = ${formatNumber(totalArea)} ${areaUnit}.`,
    `Tile size: ${formatNumber(tileLength)} × ${formatNumber(tileWidth)} ${tileDimUnit}.`,
    `Grout dimensions: ${formatNumber(jointWidth)} ${tileDimUnit} joint width, ${formatNumber(tileThickness)} ${tileDimUnit} thickness.`,
    `Raw grout weight: ${formatNumber(groutWeight / (1 + waste / 100), 2)} ${weightUnit}.`,
    `Waste allowance ${waste}% → ${formatNumber(groutWeight, 2)} ${weightUnit}.`,
    `Bags needed: ceil(${formatNumber(groutWeight, 2)} ÷ ${formatNumber(bagSize)} ${weightUnit}/bag) = ${bagsNeeded} bags.`,
  ];

  return {
    result: {
      totalArea,
      tileArea,
      groutWeight,
      bagsNeeded,
      weightUnit,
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

export default function TileGroutCalculatorClient({
  initialRoomLength,
  initialRoomWidth,
  initialTileLength,
  initialTileWidth,
  initialTileThickness,
  initialJointWidth,
  initialWaste,
  initialBagSize,
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [roomLength, setRoomLength] = useState(initialRoomLength);
  const [roomWidth, setRoomWidth] = useState(initialRoomWidth);
  const [tileLength, setTileLength] = useState(initialTileLength || "12");
  const [tileWidth, setTileWidth] = useState(initialTileWidth || "12");
  const [tileThickness, setTileThickness] = useState(
    initialTileThickness || "0.375",
  );
  const [jointWidth, setJointWidth] = useState(initialJointWidth || "0.125");
  const [waste, setWaste] = useState(initialWaste || "10");
  const [bagSize, setBagSize] = useState(initialBagSize || "10");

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
  const tileDimUnit = unit === "imperial" ? "inches" : "mm";
  const weightUnit = unit === "imperial" ? "lbs" : "kg";

  const initialCalculation = useMemo(() => {
    if (!initialRoomLength || !initialRoomWidth) return null;
    const attempt = calculate(
      initialRoomLength,
      initialRoomWidth,
      initialTileLength || "12",
      initialTileWidth || "12",
      initialTileThickness || "0.375",
      initialJointWidth || "0.125",
      initialWaste || "10",
      initialBagSize || "10",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialRoomLength,
    initialRoomWidth,
    initialTileLength,
    initialTileWidth,
    initialTileThickness,
    initialJointWidth,
    initialWaste,
    initialBagSize,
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
    if (tileThickness.trim()) url.searchParams.set("tt", tileThickness.trim());
    if (jointWidth.trim()) url.searchParams.set("jw", jointWidth.trim());
    url.searchParams.set("waste", waste.trim() || "0");
    url.searchParams.set("bag", bagSize.trim() || "10");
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
      tileThickness,
      jointWidth,
      waste,
      bagSize,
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
    setTileThickness("0.375");
    setJointWidth("0.125");
    setWaste("10");
    setBagSize("10");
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
      setTileLength((c) => convertValue(c, 25.4));
      setTileWidth((c) => convertValue(c, 25.4));
      setTileThickness((c) => convertValue(c, 25.4));
      setJointWidth((c) => convertValue(c, 25.4));
      setBagSize((c) => convertValue(c, 0.45359237));
    } else {
      setTileLength((c) => convertValue(c, 1 / 25.4));
      setTileWidth((c) => convertValue(c, 1 / 25.4));
      setTileThickness((c) => convertValue(c, 1 / 25.4));
      setJointWidth((c) => convertValue(c, 1 / 25.4));
      setBagSize((c) => convertValue(c, 2.20462262));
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
            Grout Inputs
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

          <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div className="col-span-2">
              <p className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Tile Dimensions ({tileDimUnit})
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

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label
                htmlFor={`${id}-tile-thickness`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Tile Thickness ({tileDimUnit})
              </label>
              <input
                id={`${id}-tile-thickness`}
                type="number"
                min="0"
                step="any"
                required
                value={tileThickness}
                onChange={(e) => {
                  setTileThickness(e.target.value);
                  clearComputedState();
                }}
                className={inputClass}
              />
            </div>
            <div>
              <label
                htmlFor={`${id}-joint-width`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Joint Width ({tileDimUnit})
              </label>
              <input
                id={`${id}-joint-width`}
                type="number"
                min="0"
                step="any"
                required
                value={jointWidth}
                onChange={(e) => {
                  setJointWidth(e.target.value);
                  clearComputedState();
                }}
                className={inputClass}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            aria-expanded={showAdvanced}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <span>Advanced Options (Waste &amp; Bag Size)</span>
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
              10% is standard for spillage and mixing loss.
            </p>
          </div>

          <div>
            <label
              htmlFor={`${id}-bag`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Bag Size ({weightUnit})
            </label>
            <input
              id={`${id}-bag`}
              type="number"
              min="0"
              step="any"
              required
              value={bagSize}
              onChange={(event) => {
                setBagSize(event.target.value);
                clearComputedState();
              }}
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500">
              Standard bags are usually 10 lbs or 25 lbs.
            </p>
          </div>

            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <LayoutGrid aria-hidden="true" className="h-5 w-5" />
            Calculate Grout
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
            Grout Calculation Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Total Grout Needed
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {formatNumber(displayedResult.groutWeight, 1)}{" "}
                    {displayedResult.weightUnit}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Includes waste allowance
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Bags to Buy
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {displayedResult.bagsNeeded}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {bagSize} {displayedResult.weightUnit} bags
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-900">
                  Project Details
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Total Area</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.totalArea)}{" "}
                      {displayedResult.areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Tile Size</dt>
                    <dd className="font-semibold text-slate-900">
                      {tileLength} × {tileWidth} {tileDimUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Thickness</dt>
                    <dd className="font-semibold text-slate-900">
                      {tileThickness} {tileDimUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">Joint Width</dt>
                    <dd className="font-semibold text-slate-900">
                      {jointWidth} {tileDimUnit}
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
                Estimate only. Grout density and coverage vary by manufacturer
                (typically around 100 lb/cu ft or 1,600 kg/m³ for cementitious
                grout). Always check the actual yield stated on the grout bag.
                Epoxy grouts have different densities and coverage rates.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <LayoutGrid
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your grout estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter room and tile dimensions to calculate the total grout
                weight and bags needed.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}