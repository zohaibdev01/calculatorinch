// app/concrete/concrete-bag-calculator/concrete-bag-calculator-client.tsx
"use client";

import { useId, useMemo, useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Package,
  RefreshCw,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";
type InputMode = "dimensions" | "volume";

type Props = {
  initialMode: string;
  initialLength: string;
  initialWidth: string;
  initialThickness: string;
  initialVolume: string;
  initialPourCount: string;
  initialBagSize: string;
  initialCustomWeight: string;
  initialCustomYield: string;
  initialWaste: string;
  initialUnit: string;
};

type Result = {
  volumePerPour: number; // in base unit (ft³ or m³)
  totalVolume: number; // in base unit
  volumeWithWaste: number; // in base unit
  volumeLarge: number; // yd³ or m³
  bagWeight: number; // lb or kg
  bagYield: number; // ft³ or m³
  bagLabel: string;
  bagsNeeded: number;
  volumeCovered: number; // in base unit
  leftoverVolume: number; // in base unit
  totalBagWeight: number; // lb or kg
  steps: string[];
};

const IMPERIAL_BAGS = {
  "40": { weight: 40, yield: 0.3, label: "40 lb bag" },
  "50": { weight: 50, yield: 0.375, label: "50 lb bag" },
  "60": { weight: 60, yield: 0.45, label: "60 lb bag" },
  "80": { weight: 80, yield: 0.6, label: "80 lb bag" },
  "90": { weight: 90, yield: 0.675, label: "90 lb bag" },
} as const;

const METRIC_BAGS = {
  "20": { weight: 20, yield: 0.009, label: "20 kg bag" },
  "25": { weight: 25, yield: 0.0115, label: "25 kg bag" },
  "30": { weight: 30, yield: 0.014, label: "30 kg bag" },
  "40": { weight: 40, yield: 0.0185, label: "40 kg bag" },
  "50": { weight: 50, yield: 0.023, label: "50 kg bag" },
} as const;

type ImperialBagKey = keyof typeof IMPERIAL_BAGS;
type MetricBagKey = keyof typeof METRIC_BAGS;
type BagKey = ImperialBagKey | MetricBagKey | "custom";

// Mapping for unit-switch (approximate weight equivalence)
const IMP_TO_MET_BAG: Record<ImperialBagKey, MetricBagKey> = {
  "40": "20",
  "50": "25",
  "60": "30",
  "80": "40",
  "90": "50",
};
const MET_TO_IMP_BAG: Record<MetricBagKey, ImperialBagKey> = {
  "20": "40",
  "25": "50",
  "30": "60",
  "40": "80",
  "50": "90",
};

const DEFAULT_IMPERIAL_BAG: ImperialBagKey = "80";
const DEFAULT_METRIC_BAG: MetricBagKey = "40";

const MAX_DIMENSION = 100000;
const MAX_POURS = 200;

function parsePositive(value: string): number | null {
  if (!value.trim()) return null;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 && n <= MAX_DIMENSION ? n : null;
}

function parsePourCount(value: string, fallback = 1): number | null {
  if (!value.trim()) return fallback;
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= MAX_POURS ? n : null;
}

function parseWaste(value: string): number | null {
  if (!value.trim()) return 0;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 && n <= 100 ? n : null;
}

function isImperialBagKey(v: string): v is ImperialBagKey {
  return Object.prototype.hasOwnProperty.call(IMPERIAL_BAGS, v);
}

function isMetricBagKey(v: string): v is MetricBagKey {
  return Object.prototype.hasOwnProperty.call(METRIC_BAGS, v);
}

function formatNumber(value: number, decimals = 2) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
  }).format(value);
}

function getBagInfo(
  bagKey: BagKey,
  unit: UnitSystem,
  customWeightRaw: string,
  customYieldRaw: string,
): { weight: number; yield: number; label: string } | { error: string } {
  if (bagKey === "custom") {
    const w = parsePositive(customWeightRaw);
    const y = parsePositive(customYieldRaw);
    if (w === null) {
      return { error: "Enter a valid custom bag weight greater than zero." };
    }
    if (y === null) {
      return { error: "Enter a valid custom bag yield greater than zero." };
    }
    const wUnit = unit === "imperial" ? "lb" : "kg";
    const yUnit = unit === "imperial" ? "ft³" : "m³";
    return {
      weight: w,
      yield: y,
      label: `Custom (${w} ${wUnit} · ${y} ${yUnit})`,
    };
  }

  if (unit === "imperial") {
    if (isImperialBagKey(bagKey)) {
      return IMPERIAL_BAGS[bagKey];
    }
    return IMPERIAL_BAGS[DEFAULT_IMPERIAL_BAG];
  }

  if (isMetricBagKey(bagKey)) {
    return METRIC_BAGS[bagKey];
  }
  return METRIC_BAGS[DEFAULT_METRIC_BAG];
}

