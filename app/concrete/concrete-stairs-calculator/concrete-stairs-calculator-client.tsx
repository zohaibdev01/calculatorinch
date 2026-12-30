// app/concrete/concrete-stairs-calculator/concrete-stairs-calculator-client.tsx
"use client";

import {
  useId,
  useMemo,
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
  Layers,
  MoveUpRight,
  RefreshCw,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";
type StairStructureType = "waist_slab" | "solid_block";

type Result = {
  structureType: StairStructureType;
  structureLabel: string;
  volumeBase: number; // ft³ or m³ (before waste)
  volumeTotal: number; // ft³ or m³ (after waste)
  cuFt: number;
  cuYd: number;
  cuM: number;
  bags80: number;
  bags60: number;
  bags40: number;
  bags50kg: number;
  bags25kg: number;
  totalRise: number; // in or cm
  totalRun: number; // in or cm
  slopeAngleDeg: number;
  codeRuleValue: number; // 2*R + T (in or cm)
  codeStatus: string;
  formworkArea: number; // ft² or m²
  dryVolume: number;
  cementBags: number;
  sandVolume: number;
  aggregateVolume: number;
  hasCostEstimate: boolean;
  readyMixUnitPrice: number;
  readyMixCost: number;
  bagUnitPrice: number;
  primaryBagCount: number;
  baggedCost: number;
  steps: string[];
};

type Props = {
  initialSteps: string;
  initialRise: string;
  initialTread: string;
  initialWidth: string;
  initialType?: string;
  initialThroat?: string;
  initialLanding?: string;
  initialWaste: string;
  initialUnit: string;
  initialReadyMixCost?: string;
  initialBagCost?: string;
  visual?: ReactNode;
};

type Calculation = { ok: true; result: Result } | { ok: false; error: string };

const BAG_YIELDS = {
  imperial: { bag80: 0.6, bag60: 0.45, bag40: 0.3 },
  metric: { bag50kg: 0.035, bag25kg: 0.0175 },
} as const;

const DEFAULT_THROAT_IMP = "5"; // inches
const DEFAULT_THROAT_MET = "13"; // cm
const DEFAULT_RM_COST_IMP = "150"; // $ / yd³
const DEFAULT_BAG_COST_IMP = "5.5"; // $ / 80 lb bag
const DEFAULT_RM_COST_MET = "110"; // $ / m³
const DEFAULT_BAG_COST_MET = "4.5"; // $ / 25 kg bag

function formatNumber(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return "—";
  return Number(value.toFixed(decimals)).toLocaleString("en-US", {
    maximumFractionDigits: decimals,
  });
}

function formatMoney(value: number): string {
  if (!Number.isFinite(value)) return "—";
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function parseFinitePositive(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed || !/^[+]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(trimmed)) {
    return null;
  }
  const value = Number(trimmed);
  return Number.isFinite(value) && value > 0 && value <= 100000 ? value : null;
}

function parseNonNegative(raw: string, fallback = 0): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return fallback;
  if (!/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(trimmed)) {
    return null;
  }
  const value = Number(trimmed);
  return Number.isFinite(value) && value >= 0 && value <= 1000000 ? value : null;
}

function normalizeUnit(value: string | undefined): UnitSystem {
  return value === "metric" ? "metric" : "imperial";
}

function normalizeStructureType(value: string | undefined): StairStructureType {
  return value === "solid_block" ? "solid_block" : "waist_slab";
}

