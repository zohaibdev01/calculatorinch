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
  Scale,
  Ruler,
  Box,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";
type InputMode = "dimensions" | "volume";

type Result = {
  area: number | null;
  cuFt: number;
  cuYd: number;
  cuM: number;
  weightLb: number;
  weightKg: number;
  steps: string[];
};

type Props = {
  initialMode: string;
  initialDim1: string;
  initialDim2: string;
  initialDim3: string;
  initialVol: string;
  initialDensity: string;
  initialWaste: string;
  initialUnit: string;
  visual: ReactNode;
};

type Calculation = { ok: true; result: Result } | { ok: false; error: string };

const DEFAULT_DENSITY_IMPERIAL = 4050; // lb per yd³
const DEFAULT_DENSITY_METRIC = 2400; // kg per m³
const LB_PER_KG = 2.20462262185;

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

function parseFiniteNonNegative(raw: string, fallback = 0): number | null {
  const trimmed = raw.trim();
  if (trimmed === "") return fallback;
  if (!/^[+]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(trimmed)) {
    return null;
  }
  const value = Number(trimmed);
  return Number.isFinite(value) && value >= 0 ? value : null;
}

function normalizeUnit(value: string): UnitSystem {
  return value === "metric" ? "metric" : "imperial";
}

function normalizeMode(value: string): InputMode {
  return value === "volume" ? "volume" : "dimensions";
}

function convertValue(value: string, factor: number, decimals = 4): string {
  if (!value.trim()) return "";
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return "";
  return Number((numeric * factor).toFixed(decimals)).toString();
}

function calculateWeight(
  mode: InputMode,
  dim1Raw: string,
  dim2Raw: string,
  dim3Raw: string,
  volRaw: string,
  densityRaw: string,
  wasteRaw: string,
  unit: UnitSystem,
): Calculation {
  const fallbackDensity =
    unit === "imperial" ? DEFAULT_DENSITY_IMPERIAL : DEFAULT_DENSITY_METRIC;
  const density = parseFiniteNonNegative(densityRaw, fallbackDensity);
  if (density === null || density <= 0) {
    return { ok: false, error: "Enter a valid concrete density greater than zero." };
  }

  const wastePct = parseFiniteNonNegative(wasteRaw, 0);
  if (wastePct === null || wastePct > 100) {
    return { ok: false, error: "Waste factor must be between 0% and 100%." };
  }

  let area: number | null = null;
  let cuFt: number;
  let cuYd: number;
  let cuM: number;
  let weightLb: number;
  let weightKg: number;
  const steps: string[] = [];

  if (mode === "dimensions") {
    const l = parseFinitePositive(dim1Raw);
    const w = parseFinitePositive(dim2Raw);
    const d = parseFinitePositive(dim3Raw);
    if (l === null || w === null || d === null) {
      return {
        ok: false,
        error: "Enter valid numbers greater than zero for length, width, and thickness.",
      };
    }

    if (unit === "imperial") {
      area = l * w;
      cuFt = area * (d / 12) * (1 + wastePct / 100);
      cuYd = cuFt / 27;
      cuM = cuFt * 0.028316846592;
      weightLb = cuYd * density;
      weightKg = weightLb / LB_PER_KG;
      steps.push(
        `Area = ${formatNumber(l, 2)} ft × ${formatNumber(w, 2)} ft = ${formatNumber(area, 2)} ft²`,
        `Volume (with ${formatNumber(wastePct, 1)}% waste) = ${formatNumber(cuYd, 3)} yd³ (${formatNumber(cuFt, 2)} ft³)`,
        `Weight = ${formatNumber(cuYd, 3)} yd³ × ${formatNumber(density, 0)} lb/yd³ = ${formatNumber(weightLb, 1)} lb (${formatNumber(weightKg, 1)} kg)`,
      );
    } else {
      area = l * w;
      cuM = area * (d / 100) * (1 + wastePct / 100);
      cuFt = cuM * 35.3146667215;
      cuYd = cuFt / 27;
      weightKg = cuM * density;
      weightLb = weightKg * LB_PER_KG;
      steps.push(
        `Area = ${formatNumber(l, 2)} m × ${formatNumber(w, 2)} m = ${formatNumber(area, 2)} m²`,
        `Volume (with ${formatNumber(wastePct, 1)}% waste) = ${formatNumber(cuM, 3)} m³ (${formatNumber(cuYd, 3)} yd³)`,
        `Weight = ${formatNumber(cuM, 3)} m³ × ${formatNumber(density, 0)} kg/m³ = ${formatNumber(weightKg, 1)} kg (${formatNumber(weightLb, 1)} lb)`,
      );
    }
  } else {
    const directVol = parseFinitePositive(volRaw);
    if (directVol === null) {
      return {
        ok: false,
        error: `Enter a valid concrete volume greater than zero (${unit === "imperial" ? "cubic yards" : "cubic meters"}).`,
      };
    }

    if (unit === "imperial") {
      cuYd = directVol * (1 + wastePct / 100);
      cuFt = cuYd * 27;
      cuM = cuFt * 0.028316846592;
      weightLb = cuYd * density;
      weightKg = weightLb / LB_PER_KG;
      steps.push(
        `Volume (with ${formatNumber(wastePct, 1)}% waste) = ${formatNumber(cuYd, 3)} yd³`,
        `Weight = ${formatNumber(cuYd, 3)} yd³ × ${formatNumber(density, 0)} lb/yd³ = ${formatNumber(weightLb, 1)} lb (${formatNumber(weightKg, 1)} kg)`,
      );
    } else {
      cuM = directVol * (1 + wastePct / 100);
      cuFt = cuM * 35.3146667215;
      cuYd = cuFt / 27;
      weightKg = cuM * density;
      weightLb = weightKg * LB_PER_KG;
      steps.push(
        `Volume (with ${formatNumber(wastePct, 1)}% waste) = ${formatNumber(cuM, 3)} m³`,
        `Weight = ${formatNumber(cuM, 3)} m³ × ${formatNumber(density, 0)} kg/m³ = ${formatNumber(weightKg, 1)} kg (${formatNumber(weightLb, 1)} lb)`,
      );
    }
  }

  return {
    ok: true,
    result: { area, cuFt, cuYd, cuM, weightLb, weightKg, steps },
  };
}

