// app/concrete/concrete-wall-calculator/concrete-wall-calculator-client.tsx
"use client";

import { useId, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";

type Props = {
  initialWallType: string;
  initialLength: string;
  initialHeight: string;
  initialThickness: string;
  initialWallCount: string;
  initialMixRatio: string;
  initialWaste: string;
  initialUnit: string;
  initialReadyMixCost?: string;
  initialBagCost?: string;
  visual?: ReactNode;
};

type Result = {
  volumePerWall: number;
  totalVolume: number;
  volumeWithWaste: number;
  cubicYards: number;
  cubicMeters: number;
  volumeLarge: number;
  truckLoads: number;
  hasCostEstimate: boolean;
  readyMixUnitPrice: number;
  readyMixOrderVolume: number;
  readyMixCost: number;
  bagUnitPrice: number;
  primaryBagCount: number;
  baggedCost: number;
  bags80lb: number;
  bags60lb: number;
  bags40lb: number;
  bags25kg: number;
  dryVolume: number;
  cementVolume: number;
  cementBags: number;
  cementWeight: number;
  sandVolume: number;
  sandWeight: number;
  aggregateVolume: number;
  aggregateWeight: number;
  waterVolume: number;
  totalWeight: number;
  formworkArea: number;
  formworkFaces: 1 | 2;
  lifts: number;
  liftHeight: number;
  mixLabel: string;
  steps: string[];
};

const MIX_RATIOS = {
  "1:1:2": { cement: 1, sand: 1, aggregate: 2, label: "1 : 1 : 2 (M25)" },
  "1:1.5:3": { cement: 1, sand: 1.5, aggregate: 3, label: "1 : 1.5 : 3 (M20)" },
  "1:2:3": { cement: 1, sand: 2, aggregate: 3, label: "1 : 2 : 3 (M15)" },
  "1:2:4": { cement: 1, sand: 2, aggregate: 4, label: "1 : 2 : 4 (M10)" },
  "1:3:6": { cement: 1, sand: 3, aggregate: 6, label: "1 : 3 : 6 (M7.5)" },
} as const;

type MixKey = keyof typeof MIX_RATIOS;

const WALL_TYPES = {
  garden: {
    label: "Garden / boundary",
    thickness: { imperial: 6, metric: 15 },
    mix: "1:2:3" as MixKey,
    faces: 2 as 1 | 2,
    hint: "Non‑structural",
  },
  privacy: {
    label: "Privacy wall",
    thickness: { imperial: 6, metric: 15 },
    mix: "1:2:3" as MixKey,
    faces: 2 as 1 | 2,
    hint: "Rebar & footing",
  },
  retaining: {
    label: "Retaining wall",
    thickness: { imperial: 8, metric: 20 },
    mix: "1:1.5:3" as MixKey,
    faces: 1 as 1 | 2,
    hint: "Engineer design",
  },
  basement: {
    label: "Basement / foundation",
    thickness: { imperial: 8, metric: 20 },
    mix: "1:1.5:3" as MixKey,
    faces: 2 as 1 | 2,
    hint: "Waterproof",
  },
  curved: {
    label: "Curved / decorative",
    thickness: { imperial: 6, metric: 15 },
    mix: "1:2:3" as MixKey,
    faces: 2 as 1 | 2,
    hint: "Flexible forms",
  },
  custom: {
    label: "Custom",
    thickness: { imperial: 0, metric: 0 },
    mix: "1:2:3" as MixKey,
    faces: 2 as 1 | 2,
    hint: "Your own values",
  },
} as const;

type WallTypeKey = keyof typeof WALL_TYPES;

const DEFAULT_READY_MIX_COST_IMP = "150"; // per yd³
const DEFAULT_BAG_COST_IMP = "5.5"; // per 80 lb bag
const DEFAULT_READY_MIX_COST_MET = "110"; // per m³
const DEFAULT_BAG_COST_MET = "4.5"; // per 25 kg bag

const BAG_80LB_FT3 = 0.6;
const BAG_60LB_FT3 = 0.45;
const BAG_40LB_FT3 = 0.3;
const BAG_25KG_M3 = 0.0125;

const DRY_VOLUME_FACTOR = 1.54;
const CEMENT_DENSITY_MET = 1440;
const CEMENT_BAG_KG = 50;
const CEMENT_BAG_LB = 94;
const SAND_DENSITY_LB_FT3 = 100;
const AGGREGATE_DENSITY_LB_FT3 = 100;
const SAND_DENSITY_MET = 1600;
const AGGREGATE_DENSITY_MET = 1600;
const WATER_PER_CEMENT = 0.5;
const WATER_LB_PER_GAL = 8.34;

const FT3_PER_YD3 = 27;
const M3_PER_YD3 = 0.764555;
const YD3_PER_M3 = 1 / M3_PER_YD3;
const TRUCK_CAPACITY_YD3 = 8;
const TRUCK_CAPACITY_M3 = TRUCK_CAPACITY_YD3 * M3_PER_YD3;

const MAX_LIFT_FT = 4;
const MAX_LIFT_M = 1.2;

const DEFAULT_MIX: MixKey = "1:2:3";

const MAX_DIMENSION = 100000;
const MAX_WALLS = 100;
const MAX_PRICE = 1000000;

function parsePositive(value: string): number | null {
  if (!value.trim()) return null;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 && n <= MAX_DIMENSION ? n : null;
}

function parseNonNegativePrice(value: string, fallback = 0): number | null {
  if (!value.trim()) return fallback;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 && n <= MAX_PRICE ? n : null;
}

function parseWallCount(value: string, fallback = 1): number | null {
  if (!value.trim()) return fallback;
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= MAX_WALLS ? n : null;
}

function parseWaste(value: string): number | null {
  if (!value.trim()) return 0;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 && n <= 100 ? n : null;
}

function isMixKey(value: string): value is MixKey {
  return Object.prototype.hasOwnProperty.call(MIX_RATIOS, value);
}

function isWallTypeKey(value: string): value is WallTypeKey {
  return Object.prototype.hasOwnProperty.call(WALL_TYPES, value);
}

function formatNumber(value: number, decimals = 2) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
  }).format(value);
}

