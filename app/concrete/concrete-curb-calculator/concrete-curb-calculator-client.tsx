// app/concrete/concrete-curb-calculator/concrete-curb-calculator-client.tsx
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
type CurbShape = "rectangular" | "curb_gutter";

type Result = {
  volumeBase: number;
  volumeTotal: number;
  cuFt: number;
  cuYd: number;
  cuM: number;
  bags60: number;
  bags80: number;
  bags40: number;
  bags50kg: number;
  bags25kg: number;
  steps: string[];
};

type Props = {
  initialShape: string;
  initialDim1: string;
  initialDim2: string;
  initialDim3: string;
  initialDim4?: string;
  initialDim5?: string;
  initialWaste: string;
  initialUnit: string;
  visual: ReactNode;
};

type Calculation = { ok: true; result: Result } | { ok: false; error: string };

const BAG_YIELDS = {
  imperial: { bag80: 0.6, bag60: 0.45, bag40: 0.3 },
  metric: { bag50kg: 0.035, bag25kg: 0.0175 },
} as const;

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

function parseOptionalPositive(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return 0;
  return parseFinitePositive(trimmed);
}

function calculateConcrete(
  shape: CurbShape,
  dim1Raw: string,
  dim2Raw: string,
  dim3Raw: string,
  dim4Raw: string,
  dim5Raw: string,
  wasteRaw: string,
  unit: UnitSystem,
): Calculation {
  const dim1 = parseFinitePositive(dim1Raw); // Length (ft or m)
  const dim2 = parseFinitePositive(dim2Raw); // Curb Height / Depth (in or cm)
  const dim3 = parseFinitePositive(dim3Raw); // Curb Width (in or cm)
  const dim4 = shape === "curb_gutter" ? parseFinitePositive(dim4Raw) : 0; // Gutter Flag Width (in or cm)
  const dim5 = shape === "curb_gutter" ? parseOptionalPositive(dim5Raw) : 0; // Optional Flag Thickness (in or cm)

  if (
    dim1 === null ||
    dim2 === null ||
    dim3 === null ||
    (shape === "curb_gutter" && (dim4 === null || dim5 === null))
  ) {
    return {
      ok: false,
      error: "Enter a valid number greater than zero for all required dimensions.",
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
  let volumeBase: number;
  let volumeTotal: number;
  let cuFt: number;
  let cuYd: number;
  let cuM: number;

  const length = dim1;
  const height = dim2;
  const width = dim3;
  const gutterWidth = dim4 ?? 0;
  const explicitFlagThickness = dim5 ?? 0;

  if (shape === "rectangular") {
    if (unit === "imperial") {
      const heightFt = height / 12;
      const widthFt = width / 12;
      const crossSectionSqFt = heightFt * widthFt;
      volumeBase = crossSectionSqFt * length;
      volumeTotal = volumeBase * (1 + wastePct / 100);
      cuFt = volumeTotal;
      cuYd = volumeTotal / 27;
      cuM = volumeTotal * 0.028316846592;

      steps.push(
        `Convert height to feet: ${formatNumber(height, 4)} in ÷ 12 = ${formatNumber(heightFt, 5)} ft`,
        `Convert width to feet: ${formatNumber(width, 4)} in ÷ 12 = ${formatNumber(widthFt, 5)} ft`,
        `Calculate cross-sectional area: ${formatNumber(heightFt, 5)} ft × ${formatNumber(widthFt, 5)} ft = ${formatNumber(crossSectionSqFt, 5)} sq ft`,
        `Base volume: ${formatNumber(crossSectionSqFt, 5)} sq ft × ${formatNumber(length, 4)} ft length = ${formatNumber(volumeBase, 4)} cu ft`,
        `Waste allowance: ${formatNumber(volumeBase, 4)} × ${formatNumber(wastePct / 100, 4)} = ${formatNumber(volumeBase * (wastePct / 100), 4)} cu ft`,
        `Total volume: ${formatNumber(volumeBase, 4)} + ${formatNumber(volumeBase * (wastePct / 100), 4)} = ${formatNumber(volumeTotal, 4)} cu ft`,
        `Cubic yards: ${formatNumber(volumeTotal, 4)} ÷ 27 = ${formatNumber(cuYd, 4)} cu yd`,
      );
    } else {
      const heightM = height / 100;
      const widthM = width / 100;
      const crossSectionSqM = heightM * widthM;
      volumeBase = crossSectionSqM * length;
      volumeTotal = volumeBase * (1 + wastePct / 100);
      cuM = volumeTotal;
      cuFt = volumeTotal * 35.3146667215;
      cuYd = volumeTotal * 1.3079506193;

      steps.push(
        `Convert height to meters: ${formatNumber(height, 4)} cm ÷ 100 = ${formatNumber(heightM, 5)} m`,
        `Convert width to meters: ${formatNumber(width, 4)} cm ÷ 100 = ${formatNumber(widthM, 5)} m`,
        `Calculate cross-sectional area: ${formatNumber(heightM, 5)} m × ${formatNumber(widthM, 5)} m = ${formatNumber(crossSectionSqM, 5)} sq m`,
        `Base volume: ${formatNumber(crossSectionSqM, 5)} sq m × ${formatNumber(length, 4)} m length = ${formatNumber(volumeBase, 5)} cu m`,
        `Waste allowance: ${formatNumber(volumeBase, 5)} × ${formatNumber(wastePct / 100, 4)} = ${formatNumber(volumeBase * (wastePct / 100), 5)} cu m`,
        `Total volume: ${formatNumber(volumeBase, 5)} + ${formatNumber(volumeBase * (wastePct / 100), 5)} = ${formatNumber(volumeTotal, 5)} cu m`,
        `Cubic feet: ${formatNumber(volumeTotal, 5)} × 35.3147 = ${formatNumber(cuFt, 4)} cu ft`,
      );
    }
  } else {
    if (unit === "imperial") {
      const heightFt = height / 12;
      const widthFt = width / 12;
      const gutterWidthFt = gutterWidth / 12;
      const hasCustomFlag = explicitFlagThickness > 0;
      const flagThicknessFt = hasCustomFlag
        ? explicitFlagThickness / 12
        : heightFt * 0.5;

      const curbAreaSqFt = heightFt * widthFt;
      const gutterAreaSqFt = flagThicknessFt * gutterWidthFt;
      const totalAreaSqFt = curbAreaSqFt + gutterAreaSqFt;

      volumeBase = totalAreaSqFt * length;
      volumeTotal = volumeBase * (1 + wastePct / 100);
      cuFt = volumeTotal;
      cuYd = volumeTotal / 27;
      cuM = volumeTotal * 0.028316846592;

      steps.push(
        `Convert dimensions to feet: Height = ${formatNumber(heightFt, 4)} ft, Curb Width = ${formatNumber(widthFt, 4)} ft, Gutter Width = ${formatNumber(gutterWidthFt, 4)} ft`,
        `Curb section area: ${formatNumber(heightFt, 4)} ft × ${formatNumber(widthFt, 4)} ft = ${formatNumber(curbAreaSqFt, 4)} sq ft`,
        `Gutter flag area (${hasCustomFlag ? "entered" : "est. 0.5× height"} depth ${formatNumber(flagThicknessFt, 4)} ft): ${formatNumber(flagThicknessFt, 4)} ft × ${formatNumber(gutterWidthFt, 4)} ft = ${formatNumber(gutterAreaSqFt, 4)} sq ft`,
        `Total profile cross-section: ${formatNumber(curbAreaSqFt, 4)} + ${formatNumber(gutterAreaSqFt, 4)} = ${formatNumber(totalAreaSqFt, 4)} sq ft`,
        `Base volume: ${formatNumber(totalAreaSqFt, 4)} sq ft × ${formatNumber(length, 4)} ft length = ${formatNumber(volumeBase, 4)} cu ft`,
        `Total volume (incl. ${formatNumber(wastePct, 1)}% waste): ${formatNumber(volumeTotal, 4)} cu ft (${formatNumber(cuYd, 4)} cu yd)`,
      );
    } else {
      const heightM = height / 100;
      const widthM = width / 100;
      const gutterWidthM = gutterWidth / 100;
      const hasCustomFlag = explicitFlagThickness > 0;
      const flagThicknessM = hasCustomFlag
        ? explicitFlagThickness / 100
        : heightM * 0.5;

      const curbAreaSqM = heightM * widthM;
      const gutterAreaSqM = flagThicknessM * gutterWidthM;
      const totalAreaSqM = curbAreaSqM + gutterAreaSqM;

      volumeBase = totalAreaSqM * length;
      volumeTotal = volumeBase * (1 + wastePct / 100);
      cuM = volumeTotal;
      cuFt = volumeTotal * 35.3146667215;
      cuYd = volumeTotal * 1.3079506193;

      steps.push(
        `Convert dimensions to meters: Height = ${formatNumber(heightM, 4)} m, Curb Width = ${formatNumber(widthM, 4)} m, Gutter Width = ${formatNumber(gutterWidthM, 4)} m`,
        `Curb section area: ${formatNumber(heightM, 4)} m × ${formatNumber(widthM, 4)} m = ${formatNumber(curbAreaSqM, 4)} sq m`,
        `Gutter flag area (${hasCustomFlag ? "entered" : "est. 0.5× height"} depth ${formatNumber(flagThicknessM, 4)} m): ${formatNumber(flagThicknessM, 4)} m × ${formatNumber(gutterWidthM, 4)} m = ${formatNumber(gutterAreaSqM, 4)} sq m`,
        `Total profile cross-section: ${formatNumber(curbAreaSqM, 4)} + ${formatNumber(gutterAreaSqM, 4)} = ${formatNumber(totalAreaSqM, 4)} sq m`,
        `Base volume: ${formatNumber(totalAreaSqM, 4)} sq m × ${formatNumber(length, 4)} m length = ${formatNumber(volumeBase, 5)} cu m`,
        `Total volume (incl. ${formatNumber(wastePct, 1)}% waste): ${formatNumber(volumeTotal, 5)} cu m (${formatNumber(cuFt, 4)} cu ft)`,
      );
    }
  }

  const allValues = [volumeBase, volumeTotal, cuFt, cuYd, cuM];
  if (!allValues.every(Number.isFinite) || allValues.some((value) => value < 0)) {
    return {
      ok: false,
      error:
        "These dimensions are too large to calculate safely. Please check your values.",
    };
  }

  const result: Result = {
    volumeBase,
    volumeTotal,
    cuFt,
    cuYd,
    cuM,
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

function normalizeShape(value: string): CurbShape {
  return value === "curb_gutter" ? "curb_gutter" : "rectangular";
}

function convertDimension(value: string, factor: number): string {
  if (!value.trim()) return "";
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return "";
  return Number((numeric * factor).toFixed(4)).toString();
}

export default function ConcreteCurbCalculatorClient({
  initialShape,
  initialDim1,
  initialDim2,
  initialDim3,
  initialDim4 = "",
  initialDim5 = "",
  initialWaste,
  initialUnit,
  visual,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const id = useId();

  const [shape, setShape] = useState<CurbShape>(normalizeShape(initialShape));
  const [dim1, setDim1] = useState(initialDim1 ?? "");
  const [dim2, setDim2] = useState(initialDim2 ?? "");
  const [dim3, setDim3] = useState(initialDim3 ?? "");
  const [dim4, setDim4] = useState(initialDim4 ?? "");
  const [dim5, setDim5] = useState(initialDim5 ?? "");
  const [waste, setWaste] = useState(initialWaste || "10");
  const [unit, setUnit] = useState<UnitSystem>(normalizeUnit(initialUnit));
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<Result | null>(() => {
    if (
      !initialDim1 ||
      !initialDim2 ||
      !initialDim3 ||
      (normalizeShape(initialShape) === "curb_gutter" && !initialDim4)
    ) {
      return null;
    }
    const attempt = calculateConcrete(
      normalizeShape(initialShape),
      initialDim1,
      initialDim2,
      initialDim3,
      initialDim4,
      initialDim5,
      initialWaste || "10",
      normalizeUnit(initialUnit),
    );
    return attempt.ok ? attempt.result : null;
  });

  const widthPresets =
    unit === "imperial"
      ? [
          { label: "6 in", value: "6" },
          { label: "8 in", value: "8" },
          { label: "12 in", value: "12" },
        ]
      : [
          { label: "15 cm", value: "15" },
          { label: "20 cm", value: "20" },
          { label: "30 cm", value: "30" },
        ];

  const heightPresets =
    unit === "imperial"
      ? [
          { label: "6 in", value: "6" },
          { label: "8 in", value: "8" },
          { label: "18 in", value: "18" },
        ]
      : [
          { label: "15 cm", value: "15" },
          { label: "20 cm", value: "20" },
          { label: "45 cm", value: "45" },
        ];

  function buildShareUrl(): string {
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("shape", shape);
    if (dim1.trim()) url.searchParams.set("l", dim1.trim());
    if (dim2.trim()) url.searchParams.set("h", dim2.trim());
    if (dim3.trim()) url.searchParams.set("w", dim3.trim());
    if (dim4.trim() && shape === "curb_gutter") {
      url.searchParams.set("gw", dim4.trim());
    }
    if (dim5.trim() && shape === "curb_gutter") {
      url.searchParams.set("gt", dim5.trim());
    }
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
    const attempt = calculateConcrete(
      shape,
      dim1,
      dim2,
      dim3,
      dim4,
      dim5,
      waste,
      unit,
    );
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
    setDim4("");
    setDim5("");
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
      setDim2((current) => convertDimension(current, 2.54));
      setDim3((current) => convertDimension(current, 2.54));
      if (shape === "curb_gutter") {
        setDim4((current) => convertDimension(current, 2.54));
        setDim5((current) => convertDimension(current, 2.54));
      }
    } else {
      setDim1((current) => convertDimension(current, 1 / 0.3048));
      setDim2((current) => convertDimension(current, 1 / 2.54));
      setDim3((current) => convertDimension(current, 1 / 2.54));
      if (shape === "curb_gutter") {
        setDim4((current) => convertDimension(current, 1 / 2.54));
        setDim5((current) => convertDimension(current, 1 / 2.54));
      }
    }

    setUnit(nextUnit);
    setResult(null);
    setError("");
    setCopied(false);
  }

  function handleShapeChange(nextShape: CurbShape) {
    if (nextShape === shape) return;
    setShape(nextShape);
    setDim1("");
    setDim2("");
    setDim3("");
    setDim4("");
    setDim5("");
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
            <Layers aria-hidden="true" className="h-5 w-5 text-red-600" /> Curb
            Inputs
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
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0"
            />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleCalculate} noValidate className="space-y-4">
          <div className="space-y-3">
            <fieldset>
              <legend className="mb-1.5 block text-xs font-semibold uppercase text-slate-500">
                Curb Profile Type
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
                  <Square className="h-3.5 w-3.5" /> Standard Curb
                </button>
                <button
                  type="button"
                  aria-pressed={shape === "curb_gutter"}
                  onClick={() => handleShapeChange("curb_gutter")}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-semibold transition ${
                    shape === "curb_gutter"
                      ? "bg-white text-red-600 shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  <Scaling className="h-3.5 w-3.5" /> Curb &amp; Gutter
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

          <div>
            <label
              htmlFor={`${id}-dim1`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Curb Length ({unit === "imperial" ? "feet" : "meters"})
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
          </div>

          <div>
            <label
              htmlFor={`${id}-dim2`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Curb Height / Depth ({unit === "imperial" ? "inches" : "centimeters"})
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
              placeholder={unit === "imperial" ? "e.g. 12" : "e.g. 30"}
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
              htmlFor={`${id}-dim3`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Curb Width ({unit === "imperial" ? "inches" : "centimeters"})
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
              placeholder={unit === "imperial" ? "e.g. 6" : "e.g. 15"}
              className={inputClass}
            />
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {widthPresets.map((p) => (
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

          {shape === "curb_gutter" && (
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={`${id}-dim4`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Gutter Width ({unit === "imperial" ? "in" : "cm"})
                </label>
                <input
                  id={`${id}-dim4`}
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  required
                  value={dim4}
                  onChange={(e) => {
                    setDim4(e.target.value);
                    setResult(null);
                    setCopied(false);
                  }}
                  placeholder={unit === "imperial" ? "e.g. 18" : "e.g. 45"}
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor={`${id}-dim5`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Flag Depth ({unit === "imperial" ? "in" : "cm"})
                </label>
                <input
                  id={`${id}-dim5`}
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  value={dim5}
                  onChange={(e) => {
                    setDim5(e.target.value);
                    setResult(null);
                    setCopied(false);
                  }}
                  placeholder="Default: ½ height"
                  className={inputClass}
                />
              </div>
            </div>
          )}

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
              Covers formwork leakage, subgrade variation, and spillage.
            </p>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 font-bold text-white shadow-sm transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
          >
            <Layers aria-hidden="true" className="h-5 w-5" /> Calculate Curb
            Concrete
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
            Curb Concrete Results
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
                    Base Volume (No Waste)
                  </p>
                  <p className="text-2xl font-extrabold text-slate-950">
                    {unit === "imperial"
                      ? formatNumber(result.volumeBase / 27)
                      : formatNumber(result.volumeBase)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {unit === "imperial" ? "cu yd" : "cu m"}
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
                    Estimated bags (Metric)
                  </p>
                  <ul className="space-y-1 font-mono text-xs text-slate-800 sm:text-sm">
                    <li className="flex justify-between">
                      <span>50 kg bags:</span>
                      <strong>{result.bags50kg}</strong>
                    </li>
                    <li className="flex justify-between">
                      <span>25 kg bags:</span>
                      <strong>{result.bags25kg}</strong>
                    </li>
                  </ul>
                </div>
              </div>

              <p className="rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-[11px] leading-relaxed text-amber-900">
                Bag quantities are estimates based on assumed yields (0.60, 0.45,
                and 0.30 cu ft for 80, 60, and 40 lb bags; 0.035 and 0.0175 cu m
                for 50 and 25 kg bags). Actual yield varies by mix product. Check
                the manufacturer&apos;s stated coverage before purchasing.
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
              <Layers
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your curb results will appear here
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Enter curb dimensions and length to calculate the concrete volume.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}