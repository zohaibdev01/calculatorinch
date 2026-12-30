// app/concrete/sand-calculator/sand-calculator-client.tsx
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
  Circle,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";
type BedShape = "rectangular" | "circular";

type Result = {
  area: number;
  volumeBase: number;
  volumeTotal: number;
  cuFt: number;
  cuYd: number;
  cuM: number;
  tons: number;
  tonnes: number;
  lbs: number;
  kg: number;
  bags50lb: number;
  bags80lb: number;
  bags25kg: number;
  steps: string[];
};

type Props = {
  initialShape: string;
  initialDim1: string;
  initialDim2: string;
  initialDim3: string;
  initialDensity: string;
  initialWaste: string;
  initialUnit: string;
  visual?: ReactNode;
};

type Calculation = { ok: true; result: Result } | { ok: false; error: string };

// Typical dry loose sand: ~2,550 lb/yd³ = 1.275 short tons/yd³ (~1.52 tonnes/m³)
const DEFAULT_DENSITY_IMPERIAL = 1.275; // short tons per cu yd
const DEFAULT_DENSITY_METRIC = 1.52; // metric tonnes per cu m
const BAG_50LB_CU_FT = 0.5;
const BAG_80LB_CU_FT = 0.67;
const BAG_25KG_CU_M = 0.0156;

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

