// app/tile/tile-adhesive-calculator/tile-adhesive-calculator-client.tsx
"use client";

import { useId, useMemo, useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Layers,
  LayoutGrid,
  RefreshCw,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";

type TrowelKey = "1/4" | "3/8" | "1/2" | "3/4";

type Props = {
  initialRoomLength: string;
  initialRoomWidth: string;
  initialTrowel: string;
  initialWaste: string;
  initialBagSize: string;
  initialUnit: string;
};

type Result = {
  totalArea: number;
  coverageRate: number;
  baseBags: number;
  bagsNeeded: number;
  totalWeight: number;
  weightUnit: string;
  areaUnit: string;
  steps: string[];
};

const TROWELS: Record<
  TrowelKey,
  { label: string; coverageSqFt: number; note: string }
> = {
  "1/4": {
    label: '1/4" × 1/4" Square Notch',
    coverageSqFt: 95,
    note: "Small tiles (up to 6x6 inches)",
  },
  "3/8": {
    label: '1/4" × 3/8" Square Notch',
    coverageSqFt: 65,
    note: "Medium tiles (8x8 to 12x12 inches)",
  },
  "1/2": {
    label: '1/2" × 1/2" Square Notch',
    coverageSqFt: 45,
    note: "Large tiles (16x16 inches and up)",
  },
  "3/4": {
    label: '3/4" × 9/16" U-Notch',
    coverageSqFt: 30,
    note: "Extra large tiles & uneven surfaces",
  },
};

const SQ_FT_PER_SQ_M = 10.7639104167;
const MAX_DIMENSION = 100000;

function isTrowelKey(value: string): value is TrowelKey {
  return Object.prototype.hasOwnProperty.call(TROWELS, value);
}

function parsePositive(value: string): number | null {
  if (!value.trim()) return null;
  const number = Number(value);
  return Number.isFinite(number) && number > 0 && number <= MAX_DIMENSION
    ? number
    : null;
}

function parseWaste(value: string): number | null {
  if (!value.trim()) return 0;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 && number <= 100
    ? number
    : null;
}

function formatNumber(value: number, decimals = 2) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
  }).format(value);
}

