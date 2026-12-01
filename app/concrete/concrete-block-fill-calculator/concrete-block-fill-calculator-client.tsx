// app/concrete/concrete-block-fill-calculator/concrete-block-fill-calculator-client.tsx
"use client";

import {
  useId,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  RefreshCw,
  Layers,
  Square,
  Scaling,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";
type FillOption = "full" | "16_oc" | "24_oc" | "32_oc" | "48_oc";

type Result = {
  wallArea: number;
  blockCount: number;
  volumeBase: number;
  volumeTotal: number;
  cuFt: number;
  cuYd: number;
  cuM: number;
  formworkArea: number;
  dryVolumeFt: number;
  cementFt: number;
  cementBags94: number;
  sandFt: number;
  aggregateFt: number;
  bags60: number;
  bags80: number;
  bags40: number;
  bags50kg: number;
  bags25kg: number;
  steps: string[];
};

type Props = {
  initialBlockSize: string;
  initialFillOption: string;
  initialDim1: string;
  initialDim2: string;
  initialWaste: string;
  initialUnit: string;
  visual: ReactNode;
};

type Calculation = { ok: true; result: Result } | { ok: false; error: string };

const BAG_YIELDS = {
  imperial: { bag80: 0.6, bag60: 0.45, bag40: 0.3 },
  metric: { bag50kg: 0.035, bag25kg: 0.0175 },
} as const;

// Grout required in cubic feet per 100 sq ft of wall area for standard 8x8x16 CMU blocks
const GROUT_RATES_8_INCH: Record<FillOption, number> = {
  full: 34.0, // Full solid grout fill (~0.34 cu ft per block)
  "16_oc": 18.0, // Core filled every 16 inches
  "24_oc": 13.0, // Core filled every 24 inches
  "32_oc": 10.0, // Core filled every 32 inches
  "48_oc": 7.5,  // Core filled every 48 inches
};

// Factors for different block thicknesses relative to standard 8-inch CMU
const BLOCK_THICKNESS_FACTORS: Record<string, number> = {
  "4": 0.50,
  "6": 0.75,
  "8": 1.00,
  "10": 1.25,
  "12": 1.50,
};

function formatNumber(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return "—";
  return Number(value.toFixed(decimals)).toLocaleString("en-US", {
    maximumFractionDigits: decimals,
  });
}

function parseFinitePositive(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed || !/^[+]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(trimmed)) {
    return null;
  }
  const value = Number(trimmed);
  return Number.isFinite(value) && value > 0 ? value : null;
}

