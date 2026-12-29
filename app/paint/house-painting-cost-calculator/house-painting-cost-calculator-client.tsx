// app/paint/house-painting-cost-calculator/house-painting-cost-calculator-client.tsx
"use client";

import { useId, useMemo, useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Home,
  RefreshCw,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";
type LaborMode = "flat" | "per_area";

type Props = {
  initialLength: string;
  initialWidth: string;
  initialHeight: string;
  initialRoomCount: string;
  initialDoorsPerRoom: string;
  initialWindowsPerRoom: string;
  initialCoats: string;
  initialCoverage: string;
  initialPaintPrice: string;
  initialIncludePrimer: string;
  initialPrimerPrice: string;
  initialSupplies: string;
  initialLaborMode?: string;
  initialLabor: string;
  initialWaste: string;
  initialUnit: string;
};

type Result = {
  perimeter: number;
  grossWallArea: number;
  openingsArea: number;
  netWallArea: number;
  paintArea: number;
  paintVolume: number;
  paintCans: number;
  paintCost: number;
  primerVolume: number;
  primerCans: number;
  primerCost: number;
  suppliesCost: number;
  laborCost: number;
  totalCost: number;
  costPerSqFt: number;
  costPerSqFtPaintOnly: number;
  includePrimer: boolean;
  containerLabel: string;
  currency: string;
  steps: string[];
};

const DOOR_AREA_SQFT = 21;
const DOOR_AREA_SQM = 1.95;
const WINDOW_AREA_SQFT = 15;
const WINDOW_AREA_SQM = 1.4;

const DEFAULT_COVERAGE_SQFT_PER_GAL = 350;
const DEFAULT_COVERAGE_SQM_PER_L = 8.6;
const DEFAULT_PRIMER_COVERAGE_SQFT_PER_GAL = 350;
const DEFAULT_PRIMER_COVERAGE_SQM_PER_L = 8.6;

const COVERAGE_CONVERSION_IMP_TO_MET = 0.02454;
const COVERAGE_CONVERSION_MET_TO_IMP = 40.746;

const CAN_SIZE_GALLONS = 1;
const BUCKET_SIZE_LITERS = 4;

const DEFAULT_PAINT_PRICE_USD_PER_GAL = 40;
const DEFAULT_PAINT_PRICE_USD_PER_4L = 40;
const DEFAULT_PRIMER_PRICE_USD_PER_GAL = 25;
const DEFAULT_PRIMER_PRICE_USD_PER_4L = 25;

const DEFAULT_HOUSE_ROOMS = "5";
const MAX_DIMENSION = 100000;
const MAX_COUNT = 100;
const MAX_ROOMS = 50;
const MAX_PRICE = 100000;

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

function parseNonNegative(
  value: string,
  fallback = 0,
  max = MAX_PRICE,
): number | null {
  if (!value.trim()) return fallback;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 && n <= max ? n : null;
}

function parseCoats(value: string): 1 | 2 | 3 | null {
  const n = Number(value);
  return n === 1 || n === 2 || n === 3 ? (n as 1 | 2 | 3) : null;
}

function parseWaste(value: string): number | null {
  if (!value.trim()) return 0;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 && n <= 100 ? n : null;
}

function formatCurrency(value: number, currency = "USD") {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    return `$${value.toFixed(2)}`;
  }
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
  doorsPerRoomRaw: string,
  windowsPerRoomRaw: string,
  coatsRaw: string,
  coverageRaw: string,
  paintPriceRaw: string,
  includePrimerRaw: string,
  primerPriceRaw: string,
  suppliesRaw: string,
  laborRaw: string,
  laborMode: LaborMode,
  wasteRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const length = parsePositive(lengthRaw);
  const width = parsePositive(widthRaw);
  const height = parsePositive(heightRaw);
  const roomCount = parseNonNegativeInt(roomCountRaw, 1, MAX_ROOMS);
  const doorsPerRoom = parseNonNegativeInt(doorsPerRoomRaw, 0);
  const windowsPerRoom = parseNonNegativeInt(windowsPerRoomRaw, 0);
  const coats = parseCoats(coatsRaw);
  const coverage = parsePositive(coverageRaw);
  const paintPrice = parseNonNegative(paintPriceRaw, 0);
  const includePrimer = includePrimerRaw === "1";
  const primerPrice = parseNonNegative(primerPriceRaw, 0);
  const supplies = parseNonNegative(suppliesRaw, 0);
  const laborInput = parseNonNegative(laborRaw, 0);
  const waste = parseWaste(wasteRaw);

  if (length === null || width === null || height === null) {
    return {
      error: `Enter an average room length, width, and height greater than zero and no greater than ${MAX_DIMENSION}.`,
    };
  }
  if (roomCount === null || roomCount < 1) {
    return { error: `Number of rooms must be between 1 and ${MAX_ROOMS}.` };
  }
  if (doorsPerRoom === null) {
    return { error: "Enter a valid number of doors per room (0 to 100)." };
  }
  if (windowsPerRoom === null) {
    return { error: "Enter a valid number of windows per room (0 to 100)." };
  }
  if (coats === null) {
    return { error: "Choose 1, 2, or 3 coats." };
  }
  if (coverage === null) {
    return { error: "Enter a valid paint coverage rate greater than zero." };
  }
  if (paintPrice === null) {
    return { error: "Enter a valid paint price per container." };
  }
  if (includePrimer && primerPrice === null) {
    return { error: "Enter a valid primer price per container." };
  }
  if (supplies === null) {
    return { error: "Enter a valid supplies cost (0 or greater)." };
  }
  if (laborInput === null) {
    return { error: "Enter a valid labor cost (0 or greater)." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }

  const safePrimerPrice = primerPrice ?? 0;

  const perimeter = 2 * (length + width);
  const wallAreaPerRoom = perimeter * height;
  const grossWallArea = wallAreaPerRoom * roomCount;

  if (!Number.isFinite(grossWallArea) || grossWallArea <= 0) {
    return { error: "These dimensions are too large to calculate." };
  }

  const doorAreaUnit = unit === "imperial" ? DOOR_AREA_SQFT : DOOR_AREA_SQM;
  const windowAreaUnit = unit === "imperial" ? WINDOW_AREA_SQFT : WINDOW_AREA_SQM;
  const openingsPerRoom =
    doorsPerRoom * doorAreaUnit + windowsPerRoom * windowAreaUnit;
  const openingsArea = openingsPerRoom * roomCount;

  if (openingsArea >= grossWallArea) {
    return {
      error:
        "Doors and windows add up to more than the wall area. Check your inputs.",
    };
  }

  const netWallArea = grossWallArea - openingsArea;
  const paintArea = netWallArea * coats;

  const paintVolumeBase = paintArea / coverage;
  const paintVolume = paintVolumeBase * (1 + waste / 100);

  const containerSize =
    unit === "imperial" ? CAN_SIZE_GALLONS : BUCKET_SIZE_LITERS;
  const paintCans = Math.ceil(paintVolume / containerSize);
  const paintCost = paintCans * paintPrice;

  const primerCoverage =
    unit === "imperial"
      ? DEFAULT_PRIMER_COVERAGE_SQFT_PER_GAL
      : DEFAULT_PRIMER_COVERAGE_SQM_PER_L;
  const primerVolumeBase = includePrimer ? netWallArea / primerCoverage : 0;
  const primerVolume = includePrimer ? primerVolumeBase * (1 + waste / 100) : 0;
  const primerCans = includePrimer
    ? Math.ceil(primerVolume / containerSize)
    : 0;
  const primerCost = includePrimer ? primerCans * safePrimerPrice : 0;

  const labor =
    laborMode === "per_area" ? laborInput * netWallArea : laborInput;

  const totalCost = paintCost + primerCost + supplies + labor;
  const costPerSqFt = netWallArea > 0 ? totalCost / netWallArea : 0;
  const costPerSqFtPaintOnly = netWallArea > 0 ? paintCost / netWallArea : 0;

  const containerLabel =
    unit === "imperial"
      ? `${CAN_SIZE_GALLONS}-gallon cans`
      : `${BUCKET_SIZE_LITERS}-liter buckets`;

  const areaLabel = unit === "imperial" ? "sq ft" : "sq m";
  const lengthUnit = unit === "imperial" ? "ft" : "m";
  const volumeLabel = unit === "imperial" ? "gallons" : "liters";
  const coverageLabel = unit === "imperial" ? "sq ft/gallon" : "sq m/liter";

  const steps: string[] = [
    `Average room perimeter: 2 × (${formatNumber(length)} ${lengthUnit} + ${formatNumber(width)} ${lengthUnit}) = ${formatNumber(perimeter)} ${lengthUnit}.`,
    `Gross house wall area: ${formatNumber(perimeter)} × ${formatNumber(height)} × ${roomCount} room${roomCount === 1 ? "" : "s"} = ${formatNumber(grossWallArea)} ${areaLabel}.`,
    `Openings deducted: ${formatNumber(openingsArea)} ${areaLabel} → net paintable wall area ${formatNumber(netWallArea)} ${areaLabel}.`,
    `Total paint area (${coats} coat${coats === 1 ? "" : "s"}): ${formatNumber(paintArea)} ${areaLabel}.`,
    `Paint volume: ${formatNumber(paintArea)} ÷ ${formatNumber(coverage, 2)} ${coverageLabel} × (1 + ${waste}% waste) = ${formatNumber(paintVolume, 3)} ${volumeLabel}.`,
    `Paint containers: ${paintCans} × ${containerLabel} → paint cost ${formatCurrency(paintCost)} (at ${formatCurrency(paintPrice)}/container).`,
  ];

  if (includePrimer) {
    steps.push(
      `Primer volume (1 coat at ${formatNumber(primerCoverage, 2)} ${coverageLabel}): ${formatNumber(netWallArea)} ÷ ${formatNumber(primerCoverage, 2)} × (1 + ${waste}% waste) = ${formatNumber(primerVolume, 3)} ${volumeLabel}.`,
      `Primer containers: ${primerCans} → primer cost ${formatCurrency(primerCost)} (at ${formatCurrency(safePrimerPrice)}/container).`,
    );
  }

  if (supplies > 0) steps.push(`Supplies: ${formatCurrency(supplies)}.`);
  if (labor > 0) {
    steps.push(
      laborMode === "per_area"
        ? `Labor (${formatCurrency(laborInput)}/${areaLabel} × ${formatNumber(netWallArea)} ${areaLabel}): ${formatCurrency(labor)}.`
        : `Labor: ${formatCurrency(labor)}.`,
    );
  }
  steps.push(
    `Total house painting cost: ${formatCurrency(totalCost)} = ${formatCurrency(costPerSqFt)} per ${areaLabel}.`,
  );

  return {
    result: {
      perimeter,
      grossWallArea,
      openingsArea,
      netWallArea,
      paintArea,
      paintVolume,
      paintCans,
      paintCost,
      primerVolume,
      primerCans,
      primerCost,
      suppliesCost: supplies,
      laborCost: labor,
      totalCost,
      costPerSqFt,
      costPerSqFtPaintOnly,
      includePrimer,
      containerLabel,
      currency: "USD",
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

export default function HousePaintingCostCalculatorClient({
  initialLength,
  initialWidth,
  initialHeight,
  initialRoomCount,
  initialDoorsPerRoom,
  initialWindowsPerRoom,
  initialCoats,
  initialCoverage,
  initialPaintPrice,
  initialIncludePrimer,
  initialPrimerPrice,
  initialSupplies,
  initialLaborMode,
  initialLabor,
  initialWaste,
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [length, setLength] = useState(initialLength);
  const [width, setWidth] = useState(initialWidth);
  const [height, setHeight] = useState(initialHeight);
  const [roomCount, setRoomCount] = useState(
    initialRoomCount || DEFAULT_HOUSE_ROOMS,
  );
  const [doorsPerRoom, setDoorsPerRoom] = useState(initialDoorsPerRoom || "1");
  const [windowsPerRoom, setWindowsPerRoom] = useState(
    initialWindowsPerRoom || "2",
  );
  const [coats, setCoats] = useState<string>(initialCoats || "2");
  const [coverage, setCoverage] = useState(
    initialCoverage ||
      (initialUnit === "metric"
        ? String(DEFAULT_COVERAGE_SQM_PER_L)
        : String(DEFAULT_COVERAGE_SQFT_PER_GAL)),
  );
  const [paintPrice, setPaintPrice] = useState(
    initialPaintPrice ||
      (initialUnit === "metric"
        ? String(DEFAULT_PAINT_PRICE_USD_PER_4L)
        : String(DEFAULT_PAINT_PRICE_USD_PER_GAL)),
  );
  const [includePrimer, setIncludePrimer] = useState<boolean>(
    initialIncludePrimer === "1",
  );
  const [primerPrice, setPrimerPrice] = useState(
    initialPrimerPrice ||
      (initialUnit === "metric"
        ? String(DEFAULT_PRIMER_PRICE_USD_PER_4L)
        : String(DEFAULT_PRIMER_PRICE_USD_PER_GAL)),
  );
  const [supplies, setSupplies] = useState(initialSupplies);
  const [laborMode, setLaborMode] = useState<LaborMode>(
    initialLaborMode === "per_area" ? "per_area" : "flat",
  );
  const [labor, setLabor] = useState(initialLabor);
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
  const volumeLabel = isImperial ? "gallons" : "liters";
  const coverageLabel = isImperial ? "sq ft / gallon" : "sq m / liter";
  const containerPriceLabel = isImperial ? "per 1-gal can" : "per 4-L bucket";

  const initialCalculation = useMemo(() => {
    if (!initialLength || !initialWidth || !initialHeight) return null;
    const attempt = calculate(
      initialLength,
      initialWidth,
      initialHeight,
      initialRoomCount || DEFAULT_HOUSE_ROOMS,
      initialDoorsPerRoom || "1",
      initialWindowsPerRoom || "2",
      initialCoats || "2",
      initialCoverage ||
        (initialUnit === "metric"
          ? String(DEFAULT_COVERAGE_SQM_PER_L)
          : String(DEFAULT_COVERAGE_SQFT_PER_GAL)),
      initialPaintPrice ||
        (initialUnit === "metric"
          ? String(DEFAULT_PAINT_PRICE_USD_PER_4L)
          : String(DEFAULT_PAINT_PRICE_USD_PER_GAL)),
      initialIncludePrimer || "0",
      initialPrimerPrice ||
        (initialUnit === "metric"
          ? String(DEFAULT_PRIMER_PRICE_USD_PER_4L)
          : String(DEFAULT_PRIMER_PRICE_USD_PER_GAL)),
      initialSupplies || "0",
      initialLabor || "0",
      initialLaborMode === "per_area" ? "per_area" : "flat",
      initialWaste || "10",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialLength,
    initialWidth,
    initialHeight,
    initialRoomCount,
    initialDoorsPerRoom,
    initialWindowsPerRoom,
    initialCoats,
    initialCoverage,
    initialPaintPrice,
    initialIncludePrimer,
    initialPrimerPrice,
    initialSupplies,
    initialLaborMode,
    initialLabor,
    initialWaste,
    initialUnit,
  ]);

  const [hasCalculated, setHasCalculated] = useState(
    Boolean(initialLength && initialWidth && initialHeight && initialCalculation),
  );
  const displayedResult = result ?? (hasCalculated ? initialCalculation : null);

  function createShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    if (length.trim()) url.searchParams.set("l", length.trim());
    if (width.trim()) url.searchParams.set("w", width.trim());
    if (height.trim()) url.searchParams.set("h", height.trim());
    if (roomCount.trim()) url.searchParams.set("n", roomCount.trim());
    if (doorsPerRoom.trim()) url.searchParams.set("d", doorsPerRoom.trim());
    if (windowsPerRoom.trim())
      url.searchParams.set("win", windowsPerRoom.trim());
    url.searchParams.set("coats", coats);
    url.searchParams.set("cov", coverage.trim());
    url.searchParams.set("pprice", paintPrice.trim());
    url.searchParams.set("pinc", includePrimer ? "1" : "0");
    if (includePrimer) url.searchParams.set("pprprice", primerPrice.trim());
    if (supplies.trim()) url.searchParams.set("sup", supplies.trim());
    if (labor.trim()) {
      url.searchParams.set("lmode", laborMode);
      url.searchParams.set("lab", labor.trim());
    }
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
      doorsPerRoom,
      windowsPerRoom,
      coats,
      coverage,
      paintPrice,
      includePrimer ? "1" : "0",
      primerPrice,
      supplies,
      labor,
      laborMode,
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
    setRoomCount(DEFAULT_HOUSE_ROOMS);
    setDoorsPerRoom("1");
    setWindowsPerRoom("2");
    setCoats("2");
    setCoverage(
      unit === "metric"
        ? String(DEFAULT_COVERAGE_SQM_PER_L)
        : String(DEFAULT_COVERAGE_SQFT_PER_GAL),
    );
    setPaintPrice(
      unit === "metric"
        ? String(DEFAULT_PAINT_PRICE_USD_PER_4L)
        : String(DEFAULT_PAINT_PRICE_USD_PER_GAL),
    );
    setIncludePrimer(false);
    setPrimerPrice(
      unit === "metric"
        ? String(DEFAULT_PRIMER_PRICE_USD_PER_4L)
        : String(DEFAULT_PRIMER_PRICE_USD_PER_GAL),
    );
    setSupplies("");
    setLaborMode("flat");
    setLabor("");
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
    const coverageFactor =
      unit === "imperial"
        ? COVERAGE_CONVERSION_IMP_TO_MET
        : COVERAGE_CONVERSION_MET_TO_IMP;

    setLength((c) => convertValue(c, lengthFactor));
    setWidth((c) => convertValue(c, lengthFactor));
    setHeight((c) => convertValue(c, lengthFactor));
    setCoverage((c) => convertValue(c, coverageFactor));
    setUnit(nextUnit);
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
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
            <Home aria-hidden="true" className="h-5 w-5 text-red-700" />
            House Painting Cost Inputs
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

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor={`${id}-length`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Avg. room length ({dimensionUnit})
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
                placeholder={isImperial ? "e.g. 14" : "e.g. 4.2"}
                className={inputClass}
              />
            </div>
            <div>
              <label
                htmlFor={`${id}-width`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Avg. room width ({dimensionUnit})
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
                placeholder={isImperial ? "e.g. 12" : "e.g. 3.6"}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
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
                Number of rooms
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
                placeholder="e.g. 5"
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
            <span>Advanced Options (Openings, Costs, Primer &amp; Waste)</span>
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
              htmlFor={`${id}-coats`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Number of paint coats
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
              <option value="1">1 coat</option>
              <option value="2">2 coats (standard)</option>
              <option value="3">3 coats</option>
            </select>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-3">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-600">
              Paint product and pricing
            </p>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor={`${id}-coverage`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Coverage ({coverageLabel})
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
                  placeholder={
                    isImperial
                      ? String(DEFAULT_COVERAGE_SQFT_PER_GAL)
                      : String(DEFAULT_COVERAGE_SQM_PER_L)
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor={`${id}-paint-price`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Price {containerPriceLabel} ($)
                </label>
                <input
                  id={`${id}-paint-price`}
                  name="paintPrice"
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  required
                  value={paintPrice}
                  onChange={(e) => {
                    setPaintPrice(e.target.value);
                    setResult(null);
                    setHasCalculated(false);
                    setCopied(false);
                  }}
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-3">
            <label
              htmlFor={`${id}-include-primer`}
              className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-800"
            >
              <input
                id={`${id}-include-primer`}
                type="checkbox"
                checked={includePrimer}
                onChange={(e) => {
                  setIncludePrimer(e.target.checked);
                  setResult(null);
                  setHasCalculated(false);
                  setCopied(false);
                }}
                className="h-4 w-4 rounded border-slate-300 text-red-700 focus:ring-red-600"
              />
              Include primer cost
            </label>
            {includePrimer && (
              <div className="mt-3">
                <label
                  htmlFor={`${id}-primer-price`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Primer price {containerPriceLabel} ($)
                </label>
                <input
                  id={`${id}-primer-price`}
                  name="primerPrice"
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  value={primerPrice}
                  onChange={(e) => {
                    setPrimerPrice(e.target.value);
                    setResult(null);
                    setHasCalculated(false);
                    setCopied(false);
                  }}
                  className={inputClass}
                />
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Assumes 1 coat of primer at 350 sq ft/gal coverage.
                </p>
              </div>
            )}
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-3">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-600">
              Additional house costs &amp; labor
            </p>

            <div className="space-y-3">
              <div>
                <label
                  htmlFor={`${id}-supplies`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Supplies ($)
                </label>
                <input
                  id={`${id}-supplies`}
                  name="supplies"
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  value={supplies}
                  onChange={(e) => {
                    setSupplies(e.target.value);
                    setResult(null);
                    setHasCalculated(false);
                    setCopied(false);
                  }}
                  placeholder="e.g. 200"
                  className={inputClass}
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor={`${id}-labor`}
                    className="text-sm font-semibold text-slate-800"
                  >
                    {laborMode === "flat"
                      ? "Total contractor bid ($)"
                      : `Labor rate ($ / ${areaUnit})`}
                  </label>
                  <select
                    aria-label="Labor calculation mode"
                    value={laborMode}
                    onChange={(e) => {
                      setLaborMode(e.target.value as LaborMode);
                      setResult(null);
                      setHasCalculated(false);
                    }}
                    className="rounded border border-slate-300 bg-white px-2 py-0.5 text-xs font-semibold text-slate-700"
                  >
                    <option value="flat">Flat bid ($)</option>
                    <option value="per_area">Per {areaUnit}</option>
                  </select>
                </div>
                <input
                  id={`${id}-labor`}
                  name="labor"
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  value={labor}
                  onChange={(e) => {
                    setLabor(e.target.value);
                    setResult(null);
                    setHasCalculated(false);
                    setCopied(false);
                  }}
                  placeholder={laborMode === "flat" ? "e.g. 3500" : "e.g. 2.50"}
                  className={inputClass}
                />
              </div>
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-500">
              Supplies include rollers, brushes, tape, drop cloths, and caulk.
              Enter painter labor as a flat bid or per {areaUnit} ($2–$6/sq ft
              typical).
            </p>
          </div>

          <div>
            <label
              htmlFor={`${id}-waste`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Waste / extra paint (%)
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
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <Home aria-hidden="true" className="h-5 w-5" />
            Calculate House Painting Cost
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
            House Painting Cost Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              {/* Hero total */}
              <div className="rounded-xl border border-red-200 bg-gradient-to-br from-red-50 to-red-100 p-5 text-center">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Estimated whole-house painting cost
                </p>
                <p className="mt-1 text-4xl font-extrabold text-red-950">
                  {formatCurrency(displayedResult.totalCost)}
                </p>
                <p className="mt-2 text-xs text-slate-600">
                  {formatCurrency(displayedResult.costPerSqFt)} per {areaUnit} ·{" "}
                  {formatNumber(displayedResult.netWallArea)} {areaUnit} net wall
                  area
                </p>
              </div>

              {/* Cost breakdown */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-3 text-sm font-bold text-slate-900">
                  Cost breakdown
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="flex items-center gap-2 text-slate-700">
                      <span className="inline-block h-2 w-2 rounded-full bg-red-700" />
                      Paint
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatCurrency(displayedResult.paintCost)}
                      <span className="ml-1 text-xs text-slate-500">
                        ({displayedResult.paintCans} × {containerPriceLabel})
                      </span>
                    </dd>
                  </div>
                  {displayedResult.includePrimer && (
                    <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-2">
                      <dt className="flex items-center gap-2 text-slate-700">
                        <span className="inline-block h-2 w-2 rounded-full bg-amber-500" />
                        Primer
                      </dt>
                      <dd className="font-semibold text-slate-900">
                        {formatCurrency(displayedResult.primerCost)}
                        <span className="ml-1 text-xs text-slate-500">
                          ({displayedResult.primerCans} × {containerPriceLabel})
                        </span>
                      </dd>
                    </div>
                  )}
                  {displayedResult.suppliesCost > 0 && (
                    <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-2">
                      <dt className="flex items-center gap-2 text-slate-700">
                        <span className="inline-block h-2 w-2 rounded-full bg-sky-500" />
                        Supplies
                      </dt>
                      <dd className="font-semibold text-slate-900">
                        {formatCurrency(displayedResult.suppliesCost)}
                      </dd>
                    </div>
                  )}
                  {displayedResult.laborCost > 0 && (
                    <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-2">
                      <dt className="flex items-center gap-2 text-slate-700">
                        <span className="inline-block h-2 w-2 rounded-full bg-purple-500" />
                        Labor
                      </dt>
                      <dd className="font-semibold text-slate-900">
                        {formatCurrency(displayedResult.laborCost)}
                      </dd>
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <dt className="font-bold text-slate-900">Total</dt>
                    <dd className="text-lg font-extrabold text-red-950">
                      {formatCurrency(displayedResult.totalCost)}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Paint quantity summary */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-900">
                  House paint quantity summary
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Net wall area</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.netWallArea)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Total paint area ({coats} coat{coats === "1" ? "" : "s"})
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.paintArea)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Paint volume needed</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.paintVolume, 3)}{" "}
                      {volumeLabel}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Paint containers to buy</dt>
                    <dd className="font-semibold text-slate-900">
                      {displayedResult.paintCans} ×{" "}
                      {displayedResult.containerLabel}
                    </dd>
                  </div>
                  {displayedResult.includePrimer && (
                    <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                      <dt className="text-slate-600">Primer containers</dt>
                      <dd className="font-semibold text-slate-900">
                        {displayedResult.primerCans} ×{" "}
                        {displayedResult.containerLabel}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">
                      Paint-only cost per {areaUnit}
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatCurrency(displayedResult.costPerSqFtPaintOnly)}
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
                Estimate only. Whole-house painting prices vary by region, ceiling
                height, trim and cabinet work, and siding condition. Budget
                interior paints run $20–30/gal, mid-grade $35–55/gal, and
                premium $60–90/gal (exterior runs 20–30% higher). Confirm
                material quantities and contractor bids before starting.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Home
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your house painting cost estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter average room dimensions, number of rooms, paint price, and
                labor or supply costs to estimate your whole-house budget.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}