function calculateSand(
  shape: BedShape,
  dim1Raw: string,
  dim2Raw: string,
  dim3Raw: string,
  densityRaw: string,
  wasteRaw: string,
  unit: UnitSystem,
): Calculation {
  const dim1 = parseFinitePositive(dim1Raw);
  const dim2 = shape === "rectangular" ? parseFinitePositive(dim2Raw) : 0;
  const dim3 = parseFinitePositive(dim3Raw);

  if (dim1 === null || dim3 === null || (shape === "rectangular" && dim2 === null)) {
    return {
      ok: false,
      error: "Enter a valid number greater than zero for all required dimensions.",
    };
  }

  const densityText = densityRaw.trim();
  const fallbackDensity =
    unit === "imperial" ? DEFAULT_DENSITY_IMPERIAL : DEFAULT_DENSITY_METRIC;
  const density = densityText === "" ? fallbackDensity : parseFinitePositive(densityText);
  if (density === null) {
    return {
      ok: false,
      error: "Enter a valid sand bulk density greater than zero.",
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
  let area: number;
  let volumeBase: number;
  let volumeTotal: number;
  let cuFt: number;
  let cuYd: number;
  let cuM: number;
  let tons: number;
  let tonnes: number;
  let lbs: number;
  let kg: number;

  if (shape === "rectangular") {
    const length = dim1;
    const width = dim2 ?? 0;
    const depth = dim3;

    if (unit === "imperial") {
      const depthFt = depth / 12;
      area = length * width;
      volumeBase = area * depthFt;
      volumeTotal = volumeBase * (1 + wastePct / 100);
      cuFt = volumeTotal;
      cuYd = volumeTotal / 27;
      cuM = volumeTotal * 0.028316846592;
      tons = cuYd * density;
      tonnes = tons * 0.90718474;
      lbs = tons * 2000;
      kg = tonnes * 1000;

      steps.push(
        `Length = ${formatNumber(length, 2)} ft, Width = ${formatNumber(width, 2)} ft`,
        `Area = ${formatNumber(length, 2)} ft × ${formatNumber(width, 2)} ft = ${formatNumber(area, 2)} ft²`,
        `Depth = ${formatNumber(depth, 2)} in ÷ 12 = ${formatNumber(depthFt, 4)} ft`,
        `Base volume = ${formatNumber(area, 2)} ft² × ${formatNumber(depthFt, 4)} ft = ${formatNumber(volumeBase, 3)} ft³`,
        `Base cubic yards = ${formatNumber(volumeBase, 3)} ÷ 27 = ${formatNumber(volumeBase / 27, 3)} yd³`,
        `Waste & compaction allowance = ${formatNumber(volumeBase / 27, 3)} × ${formatNumber(wastePct / 100, 4)} = ${formatNumber((volumeBase / 27) * (wastePct / 100), 3)} yd³`,
        `Total volume with ${formatNumber(wastePct, 1)}% waste = ${formatNumber(cuYd, 3)} yd³ (${formatNumber(cuFt, 2)} ft³ / ${formatNumber(cuM, 3)} m³)`,
        `Estimated weight = ${formatNumber(cuYd, 3)} yd³ × ${formatNumber(density, 3)} tons/yd³ = ${formatNumber(tons, 2)} short tons (${formatNumber(lbs, 0)} lb / ${formatNumber(tonnes, 2)} tonnes)`,
      );
    } else {
      const depthM = depth / 100;
      area = length * width;
      volumeBase = area * depthM;
      volumeTotal = volumeBase * (1 + wastePct / 100);
      cuM = volumeTotal;
      cuFt = volumeTotal * 35.3146667215;
      cuYd = volumeTotal * 1.3079506193;
      tonnes = cuM * density;
      tons = tonnes * 1.10231131;
      kg = tonnes * 1000;
      lbs = tons * 2000;

      steps.push(
        `Length = ${formatNumber(length, 2)} m, Width = ${formatNumber(width, 2)} m`,
        `Area = ${formatNumber(length, 2)} m × ${formatNumber(width, 2)} m = ${formatNumber(area, 2)} m²`,
        `Depth = ${formatNumber(depth, 2)} cm ÷ 100 = ${formatNumber(depthM, 4)} m`,
        `Base volume = ${formatNumber(area, 2)} m² × ${formatNumber(depthM, 4)} m = ${formatNumber(volumeBase, 4)} m³`,
        `Waste & compaction allowance = ${formatNumber(volumeBase, 4)} × ${formatNumber(wastePct / 100, 4)} = ${formatNumber(volumeBase * (wastePct / 100), 4)} m³`,
        `Total volume with ${formatNumber(wastePct, 1)}% waste = ${formatNumber(cuM, 4)} m³ (${formatNumber(cuFt, 2)} ft³ / ${formatNumber(cuYd, 3)} yd³)`,
        `Estimated weight = ${formatNumber(cuM, 4)} m³ × ${formatNumber(density, 2)} t/m³ = ${formatNumber(tonnes, 2)} tonnes (${formatNumber(kg, 0)} kg / ${formatNumber(tons, 2)} short tons)`,
      );
    }
  } else {
    const diameter = dim1;
    const depth = dim3;

    if (unit === "imperial") {
      const radius = diameter / 2;
      const depthFt = depth / 12;
      area = Math.PI * radius * radius;
      volumeBase = area * depthFt;
      volumeTotal = volumeBase * (1 + wastePct / 100);
      cuFt = volumeTotal;
      cuYd = volumeTotal / 27;
      cuM = volumeTotal * 0.028316846592;
      tons = cuYd * density;
      tonnes = tons * 0.90718474;
      lbs = tons * 2000;
      kg = tonnes * 1000;

      steps.push(
        `Diameter = ${formatNumber(diameter, 2)} ft → Radius = ${formatNumber(radius, 2)} ft`,
        `Area = π × (${formatNumber(radius, 2)} ft)² = ${formatNumber(area, 2)} ft²`,
        `Depth = ${formatNumber(depth, 2)} in ÷ 12 = ${formatNumber(depthFt, 4)} ft`,
        `Base volume = ${formatNumber(area, 2)} ft² × ${formatNumber(depthFt, 4)} ft = ${formatNumber(volumeBase, 3)} ft³`,
        `Base cubic yards = ${formatNumber(volumeBase, 3)} ÷ 27 = ${formatNumber(volumeBase / 27, 3)} yd³`,
        `Waste & compaction allowance = ${formatNumber(volumeBase / 27, 3)} × ${formatNumber(wastePct / 100, 4)} = ${formatNumber((volumeBase / 27) * (wastePct / 100), 3)} yd³`,
        `Total volume with ${formatNumber(wastePct, 1)}% waste = ${formatNumber(cuYd, 3)} yd³ (${formatNumber(cuFt, 2)} ft³ / ${formatNumber(cuM, 3)} m³)`,
        `Estimated weight = ${formatNumber(cuYd, 3)} yd³ × ${formatNumber(density, 3)} tons/yd³ = ${formatNumber(tons, 2)} short tons (${formatNumber(lbs, 0)} lb / ${formatNumber(tonnes, 2)} tonnes)`,
      );
    } else {
      const radius = diameter / 2;
      const depthM = depth / 100;
      area = Math.PI * radius * radius;
      volumeBase = area * depthM;
      volumeTotal = volumeBase * (1 + wastePct / 100);
      cuM = volumeTotal;
      cuFt = volumeTotal * 35.3146667215;
      cuYd = volumeTotal * 1.3079506193;
      tonnes = cuM * density;
      tons = tonnes * 1.10231131;
      kg = tonnes * 1000;
      lbs = tons * 2000;

      steps.push(
        `Diameter = ${formatNumber(diameter, 2)} m → Radius = ${formatNumber(radius, 2)} m`,
        `Area = π × (${formatNumber(radius, 2)} m)² = ${formatNumber(area, 2)} m²`,
        `Depth = ${formatNumber(depth, 2)} cm ÷ 100 = ${formatNumber(depthM, 4)} m`,
        `Base volume = ${formatNumber(area, 2)} m² × ${formatNumber(depthM, 4)} m = ${formatNumber(volumeBase, 4)} m³`,
        `Waste & compaction allowance = ${formatNumber(volumeBase, 4)} × ${formatNumber(wastePct / 100, 4)} = ${formatNumber(volumeBase * (wastePct / 100), 4)} m³`,
        `Total volume with ${formatNumber(wastePct, 1)}% waste = ${formatNumber(cuM, 4)} m³ (${formatNumber(cuFt, 2)} ft³ / ${formatNumber(cuYd, 3)} yd³)`,
        `Estimated weight = ${formatNumber(cuM, 4)} m³ × ${formatNumber(density, 2)} t/m³ = ${formatNumber(tonnes, 2)} tonnes (${formatNumber(kg, 0)} kg / ${formatNumber(tons, 2)} short tons)`,
      );
    }
  }

  const allValues = [area, volumeBase, volumeTotal, cuFt, cuYd, cuM, tons, tonnes, lbs, kg];
  if (!allValues.every(Number.isFinite) || allValues.some((value) => value < 0)) {
    return {
      ok: false,
      error: "These dimensions are too large to calculate safely. Please check your values.",
    };
  }

  const result: Result = {
    area,
    volumeBase,
    volumeTotal,
    cuFt,
    cuYd,
    cuM,
    tons,
    tonnes,
    lbs,
    kg,
    bags50lb: Math.ceil(cuFt / BAG_50LB_CU_FT),
    bags80lb: Math.ceil(cuFt / BAG_80LB_CU_FT),
    bags25kg: Math.ceil(cuM / BAG_25KG_CU_M),
    steps,
  };

  return { ok: true, result };
}

function normalizeUnit(value: string): UnitSystem {
  return value === "metric" ? "metric" : "imperial";
}

function normalizeShape(value: string): BedShape {
  return value === "circular" ? "circular" : "rectangular";
}

function convertDimension(value: string, factor: number): string {
  if (!value.trim()) return "";
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return "";
  return Number((numeric * factor).toFixed(4)).toString();
}

export default function SandCalculatorClient({
  initialShape,
  initialDim1,
  initialDim2,
  initialDim3,
  initialDensity,
  initialWaste,
  initialUnit,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const id = useId();

  const initialNormalizedUnit = normalizeUnit(initialUnit);
  const defaultDensityStr =
    initialNormalizedUnit === "imperial"
      ? String(DEFAULT_DENSITY_IMPERIAL)
      : String(DEFAULT_DENSITY_METRIC);

  const [shape, setShape] = useState<BedShape>(normalizeShape(initialShape));
  const [dim1, setDim1] = useState(initialDim1 ?? "");
  const [dim2, setDim2] = useState(initialDim2 ?? "");
  const [dim3, setDim3] = useState(initialDim3 ?? "");
  const [density, setDensity] = useState(initialDensity || defaultDensityStr);
  const [waste, setWaste] = useState(initialWaste || "10");
  const [unit, setUnit] = useState<UnitSystem>(initialNormalizedUnit);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [result, setResult] = useState<Result | null>(() => {
    if (
      !initialDim1 ||
      !initialDim3 ||
      (normalizeShape(initialShape) === "rectangular" && !initialDim2)
    )
      return null;
    const attempt = calculateSand(
      normalizeShape(initialShape),
      initialDim1,
      initialDim2,
      initialDim3,
      initialDensity || defaultDensityStr,
      initialWaste || "10",
      initialNormalizedUnit,
    );
    return attempt.ok ? attempt.result : null;
  });

  const depthPresets =
    unit === "imperial"
      ? [
          { label: "1 in", value: "1" },
          { label: "2 in", value: "2" },
          { label: "3 in", value: "3" },
          { label: "4 in", value: "4" },
        ]
      : [
          { label: "2.5 cm", value: "2.5" },
          { label: "5 cm", value: "5" },
          { label: "7.5 cm", value: "7.5" },
          { label: "10 cm", value: "10" },
        ];

  const sandPresets =
    unit === "imperial"
      ? [
          { label: "Dry Loose (1.275)", value: "1.275" },
          { label: "Mason / Concrete (1.45)", value: "1.45" },
          { label: "Wet Sand (1.60)", value: "1.6" },
        ]
      : [
          { label: "Dry Loose (1.52)", value: "1.52" },
          { label: "Mason / Concrete (1.72)", value: "1.72" },
          { label: "Wet Sand (1.90)", value: "1.9" },
        ];

  function buildShareUrl(): string {
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("shape", shape);
    if (dim1.trim()) url.searchParams.set("l", dim1.trim());
    if (dim2.trim() && shape === "rectangular") url.searchParams.set("w", dim2.trim());
    if (dim3.trim()) url.searchParams.set("d", dim3.trim());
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
    const attempt = calculateSand(shape, dim1, dim2, dim3, density, waste, unit);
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
    setDensity(
      unit === "imperial"
        ? String(DEFAULT_DENSITY_IMPERIAL)
        : String(DEFAULT_DENSITY_METRIC),
    );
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
      if (shape === "rectangular") setDim2((current) => convertDimension(current, 0.3048));
      setDim3((current) => convertDimension(current, 2.54));
      setDensity(String(DEFAULT_DENSITY_METRIC));
    } else {
      setDim1((current) => convertDimension(current, 1 / 0.3048));
      if (shape === "rectangular") setDim2((current) => convertDimension(current, 1 / 0.3048));
      setDim3((current) => convertDimension(current, 1 / 2.54));
      setDensity(String(DEFAULT_DENSITY_IMPERIAL));
    }

    setUnit(nextUnit);
    setResult(null);
    setError("");
    setCopied(false);
  }

  function handleShapeChange(nextShape: BedShape) {
    if (nextShape === shape) return;
    setShape(nextShape);
    setDim1("");
    setDim2("");
    setDim3("");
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
    <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
      <section
        aria-labelledby={`${id}-inputs-heading`}
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:col-span-5"
      >
        <div className="mb-5 flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <h2
            id={`${id}-inputs-heading`}
            className="flex items-center gap-2 text-lg font-bold text-slate-900"
          >
            <Layers aria-hidden="true" className="h-5 w-5 text-red-600" /> Sand Inputs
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
                Area Shape
              </legend>
              <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
                <button
                  type="button"
                  aria-pressed={shape === "rectangular"}
                  onClick={() => handleShapeChange("rectangular")}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-semibold transition ${
                    shape === "rectangular"
                      ? "bg-white text-red-600 shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  <Square className="h-3.5 w-3.5" /> Rectangular
                </button>
                <button
                  type="button"
                  aria-pressed={shape === "circular"}
                  onClick={() => handleShapeChange("circular")}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-semibold transition ${
                    shape === "circular"
                      ? "bg-white text-red-600 shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  <Circle className="h-3.5 w-3.5" /> Circular
                </button>
              </div>
            </fieldset>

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
                  Imperial (in / ft)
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
                  Metric (cm / m)
                </button>
              </div>
            </fieldset>
          </div>

          {shape === "rectangular" ? (
            <>
              <div>
                <label
                  htmlFor={`${id}-dim1`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Length ({unit === "imperial" ? "feet" : "meters"})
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
                  placeholder={unit === "imperial" ? "e.g. 20" : "e.g. 6"}
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor={`${id}-dim2`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Width ({unit === "imperial" ? "feet" : "meters"})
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
                  placeholder={unit === "imperial" ? "e.g. 10" : "e.g. 3"}
                  className={inputClass}
                />
              </div>
            </>
          ) : (
            <div>
              <label
                htmlFor={`${id}-dim1`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Diameter ({unit === "imperial" ? "feet" : "meters"})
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
                placeholder={unit === "imperial" ? "e.g. 12" : "e.g. 3.6"}
                className={inputClass}
              />
            </div>
          )}

          <div>
            <label
              htmlFor={`${id}-dim3`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Depth ({unit === "imperial" ? "inches" : "centimeters"})
            </label>
            <input
              id={`${id}-dim3`}
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              required
              value={dim3}
              onChange={(e) => {
                setDim3(e.target.value);
                setResult(null);
                setCopied(false);
              }}
              placeholder={unit === "imperial" ? "e.g. 2" : "e.g. 5"}
              className={inputClass}
            />
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {depthPresets.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => {
                    setDim3(p.value);
                    setResult(null);
                    setCopied(false);
                  }}
                  className={presetBtnClass(dim3 === p.value)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-1">
            <button
              type="button"
              onClick={() => setShowAdvanced((prev) => !prev)}
              aria-expanded={showAdvanced}
              className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <span>Advanced options (sand density, waste factor)</span>
              <span className="text-slate-500">{showAdvanced ? "Hide -" : "Show +"}</span>
            </button>
          </div>

          {showAdvanced && (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
          <div>
            <label
              htmlFor={`${id}-density`}
              className="mb-1.5 flex justify-between gap-2 text-sm font-semibold text-slate-800"
            >
              Bulk density ({unit === "imperial" ? "tons/yd³" : "tonnes/m³"})
              <span className="text-[11px] font-normal text-slate-500">
                Typical: {unit === "imperial" ? "1.275" : "1.52"}
              </span>
            </label>
            <input
              id={`${id}-density`}
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={density}
              onChange={(e) => {
                setDensity(e.target.value);
                setResult(null);
                setCopied(false);
              }}
              placeholder={unit === "imperial" ? "1.275" : "1.52"}
              className={inputClass}
            />
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {sandPresets.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => {
                    setDensity(s.value);
                    setResult(null);
                    setCopied(false);
                  }}
                  className={presetBtnClass(density === s.value)}
                >
                  {s.label}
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
              Covers compaction settlement, uneven subgrades, and spillage.
            </p>
          </div>

            </div>
          )}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 font-bold text-white shadow-sm transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
          >
            <Layers aria-hidden="true" className="h-5 w-5" /> Calculate Sand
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
            Sand Results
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
                    Estimated Weight ({unit === "imperial" ? "short tons" : "tonnes"})
                  </p>
                  <p className="text-2xl font-extrabold text-slate-950">
                    {unit === "imperial"
                      ? formatNumber(result.tons)
                      : formatNumber(result.tonnes)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {unit === "imperial"
                      ? `${formatNumber(result.lbs, 0)} lb`
                      : `${formatNumber(result.kg, 0)} kg`}
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Area &amp; Base Volume (No Waste)
                  </p>
                  <ul className="space-y-1 font-mono text-xs text-slate-800 sm:text-sm">
                    <li className="flex justify-between">
                      <span>Surface area:</span>
                      <strong>
                        {formatNumber(result.area, 1)}{" "}
                        {unit === "imperial" ? "sq ft" : "sq m"}
                      </strong>
                    </li>
                    <li className="flex justify-between">
                      <span>Base volume:</span>
                      <strong>
                        {unit === "imperial"
                          ? `${formatNumber(result.volumeBase / 27, 3)} yd³`
                          : `${formatNumber(result.volumeBase, 3)} m³`}
                      </strong>
                    </li>
                  </ul>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Estimated Bag Quantities
                  </p>
                  <ul className="space-y-1 font-mono text-xs text-slate-800 sm:text-sm">
                    <li className="flex justify-between">
                      <span>50 lb bags (~0.50 ft³):</span>
                      <strong>{result.bags50lb}</strong>
                    </li>
                    <li className="flex justify-between">
                      <span>80 lb bags (~0.67 ft³):</span>
                      <strong>{result.bags80lb}</strong>
                    </li>
                    <li className="flex justify-between">
                      <span>25 kg bags (~0.0156 m³):</span>
                      <strong>{result.bags25kg}</strong>
                    </li>
                  </ul>
                </div>
              </div>

              <p className="rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-[11px] leading-relaxed text-amber-900">
                Weight estimates depend on sand gradation, moisture content, and compaction (defaulting to ~1.275 short tons/yd³ or ~1.52 tonnes/m³ for dry loose sand). Bag counts are approximate; verify exact weight and yield on the bag or with your supplier.
              </p>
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
                Your sand results will appear here
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Enter your area dimensions and depth, then calculate sand volume and weight.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}