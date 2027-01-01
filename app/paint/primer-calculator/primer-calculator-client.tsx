// app/paint/primer-calculator/primer-calculator-client.tsx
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
type SurfaceKey =
  | "sealed-drywall"
  | "bare-drywall"
  | "raw-plaster"
  | "bare-wood"
  | "masonry"
  | "metal";

type Props = {
  initialLength: string;
  initialWidth: string;
  initialHeight: string;
  initialRoomCount: string;
  initialIncludeCeiling: string;
  initialDoorsPerRoom: string;
  initialWindowsPerRoom: string;
  initialAdditionalOpening: string;
  initialSurface: string;
  initialCoats: string;
  initialCoverage: string;
  initialWaste: string;
  initialUnit: string;
};

type Result = {
  perimeter: number;
  grossWallArea: number;
  doorsArea: number;
  windowsArea: number;
  additionalArea: number;
  netWallArea: number;
  ceilingArea: number;
  totalSurfaceArea: number;
  primerArea: number;
  primerVolume: number;
  containers: number;
  containerLabel: string;
  surfaceLabel: string;
  steps: string[];
};

const SURFACE_TYPES: Record<
  SurfaceKey,
  {
    label: string;
    description: string;
    coverageSqFtPerGal: number;
    coverageSqMPerL: number;
  }
> = {
  "sealed-drywall": {
    label: "Sealed drywall (previously painted)",
    description: "Standard interior wall — 400 sq ft/gal",
    coverageSqFtPerGal: 400,
    coverageSqMPerL: 9.8,
  },
  "bare-drywall": {
    label: "Bare drywall / new drywall",
    description: "Absorbs more primer — 350 sq ft/gal",
    coverageSqFtPerGal: 350,
    coverageSqMPerL: 8.6,
  },
  "raw-plaster": {
    label: "Raw plaster (porous)",
    description: "Very porous - 225 sq ft/US gal (drinks 2-3x more than painted walls)",
    coverageSqFtPerGal: 225,
    coverageSqMPerL: 5.5,
  },
  "bare-wood": {
    label: "Bare wood / unfinished trim",
    description: "Porous surface — 275 sq ft/gal",
    coverageSqFtPerGal: 275,
    coverageSqMPerL: 6.7,
  },
  masonry: {
    label: "Masonry / concrete / brick",
    description: "Very porous — 200 sq ft/gal",
    coverageSqFtPerGal: 200,
    coverageSqMPerL: 4.9,
  },
  metal: {
    label: "Metal / previously painted",
    description: "Non-porous — 350 sq ft/gal",
    coverageSqFtPerGal: 350,
    coverageSqMPerL: 8.6,
  },
};

const DOOR_AREA_SQFT = 21;
const DOOR_AREA_SQM = 1.95;
const WINDOW_AREA_SQFT = 15;
const WINDOW_AREA_SQM = 1.4;

const COVERAGE_CONVERSION_IMP_TO_MET = 0.02454;
const COVERAGE_CONVERSION_MET_TO_IMP = 40.746;

const CAN_SIZE_GALLONS = 1;
const BUCKET_SIZE_LITERS = 4;

const MAX_DIMENSION = 100000;
const MAX_COUNT = 100;
const MAX_ROOMS = 20;

function isSurfaceKey(value: string): value is SurfaceKey {
  return Object.prototype.hasOwnProperty.call(SURFACE_TYPES, value);
}

function parsePositive(value: string): number | null {
  if (!value.trim()) return null;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 && n <= MAX_DIMENSION ? n : null;
}

function parseNonNegativeInt(
  value: string,
  fallback = 0,
  max = MAX_COUNT,
): number | null {
  if (!value.trim()) return fallback;
  const n = Number(value);
  return Number.isInteger(n) && n >= 0 && n <= max ? n : null;
}

function parseNonNegative(value: string, fallback = 0): number | null {
  if (!value.trim()) return fallback;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 && n <= MAX_DIMENSION * MAX_DIMENSION
    ? n
    : null;
}

function parseCoats(value: string): 1 | 2 | null {
  const n = Number(value);
  return n === 1 || n === 2 ? (n as 1 | 2) : null;
}

function parseWaste(value: string): number | null {
  if (!value.trim()) return 0;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 && n <= 100 ? n : null;
}

function formatNumber(value: number, decimals = 2) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
  }).format(value);
}