function calculateStairs(
  stepsRaw: string,
  riseRaw: string,
  treadRaw: string,
  widthRaw: string,
  structureType: StairStructureType,
  throatRaw: string,
  landingRaw: string,
  wasteRaw: string,
  unit: UnitSystem,
  readyMixCostRaw: string,
  bagCostRaw: string,
): Calculation {
  const steps = parseFinitePositive(stepsRaw);
  const rise = parseFinitePositive(riseRaw);
  const tread = parseFinitePositive(treadRaw);
  const width = parseFinitePositive(widthRaw);

  if (steps === null || !Number.isInteger(steps) || steps > 500) {
    return {
      ok: false,
      error: "Number of steps must be a whole number between 1 and 500.",
    };
  }

  if (rise === null || tread === null || width === null) {
    return {
      ok: false,
      error:
        "Enter valid positive numbers for rise, tread depth, and stair width.",
    };
  }

  const throat =
    structureType === "waist_slab"
      ? parseFinitePositive(throatRaw)
      : 0;
  if (structureType === "waist_slab" && throat === null) {
    return {
      ok: false,
      error:
        "Enter a positive throat (waist slab) thickness for sloped carriage stairs.",
    };
  }

  const landing = parseNonNegative(landingRaw, 0);
  if (landing === null) {
    return {
      ok: false,
      error: "Top landing depth must be 0 or a positive number.",
    };
  }

  const wastePct = parseNonNegative(wasteRaw, 0);
  if (wastePct === null || wastePct > 100) {
    return {
      ok: false,
      error: "Waste factor must be a number between 0% and 100%.",
    };
  }

  const readyMixUnitPrice = parseNonNegative(readyMixCostRaw, 0);
  const bagUnitPrice = parseNonNegative(bagCostRaw, 0);
  if (readyMixUnitPrice === null || bagUnitPrice === null) {
    return {
      ok: false,
      error: "Enter valid non-negative prices for ready-mix or bagged concrete.",
    };
  }

  const isImperial = unit === "imperial";
  const crossUnit = isImperial ? "in" : "cm";
  const lenUnit = isImperial ? "ft" : "m";
  const volUnit = isImperial ? "ft³" : "m³";
  const areaUnit = isImperial ? "ft²" : "m²";
  const scale = isImperial ? 12 : 100;

  const r = rise / scale;
  const t = tread / scale;
  const w = width / scale;
  const d = (throat ?? 0) / scale;
  const l = landing / scale;

  const stepsText: string[] = [];
  let volumeBase: number;
  let formworkArea: number;

  const totalRise = steps * rise;
  const totalRun = steps * tread;
  const slopeAngleDeg = (Math.atan2(rise, tread) * 180) / Math.PI;
  const codeRuleValue = 2 * rise + tread;

  const codeStatus = isImperial
    ? codeRuleValue >= 24 && codeRuleValue <= 25
      ? "Ideal comfort range (2R + T = 24–25 in)"
      : `Outside typical 24–25 in comfort range (2R + T = ${formatNumber(codeRuleValue, 1)} in)`
    : codeRuleValue >= 60 && codeRuleValue <= 64
      ? "Ideal comfort range (2R + T = 60–64 cm)"
      : `Outside typical 60–64 cm comfort range (2R + T = ${formatNumber(codeRuleValue, 1)} cm)`;

  stepsText.push(
    `Dimensions in ${lenUnit}: Rise = ${formatNumber(rise, 2)} ${crossUnit} (${formatNumber(r, 4)} ${lenUnit}), Tread = ${formatNumber(tread, 2)} ${crossUnit} (${formatNumber(t, 4)} ${lenUnit}), Width = ${formatNumber(width, 2)} ${crossUnit} (${formatNumber(w, 4)} ${lenUnit}).`,
  );
  stepsText.push(
    `Total rise = ${formatNumber(totalRise, 1)} ${crossUnit}, total run = ${formatNumber(totalRun, 1)} ${crossUnit}, pitch angle = ${formatNumber(slopeAngleDeg, 1)}°.`,
  );

  if (structureType === "waist_slab") {
    const stepTriangleArea = 0.5 * r * t;
    const inclineLength = Math.hypot(r, t);
    const waistSlabArea = inclineLength * d;
    const singleFlightVol = steps * (stepTriangleArea + waistSlabArea) * w;
    const landingVol = l > 0 ? l * d * w : 0;
    volumeBase = singleFlightVol + landingVol;

    const riserArea = steps * r * w;
    const treadArea = (steps * t + l) * w;
    const oneSideArea =
      steps * (stepTriangleArea + waistSlabArea) + (l > 0 ? l * d : 0);
    formworkArea = riserArea + treadArea + 2 * oneSideArea;

    stepsText.push(
      `Step triangle area: 0.5 × ${formatNumber(r, 4)} × ${formatNumber(t, 4)} = ${formatNumber(stepTriangleArea, 4)} ${areaUnit}.`,
    );
    stepsText.push(
      `Sloped throat slab per step (d = ${formatNumber(throat ?? 0, 1)} ${crossUnit}): √(${formatNumber(r, 4)}² + ${formatNumber(t, 4)}²) × ${formatNumber(d, 4)} = ${formatNumber(waistSlabArea, 4)} ${areaUnit}.`,
    );
    if (l > 0) {
      stepsText.push(
        `Stair flight + landing (${formatNumber(landing, 1)} ${crossUnit}): ${formatNumber(singleFlightVol, 4)} + ${formatNumber(landingVol, 4)} = ${formatNumber(volumeBase, 4)} ${volUnit}.`,
      );
    } else {
      stepsText.push(
        `Base volume (sloped carriage): ${steps} × (${formatNumber(stepTriangleArea, 4)} + ${formatNumber(waistSlabArea, 4)}) × ${formatNumber(w, 4)} = ${formatNumber(volumeBase, 4)} ${volUnit}.`,
      );
    }
  } else {
    // Solid block fill: 1 + 2 + ... + steps = n*(n+1)/2 step blocks
    const blockMultiplier = (steps * (steps + 1)) / 2;
    const singleStepBlockVol = r * t * w;
    const landingVol = l > 0 ? l * totalRise * w : 0;
    volumeBase = blockMultiplier * singleStepBlockVol + landingVol;

    const riserArea = steps * r * w;
    const treadArea = (steps * t + l) * w;
    const oneSideArea = blockMultiplier * (r * t) + (l > 0 ? l * totalRise : 0);
    formworkArea = riserArea + treadArea + 2 * oneSideArea;

    stepsText.push(
      `Solid block stack factor: ${steps} × (${steps} + 1) ÷ 2 = ${blockMultiplier} step blocks.`,
    );
    stepsText.push(
      `Base volume (solid fill): ${blockMultiplier} × (${formatNumber(r, 4)} × ${formatNumber(t, 4)} × ${formatNumber(w, 4)})${l > 0 ? ` + ${formatNumber(landingVol, 4)} landing` : ""} = ${formatNumber(volumeBase, 4)} ${volUnit}.`,
    );
  }

  const volumeTotal = volumeBase * (1 + wastePct / 100);

  let cuFt: number;
  let cuYd: number;
  let cuM: number;

  if (isImperial) {
    cuFt = volumeTotal;
    cuYd = volumeTotal / 27;
    cuM = volumeTotal * 0.028316846592;
  } else {
    cuM = volumeTotal;
    cuFt = volumeTotal * 35.3146667215;
    cuYd = volumeTotal * 1.3079506193;
  }

  const dryVolume = volumeTotal * 1.54;
  const cementBags = isImperial
    ? (dryVolume * (1 / 6)) / 1.0
    : (dryVolume * (1 / 6)) / 0.035;
  const sandVolume = dryVolume * (2 / 6);
  const aggregateVolume = dryVolume * (3 / 6);

  const bags80 = Math.ceil(cuFt / BAG_YIELDS.imperial.bag80);
  const bags60 = Math.ceil(cuFt / BAG_YIELDS.imperial.bag60);
  const bags40 = Math.ceil(cuFt / BAG_YIELDS.imperial.bag40);
  const bags50kg = Math.ceil(cuM / BAG_YIELDS.metric.bag50kg);
  const bags25kg = Math.ceil(cuM / BAG_YIELDS.metric.bag25kg);

  const readyMixVolume = isImperial ? cuYd : cuM;
  const primaryBagCount = isImperial ? bags80 : bags25kg;
  const readyMixCost = readyMixVolume * readyMixUnitPrice;
  const baggedCost = primaryBagCount * bagUnitPrice;
  const hasCostEstimate = readyMixUnitPrice > 0 || bagUnitPrice > 0;

  stepsText.push(
    `With ${formatNumber(wastePct, 1)}% waste: ${formatNumber(volumeBase, 4)} × ${formatNumber(1 + wastePct / 100, 3)} = ${formatNumber(volumeTotal, 4)} ${volUnit} (${formatNumber(cuYd, 3)} yd³ / ${formatNumber(cuM, 3)} m³).`,
  );
  stepsText.push(
    `Estimated formwork area: ${formatNumber(formworkArea, 1)} ${areaUnit} (risers, treads, and side stringers).`,
  );
  stepsText.push(
    `Dry mix (1:2:3, ×1.54 factor): ${formatNumber(dryVolume, 2)} ${volUnit} dry → ${formatNumber(cementBags, 1)} cement bags, ${formatNumber(sandVolume, 2)} ${volUnit} sand, ${formatNumber(aggregateVolume, 2)} ${volUnit} aggregate.`,
  );

  const allValues = [volumeBase, volumeTotal, cuFt, cuYd, cuM];
  if (!allValues.every(Number.isFinite) || allValues.some((v) => v < 0)) {
    return {
      ok: false,
      error: "These dimensions are too large to calculate safely.",
    };
  }

  return {
    ok: true,
    result: {
      structureType,
      structureLabel:
        structureType === "waist_slab"
          ? "Sloped carriage / waist slab"
          : "Solid block fill",
      volumeBase,
      volumeTotal,
      cuFt,
      cuYd,
      cuM,
      bags80,
      bags60,
      bags40,
      bags50kg,
      bags25kg,
      totalRise,
      totalRun,
      slopeAngleDeg,
      codeRuleValue,
      codeStatus,
      formworkArea,
      dryVolume,
      cementBags,
      sandVolume,
      aggregateVolume,
      hasCostEstimate,
      readyMixUnitPrice,
      readyMixCost,
      bagUnitPrice,
      primaryBagCount,
      baggedCost,
      steps: stepsText,
    },
  };
}

