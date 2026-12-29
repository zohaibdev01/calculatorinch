// app/brick-block/mortar-mix-calculator/mortar-mix-calculator-client.tsx
"use client";

import { useId, useMemo, useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  LayoutGrid,
  RefreshCw,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";

type WallType =
  | "brick-single"
  | "brick-double"
  | "block-4"
  | "block-6"
  | "block-8"
  | "block-10"
  | "block-12";

type JointKey = "0.125" | "0.25" | "0.375" | "0.5";
type MixKey = "m" | "s" | "n" | "o" | "k" | "cs41";

type Props = {
  initialLength: string;
  initialHeight: string;
  initialOpeningArea: string;
  initialWallType: string;
  initialJoint: string;
  initialMix: string;
  initialWaste: string;
  initialUnit: string;
};

type Result = {
  wallArea: number;
  grossWallArea: number;
  openingArea: number;
  mortarVolumeCuFt: number; // wet volume in wall joints
  dryVolumeCuFt: number; // dry ingredients (× 1.33)
  cementVolumeCuFt: number;
  limeVolumeCuFt: number;
  sandVolumeCuFt: number;
  waterGallons: number;
  mixLabel: string;
  mixRatioLabel: string;
  steps: string[];
};

/**
 * Common site-mix mortar ratios (by volume, cement : lime : sand), based on
 * ASTM C270 working proportions plus a 1:4 cement-sand mix.
 */
const MORTAR_MIXES: Record<
  MixKey,
  {
    label: string;
    cement: number;
    lime: number;
    sand: number;
    strength: string;
    use: string;
  }
> = {
  m: {
    label: "Type M",
    cement: 1,
    lime: 0.25,
    sand: 3.5,
    strength: "~2500 psi",
    use: "Highest strength — foundations, retaining walls, heavy loads",
  },
  s: {
    label: "Type S",
    cement: 1,
    lime: 0.5,
    sand: 4.5,
    strength: "~1800 psi",
    use: "High strength — masonry below grade, structural walls",
  },
  n: {
    label: "Type N",
    cement: 1,
    lime: 1,
    sand: 6,
    strength: "~750 psi",
    use: "General purpose — above-grade exterior and interior walls",
  },
  o: {
    label: "Type O",
    cement: 1,
    lime: 2,
    sand: 9,
    strength: "~350 psi",
    use: "Low strength — non-load-bearing interior walls",
  },
  k: {
    label: "Type K",
    cement: 1,
    lime: 3,
    sand: 12,
    strength: "~75 psi",
    use: "Very low strength — non-structural, restoration work",
  },
  cs41: {
    label: "4:1 Cement–Sand",
    cement: 1,
    lime: 0,
    sand: 4,
    strength: "Varies",
    use: "No lime — 1 part cement to 4 parts sand by volume",
  },
};

const WALL_TYPES: Record<
  WallType,
  {
    label: string;
    masonry: "brick" | "block";
    thicknessIn: number;
    mortarRateCuFtPerSqFt: number;
  }
> = {
  "brick-single": {
    label: "Brick — single wythe (3-5/8 in)",
    masonry: "brick",
    thicknessIn: 3.625,
    mortarRateCuFtPerSqFt: 0.0204,
  },
  "brick-double": {
    label: "Brick — double wythe (8 in)",
    masonry: "brick",
    thicknessIn: 8,
    mortarRateCuFtPerSqFt: 0.041,
  },
  "block-4": {
    label: 'Concrete block — 4" CMU',
    masonry: "block",
    thicknessIn: 4,
    mortarRateCuFtPerSqFt: 0.015,
  },
  "block-6": {
    label: 'Concrete block — 6" CMU',
    masonry: "block",
    thicknessIn: 6,
    mortarRateCuFtPerSqFt: 0.02,
  },
  "block-8": {
    label: 'Concrete block — 8" CMU (standard)',
    masonry: "block",
    thicknessIn: 8,
    mortarRateCuFtPerSqFt: 0.024,
  },
  "block-10": {
    label: 'Concrete block — 10" CMU',
    masonry: "block",
    thicknessIn: 10,
    mortarRateCuFtPerSqFt: 0.028,
  },
  "block-12": {
    label: 'Concrete block — 12" CMU',
    masonry: "block",
    thicknessIn: 12,
    mortarRateCuFtPerSqFt: 0.032,
  },
};

const JOINT_OPTIONS: Record<JointKey, { label: string; valueIn: number }> = {
  "0.125": { label: '1/8" joint', valueIn: 0.125 },
  "0.25": { label: '1/4" joint', valueIn: 0.25 },
  "0.375": { label: '3/8" joint (standard)', valueIn: 0.375 },
  "0.5": { label: '1/2" joint', valueIn: 0.5 },
};

const STANDARD_JOINT_IN = 0.375;
const DRY_VOLUME_FACTOR = 1.33;
const CU_FT_PER_CU_M = 35.3147;
const MAX_DIMENSION = 100000;

function isWallType(value: string): value is WallType {
  return Object.prototype.hasOwnProperty.call(WALL_TYPES, value);
}
function isJointKey(value: string): value is JointKey {
  return Object.prototype.hasOwnProperty.call(JOINT_OPTIONS, value);
}
function isMixKey(value: string): value is MixKey {
  return Object.prototype.hasOwnProperty.call(MORTAR_MIXES, value);
}

function parsePositive(value: string): number | null {
  if (!value.trim()) return null;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 && n <= MAX_DIMENSION ? n : null;
}
function parseWaste(value: string): number | null {
  if (!value.trim()) return 0;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 && n <= 100 ? n : null;
}
function formatNumber(value: number, decimals = 2) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
  }).format(value);
}

