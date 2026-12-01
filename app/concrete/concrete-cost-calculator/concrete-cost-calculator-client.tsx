// app/concrete/concrete-cost-calculator/concrete-cost-calculator-client.tsx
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
  DollarSign,
  Ruler,
  Box,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";
type InputMode = "dimensions" | "volume";

type Result = {
  area: number | null;
  volumeBase: number;
  volumeTotal: number;
  cuFt: number;
  cuYd: number;
  cuM: number;
  materialCost: number;
  laborAndExtrasCost: number;
  deliveryFee: number;
  totalCost: number;
  costPerSqUnit: number | null;
  costPerVolumeUnit: number;
  bags60lb: number;
  bags80lb: number;
  bags25kg: number;
  steps: string[];
};

type Props = {
  initialMode: string;
  initialDim1: string;
  initialDim2: string;
  initialDim3: string;
  initialVol: string;
  initialPrice: string;
  initialLabor: string;
  initialDelivery: string;
  initialWaste: string;
  initialUnit: string;
  visual: ReactNode;
};

type Calculation = { ok: true; result: Result } | { ok: false; error: string };

const DEFAULT_PRICE_IMPERIAL = 155; // USD per cu yd
const DEFAULT_PRICE_METRIC = 200; // USD per cu m
const BAG_60LB_CU_FT = 0.45;
const BAG_80LB_CU_FT = 0.6;
const BAG_25KG_CU_M = 0.0125;

function formatNumber(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return "—";
  return Number(value.toFixed(decimals)).toLocaleString("en-US", {
    maximumFractionDigits: decimals,
  });
}

