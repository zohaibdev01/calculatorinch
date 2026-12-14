// app/concrete/fence-post-concrete-calculator/fence-post-concrete-calculator-client.tsx
"use client";

import { useId, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertCircle,
  Calculator,
  Check,
  CheckCircle2,
  Copy,
  Package,
  RefreshCw,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";
type PostPreset = "4x4" | "6x6" | "round4" | "custom";

type Props = {
  initialPreset?: string;
  initialCustomW?: string;
  initialCustomD?: string;
  initialHoleDia?: string;
  initialHoleDepth?: string;
  initialGravel?: string;
  initialPosts?: string;
  initialWaste?: string;
  initialBagPrice?: string;
  initialUnit?: string;
};

type BagRow = {
  label: string;
  weightLb: number;
  weightKg: number;
  yieldCuFt: number;
  yieldCuM: number;
  perPost: number;
  totalBags: number;
  totalWeightLb: number;
  totalWeightKg: number;
  totalCost: number | null;
};

type CalcResult = {
  fillDepthIn: number;
  fillDepthCm: number;
  holeVolCuFt: number;
  postVolCuFt: number;
  netBeforeWasteCuFt: number;
  netWithWasteCuFt: number;
  totalConcreteCuFt: number;
  totalConcreteCuYd: number;
  totalConcreteCuM: number;
  postCount: number;
  wastePct: number;
  bags: BagRow[];
};

type CalcOutcome =
  | { ok: true; data: CalcResult }
  | { ok: false; error: string };

const CU_FT_TO_CU_M = 0.0283168466;
const IN_TO_CM = 2.54;

const BAG_SPECS = [
  { label: "50 lb bag", weightLb: 50, weightKg: 22.7, yieldCuFt: 0.375, yieldCuM: 0.0106 },
  { label: "60 lb bag", weightLb: 60, weightKg: 27.2, yieldCuFt: 0.45, yieldCuM: 0.0127 },
  { label: "80 lb bag", weightLb: 80, weightKg: 36.3, yieldCuFt: 0.6, yieldCuM: 0.017 },
];

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function fmt(n: number, decimals = 2): string {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

function fmtCurrency(n: number): string {
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function normalizePreset(v?: string): PostPreset {
  if (v === "6x6" || v === "round4" || v === "custom") return v;
  return "4x4";
}

function convertStr(raw: string, factor: number, decimals = 2): string {
  const n = parseNum(raw);
  if (n === null) return "";
  return Number((n * factor).toFixed(decimals)).toString();
}

export default function FencePostConcreteCalculatorClient({
  initialPreset,
  initialCustomW,
  initialCustomD,
  initialHoleDia,
  initialHoleDepth,
  initialGravel,
  initialPosts,
  initialWaste,
  initialBagPrice,
  initialUnit,
}: Props) {
  const id = useId();
  const router = useRouter();
  const pathname = usePathname();

  const [unit, setUnit] = useState<UnitSystem>(
    initialUnit === "metric" ? "metric" : "imperial",
  );
  const [preset, setPreset] = useState<PostPreset>(normalizePreset(initialPreset));
  const [customW, setCustomW] = useState(initialCustomW || "");
  const [customD, setCustomD] = useState(initialCustomD || "");
  const [holeDia, setHoleDia] = useState(initialHoleDia || "");
  const [holeDepth, setHoleDepth] = useState(initialHoleDepth || "");
  const [gravelDepth, setGravelDepth] = useState(initialGravel || "");
  const [postCount, setPostCount] = useState(initialPosts || "");
  const [waste, setWaste] = useState(initialWaste || "");
  const [bagPrice, setBagPrice] = useState(initialBagPrice || "");
  const [submittedResult, setSubmittedResult] = useState<CalcOutcome | null>(null);
  const [copied, setCopied] = useState(false);

  function computeCalculation(): CalcOutcome {
    const rawDia = parseNum(holeDia);
    const rawDepth = parseNum(holeDepth);
    const rawGravel = gravelDepth.trim() ? parseNum(gravelDepth) : 0;
    const rawPosts = parseNum(postCount);
    const rawWaste = waste.trim() ? parseNum(waste) : 0;
    const rawPrice = bagPrice.trim() ? parseNum(bagPrice) : null;

    const minDia = unit === "imperial" ? 6 : 15;
    const minDepth = unit === "imperial" ? 12 : 30;

    if (rawDia === null || rawDia < minDia || rawDia > 120) {
      return {
        ok: false,
        error: `Enter a hole diameter between ${minDia} and 120 ${unit === "imperial" ? "in" : "cm"}.`,
      };
    }
    if (rawDepth === null || rawDepth < minDepth || rawDepth > 300) {
      return {
        ok: false,
        error: `Enter a total hole depth between ${minDepth} and 300 ${unit === "imperial" ? "in" : "cm"}.`,
      };
    }
    if (rawGravel === null || rawGravel < 0 || rawGravel >= rawDepth) {
      return {
        ok: false,
        error: "Gravel base must be 0 or more and less than total hole depth.",
      };
    }
    if (rawPosts === null || !Number.isInteger(rawPosts) || rawPosts < 1 || rawPosts > 1000) {
      return { ok: false, error: "Enter a whole number of posts (1 to 1,000)." };
    }
    if (rawWaste === null || rawWaste < 0 || rawWaste > 30) {
      return { ok: false, error: "Enter a waste allowance between 0% and 30%." };
    }
    if (bagPrice.trim() && (rawPrice === null || rawPrice < 0)) {
      return { ok: false, error: "Enter a valid optional bag price ($0 or greater)." };
    }

    const holeDiaIn = unit === "imperial" ? rawDia : rawDia / IN_TO_CM;
    const holeDepthIn = unit === "imperial" ? rawDepth : rawDepth / IN_TO_CM;
    const gravelIn = unit === "imperial" ? rawGravel : rawGravel / IN_TO_CM;
    const fillDepthIn = holeDepthIn - gravelIn;
    const fillDepthCm = fillDepthIn * IN_TO_CM;

    let postAreaSqIn = 3.5 * 3.5;
    if (preset === "6x6") {
      postAreaSqIn = 5.5 * 5.5;
    } else if (preset === "round4") {
      postAreaSqIn = Math.PI * 2 * 2;
    } else if (preset === "custom") {
      const cw = parseNum(customW);
      const cd = parseNum(customD);
      if (cw === null || cw <= 0 || cd === null || cd <= 0) {
        return {
          ok: false,
          error: "Enter valid custom post width and depth greater than zero.",
        };
      }
      const wIn = unit === "imperial" ? cw : cw / IN_TO_CM;
      const dIn = unit === "imperial" ? cd : cd / IN_TO_CM;
      postAreaSqIn = wIn * dIn;
    }

    const holeRadiusIn = holeDiaIn / 2;
    const holeAreaSqIn = Math.PI * holeRadiusIn * holeRadiusIn;
    if (postAreaSqIn >= holeAreaSqIn) {
      return {
        ok: false,
        error: "Hole diameter must be wider than the post cross-section.",
      };
    }

    const holeVolCuIn = holeAreaSqIn * fillDepthIn;
    const postVolCuIn = postAreaSqIn * fillDepthIn;
    const holeVolCuFt = holeVolCuIn / 1728;
    const postVolCuFt = postVolCuIn / 1728;
    const netBeforeWasteCuFt = Math.max(0, holeVolCuFt - postVolCuFt);
    const netWithWasteCuFt = netBeforeWasteCuFt * (1 + rawWaste / 100);

    const totalConcreteCuFt = netWithWasteCuFt * rawPosts;
    const totalConcreteCuYd = totalConcreteCuFt / 27;
    const totalConcreteCuM = totalConcreteCuFt * CU_FT_TO_CU_M;

    const bags: BagRow[] = BAG_SPECS.map((spec) => {
      const perPost = Math.ceil(netWithWasteCuFt / spec.yieldCuFt);
      const totalBags = perPost * rawPosts;
      return {
        ...spec,
        perPost,
        totalBags,
        totalWeightLb: totalBags * spec.weightLb,
        totalWeightKg: totalBags * spec.weightKg,
        totalCost: rawPrice !== null ? totalBags * rawPrice : null,
      };
    });

    return {
      ok: true,
      data: {
        fillDepthIn,
        fillDepthCm,
        holeVolCuFt,
        postVolCuFt,
        netBeforeWasteCuFt,
        netWithWasteCuFt,
        totalConcreteCuFt,
        totalConcreteCuYd,
        totalConcreteCuM,
        postCount: rawPosts,
        wastePct: rawWaste,
        bags,
      },
    };
  }

  function handleCalculate(e: React.FormEvent) {
    e.preventDefault();
    setSubmittedResult(computeCalculation());
    setCopied(false);
  }

  function markDirty() {
    setSubmittedResult(null);
    setCopied(false);
  }

  function handleUnitChange(nextUnit: UnitSystem) {
    if (nextUnit === unit) return;
    const factor = nextUnit === "metric" ? IN_TO_CM : 1 / IN_TO_CM;
    setHoleDia((v) => convertStr(v, factor, 1));
    setHoleDepth((v) => convertStr(v, factor, 1));
    setGravelDepth((v) => convertStr(v, factor, 1));
    setCustomW((v) => convertStr(v, factor, 2));
    setCustomD((v) => convertStr(v, factor, 2));
    setUnit(nextUnit);
    markDirty();
  }

  function handleReset() {
    setUnit("imperial");
    setPreset("4x4");
    setCustomW("");
    setCustomD("");
    setHoleDia("");
    setHoleDepth("");
    setGravelDepth("");
    setPostCount("");
    setWaste("");
    setBagPrice("");
    setSubmittedResult(null);
    setCopied(false);
    router.replace(pathname, { scroll: false });
  }

  async function handleCopy() {
    try {
      const url = new URL(window.location.href);
      url.search = "";
      url.searchParams.set("preset", preset);
      if (preset === "custom") {
        if (customW.trim()) url.searchParams.set("cw", customW.trim());
        if (customD.trim()) url.searchParams.set("cd", customD.trim());
      }
      if (holeDia.trim()) url.searchParams.set("dia", holeDia.trim());
      if (holeDepth.trim()) url.searchParams.set("depth", holeDepth.trim());
      if (gravelDepth.trim()) url.searchParams.set("gravel", gravelDepth.trim());
      if (postCount.trim()) url.searchParams.set("posts", postCount.trim());
      if (waste.trim()) url.searchParams.set("waste", waste.trim());
      if (bagPrice.trim()) url.searchParams.set("price", bagPrice.trim());
      url.searchParams.set("u", unit);
      await navigator.clipboard.writeText(url.toString());
      router.replace(`${pathname}${url.search}`, { scroll: false });
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono text-slate-900 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100";

  const gravelOptions =
    unit === "imperial"
      ? [
          { label: "None (0 in)", value: "0" },
          { label: "4 in", value: "4" },
          { label: "6 in (recommended)", value: "6" },
        ]
      : [
          { label: "None (0 cm)", value: "0" },
          { label: "10 cm", value: "10" },
          { label: "15 cm (recommended)", value: "15" },
        ];

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* INPUTS */}
      <form
        onSubmit={handleCalculate}
        aria-labelledby={`${id}-inputs`}
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:col-span-5"
      >
        <div className="mb-4 flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <h2
            id={`${id}-inputs`}
            className="flex items-center gap-2 text-lg font-bold text-slate-900"
          >
            <Package aria-hidden="true" className="h-5 w-5 text-red-700" />
            Fence Post Inputs
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-red-700"
          >
            <RefreshCw aria-hidden="true" className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        <div className="space-y-4">
          <fieldset>
            <legend className="mb-1.5 text-xs font-semibold uppercase text-slate-500">
              Measurement System
            </legend>
            <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
              {(["imperial", "metric"] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  aria-pressed={unit === opt}
                  onClick={() => handleUnitChange(opt)}
                  className={`flex-1 rounded-md py-1.5 text-xs font-semibold transition ${
                    unit === opt
                      ? "bg-white text-red-700 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {opt === "imperial" ? "Imperial (in / lb)" : "Metric (cm / kg)"}
                </button>
              ))}
            </div>
          </fieldset>

          <div>
            <label
              htmlFor={`${id}-preset`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Post size
            </label>
            <select
              id={`${id}-preset`}
              value={preset}
              onChange={(e) => {
                setPreset(e.target.value as PostPreset);
                markDirty();
              }}
              className={inputClass}
            >
              <option value="4x4">4×4 (actual 3.5 × 3.5 in)</option>
              <option value="6x6">6×6 (actual 5.5 × 5.5 in)</option>
              <option value="round4">Round 4 in (area π × 2²)</option>
              <option value="custom">Custom post dimensions</option>
            </select>
          </div>

          {preset === "custom" && (
            <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div>
                <label
                  htmlFor={`${id}-cw`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Post width ({unit === "imperial" ? "in" : "cm"})
                </label>
                <input
                  id={`${id}-cw`}
                  type="number"
                  min="0.5"
                  step="any"
                  placeholder={unit === "imperial" ? "e.g. 3.5" : "e.g. 9"}
                  value={customW}
                  onChange={(e) => {
                    setCustomW(e.target.value);
                    markDirty();
                  }}
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor={`${id}-cd`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Post depth ({unit === "imperial" ? "in" : "cm"})
                </label>
                <input
                  id={`${id}-cd`}
                  type="number"
                  min="0.5"
                  step="any"
                  placeholder={unit === "imperial" ? "e.g. 3.5" : "e.g. 9"}
                  value={customD}
                  onChange={(e) => {
                    setCustomD(e.target.value);
                    markDirty();
                  }}
                  className={inputClass}
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor={`${id}-dia`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Hole diameter ({unit === "imperial" ? "in" : "cm"})
              </label>
              <input
                id={`${id}-dia`}
                type="number"
                min={unit === "imperial" ? 6 : 15}
                step="any"
                inputMode="decimal"
                placeholder={unit === "imperial" ? "e.g. 12" : "e.g. 30"}
                value={holeDia}
                onChange={(e) => {
                  setHoleDia(e.target.value);
                  markDirty();
                }}
                className={inputClass}
              />
              <p className="mt-1 text-[11px] text-slate-500">
                3× post width: 4×4 → 10–12 in
              </p>
            </div>

            <div>
              <label
                htmlFor={`${id}-depth`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Hole depth ({unit === "imperial" ? "in" : "cm"})
              </label>
              <input
                id={`${id}-depth`}
                type="number"
                min={unit === "imperial" ? 12 : 30}
                step="any"
                inputMode="decimal"
                placeholder={unit === "imperial" ? "e.g. 30" : "e.g. 75"}
                value={holeDepth}
                onChange={(e) => {
                  setHoleDepth(e.target.value);
                  markDirty();
                }}
                className={inputClass}
              />
              <p className="mt-1 text-[11px] text-slate-500">
                1/3 fence height; 6 ft fence 24–36 in
              </p>
            </div>
          </div>

          <div>
            <label
              htmlFor={`${id}-gravel`}
              className="mb-1.5 flex justify-between gap-2 text-sm font-semibold text-slate-800"
            >
              Gravel base
              {submittedResult?.ok && (
                <span className="font-mono text-xs font-semibold text-red-700">
                  Concrete fill:{" "}
                  {unit === "imperial"
                    ? `${fmt(submittedResult.data.fillDepthIn, 1)} in`
                    : `${fmt(submittedResult.data.fillDepthCm, 1)} cm`}
                </span>
              )}
            </label>
            <select
              id={`${id}-gravel`}
              value={gravelDepth}
              onChange={(e) => {
                setGravelDepth(e.target.value);
                markDirty();
              }}
              className={inputClass}
            >
              <option value="">Select gravel base (defaults to 0)</option>
              {gravelOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor={`${id}-posts`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Number of posts
              </label>
              <input
                id={`${id}-posts`}
                type="number"
                min="1"
                step="1"
                inputMode="numeric"
                placeholder="e.g. 10"
                value={postCount}
                onChange={(e) => {
                  setPostCount(e.target.value);
                  markDirty();
                }}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor={`${id}-waste`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Waste (%)
              </label>
              <input
                id={`${id}-waste`}
                type="number"
                min="0"
                max="30"
                step="any"
                inputMode="decimal"
                placeholder="e.g. 10"
                value={waste}
                onChange={(e) => {
                  setWaste(e.target.value);
                  markDirty();
                }}
                className={inputClass}
              />
              <p className="mt-1 text-[11px] text-slate-500">
                10% firm soil, 15–25% sandy/loose
              </p>
            </div>
          </div>

          <div>
            <label
              htmlFor={`${id}-price`}
              className="mb-1.5 flex justify-between gap-2 text-sm font-semibold text-slate-800"
            >
              Bag price ($ USD)
              <span className="text-[11px] font-normal text-slate-500">
                Optional (leave blank if unknown)
              </span>
            </label>
            <input
              id={`${id}-price`}
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={bagPrice}
              onChange={(e) => {
                setBagPrice(e.target.value);
                markDirty();
              }}
              placeholder="Optional, e.g. 6.50"
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-red-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
          >
            <Calculator aria-hidden="true" className="h-4 w-4" />
            Calculate
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
          >
            {copied ? (
              <Check aria-hidden="true" className="h-4 w-4 text-emerald-700" />
            ) : (
              <Copy aria-hidden="true" className="h-4 w-4" />
            )}
            {copied ? "Share link copied" : "Copy shareable link"}
          </button>
        </div>
      </form>

      {/* RESULTS ON CALCULATE CLICK */}
      <section
        aria-labelledby={`${id}-results`}
        aria-live="polite"
        className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 shadow-sm sm:p-6 lg:col-span-7"
      >
        <div className="mb-4 flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <h2
            id={`${id}-results`}
            className="flex items-center gap-2 text-lg font-bold text-slate-900"
          >
            <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-red-700" />
            Bags &amp; Concrete Needed
          </h2>
          {submittedResult?.ok && (
            <span className="rounded-full bg-red-100 px-2.5 py-0.5 font-mono text-xs font-bold text-red-800">
              Fill depth:{" "}
              {unit === "imperial"
                ? `${fmt(submittedResult.data.fillDepthIn, 1)} in`
                : `${fmt(submittedResult.data.fillDepthCm, 1)} cm`}
            </span>
          )}
        </div>

        {submittedResult === null ? (
          <div className="flex min-h-[260px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center">
            <Calculator
              aria-hidden="true"
              className="mb-2.5 h-8 w-8 text-slate-400"
            />
            <p className="text-sm font-bold text-slate-800">
              Enter your fence post details and click Calculate
            </p>
            <p className="mt-1 max-w-md text-xs leading-5 text-slate-500">
              Add hole diameter, hole depth, and number of posts on the left, then
              press <strong>Calculate</strong> to see 50 lb, 60 lb, and 80 lb bag
              counts and total concrete volume.
            </p>
          </div>
        ) : !submittedResult.ok ? (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          >
            <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{submittedResult.error}</span>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              {submittedResult.data.bags.map((b) => (
                <div
                  key={b.label}
                  className={`rounded-xl border p-4 text-center ${
                    b.weightLb === 80
                      ? "border-red-300 bg-red-50/80"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <p className="text-xs font-bold uppercase text-slate-600">
                    {b.label}
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-slate-950">
                    {b.perPost}{" "}
                    <span className="text-sm font-semibold">/ post</span>
                  </p>
                  <p className="mt-1 font-mono text-sm font-bold text-red-700">
                    {b.totalBags} total ({submittedResult.data.postCount} posts)
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Yield:{" "}
                    {unit === "imperial"
                      ? `${b.yieldCuFt} ft³`
                      : `${b.yieldCuM} m³`}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-slate-600">
                    {unit === "imperial"
                      ? `${fmt(b.totalWeightLb, 0)} lb`
                      : `${fmt(b.totalWeightKg, 0)} kg`}
                    {b.totalCost !== null ? ` · ${fmtCurrency(b.totalCost)}` : ""}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  Net Concrete per Post
                </p>
                <p className="mt-1 font-mono text-lg font-extrabold text-slate-900">
                  {unit === "imperial"
                    ? `${fmt(submittedResult.data.netBeforeWasteCuFt, 2)} ft³ before waste`
                    : `${fmt(submittedResult.data.netBeforeWasteCuFt * CU_FT_TO_CU_M, 4)} m³ before waste`}
                </p>
                <p className="mt-0.5 font-mono text-xs text-slate-600">
                  With {submittedResult.data.wastePct}% waste:{" "}
                  <strong>
                    {unit === "imperial"
                      ? `${fmt(submittedResult.data.netWithWasteCuFt, 2)} ft³`
                      : `${fmt(submittedResult.data.netWithWasteCuFt * CU_FT_TO_CU_M, 4)} m³`}
                  </strong>{" "}
                  (after subtracting {fmt(submittedResult.data.postVolCuFt, 2)} ft³ post)
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  Total Job Concrete ({submittedResult.data.postCount} posts)
                </p>
                <p className="mt-1 font-mono text-lg font-extrabold text-slate-900">
                  {unit === "imperial"
                    ? `${fmt(submittedResult.data.totalConcreteCuFt, 2)} ft³`
                    : `${fmt(submittedResult.data.totalConcreteCuM, 3)} m³`}
                </p>
                <p className="mt-0.5 font-mono text-xs text-slate-600">
                  {fmt(submittedResult.data.totalConcreteCuYd, 2)} cu yd ·{" "}
                  {fmt(submittedResult.data.totalConcreteCuM, 3)} m³
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
              <strong>Bags round up per post.</strong> A partial bag left over beats
              a short hole. Always check the bag label for yield—brand yields vary
              (standard planning yields: 50 lb = 0.375 ft³, 60 lb = 0.45 ft³, 80 lb
              = 0.60 ft³).
            </div>
          </div>
        )}
      </section>
    </div>
  );
}