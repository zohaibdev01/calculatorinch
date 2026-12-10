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
  Ruler,
  Box,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";
type InputMode = "dimensions" | "volume";

type RatioOption = {
  id: string;
  label: string;
  cement: number;
  sand: number;
  gravel: number;
};

type Result = {
  area: number | null;
  wetPrimary: number;
  dryPrimary: number;
  cuFt: number;
  cuYd: number;
  cuM: number;
  cementPrimary: number;
  sandPrimary: number;
  gravelPrimary: number;
  cementBags50kg: number;
  cementBags94lb: number;
  steps: string[];
};

type Props = {
  initialMode: string;
  initialDim1: string;
  initialDim2: string;
  initialDim3: string;
  initialVol: string;
  initialRatio: string;
  initialWaste: string;
  initialUnit: string;
  visual: ReactNode;
};

type Calculation = { ok: true; result: Result } | { ok: false; error: string };

const RATIOS: Record<string, RatioOption> = {
  "1:2:4": { id: "1:2:4", label: "1 : 2 : 4 (Slab / Footing)", cement: 1, sand: 2, gravel: 4 },
  "1:1.5:3": { id: "1:1.5:3", label: "1 : 1.5 : 3 (Structural)", cement: 1, sand: 1.5, gravel: 3 },
  "1:3:6": { id: "1:3:6", label: "1 : 3 : 6 (Lean / Sub-base)", cement: 1, sand: 3, gravel: 6 },
};

const DRY_FACTOR = 1.54;
const CEMENT_DENSITY_KG_M3 = 1440;
const CEMENT_DENSITY_LB_FT3 = 94;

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

function normalizeRatio(value: string): string {
  return RATIOS[value] ? value : "1:2:4";
}

function convertValue(value: string, factor: number, decimals = 4): string {
  if (!value.trim()) return "";
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return "";
  return Number((numeric * factor).toFixed(decimals)).toString();
}

function calculateMix(
  mode: InputMode,
  dim1Raw: string,
  dim2Raw: string,
  dim3Raw: string,
  volRaw: string,
  ratioKey: string,
  wasteRaw: string,
  unit: UnitSystem,
): Calculation {
  const ratio = RATIOS[normalizeRatio(ratioKey)];
  const totalParts = ratio.cement + ratio.sand + ratio.gravel;

  const wastePct = parseFiniteNonNegative(wasteRaw, 0);
  if (wastePct === null || wastePct > 100) {
    return { ok: false, error: "Waste factor must be between 0% and 100%." };
  }

  let area: number | null = null;
  let wetCuFt: number;
  let wetCuM: number;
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
      const depthFt = d / 12;
      area = l * w;
      const baseFt3 = area * depthFt;
      wetCuFt = baseFt3 * (1 + wastePct / 100);
      wetCuM = wetCuFt * 0.028316846592;
      steps.push(
        `Area = ${formatNumber(l, 2)} ft × ${formatNumber(w, 2)} ft = ${formatNumber(area, 2)} ft²`,
        `Wet volume (with ${formatNumber(wastePct, 1)}% waste) = ${formatNumber(wetCuFt, 2)} ft³ (${formatNumber(wetCuFt / 27, 3)} yd³)`,
      );
    } else {
      const depthM = d / 100;
      area = l * w;
      const baseM3 = area * depthM;
      wetCuM = baseM3 * (1 + wastePct / 100);
      wetCuFt = wetCuM * 35.3146667215;
      steps.push(
        `Area = ${formatNumber(l, 2)} m × ${formatNumber(w, 2)} m = ${formatNumber(area, 2)} m²`,
        `Wet volume (with ${formatNumber(wastePct, 1)}% waste) = ${formatNumber(wetCuM, 3)} m³ (${formatNumber(wetCuFt, 2)} ft³)`,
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
      wetCuFt = directVol * 27 * (1 + wastePct / 100);
      wetCuM = wetCuFt * 0.028316846592;
      steps.push(
        `Wet volume (with ${formatNumber(wastePct, 1)}% waste) = ${formatNumber(wetCuFt / 27, 3)} yd³ (${formatNumber(wetCuFt, 2)} ft³)`,
      );
    } else {
      wetCuM = directVol * (1 + wastePct / 100);
      wetCuFt = wetCuM * 35.3146667215;
      steps.push(
        `Wet volume (with ${formatNumber(wastePct, 1)}% waste) = ${formatNumber(wetCuM, 3)} m³ (${formatNumber(wetCuFt, 2)} ft³)`,
      );
    }
  }

  const dryCuFt = wetCuFt * DRY_FACTOR;
  const dryCuM = wetCuM * DRY_FACTOR;
  const dryCuYd = dryCuFt / 27;

  const cementFt3 = dryCuFt * (ratio.cement / totalParts);
  const sandFt3 = dryCuFt * (ratio.sand / totalParts);
  const gravelFt3 = dryCuFt * (ratio.gravel / totalParts);

  const cementM3 = dryCuM * (ratio.cement / totalParts);
  const sandM3 = dryCuM * (ratio.sand / totalParts);
  const gravelM3 = dryCuM * (ratio.gravel / totalParts);

  const cementBags94lb = Math.ceil((cementFt3 * CEMENT_DENSITY_LB_FT3) / 94);
  const cementBags50kg = Math.ceil((cementM3 * CEMENT_DENSITY_KG_M3) / 50);

  steps.push(
    `Dry volume (${DRY_FACTOR}×) = ${formatNumber(unit === "imperial" ? dryCuYd : dryCuM, 3)} ${unit === "imperial" ? "yd³" : "m³"} (ratio ${ratio.id}, total parts ${totalParts})`,
    `Cement = ${formatNumber(unit === "imperial" ? cementFt3 / 27 : cementM3, 3)} ${unit === "imperial" ? "yd³" : "m³"} (~${cementBags94lb} × 94lb / ${cementBags50kg} × 50kg bags)`,
    `Sand = ${formatNumber(unit === "imperial" ? sandFt3 / 27 : sandM3, 3)} ${unit === "imperial" ? "yd³" : "m³"}`,
    `Gravel = ${formatNumber(unit === "imperial" ? gravelFt3 / 27 : gravelM3, 3)} ${unit === "imperial" ? "yd³" : "m³"}`,
  );

  return {
    ok: true,
    result: {
      area,
      wetPrimary: unit === "imperial" ? wetCuFt / 27 : wetCuM,
      dryPrimary: unit === "imperial" ? dryCuYd : dryCuM,
      cuFt: dryCuFt,
      cuYd: dryCuYd,
      cuM: dryCuM,
      cementPrimary: unit === "imperial" ? cementFt3 / 27 : cementM3,
      sandPrimary: unit === "imperial" ? sandFt3 / 27 : sandM3,
      gravelPrimary: unit === "imperial" ? gravelFt3 / 27 : gravelM3,
      cementBags50kg,
      cementBags94lb,
      steps,
    },
  };
}