function formatCurrency(value: number): string {
  if (!Number.isFinite(value)) return "—";
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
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

function calculateConcreteCost(
  mode: InputMode,
  dim1Raw: string,
  dim2Raw: string,
  dim3Raw: string,
  volRaw: string,
  priceRaw: string,
  laborRaw: string,
  deliveryRaw: string,
  wasteRaw: string,
  unit: UnitSystem,
): Calculation {
  const fallbackPrice =
    unit === "imperial" ? DEFAULT_PRICE_IMPERIAL : DEFAULT_PRICE_METRIC;
  const unitPrice = parseFiniteNonNegative(priceRaw, fallbackPrice);
  if (unitPrice === null || unitPrice <= 0) {
    return {
      ok: false,
      error: "Enter a valid concrete unit price greater than zero.",
    };
  }

  const laborRate = parseFiniteNonNegative(laborRaw, 0);
  if (laborRate === null) {
    return {
      ok: false,
      error: "Labor & finishing rate must be zero or a positive number.",
    };
  }

  const deliveryFee = parseFiniteNonNegative(deliveryRaw, 0);
  if (deliveryFee === null) {
    return {
      ok: false,
      error: "Delivery / short-load fee must be zero or a positive number.",
    };
  }

  const wastePct = parseFiniteNonNegative(wasteRaw, 0);
  if (wastePct === null || wastePct > 100) {
    return {
      ok: false,
      error: "Waste factor must be a number between 0% and 100%.",
    };
  }

  const steps: string[] = [];
  let area: number | null = null;
  let volumeBase: number;
  let volumeTotal: number;
  let cuFt: number;
  let cuYd: number;
  let cuM: number;
  let materialCost: number;
  let laborAndExtrasCost: number;

  if (mode === "dimensions") {
    const length = parseFinitePositive(dim1Raw);
    const width = parseFinitePositive(dim2Raw);
    const depth = parseFinitePositive(dim3Raw);

    if (length === null || width === null || depth === null) {
      return {
        ok: false,
        error: "Enter a valid number greater than zero for length, width, and thickness.",
      };
    }

    if (unit === "imperial") {
      const depthFt = depth / 12;
      area = length * width;
      volumeBase = area * depthFt;
      volumeTotal = volumeBase * (1 + wastePct / 100);
      cuFt = volumeTotal;
      cuYd = volumeTotal / 27;
      cuM = volumeTotal * 0.028316846592;
      materialCost = cuYd * unitPrice;
      laborAndExtrasCost = area * laborRate;

      steps.push(
        `Length = ${formatNumber(length, 2)} ft, Width = ${formatNumber(width, 2)} ft`,
        `Surface area = ${formatNumber(length, 2)} ft × ${formatNumber(width, 2)} ft = ${formatNumber(area, 2)} ft²`,
        `Thickness = ${formatNumber(depth, 2)} in ÷ 12 = ${formatNumber(depthFt, 4)} ft`,
        `Base volume = ${formatNumber(area, 2)} ft² × ${formatNumber(depthFt, 4)} ft = ${formatNumber(volumeBase, 3)} ft³ (${formatNumber(volumeBase / 27, 3)} yd³)`,
        `Waste allowance (${formatNumber(wastePct, 1)}%) = ${formatNumber((volumeBase / 27) * (wastePct / 100), 3)} yd³`,
        `Order volume = ${formatNumber(cuYd, 3)} yd³ (${formatNumber(cuFt, 2)} ft³ / ${formatNumber(cuM, 3)} m³)`,
        `Concrete material cost = ${formatNumber(cuYd, 3)} yd³ × ${formatCurrency(unitPrice)}/yd³ = ${formatCurrency(materialCost)}`,
      );
      if (laborRate > 0) {
        steps.push(
          `Labor & finishing = ${formatNumber(area, 2)} ft² × ${formatCurrency(laborRate)}/ft² = ${formatCurrency(laborAndExtrasCost)}`,
        );
      }
      if (deliveryFee > 0) {
        steps.push(`Delivery / pump / short-load fee = ${formatCurrency(deliveryFee)}`);
      }
    } else {
      const depthM = depth / 100;
      area = length * width;
      volumeBase = area * depthM;
      volumeTotal = volumeBase * (1 + wastePct / 100);
      cuM = volumeTotal;
      cuFt = volumeTotal * 35.3146667215;
      cuYd = volumeTotal * 1.3079506193;
      materialCost = cuM * unitPrice;
      laborAndExtrasCost = area * laborRate;

      steps.push(
        `Length = ${formatNumber(length, 2)} m, Width = ${formatNumber(width, 2)} m`,
        `Surface area = ${formatNumber(length, 2)} m × ${formatNumber(width, 2)} m = ${formatNumber(area, 2)} m²`,
        `Thickness = ${formatNumber(depth, 2)} cm ÷ 100 = ${formatNumber(depthM, 4)} m`,
        `Base volume = ${formatNumber(area, 2)} m² × ${formatNumber(depthM, 4)} m = ${formatNumber(volumeBase, 4)} m³`,
        `Waste allowance (${formatNumber(wastePct, 1)}%) = ${formatNumber(volumeBase * (wastePct / 100), 4)} m³`,
        `Order volume = ${formatNumber(cuM, 4)} m³ (${formatNumber(cuFt, 2)} ft³ / ${formatNumber(cuYd, 3)} yd³)`,
        `Concrete material cost = ${formatNumber(cuM, 4)} m³ × ${formatCurrency(unitPrice)}/m³ = ${formatCurrency(materialCost)}`,
      );
      if (laborRate > 0) {
        steps.push(
          `Labor & finishing = ${formatNumber(area, 2)} m² × ${formatCurrency(laborRate)}/m² = ${formatCurrency(laborAndExtrasCost)}`,
        );
      }
      if (deliveryFee > 0) {
        steps.push(`Delivery / pump / short-load fee = ${formatCurrency(deliveryFee)}`);
      }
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
      volumeBase = directVol * 27;
      volumeTotal = volumeBase * (1 + wastePct / 100);
      cuFt = volumeTotal;
      cuYd = volumeTotal / 27;
      cuM = volumeTotal * 0.028316846592;
      materialCost = cuYd * unitPrice;
      laborAndExtrasCost = cuYd * laborRate;

      steps.push(
        `Entered base volume = ${formatNumber(directVol, 3)} yd³ (${formatNumber(volumeBase, 2)} ft³)`,
        `Waste allowance (${formatNumber(wastePct, 1)}%) = ${formatNumber(directVol * (wastePct / 100), 3)} yd³`,
        `Order volume = ${formatNumber(cuYd, 3)} yd³ (${formatNumber(cuFt, 2)} ft³ / ${formatNumber(cuM, 3)} m³)`,
        `Concrete material cost = ${formatNumber(cuYd, 3)} yd³ × ${formatCurrency(unitPrice)}/yd³ = ${formatCurrency(materialCost)}`,
      );
      if (laborRate > 0) {
        steps.push(
          `Labor & placement = ${formatNumber(cuYd, 3)} yd³ × ${formatCurrency(laborRate)}/yd³ = ${formatCurrency(laborAndExtrasCost)}`,
        );
      }
      if (deliveryFee > 0) {
        steps.push(`Delivery / pump / short-load fee = ${formatCurrency(deliveryFee)}`);
      }
    } else {
      volumeBase = directVol;
      volumeTotal = volumeBase * (1 + wastePct / 100);
      cuM = volumeTotal;
      cuFt = volumeTotal * 35.3146667215;
      cuYd = volumeTotal * 1.3079506193;
      materialCost = cuM * unitPrice;
      laborAndExtrasCost = cuM * laborRate;

      steps.push(
        `Entered base volume = ${formatNumber(directVol, 4)} m³`,
        `Waste allowance (${formatNumber(wastePct, 1)}%) = ${formatNumber(directVol * (wastePct / 100), 4)} m³`,
        `Order volume = ${formatNumber(cuM, 4)} m³ (${formatNumber(cuFt, 2)} ft³ / ${formatNumber(cuYd, 3)} yd³)`,
        `Concrete material cost = ${formatNumber(cuM, 4)} m³ × ${formatCurrency(unitPrice)}/m³ = ${formatCurrency(materialCost)}`,
      );
      if (laborRate > 0) {
        steps.push(
          `Labor & placement = ${formatNumber(cuM, 4)} m³ × ${formatCurrency(laborRate)}/m³ = ${formatCurrency(laborAndExtrasCost)}`,
        );
      }
      if (deliveryFee > 0) {
        steps.push(`Delivery / pump / short-load fee = ${formatCurrency(deliveryFee)}`);
      }
    }
  }

  const totalCost = materialCost + laborAndExtrasCost + deliveryFee;
  const orderPrimaryVol = unit === "imperial" ? cuYd : cuM;
  const costPerVolumeUnit = orderPrimaryVol > 0 ? totalCost / orderPrimaryVol : 0;
  const costPerSqUnit = area !== null && area > 0 ? totalCost / area : null;

  steps.push(
    `Total estimated cost = ${formatCurrency(materialCost)} + ${formatCurrency(laborAndExtrasCost)} + ${formatCurrency(deliveryFee)} = ${formatCurrency(totalCost)}`,
  );

  const allValues = [
    volumeBase,
    volumeTotal,
    cuFt,
    cuYd,
    cuM,
    materialCost,
    laborAndExtrasCost,
    deliveryFee,
    totalCost,
  ];
  if (!allValues.every(Number.isFinite) || allValues.some((value) => value < 0)) {
    return {
      ok: false,
      error: "These inputs are too large to calculate safely. Please check your values.",
    };
  }

  const result: Result = {
    area,
    volumeBase,
    volumeTotal,
    cuFt,
    cuYd,
    cuM,
    materialCost,
    laborAndExtrasCost,
    deliveryFee,
    totalCost,
    costPerSqUnit,
    costPerVolumeUnit,
    bags60lb: Math.ceil(cuFt / BAG_60LB_CU_FT),
    bags80lb: Math.ceil(cuFt / BAG_80LB_CU_FT),
    bags25kg: Math.ceil(cuM / BAG_25KG_CU_M),
    steps,
  };

  return { ok: true, result };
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

export default function ConcreteCostCalculatorClient({
  initialMode,
  initialDim1,
  initialDim2,
  initialDim3,
  initialVol,
  initialPrice,
  initialLabor,
  initialDelivery,
  initialWaste,
  initialUnit,
  visual,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const id = useId();

  const initialNormalizedUnit = normalizeUnit(initialUnit);
  const defaultPriceStr =
    initialNormalizedUnit === "imperial"
      ? String(DEFAULT_PRICE_IMPERIAL)
      : String(DEFAULT_PRICE_METRIC);

  const [mode, setMode] = useState<InputMode>(normalizeMode(initialMode));
  const [dim1, setDim1] = useState(initialDim1 ?? "");
  const [dim2, setDim2] = useState(initialDim2 ?? "");
  const [dim3, setDim3] = useState(initialDim3 ?? "");
  const [vol, setVol] = useState(initialVol ?? "");
  const [price, setPrice] = useState(initialPrice || defaultPriceStr);
  const [labor, setLabor] = useState(initialLabor ?? "");
  const [delivery, setDelivery] = useState(initialDelivery ?? "");
  const [waste, setWaste] = useState(initialWaste || "10");
  const [unit, setUnit] = useState<UnitSystem>(initialNormalizedUnit);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<Result | null>(() => {
    const m = normalizeMode(initialMode);
    if (m === "dimensions" && (!initialDim1 || !initialDim2 || !initialDim3)) {
      return null;
    }
    if (m === "volume" && !initialVol) {
      return null;
    }
    const attempt = calculateConcreteCost(
      m,
      initialDim1,
      initialDim2,
      initialDim3,
      initialVol,
      initialPrice || defaultPriceStr,
      initialLabor ?? "",
      initialDelivery ?? "",
      initialWaste || "10",
      initialNormalizedUnit,
    );
    return attempt.ok ? attempt.result : null;
  });

  const depthPresets =
    unit === "imperial"
      ? [
          { label: "4 in", value: "4" },
          { label: "5 in", value: "5" },
          { label: "6 in", value: "6" },
          { label: "8 in", value: "8" },
        ]
      : [
          { label: "10 cm", value: "10" },
          { label: "12.5 cm", value: "12.5" },
          { label: "15 cm", value: "15" },
          { label: "20 cm", value: "20" },
        ];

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
    if (price.trim()) url.searchParams.set("price", price.trim());
    if (labor.trim()) url.searchParams.set("labor", labor.trim());
    if (delivery.trim()) url.searchParams.set("del", delivery.trim());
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
    const attempt = calculateConcreteCost(
      mode,
      dim1,
      dim2,
      dim3,
      vol,
      price,
      labor,
      delivery,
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
    setVol("");
    setPrice(
      unit === "imperial"
        ? String(DEFAULT_PRICE_IMPERIAL)
        : String(DEFAULT_PRICE_METRIC),
    );
    setLabor("");
    setDelivery("");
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

    const ydToM3 = 0.764554857984;
    if (unit === "imperial" && nextUnit === "metric") {
      setDim1((current) => convertValue(current, 0.3048));
      setDim2((current) => convertValue(current, 0.3048));
      setDim3((current) => convertValue(current, 2.54));
      setVol((current) => convertValue(current, ydToM3));
      setPrice((current) =>
        current.trim() === "" || Number(current) === DEFAULT_PRICE_IMPERIAL
          ? String(DEFAULT_PRICE_METRIC)
          : convertValue(current, 1 / ydToM3, 2),
      );
    } else {
      setDim1((current) => convertValue(current, 1 / 0.3048));
      setDim2((current) => convertValue(current, 1 / 0.3048));
      setDim3((current) => convertValue(current, 1 / 2.54));
      setVol((current) => convertValue(current, 1 / ydToM3));
      setPrice((current) =>
        current.trim() === "" || Number(current) === DEFAULT_PRICE_METRIC
          ? String(DEFAULT_PRICE_IMPERIAL)
          : convertValue(current, ydToM3, 2),
      );
    }

    setLabor("");
    setUnit(nextUnit);
    setResult(null);
    setError("");
    setCopied(false);
  }

  function handleModeChange(nextMode: InputMode) {
    if (nextMode === mode) return;
    setMode(nextMode);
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
            <DollarSign aria-hidden="true" className="h-5 w-5 text-red-600" /> Cost Inputs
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
                Input Method
              </legend>
              <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
                <button
                  type="button"
                  aria-pressed={mode === "dimensions"}
                  onClick={() => handleModeChange("dimensions")}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-semibold transition ${
                    mode === "dimensions"
                      ? "bg-white text-red-600 shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  <Ruler className="h-3.5 w-3.5" /> By Dimensions
                </button>
                <button
                  type="button"
                  aria-pressed={mode === "volume"}
                  onClick={() => handleModeChange("volume")}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-semibold transition ${
                    mode === "volume"
                      ? "bg-white text-red-600 shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  <Box className="h-3.5 w-3.5" /> Known Volume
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
                  Imperial (in / ft / yd³)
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
                  Metric (cm / m / m³)
                </button>
              </div>
            </fieldset>
          </div>

          {mode === "dimensions" ? (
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
              <div>
                <label
                  htmlFor={`${id}-dim3`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Slab Thickness / Depth ({unit === "imperial" ? "inches" : "centimeters"})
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
                  placeholder={unit === "imperial" ? "e.g. 4" : "e.g. 10"}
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
            </>
          ) : (
            <div>
              <label
                htmlFor={`${id}-vol`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Base Concrete Volume ({unit === "imperial" ? "cubic yards" : "cubic meters"})
              </label>
              <input
                id={`${id}-vol`}
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                required
                value={vol}
                onChange={(e) => {
                  setVol(e.target.value);
                  setResult(null);
                  setCopied(false);
                }}
                placeholder={unit === "imperial" ? "e.g. 2.5" : "e.g. 2.0"}
                className={inputClass}
              />
            </div>
          )}

          <div>
            <label
              htmlFor={`${id}-price`}
              className="mb-1.5 flex justify-between gap-2 text-sm font-semibold text-slate-800"
            >
              Concrete price ($/{unit === "imperial" ? "yd³" : "m³"})
              <span className="text-[11px] font-normal text-slate-500">
                Typical: {unit === "imperial" ? "$155/yd³" : "$200/m³"}
              </span>
            </label>
            <input
              id={`${id}-price`}
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              required
              value={price}
              onChange={(e) => {
                setPrice(e.target.value);
                setResult(null);
                setCopied(false);
              }}
              placeholder={unit === "imperial" ? "155" : "200"}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor={`${id}-labor`}
              className="mb-1.5 flex justify-between gap-2 text-sm font-semibold text-slate-800"
            >
              Labor &amp; finishing ($/
              {mode === "dimensions"
                ? unit === "imperial"
                  ? "ft²"
                  : "m²"
                : unit === "imperial"
                  ? "yd³"
                  : "m³"}
              )
              <span className="text-[11px] font-normal text-slate-500">
                Optional (e.g. 0 for DIY)
              </span>
            </label>
            <input
              id={`${id}-labor`}
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={labor}
              onChange={(e) => {
                setLabor(e.target.value);
                setResult(null);
                setCopied(false);
              }}
              placeholder="e.g. 4.50"
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor={`${id}-delivery`}
              className="mb-1.5 flex justify-between gap-2 text-sm font-semibold text-slate-800"
            >
              Delivery / short-load fee ($)
              <span className="text-[11px] font-normal text-slate-500">
                Optional flat fee
              </span>
            </label>
            <input
              id={`${id}-delivery`}
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={delivery}
              onChange={(e) => {
                setDelivery(e.target.value);
                setResult(null);
                setCopied(false);
              }}
              placeholder="e.g. 125"
              className={inputClass}
            />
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
              Covers uneven subgrade depth, formwork deflection, and chute washout.
            </p>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 font-bold text-white shadow-sm transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
          >
            <DollarSign aria-hidden="true" className="h-5 w-5" /> Calculate Concrete Cost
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
            Concrete Cost Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {result ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50/70 p-4 text-center">
                  <p className="mb-1 text-[11px] font-bold uppercase text-slate-600">
                    Total Estimated Cost
                  </p>
                  <p className="text-2xl font-extrabold text-red-950">
                    {formatCurrency(result.totalCost)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {result.costPerSqUnit !== null
                      ? `${formatCurrency(result.costPerSqUnit)} / ${unit === "imperial" ? "sq ft" : "sq m"}`
                      : `${formatCurrency(result.costPerVolumeUnit)} / ${unit === "imperial" ? "yd³" : "m³"}`}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="mb-1 text-[11px] font-bold uppercase text-slate-600">
                    Order Volume ({unit === "imperial" ? "cu yd" : "cu m"})
                  </p>
                  <p className="text-2xl font-extrabold text-slate-950">
                    {unit === "imperial"
                      ? formatNumber(result.cuYd)
                      : formatNumber(result.cuM)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {formatNumber(result.cuFt)} cu ft
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Itemized Cost Breakdown
                  </p>
                  <ul className="space-y-1 font-mono text-xs text-slate-800 sm:text-sm">
                    <li className="flex justify-between">
                      <span>Concrete material:</span>
                      <strong>{formatCurrency(result.materialCost)}</strong>
                    </li>
                    <li className="flex justify-between">
                      <span>Labor &amp; finishing:</span>
                      <strong>{formatCurrency(result.laborAndExtrasCost)}</strong>
                    </li>
                    <li className="flex justify-between">
                      <span>Delivery / flat fees:</span>
                      <strong>{formatCurrency(result.deliveryFee)}</strong>
                    </li>
                  </ul>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Bagged Alternative Quantities
                  </p>
                  <ul className="space-y-1 font-mono text-xs text-slate-800 sm:text-sm">
                    <li className="flex justify-between">
                      <span>60 lb bags (0.45 ft³):</span>
                      <strong>{result.bags60lb}</strong>
                    </li>
                    <li className="flex justify-between">
                      <span>80 lb bags (0.60 ft³):</span>
                      <strong>{result.bags80lb}</strong>
                    </li>
                    <li className="flex justify-between">
                      <span>25 kg bags (0.0125 m³):</span>
                      <strong>{result.bags25kg}</strong>
                    </li>
                  </ul>
                </div>
              </div>

              <p className="rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-[11px] leading-relaxed text-amber-900">
                Ready-mix suppliers often charge short-load fees for orders under 3 to 5 cubic yards (or 2 to 4 m³) plus extra fees for high-PSI mixes, fiber reinforcement, or pump trucks. Confirm delivered quotes locally.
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
              <DollarSign aria-hidden="true" className="mb-3 h-10 w-10 text-red-300" />
              <h3 className="text-sm font-bold text-slate-800">
                Your concrete cost estimate will appear here
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Enter your slab dimensions or concrete volume along with unit pricing to calculate total project cost.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}