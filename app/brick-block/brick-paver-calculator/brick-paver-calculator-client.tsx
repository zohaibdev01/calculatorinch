// app/brick-block/brick-paver-calculator/brick-paver-calculator-client.tsx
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
  Layers,
  RefreshCw,
  Ruler,
  Truck,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";

type PaverSize =
  | "4x8"
  | "6x6"
  | "6x9"
  | "8x8"
  | "12x12"
  | "12x18"
  | "16x16"
  | "custom";

type Pattern =
  | "running"
  | "stack"
  | "basketweave"
  | "herringbone90"
  | "herringbone45"
  | "diagonal";

type Props = {
  initialLength: string;
  initialWidth: string;
  initialPaverSize: string;
  initialCustomLength: string;
  initialCustomWidth: string;
  initialPattern: string;
  initialBaseDepth: string;
  initialSandDepth: string;
  initialJoint: string;
  initialWaste: string;
  initialUnit: string;
};

type Result = {
  areaSqFt: number;
  paverSqFt: number;
  paversPerSqFt: number;
  basePavers: number;
  totalPavers: number;
  pallets: number;
  baseDepthIn: number;
  sandDepthIn: number;
  baseCubicYards: number;
  baseTons: number;
  sandCubicYards: number;
  sandTons: number;
  polymericBags: number;
  edgeRestraintFt: number;
  edgeSpikes: number;
  steps: string[];
};

const PAVER_SIZES: Record<
  Exclude<PaverSize, "custom">,
  { label: string; lengthIn: number; widthIn: number; coverageSqFt: number }
> = {
  "4x8": {
    label: "4 × 8 in (standard brick paver)",
    lengthIn: 8,
    widthIn: 4,
    coverageSqFt: 32 / 144,
  },
  "6x6": { label: "6 × 6 in", lengthIn: 6, widthIn: 6, coverageSqFt: 36 / 144 },
  "6x9": { label: "6 × 9 in", lengthIn: 9, widthIn: 6, coverageSqFt: 54 / 144 },
  "8x8": { label: "8 × 8 in", lengthIn: 8, widthIn: 8, coverageSqFt: 64 / 144 },
  "12x12": {
    label: "12 × 12 in",
    lengthIn: 12,
    widthIn: 12,
    coverageSqFt: 144 / 144,
  },
  "12x18": {
    label: "12 × 18 in",
    lengthIn: 18,
    widthIn: 12,
    coverageSqFt: 216 / 144,
  },
  "16x16": {
    label: "16 × 16 in",
    lengthIn: 16,
    widthIn: 16,
    coverageSqFt: 256 / 144,
  },
};

const PATTERNS: Record<
  Pattern,
  { label: string; defaultWaste: number; description: string }
> = {
  running: {
    label: "Running bond (brick offset)",
    defaultWaste: 5,
    description: "Simple offset rows. Straight edge cuts only — lowest waste.",
  },
  stack: {
    label: "Stack bond (grid)",
    defaultWaste: 5,
    description: "Aligned grid. Straight cuts. Clean modern look.",
  },
  basketweave: {
    label: "Basketweave",
    defaultWaste: 8,
    description: "Pairs of pavers alternating horizontal and vertical.",
  },
  herringbone90: {
    label: "Herringbone (90°)",
    defaultWaste: 10,
    description: "Interlocking L-pattern. Strong under load; more edge cuts.",
  },
  herringbone45: {
    label: "Herringbone (45°)",
    defaultWaste: 15,
    description: "Diagonal interlock. Highest strength; most cutting.",
  },
  diagonal: {
    label: "Diagonal / diamond",
    defaultWaste: 15,
    description: "Pavers set at 45° to the edge. Many triangular cuts.",
  },
};

const BASE_DENSITY_TONS_PER_YD3 = 1.4;
const SAND_DENSITY_TONS_PER_YD3 = 1.35;
const COMPACTION_FACTOR = 1.15;
const POLYMERIC_COVERAGE_SQFT_PER_BAG = 50;
const EDGE_SPIKE_SPACING_FT = 2;
const MAX_DIMENSION = 100000;
const SQFT_PER_SQM = 10.7639104167;
const MM_PER_IN = 25.4;