function calculateBlockFill(
  blockSize: string,
  fillOption: FillOption,
  dim1Raw: string, // Wall Length (ft or m)
  dim2Raw: string, // Wall Height (ft or m)
  wasteRaw: string,
  unit: UnitSystem,
): Calculation {
  const length = parseFinitePositive(dim1Raw);
  const height = parseFinitePositive(dim2Raw);

  if (length === null || height === null) {
    return {
      ok: false,
      error: "Enter a valid number greater than zero for wall length and height.",
    };
  }

  const wasteText = wasteRaw.trim();
  const wastePct = wasteText === "" ? 0 : Number(wasteText);
  if (
    wasteText !== "" &&
    (!/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(wasteText) ||
      !Number.isFinite(wastePct) ||
      wastePct < 0 ||
      wastePct > 100)
  ) {
    return {
      ok: false,
      error: "Waste factor must be a number between 0% and 100%.",
    };
  }

  const steps: string[] = [];
  let wallArea: number;
  let blockCount: number;
  let volumeBase: number;
  let volumeTotal: number;
  let cuFt: number;
  let cuYd: number;
  let cuM: number;
  let formworkArea: number;

  const thicknessFactor = BLOCK_THICKNESS_FACTORS[blockSize] ?? 1.0;
  const baseRate100SqFt = GROUT_RATES_8_INCH[fillOption] * thicknessFactor;

  if (unit === "imperial") {
    wallArea = length * height;
    blockCount = Math.ceil(wallArea * 1.125); // Standard 1.125 blocks per sq ft (8x8x16)
    volumeBase = (wallArea / 100) * baseRate100SqFt;
    volumeTotal = volumeBase * (1 + wastePct / 100);
    cuFt = volumeTotal;
    cuYd = volumeTotal / 27;
    cuM = volumeTotal * 0.028316846592;
    formworkArea = wallArea * 2; // Two face sides of the block wall

    steps.push(
      `Wall Length = ${formatNumber(length, 2)} ft, Height = ${formatNumber(height, 2)} ft`,
      `Total Wall Area = ${formatNumber(length, 2)} ft × ${formatNumber(height, 2)} ft = ${formatNumber(wallArea, 2)} ft²`,
      `Estimated CMU Block Count = ${formatNumber(wallArea, 2)} ft² × 1.125 blocks/ft² = ${formatNumber(blockCount, 0)} blocks`,
      `Grout Rate (${blockSize}" CMU, ${fillOption.replace("_", " ")}) = ${formatNumber(baseRate100SqFt, 2)} ft³ per 100 ft²`,
      `Base Grout Volume = (${formatNumber(wallArea, 2)} ÷ 100) × ${formatNumber(baseRate100SqFt, 2)} = ${formatNumber(volumeBase, 2)} ft³`,
      `Cubic Yards = ${formatNumber(volumeBase, 2)} ÷ 27 = ${formatNumber(volumeBase / 27, 3)} yd³`,
      `With ${formatNumber(wastePct, 1)}% waste = ${formatNumber(volumeBase / 27, 3)} × ${formatNumber(1 + wastePct / 100, 4)} = ${formatNumber(cuYd, 3)} yd³ (${formatNumber(cuFt, 2)} ft³)`,
    );
  } else {
    wallArea = length * height; // sq meters
    const wallAreaSqFt = wallArea * 10.7639;
    blockCount = Math.ceil(wallAreaSqFt * 1.125);
    const volumeBaseFt = (wallAreaSqFt / 100) * baseRate100SqFt;
    volumeBase = volumeBaseFt * 0.028316846592; // cu meters
    volumeTotal = volumeBase * (1 + wastePct / 100);
    cuM = volumeTotal;
    cuFt = volumeTotal * 35.3146667215;
    cuYd = volumeTotal * 1.3079506193;
    formworkArea = wallArea * 2 * 10.7639;

    steps.push(
      `Wall Length = ${formatNumber(length, 2)} m, Height = ${formatNumber(height, 2)} m`,
      `Total Wall Area = ${formatNumber(length, 2)} m × ${formatNumber(height, 2)} m = ${formatNumber(wallArea, 2)} m² (${formatNumber(wallAreaSqFt, 2)} ft²)`,
      `Estimated CMU Block Count = ${formatNumber(blockCount, 0)} blocks`,
      `Base Grout Volume = ${formatNumber(volumeBase, 3)} m³`,
      `With ${formatNumber(wastePct, 1)}% waste = ${formatNumber(volumeBase, 3)} × ${formatNumber(1 + wastePct / 100, 4)} = ${formatNumber(cuM, 3)} m³ (${formatNumber(cuFt, 2)} ft³)`,
    );
  }

  // Dry volume calculations (1.54 bulking factor) & 1:2:3 Grout / Mortar Mix proportions
  const dryVolumeFt = cuFt * 1.54;
  const cementFt = dryVolumeFt * (1 / 6);
  const cementBags94 = cementFt / 1.0;
  const sandFt = dryVolumeFt * (2 / 6);
  const aggregateFt = dryVolumeFt * (3 / 6);

  steps.push(
    `Wall Face Area ≈ ${formatNumber(formworkArea, 1)} ft²`,
    `Dry volume = ${formatNumber(cuFt, 2)} × 1.54 = ${formatNumber(dryVolumeFt, 2)} ft³`,
    `Cement at 1:2:3 = ${formatNumber(dryVolumeFt, 2)} × (1/6) = ${formatNumber(cementFt, 2)} ft³ ≈ ${formatNumber(cementBags94, 1)} bags (94 lb)`,
    `Sand = ${formatNumber(dryVolumeFt, 2)} × (2/6) = ${formatNumber(sandFt, 2)} ft³`,
    `Aggregate = ${formatNumber(dryVolumeFt, 2)} × (3/6) = ${formatNumber(aggregateFt, 2)} ft³`,
  );

  const allValues = [volumeBase, volumeTotal, cuFt, cuYd, cuM];
  if (!allValues.every(Number.isFinite) || allValues.some((value) => value < 0)) {
    return {
      ok: false,
      error: "These dimensions are too large to calculate safely. Please check your values.",
    };
  }

  const result: Result = {
    wallArea,
    blockCount,
    volumeBase,
    volumeTotal,
    cuFt,
    cuYd,
    cuM,
    formworkArea,
    dryVolumeFt,
    cementFt,
    cementBags94,
    sandFt,
    aggregateFt,
    bags80: Math.ceil(cuFt / BAG_YIELDS.imperial.bag80),
    bags60: Math.ceil(cuFt / BAG_YIELDS.imperial.bag60),
    bags40: Math.ceil(cuFt / BAG_YIELDS.imperial.bag40),
    bags50kg: Math.ceil(cuM / BAG_YIELDS.metric.bag50kg),
    bags25kg: Math.ceil(cuM / BAG_YIELDS.metric.bag25kg),
    steps,
  };

  return { ok: true, result };
}

