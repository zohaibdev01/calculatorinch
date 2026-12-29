// app/concrete/concrete-column-calculator/concrete-column-calculator-client.tsx
"use client";

import { useId, useMemo, useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Columns3,
  Copy,
  RefreshCw,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";
type ShapeKey = "square" | "rect" | "circle";

type Props = {
  initialShape: string;
  initialSide: string;
  initialA: string;
  initialB: string;
  initialDia: string;
  initialHeight: string;
  initialCount: string;
  initialMix: string;
  initialWaste: string;
  initialUnit: string;
  initialReadyMixCost?: string;
  initialBagCost?: string;
};

type Result = {
  crossArea: number; // ft² or m²
  perimeter: number; // ft or m
  shapeLabel: string;
  volumePerColumn: number; // ft³ or m³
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
  costPerColumnReadyMix: number;
  costPerColumnBagged: number;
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
  formworkArea: number; // ft² or m²
  lifts: number;
  liftHeight: number;
  rebarMainBars: number;
  rebarMainSize: string;
  rebarTieSize: string;
  rebarTieSpacing: string;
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

type ColumnPreset = {
  label: string;
  shape: ShapeKey;
  side?: { imperial: number; metric: number };
  a?: { imperial: number; metric: number };
  b?: { imperial: number; metric: number };
  diameter?: { imperial: number; metric: number };
  height: { imperial: number; metric: number };
  mix: MixKey;
  hint: string;
};

const COLUMN_TYPES: Record<string, ColumnPreset> = {
  post: {
    label: "Post / mailbox",
    shape: "square",
    side: { imperial: 6, metric: 15 },
    height: { imperial: 6, metric: 1.8 },
    mix: "1:2:3",
    hint: "Small pier",
  },
  pier: {
    label: "Deck pier",
    shape: "square",
    side: { imperial: 12, metric: 30 },
    height: { imperial: 8, metric: 2.4 },
    mix: "1:2:3",
    hint: "Foundation pier",
  },
  structural: {
    label: "Structural column",
    shape: "square",
    side: { imperial: 10, metric: 25 },
    height: { imperial: 10, metric: 3 },
    mix: "1:1.5:3",
    hint: "Load-bearing",
  },
  large: {
    label: "Large column",
    shape: "square",
    side: { imperial: 16, metric: 40 },
    height: { imperial: 12, metric: 3.6 },
    mix: "1:1.5:3",
    hint: "Heavy structural",
  },
  round_decorative: {
    label: "Round decorative",
    shape: "circle",
    diameter: { imperial: 12, metric: 30 },
    height: { imperial: 8, metric: 2.4 },
    mix: "1:2:3",
    hint: "Porch / Sonotube",
  },
  round_structural: {
    label: "Round structural",
    shape: "circle",
    diameter: { imperial: 18, metric: 45 },
    height: { imperial: 10, metric: 3 },
    mix: "1:1.5:3",
    hint: "Load-bearing round",
  },
  rect_column: {
    label: "Rectangular",
    shape: "rect",
    a: { imperial: 12, metric: 30 },
    b: { imperial: 16, metric: 40 },
    height: { imperial: 10, metric: 3 },
    mix: "1:1.5:3",
    hint: "Larger columns",
  },
  custom: {
    label: "Custom",
    shape: "square",
    side: { imperial: 0, metric: 0 },
    height: { imperial: 0, metric: 0 },
    mix: "1:2:3",
    hint: "Your own values",
  },
};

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
const MAX_COUNT = 100;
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

function parseCount(value: string, fallback = 1): number | null {
  if (!value.trim()) return fallback;
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= MAX_COUNT ? n : null;
}

function parseWaste(value: string): number | null {
  if (!value.trim()) return 0;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 && n <= 100 ? n : null;
}

function isMixKey(value: string): value is MixKey {
  return Object.prototype.hasOwnProperty.call(MIX_RATIOS, value);
}

function isShapeKey(value: string): value is ShapeKey {
  return value === "square" || value === "rect" || value === "circle";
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

function formatPresetSubtitle(preset: ColumnPreset, unit: UnitSystem): string {
  const crossUnit = unit === "imperial" ? "in" : "cm";
  const heightUnit = unit === "imperial" ? "ft" : "m";
  const h = preset.height[unit];

  if (preset.shape === "square" && preset.side) {
    return `${preset.side[unit]} ${crossUnit} sq × ${h} ${heightUnit}`;
  }
  if (preset.shape === "rect" && preset.a && preset.b) {
    return `${preset.a[unit]}×${preset.b[unit]} ${crossUnit} × ${h} ${heightUnit}`;
  }
  if (preset.shape === "circle" && preset.diameter) {
    return `Ø ${preset.diameter[unit]} ${crossUnit} × ${h} ${heightUnit}`;
  }
  return preset.hint;
}

function getRebarGuidance(
  maxDim: number,
  isImperial: boolean,
): { mainBars: number; mainSize: string; tieSize: string; tieSpacing: string } {
  if (isImperial) {
    if (maxDim <= 8)
      return { mainBars: 4, mainSize: "#4", tieSize: "#3", tieSpacing: '12" o.c.' };
    if (maxDim <= 12)
      return { mainBars: 4, mainSize: "#5", tieSize: "#3", tieSpacing: '12" o.c.' };
    if (maxDim <= 18)
      return { mainBars: 6, mainSize: "#5", tieSize: "#4", tieSpacing: '12" o.c.' };
    return { mainBars: 8, mainSize: "#6", tieSize: "#4", tieSpacing: '12" o.c.' };
  } else {
    if (maxDim <= 20)
      return { mainBars: 4, mainSize: "#4 (12 mm)", tieSize: "#3 (10 mm)", tieSpacing: "300 mm o.c." };
    if (maxDim <= 30)
      return { mainBars: 4, mainSize: "#5 (16 mm)", tieSize: "#3 (10 mm)", tieSpacing: "300 mm o.c." };
    if (maxDim <= 45)
      return { mainBars: 6, mainSize: "#5 (16 mm)", tieSize: "#4 (12 mm)", tieSpacing: "300 mm o.c." };
    return { mainBars: 8, mainSize: "#6 (20 mm)", tieSize: "#4 (12 mm)", tieSpacing: "300 mm o.c." };
  }
}

function calculate(
  shape: ShapeKey,
  sideRaw: string,
  aRaw: string,
  bRaw: string,
  diaRaw: string,
  heightRaw: string,
  countRaw: string,
  mixRaw: string,
  wasteRaw: string,
  unit: UnitSystem,
  readyMixCostRaw: string,
  bagCostRaw: string,
): { result: Result } | { error: string } {
  const height = parsePositive(heightRaw);
  const count = parseCount(countRaw, 1);
  const waste = parseWaste(wasteRaw);

  if (height === null) {
    return {
      error: `Enter a column height greater than zero and no greater than ${MAX_DIMENSION}.`,
    };
  }
  if (count === null) {
    return { error: "Number of identical columns must be between 1 and 100." };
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
  const crossDimUnit = isImperial ? "in" : "cm";
  const dimUnit = isImperial ? "ft" : "m";
  const baseUnit = isImperial ? "ft³" : "m³";
  const areaUnit = isImperial ? "ft²" : "m²";

  let crossArea: number;
  let perimeter: number;
  let maxDimForRebar: number;
  let shapeLabel: string;
  const steps: string[] = [];

  if (shape === "square") {
    const s = parsePositive(sideRaw);
    if (s === null) {
      return {
        error: `Enter a square side greater than zero (in ${crossDimUnit}).`,
      };
    }
    const sDim = isImperial ? s / 12 : s / 100;
    crossArea = sDim * sDim;
    perimeter = 4 * sDim;
    maxDimForRebar = s;
    shapeLabel = `${formatNumber(s)} ${crossDimUnit} square`;
    steps.push(
      `Square side: ${formatNumber(s)} ${crossDimUnit} = ${formatNumber(sDim, 4)} ${dimUnit}.`,
    );
    steps.push(
      `Cross-section area: ${formatNumber(sDim, 4)} × ${formatNumber(sDim, 4)} = ${formatNumber(crossArea, 4)} ${areaUnit}.`,
    );
    steps.push(
      `Formwork perimeter: 4 × ${formatNumber(sDim, 4)} = ${formatNumber(perimeter, 3)} ${dimUnit}.`,
    );
  } else if (shape === "rect") {
    const a = parsePositive(aRaw);
    const b = parsePositive(bRaw);
    if (a === null || b === null) {
      return {
        error: `Enter side A and side B greater than zero (in ${crossDimUnit}).`,
      };
    }
    const aDim = isImperial ? a / 12 : a / 100;
    const bDim = isImperial ? b / 12 : b / 100;
    crossArea = aDim * bDim;
    perimeter = 2 * (aDim + bDim);
    maxDimForRebar = Math.max(a, b);
    shapeLabel = `${formatNumber(a)} × ${formatNumber(b)} ${crossDimUnit}`;
    steps.push(
      `Rectangular sides: ${formatNumber(a)} × ${formatNumber(b)} ${crossDimUnit} = ${formatNumber(aDim, 4)} × ${formatNumber(bDim, 4)} ${dimUnit}.`,
    );
    steps.push(
      `Cross-section area: ${formatNumber(aDim, 4)} × ${formatNumber(bDim, 4)} = ${formatNumber(crossArea, 4)} ${areaUnit}.`,
    );
    steps.push(
      `Formwork perimeter: 2 × (${formatNumber(aDim, 4)} + ${formatNumber(bDim, 4)}) = ${formatNumber(perimeter, 3)} ${dimUnit}.`,
    );
  } else {
    const d = parsePositive(diaRaw);
    if (d === null) {
      return {
        error: `Enter a diameter greater than zero (in ${crossDimUnit}).`,
      };
    }
    const dDim = isImperial ? d / 12 : d / 100;
    const rDim = dDim / 2;
    crossArea = Math.PI * rDim * rDim;
    perimeter = Math.PI * dDim;
    maxDimForRebar = d;
    shapeLabel = `${formatNumber(d)} ${crossDimUnit} diameter`;
    steps.push(
      `Diameter: ${formatNumber(d)} ${crossDimUnit} = ${formatNumber(dDim, 4)} ${dimUnit} (radius ${formatNumber(rDim, 4)} ${dimUnit}).`,
    );
    steps.push(
      `Cross-section area: π × ${formatNumber(rDim, 4)}² = ${formatNumber(crossArea, 4)} ${areaUnit}.`,
    );
    steps.push(
      `Formwork perimeter: π × ${formatNumber(dDim, 4)} = ${formatNumber(perimeter, 3)} ${dimUnit}.`,
    );
  }

  if (!Number.isFinite(crossArea) || crossArea <= 0) {
    return {
      error: "These cross-section dimensions are invalid. Check your measurements.",
    };
  }

  const volumePerColumn = crossArea * height;
  const totalVolume = volumePerColumn * count;

  if (!Number.isFinite(totalVolume) || totalVolume <= 0) {
    return {
      error: "These dimensions are too large to calculate. Check your measurements.",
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
  const costPerColumnReadyMix = readyMixCost / count;
  const costPerColumnBagged = baggedCost / count;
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

  const formworkArea = perimeter * height * count;

  const maxLift = isImperial ? MAX_LIFT_FT : MAX_LIFT_M;
  const lifts = Math.max(1, Math.ceil(height / maxLift));

  const rebar = getRebarGuidance(maxDimForRebar, isImperial);

  const weightUnit = isImperial ? "lb" : "kg";
  const waterUnit = isImperial ? "gal" : "L";
  const bagWeight = isImperial ? `${CEMENT_BAG_LB} lb` : `${CEMENT_BAG_KG} kg`;

  steps.push(
    `Volume per column: ${formatNumber(crossArea, 4)} × ${formatNumber(height)} = ${formatNumber(volumePerColumn, 3)} ${baseUnit}.`,
  );
  steps.push(
    count > 1
      ? `Total volume for ${count} columns: ${formatNumber(volumePerColumn, 3)} × ${count} = ${formatNumber(totalVolume, 3)} ${baseUnit}.`
      : `Total volume: ${formatNumber(totalVolume, 3)} ${baseUnit}.`,
  );
  steps.push(
    `With ${waste}% waste: ${formatNumber(totalVolume, 3)} × ${formatNumber(1 + waste / 100, 3)} = ${formatNumber(volumeWithWaste, 3)} ${baseUnit}.`,
  );
  steps.push(
    isImperial
      ? `Cubic yards: ${formatNumber(volumeWithWaste, 3)} ÷ 27 = ${formatNumber(cubicYards, 3)} yd³ (≈ ${formatNumber(cubicMeters, 3)} m³).`
      : `Cubic meters: ${formatNumber(volumeWithWaste, 3)} m³ (≈ ${formatNumber(cubicYards, 3)} yd³).`,
  );
  steps.push(
    isImperial
      ? `Premixed concrete bags (80 lb): ${formatNumber(volumeWithWaste, 3)} ÷ ${BAG_80LB_FT3} = ${formatNumber(volumeWithWaste / BAG_80LB_FT3, 1)} → ${bags80lb} bags.`
      : `Premixed concrete bags (25 kg): ${formatNumber(volumeWithWaste, 3)} ÷ ${BAG_25KG_M3} = ${formatNumber(volumeWithWaste / BAG_25KG_M3, 1)} → ${bags25kg} bags.`,
  );
  if (hasCostEstimate) {
    const rmUnitLabel = isImperial ? "yd³" : "m³";
    const bagUnitLabel = isImperial ? "80 lb bag" : "25 kg bag";
    steps.push(
      `Estimated material cost: Ready-mix ${formatNumber(readyMixOrderVolume, 3)} ${rmUnitLabel} × $${formatMoney(readyMixUnitPrice)} = $${formatMoney(readyMixCost)} · Bagged ${primaryBagCount} × $${formatMoney(bagUnitPrice)} (${bagUnitLabel}) = $${formatMoney(baggedCost)}.`,
    );
  }
  steps.push(
    `Ready-mix trucks (${formatNumber(isImperial ? TRUCK_CAPACITY_YD3 : TRUCK_CAPACITY_M3, 2)} ${isImperial ? "yd³" : "m³"} each): ${formatNumber(volumeLarge, 3)} ÷ ${formatNumber(isImperial ? TRUCK_CAPACITY_YD3 : TRUCK_CAPACITY_M3, 2)} = ${formatNumber(volumeLarge / (isImperial ? TRUCK_CAPACITY_YD3 : TRUCK_CAPACITY_M3), 2)} → ${truckLoads} truck${truckLoads === 1 ? "" : "s"} after rounding up.`,
  );
  steps.push(
    `Dry volume (×${DRY_VOLUME_FACTOR}): ${formatNumber(volumeWithWaste, 3)} × ${DRY_VOLUME_FACTOR} = ${formatNumber(dryVolume, 3)} ${baseUnit}.`,
  );
  steps.push(`Mix ${mix.label} — total parts = ${totalParts}.`);
  steps.push(
    `Cement volume: ${formatNumber(dryVolume, 3)} × ${mix.cement}/${totalParts} = ${formatNumber(cementVolume, 3)} ${baseUnit} → ${formatNumber(cementBags, 2)} bags of ${bagWeight} (${formatNumber(cementWeight, 0)} ${weightUnit}).`,
  );
  steps.push(
    `Sand volume: ${formatNumber(dryVolume, 3)} × ${mix.sand}/${totalParts} = ${formatNumber(sandVolume, 3)} ${baseUnit} (${formatNumber(sandWeight, 0)} ${weightUnit}).`,
  );
  steps.push(
    `Aggregate volume: ${formatNumber(dryVolume, 3)} × ${mix.aggregate}/${totalParts} = ${formatNumber(aggregateVolume, 3)} ${baseUnit} (${formatNumber(aggregateWeight, 0)} ${weightUnit}).`,
  );
  steps.push(
    `Water (w/c = ${WATER_PER_CEMENT}): ${formatNumber(waterVolume, 1)} ${waterUnit}.`,
  );
  steps.push(
    `Formwork area: ${formatNumber(perimeter, 3)} × ${formatNumber(height)} × ${count} = ${formatNumber(formworkArea, 1)} ${areaUnit}.`,
  );
  steps.push(
    `Lifts needed (max ${formatNumber(maxLift)} ${dimUnit} per lift): ${formatNumber(height)} ÷ ${formatNumber(maxLift)} = ${formatNumber(height / maxLift, 2)} → ${lifts} lift${lifts === 1 ? "" : "s"}.`,
  );
  steps.push(
    `Rebar guidance: ${rebar.mainBars} × ${rebar.mainSize} main bars, ${rebar.tieSize} ties @ ${rebar.tieSpacing}. Confirm with structural engineer for anything load‑bearing.`,
  );
  steps.push(
    `Total material weight: ${formatNumber(totalWeight, 0)} ${weightUnit}.`,
  );

  return {
    result: {
      crossArea,
      perimeter,
      shapeLabel,
      volumePerColumn,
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
      costPerColumnReadyMix,
      costPerColumnBagged,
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
      lifts,
      liftHeight: maxLift,
      rebarMainBars: rebar.mainBars,
      rebarMainSize: rebar.mainSize,
      rebarTieSize: rebar.tieSize,
      rebarTieSpacing: rebar.tieSpacing,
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

export default function ConcreteColumnCalculatorClient({
  initialShape,
  initialSide,
  initialA,
  initialB,
  initialDia,
  initialHeight,
  initialCount,
  initialMix,
  initialWaste,
  initialUnit,
  initialReadyMixCost = "",
  initialBagCost = "",
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const initialUnitTyped: UnitSystem =
    initialUnit === "metric" ? "metric" : "imperial";
  const initialShapeTyped: ShapeKey = isShapeKey(initialShape)
    ? initialShape
    : "square";

  const defaultRmCost =
    initialUnitTyped === "imperial"
      ? DEFAULT_READY_MIX_COST_IMP
      : DEFAULT_READY_MIX_COST_MET;
  const defaultBagCost =
    initialUnitTyped === "imperial"
      ? DEFAULT_BAG_COST_IMP
      : DEFAULT_BAG_COST_MET;

  const [shape, setShape] = useState<ShapeKey>(initialShapeTyped);
  const [side, setSide] = useState(initialSide);
  const [a, setA] = useState(initialA);
  const [b, setB] = useState(initialB);
  const [dia, setDia] = useState(initialDia);
  const [height, setHeight] = useState(initialHeight);
  const [count, setCount] = useState(initialCount || "1");
  const [mixRatio, setMixRatio] = useState<MixKey>(
    isMixKey(initialMix) ? initialMix : DEFAULT_MIX,
  );
  const [waste, setWaste] = useState(initialWaste || "10");
  const [unit, setUnit] = useState<UnitSystem>(initialUnitTyped);
  const [readyMixCost, setReadyMixCost] = useState(
    initialReadyMixCost || defaultRmCost,
  );
  const [bagCost, setBagCost] = useState(initialBagCost || defaultBagCost);
  const [activePreset, setActivePreset] = useState<string>("custom");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100";

  const isImperial = unit === "imperial";
  const dimUnit = isImperial ? "ft" : "m";
  const crossDimUnit = isImperial ? "in" : "cm";
  const volumeLargeUnit = isImperial ? "yd³" : "m³";
  const volumeBaseUnit = isImperial ? "ft³" : "m³";
  const areaUnit = isImperial ? "ft²" : "m²";
  const weightUnit = isImperial ? "lb" : "kg";
  const waterUnit = isImperial ? "gal" : "L";
  const bagSizeLabel = isImperial ? "80 lb bag" : "25 kg bag";

  const initialCalculation = useMemo(() => {
    const attempt = calculate(
      initialShapeTyped,
      initialSide,
      initialA,
      initialB,
      initialDia,
      initialHeight,
      initialCount || "1",
      isMixKey(initialMix) ? initialMix : DEFAULT_MIX,
      initialWaste || "10",
      initialUnitTyped,
      initialReadyMixCost || defaultRmCost,
      initialBagCost || defaultBagCost,
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialShapeTyped,
    initialSide,
    initialA,
    initialB,
    initialDia,
    initialHeight,
    initialCount,
    initialMix,
    initialWaste,
    initialUnitTyped,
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
    url.searchParams.set("sh", shape);
    if (shape === "square" && side.trim()) url.searchParams.set("s", side.trim());
    if (shape === "rect") {
      if (a.trim()) url.searchParams.set("a", a.trim());
      if (b.trim()) url.searchParams.set("b", b.trim());
    }
    if (shape === "circle" && dia.trim()) url.searchParams.set("dia", dia.trim());
    if (height.trim()) url.searchParams.set("h", height.trim());
    url.searchParams.set("n", count.trim() || "1");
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
      shape,
      side,
      a,
      b,
      dia,
      height,
      count,
      mixRatio,
      waste,
      unit,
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

  function handlePresetClick(key: string) {
    const preset = COLUMN_TYPES[key];
    if (!preset) return;
    setActivePreset(key);
    setShape(preset.shape);
    if (preset.side) setSide(String(preset.side[unit]));
    if (preset.a) setA(String(preset.a[unit]));
    if (preset.b) setB(String(preset.b[unit]));
    if (preset.diameter) setDia(String(preset.diameter[unit]));
    if (preset.height[unit] > 0) setHeight(String(preset.height[unit]));
    setMixRatio(preset.mix);
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
  }

  function handleShapeChange(nextShape: ShapeKey) {
    setShape(nextShape);
    setActivePreset("custom");
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
  }

  function handleReset() {
    setShape("square");
    setSide("");
    setA("");
    setB("");
    setDia("");
    setHeight("");
    setCount("1");
    setMixRatio(DEFAULT_MIX);
    setWaste("10");
    setReadyMixCost(
      isImperial ? DEFAULT_READY_MIX_COST_IMP : DEFAULT_READY_MIX_COST_MET,
    );
    setBagCost(isImperial ? DEFAULT_BAG_COST_IMP : DEFAULT_BAG_COST_MET);
    setActivePreset("custom");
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
    const crossFactor = unit === "imperial" ? 2.54 : 1 / 2.54;

    if (activePreset !== "custom" && COLUMN_TYPES[activePreset]) {
      const preset = COLUMN_TYPES[activePreset];
      if (preset.side) setSide(String(preset.side[nextUnit]));
      if (preset.a) setA(String(preset.a[nextUnit]));
      if (preset.b) setB(String(preset.b[nextUnit]));
      if (preset.diameter) setDia(String(preset.diameter[nextUnit]));
      if (preset.height[nextUnit] > 0) setHeight(String(preset.height[nextUnit]));
    } else {
      setSide((c) => convertValue(c, crossFactor));
      setA((c) => convertValue(c, crossFactor));
      setB((c) => convertValue(c, crossFactor));
      setDia((c) => convertValue(c, crossFactor));
      setHeight((c) => convertValue(c, lengthFactor));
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
    <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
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
            <Columns3 aria-hidden="true" className="h-5 w-5 text-red-700" />
            Column Calculator Inputs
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
                  {option === "imperial"
                    ? "Imperial (ft/in)"
                    : "Metric (m/cm)"}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Column type presets */}
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-slate-800">
              Column type (quick fill)
            </legend>
            <div className="grid grid-cols-2 gap-1.5">
              {Object.entries(COLUMN_TYPES).map(([key, preset]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={activePreset === key}
                  onClick={() => handlePresetClick(key)}
                  className={`rounded-lg border px-2 py-2 text-left transition ${
                    activePreset === key
                      ? "border-red-500 bg-red-50 text-red-800"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }`}
                >
                  <div className="text-xs font-bold">{preset.label}</div>
                  <div className="mt-0.5 text-[10px] text-slate-500">
                    {formatPresetSubtitle(preset, unit)}
                  </div>
                </button>
              ))}
            </div>
          </fieldset>

          {/* Shape */}
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-slate-800">
              Cross-section shape
            </legend>
            <div className="grid grid-cols-3 gap-1.5">
              {(["square", "rect", "circle"] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  aria-pressed={shape === opt}
                  onClick={() => handleShapeChange(opt)}
                  className={`rounded-lg border px-2 py-2 text-xs font-bold transition ${
                    shape === opt
                      ? "border-red-500 bg-red-50 text-red-800"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }`}
                >
                  {opt === "square"
                    ? "Square"
                    : opt === "rect"
                      ? "Rectangular"
                      : "Round"}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Shape-specific dimensions */}
          {shape === "square" && (
            <div>
              <label
                htmlFor={`${id}-side`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Side length ({crossDimUnit})
              </label>
              <input
                id={`${id}-side`}
                type="number"
                min="0"
                max={MAX_DIMENSION}
                step="any"
                inputMode="decimal"
                required
                value={side}
                onChange={(e) => {
                  setSide(e.target.value);
                  setActivePreset("custom");
                  setResult(null);
                  setHasCalculated(false);
                  setCopied(false);
                }}
                placeholder={isImperial ? "e.g. 12" : "e.g. 30"}
                className={inputClass}
              />
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Square cross-section — e.g. 12 in (30 cm) square.
              </p>
            </div>
          )}

          {shape === "rect" && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor={`${id}-a`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Side A ({crossDimUnit})
                </label>
                <input
                  id={`${id}-a`}
                  type="number"
                  min="0"
                  max={MAX_DIMENSION}
                  step="any"
                  inputMode="decimal"
                  required
                  value={a}
                  onChange={(e) => {
                    setA(e.target.value);
                    setActivePreset("custom");
                    setResult(null);
                    setHasCalculated(false);
                    setCopied(false);
                  }}
                  placeholder={isImperial ? "e.g. 12" : "e.g. 30"}
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor={`${id}-b`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Side B ({crossDimUnit})
                </label>
                <input
                  id={`${id}-b`}
                  type="number"
                  min="0"
                  max={MAX_DIMENSION}
                  step="any"
                  inputMode="decimal"
                  required
                  value={b}
                  onChange={(e) => {
                    setB(e.target.value);
                    setActivePreset("custom");
                    setResult(null);
                    setHasCalculated(false);
                    setCopied(false);
                  }}
                  placeholder={isImperial ? "e.g. 16" : "e.g. 40"}
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {shape === "circle" && (
            <div>
              <label
                htmlFor={`${id}-dia`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Diameter ({crossDimUnit})
              </label>
              <input
                id={`${id}-dia`}
                type="number"
                min="0"
                max={MAX_DIMENSION}
                step="any"
                inputMode="decimal"
                required
                value={dia}
                onChange={(e) => {
                  setDia(e.target.value);
                  setActivePreset("custom");
                  setResult(null);
                  setHasCalculated(false);
                  setCopied(false);
                }}
                placeholder={isImperial ? "e.g. 12" : "e.g. 30"}
                className={inputClass}
              />
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Round cross-section — diameter of the column or Sonotube form.
              </p>
            </div>
          )}

          {/* Height */}
          <div>
            <label
              htmlFor={`${id}-height`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Column height ({dimUnit})
            </label>
            <input
              id={`${id}-height`}
              type="number"
              min="0"
              max={MAX_DIMENSION}
              step="any"
              inputMode="decimal"
              required
              value={height}
              onChange={(e) => {
                setHeight(e.target.value);
                setActivePreset("custom");
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder={isImperial ? "e.g. 8" : "e.g. 2.4"}
              className={inputClass}
            />
          </div>

          {/* Number of columns */}
          <div>
            <label
              htmlFor={`${id}-count`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Number of identical columns
            </label>
            <input
              id={`${id}-count`}
              type="number"
              min="1"
              max={MAX_COUNT}
              step="1"
              inputMode="numeric"
              value={count}
              onChange={(e) => {
                setCount(e.target.value);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder="e.g. 1"
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Use 1 for a single column, or increase for a porch, deck, or
              support frame with identical columns.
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
              1:2:3 for decorative columns · 1:1.5:3 for structural columns ·
              1:1:2 for high‑load.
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
              10% for formed columns · 15% when using a concrete pump.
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
              material only (excludes formwork tubes/lumber, rebar, delivery,
              and labor).
            </p>
          </div>

            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <Columns3 aria-hidden="true" className="h-5 w-5" />
            Calculate Column Concrete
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
            Column Concrete Results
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
                    {formatNumber(displayedResult.volumeLarge, 3)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {volumeLargeUnit} — includes {waste}% waste
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    {isImperial ? "80 lb concrete bags" : "25 kg concrete bags"}
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {isImperial
                      ? displayedResult.bags80lb
                      : displayedResult.bags25kg}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Premixed concrete (or{" "}
                    {formatNumber(Math.ceil(displayedResult.cementBags), 0)}{" "}
                    cement bags)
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
                      ${formatMoney(displayedResult.costPerColumnReadyMix)} per
                      column · @ $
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
                      ${formatMoney(displayedResult.costPerColumnBagged)} per
                      column · {displayedResult.primaryBagCount}{" "}
                      {bagSizeLabel}s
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
                    P × H × count (all sides wrapped)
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
                    Max {formatNumber(displayedResult.liftHeight)} {dimUnit} per
                    lift
                  </p>
                </div>
              </div>

              {/* Rebar guidance */}
              <div className="rounded-xl border border-violet-200 bg-violet-50 p-4">
                <p className="text-xs font-bold uppercase text-slate-600">
                  Rebar guidance (typical — engineer required for structural)
                </p>
                <p className="mt-1 text-lg font-extrabold text-violet-950">
                  {displayedResult.rebarMainBars} ×{" "}
                  {displayedResult.rebarMainSize} main bars ·{" "}
                  {displayedResult.rebarTieSize} ties @{" "}
                  {displayedResult.rebarTieSpacing}
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Confirm with the structural engineer — this is nominal
                  guidance based on column size, not a design.
                </p>
              </div>

              {/* Detail table */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-900">
                  Cross-section, volume, cost, materials, and formwork
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Column shape</dt>
                    <dd className="font-semibold text-slate-900">
                      {displayedResult.shapeLabel}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Cross-section area</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.crossArea, 4)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Formwork perimeter</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.perimeter, 3)} {dimUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Volume per column</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.volumePerColumn, 3)}{" "}
                      {volumeBaseUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Total wet volume ({count} column
                      {count === "1" ? "" : "s"})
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
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">Total material weight</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.totalWeight, 0)} {weightUnit}
                    </dd>
                  </div>
                </dl>

                {isImperial && (
                  <div className="mt-3 rounded-lg bg-slate-50 p-3 text-xs text-slate-700">
                    <p className="font-bold text-slate-800">
                      Premixed concrete bag sizes:
                    </p>
                    <p className="mt-1">
                      80 lb bags: <strong>{displayedResult.bags80lb}</strong> ·
                      60 lb bags: <strong>{displayedResult.bags60lb}</strong> ·
                      40 lb bags: <strong>{displayedResult.bags40lb}</strong>
                    </p>
                  </div>
                )}
              </div>

              {/* Visual */}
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
                Formwork area assumes regular column sides. Lifts assume a max
                pour height of {formatNumber(displayedResult.liftHeight)}{" "}
                {dimUnit}. Rebar guidance is based on nominal sizes only —
                structural columns must be designed by a licensed engineer with
                proper rebar sizing, cover, ties, and connections. Follow the
                engineer&apos;s specification for all load‑bearing columns.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Columns3
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your column concrete estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Pick a column type or shape, enter the dimensions, and click
                Calculate Column Concrete.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}