export default function ConcreteMixCalculatorClient({
  initialMode,
  initialDim1,
  initialDim2,
  initialDim3,
  initialVol,
  initialRatio,
  initialWaste,
  initialUnit,
  visual,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const id = useId();

  const initialNormalizedUnit = normalizeUnit(initialUnit);
  const [mode, setMode] = useState<InputMode>(normalizeMode(initialMode));
  const [dim1, setDim1] = useState(initialDim1 ?? "");
  const [dim2, setDim2] = useState(initialDim2 ?? "");
  const [dim3, setDim3] = useState(initialDim3 ?? "");
  const [vol, setVol] = useState(initialVol ?? "");
  const [ratio, setRatio] = useState(normalizeRatio(initialRatio));
  const [waste, setWaste] = useState(initialWaste || "10");
  const [unit, setUnit] = useState<UnitSystem>(initialNormalizedUnit);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<Result | null>(() => {
    const m = normalizeMode(initialMode);
    if (m === "dimensions" && (!initialDim1 || !initialDim2 || !initialDim3)) return null;
    if (m === "volume" && !initialVol) return null;
    const attempt = calculateMix(
      m,
      initialDim1,
      initialDim2,
      initialDim3,
      initialVol,
      initialRatio,
      initialWaste || "10",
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
    url.searchParams.set("ratio", ratio);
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
    const attempt = calculateMix(mode, dim1, dim2, dim3, vol, ratio, waste, unit);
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
    setRatio("1:2:4");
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
    } else {
      setDim1((cur) => convertValue(cur, 1 / 0.3048));
      setDim2((cur) => convertValue(cur, 1 / 0.3048));
      setDim3((cur) => convertValue(cur, 1 / 2.54));
      setVol((cur) => convertValue(cur, 1 / ydToM3));
    }
    setUnit(nextUnit);
    setResult(null);
    setError("");
    setCopied(false);
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono text-slate-900 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-100";

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <section
        aria-labelledby={`${id}-inputs-heading`}
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:col-span-5"
      >
        <div className="mb-5 flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <h2 id={`${id}-inputs-heading`} className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <Layers aria-hidden="true" className="h-5 w-5 text-red-600" /> Mix Inputs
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
                Imperial (in / ft / yd³)
              </button>
              <button
                type="button"
                aria-pressed={unit === "metric"}
                onClick={() => handleUnitChange("metric")}
                className={`flex-1 rounded-md py-1.5 text-xs font-semibold transition ${
                  unit === "metric" ? "bg-white text-red-600 shadow-sm" : "text-slate-500"
                }`}
              >
                Metric (cm / m / m³)
              </button>
            </div>
          </fieldset>

          {mode === "dimensions" ? (
            <>
              <div>
                <label htmlFor={`${id}-l`} className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Length ({unit === "imperial" ? "feet" : "meters"})
                </label>
                <input id={`${id}-l`} type="number" min="0" step="any" value={dim1} onChange={(e) => { setDim1(e.target.value); setResult(null); }} placeholder={unit === "imperial" ? "e.g. 20" : "e.g. 6"} className={inputClass} />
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
              <input id={`${id}-vol`} type="number" min="0" step="any" value={vol} onChange={(e) => { setVol(e.target.value); setResult(null); }} placeholder={unit === "imperial" ? "e.g. 2.5" : "e.g. 2.0"} className={inputClass} />
            </div>
          )}

          <div>
            <label htmlFor={`${id}-ratio`} className="mb-1.5 block text-sm font-semibold text-slate-800">
              Mix Ratio (Cement : Sand : Gravel)
            </label>
            <select id={`${id}-ratio`} value={ratio} onChange={(e) => { setRatio(e.target.value); setResult(null); }} className={inputClass}>
              {Object.values(RATIOS).map((r) => (
                <option key={r.id} value={r.id}>{r.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`${id}-waste`} className="mb-1.5 block text-sm font-semibold text-slate-800">
              Waste factor (%)
            </label>
            <input id={`${id}-waste`} type="number" min="0" max="100" step="any" value={waste} onChange={(e) => { setWaste(e.target.value); setResult(null); }} className={inputClass} />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 font-bold text-white shadow-sm transition hover:bg-red-700"
          >
            <Layers aria-hidden="true" className="h-5 w-5" /> Calculate Mix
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
            Concrete Mix Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {result ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50/70 p-4 text-center">
                  <p className="mb-1 text-[11px] font-bold uppercase text-slate-600">Dry Material Volume</p>
                  <p className="text-2xl font-extrabold text-red-950">
                    {formatNumber(result.dryPrimary, 3)} {unit === "imperial" ? "yd³" : "m³"}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Wet: {formatNumber(result.wetPrimary, 3)} {unit === "imperial" ? "yd³" : "m³"}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="mb-1 text-[11px] font-bold uppercase text-slate-600">Estimated Cement Bags</p>
                  <p className="text-2xl font-extrabold text-slate-950">
                    {unit === "imperial" ? `${result.cementBags94lb} (94 lb)` : `${result.cementBags50kg} (50 kg)`}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {unit === "imperial" ? `${result.cementBags50kg} × 50 kg bags` : `${result.cementBags94lb} × 94 lb bags`}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  Ingredient Breakdown ({unit === "imperial" ? "yd³" : "m³"})
                </p>
                <ul className="space-y-1 font-mono text-xs text-slate-800 sm:text-sm">
                  <li className="flex justify-between">
                    <span>Cement:</span>
                    <strong>{formatNumber(result.cementPrimary, 3)} {unit === "imperial" ? "yd³" : "m³"}</strong>
                  </li>
                  <li className="flex justify-between">
                    <span>Sand:</span>
                    <strong>{formatNumber(result.sandPrimary, 3)} {unit === "imperial" ? "yd³" : "m³"}</strong>
                  </li>
                  <li className="flex justify-between">
                    <span>Gravel:</span>
                    <strong>{formatNumber(result.gravelPrimary, 3)} {unit === "imperial" ? "yd³" : "m³"}</strong>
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
              <Layers className="mb-3 h-10 w-10 text-red-300" />
              <h3 className="text-sm font-bold text-slate-800">Your concrete mix quantities will appear here</h3>
              <p className="mt-1 text-xs text-slate-500">
                Enter slab dimensions or volume and select a mix ratio to calculate cement, sand, and gravel.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}