function isPaverSize(value: string): value is Exclude<PaverSize, "custom"> {
  return Object.prototype.hasOwnProperty.call(PAVER_SIZES, value);
}

function isPattern(value: string): value is Pattern {
  return Object.prototype.hasOwnProperty.call(PATTERNS, value);
}

function parsePositive(value: string, max = MAX_DIMENSION): number | null {
  if (!value.trim()) return null;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 && n <= max ? n : null;
}

function parseNonNegative(value: string, max = 1000): number | null {
  if (!value.trim()) return 0;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 && n <= max ? n : null;
}

function formatNumber(value: number, decimals = 2) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
  }).format(value);
}

function calculate(
  lengthRaw: string,
  widthRaw: string,
  paverSize: PaverSize,
  customLengthRaw: string,
  customWidthRaw: string,
  pattern: Pattern,
  baseDepthRaw: string,
  sandDepthRaw: string,
  jointRaw: string,
  wasteRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const length = parsePositive(lengthRaw);
  const width = parsePositive(widthRaw);
  const baseDepthInput = parsePositive(
    baseDepthRaw,
    unit === "imperial" ? 36 : 900,
  );
  const sandDepthInput = parsePositive(
    sandDepthRaw,
    unit === "imperial" ? 12 : 300,
  );
  const jointInput = parsePositive(jointRaw, unit === "imperial" ? 2 : 50);
  const waste = parseNonNegative(wasteRaw, 100);

  if (length === null || width === null) {
    return {
      error: `Enter project length and width greater than zero (max ${MAX_DIMENSION}).`,
    };
  }
  if (baseDepthInput === null) {
    return { error: "Enter a valid base depth (0–36 in / 0–900 mm)." };
  }
  if (sandDepthInput === null) {
    return { error: "Enter a valid bedding sand depth (0–12 in / 0–300 mm)." };
  }
  if (jointInput === null) {
    return { error: "Enter a valid joint width (e.g., 0.125 in or 3 mm)." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }

  let paverLengthIn: number;
  let paverWidthIn: number;
  if (paverSize === "custom") {
    const cl = parsePositive(customLengthRaw, 120);
    const cw = parsePositive(customWidthRaw, 120);
    if (cl === null || cw === null) {
      return {
        error: "Enter custom paver length and width (inches, max 120).",
      };
    }
    paverLengthIn = cl;
    paverWidthIn = cw;
  } else {
    paverLengthIn = PAVER_SIZES[paverSize].lengthIn;
    paverWidthIn = PAVER_SIZES[paverSize].widthIn;
  }

  // Normalize depths and joints to inches, project dimensions to feet
  const baseDepthIn =
    unit === "imperial" ? baseDepthInput : baseDepthInput / MM_PER_IN;
  const sandDepthIn =
    unit === "imperial" ? sandDepthInput : sandDepthInput / MM_PER_IN;
  const jointIn = unit === "imperial" ? jointInput : jointInput / MM_PER_IN;

  const lengthFt = unit === "imperial" ? length : length * 3.28084;
  const widthFt = unit === "imperial" ? width : width * 3.28084;
  const areaSqFt = lengthFt * widthFt;

  if (!Number.isFinite(areaSqFt) || areaSqFt <= 0) {
    return { error: "These dimensions are too large to calculate." };
  }

  // Paver face area including joint (inches)
  const nominalLengthIn = paverLengthIn + jointIn;
  const nominalWidthIn = paverWidthIn + jointIn;
  const nominalAreaSqIn = nominalLengthIn * nominalWidthIn;
  const paverSqFt = nominalAreaSqIn / 144;
  const paversPerSqFt = 1 / paverSqFt;

  const basePavers = areaSqFt * paversPerSqFt;
  const totalPavers = Math.ceil(basePavers * (1 + waste / 100));

  // Pallet estimate: ~120 sq ft per pallet working average
  const palletCoverageSqFt = 120;
  const pallets = Math.ceil((totalPavers * paverSqFt) / palletCoverageSqFt);

  // Base gravel: cubic yards = area × depth_in / 324, × compaction factor
  const baseCubicYardsRaw = (areaSqFt * baseDepthIn) / 324;
  const baseCubicYards = baseCubicYardsRaw * COMPACTION_FACTOR;
  const baseTons = baseCubicYards * BASE_DENSITY_TONS_PER_YD3;

  // Bedding sand: screeded loose (no compaction factor)
  const sandCubicYards = (areaSqFt * sandDepthIn) / 324;
  const sandTons = sandCubicYards * SAND_DENSITY_TONS_PER_YD3;

  // Polymeric joint sand
  const polymericBags = Math.ceil(areaSqFt / POLYMERIC_COVERAGE_SQFT_PER_BAG);

  // Edge restraint: perimeter + 5% for corners/cuts
  const perimeterFt = 2 * (lengthFt + widthFt);
  const edgeRestraintFt = Math.ceil(perimeterFt * 1.05);
  const edgeSpikes = Math.ceil(perimeterFt / EDGE_SPIKE_SPACING_FT);

  const areaDisplay =
    unit === "imperial" ? areaSqFt : areaSqFt / SQFT_PER_SQM;
  const areaUnit = unit === "imperial" ? "sq ft" : "sq m";
  const baseUnitLabel = unit === "imperial" ? "cu yd" : "cu m";
  const baseVolDisplay =
    unit === "imperial" ? baseCubicYards : baseCubicYards * 0.764555;
  const sandVolDisplay =
    unit === "imperial" ? sandCubicYards : sandCubicYards * 0.764555;
  const baseTonsDisplay =
    unit === "imperial" ? baseTons : baseTons * 0.907185;
  const sandTonsDisplay =
    unit === "imperial" ? sandTons : sandTons * 0.907185;

  const baseDepthDisplay =
    unit === "imperial"
      ? `${formatNumber(baseDepthIn, 2)}"`
      : `${formatNumber(baseDepthInput, 0)} mm`;
  const sandDepthDisplay =
    unit === "imperial"
      ? `${formatNumber(sandDepthIn, 2)}"`
      : `${formatNumber(sandDepthInput, 0)} mm`;
  const edgeDisplay =
    unit === "imperial"
      ? `${edgeRestraintFt} linear ft`
      : `${formatNumber(edgeRestraintFt * 0.3048, 1)} m`;

  const steps: string[] = [
    `Project area: ${formatNumber(length)} ${unit === "imperial" ? "ft" : "m"} × ${formatNumber(width)} ${unit === "imperial" ? "ft" : "m"} = ${formatNumber(areaDisplay)} ${areaUnit}.`,
    `Paver coverage (with ${formatNumber(jointIn, 3)}" joint): (${paverLengthIn} + ${formatNumber(jointIn, 3)}) × (${paverWidthIn} + ${formatNumber(jointIn, 3)}) = ${formatNumber(nominalAreaSqIn)} sq in = ${formatNumber(paverSqFt, 3)} sq ft per paver.`,
    `Pavers per sq ft: 1 ÷ ${formatNumber(paverSqFt, 3)} = ${formatNumber(paversPerSqFt, 2)} (${formatNumber(paversPerSqFt * SQFT_PER_SQM, 2)} per sq m).`,
    `Base paver count: ${formatNumber(areaSqFt)} sq ft × ${formatNumber(paversPerSqFt, 2)} = ${formatNumber(basePavers, 0)} pavers.`,
    `Waste allowance for ${PATTERNS[pattern].label}: ${waste}%.`,
    `Total pavers to order: ${totalPavers} (≈ ${pallets} pallet${pallets === 1 ? "" : "s"} at ~120 sq ft/pallet).`,
    `Base gravel (${baseDepthDisplay} compacted, ×${COMPACTION_FACTOR} compaction): ${formatNumber(baseVolDisplay)} ${baseUnitLabel} (~${formatNumber(baseTonsDisplay, 1)} ${unit === "imperial" ? "tons" : "metric tons"}).`,
    `Bedding sand (${sandDepthDisplay} screeded loose): ${formatNumber(sandVolDisplay)} ${baseUnitLabel} (~${formatNumber(sandTonsDisplay, 1)} ${unit === "imperial" ? "tons" : "metric tons"}).`,
    `Polymeric joint sand: ${polymericBags} bag${polymericBags === 1 ? "" : "s"} (50 sq ft / 4.6 sq m per bag assumption).`,
    `Edge restraint: perimeter × 1.05 = ${edgeDisplay}, with ~${edgeSpikes} spikes at 2 ft (0.6 m) spacing.`,
  ];

  return {
    result: {
      areaSqFt,
      paverSqFt,
      paversPerSqFt,
      basePavers,
      totalPavers,
      pallets,
      baseDepthIn,
      sandDepthIn,
      baseCubicYards,
      baseTons,
      sandCubicYards,
      sandTons,
      polymericBags,
      edgeRestraintFt,
      edgeSpikes,
      steps,
    },
  };
}

function convertValue(value: string, factor: number, decimals = 4) {
  if (!value.trim()) return "";
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return "";
  return Number((parsed * factor).toFixed(decimals)).toString();
}

export default function BrickPaverCalculatorClient({
  initialLength,
  initialWidth,
  initialPaverSize,
  initialCustomLength,
  initialCustomWidth,
  initialPattern,
  initialBaseDepth,
  initialSandDepth,
  initialJoint,
  initialWaste,
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const startUnit: UnitSystem =
    initialUnit === "metric" ? "metric" : "imperial";

  const [length, setLength] = useState(initialLength);
  const [width, setWidth] = useState(initialWidth);
  const [paverSize, setPaverSize] = useState<PaverSize>(
    isPaverSize(initialPaverSize) ? initialPaverSize : "4x8",
  );
  const [customLength, setCustomLength] = useState(initialCustomLength);
  const [customWidth, setCustomWidth] = useState(initialCustomWidth);
  const [pattern, setPattern] = useState<Pattern>(
    isPattern(initialPattern) ? initialPattern : "running",
  );
  const [baseDepth, setBaseDepth] = useState(
    initialBaseDepth || (startUnit === "metric" ? "100" : "4"),
  );
  const [sandDepth, setSandDepth] = useState(
    initialSandDepth || (startUnit === "metric" ? "25" : "1"),
  );
  const [joint, setJoint] = useState(
    initialJoint || (startUnit === "metric" ? "3" : "0.125"),
  );
  const [waste, setWaste] = useState(
    initialWaste || String(PATTERNS["running"].defaultWaste),
  );
  const [unit, setUnit] = useState<UnitSystem>(startUnit);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100";

  const dimensionUnit = unit === "imperial" ? "feet" : "metres";
  const jointUnit = unit === "imperial" ? "inches" : "mm";
  const baseDepthUnit = unit === "imperial" ? "inches" : "mm";

  const initialCalculation = useMemo(() => {
    if (!initialLength || !initialWidth) return null;
    const attempt = calculate(
      initialLength,
      initialWidth,
      isPaverSize(initialPaverSize) ? initialPaverSize : "4x8",
      initialCustomLength,
      initialCustomWidth,
      isPattern(initialPattern) ? initialPattern : "running",
      initialBaseDepth || (startUnit === "metric" ? "100" : "4"),
      initialSandDepth || (startUnit === "metric" ? "25" : "1"),
      initialJoint || (startUnit === "metric" ? "3" : "0.125"),
      initialWaste || "5",
      startUnit,
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialLength,
    initialWidth,
    initialPaverSize,
    initialCustomLength,
    initialCustomWidth,
    initialPattern,
    initialBaseDepth,
    initialSandDepth,
    initialJoint,
    initialWaste,
    startUnit,
  ]);

  const [hasCalculated, setHasCalculated] = useState(
    Boolean(initialLength && initialWidth && initialCalculation),
  );
  const displayedResult = result ?? (hasCalculated ? initialCalculation : null);

  function createShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    if (length.trim()) url.searchParams.set("l", length.trim());
    if (width.trim()) url.searchParams.set("w", width.trim());
    url.searchParams.set("size", paverSize);
    if (paverSize === "custom") {
      if (customLength.trim()) url.searchParams.set("cl", customLength.trim());
      if (customWidth.trim()) url.searchParams.set("cw", customWidth.trim());
    }
    url.searchParams.set("pattern", pattern);
    url.searchParams.set(
      "base",
      baseDepth.trim() || (unit === "metric" ? "100" : "4"),
    );
    url.searchParams.set(
      "sand",
      sandDepth.trim() || (unit === "metric" ? "25" : "1"),
    );
    url.searchParams.set(
      "joint",
      joint.trim() || (unit === "metric" ? "3" : "0.125"),
    );
    url.searchParams.set("waste", waste.trim() || "5");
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
      paverSize,
      customLength,
      customWidth,
      pattern,
      baseDepth,
      sandDepth,
      joint,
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
    setPaverSize("4x8");
    setCustomLength("");
    setCustomWidth("");
    setPattern("running");
    setBaseDepth(unit === "metric" ? "100" : "4");
    setSandDepth(unit === "metric" ? "25" : "1");
    setJoint(unit === "metric" ? "3" : "0.125");
    setWaste("5");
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
        "Clipboard access was blocked. Copy the URL from the address bar.",
      );
    }
  }

  function handlePatternChange(next: Pattern) {
    setPattern(next);
    setWaste(String(PATTERNS[next].defaultWaste));
    setResult(null);
    setHasCalculated(false);
    setCopied(false);
  }

  function handleUnitChange(nextUnit: UnitSystem) {
    if (nextUnit === unit) return;
    const factor = unit === "imperial" ? 0.3048 : 1 / 0.3048;
    const mmFactor = unit === "imperial" ? 25.4 : 1 / 25.4;
    const mmDecimals = nextUnit === "metric" ? 0 : 2;
    setLength((v) => convertValue(v, factor));
    setWidth((v) => convertValue(v, factor));
    setBaseDepth((v) => convertValue(v, mmFactor, mmDecimals));
    setSandDepth((v) => convertValue(v, mmFactor, mmDecimals));
    setJoint(
      (v) =>
        convertValue(v, mmFactor, nextUnit === "metric" ? 1 : 3) ||
        (nextUnit === "metric" ? "3" : "0.125"),
    );
    setUnit(nextUnit);
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
  }

  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
      {/* INPUTS */}
      <section
        aria-labelledby={`${id}-inputs`}
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:col-span-5"
      >
        <div className="mb-5 flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <h2
            id={`${id}-inputs`}
            className="flex items-center gap-2 text-lg font-bold text-slate-900"
          >
            <Grid3X3 aria-hidden="true" className="h-5 w-5 text-red-700" />
            Paver Calculator Inputs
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
                Length ({dimensionUnit})
              </label>
              <input
                id={`${id}-length`}
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                required
                value={length}
                onChange={(e) => {
                  setLength(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                }}
                placeholder={unit === "imperial" ? "e.g. 12" : "e.g. 3.6"}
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
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                required
                value={width}
                onChange={(e) => {
                  setWidth(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                }}
                placeholder={unit === "imperial" ? "e.g. 16" : "e.g. 4.8"}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor={`${id}-paver-size`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Paver size
            </label>
            <select
              id={`${id}-paver-size`}
              value={paverSize}
              onChange={(e) => {
                setPaverSize(e.target.value as PaverSize);
                setResult(null);
                setHasCalculated(false);
              }}
              className={inputClass}
            >
              {Object.entries(PAVER_SIZES).map(([key, p]) => (
                <option key={key} value={key}>
                  {p.label}
                </option>
              ))}
              <option value="custom">Custom size…</option>
            </select>
          </div>

          {paverSize === "custom" && (
            <div className="grid grid-cols-2 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div>
                <label
                  htmlFor={`${id}-custom-length`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Paver length (in)
                </label>
                <input
                  id={`${id}-custom-length`}
                  type="number"
                  min="0.1"
                  step="any"
                  value={customLength}
                  onChange={(e) => {
                    setCustomLength(e.target.value);
                    setResult(null);
                    setHasCalculated(false);
                  }}
                  placeholder="e.g. 8"
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor={`${id}-custom-width`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Paver width (in)
                </label>
                <input
                  id={`${id}-custom-width`}
                  type="number"
                  min="0.1"
                  step="any"
                  value={customWidth}
                  onChange={(e) => {
                    setCustomWidth(e.target.value);
                    setResult(null);
                    setHasCalculated(false);
                  }}
                  placeholder="e.g. 4"
                  className={inputClass}
                />
              </div>
            </div>
          )}

          <div>
            <label
              htmlFor={`${id}-pattern`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Laying pattern
            </label>
            <select
              id={`${id}-pattern`}
              value={pattern}
              onChange={(e) => handlePatternChange(e.target.value as Pattern)}
              className={inputClass}
            >
              {Object.entries(PATTERNS).map(([key, p]) => (
                <option key={key} value={key}>
                  {p.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              {PATTERNS[pattern].description}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            aria-expanded={showAdvanced}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <span>Advanced Options (Waste, Base, Sand &amp; Joint)</span>
            <span className="text-slate-500">{showAdvanced ? "Hide" : "Show"}</span>
          </button>

          {showAdvanced && (
            <div className="space-y-4">
          <div>
            <label
              htmlFor={`${id}-waste`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Waste / cut allowance (%)
            </label>
            <input
              id={`${id}-waste`}
              type="number"
              min="0"
              max="100"
              step="any"
              value={waste}
              onChange={(e) => {
                setWaste(e.target.value);
                setResult(null);
                setHasCalculated(false);
              }}
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500">
              Auto-set by pattern. Running bond ≈5%, herringbone 45° ≈15%.
              Adjust for curves and complexity.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor={`${id}-base-depth`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Base depth ({baseDepthUnit})
              </label>
              <input
                id={`${id}-base-depth`}
                type="number"
                min="0"
                step="any"
                value={baseDepth}
                onChange={(e) => {
                  setBaseDepth(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                }}
                className={inputClass}
              />
              <p className="mt-1 text-[11px] text-slate-500">
                4&quot; paths · 4–6&quot; patios · 8–12&quot; driveways
              </p>
            </div>
            <div>
              <label
                htmlFor={`${id}-sand-depth`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Bedding sand ({baseDepthUnit})
              </label>
              <input
                id={`${id}-sand-depth`}
                type="number"
                min="0"
                step="any"
                value={sandDepth}
                onChange={(e) => {
                  setSandDepth(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                }}
                className={inputClass}
              />
              <p className="mt-1 text-[11px] text-slate-500">
                Typically 1 in (25 mm), screeded
              </p>
            </div>
          </div>

          <div>
            <label
              htmlFor={`${id}-joint`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Joint width ({jointUnit})
            </label>
            <input
              id={`${id}-joint`}
              type="number"
              min="0.01"
              step="any"
              value={joint}
              onChange={(e) => {
                setJoint(e.target.value);
                setResult(null);
                setHasCalculated(false);
              }}
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500">
              Tight joints (1/8 in / 3 mm) use fewer pavers but more joint sand.
            </p>
          </div>

            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <Grid3X3 aria-hidden="true" className="h-5 w-5" />
            Calculate Pavers &amp; Materials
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

      {/* RESULTS */}
      <section
        aria-labelledby={`${id}-results`}
        className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 shadow-sm sm:p-6 lg:col-span-7"
      >
        <div className="mb-4 flex items-center gap-2 border-b border-slate-200 pb-3">
          <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-red-700" />
          <h2 id={`${id}-results`} className="text-lg font-bold text-slate-900">
            Paver Calculation Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              {/* Headline AEO blocks */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Pavers to order
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {formatNumber(displayedResult.totalPavers, 0)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Includes cut &amp; breakage allowance
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Pallets (approx.)
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(displayedResult.pallets, 0)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    At ~120 sq ft of coverage per pallet
                  </p>
                </div>
              </div>

              {/* Material takeoff grid */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Truck aria-hidden="true" className="h-4 w-4 text-red-700" />
                  Full material takeoff
                </h3>
                <div className="grid gap-2 sm:grid-cols-2">
                  <div className="rounded-lg bg-slate-50 p-3">
                    <p className="text-[10px] font-bold uppercase text-slate-500">
                      Base gravel
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-slate-900">
                      {formatNumber(
                        unit === "imperial"
                          ? displayedResult.baseCubicYards
                          : displayedResult.baseCubicYards * 0.764555,
                      )}{" "}
                      <span className="text-xs font-medium text-slate-500">
                        {unit === "imperial" ? "cu yd" : "m³"}
                      </span>
                    </p>
                    <p className="text-[11px] text-slate-500">
                      ≈{" "}
                      {formatNumber(
                        unit === "imperial"
                          ? displayedResult.baseTons
                          : displayedResult.baseTons * 0.907185,
                        1,
                      )}{" "}
                      {unit === "imperial" ? "tons" : "metric tons"} ·{" "}
                      {unit === "imperial"
                        ? `${formatNumber(displayedResult.baseDepthIn, 2)}"`
                        : `${formatNumber(displayedResult.baseDepthIn * MM_PER_IN, 0)} mm`}{" "}
                      compacted
                    </p>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-3">
                    <p className="text-[10px] font-bold uppercase text-slate-500">
                      Bedding sand
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-slate-900">
                      {formatNumber(
                        unit === "imperial"
                          ? displayedResult.sandCubicYards
                          : displayedResult.sandCubicYards * 0.764555,
                      )}{" "}
                      <span className="text-xs font-medium text-slate-500">
                        {unit === "imperial" ? "cu yd" : "m³"}
                      </span>
                    </p>
                    <p className="text-[11px] text-slate-500">
                      ≈{" "}
                      {formatNumber(
                        unit === "imperial"
                          ? displayedResult.sandTons
                          : displayedResult.sandTons * 0.907185,
                        1,
                      )}{" "}
                      {unit === "imperial" ? "tons" : "metric tons"} ·{" "}
                      {unit === "imperial"
                        ? `${formatNumber(displayedResult.sandDepthIn, 2)}"`
                        : `${formatNumber(displayedResult.sandDepthIn * MM_PER_IN, 0)} mm`}{" "}
                      screeded
                    </p>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-3">
                    <p className="text-[10px] font-bold uppercase text-slate-500">
                      Polymeric sand
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-slate-900">
                      {displayedResult.polymericBags}{" "}
                      <span className="text-xs font-medium text-slate-500">
                        bags
                      </span>
                    </p>
                    <p className="text-[11px] text-slate-500">
                      50 sq ft / bag assumption
                    </p>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-3">
                    <p className="text-[10px] font-bold uppercase text-slate-500">
                      Edge restraint
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-slate-900">
                      {unit === "imperial"
                        ? displayedResult.edgeRestraintFt
                        : formatNumber(
                            displayedResult.edgeRestraintFt * 0.3048,
                            1,
                          )}{" "}
                      <span className="text-xs font-medium text-slate-500">
                        {unit === "imperial" ? "linear ft" : "m"}
                      </span>
                    </p>
                    <p className="text-[11px] text-slate-500">
                      ~{displayedResult.edgeSpikes} spikes at 2 ft spacing
                    </p>
                  </div>
                </div>
              </div>

              {/* Area / coverage details */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Ruler aria-hidden="true" className="h-4 w-4 text-red-700" />
                  Area &amp; coverage
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Project area</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(
                        unit === "imperial"
                          ? displayedResult.areaSqFt
                          : displayedResult.areaSqFt / SQFT_PER_SQM,
                      )}{" "}
                      {unit === "imperial" ? "sq ft" : "sq m"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Paver face area (with joint)
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.paverSqFt, 3)} sq ft
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Pavers per sq ft</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.paversPerSqFt, 2)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Base pavers (before waste)
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.basePavers, 0)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">Pattern</dt>
                    <dd className="font-semibold text-slate-900">
                      {PATTERNS[pattern].label}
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

              <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
                Estimate only. Paver quantities depend on actual unit
                dimensions, joint width, laying pattern, site conditions, and
                cutting. Base gravel is shown with a {COMPACTION_FACTOR}×
                compaction factor; bedding sand is shown loose. Polymeric sand
                coverage varies by joint width and paver thickness — check the
                bag for the manufacturer&apos;s stated coverage. Confirm all
                quantities with your supplier before ordering.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[320px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Layers aria-hidden="true" className="mb-3 h-10 w-10 text-red-300" />
              <h3 className="text-sm font-bold text-slate-800">
                Your paver takeoff will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter patio or walkway dimensions, choose a paver size and
                pattern, and calculate.
              </p>
              <div className="mt-4 rounded-lg bg-slate-50 p-3 text-xs leading-5 text-slate-600">
                Tip: Changing the laying pattern automatically adjusts the waste
                allowance.
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}