function formatMoney(value: number) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function calculate(
  lengthRaw: string,
  heightRaw: string,
  thicknessRaw: string,
  wallCountRaw: string,
  mixRaw: string,
  wasteRaw: string,
  unit: UnitSystem,
  faces: 1 | 2,
  readyMixCostRaw: string,
  bagCostRaw: string,
): { result: Result } | { error: string } {
  const length = parsePositive(lengthRaw);
  const height = parsePositive(heightRaw);
  const thickness = parsePositive(thicknessRaw);
  const wallCount = parseWallCount(wallCountRaw, 1);
  const waste = parseWaste(wasteRaw);

  if (length === null || height === null) {
    return {
      error: `Enter a wall length and height greater than zero and no greater than ${MAX_DIMENSION}.`,
    };
  }
  if (thickness === null) {
    return {
      error: `Enter a wall thickness greater than zero and no greater than ${MAX_DIMENSION}.`,
    };
  }
  if (wallCount === null) {
    return { error: "Number of identical walls must be between 1 and 100." };
  }
  if (!isMixKey(mixRaw)) {
    return { error: "Select a valid mix ratio." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }

  const readyMixUnitPrice = parseNonNegativePrice(readyMixCostRaw, 0);
  const bagUnitPrice = parseNonNegativePrice(bagCostRaw, 0);
  if (readyMixUnitPrice === null || bagUnitPrice === null) {
    return {
      error:
        "Enter a valid non-negative unit price for ready-mix or bagged concrete.",
    };
  }

  const isImperial = unit === "imperial";
  const thicknessDim = isImperial ? thickness / 12 : thickness / 100;

  const volumePerWall = length * height * thicknessDim;
  const totalVolume = volumePerWall * wallCount;

  if (!Number.isFinite(totalVolume) || totalVolume <= 0) {
    return {
      error:
        "These dimensions are too large to calculate. Check your measurements.",
    };
  }

  const volumeWithWaste = totalVolume * (1 + waste / 100);
  const cubicYards = isImperial
    ? volumeWithWaste / FT3_PER_YD3
    : volumeWithWaste * YD3_PER_M3;
  const cubicMeters = isImperial ? cubicYards * M3_PER_YD3 : volumeWithWaste;
  const volumeLarge = isImperial ? cubicYards : cubicMeters;

  let bags80lb = 0;
  let bags60lb = 0;
  let bags40lb = 0;
  let bags25kg = 0;
  if (isImperial) {
    bags80lb = Math.ceil(volumeWithWaste / BAG_80LB_FT3);
    bags60lb = Math.ceil(volumeWithWaste / BAG_60LB_FT3);
    bags40lb = Math.ceil(volumeWithWaste / BAG_40LB_FT3);
  } else {
    bags25kg = Math.ceil(volumeWithWaste / BAG_25KG_M3);
  }

  const readyMixOrderVolume = volumeLarge;
  const primaryBagCount = isImperial ? bags80lb : bags25kg;
  const readyMixCost = readyMixOrderVolume * readyMixUnitPrice;
  const baggedCost = primaryBagCount * bagUnitPrice;
  const hasCostEstimate = readyMixUnitPrice > 0 || bagUnitPrice > 0;

  const dryVolume = volumeWithWaste * DRY_VOLUME_FACTOR;

  const mix = MIX_RATIOS[mixRaw];
  const totalParts = mix.cement + mix.sand + mix.aggregate;

  const cementVolume = (dryVolume * mix.cement) / totalParts;
  const sandVolume = (dryVolume * mix.sand) / totalParts;
  const aggregateVolume = (dryVolume * mix.aggregate) / totalParts;

  let cementBags: number;
  let cementWeight: number;
  let sandWeight: number;
  let aggregateWeight: number;
  let waterVolume: number;

  if (isImperial) {
    cementBags = cementVolume;
    cementWeight = cementBags * CEMENT_BAG_LB;
    sandWeight = sandVolume * SAND_DENSITY_LB_FT3;
    aggregateWeight = aggregateVolume * AGGREGATE_DENSITY_LB_FT3;
    waterVolume = (cementWeight * WATER_PER_CEMENT) / WATER_LB_PER_GAL;
  } else {
    cementBags = (cementVolume * CEMENT_DENSITY_MET) / CEMENT_BAG_KG;
    cementWeight = cementBags * CEMENT_BAG_KG;
    sandWeight = sandVolume * SAND_DENSITY_MET;
    aggregateWeight = aggregateVolume * AGGREGATE_DENSITY_MET;
    waterVolume = cementWeight * WATER_PER_CEMENT;
  }

  const waterWeight = isImperial ? waterVolume * WATER_LB_PER_GAL : waterVolume;
  const totalWeight = cementWeight + sandWeight + aggregateWeight + waterWeight;

  const truckLoads = isImperial
    ? Math.ceil(cubicYards / TRUCK_CAPACITY_YD3)
    : Math.ceil(cubicMeters / TRUCK_CAPACITY_M3);

  const formworkArea = faces * length * height * wallCount;

  const maxLift = isImperial ? MAX_LIFT_FT : MAX_LIFT_M;
  const lifts = Math.max(1, Math.ceil(height / maxLift));

  const lengthUnit = isImperial ? "ft" : "m";
  const thicknessUnit = isImperial ? "in" : "cm";
  const volumeUnit = isImperial ? "ft³" : "m³";
  const weightUnit = isImperial ? "lb" : "kg";
  const waterUnit = isImperial ? "gal" : "L";
  const bagWeight = isImperial ? `${CEMENT_BAG_LB} lb` : `${CEMENT_BAG_KG} kg`;
  const areaUnit = isImperial ? "ft²" : "m²";
  const liftUnit = isImperial ? "ft" : "m";

  const steps: string[] = [
    `Thickness: ${formatNumber(thickness)} ${thicknessUnit} = ${formatNumber(thicknessDim, 4)} ${lengthUnit}.`,
    `Volume per wall: ${formatNumber(length)} × ${formatNumber(height)} × ${formatNumber(thicknessDim, 4)} = ${formatNumber(volumePerWall, 3)} ${volumeUnit}.`,
    `Total volume for ${wallCount} wall${wallCount === 1 ? "" : "s"}: ${formatNumber(volumePerWall, 3)} × ${wallCount} = ${formatNumber(totalVolume, 3)} ${volumeUnit}.`,
    `With ${waste}% waste: ${formatNumber(totalVolume, 3)} × ${formatNumber(1 + waste / 100, 3)} = ${formatNumber(volumeWithWaste, 3)} ${volumeUnit}.`,
    isImperial
      ? `Cubic yards: ${formatNumber(volumeWithWaste, 3)} ÷ 27 = ${formatNumber(cubicYards, 3)} yd³ (≈ ${formatNumber(cubicMeters, 3)} m³).`
      : `Cubic meters: ${formatNumber(volumeWithWaste, 3)} m³ (≈ ${formatNumber(cubicYards, 3)} yd³).`,
    `Ready-mix trucks (${formatNumber(isImperial ? TRUCK_CAPACITY_YD3 : TRUCK_CAPACITY_M3, 2)} ${isImperial ? "yd³" : "m³"} each): ${formatNumber(volumeLarge, 3)} ÷ ${formatNumber(isImperial ? TRUCK_CAPACITY_YD3 : TRUCK_CAPACITY_M3, 2)} = ${formatNumber(volumeLarge / (isImperial ? TRUCK_CAPACITY_YD3 : TRUCK_CAPACITY_M3), 2)} → ${truckLoads} truck${truckLoads === 1 ? "" : "s"} after rounding up.`,
  ];

  if (hasCostEstimate) {
    const rmUnitLabel = isImperial ? "yd³" : "m³";
    const bagUnitLabel = isImperial ? "80 lb bag" : "25 kg bag";
    steps.push(
      `Estimated material cost: Ready-mix ${formatNumber(readyMixOrderVolume, 3)} ${rmUnitLabel} × $${formatMoney(readyMixUnitPrice)} = $${formatMoney(readyMixCost)} · Bagged ${primaryBagCount} × $${formatMoney(bagUnitPrice)} (${bagUnitLabel}) = $${formatMoney(baggedCost)}.`,
    );
  }

  steps.push(
    `Dry volume (×${DRY_VOLUME_FACTOR}): ${formatNumber(volumeWithWaste, 3)} × ${DRY_VOLUME_FACTOR} = ${formatNumber(dryVolume, 3)} ${volumeUnit}.`,
    `Mix ${mix.label} — total parts = ${totalParts}.`,
    `Cement volume: ${formatNumber(dryVolume, 3)} × ${mix.cement}/${totalParts} = ${formatNumber(cementVolume, 3)} ${volumeUnit} → ${formatNumber(cementBags, 2)} bags of ${bagWeight} (${formatNumber(cementWeight, 0)} ${weightUnit}).`,
    `Sand volume: ${formatNumber(dryVolume, 3)} × ${mix.sand}/${totalParts} = ${formatNumber(sandVolume, 3)} ${volumeUnit} (${formatNumber(sandWeight, 0)} ${weightUnit}).`,
    `Aggregate volume: ${formatNumber(dryVolume, 3)} × ${mix.aggregate}/${totalParts} = ${formatNumber(aggregateVolume, 3)} ${volumeUnit} (${formatNumber(aggregateWeight, 0)} ${weightUnit}).`,
    `Water (w/c = ${WATER_PER_CEMENT}): ${formatNumber(waterVolume, 1)} ${waterUnit}.`,
    `Formwork area (${faces === 2 ? "both faces" : "single face"}): ${faces === 2 ? "2" : "1"} × ${formatNumber(length)} × ${formatNumber(height)} × ${wallCount} = ${formatNumber(formworkArea, 1)} ${areaUnit}.`,
    `Lifts needed (max ${formatNumber(maxLift)} ${liftUnit} per lift): ${formatNumber(height)} ÷ ${formatNumber(maxLift)} = ${formatNumber(height / maxLift, 2)} → ${lifts} lift${lifts === 1 ? "" : "s"}.`,
    `Total material weight: ${formatNumber(totalWeight, 0)} ${weightUnit}.`,
  );

  return {
    result: {
      volumePerWall,
      totalVolume,
      volumeWithWaste,
      cubicYards,
      cubicMeters,
      volumeLarge,
      truckLoads,
      hasCostEstimate,
      readyMixUnitPrice,
      readyMixOrderVolume,
      readyMixCost,
      bagUnitPrice,
      primaryBagCount,
      baggedCost,
      bags80lb,
      bags60lb,
      bags40lb,
      bags25kg,
      dryVolume,
      cementVolume,
      cementBags,
      cementWeight,
      sandVolume,
      sandWeight,
      aggregateVolume,
      aggregateWeight,
      waterVolume,
      totalWeight,
      formworkArea,
      formworkFaces: faces,
      lifts,
      liftHeight: maxLift,
      mixLabel: mix.label,
      steps,
    },
  };
}

function convertValue(value: string, factor: number) {
  if (!value.trim()) return "";
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return "";
  return Number((parsed * factor).toFixed(6)).toString();
}

export default function ConcreteWallCalculatorClient({
  initialWallType,
  initialLength,
  initialHeight,
  initialThickness,
  initialWallCount,
  initialMixRatio,
  initialWaste,
  initialUnit,
  initialReadyMixCost = "",
  initialBagCost = "",
  visual,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const initialUnitTyped: UnitSystem =
    initialUnit === "metric" ? "metric" : "imperial";
  const initialWallTypeTyped: WallTypeKey = isWallTypeKey(initialWallType)
    ? initialWallType
    : "custom";

  const [wallType, setWallType] = useState<WallTypeKey>(initialWallTypeTyped);
  const [length, setLength] = useState(initialLength);
  const [height, setHeight] = useState(initialHeight);

  const resolvedInitialThickness = useMemo(() => {
    if (initialThickness) return initialThickness;
    if (
      initialWallTypeTyped !== "custom" &&
      WALL_TYPES[initialWallTypeTyped].thickness[initialUnitTyped] > 0
    ) {
      return String(
        WALL_TYPES[initialWallTypeTyped].thickness[initialUnitTyped],
      );
    }
    return "";
  }, [initialThickness, initialWallTypeTyped, initialUnitTyped]);

  const resolvedInitialMix: MixKey = isMixKey(initialMixRatio)
    ? initialMixRatio
    : initialWallTypeTyped !== "custom"
      ? WALL_TYPES[initialWallTypeTyped].mix
      : DEFAULT_MIX;

  const resolvedInitialFaces: 1 | 2 =
    initialWallTypeTyped === "retaining" ? 1 : 2;

  const defaultRmCost =
    initialUnitTyped === "imperial"
      ? DEFAULT_READY_MIX_COST_IMP
      : DEFAULT_READY_MIX_COST_MET;
  const defaultBagCost =
    initialUnitTyped === "imperial"
      ? DEFAULT_BAG_COST_IMP
      : DEFAULT_BAG_COST_MET;

  const [thickness, setThickness] = useState(resolvedInitialThickness);
  const [wallCount, setWallCount] = useState(initialWallCount || "1");
  const [mixRatio, setMixRatio] = useState<MixKey>(resolvedInitialMix);
  const [waste, setWaste] = useState(initialWaste || "10");
  const [unit, setUnit] = useState<UnitSystem>(initialUnitTyped);
  const [readyMixCost, setReadyMixCost] = useState(
    initialReadyMixCost || defaultRmCost,
  );
  const [bagCost, setBagCost] = useState(initialBagCost || defaultBagCost);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100";

  const isImperial = unit === "imperial";
  const dimensionUnit = isImperial ? "feet" : "metres";
  const thicknessUnit = isImperial ? "inches" : "centimeters";
  const volumeLargeUnit = isImperial ? "yd³" : "m³";
  const volumeBaseUnit = isImperial ? "ft³" : "m³";
  const weightUnit = isImperial ? "lb" : "kg";
  const waterUnit = isImperial ? "gallons" : "liters";
  const areaUnit = isImperial ? "ft²" : "m²";
  const bagSizeLabel = isImperial ? "80 lb bag" : "25 kg bag";

  const currentFaces: 1 | 2 = wallType === "retaining" ? 1 : 2;

  const initialCalculation = useMemo(() => {
    if (!resolvedInitialThickness || !initialLength || !initialHeight) {
      return null;
    }
    const attempt = calculate(
      initialLength,
      initialHeight,
      resolvedInitialThickness,
      initialWallCount || "1",
      resolvedInitialMix,
      initialWaste || "10",
      initialUnitTyped,
      resolvedInitialFaces,
      initialReadyMixCost || defaultRmCost,
      initialBagCost || defaultBagCost,
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    resolvedInitialThickness,
    initialLength,
    initialHeight,
    initialWallCount,
    resolvedInitialMix,
    initialWaste,
    initialUnitTyped,
    resolvedInitialFaces,
    initialReadyMixCost,
    defaultRmCost,
    initialBagCost,
    defaultBagCost,
  ]);

  const [hasCalculated, setHasCalculated] = useState(
    Boolean(initialCalculation),
  );
  const displayedResult = result ?? (hasCalculated ? initialCalculation : null);

  function createShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("wt", wallType);
    if (length.trim()) url.searchParams.set("l", length.trim());
    if (height.trim()) url.searchParams.set("h", height.trim());
    if (thickness.trim()) url.searchParams.set("t", thickness.trim());
    url.searchParams.set("n", wallCount.trim() || "1");
    url.searchParams.set("m", mixRatio);
    url.searchParams.set("waste", waste.trim() || "0");
    url.searchParams.set("u", unit);
    if (readyMixCost.trim()) url.searchParams.set("rmCost", readyMixCost.trim());
    if (bagCost.trim()) url.searchParams.set("bagCost", bagCost.trim());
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
      height,
      thickness,
      wallCount,
      mixRatio,
      waste,
      unit,
      currentFaces,
      readyMixCost,
      bagCost,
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

  function handleWallTypeChange(key: WallTypeKey) {
    setWallType(key);
    if (key !== "custom") {
      const preset = WALL_TYPES[key];
      if (preset.thickness[unit] > 0) {
        setThickness(String(preset.thickness[unit]));
      }
      setMixRatio(preset.mix);
    }
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
  }

  function handleReset() {
    setWallType("custom");
    setLength("");
    setHeight("");
    setThickness("");
    setWallCount("1");
    setMixRatio(DEFAULT_MIX);
    setWaste("10");
    setReadyMixCost(
      isImperial ? DEFAULT_READY_MIX_COST_IMP : DEFAULT_READY_MIX_COST_MET,
    );
    setBagCost(isImperial ? DEFAULT_BAG_COST_IMP : DEFAULT_BAG_COST_MET);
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
    const thicknessFactor = unit === "imperial" ? 2.54 : 1 / 2.54;

    setLength((c) => convertValue(c, lengthFactor));
    setHeight((c) => convertValue(c, lengthFactor));
    if (wallType !== "custom" && WALL_TYPES[wallType].thickness[nextUnit] > 0) {
      setThickness(String(WALL_TYPES[wallType].thickness[nextUnit]));
    } else {
      setThickness((c) => convertValue(c, thicknessFactor));
    }
    setReadyMixCost(
      nextUnit === "imperial"
        ? DEFAULT_READY_MIX_COST_IMP
        : DEFAULT_READY_MIX_COST_MET,
    );
    setBagCost(
      nextUnit === "imperial" ? DEFAULT_BAG_COST_IMP : DEFAULT_BAG_COST_MET,
    );
    setUnit(nextUnit);
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
  }

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* INPUT PANEL */}
      <section
        aria-labelledby={`${id}-inputs`}
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:col-span-5"
      >
        <div className="mb-5 flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <h2
            id={`${id}-inputs`}
            className="flex items-center gap-2 text-lg font-bold text-slate-900"
          >
            <ShieldCheck aria-hidden="true" className="h-5 w-5 text-red-700" />
            Wall Calculator Inputs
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
          {/* Unit system */}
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

          {/* Wall type */}
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-slate-800">
              Wall type (sets recommended thickness &amp; mix)
            </legend>
            <div className="grid grid-cols-3 gap-1.5">
              {(Object.keys(WALL_TYPES) as WallTypeKey[]).map((key) => {
                const preset = WALL_TYPES[key];
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={wallType === key}
                    onClick={() => handleWallTypeChange(key)}
                    className={`rounded-lg border px-2 py-2 text-center transition ${
                      wallType === key
                        ? "border-red-500 bg-red-50 text-red-800"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <div className="text-xs font-bold">{preset.label}</div>
                    {key !== "custom" ? (
                      <div className="mt-0.5 text-[10px] text-slate-500">
                        {preset.thickness[unit]} {thicknessUnit} · {preset.hint}
                      </div>
                    ) : (
                      <div className="mt-0.5 text-[10px] text-slate-500">
                        your own values
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Length + Height */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor={`${id}-length`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Wall length ({dimensionUnit})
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
                placeholder={isImperial ? "e.g. 20" : "e.g. 6"}
                className={inputClass}
              />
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
          </div>

          {/* Thickness */}
          <div>
            <label
              htmlFor={`${id}-thickness`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Wall thickness ({thicknessUnit})
            </label>
            <input
              id={`${id}-thickness`}
              name="thickness"
              type="number"
              min="0"
              max={MAX_DIMENSION}
              step="any"
              inputMode="decimal"
              required
              value={thickness}
              onChange={(e) => {
                setThickness(e.target.value);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder={isImperial ? "e.g. 8" : "e.g. 20"}
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Garden: 6 in (15 cm) · Retaining: 8–12 in (20–30 cm) · Basement:
              8–10 in (20–25 cm).
            </p>
          </div>

          {/* Number of walls */}
          <div>
            <label
              htmlFor={`${id}-wall-count`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Number of identical walls
            </label>
            <input
              id={`${id}-wall-count`}
              name="wallCount"
              type="number"
              min="1"
              max={MAX_WALLS}
              step="1"
              inputMode="numeric"
              value={wallCount}
              onChange={(e) => {
                setWallCount(e.target.value);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder="e.g. 1"
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Use 1 for a single wall. Increase for identical wall segments in
              a longer run, or for basement perimeter walls with the same
              height.
            </p>
          </div>

          {/* Mix ratio */}
          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            aria-expanded={showAdvanced}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <span>Advanced Options (Mix Ratio, Waste &amp; Pricing)</span>
            <span className="text-slate-500">{showAdvanced ? "Hide" : "Show"}</span>
          </button>

          {showAdvanced && (
            <div className="space-y-4">
          <div>
            <label
              htmlFor={`${id}-mix`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Concrete mix ratio
            </label>
            <select
              id={`${id}-mix`}
              value={mixRatio}
              onChange={(e) => {
                setMixRatio(e.target.value as MixKey);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              className={inputClass}
            >
              {Object.entries(MIX_RATIOS).map(([key, value]) => (
                <option key={key} value={key}>
                  {value.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              1:2:3 for garden walls · 1:1.5:3 for retaining/basement · 1:1:2
              for tall retaining walls.
            </p>
          </div>

          {/* Waste */}
          <div>
            <label
              htmlFor={`${id}-waste`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Waste allowance (%)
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
            <p className="mt-1 text-xs leading-5 text-slate-500">
              10% is typical for formed walls. Use 15% for tall walls or pump
              lines.
            </p>
          </div>

          {/* Cost calculation inputs */}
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
                  Ready-mix ($ / {volumeLargeUnit})
                </label>
                <input
                  id={`${id}-rm-cost`}
                  type="number"
                  min="0"
                  max={MAX_PRICE}
                  step="any"
                  inputMode="decimal"
                  value={readyMixCost}
                  onChange={(e) => {
                    setReadyMixCost(e.target.value);
                    setResult(null);
                    setHasCalculated(false);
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
                  Bag price ($ / {bagSizeLabel})
                </label>
                <input
                  id={`${id}-bag-cost`}
                  type="number"
                  min="0"
                  max={MAX_PRICE}
                  step="any"
                  inputMode="decimal"
                  value={bagCost}
                  onChange={(e) => {
                    setBagCost(e.target.value);
                    setResult(null);
                    setHasCalculated(false);
                    setCopied(false);
                  }}
                  placeholder={isImperial ? "5.50" : "4.50"}
                  className={inputClass}
                />
              </div>
            </div>
            <p className="mt-1.5 text-xs leading-5 text-slate-500">
              Set to 0 to hide material cost estimates. Covers concrete
              material only (excludes formwork, rebar, drainage, delivery, and
              labor).
            </p>
          </div>

            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <ShieldCheck aria-hidden="true" className="h-5 w-5" />
            Calculate Wall Concrete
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

      {/* RESULTS PANEL */}
      <section
        aria-labelledby={`${id}-results`}
        className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 shadow-sm sm:p-6 lg:col-span-7"
      >
        <div className="mb-4 flex items-center gap-2 border-b border-slate-200 pb-3">
          <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-red-700" />
          <h2 id={`${id}-results`} className="text-lg font-bold text-slate-900">
            Wall Concrete Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              {/* Primary cards */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Total concrete needed
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {formatNumber(displayedResult.volumeLarge, 2)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {volumeLargeUnit} — includes {waste}% waste
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Cement bags needed
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(Math.ceil(displayedResult.cementBags), 0)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {isImperial ? "94 lb bags" : "50 kg bags"} (rounded up)
                  </p>
                </div>
              </div>

              {/* Cost comparison cards */}
              {displayedResult.hasCostEstimate && (
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-center">
                    <p className="text-xs font-bold uppercase text-emerald-900">
                      Est. ready-mix cost
                    </p>
                    <p className="mt-1 text-2xl font-extrabold text-emerald-950">
                      ${formatMoney(displayedResult.readyMixCost)}
                    </p>
                    <p className="mt-1 text-xs text-emerald-800">
                      {formatNumber(displayedResult.readyMixOrderVolume, 3)}{" "}
                      {volumeLargeUnit} @ $
                      {formatMoney(displayedResult.readyMixUnitPrice)}/
                      {volumeLargeUnit}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                    <p className="text-xs font-bold uppercase text-slate-600">
                      Est. bagged mix cost
                    </p>
                    <p className="mt-1 text-2xl font-extrabold text-slate-900">
                      ${formatMoney(displayedResult.baggedCost)}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      {displayedResult.primaryBagCount} {bagSizeLabel}s @ $
                      {formatMoney(displayedResult.bagUnitPrice)}/bag
                    </p>
                  </div>
                </div>
              )}

              {/* Formwork + lifts row */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-sky-200 bg-sky-50 p-4">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Formwork area
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-sky-950">
                    {formatNumber(displayedResult.formworkArea, 1)}
                    <span className="ml-1 text-sm font-semibold text-slate-600">
                      {areaUnit}
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {displayedResult.formworkFaces === 2
                      ? "Both faces (2 × L × H)"
                      : "Single face (1 × L × H)"}
                  </p>
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Lifts needed
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-amber-950">
                    {displayedResult.lifts}
                    <span className="ml-1 text-sm font-semibold text-slate-600">
                      lift{displayedResult.lifts === 1 ? "" : "s"}
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Max {formatNumber(displayedResult.liftHeight)}{" "}
                    {isImperial ? "ft" : "m"} per lift
                  </p>
                </div>
              </div>

              {/* Detail table */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-900">
                  Volume, cost, materials, and pour details
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Volume per wall</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.volumePerWall, 3)}{" "}
                      {volumeBaseUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Total wet volume ({wallCount} wall
                      {wallCount === "1" ? "" : "s"})
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.totalVolume, 3)}{" "}
                      {volumeBaseUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">With {waste}% waste</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.volumeWithWaste, 3)}{" "}
                      {volumeBaseUnit}
                    </dd>
                  </div>
                  <div className="-mx-2 flex justify-between gap-3 rounded border-b border-slate-100 bg-green-50/60 px-2 pb-2 py-1">
                    <dt className="font-semibold text-slate-800">
                      Cubic yards
                    </dt>
                    <dd className="font-bold text-green-900">
                      {formatNumber(displayedResult.cubicYards, 3)} yd³
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Cubic meters</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.cubicMeters, 3)} m³
                    </dd>
                  </div>
                  {displayedResult.hasCostEstimate && (
                    <>
                      <div className="-mx-2 flex justify-between gap-3 rounded border-b border-slate-100 bg-emerald-50/50 px-2 pb-2 py-1">
                        <dt className="font-semibold text-slate-800">
                          Ready-mix material cost
                        </dt>
                        <dd className="font-bold text-emerald-900">
                          ${formatMoney(displayedResult.readyMixCost)}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                        <dt className="text-slate-600">
                          Bagged concrete cost ({bagSizeLabel}s)
                        </dt>
                        <dd className="font-semibold text-slate-900">
                          ${formatMoney(displayedResult.baggedCost)}
                        </dd>
                      </div>
                    </>
                  )}
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Ready-mix trucks</dt>
                    <dd className="font-semibold text-slate-900">
                      {displayedResult.truckLoads}
                      <span className="ml-1 text-xs font-normal text-slate-500">
                        (≈ {isImperial ? "8 yd³" : "6.12 m³"} each)
                      </span>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Dry volume (×1.54)</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.dryVolume, 3)}{" "}
                      {volumeBaseUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Mix ratio</dt>
                    <dd className="font-semibold text-slate-900">
                      {displayedResult.mixLabel}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Cement</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.cementBags, 2)} bags
                      <span className="ml-1 text-xs font-normal text-slate-500">
                        ({formatNumber(displayedResult.cementWeight, 0)}{" "}
                        {weightUnit})
                      </span>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Sand</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.sandVolume, 3)}{" "}
                      {volumeBaseUnit}
                      <span className="ml-1 text-xs font-normal text-slate-500">
                        ({formatNumber(displayedResult.sandWeight, 0)}{" "}
                        {weightUnit})
                      </span>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Aggregate</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.aggregateVolume, 3)}{" "}
                      {volumeBaseUnit}
                      <span className="ml-1 text-xs font-normal text-slate-500">
                        ({formatNumber(displayedResult.aggregateWeight, 0)}{" "}
                        {weightUnit})
                      </span>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Water (w/c = 0.5)</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.waterVolume, 1)} {waterUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Formwork area</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.formworkArea, 1)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Lifts needed</dt>
                    <dd className="font-semibold text-slate-900">
                      {displayedResult.lifts} lift
                      {displayedResult.lifts === 1 ? "" : "s"}
                      <span className="ml-1 text-xs font-normal text-slate-500">
                        (max {formatNumber(displayedResult.liftHeight)}{" "}
                        {isImperial ? "ft" : "m"} each)
                      </span>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">Total material weight</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.totalWeight, 0)} {weightUnit}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Visual */}
              {visual}

              {/* Steps */}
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

              {/* Disclaimer */}
              <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
                Estimate only. Assumes normal‑weight concrete (≈ 4,050 lb/yd³
                or 2,400 kg/m³), dry‑volume factor 1.54, w/c ratio 0.5. Truck
                capacity shown as 8 yd³ (6.12 m³) — confirm with your supplier.
                Formwork area assumes flat, regular wall faces. Lifts assume a
                max pour height of {formatNumber(displayedResult.liftHeight)}{" "}
                {isImperial ? "ft" : "m"}. Retaining walls and basement walls
                MUST be engineered — rebar, footing, thickness, waterproofing,
                and drainage are structural decisions, not covered here. Follow
                the engineer&apos;s specification for anything structural.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <ShieldCheck
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your wall concrete estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Pick a wall type (or Custom), enter the dimensions, then click
                Calculate Wall Concrete.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}