// app/concrete/rebar-calculator/rebar-calculator-client.tsx
"use client";

import { useState } from "react";
import { Box, Calculator, Grid3x3, RotateCcw } from "lucide-react";

type UnitSystem = "imperial" | "metric";
type BarSizeKey = "#3" | "#4" | "#5" | "#6";

interface Props {
  visual?: React.ReactNode;
}

interface BarSpec {
  label: string;
  metricLabel: string;
  lbPerFt: number;
  kgPerM: number;
  lapIn40d: number;
  lapMm40d: number;
  defaultPrice20ft: number;
}

interface RebarResults {
  unitSystem: UnitSystem;
  areaSqFt: number;
  areaSqM: number;
  barsRunningLength: number;
  barsRunningWidth: number;
  rawLinearFt: number;
  rawLinearM: number;
  orderLinearFt: number;
  orderLinearM: number;
  sticksToBuy: number;
  totalWeightLb: number;
  totalWeightTons: number;
  totalWeightKg: number;
  chairsNeeded: number;
  tieWireRolls: number;
  rebarMaterialCost: number;
  lapIn40d: number;
  lapMm40d: number;
  spacingWarning: boolean;
  matCount: number;
  usedBarSize: BarSizeKey;
  usedStickLenFt: number;
  usedWaste: string;
}

const BAR_SPECS: Record<BarSizeKey, BarSpec> = {
  "#3": {
    label: "#3 (3/8 in)",
    metricLabel: "#3 (10 mm)",
    lbPerFt: 0.376,
    kgPerM: 0.56,
    lapIn40d: 15,
    lapMm40d: 380,
    defaultPrice20ft: 8,
  },
  "#4": {
    label: "#4 (1/2 in)",
    metricLabel: "#4 (13 mm)",
    lbPerFt: 0.668,
    kgPerM: 0.994,
    lapIn40d: 20,
    lapMm40d: 510,
    defaultPrice20ft: 13,
  },
  "#5": {
    label: "#5 (5/8 in)",
    metricLabel: "#5 (16 mm)",
    lbPerFt: 1.043,
    kgPerM: 1.552,
    lapIn40d: 25,
    lapMm40d: 635,
    defaultPrice20ft: 20,
  },
  "#6": {
    label: "#6 (3/4 in)",
    metricLabel: "#6 (19 mm)",
    lbPerFt: 1.502,
    kgPerM: 2.235,
    lapIn40d: 30,
    lapMm40d: 760,
    defaultPrice20ft: 29,
  },
};