function convertDimension(value: string, factor: number): string {
  if (!value.trim()) return "";
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return "";
  return Number((numeric * factor).toFixed(4)).toString();
}

export default function ConcreteStairsCalculatorClient({
  initialSteps,
  initialRise,
  initialTread,
  initialWidth,
  initialType = "",
  initialThroat = "",
  initialLanding = "",
  initialWaste,
  initialUnit,
  initialReadyMixCost = "",
  initialBagCost = "",
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const id = useId();

  const unitTyped = normalizeUnit(initialUnit);
  const typeTyped = normalizeStructureType(initialType);
  const defaultThroat =
    unitTyped === "imperial" ? DEFAULT_THROAT_IMP : DEFAULT_THROAT_MET;
  const defaultRmCost =
    unitTyped === "imperial" ? DEFAULT_RM_COST_IMP : DEFAULT_RM_COST_MET;
  const defaultBagCost =
    unitTyped === "imperial" ? DEFAULT_BAG_COST_IMP : DEFAULT_BAG_COST_MET;

  const [unit, setUnit] = useState<UnitSystem>(unitTyped);
  const [structureType, setStructureType] =
    useState<StairStructureType>(typeTyped);
  const [numSteps, setNumSteps] = useState(initialSteps ?? "");
  const [rise, setRise] = useState(initialRise ?? "");
  const [tread, setTread] = useState(initialTread ?? "");
  const [width, setWidth] = useState(initialWidth ?? "");
  const [throat, setThroat] = useState(initialThroat || defaultThroat);
  const [landing, setLanding] = useState(initialLanding ?? "");
  const [waste, setWaste] = useState(initialWaste || "10");
  const [readyMixCost, setReadyMixCost] = useState(
    initialReadyMixCost || defaultRmCost,
  );
  const [bagCost, setBagCost] = useState(initialBagCost || defaultBagCost);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const initialCalc = useMemo(() => {
    if (!initialSteps || !initialRise || !initialTread || !initialWidth) {
      return null;
    }
    const attempt = calculateStairs(
      initialSteps,
      initialRise,
      initialTread,
      initialWidth,
      typeTyped,
      initialThroat || defaultThroat,
      initialLanding ?? "",
      initialWaste || "10",
      unitTyped,
      initialReadyMixCost || defaultRmCost,
      initialBagCost || defaultBagCost,
    );
    return attempt.ok ? attempt.result : null;
  }, [
    initialSteps,
    initialRise,
    initialTread,
    initialWidth,
    typeTyped,
    initialThroat,
    defaultThroat,
    initialLanding,
    initialWaste,
    unitTyped,
    initialReadyMixCost,
    defaultRmCost,
    initialBagCost,
    defaultBagCost,
  ]);

  const [result, setResult] = useState<Result | null>(initialCalc);

  const isImperial = unit === "imperial";
  const crossUnit = isImperial ? "in" : "cm";
  const volLargeUnit = isImperial ? "yd³" : "m³";
  const volBaseUnit = isImperial ? "ft³" : "m³";
  const areaUnit = isImperial ? "ft²" : "m²";
  const bagUnitLabel = isImperial ? "80 lb bag" : "25 kg bag";

  const stepPresets = [
    { label: "3", value: "3" },
    { label: "4", value: "4" },
    { label: "5", value: "5" },
    { label: "6", value: "6" },
  ];

  const risePresets = isImperial
    ? [
        { label: "6 in", value: "6" },
        { label: "7 in", value: "7" },
        { label: "7.5 in", value: "7.5" },
        { label: "8 in", value: "8" },
      ]
    : [
        { label: "15 cm", value: "15" },
        { label: "17 cm", value: "17" },
        { label: "18 cm", value: "18" },
        { label: "19 cm", value: "19" },
      ];

  const treadPresets = isImperial
    ? [
        { label: "10 in", value: "10" },
        { label: "11 in", value: "11" },
        { label: "12 in", value: "12" },
        { label: "14 in", value: "14" },
      ]
    : [
        { label: "25 cm", value: "25" },
        { label: "28 cm", value: "28" },
        { label: "30 cm", value: "30" },
        { label: "35 cm", value: "35" },
      ];

  const widthPresets = isImperial
    ? [
        { label: "36 in", value: "36" },
        { label: "42 in", value: "42" },
        { label: "48 in", value: "48" },
      ]
    : [
        { label: "90 cm", value: "90" },
        { label: "100 cm", value: "100" },
        { label: "120 cm", value: "120" },
      ];

  function buildShareUrl(): string {
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("type", structureType);
    if (numSteps.trim()) url.searchParams.set("steps", numSteps.trim());
    if (rise.trim()) url.searchParams.set("rise", rise.trim());
    if (tread.trim()) url.searchParams.set("tread", tread.trim());
    if (width.trim()) url.searchParams.set("width", width.trim());
    if (structureType === "waist_slab" && throat.trim()) {
      url.searchParams.set("throat", throat.trim());
    }
    if (landing.trim()) url.searchParams.set("landing", landing.trim());
    if (waste.trim()) url.searchParams.set("waste", waste.trim());
    url.searchParams.set("u", unit);
    if (readyMixCost.trim()) url.searchParams.set("rmCost", readyMixCost.trim());
    if (bagCost.trim()) url.searchParams.set("bagCost", bagCost.trim());
    return url.toString();
  }

  function updateUrl(url: string) {
    const parsed = new URL(url);
    router.replace(`${pathname}${parsed.search}`, { scroll: false });
  }

  function handleCalculate(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    const attempt = calculateStairs(
      numSteps,
      rise,
      tread,
      width,
      structureType,
      throat,
      landing,
      waste,
      unit,
      readyMixCost,
      bagCost,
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
    setStructureType("waist_slab");
    setNumSteps("");
    setRise("");
    setTread("");
    setWidth("");
    setThroat(isImperial ? DEFAULT_THROAT_IMP : DEFAULT_THROAT_MET);
    setLanding("");
    setWaste("10");
    setReadyMixCost(isImperial ? DEFAULT_RM_COST_IMP : DEFAULT_RM_COST_MET);
    setBagCost(isImperial ? DEFAULT_BAG_COST_IMP : DEFAULT_BAG_COST_MET);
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
    const factor = nextUnit === "metric" ? 2.54 : 1 / 2.54;
    setRise((c) => convertDimension(c, factor));
    setTread((c) => convertDimension(c, factor));
    setWidth((c) => convertDimension(c, factor));
    setThroat((c) => convertDimension(c, factor));
    setLanding((c) => convertDimension(c, factor));
    setReadyMixCost(
      nextUnit === "imperial" ? DEFAULT_RM_COST_IMP : DEFAULT_RM_COST_MET,
    );
    setBagCost(
      nextUnit === "imperial" ? DEFAULT_BAG_COST_IMP : DEFAULT_BAG_COST_MET,
    );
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
            <Layers aria-hidden="true" className="h-5 w-5 text-red-600" /> Stair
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
          <fieldset>
            <legend className="mb-1.5 block text-xs font-semibold uppercase text-slate-500">
              Measurement System
            </legend>
            <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
              <button
                type="button"
                aria-pressed={isImperial}
                onClick={() => handleUnitChange("imperial")}
                className={`flex-1 rounded-md py-1.5 text-xs font-semibold transition ${
                  isImperial
                    ? "bg-white text-red-600 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                Imperial (in / ft)
              </button>
              <button
                type="button"
                aria-pressed={!isImperial}
                onClick={() => handleUnitChange("metric")}
                className={`flex-1 rounded-md py-1.5 text-xs font-semibold transition ${
                  !isImperial
                    ? "bg-white text-red-600 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                Metric (cm / m)
              </button>
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-1.5 block text-xs font-semibold uppercase text-slate-500">
              Stair Structure Type
            </legend>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                aria-pressed={structureType === "waist_slab"}
                onClick={() => {
                  setStructureType("waist_slab");
                  setResult(null);
                  setCopied(false);
                }}
                className={`rounded-lg border px-2.5 py-2 text-left text-xs font-semibold transition ${
                  structureType === "waist_slab"
                    ? "border-red-400 bg-red-50 text-red-800"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
              >
                <div>Sloped Carriage</div>
                <div className="mt-0.5 text-[10px] font-normal text-slate-500">
                  Steps + throat slab
                </div>
              </button>
              <button
                type="button"
                aria-pressed={structureType === "solid_block"}
                onClick={() => {
                  setStructureType("solid_block");
                  setResult(null);
                  setCopied(false);
                }}
                className={`rounded-lg border px-2.5 py-2 text-left text-xs font-semibold transition ${
                  structureType === "solid_block"
                    ? "border-red-400 bg-red-50 text-red-800"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
              >
                <div>Solid Block Fill</div>
                <div className="mt-0.5 text-[10px] font-normal text-slate-500">
                  Full stacked steps
                </div>
              </button>
            </div>
          </fieldset>

          <div>
            <label
              htmlFor={`${id}-steps`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Number of Steps
            </label>
            <input
              id={`${id}-steps`}
              type="number"
              min="1"
              max="500"
              step="1"
              inputMode="numeric"
              required
              value={numSteps}
              onChange={(e) => {
                setNumSteps(e.target.value);
                setResult(null);
                setCopied(false);
              }}
              placeholder="e.g. 3"
              className={inputClass}
            />
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {stepPresets.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => {
                    setNumSteps(p.value);
                    setResult(null);
                    setCopied(false);
                  }}
                  className={presetBtnClass(numSteps === p.value)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor={`${id}-rise`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Rise per Step ({isImperial ? "inches" : "centimeters"})
            </label>
            <input
              id={`${id}-rise`}
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              required
              value={rise}
              onChange={(e) => {
                setRise(e.target.value);
                setResult(null);
                setCopied(false);
              }}
              placeholder={isImperial ? "e.g. 7" : "e.g. 18"}
              className={inputClass}
            />
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {risePresets.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => {
                    setRise(p.value);
                    setResult(null);
                    setCopied(false);
                  }}
                  className={presetBtnClass(rise === p.value)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor={`${id}-tread`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Tread Depth per Step ({isImperial ? "inches" : "centimeters"})
            </label>
            <input
              id={`${id}-tread`}
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              required
              value={tread}
              onChange={(e) => {
                setTread(e.target.value);
                setResult(null);
                setCopied(false);
              }}
              placeholder={isImperial ? "e.g. 11" : "e.g. 28"}
              className={inputClass}
            />
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {treadPresets.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => {
                    setTread(p.value);
                    setResult(null);
                    setCopied(false);
                  }}
                  className={presetBtnClass(tread === p.value)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor={`${id}-width`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Stair Width ({isImperial ? "inches" : "centimeters"})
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
                setCopied(false);
              }}
              placeholder={isImperial ? "e.g. 36" : "e.g. 90"}
              className={inputClass}
            />
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {widthPresets.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => {
                    setWidth(p.value);
                    setResult(null);
                    setCopied(false);
                  }}
                  className={presetBtnClass(width === p.value)}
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
              <span>Advanced options (throat thickness, landing, waste, cost estimates)</span>
              <span className="text-slate-500">{showAdvanced ? "Hide -" : "Show +"}</span>
            </button>
          </div>

          {showAdvanced && (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
          {structureType === "waist_slab" && (
            <div>
              <label
                htmlFor={`${id}-throat`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Throat / Waist Slab Depth ({crossUnit})
              </label>
              <input
                id={`${id}-throat`}
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                required
                value={throat}
                onChange={(e) => {
                  setThroat(e.target.value);
                  setResult(null);
                  setCopied(false);
                }}
                placeholder={isImperial ? "e.g. 5" : "e.g. 13"}
                className={inputClass}
              />
              <p className="mt-1 text-xs text-slate-500">
                Thickness of the sloped concrete slab beneath the steps
                (typically 4–6 in / 10–15 cm).
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor={`${id}-landing`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Top Landing ({crossUnit})
              </label>
              <input
                id={`${id}-landing`}
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                value={landing}
                onChange={(e) => {
                  setLanding(e.target.value);
                  setResult(null);
                  setCopied(false);
                }}
                placeholder="0 (optional)"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor={`${id}-waste`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Waste factor (%)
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
                placeholder="10"
                className={inputClass}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${id}-error` : undefined}
              />
            </div>
          </div>

          {/* Optional Cost Inputs */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <p className="mb-2.5 text-sm font-bold text-slate-900">
              Cost calculation (optional)
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor={`${id}-rm-cost`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Ready-mix ($ / {volLargeUnit})
                </label>
                <input
                  id={`${id}-rm-cost`}
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  value={readyMixCost}
                  onChange={(e) => {
                    setReadyMixCost(e.target.value);
                    setResult(null);
                    setCopied(false);
                  }}
                  placeholder={isImperial ? "150" : "110"}
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor={`${id}-bag-cost`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Bag price ($ / {bagUnitLabel})
                </label>
                <input
                  id={`${id}-bag-cost`}
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  value={bagCost}
                  onChange={(e) => {
                    setBagCost(e.target.value);
                    setResult(null);
                    setCopied(false);
                  }}
                  placeholder={isImperial ? "5.50" : "4.50"}
                  className={inputClass}
                />
              </div>
            </div>
          </div>

            </div>
          )}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 font-bold text-white shadow-sm transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
          >
            <MoveUpRight aria-hidden="true" className="h-5 w-5" /> Calculate
            Stair Concrete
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
            Stair Concrete Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {result ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50/70 p-4 text-center">
                  <p className="mb-1 text-[11px] font-bold uppercase text-slate-600">
                    Total Volume ({volLargeUnit})
                  </p>
                  <p className="text-2xl font-extrabold text-red-950">
                    {formatNumber(isImperial ? result.cuYd : result.cuM, 3)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {formatNumber(result.cuFt, 2)} ft³ · includes {waste || 0}%
                    waste
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="mb-1 text-[11px] font-bold uppercase text-slate-600">
                    Base Volume (No Waste)
                  </p>
                  <p className="text-2xl font-extrabold text-slate-950">
                    {formatNumber(
                      isImperial ? result.volumeBase / 27 : result.volumeBase,
                      3,
                    )}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {formatNumber(result.volumeBase, 2)} {volBaseUnit} ·{" "}
                    {result.structureLabel}
                  </p>
                </div>
              </div>

              {result.hasCostEstimate && (
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-center">
                    <p className="mb-1 text-[11px] font-bold uppercase text-emerald-900">
                      Est. Ready-Mix Cost
                    </p>
                    <p className="text-2xl font-extrabold text-emerald-950">
                      ${formatMoney(result.readyMixCost)}
                    </p>
                    <p className="mt-1 text-xs text-emerald-800">
                      @ ${formatMoney(result.readyMixUnitPrice)}/{volLargeUnit}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                    <p className="mb-1 text-[11px] font-bold uppercase text-slate-600">
                      Est. Bagged Mix Cost
                    </p>
                    <p className="text-2xl font-extrabold text-slate-900">
                      ${formatMoney(result.baggedCost)}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      {result.primaryBagCount} × {bagUnitLabel} @ $
                      {formatMoney(result.bagUnitPrice)}
                    </p>
                  </div>
                </div>
              )}

              {/* Geometry & Pitch Summary */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                  <p className="mb-1 text-[11px] font-bold uppercase text-slate-600">
                    Total Rise
                  </p>
                  <p className="text-lg font-extrabold text-slate-950">
                    {formatNumber(result.totalRise, 2)}{" "}
                    <span className="text-sm font-semibold text-slate-500">
                      {crossUnit}
                    </span>
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                  <p className="mb-1 text-[11px] font-bold uppercase text-slate-600">
                    Total Run
                  </p>
                  <p className="text-lg font-extrabold text-slate-950">
                    {formatNumber(result.totalRun, 2)}{" "}
                    <span className="text-sm font-semibold text-slate-500">
                      {crossUnit}
                    </span>
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3 text-center">
                  <p className="mb-1 text-[11px] font-bold uppercase text-slate-600">
                    Formwork Area
                  </p>
                  <p className="text-lg font-extrabold text-slate-950">
                    {formatNumber(result.formworkArea, 1)}{" "}
                    <span className="text-sm font-semibold text-slate-500">
                      {areaUnit}
                    </span>
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-sky-200 bg-sky-50/70 px-4 py-2.5 text-xs text-sky-950">
                <strong>Stair Pitch:</strong>{" "}
                {formatNumber(result.slopeAngleDeg, 1)}° ·{" "}
                <strong>{result.codeStatus}</strong>
              </div>

              {/* Bags & Dry Mix */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Estimated premixed bags
                  </p>
                  <ul className="space-y-1 font-mono text-xs text-slate-800 sm:text-sm">
                    {isImperial ? (
                      <>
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
                      </>
                    ) : (
                      <>
                        <li className="flex justify-between">
                          <span>50 kg bags:</span>
                          <strong>{result.bags50kg}</strong>
                        </li>
                        <li className="flex justify-between">
                          <span>25 kg bags:</span>
                          <strong>{result.bags25kg}</strong>
                        </li>
                      </>
                    )}
                  </ul>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Dry Mix (1:2:3 ratio)
                  </p>
                  <ul className="space-y-1 font-mono text-xs text-slate-800 sm:text-sm">
                    <li className="flex justify-between">
                      <span>Cement:</span>
                      <strong>{formatNumber(result.cementBags, 1)} bags</strong>
                    </li>
                    <li className="flex justify-between">
                      <span>Sand:</span>
                      <strong>
                        {formatNumber(result.sandVolume, 2)} {volBaseUnit}
                      </strong>
                    </li>
                    <li className="flex justify-between">
                      <span>Aggregate:</span>
                      <strong>
                        {formatNumber(result.aggregateVolume, 2)} {volBaseUnit}
                      </strong>
                    </li>
                  </ul>
                </div>
              </div>

              <p className="rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-[11px] leading-relaxed text-amber-900">
                Calculations assume a 1:2:3 mix with a 1.54 dry-volume bulking
                factor. Sloped carriage mode computes step triangles plus an
                inclined throat slab of thickness d; solid block fill computes
                full stacked step blocks. Always verify structural design,
                reinforcement, and local stair codes before pouring.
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
              <Layers
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your stair results will appear here
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Select stair structure type, enter steps, rise, tread, and
                width, then calculate the concrete volume.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}