function normalizeUnit(value: string): UnitSystem {
  return value === "metric" ? "metric" : "imperial";
}

function normalizeFillOption(value: string): FillOption {
  const valid: FillOption[] = ["full", "16_oc", "24_oc", "32_oc", "48_oc"];
  return valid.includes(value as FillOption) ? (value as FillOption) : "full";
}

function convertDimension(value: string, factor: number): string {
  if (!value.trim()) return "";
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return "";
  return Number((numeric * factor).toFixed(4)).toString();
}

export default function ConcreteBlockFillCalculatorClient({
  initialBlockSize,
  initialFillOption,
  initialDim1,
  initialDim2,
  initialWaste,
  initialUnit,
  visual,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const id = useId();

  const [blockSize, setBlockSize] = useState(initialBlockSize || "8");
  const [fillOption, setFillOption] = useState<FillOption>(normalizeFillOption(initialFillOption));
  const [dim1, setDim1] = useState(initialDim1 ?? ""); // Length
  const [dim2, setDim2] = useState(initialDim2 ?? ""); // Height
  const [waste, setWaste] = useState(initialWaste || "10");
  const [unit, setUnit] = useState<UnitSystem>(normalizeUnit(initialUnit));
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<Result | null>(() => {
    if (!initialDim1 || !initialDim2) return null;
    const attempt = calculateBlockFill(
      initialBlockSize || "8",
      normalizeFillOption(initialFillOption),
      initialDim1,
      initialDim2,
      initialWaste || "10",
      normalizeUnit(initialUnit),
    );
    return attempt.ok ? attempt.result : null;
  });

  const lengthPresets =
    unit === "imperial"
      ? [
          { label: "20 ft", value: "20" },
          { label: "50 ft", value: "50" },
          { label: "100 ft", value: "100" },
        ]
      : [
          { label: "6 m", value: "6" },
          { label: "15 m", value: "15" },
          { label: "30 m", value: "30" },
        ];

  const heightPresets =
    unit === "imperial"
      ? [
          { label: "8 ft", value: "8" },
          { label: "10 ft", value: "10" },
          { label: "12 ft", value: "12" },
        ]
      : [
          { label: "2.4 m", value: "2.4" },
          { label: "3 m", value: "3" },
          { label: "3.6 m", value: "3.6" },
        ];

  function buildShareUrl(): string {
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("size", blockSize);
    url.searchParams.set("fill", fillOption);
    if (dim1.trim()) url.searchParams.set("l", dim1.trim());
    if (dim2.trim()) url.searchParams.set("h", dim2.trim());
    if (waste.trim()) url.searchParams.set("waste", waste.trim());
    url.searchParams.set("u", unit);
    return url.toString();
  }

  function updateUrl(url: string) {
    const parsed = new URL(url);
    router.replace(`${pathname}${parsed.search}`, { scroll: false });
  }

  function handleCalculate(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    const attempt = calculateBlockFill(blockSize, fillOption, dim1, dim2, waste, unit);
    if (!attempt.ok) {
      setError(attempt.error);
      setResult(null);
      return;
    }
    setError("");
    setResult(attempt.result);
    updateUrl(buildShareUrl());
  }

  function handleReset() {
    setBlockSize("8");
    setFillOption("full");
    setDim1("");
    setDim2("");
    setWaste("10");
    setError("");
    setResult(null);
    setCopied(false);
    router.replace(pathname, { scroll: false });
  }

  async function handleCopyLink() {
    const shareUrl = buildShareUrl();
    try {
      await navigator.clipboard.writeText(shareUrl);
      updateUrl(shareUrl);
      setCopied(true);
      setError("");
    } catch {
      setCopied(false);
      setError(
        "Your browser blocked clipboard access. Copy the page URL from your address bar instead.",
      );
    }
  }

  function handleUnitChange(nextUnit: UnitSystem) {
    if (nextUnit === unit) return;

    if (unit === "imperial" && nextUnit === "metric") {
      setDim1((current) => convertDimension(current, 0.3048));
      setDim2((current) => convertDimension(current, 0.3048));
    } else {
      setDim1((current) => convertDimension(current, 1 / 0.3048));
      setDim2((current) => convertDimension(current, 1 / 0.3048));
    }

    setUnit(nextUnit);
    setResult(null);
    setError("");
    setCopied(false);
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono text-slate-900 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-100";

  const presetBtnClass = (active: boolean) =>
    `rounded-md border px-2 py-0.5 text-[11px] font-medium transition ${
      active
        ? "border-red-400 bg-red-50 text-red-700"
        : "border-slate-200 bg-white text-slate-600 hover:border-red-300 hover:text-red-600"
    }`;

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <section
        aria-labelledby={`${id}-inputs-heading`}
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:col-span-5"
      >
        <div className="mb-5 flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <h2
            id={`${id}-inputs-heading`}
            className="flex items-center gap-2 text-lg font-bold text-slate-900"
          >
            <Layers aria-hidden="true" className="h-5 w-5 text-red-600" /> Wall &amp; Block Inputs
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-red-600"
          >
            <RefreshCw aria-hidden="true" className="h-3.5 w-3.5" /> Reset
          </button>
        </div>

        {error && (
          <div
            id={`${id}-error`}
            role="alert"
            className="mb-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800"
          >
            <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleCalculate} noValidate className="space-y-4">
          <div className="space-y-3">
            <fieldset>
              <legend className="mb-1.5 block text-xs font-semibold uppercase text-slate-500">
                Measurement System
              </legend>
              <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
                <button
                  type="button"
                  aria-pressed={unit === "imperial"}
                  onClick={() => handleUnitChange("imperial")}
                  className={`flex-1 rounded-md py-1.5 text-xs font-semibold transition ${
                    unit === "imperial"
                      ? "bg-white text-red-600 shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  Imperial (ft)
                </button>
                <button
                  type="button"
                  aria-pressed={unit === "metric"}
                  onClick={() => handleUnitChange("metric")}
                  className={`flex-1 rounded-md py-1.5 text-xs font-semibold transition ${
                    unit === "metric"
                      ? "bg-white text-red-600 shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  Metric (m)
                </button>
              </div>
            </fieldset>

            <div>
              <label
                htmlFor={`${id}-block-size`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                CMU Block Thickness
              </label>
              <select
                id={`${id}-block-size`}
                value={blockSize}
                onChange={(e) => {
                  setBlockSize(e.target.value);
                  setResult(null);
                  setCopied(false);
                }}
                className={inputClass}
              >
                <option value="4">4" CMU Block (4x8x16)</option>
                <option value="6">6" CMU Block (6x8x16)</option>
                <option value="8">8" CMU Block (8x8x16 Standard)</option>
                <option value="10">10" CMU Block (10x8x16)</option>
                <option value="12">12" CMU Block (12x8x16)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor={`${id}-fill-option`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Core Grouting Frequency
              </label>
              <select
                id={`${id}-fill-option`}
                value={fillOption}
                onChange={(e) => {
                  setFillOption(e.target.value as FillOption);
                  setResult(null);
                  setCopied(false);
                }}
                className={inputClass}
              >
                <option value="full">Full Solid Grout (100% of Cores)</option>
                <option value="16_oc">Cores @ 16" o.c. (Every 2nd Core)</option>
                <option value="24_oc">Cores @ 24" o.c. (Every 3rd Core)</option>
                <option value="32_oc">Cores @ 32" o.c. (Every 4th Core)</option>
                <option value="48_oc">Cores @ 48" o.c. (Every 6th Core)</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor={`${id}-dim1`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Wall Length ({unit === "imperial" ? "feet" : "meters"})
            </label>
            <input
              id={`${id}-dim1`}
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              required
              value={dim1}
              onChange={(e) => {
                setDim1(e.target.value);
                setResult(null);
                setCopied(false);
              }}
              placeholder={unit === "imperial" ? "e.g. 50" : "e.g. 15"}
              className={inputClass}
            />
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {lengthPresets.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => {
                    setDim1(p.value);
                    setResult(null);
                    setCopied(false);
                  }}
                  className={presetBtnClass(dim1 === p.value)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor={`${id}-dim2`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Wall Height ({unit === "imperial" ? "feet" : "meters"})
            </label>
            <input
              id={`${id}-dim2`}
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              required
              value={dim2}
              onChange={(e) => {
                setDim2(e.target.value);
                setResult(null);
                setCopied(false);
              }}
              placeholder={unit === "imperial" ? "e.g. 8" : "e.g. 2.4"}
              className={inputClass}
            />
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {heightPresets.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => {
                    setDim2(p.value);
                    setResult(null);
                    setCopied(false);
                  }}
                  className={presetBtnClass(dim2 === p.value)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor={`${id}-waste`}
              className="mb-1.5 flex justify-between gap-2 text-sm font-semibold text-slate-800"
            >
              Waste factor (%){" "}
              <span className="text-[11px] font-normal text-slate-500">
                Typical starting estimate: 10%
              </span>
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
                setCopied(false);
              }}
              placeholder="e.g. 10"
              className={inputClass}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `${id}-error` : `${id}-waste-help`}
            />
            <p id={`${id}-waste-help`} className="mt-1 text-xs text-slate-500">
              The waste factor covers grout overflow into web cavities and pour spillage.
            </p>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 font-bold text-white shadow-sm transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
          >
            <Layers aria-hidden="true" className="h-5 w-5" /> Calculate Block Fill Concrete
          </button>
          <button
            type="button"
            onClick={handleCopyLink}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
          >
            {copied ? (
              <Check aria-hidden="true" className="h-4 w-4 text-emerald-600" />
            ) : (
              <Copy aria-hidden="true" className="h-4 w-4" />
            )}
            {copied ? "Link copied" : "Copy shareable link"}
          </button>
        </form>
      </section>

      <section
        aria-labelledby={`${id}-results-heading`}
        className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 shadow-sm sm:p-6 lg:col-span-7"
      >
        <div className="mb-4 flex items-center gap-2 border-b border-slate-200 pb-3">
          <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-red-600" />
          <h2
            id={`${id}-results-heading`}
            className="text-lg font-bold text-slate-900"
          >
            Block Fill Concrete Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {result ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50/70 p-4 text-center">
                  <p className="mb-1 text-[11px] font-bold uppercase text-slate-600">
                    Total Volume ({unit === "imperial" ? "cu yd" : "cu m"})
                  </p>
                  <p className="text-2xl font-extrabold text-red-950">
                    {unit === "imperial"
                      ? formatNumber(result.cuYd)
                      : formatNumber(result.cuM)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {formatNumber(result.cuFt)} cu ft
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="mb-1 text-[11px] font-bold uppercase text-slate-600">
                    Estimated CMU Blocks Required
                  </p>
                  <p className="text-2xl font-extrabold text-slate-950">
                    {formatNumber(result.blockCount, 0)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Wall Area: {formatNumber(result.wallArea, 1)} {unit === "imperial" ? "sq ft" : "sq m"}
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Estimated bags (Imperial)
                  </p>
                  <ul className="space-y-1 font-mono text-xs text-slate-800 sm:text-sm">
                    <li className="flex justify-between">
                      <span>80 lb bags:</span>
                      <strong>{result.bags80}</strong>
                    </li>
                    <li className="flex justify-between">
                      <span>60 lb bags:</span>
                      <strong>{result.bags60}</strong>
                    </li>
                    <li className="flex justify-between">
                      <span>40 lb bags:</span>
                      <strong>{result.bags40}</strong>
                    </li>
                  </ul>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Site Mix Proportions (1:2:3 Grout)
                  </p>
                  <ul className="space-y-1 font-mono text-xs text-slate-800 sm:text-sm">
                    <li className="flex justify-between">
                      <span>Cement (94 lb):</span>
                      <strong>{formatNumber(result.cementBags94, 1)} bags</strong>
                    </li>
                    <li className="flex justify-between">
                      <span>Sand:</span>
                      <strong>{formatNumber(result.sandFt, 1)} ft³</strong>
                    </li>
                    <li className="flex justify-between">
                      <span>Aggregate:</span>
                      <strong>{formatNumber(result.aggregateFt, 1)} ft³</strong>
                    </li>
                  </ul>
                </div>
              </div>

              <p className="rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-[11px] leading-relaxed text-amber-900">
                Bag quantities are estimates based on assumed yields (0.60, 0.45,
                and 0.30 cu ft for 80, 60, and 40 lb bags; 0.035 and 0.0175 cu m
                for 50 and 25 kg bags). Site mix calculations apply a 1.54 bulking factor to determine dry volumes.
              </p>

              {visual}

              <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
                <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-900">
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 text-red-600"
                  />{" "}
                  Step-by-step calculation
                </h3>
                <ol className="space-y-1.5 font-mono text-[11px] text-slate-700">
                  {result.steps.map((step, index) => (
                    <li key={`${index}-${step}`} className="flex gap-2">
                      <span className="shrink-0 font-bold text-red-600">
                        {index + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Layers aria-hidden="true" className="mb-3 h-10 w-10 text-red-300" />
              <h3 className="text-sm font-bold text-slate-800">
                Your block fill results will appear here
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Select block size and wall dimensions to calculate concrete grout volume.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}