function calculate(
  lengthRaw: string,
  heightRaw: string,
  openingAreaRaw: string,
  wallType: WallType,
  jointKey: JointKey,
  mixKey: MixKey,
  wasteRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const length = parsePositive(lengthRaw);
  const height = parsePositive(heightRaw);
  const openingAreaInput =
    openingAreaRaw.trim() === "" ? 0 : Number(openingAreaRaw);
  const waste = parseWaste(wasteRaw);

  if (length === null || height === null) {
    return {
      error: `Enter a length and height greater than zero and no greater than ${MAX_DIMENSION}.`,
    };
  }
  if (
    !Number.isFinite(openingAreaInput) ||
    openingAreaInput < 0 ||
    openingAreaInput > MAX_DIMENSION * MAX_DIMENSION
  ) {
    return { error: "Enter a valid opening area of zero or greater." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }

  const grossWallArea = length * height;
  if (!Number.isFinite(grossWallArea) || grossWallArea <= 0) {
    return {
      error:
        "These dimensions are too large to calculate. Check your measurements.",
    };
  }
  if (openingAreaInput >= grossWallArea) {
    return {
      error: "Total opening area must be smaller than the gross wall area.",
    };
  }
  const openingArea = openingAreaInput;
  const wallArea = grossWallArea - openingArea;

  const wall = WALL_TYPES[wallType];
  const joint = JOINT_OPTIONS[jointKey];
  const mix = MORTAR_MIXES[mixKey];

  const jointFactor = joint.valueIn / STANDARD_JOINT_IN;
  const rateCuFtPerSqFt = wall.mortarRateCuFtPerSqFt * jointFactor;

  // Wet mortar in the joints, with waste applied.
  const mortarVolumeCuFt = wallArea * rateCuFtPerSqFt * (1 + waste / 100);
  const dryVolumeCuFt = mortarVolumeCuFt * DRY_VOLUME_FACTOR;

  const totalParts = mix.cement + mix.lime + mix.sand;
  const cementVolumeCuFt = (dryVolumeCuFt * mix.cement) / totalParts;
  const limeVolumeCuFt = (dryVolumeCuFt * mix.lime) / totalParts;
  const sandVolumeCuFt = (dryVolumeCuFt * mix.sand) / totalParts;

  // Water: ~5.5 gallons per 94 lb bag of cement (w/c ≈ 0.5 by weight).
  const cementWeightLb = cementVolumeCuFt * 94;
  const waterGallons = (cementWeightLb * 0.5) / 8.34;

  // Imperial display
  const cementBagsImp = Math.ceil(cementVolumeCuFt / 1); // 94 lb bag = 1 cu ft
  const limeBagsImp = Math.ceil(limeVolumeCuFt / 1.25); // 50 lb bag = 1.25 cu ft
  const sandCuYdImp = sandVolumeCuFt / 27;
  const sandTonsImp = sandCuYdImp * 1.35;

  // Metric display
  const cementBagsMet = Math.ceil(cementVolumeCuFt / CU_FT_PER_CU_M / 0.0347);
  const limeBagsMet = Math.ceil(limeVolumeCuFt / CU_FT_PER_CU_M / 0.0354);
  const sandCuMMet = sandVolumeCuFt / CU_FT_PER_CU_M;
  const sandTonnesMet = sandCuMMet * 1.6;

  const steps =
    unit === "imperial"
      ? [
          `Gross wall area: ${formatNumber(length)} ft × ${formatNumber(height)} ft = ${formatNumber(grossWallArea)} sq ft.`,
          `Opening area deducted: ${formatNumber(openingArea)} sq ft → net wall area ${formatNumber(wallArea)} sq ft.`,
          `Mortar rate (${joint.label}, ${wall.masonry}): ${formatNumber(rateCuFtPerSqFt, 4)} cu ft/sq ft. Wet mortar volume: ${formatNumber(mortarVolumeCuFt, 3)} cu ft (includes ${waste}% waste).`,
          `Dry-ingredient volume (× 1.33 bulking factor): ${formatNumber(mortarVolumeCuFt, 3)} × 1.33 = ${formatNumber(dryVolumeCuFt, 3)} cu ft.`,
          `Mix ratio — ${mix.label} (cement : lime : sand = ${mix.cement} : ${mix.lime} : ${mix.sand}, ${totalParts} parts total).`,
          `Cement: ${formatNumber(cementVolumeCuFt, 3)} cu ft → ${cementBagsImp} × 94 lb bags.`,
          `Lime: ${formatNumber(limeVolumeCuFt, 3)} cu ft → ${limeBagsImp} × 50 lb bags.`,
          `Sand: ${formatNumber(sandVolumeCuFt, 3)} cu ft → ${formatNumber(sandCuYdImp, 3)} cu yd (≈ ${formatNumber(sandTonsImp, 2)} short tons).`,
          `Water (approx., w/c ≈ 0.5): ${formatNumber(waterGallons, 1)} gallons.`,
        ]
      : [
          `Gross wall area: ${formatNumber(length)} m × ${formatNumber(height)} m = ${formatNumber(grossWallArea)} sq m.`,
          `Opening area deducted: ${formatNumber(openingArea)} sq m → net wall area ${formatNumber(wallArea)} sq m.`,
          `Mortar rate (${joint.label}, ${wall.masonry}): ${formatNumber((rateCuFtPerSqFt / CU_FT_PER_CU_M) * 10.7639, 4)} cu m/sq m. Wet mortar volume: ${formatNumber(mortarVolumeCuFt / CU_FT_PER_CU_M, 3)} cu m (includes ${waste}% waste).`,
          `Dry-ingredient volume (× 1.33 bulking factor): ${formatNumber(dryVolumeCuFt / CU_FT_PER_CU_M, 3)} cu m.`,
          `Mix ratio — ${mix.label} (cement : lime : sand = ${mix.cement} : ${mix.lime} : ${mix.sand}, ${totalParts} parts total).`,
          `Cement: ${formatNumber(cementVolumeCuFt / CU_FT_PER_CU_M, 3)} cu m → ${cementBagsMet} × 50 kg bags.`,
          `Lime: ${formatNumber(limeVolumeCuFt / CU_FT_PER_CU_M, 3)} cu m → ${limeBagsMet} × 25 kg bags.`,
          `Sand: ${formatNumber(sandCuMMet, 3)} cu m → ≈ ${formatNumber(sandTonnesMet, 2)} tonnes.`,
          `Water (approx., w/c ≈ 0.5): ${formatNumber(waterGallons * 3.78541, 1)} litres.`,
        ];

  return {
    result: {
      wallArea,
      grossWallArea,
      openingArea,
      mortarVolumeCuFt,
      dryVolumeCuFt,
      cementVolumeCuFt,
      limeVolumeCuFt,
      sandVolumeCuFt,
      waterGallons,
      mixLabel: mix.label,
      mixRatioLabel: `${mix.cement} : ${mix.lime} : ${mix.sand}`,
      steps,
    },
  };
}

function convertValue(value: string, factor: number) {
  if (!value.trim()) return "";
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return "";
  return Number((parsed * factor).toFixed(4)).toString();
}

export default function MortarMixCalculatorClient({
  initialLength,
  initialHeight,
  initialOpeningArea,
  initialWallType,
  initialJoint,
  initialMix,
  initialWaste,
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [length, setLength] = useState(initialLength);
  const [height, setHeight] = useState(initialHeight);
  const [openingArea, setOpeningArea] = useState(initialOpeningArea);
  const [wallType, setWallType] = useState<WallType>(
    isWallType(initialWallType) ? initialWallType : "brick-single",
  );
  const [jointKey, setJointKey] = useState<JointKey>(
    isJointKey(initialJoint) ? initialJoint : "0.375",
  );
  const [mixKey, setMixKey] = useState<MixKey>(
    isMixKey(initialMix) ? initialMix : "n",
  );
  const [waste, setWaste] = useState(initialWaste || "10");
  const [unit, setUnit] = useState<UnitSystem>(
    initialUnit === "metric" ? "metric" : "imperial",
  );
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100";

  const isImperial = unit === "imperial";
  const areaUnit = isImperial ? "sq ft" : "sq m";
  const dimensionUnit = isImperial ? "feet" : "metres";
  const volUnit = isImperial ? "cu ft" : "cu m";
  const bulkSandUnit = isImperial ? "cu yd" : "cu m";
  const sandWeightUnit = isImperial ? "short tons" : "tonnes";
  const waterUnit = isImperial ? "gallons" : "litres";
  const cementBagSize = isImperial ? "94 lb" : "50 kg";
  const limeBagSize = isImperial ? "50 lb" : "25 kg";
  const waterFactor = isImperial ? 1 : 3.78541; // gallons → litres

  const initialCalculation = useMemo(() => {
    if (!initialLength || !initialHeight) return null;
    const attempt = calculate(
      initialLength,
      initialHeight,
      initialOpeningArea || "0",
      isWallType(initialWallType) ? initialWallType : "brick-single",
      isJointKey(initialJoint) ? initialJoint : "0.375",
      isMixKey(initialMix) ? initialMix : "n",
      initialWaste || "10",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialLength,
    initialHeight,
    initialOpeningArea,
    initialWallType,
    initialJoint,
    initialMix,
    initialWaste,
    initialUnit,
  ]);

  const [hasCalculated, setHasCalculated] = useState(
    Boolean(initialLength && initialHeight && initialCalculation),
  );
  const displayedResult = result ?? (hasCalculated ? initialCalculation : null);

  function createShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    if (length.trim()) url.searchParams.set("l", length.trim());
    if (height.trim()) url.searchParams.set("h", height.trim());
    if (openingArea.trim()) url.searchParams.set("oa", openingArea.trim());
    url.searchParams.set("type", wallType);
    url.searchParams.set("joint", jointKey);
    url.searchParams.set("mix", mixKey);
    url.searchParams.set("waste", waste.trim() || "0");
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
      height,
      openingArea,
      wallType,
      jointKey,
      mixKey,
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
    setHeight("");
    setOpeningArea("");
    setWallType("brick-single");
    setJointKey("0.375");
    setMixKey("n");
    setWaste("10");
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
    const factor = unit === "imperial" ? 0.3048 : 1 / 0.3048;
    setLength((current) => convertValue(current, factor));
    setHeight((current) => convertValue(current, factor));
    setOpeningArea((current) => convertValue(current, factor * factor));
    setUnit(nextUnit);
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
  }

  function displayVolume(cuFt: number) {
    const value = isImperial ? cuFt : cuFt / CU_FT_PER_CU_M;
    return formatNumber(value, 3);
  }
  function displayCementBags(r: Result) {
    return isImperial
      ? Math.ceil(r.cementVolumeCuFt / 1)
      : Math.ceil(r.cementVolumeCuFt / CU_FT_PER_CU_M / 0.0347);
  }
  function displayLimeBags(r: Result) {
    return isImperial
      ? Math.ceil(r.limeVolumeCuFt / 1.25)
      : Math.ceil(r.limeVolumeCuFt / CU_FT_PER_CU_M / 0.0354);
  }
  function displaySandBulk(r: Result) {
    const value = isImperial
      ? r.sandVolumeCuFt / 27
      : r.sandVolumeCuFt / CU_FT_PER_CU_M;
    return formatNumber(value, 3);
  }
  function displaySandWeight(r: Result) {
    const bulk = isImperial
      ? r.sandVolumeCuFt / 27
      : r.sandVolumeCuFt / CU_FT_PER_CU_M;
    const weight = isImperial ? bulk * 1.35 : bulk * 1.6;
    return formatNumber(weight, 2);
  }
  function displayWater(r: Result) {
    const gallons = r.waterGallons * waterFactor;
    return formatNumber(gallons, 1);
  }

  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
      <section
        aria-labelledby={`${id}-inputs`}
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:col-span-5"
      >
        <div className="mb-5 flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <h2
            id={`${id}-inputs`}
            className="flex items-center gap-2 text-lg font-bold text-slate-900"
          >
            <LayoutGrid aria-hidden="true" className="h-5 w-5 text-red-700" />
            Mortar Mix Calculator Inputs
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
            <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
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

          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            aria-expanded={showAdvanced}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <span>Advanced Options (Openings, Wall Type, Mix &amp; Waste)</span>
            <span className="text-slate-500">{showAdvanced ? "Hide" : "Show"}</span>
          </button>

          {showAdvanced && (
            <div className="space-y-4">
          <div>
            <label
              htmlFor={`${id}-opening-area`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Total door and window area ({areaUnit})
            </label>
            <input
              id={`${id}-opening-area`}
              name="openingArea"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={openingArea}
              onChange={(e) => {
                setOpeningArea(e.target.value);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder={isImperial ? "e.g. 24" : "e.g. 2.2"}
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Optional. Deducting openings reduces the joint volume, which in
              turn reduces the cement, lime, and sand required.
            </p>
          </div>

          <div>
            <label
              htmlFor={`${id}-wall-type`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Wall type
            </label>
            <select
              id={`${id}-wall-type`}
              value={wallType}
              onChange={(e) => {
                setWallType(e.target.value as WallType);
                setResult(null);
                setHasCalculated(false);
              }}
              className={inputClass}
            >
              {Object.entries(WALL_TYPES).map(([key, wall]) => (
                <option key={key} value={key}>
                  {wall.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor={`${id}-joint`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Mortar joint thickness
            </label>
            <select
              id={`${id}-joint`}
              value={jointKey}
              onChange={(e) => {
                setJointKey(e.target.value as JointKey);
                setResult(null);
                setHasCalculated(false);
              }}
              className={inputClass}
            >
              {Object.entries(JOINT_OPTIONS).map(([key, joint]) => (
                <option key={key} value={key}>
                  {joint.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Thicker joints consume more mortar and therefore more cement,
              lime, and sand.
            </p>
          </div>

          <div>
            <label
              htmlFor={`${id}-mix`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Mortar mix type
            </label>
            <select
              id={`${id}-mix`}
              value={mixKey}
              onChange={(e) => {
                setMixKey(e.target.value as MixKey);
                setResult(null);
                setHasCalculated(false);
              }}
              className={inputClass}
            >
              {Object.entries(MORTAR_MIXES).map(([key, mix]) => (
                <option key={key} value={key}>
                  {mix.label} — {mix.cement} : {mix.lime} : {mix.sand} (
                  {mix.strength})
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Cement : lime : sand ratio by volume. Type N is the most common
              general-purpose mortar; Type S for below-grade and structural
              work; Type M for high loads.
            </p>
          </div>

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
            <p className="mt-1 text-xs text-slate-500">
              A 5%–10% allowance is typical for mixing loss and spillage.
            </p>
          </div>

            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <LayoutGrid aria-hidden="true" className="h-5 w-5" />
            Calculate Mix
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

      <section
        aria-labelledby={`${id}-results`}
        className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 shadow-sm sm:p-6 lg:col-span-7"
      >
        <div className="mb-4 flex items-center gap-2 border-b border-slate-200 pb-3">
          <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-red-700" />
          <h2 id={`${id}-results`} className="text-lg font-bold text-slate-900">
            Mortar Mix Calculation Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-center">
                  <p className="text-[10px] font-bold uppercase text-slate-600">
                    Cement ({cementBagSize} bags)
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-red-950">
                    {displayCementBags(displayedResult)}
                  </p>
                  <p className="mt-1 text-[10px] text-slate-600">
                    {displayVolume(displayedResult.cementVolumeCuFt)} {volUnit}
                  </p>
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-center">
                  <p className="text-[10px] font-bold uppercase text-slate-600">
                    Lime ({limeBagSize} bags)
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-amber-950">
                    {displayLimeBags(displayedResult)}
                  </p>
                  <p className="mt-1 text-[10px] text-slate-600">
                    {displayVolume(displayedResult.limeVolumeCuFt)} {volUnit}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-300 bg-white p-3 text-center">
                  <p className="text-[10px] font-bold uppercase text-slate-600">
                    Sand
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-slate-950">
                    {displaySandBulk(displayedResult)}
                  </p>
                  <p className="mt-1 text-[10px] text-slate-600">
                    {bulkSandUnit} (≈ {displaySandWeight(displayedResult)}{" "}
                    {sandWeightUnit})
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-900">
                  Mix details
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Net wall area</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.wallArea)} {areaUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Wet mortar volume</dt>
                    <dd className="font-semibold text-slate-900">
                      {displayVolume(displayedResult.mortarVolumeCuFt)} {volUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Dry ingredients volume (× 1.33)
                    </dt>
                    <dd className="font-semibold text-slate-900">
                      {displayVolume(displayedResult.dryVolumeCuFt)} {volUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Mortar mix</dt>
                    <dd className="font-semibold text-slate-900">
                      {displayedResult.mixLabel} ({displayedResult.mixRatioLabel}{" "}
                      cement : lime : sand)
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">Water (approx.)</dt>
                    <dd className="font-semibold text-slate-900">
                      {displayWater(displayedResult)} {waterUnit}
                    </dd>
                  </div>
                </dl>
              </div>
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
                Estimate only. Results use an assumed dry-ingredient bulking
                factor of 1.33, standard bag volumes (94 lb cement ≈ 1 cu ft;
                50 lb lime ≈ 1.25 cu ft; 50 kg cement ≈ 0.0347 cu m; 25 kg lime
                ≈ 0.0354 cu m), and typical bulk sand densities (1.35 short
                tons/cu yd; 1.6 tonnes/cu m). Actual quantities vary with
                product, moisture content, and workmanship. Site sand is often
                sold by the cubic yard or tonne — round up when ordering. This
                calculator does not include grout for reinforced walls, which
                is measured separately.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <LayoutGrid
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your mortar mix estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter wall dimensions, choose a wall type, joint thickness, and
                mortar mix — then calculate to see bags of cement, lime, and
                sand.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}