function calculate(
  roomLengthRaw: string,
  roomWidthRaw: string,
  trowelKey: TrowelKey,
  wasteRaw: string,
  bagSizeRaw: string,
  unit: UnitSystem,
): { result: Result } | { error: string } {
  const roomLength = parsePositive(roomLengthRaw);
  const roomWidth = parsePositive(roomWidthRaw);
  const waste = parseWaste(wasteRaw);
  const bagSize = parsePositive(bagSizeRaw);

  if (roomLength === null || roomWidth === null) {
    return { error: "Enter valid room dimensions greater than zero." };
  }
  if (waste === null) {
    return { error: "Enter a waste allowance from 0% to 100%." };
  }
  if (bagSize === null) {
    return { error: "Enter a valid bag size greater than zero." };
  }

  const totalArea = roomLength * roomWidth;
  const isMetric = unit === "metric";
  const trowel = TROWELS[trowelKey];

  const coverageRate = isMetric
    ? trowel.coverageSqFt / SQ_FT_PER_SQ_M
    : trowel.coverageSqFt;

  const areaWithWaste = totalArea * (1 + waste / 100);
  const baseBags = areaWithWaste / coverageRate;
  const bagsNeeded = Math.ceil(baseBags);
  const totalWeight = bagsNeeded * bagSize;

  const areaUnit = isMetric ? "sq m" : "sq ft";
  const lengthUnit = isMetric ? "m" : "ft";
  const weightUnit = isMetric ? "kg" : "lbs";

  const steps: string[] = [
    `Total area: ${formatNumber(roomLength)} ${lengthUnit} × ${formatNumber(roomWidth)} ${lengthUnit} = ${formatNumber(totalArea)} ${areaUnit}.`,
    `Trowel size: ${trowel.label}. Coverage rate: ${formatNumber(coverageRate, 1)} ${areaUnit} per ${formatNumber(bagSize)} ${weightUnit} bag.`,
    `Add waste allowance (${waste}%): ${formatNumber(totalArea)} ${areaUnit} × ${formatNumber(1 + waste / 100, 3)} = ${formatNumber(areaWithWaste)} ${areaUnit}.`,
    `Bags needed: ceil(${formatNumber(areaWithWaste)} ${areaUnit} ÷ ${formatNumber(coverageRate, 1)} ${areaUnit}/bag) = ${bagsNeeded} bags.`,
    `Total weight: ${bagsNeeded} bags × ${formatNumber(bagSize)} ${weightUnit} = ${formatNumber(totalWeight)} ${weightUnit}.`,
  ];

  return {
    result: {
      totalArea,
      coverageRate,
      baseBags,
      bagsNeeded,
      totalWeight,
      weightUnit,
      areaUnit,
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

export default function TileAdhesiveCalculatorClient({
  initialRoomLength,
  initialRoomWidth,
  initialTrowel,
  initialWaste,
  initialBagSize,
  initialUnit,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const [roomLength, setRoomLength] = useState(initialRoomLength);
  const [roomWidth, setRoomWidth] = useState(initialRoomWidth);
  const [trowelKey, setTrowelKey] = useState<TrowelKey>(
    isTrowelKey(initialTrowel) ? initialTrowel : "3/8",
  );
  const [waste, setWaste] = useState(initialWaste || "10");
  const [bagSize, setBagSize] = useState(initialBagSize || "50");
  const [unit, setUnit] = useState<UnitSystem>(
    initialUnit === "metric" ? "metric" : "imperial",
  );
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100";

  const areaUnit = unit === "imperial" ? "sq ft" : "sq m";
  const dimensionUnit = unit === "imperial" ? "feet" : "metres";

  const initialCalculation = useMemo(() => {
    if (!initialRoomLength || !initialRoomWidth) return null;
    const attempt = calculate(
      initialRoomLength,
      initialRoomWidth,
      isTrowelKey(initialTrowel) ? initialTrowel : "3/8",
      initialWaste || "10",
      initialBagSize || "50",
      initialUnit === "metric" ? "metric" : "imperial",
    );
    return "result" in attempt ? attempt.result : null;
  }, [
    initialRoomLength,
    initialRoomWidth,
    initialTrowel,
    initialWaste,
    initialBagSize,
    initialUnit,
  ]);

  const [hasCalculated, setHasCalculated] = useState(
    Boolean(initialRoomLength && initialRoomWidth && initialCalculation),
  );
  const displayedResult = result ?? (hasCalculated ? initialCalculation : null);

  function clearComputedState() {
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
  }

  function createShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    if (roomLength.trim()) url.searchParams.set("rl", roomLength.trim());
    if (roomWidth.trim()) url.searchParams.set("rw", roomWidth.trim());
    url.searchParams.set("trowel", trowelKey);
    url.searchParams.set("waste", waste.trim() || "0");
    url.searchParams.set("bag", bagSize.trim() || "50");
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
      roomLength,
      roomWidth,
      trowelKey,
      waste,
      bagSize,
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
    setRoomLength("");
    setRoomWidth("");
    setTrowelKey("3/8");
    setWaste("10");
    setBagSize("50");
    clearComputedState();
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
    setRoomLength((c) => convertValue(c, factor));
    setRoomWidth((c) => convertValue(c, factor));

    if (nextUnit === "metric") {
      setBagSize((c) => convertValue(c, 0.45359237));
    } else {
      setBagSize((c) => convertValue(c, 2.20462262));
    }

    setUnit(nextUnit);
    clearComputedState();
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
            Adhesive Inputs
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

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label
                htmlFor={`${id}-room-length`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Room Length ({dimensionUnit})
              </label>
              <input
                id={`${id}-room-length`}
                type="number"
                min="0"
                step="any"
                required
                value={roomLength}
                onChange={(e) => {
                  setRoomLength(e.target.value);
                  clearComputedState();
                }}
                placeholder="e.g. 10"
                className={inputClass}
              />
            </div>
            <div>
              <label
                htmlFor={`${id}-room-width`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Room Width ({dimensionUnit})
              </label>
              <input
                id={`${id}-room-width`}
                type="number"
                min="0"
                step="any"
                required
                value={roomWidth}
                onChange={(e) => {
                  setRoomWidth(e.target.value);
                  clearComputedState();
                }}
                placeholder="e.g. 12"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor={`${id}-trowel`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Trowel Notch Size
            </label>
            <select
              id={`${id}-trowel`}
              value={trowelKey}
              onChange={(event) => {
                setTrowelKey(event.target.value as TrowelKey);
                clearComputedState();
              }}
              className={inputClass}
            >
              {Object.entries(TROWELS).map(([key, trowel]) => (
                <option key={key} value={key}>
                  {trowel.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              {TROWELS[trowelKey].note}.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAdvanced((prev) => !prev)}
            aria-expanded={showAdvanced}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <span>Advanced Options (Waste &amp; Bag Size)</span>
            <span className="text-slate-500">{showAdvanced ? "Hide" : "Show"}</span>
          </button>

          {showAdvanced && (
            <div className="space-y-4">
          <div>
            <label
              htmlFor={`${id}-waste`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Waste Allowance (%)
            </label>
            <input
              id={`${id}-waste`}
              type="number"
              min="0"
              max="100"
              step="any"
              value={waste}
              onChange={(event) => {
                setWaste(event.target.value);
                clearComputedState();
              }}
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500">
              10% is standard for mixing loss and spillage.
            </p>
          </div>

          <div>
            <label
              htmlFor={`${id}-bag`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Bag Size ({unit === "imperial" ? "lbs" : "kg"})
            </label>
            <input
              id={`${id}-bag`}
              type="number"
              min="0"
              step="any"
              required
              value={bagSize}
              onChange={(event) => {
                setBagSize(event.target.value);
                clearComputedState();
              }}
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500">
              Standard thinset bags are commonly 50 lbs (22.7 kg) or 20 kg.
            </p>
          </div>

            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <Layers aria-hidden="true" className="h-5 w-5" />
            Calculate Adhesive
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
            Adhesive Calculation Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Bags to Buy
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {displayedResult.bagsNeeded}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {formatNumber(Number(bagSize) || 0)} {displayedResult.weightUnit} bags
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    Total Area
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {formatNumber(displayedResult.totalArea, 2)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {displayedResult.areaUnit}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-900">
                  Project Details
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Coverage Rate</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.coverageRate, 1)}{" "}
                      {displayedResult.areaUnit} per bag
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Trowel Size</dt>
                    <dd className="font-semibold text-slate-900">
                      {TROWELS[trowelKey].label.split(" (")[0]}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Waste Included</dt>
                    <dd className="font-semibold text-slate-900">{waste}%</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">Total Weight</dt>
                    <dd className="font-semibold text-slate-900">
                      {formatNumber(displayedResult.totalWeight)}{" "}
                      {displayedResult.weightUnit}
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
                Estimate only. Adhesive coverage varies based on substrate
                flatness, trowel angle, mortar formulation, and whether you
                back-butter large tiles. Always check the bag label for exact
                coverage.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Layers
                aria-hidden="true"
                className="mb-3 h-10 w-10 text-red-300"
              />
              <h3 className="text-sm font-bold text-slate-800">
                Your adhesive estimate will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter room dimensions and select a trowel size to calculate the
                bags of thinset needed.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}