function calculate(
  mode: InputMode,
  lengthRaw: string,
  widthRaw: string,
  thicknessRaw: string,
  volumeRaw: string,
  pourCountRaw: string,
  bagKey: BagKey,
  customWeightRaw: string,
  customYieldRaw: string,
  wasteRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const pourCount = parsePourCount(pourCountRaw, 1);
  const waste = parseWaste(wasteRaw);

  if (pourCount === null) {
    return { error: "Number of identical pours must be between 1 and 200." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }

  const isImperial = unit === "imperial";
  const baseVolumeUnit = isImperial ? "ft³" : "m³";
  const volumeLargeUnit = isImperial ? "yd³" : "m³";

  let volumePerPour: number;
  let totalVolume: number;
  const steps: string[] = [];

  if (mode === "dimensions") {
    const L = parsePositive(lengthRaw);
    const W = parsePositive(widthRaw);
    const T = parsePositive(thicknessRaw);

    if (L === null || W === null) {
      return {
        error: `Enter a length and width greater than zero and no greater than ${MAX_DIMENSION}.`,
      };
    }
    if (T === null) {
      return {
        error: `Enter a thickness greater than zero and no greater than ${MAX_DIMENSION}.`,
      };
    }

    const thicknessDim = isImperial ? T / 12 : T / 100;
    volumePerPour = L * W * thicknessDim;
    totalVolume = volumePerPour * pourCount;

    const lengthUnit = isImperial ? "ft" : "m";
    const thicknessUnit = isImperial ? "in" : "cm";

    steps.push(
      `Thickness: ${formatNumber(T)} ${thicknessUnit} = ${formatNumber(thicknessDim, 4)} ${lengthUnit}.`,
    );
    steps.push(
      `Volume per pour: ${formatNumber(L)} × ${formatNumber(W)} × ${formatNumber(thicknessDim, 4)} = ${formatNumber(volumePerPour, 3)} ${baseVolumeUnit}.`,
    );
    steps.push(
      `Total volume for ${pourCount} pour${pourCount === 1 ? "" : "s"}: ${formatNumber(volumePerPour, 3)} × ${pourCount} = ${formatNumber(totalVolume, 3)} ${baseVolumeUnit}.`,
    );
  } else {
    const V = parsePositive(volumeRaw);
    if (V === null) {
      return {
        error: `Enter a total volume greater than zero (in ${volumeLargeUnit}).`,
      };
    }
    const volBase = isImperial ? V * 27 : V;
    volumePerPour = volBase;
    totalVolume = volumePerPour * pourCount;

    steps.push(
      `Entered volume per pour: ${formatNumber(V, 3)} ${volumeLargeUnit} = ${formatNumber(volBase, 3)} ${baseVolumeUnit}.`,
    );
    if (pourCount > 1) {
      steps.push(
        `Total volume for ${pourCount} pours: ${formatNumber(volBase, 3)} × ${pourCount} = ${formatNumber(totalVolume, 3)} ${baseVolumeUnit}.`,
      );
    }
  }

  if (!Number.isFinite(totalVolume) || totalVolume <= 0) {
    return {
      error: "These inputs produce an invalid volume. Check your measurements.",
    };
  }

  const bagInfo = getBagInfo(bagKey, unit, customWeightRaw, customYieldRaw);
  if ("error" in bagInfo) {
    return { error: bagInfo.error };
  }

  const volumeWithWaste = totalVolume * (1 + waste / 100);
  const volumeLarge = isImperial ? volumeWithWaste / 27 : volumeWithWaste;

  const bagsNeeded = Math.ceil(volumeWithWaste / bagInfo.yield);
  const volumeCovered = bagsNeeded * bagInfo.yield;
  const leftoverVolume = volumeCovered - volumeWithWaste;
  const totalBagWeight = bagsNeeded * bagInfo.weight;

  steps.push(
    `With ${waste}% waste: ${formatNumber(totalVolume, 3)} × ${1 + waste / 100} = ${formatNumber(volumeWithWaste, 3)} ${baseVolumeUnit}${isImperial ? ` (${formatNumber(volumeLarge, 3)} yd³)` : ""}.`,
  );
  steps.push(
    `Bag selected: ${bagInfo.label} — yields ${formatNumber(bagInfo.yield, 4)} ${baseVolumeUnit} per bag.`,
  );
  steps.push(
    `Bags needed: ${formatNumber(volumeWithWaste, 3)} ÷ ${formatNumber(bagInfo.yield, 4)} = ${formatNumber(volumeWithWaste / bagInfo.yield, 2)} → rounded up to ${bagsNeeded} bags.`,
  );
  steps.push(
    `Volume covered by ${bagsNeeded} bags: ${bagsNeeded} × ${formatNumber(bagInfo.yield, 4)} = ${formatNumber(volumeCovered, 3)} ${baseVolumeUnit} (leftover ${formatNumber(leftoverVolume, 3)} ${baseVolumeUnit}).`,
  );
  steps.push(
    `Total bag weight: ${bagsNeeded} × ${formatNumber(bagInfo.weight)} ${isImperial ? "lb" : "kg"} = ${formatNumber(totalBagWeight, 0)} ${isImperial ? "lb" : "kg"}.`,
  );

  return {
    result: {
      volumePerPour,
      totalVolume,
      volumeWithWaste,
      volumeLarge,
      bagWeight: bagInfo.weight,
      bagYield: bagInfo.yield,
      bagLabel: bagInfo.label,
      bagsNeeded,
      volumeCovered,
      leftoverVolume,
      totalBagWeight,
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

export default function ConcreteBagCalculatorClient({
  initialMode,
  initialLength,
  initialWidth,
  initialThickness,
  initialVolume,
  initialPourCount,
  initialBagSize,
  initialCustomWeight,
  initialCustomYield,
  initialWaste,
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const initialUnitTyped: UnitSystem =
    initialUnit === "metric" ? "metric" : "imperial";
  const initialModeTyped: InputMode =
    initialMode === "volume" ? "volume" : "dimensions";
  const initialBag: BagKey =
    initialBagSize === "custom"
      ? "custom"
      : initialUnitTyped === "imperial"
        ? isImperialBagKey(initialBagSize)
          ? initialBagSize
          : DEFAULT_IMPERIAL_BAG
        : isMetricBagKey(initialBagSize)
          ? initialBagSize
          : DEFAULT_METRIC_BAG;

  const [mode, setMode] = useState<InputMode>(initialModeTyped);
  const [length, setLength] = useState(initialLength);
  const [width, setWidth] = useState(initialWidth);
  const [thickness, setThickness] = useState(initialThickness);
  const [volume, setVolume] = useState(initialVolume);
  const [pourCount, setPourCount] = useState(initialPourCount || "1");
  const [bagSize, setBagSize] = useState<BagKey>(initialBag);
  const [customWeight, setCustomWeight] = useState(initialCustomWeight);
  const [customYield, setCustomYield] = useState(initialCustomYield);
  const [waste, setWaste] = useState(initialWaste || "10");
  const [unit, setUnit] = useState<UnitSystem>(initialUnitTyped);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100";

  const isImperial = unit === "imperial";
  const lengthUnit = isImperial ? "ft" : "m";
  const thicknessUnit = isImperial ? "in" : "cm";
  const volumeLargeUnit = isImperial ? "yd³" : "m³";
  const volumeBaseUnit = isImperial ? "ft³" : "m³";
  const weightUnit = isImperial ? "lb" : "kg";

  const initialCalculation = useMemo(() => {
    if (
      initialModeTyped === "dimensions" &&
      (!initialLength || !initialWidth || !initialThickness)
    ) {
      return null;
    }
    if (initialModeTyped === "volume" && !initialVolume) {
      return null;
    }
    const attempt = calculate(
      initialModeTyped,
      initialLength,
      initialWidth,
      initialThickness,
      initialVolume,
      initialPourCount || "1",
      initialBag,
      initialCustomWeight,
      initialCustomYield,
      initialWaste || "10",
      initialUnitTyped,
    );
    return "result" in attempt ? attempt.result : null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hasInitialInputs =
    initialModeTyped === "dimensions"
      ? Boolean(initialLength && initialWidth && initialThickness)
      : Boolean(initialVolume);

  const [hasCalculated, setHasCalculated] = useState(
    Boolean(hasInitialInputs && initialCalculation),
  );
  const displayedResult = result ?? (hasCalculated ? initialCalculation : null);

  function applyPreset(preset: "slab-10x10" | "footing-4x4" | "yard-1") {
    setUnit("imperial");
    setMode("dimensions");
    setBagSize("80");
    setWaste("10");
    setError("");
    setCopied(false);

    if (preset === "slab-10x10") {
      setLength("10");
      setWidth("10");
      setThickness("4");
      setPourCount("1");
      const out = calculate(
        "dimensions",
        "10",
        "10",
        "4",
        "",
        "1",
        "80",
        "",
        "",
        "10",
        "imperial",
      );
      if ("result" in out) {
        setResult(out.result);
        setHasCalculated(true);
      }
    } else if (preset === "footing-4x4") {
      setLength("4");
      setWidth("4");
      setThickness("8");
      setPourCount("1");
      const out = calculate(
        "dimensions",
        "4",
        "4",
        "8",
        "",
        "1",
        "80",
        "",
        "",
        "10",
        "imperial",
      );
      if ("result" in out) {
        setResult(out.result);
        setHasCalculated(true);
      }
    } else {
      setMode("volume");
      setVolume("1");
      setPourCount("1");
      const out = calculate(
        "volume",
        "",
        "",
        "",
        "1",
        "1",
        "80",
        "",
        "",
        "0",
        "imperial",
      );
      setWaste("0");
      if ("result" in out) {
        setResult(out.result);
        setHasCalculated(true);
      }
    }
  }

  function createShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("mode", mode === "volume" ? "volume" : "dimensions");
    if (mode === "dimensions") {
      if (length.trim()) url.searchParams.set("l", length.trim());
      if (width.trim()) url.searchParams.set("w", width.trim());
      if (thickness.trim()) url.searchParams.set("t", thickness.trim());
    } else {
      if (volume.trim()) url.searchParams.set("v", volume.trim());
    }
    url.searchParams.set("n", pourCount.trim() || "1");
    url.searchParams.set("bs", bagSize);
    if (bagSize === "custom") {
      if (customWeight.trim()) url.searchParams.set("cw", customWeight.trim());
      if (customYield.trim()) url.searchParams.set("cy", customYield.trim());
    }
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
      mode,
      length,
      width,
      thickness,
      volume,
      pourCount,
      bagSize,
      customWeight,
      customYield,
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
    setMode("dimensions");
    setLength("");
    setWidth("");
    setThickness("");
    setVolume("");
    setPourCount("1");
    setBagSize(
      unit === "imperial" ? DEFAULT_IMPERIAL_BAG : DEFAULT_METRIC_BAG,
    );
    setCustomWeight("");
    setCustomYield("");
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
    const lengthFactor = unit === "imperial" ? 0.3048 : 1 / 0.3048;
    const thicknessFactor = unit === "imperial" ? 2.54 : 1 / 2.54;
    const volumeFactor = unit === "imperial" ? 0.764555 : 1 / 0.764555;
    const customWeightFactor = unit === "imperial" ? 0.453592 : 1 / 0.453592;
    const customYieldFactor = unit === "imperial" ? 0.0283168 : 1 / 0.0283168;

    let nextBag: BagKey = bagSize;
    if (bagSize !== "custom") {
      if (
        unit === "imperial" &&
        isImperialBagKey(bagSize) &&
        nextUnit === "metric"
      ) {
        nextBag = IMP_TO_MET_BAG[bagSize];
      } else if (
        unit === "metric" &&
        isMetricBagKey(bagSize) &&
        nextUnit === "imperial"
      ) {
        nextBag = MET_TO_IMP_BAG[bagSize];
      }
    }

    setLength((c) => convertValue(c, lengthFactor));
    setWidth((c) => convertValue(c, lengthFactor));
    setThickness((c) => convertValue(c, thicknessFactor));
    setVolume((c) => convertValue(c, volumeFactor));
    setCustomWeight((c) => convertValue(c, customWeightFactor));
    setCustomYield((c) => convertValue(c, customYieldFactor));
    setBagSize(nextBag);
    setUnit(nextUnit);
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
  }

  const presetBags = isImperial ? IMPERIAL_BAGS : METRIC_BAGS;

  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
      {/* INPUT PANEL */}
      <section
        aria-labelledby={`${id}-inputs`}
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:col-span-5"
      >
        <div className="mb-4 flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <h2
            id={`${id}-inputs`}
            className="flex items-center gap-2 text-lg font-bold text-slate-900"
          >
            <Package aria-hidden="true" className="h-5 w-5 text-red-700" />
            Bag Calculator Inputs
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

        {/* Quick presets */}
        <div className="mb-4">
          <p className="mb-1.5 text-xs font-semibold text-slate-600">
            Quick examples (80 lb bags):
          </p>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => applyPreset("slab-10x10")}
              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-red-300 hover:bg-red-50 hover:text-red-800"
            >
              10×10 ft × 4 in slab
            </button>
            <button
              type="button"
              onClick={() => applyPreset("footing-4x4")}
              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-red-300 hover:bg-red-50 hover:text-red-800"
            >
              4×4 ft × 8 in footing
            </button>
            <button
              type="button"
              onClick={() => applyPreset("yard-1")}
              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-red-300 hover:bg-red-50 hover:text-red-800"
            >
              1 yd³ (45 bags)
            </button>
          </div>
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

          {/* Mode toggle */}
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-slate-800">
              How would you like to enter the volume?
            </legend>
            <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
              {(["dimensions", "volume"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={mode === option}
                  onClick={() => {
                    setMode(option);
                    setResult(null);
                    setHasCalculated(false);
                    setError("");
                    setCopied(false);
                  }}
                  className={`flex-1 rounded-md py-2 text-sm font-semibold ${
                    mode === option
                      ? "bg-white text-red-700 shadow-sm"
                      : "text-slate-600"
                  }`}
                >
                  {option === "dimensions"
                    ? "Dimensions (L × W × T)"
                    : `Direct volume (${volumeLargeUnit})`}
                </button>
              ))}
            </div>
          </fieldset>

          {mode === "dimensions" ? (
            <>
              {/* Length + Width */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor={`${id}-length`}
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Length ({lengthUnit})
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
                    placeholder={isImperial ? "e.g. 10" : "e.g. 3.6"}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`${id}-width`}
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Width ({lengthUnit})
                  </label>
                  <input
                    id={`${id}-width`}
                    name="width"
                    type="number"
                    min="0"
                    max={MAX_DIMENSION}
                    step="any"
                    inputMode="decimal"
                    required
                    value={width}
                    onChange={(e) => {
                      setWidth(e.target.value);
                      setResult(null);
                      setHasCalculated(false);
                      setCopied(false);
                    }}
                    placeholder={isImperial ? "e.g. 10" : "e.g. 3.6"}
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
                  Thickness ({thicknessUnit})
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
                  placeholder={isImperial ? "e.g. 4" : "e.g. 10"}
                  className={inputClass}
                />
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Typical: 4 in (10 cm) patios, 5–6 in (13–15 cm) driveways,
                  8–12 in (20–30 cm) footings.
                </p>
              </div>
            </>
          ) : (
            <div>
              <label
                htmlFor={`${id}-volume`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Total volume per pour ({volumeLargeUnit})
              </label>
              <input
                id={`${id}-volume`}
                name="volume"
                type="number"
                min="0"
                max={MAX_DIMENSION}
                step="any"
                inputMode="decimal"
                required
                value={volume}
                onChange={(e) => {
                  setVolume(e.target.value);
                  setResult(null);
                  setHasCalculated(false);
                  setCopied(false);
                }}
                placeholder={isImperial ? "e.g. 1.23" : "e.g. 0.94"}
                className={inputClass}
              />
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter the volume you need to fill, in {volumeLargeUnit}
                {isImperial ? " (1 yd³ = 27 ft³)" : ""}. Use this if you
                already know the volume from another calculator.
              </p>
            </div>
          )}

          {/* Number of pours */}
          <div>
            <label
              htmlFor={`${id}-pour-count`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Number of identical pours
            </label>
            <input
              id={`${id}-pour-count`}
              name="pourCount"
              type="number"
              min="1"
              max={MAX_POURS}
              step="1"
              inputMode="numeric"
              value={pourCount}
              onChange={(e) => {
                setPourCount(e.target.value);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              placeholder="e.g. 1"
              className={inputClass}
            />
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Use 1 for a single slab. Increase for identical footings, piers,
              or fence posts.
            </p>
          </div>

          {/* Bag size */}
          <div>
            <label
              htmlFor={`${id}-bag-size`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Bag size
            </label>
            <select
              id={`${id}-bag-size`}
              value={bagSize}
              onChange={(e) => {
                setBagSize(e.target.value as BagKey);
                setResult(null);
                setHasCalculated(false);
                setCopied(false);
              }}
              className={inputClass}
            >
              {Object.entries(presetBags).map(([key, bag]) => (
                <option key={key} value={key}>
                  {bag.label} — yields {bag.yield} {volumeBaseUnit}
                </option>
              ))}
              <option value="custom">
                Custom bag (enter weight &amp; yield)
              </option>
            </select>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Yields are approximate and vary by brand. Check your bag label.
            </p>
          </div>

          {/* Custom bag inputs */}
          {bagSize === "custom" && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor={`${id}-custom-weight`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Bag weight ({weightUnit})
                </label>
                <input
                  id={`${id}-custom-weight`}
                  name="customWeight"
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  required
                  value={customWeight}
                  onChange={(e) => {
                    setCustomWeight(e.target.value);
                    setResult(null);
                    setHasCalculated(false);
                    setCopied(false);
                  }}
                  placeholder={isImperial ? "e.g. 80" : "e.g. 40"}
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor={`${id}-custom-yield`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Yield per bag ({volumeBaseUnit})
                </label>
                <input
                  id={`${id}-custom-yield`}
                  name="customYield"
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  required
                  value={customYield}
                  onChange={(e) => {
                    setCustomYield(e.target.value);
                    setResult(null);
                    setHasCalculated(false);
                    setCopied(false);
                  }}
                  placeholder={isImperial ? "e.g. 0.60" : "e.g. 0.0185"}
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {/* Waste */}
          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            aria-expanded={showAdvanced}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <span>Advanced Options (Waste Allowance)</span>
            <span className="text-slate-500">{showAdvanced ? "Hide" : "Show"}</span>
          </button>

          {showAdvanced && (
            <div className="space-y-4">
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
              5–10% for formed slabs, 10–15% for uneven subgrade or pump loss.
            </p>
          </div>

            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <Package aria-hidden="true" className="h-5 w-5" />
            Calculate Bags Needed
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
            Bag Calculation Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              {/* Primary cards */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Bags needed
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {displayedResult.bagsNeeded}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {displayedResult.bagLabel} (rounded up)
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Total bag weight
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(displayedResult.totalBagWeight, 0)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {weightUnit} — weight to carry home
                  </p>
                </div>
              </div>

              {/* Details */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-900">
                  Volume &amp; bag details
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Volume per pour</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.volumePerPour, 3)}{" "}
                      {volumeBaseUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Total wet volume ({pourCount} pour
                      {pourCount === "1" ? "" : "s"})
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
                      {isImperial &&
                        ` (${formatNumber(displayedResult.volumeLarge, 3)} yd³)`}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Bag selected</dt>
                    <dd className="font-semibold text-slate-900">
                      {displayedResult.bagLabel}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Yield per bag</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.bagYield, 4)}{" "}
                      {volumeBaseUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Volume covered by bags</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.volumeCovered, 3)}{" "}
                      {volumeBaseUnit}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">Leftover after pour</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.leftoverVolume, 3)}{" "}
                      {volumeBaseUnit}
                    </dd>
                  </div>
                </dl>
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
                Estimate only. Bag yields assume standard products (e.g. 80 lb ≈
                0.60 ft³, 40 kg ≈ 0.0185 m³) and vary by brand. Follow the yield
                printed on your bag. Order one extra bag for touch‑ups. For
                pours over 1 cubic yard, ready‑mix is usually cheaper than bags.
                Confirm quantities with your supplier before ordering.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Package
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your bag estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Choose a mode, enter dimensions or volume, pick a bag size, and
                click Calculate Bags Needed.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}