export default function RebarCalculatorClient({ visual }: Props) {
  const [unitSystem, setUnitSystem] = useState<UnitSystem>("imperial");
  const [mats, setMats] = useState<"1" | "2">("1");
  const [lengthInput, setLengthInput] = useState("");
  const [widthInput, setWidthInput] = useState("");
  const [barSize, setBarSize] = useState<BarSizeKey>("#4");
  const [spacingIn, setSpacingIn] = useState("12");
  const [coverInput, setCoverInput] = useState("2");
  const [stickLengthFt, setStickLengthFt] = useState("20");
  const [wastePct, setWastePct] = useState("10");
  const [pricePerStick, setPricePerStick] = useState("13");

  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<RebarResults | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleUnitChange = (next: UnitSystem) => {
    if (next === unitSystem) return;
    setUnitSystem(next);
    setLengthInput("");
    setWidthInput("");
    setCoverInput(next === "imperial" ? "2" : "50");
    setError(null);
    setResults(null);
  };

  const handleBarSizeChange = (next: BarSizeKey) => {
    setBarSize(next);
    const mult = stickLengthFt === "10" ? 0.5 : 1;
    setPricePerStick(
      (BAR_SPECS[next].defaultPrice20ft * mult).toFixed(2).replace(/\.00$/, ""),
    );
  };

  const handleStickLengthChange = (nextLen: string) => {
    setStickLengthFt(nextLen);
    const mult = nextLen === "10" ? 0.5 : 1;
    setPricePerStick(
      (BAR_SPECS[barSize].defaultPrice20ft * mult)
        .toFixed(2)
        .replace(/\.00$/, ""),
    );
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const rawL = parseFloat(lengthInput);
    const rawW = parseFloat(widthInput);

    if (
      !lengthInput.trim() ||
      !widthInput.trim() ||
      isNaN(rawL) ||
      isNaN(rawW) ||
      rawL <= 0 ||
      rawW <= 0
    ) {
      setError(
        unitSystem === "imperial"
          ? "Please enter valid positive numbers for slab length (ft) and width (ft)."
          : "Please enter valid positive numbers for slab length (m) and width (m).",
      );
      setResults(null);
      return;
    }

    setError(null);

    const L_ft = unitSystem === "imperial" ? rawL : rawL * 3.28084;
    const W_ft = unitSystem === "imperial" ? rawW : rawW * 3.28084;
    const coverIn =
      unitSystem === "imperial"
        ? Math.max(0, parseFloat(coverInput) || 0)
        : Math.max(0, (parseFloat(coverInput) || 0) / 25.4);

    const spacing = Math.max(1, parseFloat(spacingIn) || 12);
    const stickLenFt = Math.max(1, parseFloat(stickLengthFt) || 20);
    const matCount = mats === "2" ? 2 : 1;
    const waste = Math.max(0, parseFloat(wastePct) || 0);
    const stickCost = Math.max(0, parseFloat(pricePerStick) || 0);
    const spec = BAR_SPECS[barSize];

    const areaSqFt = L_ft * W_ft;
    const areaSqM = areaSqFt * 0.092903;
    const clearLenIn = Math.max(0, L_ft * 12 - 2 * coverIn);
    const clearWidIn = Math.max(0, W_ft * 12 - 2 * coverIn);

    const barsRunningLength =
      clearWidIn > 0 ? Math.floor(clearWidIn / spacing) + 1 : 0;
    const barsRunningWidth =
      clearLenIn > 0 ? Math.floor(clearLenIn / spacing) + 1 : 0;

    const clearLenFt = clearLenIn / 12;
    const clearWidFt = clearWidIn / 12;

    const rawLinearFt =
      (barsRunningLength * clearLenFt + barsRunningWidth * clearWidFt) * matCount;
    const orderLinearFt = rawLinearFt * (1 + waste / 100);
    const rawLinearM = rawLinearFt * 0.3048;
    const orderLinearM = orderLinearFt * 0.3048;

    const sticksToBuy =
      orderLinearFt > 0 ? Math.ceil(orderLinearFt / stickLenFt) : 0;
    const totalWeightLb = sticksToBuy * stickLenFt * spec.lbPerFt;
    const totalWeightTons = totalWeightLb / 2000;
    const totalWeightKg = totalWeightLb * 0.453592;

    const chairsNeeded =
      areaSqFt > 0 ? Math.ceil((areaSqFt / 16) * matCount) : 0;
    const tieWireRolls =
      rawLinearFt > 0
        ? Math.max(1, Math.ceil((barsRunningLength * barsRunningWidth * matCount) / 400))
        : 0;
    const rebarMaterialCost = sticksToBuy * stickCost;

    setResults({
      unitSystem,
      areaSqFt,
      areaSqM,
      barsRunningLength,
      barsRunningWidth,
      rawLinearFt,
      rawLinearM,
      orderLinearFt,
      orderLinearM,
      sticksToBuy,
      totalWeightLb,
      totalWeightTons,
      totalWeightKg,
      chairsNeeded,
      tieWireRolls,
      rebarMaterialCost,
      lapIn40d: spec.lapIn40d,
      lapMm40d: spec.lapMm40d,
      spacingWarning: spacing > 18,
      matCount,
      usedBarSize: barSize,
      usedStickLenFt: stickLenFt,
      usedWaste: wastePct || "0",
    });
  };

  const resetAll = () => {
    setMats("1");
    setLengthInput("");
    setWidthInput("");
    setBarSize("#4");
    setSpacingIn("12");
    setCoverInput(unitSystem === "imperial" ? "2" : "50");
    setStickLengthFt("20");
    setWastePct("10");
    setPricePerStick("13");
    setError(null);
    setResults(null);
  };

  const fmt = (n: number, d = 0) =>
    n.toLocaleString("en-US", {
      minimumFractionDigits: d,
      maximumFractionDigits: d,
    });

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* LEFT CARD: INPUTS */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Grid3x3 className="h-4 w-4 text-red-700" aria-hidden="true" />
              <h2 className="text-base font-bold text-slate-950">
                Rebar Calculator Inputs
              </h2>
            </div>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 transition hover:text-red-700"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>

          <form onSubmit={handleCalculate} className="space-y-4">
            {/* Measurement System Toggle */}
            <div>
              <p className="mb-1.5 text-xs font-semibold text-slate-700">
                Measurement system
              </p>
              <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => handleUnitChange("imperial")}
                  className={`rounded-lg py-2 text-xs font-semibold transition ${
                    unitSystem === "imperial"
                      ? "bg-white text-red-700 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Imperial (ft)
                </button>
                <button
                  type="button"
                  onClick={() => handleUnitChange("metric")}
                  className={`rounded-lg py-2 text-xs font-semibold transition ${
                    unitSystem === "metric"
                      ? "bg-white text-red-700 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Metric (m)
                </button>
              </div>
            </div>

            {/* Mat Layers Pills */}
            <div>
              <p className="mb-1.5 text-xs font-semibold text-slate-700">
                Mat configuration
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setMats("1")}
                  className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                    mats === "1"
                      ? "border-red-600 bg-red-50/40 text-red-700"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }`}
                >
                  Single mat
                </button>
                <button
                  type="button"
                  onClick={() => setMats("2")}
                  className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                    mats === "2"
                      ? "border-red-600 bg-red-50/40 text-red-700"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }`}
                >
                  Double mat
                </button>
              </div>
              <p className="mt-1.5 text-[11px] leading-4 text-slate-500">
                Single mat fits standard residential slabs and driveways. Double mat adds top and bottom layers for structural loads.
              </p>
            </div>

            {/* Dimensions */}
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-slate-700">
                  Length ({unitSystem === "imperial" ? "ft" : "m"})
                </span>
                <input
                  type="number"
                  min="0.5"
                  step="any"
                  placeholder={unitSystem === "imperial" ? "e.g. 20" : "e.g. 6"}
                  value={lengthInput}
                  onChange={(e) => setLengthInput(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-100"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-slate-700">
                  Width ({unitSystem === "imperial" ? "ft" : "m"})
                </span>
                <input
                  type="number"
                  min="0.5"
                  step="any"
                  placeholder={unitSystem === "imperial" ? "e.g. 20" : "e.g. 6"}
                  value={widthInput}
                  onChange={(e) => setWidthInput(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-100"
                />
              </label>
            </div>

            {/* Rebar Size */}
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-slate-700">
                Rebar size (ASTM A615)
              </span>
              <select
                value={barSize}
                onChange={(e) => handleBarSizeChange(e.target.value as BarSizeKey)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-100"
              >
                {(Object.keys(BAR_SPECS) as BarSizeKey[]).map((key) => (
                  <option key={key} value={key}>
                    {unitSystem === "imperial"
                      ? `${BAR_SPECS[key].label} - ${BAR_SPECS[key].lbPerFt} lb/ft`
                      : `${BAR_SPECS[key].metricLabel} - ${BAR_SPECS[key].kgPerM} kg/m`}
                  </option>
                ))}
              </select>
            </label>

            {/* Grid Spacing */}
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-slate-700">
                Grid spacing (on center)
              </span>
              <select
                value={spacingIn}
                onChange={(e) => setSpacingIn(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-100"
              >
                <option value="12">
                  {unitSystem === "imperial"
                    ? "12 in o.c. (standard slab / driveway)"
                    : "300 mm / 12 in o.c. (standard slab)"}
                </option>
                <option value="16">
                  {unitSystem === "imperial"
                    ? "16 in o.c. (medium duty)"
                    : "400 mm / 16 in o.c. (medium duty)"}
                </option>
                <option value="18">
                  {unitSystem === "imperial"
                    ? "18 in o.c. (max ACI 318 spacing)"
                    : "450 mm / 18 in o.c. (max spacing)"}
                </option>
                <option value="24">
                  {unitSystem === "imperial"
                    ? "24 in o.c. (light duty only)"
                    : "600 mm / 24 in o.c. (light duty)"}
                </option>
              </select>
            </label>

          <div className="pt-1">
            <button
              type="button"
              onClick={() => setShowAdvanced((prev) => !prev)}
              aria-expanded={showAdvanced}
              className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <span>Advanced options (edge cover, stick length, waste, price)</span>
              <span className="text-slate-500">{showAdvanced ? "Hide -" : "Show +"}</span>
            </button>
          </div>

          {showAdvanced && (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
            {/* Cover + Stick Length */}
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-slate-700">
                  Edge cover ({unitSystem === "imperial" ? "in" : "mm"})
                </span>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={coverInput}
                  onChange={(e) => setCoverInput(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-100"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-slate-700">
                  Stock stick length
                </span>
                <select
                  value={stickLengthFt}
                  onChange={(e) => handleStickLengthChange(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-100"
                >
                  <option value="20">20 ft sticks</option>
                  <option value="10">10 ft sticks</option>
                </select>
              </label>
            </div>
            <p className="-mt-2 text-[11px] leading-4 text-slate-500">
              Typical cover: 2 in (50 mm) inside forms, 3 in (75 mm) cast against soil.
            </p>

            {/* Waste + Price */}
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-slate-700">
                  Waste &amp; laps (%)
                </span>
                <input
                  type="number"
                  min="0"
                  max="30"
                  step="1"
                  value={wastePct}
                  onChange={(e) => setWastePct(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-100"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-slate-700">
                  Price / stick (USD)
                </span>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={pricePerStick}
                  onChange={(e) => setPricePerStick(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-100"
                />
              </label>
            </div>
            <p className="-mt-2 text-[11px] leading-4 text-slate-500">
              10% covers typical cuts and 40d lap splices. Adjust stick price to match your local supplier quote.
            </p>

            </div>
          )}
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            >
              <Calculator className="h-4 w-4" aria-hidden="true" />
              Calculate Rebar
            </button>
          </form>
        </div>

        {/* RIGHT CARD: RESULTS */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7 sm:p-6">
          <div className="mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
            <Calculator className="h-4 w-4 text-red-700" aria-hidden="true" />
            <h2 className="text-base font-bold text-slate-950">
              Rebar Estimate Results
            </h2>
          </div>

          {!results ? (
            <div className="flex min-h-[340px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/40 px-6 py-12 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-400">
                <Box className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="text-sm font-bold text-slate-900">
                Your rebar estimate will appear here
              </p>
              <p className="mt-1.5 max-w-sm text-xs leading-5 text-slate-500">
                Choose a mat type, enter slab dimensions, and select bar size and spacing to calculate sticks, linear feet, steel weight, and chairs.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Hero Takeoff Card */}
              <div className="rounded-xl border border-red-100 bg-red-50/50 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-red-700">
                  Recommended Material Order
                </p>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-slate-950">
                    {fmt(results.sticksToBuy)}
                  </span>
                  <span className="text-sm font-semibold text-slate-700">
                    sticks ({results.usedStickLenFt} ft each, {results.usedBarSize})
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Slab area:{" "}
                  <strong>
                    {results.unitSystem === "imperial"
                      ? `${fmt(results.areaSqFt)} sq ft`
                      : `${fmt(results.areaSqM, 1)} sq m`}
                  </strong>{" "}
                  &middot; Est. rebar cost:{" "}
                  <strong>${fmt(results.rebarMaterialCost)}</strong>
                </p>
              </div>

              {results.spacingWarning && (
                <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
                  <strong>Heads up:</strong> Spacing above 18 in (450 mm) exceeds typical ACI 318 crack-control guidelines for slabs.
                </div>
              )}

              {/* Quick Summary KPI Row */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <p className="text-[11px] font-semibold text-slate-500">Order Length</p>
                  <p className="mt-1 font-mono text-sm font-bold text-slate-950">
                    {results.unitSystem === "imperial"
                      ? `${fmt(results.orderLinearFt, 0)} ft`
                      : `${fmt(results.orderLinearM, 1)} m`}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <p className="text-[11px] font-semibold text-slate-500">Steel Weight</p>
                  <p className="mt-1 font-mono text-sm font-bold text-slate-950">
                    {results.unitSystem === "imperial"
                      ? `${fmt(results.totalWeightLb)} lb`
                      : `${fmt(results.totalWeightKg)} kg`}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <p className="text-[11px] font-semibold text-slate-500">Rebar Chairs</p>
                  <p className="mt-1 font-mono text-sm font-bold text-slate-950">
                    {fmt(results.chairsNeeded)} pcs
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <p className="text-[11px] font-semibold text-slate-500">Tie Wire</p>
                  <p className="mt-1 font-mono text-sm font-bold text-slate-950">
                    {fmt(results.tieWireRolls)} roll(s)
                  </p>
                </div>
              </div>

              {/* Detailed Takeoff Breakdown */}
              <div className="rounded-xl border border-slate-200 p-4">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Full Takeoff Breakdown
                </p>
                <dl className="space-y-2.5 text-sm">
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Bars each way ({results.matCount === 2 ? "per mat" : "total"})
                    </dt>
                    <dd className="font-mono font-semibold text-slate-900">
                      {results.barsRunningLength} x {results.barsRunningWidth}
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Raw linear length</dt>
                    <dd className="font-mono font-semibold text-slate-900">
                      {results.unitSystem === "imperial"
                        ? `${fmt(results.rawLinearFt, 1)} ft`
                        : `${fmt(results.rawLinearM, 1)} m`}
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">
                      Total with +{results.usedWaste}% waste &amp; laps
                    </dt>
                    <dd className="font-mono font-semibold text-slate-900">
                      {results.unitSystem === "imperial"
                        ? `${fmt(results.orderLinearFt, 1)} ft`
                        : `${fmt(results.orderLinearM, 1)} m`}
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Total weight (US short tons)</dt>
                    <dd className="font-mono font-semibold text-slate-900">
                      {fmt(results.totalWeightLb)} lb ({fmt(results.totalWeightTons, 2)} tons)
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-600">
                      Min. 40d lap splice ({results.usedBarSize})
                    </dt>
                    <dd className="font-mono font-semibold text-slate-900">
                      {results.unitSystem === "imperial"
                        ? `${results.lapIn40d} in`
                        : `${results.lapMm40d} mm (${results.lapIn40d} in)`}
                    </dd>
                  </div>
                </dl>
              </div>

              <p className="text-[11px] leading-4 text-slate-500">
                Quantity takeoff for planning only - not structural engineering design. Always verify bar size, spacing, and cover with local code or stamped plans.
              </p>
            </div>
          )}
        </div>
      </div>

      {visual}
    </div>
  );
}