function calculate(
  lengthRaw: string,
  widthRaw: string,
  heightRaw: string,
  roomCountRaw: string,
  includeCeilingRaw: string,
  doorsPerRoomRaw: string,
  windowsPerRoomRaw: string,
  additionalOpeningRaw: string,
  surfaceKey: SurfaceKey,
  coatsRaw: string,
  coverageRaw: string,
  wasteRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const length = parsePositive(lengthRaw);
  const width = parsePositive(widthRaw);
  const height = parsePositive(heightRaw);
  const roomCount = parseNonNegativeInt(roomCountRaw, 1, MAX_ROOMS);
  const includeCeiling = includeCeilingRaw === "1";
  const doorsPerRoom = parseNonNegativeInt(doorsPerRoomRaw, 0);
  const windowsPerRoom = parseNonNegativeInt(windowsPerRoomRaw, 0);
  const additionalPerRoom = parseNonNegative(additionalOpeningRaw, 0);
  const coats = parseCoats(coatsRaw);
  const coverage = parsePositive(coverageRaw);
  const waste = parseWaste(wasteRaw);

  if (length === null || width === null || height === null) {
    return {
      error: `Enter a room length, width, and height greater than zero and no greater than ${MAX_DIMENSION}.`,
    };
  }
  if (roomCount === null || roomCount < 1) {
    return { error: "Number of rooms must be between 1 and 20." };
  }
  if (doorsPerRoom === null) {
    return { error: "Enter a valid number of doors per room (0 to 100)." };
  }
  if (windowsPerRoom === null) {
    return { error: "Enter a valid number of windows per room (0 to 100)." };
  }
  if (additionalPerRoom === null) {
    return {
      error: "Enter a valid additional opening area of zero or greater.",
    };
  }
  if (coats === null) {
    return { error: "Choose 1 or 2 primer coats." };
  }
  if (coverage === null) {
    return { error: "Enter a valid primer coverage rate greater than zero." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }

  const perimeter = 2 * (length + width);
  const wallAreaPerRoom = perimeter * height;
  const grossWallArea = wallAreaPerRoom * roomCount;

  if (!Number.isFinite(grossWallArea) || grossWallArea <= 0) {
    return { error: "These dimensions are too large to calculate." };
  }

  const doorAreaUnit = unit === "imperial" ? DOOR_AREA_SQFT : DOOR_AREA_SQM;
  const windowAreaUnit = unit === "imperial" ? WINDOW_AREA_SQFT : WINDOW_AREA_SQM;

  const doorsArea = doorsPerRoom * doorAreaUnit * roomCount;
  const windowsArea = windowsPerRoom * windowAreaUnit * roomCount;
  const additionalArea = additionalPerRoom * roomCount;
  const totalDeductions = doorsArea + windowsArea + additionalArea;

  if (totalDeductions >= grossWallArea) {
    return {
      error: "Doors, windows, and openings add up to more than the wall area.",
    };
  }

  const netWallArea = grossWallArea - totalDeductions;
  const ceilingAreaPerRoom = length * width;
  const ceilingArea = includeCeiling ? ceilingAreaPerRoom * roomCount : 0;
  const totalSurfaceArea = netWallArea + ceilingArea;

  const primerArea = totalSurfaceArea * coats;
  const primerVolume = (primerArea / coverage) * (1 + waste / 100);

  const containerSize =
    unit === "imperial" ? CAN_SIZE_GALLONS : BUCKET_SIZE_LITERS;
  const containers = Math.ceil(primerVolume / containerSize);
  const containerLabel =
    unit === "imperial"
      ? `${CAN_SIZE_GALLONS}-US gal cans`
      : `${BUCKET_SIZE_LITERS}-liter buckets`;

  const areaLabel = unit === "imperial" ? "sq ft" : "sq m";
  const lengthUnit = unit === "imperial" ? "ft" : "m";
  const volumeLabel = unit === "imperial" ? "US gallons" : "liters";
  const coverageLabel =
    unit === "imperial" ? "sq ft/US gal" : "sq m/liter";
  const surface = SURFACE_TYPES[surfaceKey];

  const steps: string[] = [
    `Room perimeter: 2 × (${formatNumber(length)} ${lengthUnit} + ${formatNumber(width)} ${lengthUnit}) = ${formatNumber(perimeter)} ${lengthUnit}.`,
    `Gross wall area per room: ${formatNumber(perimeter)} × ${formatNumber(height)} = ${formatNumber(wallAreaPerRoom)} ${areaLabel}.`,
    `Total gross wall area for ${roomCount} room${roomCount === 1 ? "" : "s"}: ${formatNumber(grossWallArea)} ${areaLabel}.`,
    `Deductions — doors: ${formatNumber(doorsArea)} ${areaLabel}; windows: ${formatNumber(windowsArea)} ${areaLabel}; additional openings: ${formatNumber(additionalArea)} ${areaLabel}.`,
    `Net wall area: ${formatNumber(netWallArea)} ${areaLabel}.`,
  ];

  if (includeCeiling) {
    steps.push(
      `Ceiling area: ${formatNumber(ceilingAreaPerRoom)} × ${roomCount} = ${formatNumber(ceilingArea)} ${areaLabel}.`,
    );
  }
  steps.push(
    `Total primer surface: ${formatNumber(netWallArea)}${includeCeiling ? ` + ${formatNumber(ceilingArea)}` : ""} = ${formatNumber(totalSurfaceArea)} ${areaLabel}.`,
    `Surface type — ${surface.label}: coverage ${formatNumber(coverage, 2)} ${coverageLabel}.`,
    `Primer area with ${coats} coat${coats === 1 ? "" : "s"}: ${formatNumber(totalSurfaceArea)} × ${coats} = ${formatNumber(primerArea)} ${areaLabel}.`,
    `Primer volume: ${formatNumber(primerArea)} ÷ ${formatNumber(coverage, 2)} = ${formatNumber(primerArea / coverage, 3)} ${volumeLabel}.`,
    `With ${waste}% waste: ${formatNumber(primerVolume, 3)} ${volumeLabel} → ${containers} × ${containerLabel}.`,
  );

  return {
    result: {
      perimeter,
      grossWallArea,
      doorsArea,
      windowsArea,
      additionalArea,
      netWallArea,
      ceilingArea,
      totalSurfaceArea,
      primerArea,
      primerVolume,
      containers,
      containerLabel,
      surfaceLabel: surface.label,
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

export default function PrimerCalculatorClient({
  initialLength,
  initialWidth,
  initialHeight,
  initialRoomCount,
  initialIncludeCeiling,
  initialDoorsPerRoom,
  initialWindowsPerRoom,
  initialAdditionalOpening,
  initialSurface,
  initialCoats,
  initialCoverage,
  initialWaste,
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [length, setLength] = useState(initialLength);
  const [width, setWidth] = useState(initialWidth);
  const [height, setHeight] = useState(initialHeight);
  const [roomCount, setRoomCount] = useState(initialRoomCount || "1");
  const [includeCeiling, setIncludeCeiling] = useState<boolean>(
    initialIncludeCeiling === "1",
  );
  const [doorsPerRoom, setDoorsPerRoom] = useState(initialDoorsPerRoom || "1");
  const [windowsPerRoom, setWindowsPerRoom] = useState(
    initialWindowsPerRoom || "1",
  );
  const [additionalOpening, setAdditionalOpening] = useState(
    initialAdditionalOpening,
  );
  const [surfaceKey, setSurfaceKey] = useState<SurfaceKey>(
    isSurfaceKey(initialSurface) ? initialSurface : "sealed-drywall",
  );
  const [coats, setCoats] = useState<string>(initialCoats || "1");
  const [coverage, setCoverage] = useState(
    initialCoverage ||
      (initialUnit === "metric"
        ? String(SURFACE_TYPES["sealed-drywall"].coverageSqMPerL)
        : String(SURFACE_TYPES["sealed-drywall"].coverageSqFtPerGal)),
  );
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

  const isImperial = unit === "imperial";
  const areaUnit = isImperial ? "sq ft" : "sq m";
  const dimensionUnit = isImperial ? "feet" : "metres";
  const volumeLabel = isImperial ? "US gallons" : "liters";
  const coverageLabel = isImperial ? "sq ft / US gal" : "sq m / liter";

  const liveCalculation = useMemo(() => {
    if (!length.trim() || !width.trim() || !height.trim()) return null;
    const attempt = calculate(
      length,
      width,
      height,
      roomCount || "1",
      includeCeiling ? "1" : "0",
      doorsPerRoom || "0",
      windowsPerRoom || "0",
      additionalOpening || "0",
      surfaceKey,
      coats || "1",
      coverage,
      waste || "0",
      unit,
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    length,
    width,
    height,
    roomCount,
    includeCeiling,
    doorsPerRoom,
    windowsPerRoom,
    additionalOpening,
    surfaceKey,
    coats,
    coverage,
    waste,
    unit,
  ]);

  const [hasCalculated, setHasCalculated] = useState(
    Boolean(initialLength && initialWidth && initialHeight && liveCalculation),
  );
  const displayedResult = result ?? liveCalculation;

  function createShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    if (length.trim()) url.searchParams.set("l", length.trim());
    if (width.trim()) url.searchParams.set("w", width.trim());
    if (height.trim()) url.searchParams.set("h", height.trim());
    if (roomCount.trim()) url.searchParams.set("n", roomCount.trim());
    url.searchParams.set("ceil", includeCeiling ? "1" : "0");
    if (doorsPerRoom.trim()) url.searchParams.set("d", doorsPerRoom.trim());
    if (windowsPerRoom.trim())
      url.searchParams.set("win", windowsPerRoom.trim());
    if (additionalOpening.trim())
      url.searchParams.set("oa", additionalOpening.trim());
    url.searchParams.set("surf", surfaceKey);
    url.searchParams.set("coats", coats);
    url.searchParams.set("cov", coverage.trim());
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
      width,
      height,
      roomCount,
      includeCeiling ? "1" : "0",
      doorsPerRoom,
      windowsPerRoom,
      additionalOpening,
      surfaceKey,
      coats,
      coverage,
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
    setWidth("");
    setHeight("");
    setRoomCount("1");
    setIncludeCeiling(false);
    setDoorsPerRoom("1");
    setWindowsPerRoom("1");
    setAdditionalOpening("");
    setSurfaceKey("sealed-drywall");
    setCoats("1");
    setCoverage(
      unit === "metric"
        ? String(SURFACE_TYPES["sealed-drywall"].coverageSqMPerL)
        : String(SURFACE_TYPES["sealed-drywall"].coverageSqFtPerGal),
    );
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
    const lengthFactor = unit === "imperial" ? 0.3048 : 1 / 0.3048;
    const areaFactor = lengthFactor * lengthFactor;
    const coverageFactor =
      unit === "imperial"
        ? COVERAGE_CONVERSION_IMP_TO_MET
        : COVERAGE_CONVERSION_MET_TO_IMP;

    setLength((c) => convertValue(c, lengthFactor));
    setWidth((c) => convertValue(c, lengthFactor));
    setHeight((c) => convertValue(c, lengthFactor));
    setAdditionalOpening((c) => convertValue(c, areaFactor));
    setCoverage((c) => convertValue(c, coverageFactor));
    setUnit(nextUnit);
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
  }

  function handleSurfaceChange(nextSurface: SurfaceKey) {
    setSurfaceKey(nextSurface);
    setCoverage(
      String(
        unit === "metric"
          ? SURFACE_TYPES[nextSurface].coverageSqMPerL
          : SURFACE_TYPES[nextSurface].coverageSqFtPerGal,
      ),
    );
    setResult(null);
    setHasCalculated(false);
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
            Primer Calculator Inputs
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
              htmlFor={`${id}-surface`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Surface being primed
            </label>
            <select
              id={`${id}-surface`}
              value={surfaceKey}
              onChange={(e) => handleSurfaceChange(e.target.value as SurfaceKey)}
              className={inputClass}
            >
              {Object.entries(SURFACE_TYPES).map(([key, surf]) => (
                <option key={key} value={key}>
                  {surf.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              {SURFACE_TYPES[surfaceKey].description} — coverage updates
              automatically for this surface.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor={`${id}-length`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Room length ({dimensionUnit})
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
                onChange={(e) => {
                  setLength(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                  setCopied(false);
                }}
                placeholder={isImperial ? "e.g. 12" : "e.g. 3.6"}
                className={inputClass}
              />
            </div>
            <div>
              <label
                htmlFor={`${id}-width`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Room width ({dimensionUnit})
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
                onChange={(e) => {
                  setWidth(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                  setCopied(false);
                }}
                placeholder={isImperial ? "e.g. 10" : "e.g. 3"}
                className={inputClass}
              />
            </div>
          </div>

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
              onChange={(e) => {
                setHeight(e.target.value);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder={isImperial ? "e.g. 8" : "e.g. 2.4"}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor={`${id}-room-count`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Number of identical rooms
            </label>
            <input
              id={`${id}-room-count`}
              name="roomCount"
              type="number"
              min="1"
              max={MAX_ROOMS}
              step="1"
              inputMode="numeric"
              value={roomCount}
              onChange={(e) => {
                setRoomCount(e.target.value);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder="e.g. 1"
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor={`${id}-include-ceiling`}
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 hover:border-red-400"
            >
              <input
                id={`${id}-include-ceiling`}
                type="checkbox"
                checked={includeCeiling}
                onChange={(e) => {
                  setIncludeCeiling(e.target.checked);
                  setResult(null);
                  setHasCalculated(false);
                  setCopied(false);
                }}
                className="h-4 w-4 rounded border-slate-300 text-red-700 focus:ring-red-600"
              />
              Also prime ceilings
            </label>
          </div>

          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            aria-expanded={showAdvanced}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <span>Advanced Options (Openings, Coats, Waste &amp; Coverage)</span>
            <span className="text-slate-500">{showAdvanced ? "Hide" : "Show"}</span>
          </button>

          {showAdvanced && (
            <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor={`${id}-doors`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Doors per room
              </label>
              <input
                id={`${id}-doors`}
                name="doorsPerRoom"
                type="number"
                min="0"
                max={MAX_COUNT}
                step="1"
                inputMode="numeric"
                value={doorsPerRoom}
                onChange={(e) => {
                  setDoorsPerRoom(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                  setCopied(false);
                }}
                placeholder="e.g. 1"
                className={inputClass}
              />
            </div>
            <div>
              <label
                htmlFor={`${id}-windows`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Windows per room
              </label>
              <input
                id={`${id}-windows`}
                name="windowsPerRoom"
                type="number"
                min="0"
                max={MAX_COUNT}
                step="1"
                inputMode="numeric"
                value={windowsPerRoom}
                onChange={(e) => {
                  setWindowsPerRoom(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                  setCopied(false);
                }}
                placeholder="e.g. 2"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor={`${id}-additional-opening`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Additional opening area per room ({areaUnit})
            </label>
            <input
              id={`${id}-additional-opening`}
              name="additionalOpening"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={additionalOpening}
              onChange={(e) => {
                setAdditionalOpening(e.target.value);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder={isImperial ? "e.g. 24" : "e.g. 2.2"}
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor={`${id}-coats`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Primer coats
              </label>
              <select
                id={`${id}-coats`}
                value={coats}
                onChange={(e) => {
                  setCoats(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                }}
                className={inputClass}
              >
                <option value="1">1 coat (standard)</option>
                <option value="2">2 coats (bare / porous)</option>
              </select>
            </div>
            <div>
              <label
                htmlFor={`${id}-waste`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Waste / extra (%)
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
                onChange={(e) => {
                  setWaste(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                }}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor={`${id}-coverage`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Primer coverage rate ({coverageLabel})
            </label>
            <input
              id={`${id}-coverage`}
              name="coverage"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              required
              value={coverage}
              onChange={(e) => {
                setCoverage(e.target.value);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Auto-filled by surface type. Override if the product label states
              a different rate.
            </p>
          </div>

            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <LayoutGrid aria-hidden="true" className="h-5 w-5" />
            Calculate Primer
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
            Primer Calculation Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Total primer needed
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {formatNumber(displayedResult.primerVolume, 2)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {volumeLabel} — includes {waste}% waste
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Estimated containers
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(displayedResult.containers, 0)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {displayedResult.containerLabel} (rounded up)
                  </p>
                </div>
              </div>

              <p
                data-live-estimate={hasCalculated ? "submitted" : "auto"}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs leading-5 text-slate-600"
              >
                Typical planning estimate - always verify exact coverage on your primer label or TDS (1 US gal = 3.785 L).
              </p>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-900">
                  Surface details
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Surface type</dt>
                    <dd className="font-semibold text-slate-900">
                      {displayedResult.surfaceLabel}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Gross wall area ({roomCount} room
                      {roomCount === "1" ? "" : "s"})
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.grossWallArea)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Doors + windows + openings deducted
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      −
                      {formatNumber(
                        displayedResult.doorsArea +
                          displayedResult.windowsArea +
                          displayedResult.additionalArea,
                      )}{" "}
                      {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Net wall area</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.netWallArea)} {areaUnit}
                    </dd>
                  </div>
                  {displayedResult.ceilingArea > 0 && (
                    <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                      <dt className="text-slate-600">Ceiling area</dt>
                      <dd className="font-semibold text-slate-900">
                        {formatNumber(displayedResult.ceilingArea)} {areaUnit}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Total primer surface</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.totalSurfaceArea)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">Coverage rate used</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(Number(coverage), 2)} {coverageLabel}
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
                Estimate only. Primer coverage varies widely by surface type and
                product — bare wood, masonry, and new drywall absorb more
                primer than sealed or previously painted surfaces. Use the
                product label as your final guide. Primer selection also
                depends on the topcoat (latex over oil requires a bonding
                primer). Check compatibility before ordering.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <LayoutGrid
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your primer estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Choose a surface type, enter room dimensions, and calculate to
                see how much primer you need.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}