export default function ConcreteWeightCalculatorClient({
  initialMode,
  initialDim1,
  initialDim2,
  initialDim3,
  initialVol,
  initialDensity,
  initialWaste,
  initialUnit,
  visual,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const id = useId();

  const initialNormalizedUnit = normalizeUnit(initialUnit);
  const defaultDensityStr =
    initialNormalizedUnit === "imperial"
      ? String(DEFAULT_DENSITY_IMPERIAL)
      : String(DEFAULT_DENSITY_METRIC);

  const [mode, setMode] = useState<InputMode>(normalizeMode(initialMode));
  const [dim1, setDim1] = useState(initialDim1 ?? "");
  const [dim2, setDim2] = useState(initialDim2 ?? "");
  const [dim3, setDim3] = useState(initialDim3 ?? "");
  const [vol, setVol] = useState(initialVol ?? "");
  const [density, setDensity] = useState(initialDensity || defaultDensityStr);
  const [waste, setWaste] = useState(initialWaste || "0");
  const [unit, setUnit] = useState<UnitSystem>(initialNormalizedUnit);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<Result | null>(() => {
    const m = normalizeMode(initialMode);
    if (m === "dimensions" && (!initialDim1 || !initialDim2 || !initialDim3)) return null;
    if (m === "volume" && !initialVol) return null;
    const attempt = calculateWeight(
      m,
      initialDim1,
      initialDim2,
      initialDim3,
      initialVol,
      initialDensity || defaultDensityStr,
      initialWaste || "0",
      initialNormalizedUnit,
    );
    return attempt.ok ? attempt.result : null;
  });

  function buildShareUrl(): string {
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("mode", mode);
    if (mode === "dimensions") {
      if (dim1.trim()) url.searchParams.set("l", dim1.trim());
      if (dim2.trim()) url.searchParams.set("w", dim2.trim());
      if (dim3.trim()) url.searchParams.set("d", dim3.trim());
    } else if (vol.trim()) {
      url.searchParams.set("vol", vol.trim());
    }
    if (density.trim()) url.searchParams.set("rho", density.trim());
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
    const attempt = calculateWeight(mode, dim1, dim2, dim3, vol, density, waste, unit);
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
    setDim1("");
    setDim2("");
    setDim3("");
    setVol("");
    setDensity(unit === "imperial" ? String(DEFAULT_DENSITY_IMPERIAL) : String(DEFAULT_DENSITY_METRIC));
    setWaste("0");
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
      setError("Clipboard access was blocked. Copy the URL from your address bar.");
    }
  }

  function handleUnitChange(nextUnit: UnitSystem) {
    if (nextUnit === unit) return;
    const ydToM3 = 0.764554857984;
    if (unit === "imperial" && nextUnit === "metric") {
      setDim1((cur) => convertValue(cur, 0.3048));
      setDim2((cur) => convertValue(cur, 0.3048));
      setDim3((cur) => convertValue(cur, 2.54));
      setVol((cur) => convertValue(cur, ydToM3));
      setDensity((cur) =>
        cur.trim() === "" || Number(cur) === DEFAULT_DENSITY_IMPERIAL
          ? String(DEFAULT_DENSITY_METRIC)
          : convertValue(cur, LB_PER_KG / ydToM3, 0),
      );
    } else {
      setDim1((cur) => convertValue(cur, 1 / 0.3048));
      setDim2((cur) => convertValue(cur, 1 / 0.3048));
      setDim3((cur) => convertValue(cur, 1 / 2.54));
      setVol((cur) => convertValue(cur, 1 / ydToM3));
      setDensity((cur) =>
        cur.trim() === "" || Number(cur) === DEFAULT_DENSITY_METRIC
          ? String(DEFAULT_DENSITY_IMPERIAL)
          : convertValue(cur, ydToM3 / LB_PER_KG, 0),
      );
    }
    setUnit(nextUnit);
    setResult(null);
    setError("");
    setCopied(false);
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono text-slate-900 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-100";

  const numericDensity = Number(density);
  const densityHelper =
    Number.isFinite(numericDensity) && numericDensity > 0
      ? unit === "imperial"
        ? `≈ ${formatNumber(numericDensity / 27, 1)} lb/ft³`
        : `≈ ${formatNumber(numericDensity * LB_PER_KG, 0)} lb/m³`
      : null;

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <section
        aria-labelledby={`${id}-inputs-heading`}
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:col-span-5"
      >
        <div className="mb-5 flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <h2 id={`${id}-inputs-heading`} className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <Scale aria-hidden="true" className="h-5 w-5 text-red-600" /> Weight Inputs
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
          <div role="alert" className="mb-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
            <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleCalculate} noValidate className="space-y-4">
          <fieldset>
            <legend className="mb-1.5 block text-xs font-semibold uppercase text-slate-500">Input Method</legend>
            <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
              <button
                type="button"
                aria-pressed={mode === "dimensions"}
                onClick={() => { setMode("dimensions"); setResult(null); }}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-semibold transition ${
                  mode === "dimensions" ? "bg-white text-red-600 shadow-sm" : "text-slate-500"
                }`}
              >
                <Ruler className="h-3.5 w-3.5" /> By Dimensions
              </button>
              <button
                type="button"
                aria-pressed={mode === "volume"}
                onClick={() => { setMode("volume"); setResult(null); }}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-semibold transition ${
                  mode === "volume" ? "bg-white text-red-600 shadow-sm" : "text-slate-500"
                }`}
              >
                <Box className="h-3.5 w-3.5" /> Known Volume
              </button>
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-1.5 block text-xs font-semibold uppercase text-slate-500">Measurement System</legend>
            <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
              <button
                type="button"
                aria-pressed={unit === "imperial"}
                onClick={() => handleUnitChange("imperial")}
                className={`flex-1 rounded-md py-1.5 text-xs font-semibold transition ${
                  unit === "imperial" ? "bg-white text-red-600 shadow-sm" : "text-slate-500"
                }`}
              >
                Imperial (in / ft / lb)
              </button>
              <button
                type="button"
                aria-pressed={unit === "metric"}
                onClick={() => handleUnitChange("metric")}
                className={`flex-1 rounded-md py-1.5 text-xs font-semibold transition ${
                  unit === "metric" ? "bg-white text-red-600 shadow-sm" : "text-slate-500"
                }`}
              >
                Metric (cm / m / kg)
              </button>
            </div>
          </fieldset>

          {mode === "dimensions" ? (
            <>
              <div>
                <label htmlFor={`${id}-l`} className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Length ({unit === "imperial" ? "feet" : "meters"})
                </label>
                <input id={`${id}-l`} type="number" min="0" step="any" value={dim1} onChange={(e) => { setDim1(e.target.value); setResult(null); }} placeholder={unit === "imperial" ? "e.g. 12" : "e.g. 4"} className={inputClass} />
              </div>
              <div>
                <label htmlFor={`${id}-w`} className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Width ({unit === "imperial" ? "feet" : "meters"})
                </label>
                <input id={`${id}-w`} type="number" min="0" step="any" value={dim2} onChange={(e) => { setDim2(e.target.value); setResult(null); }} placeholder={unit === "imperial" ? "e.g. 10" : "e.g. 3"} className={inputClass} />
              </div>
              <div>
                <label htmlFor={`${id}-d`} className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Thickness ({unit === "imperial" ? "inches" : "centimeters"})
                </label>
                <input id={`${id}-d`} type="number" min="0" step="any" value={dim3} onChange={(e) => { setDim3(e.target.value); setResult(null); }} placeholder={unit === "imperial" ? "e.g. 4" : "e.g. 10"} className={inputClass} />
              </div>
            </>
          ) : (
            <div>
              <label htmlFor={`${id}-vol`} className="mb-1.5 block text-sm font-semibold text-slate-800">
                Concrete Volume ({unit === "imperial" ? "cubic yards" : "cubic meters"})
              </label>
              <input id={`${id}-vol`} type="number" min="0" step="any" value={vol} onChange={(e) => { setVol(e.target.value); setResult(null); }} placeholder={unit === "imperial" ? "e.g. 2" : "e.g. 1.5"} className={inputClass} />
            </div>
          )}

          <div>
            <label htmlFor={`${id}-rho`} className="mb-1.5 flex justify-between gap-2 text-sm font-semibold text-slate-800">
              Density ({unit === "imperial" ? "lb/yd³" : "kg/m³"})
              <span className="text-[11px] font-normal text-slate-500">
                {densityHelper ?? (unit === "imperial" ? "Default: 4,050 lb/yd³" : "Default: 2,400 kg/m³")}
              </span>
            </label>
            <input id={`${id}-rho`} type="number" min="1" step="any" value={density} onChange={(e) => { setDensity(e.target.value); setResult(null); }} className={inputClass} />
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {(unit === "imperial"
                ? [
                    { label: "Standard (4,050)", val: "4050" },
                    { label: "Reinforced (4,185)", val: "4185" },
                    { label: "Lightweight (2,800)", val: "2800" },
                  ]
                : [
                    { label: "Standard (2,400)", val: "2400" },
                    { label: "Reinforced (2,500)", val: "2500" },
                    { label: "Lightweight (1,750)", val: "1750" },
                  ]
              ).map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setDensity(preset.val);
                    setResult(null);
                  }}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700 transition hover:border-red-300 hover:text-red-700"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor={`${id}-waste`} className="mb-1.5 block text-sm font-semibold text-slate-800">
              Extra / waste allowance (%)
            </label>
            <input id={`${id}-waste`} type="number" min="0" max="100" step="any" value={waste} onChange={(e) => { setWaste(e.target.value); setResult(null); }} className={inputClass} />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 font-bold text-white shadow-sm transition hover:bg-red-700"
          >
            <Scale aria-hidden="true" className="h-5 w-5" /> Calculate Weight
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-red-400"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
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
          <h2 id={`${id}-results-heading`} className="text-lg font-bold text-slate-900">
            Concrete Weight Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {result ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50/70 p-4 text-center">
                  <p className="mb-1 text-[11px] font-bold uppercase text-slate-600">Total Weight (lb)</p>
                  <p className="text-2xl font-extrabold text-red-950">{formatNumber(result.weightLb, 1)} lb</p>
                  <p className="mt-1 text-xs text-slate-600">{formatNumber(result.weightLb / 2000, 3)} short tons</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="mb-1 text-[11px] font-bold uppercase text-slate-600">Total Weight (kg)</p>
                  <p className="text-2xl font-extrabold text-slate-950">{formatNumber(result.weightKg, 1)} kg</p>
                  <p className="mt-1 text-xs text-slate-600">{formatNumber(result.weightKg / 1000, 3)} metric tons</p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Volume Summary</p>
                <ul className="space-y-1 font-mono text-xs text-slate-800 sm:text-sm">
                  <li className="flex justify-between">
                    <span>Cubic yards (yd³):</span>
                    <strong>{formatNumber(result.cuYd, 3)} yd³</strong>
                  </li>
                  <li className="flex justify-between">
                    <span>Cubic feet (ft³):</span>
                    <strong>{formatNumber(result.cuFt, 2)} ft³</strong>
                  </li>
                  <li className="flex justify-between">
                    <span>Cubic meters (m³):</span>
                    <strong>{formatNumber(result.cuM, 3)} m³</strong>
                  </li>
                </ul>
              </div>

              {visual}

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-900">
                  <ArrowRight className="h-4 w-4 text-red-600" /> Step-by-step calculation
                </h3>
                <ol className="space-y-1.5 font-mono text-[11px] text-slate-700">
                  {result.steps.map((step, index) => (
                    <li key={`${index}-${step}`} className="flex gap-2">
                      <span className="shrink-0 font-bold text-red-600">{index + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Scale className="mb-3 h-10 w-10 text-red-300" />
              <h3 className="text-sm font-bold text-slate-800">Your concrete weight estimate will appear here</h3>
              <p className="mt-1 text-xs text-slate-500">
                Enter slab dimensions or concrete volume to calculate weight in pounds and kilograms.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}