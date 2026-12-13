// app/concrete/flow-fill-calculator/flow-fill-calculator-client.tsx
"use client";

import { useMemo, useState } from "react";
import { Calculator, RotateCcw } from "lucide-react";

type UnitSystem = "imperial" | "metric";
type ShapeMode = "trench" | "cylinder" | "volume";
type MixGrade = "excavatable" | "structural" | "lightweight";

interface Props {
  initialMode?: string;
  initialLength?: string;
  initialWidth?: string;
  initialDepth?: string;
  initialPipeDiameter?: string;
  initialTankDiameter?: string;
  initialVolume?: string;
  initialGrade?: string;
  initialWaste?: string;
  initialPrice?: string;
  initialUnit?: string;
  visual?: React.ReactNode;
}

const MIX_PRESETS: Record<
  MixGrade,
  { label: string; psi: string; lbPerCuFt: number; kgPerCuM: number }
> = {
  excavatable: {
    label: "Excavatable CLSM (50–150 PSI)",
    psi: "50–150 PSI",
    lbPerCuFt: 120,
    kgPerCuM: 1922,
  },
  structural: {
    label: "Structural Flow Fill (200–500 PSI)",
    psi: "200–500 PSI",
    lbPerCuFt: 130,
    kgPerCuM: 2082,
  },
  lightweight: {
    label: "Cellular / Lightweight (40–100 PSI)",
    psi: "40–100 PSI",
    lbPerCuFt: 65,
    kgPerCuM: 1041,
  },
};

function parseNum(val: string, fallback = 0): number {
  const n = Number(val);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}

export default function FlowFillCalculatorClient({
  initialMode,
  initialLength,
  initialWidth,
  initialDepth,
  initialPipeDiameter,
  initialTankDiameter,
  initialVolume,
  initialGrade,
  initialWaste,
  initialPrice,
  initialUnit,
  visual,
}: Props) {
  const [unit, setUnit] = useState<UnitSystem>(
    initialUnit === "metric" ? "metric" : "imperial",
  );
  const [mode, setMode] = useState<ShapeMode>(
    initialMode === "cylinder" || initialMode === "volume"
      ? initialMode
      : "trench",
  );
  const [grade, setGrade] = useState<MixGrade>(
    initialGrade === "structural" || initialGrade === "lightweight"
      ? initialGrade
      : "excavatable",
  );

  // Trench inputs
  const [length, setLength] = useState(initialLength || "50");
  const [width, setWidth] = useState(initialWidth || "2");
  const [depth, setDepth] = useState(initialDepth || "3");
  const [pipeDiameter, setPipeDiameter] = useState(initialPipeDiameter || "8");

  // Cylinder / tank inputs
  const [tankDiameter, setTankDiameter] = useState(initialTankDiameter || "6");

  // Known volume input
  const [knownVolume, setKnownVolume] = useState(initialVolume || "10");

  // Common inputs
  const [waste, setWaste] = useState(initialWaste || "5");
  const [pricePerUnit, setPricePerUnit] = useState(initialPrice || "135");

  const handleUnitChange = (nextUnit: UnitSystem) => {
    if (nextUnit === unit) return;
    setUnit(nextUnit);
    if (nextUnit === "metric") {
      setLength("15");
      setWidth("0.6");
      setDepth("1.0");
      setPipeDiameter("200");
      setTankDiameter("1.8");
      setKnownVolume("8");
      setPricePerUnit("175");
    } else {
      setLength("50");
      setWidth("2");
      setDepth("3");
      setPipeDiameter("8");
      setTankDiameter("6");
      setKnownVolume("10");
      setPricePerUnit("135");
    }
  };

  const handleReset = () => {
    setUnit("imperial");
    setMode("trench");
    setGrade("excavatable");
    setLength("50");
    setWidth("2");
    setDepth("3");
    setPipeDiameter("8");
    setTankDiameter("6");
    setKnownVolume("10");
    setWaste("5");
    setPricePerUnit("135");
  };

  const results = useMemo(() => {
    const l = parseNum(length);
    const w = parseNum(width);
    const d = parseNum(depth);
    const pipeD = parseNum(pipeDiameter);
    const tankD = parseNum(tankDiameter);
    const volDirect = parseNum(knownVolume);
    const wastePct = parseNum(waste);
    const unitPrice = parseNum(pricePerUnit);
    const preset = MIX_PRESETS[grade];

    let grossCuFt = 0;
    let pipeCuFt = 0;

    if (unit === "imperial") {
      if (mode === "trench") {
        grossCuFt = l * w * d;
        if (pipeD > 0 && l > 0) {
          const radiusFt = pipeD / 12 / 2;
          pipeCuFt = Math.PI * radiusFt * radiusFt * l;
        }
      } else if (mode === "cylinder") {
        const radiusFt = tankD / 2;
        grossCuFt = Math.PI * radiusFt * radiusFt * l;
      } else {
        grossCuFt = volDirect * 27;
      }
    } else {
      // metric -> convert to cu ft internally for unified metrics
      let grossCuM = 0;
      let pipeCuM = 0;
      if (mode === "trench") {
        grossCuM = l * w * d;
        if (pipeD > 0 && l > 0) {
          const radiusM = pipeD / 1000 / 2;
          pipeCuM = Math.PI * radiusM * radiusM * l;
        }
      } else if (mode === "cylinder") {
        const radiusM = tankD / 2;
        grossCuM = Math.PI * radiusM * radiusM * l;
      } else {
        grossCuM = volDirect;
      }
      grossCuFt = grossCuM * 35.3146667;
      pipeCuFt = pipeCuM * 35.3146667;
    }

    const netCuFt = Math.max(0, grossCuFt - pipeCuFt);
    const orderCuFt = netCuFt * (1 + wastePct / 100);
    const orderCuYd = orderCuFt / 27;
    const orderCuM = orderCuFt / 35.3146667;

    const totalLbs = orderCuFt * preset.lbPerCuFt;
    const totalShortTons = totalLbs / 2000;
    const totalKg = orderCuM * preset.kgPerCuM;
    const totalMetricTonnes = totalKg / 1000;

    const trucks10Yd = Math.ceil(orderCuYd / 10);
    const primaryOrderVol = unit === "imperial" ? orderCuYd : orderCuM;
    const estimatedCost = primaryOrderVol * unitPrice;

    return {
      grossCuYd: grossCuFt / 27,
      pipeCuYd: pipeCuFt / 27,
      netCuYd: netCuFt / 27,
      orderCuYd,
      orderCuM,
      orderCuFt,
      totalLbs,
      totalShortTons,
      totalKg,
      totalMetricTonnes,
      trucks10Yd,
      estimatedCost,
      hasPipeDeduction: mode === "trench" && pipeCuFt > 0,
    };
  }, [
    unit,
    mode,
    grade,
    length,
    width,
    depth,
    pipeDiameter,
    tankDiameter,
    knownVolume,
    waste,
    pricePerUnit,
  ]);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left Input Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-red-600" />
            <h2 className="text-base font-bold text-slate-900">
              Flow Fill Parameters
            </h2>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>

        {/* Unit Toggle */}
        <div className="mb-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => handleUnitChange("imperial")}
            className={`rounded-lg py-1.5 text-xs font-bold transition ${
              unit === "imperial"
                ? "bg-white text-red-700 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Imperial (ft / yd³)
          </button>
          <button
            type="button"
            onClick={() => handleUnitChange("metric")}
            className={`rounded-lg py-1.5 text-xs font-bold transition ${
              unit === "metric"
                ? "bg-white text-red-700 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Metric (m / m³)
          </button>
        </div>

        {/* Shape / Application Mode */}
        <div className="mb-4">
          <label className="mb-1.5 block text-xs font-bold text-slate-700">
            Fill Application
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { id: "trench", label: "Trench" },
              { id: "cylinder", label: "Tank / Pipe" },
              { id: "volume", label: "Known Vol" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setMode(item.id as ShapeMode)}
                className={`rounded-lg border px-2 py-2 text-xs font-semibold transition ${
                  mode === item.id
                    ? "border-red-600 bg-red-50 text-red-700"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Inputs */}
        {mode === "trench" && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Trench Length ({unit === "imperial" ? "ft" : "m"})
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-red-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Trench Width ({unit === "imperial" ? "ft" : "m"})
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-red-600 focus:outline-none"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Fill Depth ({unit === "imperial" ? "ft" : "m"})
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={depth}
                  onChange={(e) => setDepth(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-red-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Pipe OD Deduct ({unit === "imperial" ? "in" : "mm"})
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={pipeDiameter}
                  onChange={(e) => setPipeDiameter(e.target.value)}
                  placeholder="0 if none"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-red-600 focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {mode === "cylinder" && (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Tank / Culvert Ø ({unit === "imperial" ? "ft" : "m"})
              </label>
              <input
                type="number"
                min="0"
                step="any"
                value={tankDiameter}
                onChange={(e) => setTankDiameter(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-red-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Length / Height ({unit === "imperial" ? "ft" : "m"})
              </label>
              <input
                type="number"
                min="0"
                step="any"
                value={length}
                onChange={(e) => setLength(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-red-600 focus:outline-none"
              />
            </div>
          </div>
        )}

        {mode === "volume" && (
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Net Volume ({unit === "imperial" ? "yd³" : "m³"})
            </label>
            <input
              type="number"
              min="0"
              step="any"
              value={knownVolume}
              onChange={(e) => setKnownVolume(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-red-600 focus:outline-none"
            />
          </div>
        )}

        {/* Mix Strength Grade */}
        <div className="mt-4">
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Flowable Fill Mix Grade
          </label>
          <select
            value={grade}
            onChange={(e) => setGrade(e.target.value as MixGrade)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-red-600 focus:outline-none"
          >
            {Object.entries(MIX_PRESETS).map(([key, item]) => (
              <option key={key} value={key}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        {/* Waste & Price */}
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Waste / Over-Ex (%)
            </label>
            <input
              type="number"
              min="0"
              max="50"
              step="1"
              value={waste}
              onChange={(e) => setWaste(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-red-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Price ({unit === "imperial" ? "$ / yd³" : "$ / m³"})
            </label>
            <input
              type="number"
              min="0"
              step="any"
              value={pricePerUnit}
              onChange={(e) => setPricePerUnit(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-900 focus:border-red-600 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Right Results + Visual */}
      <div className="space-y-5 lg:col-span-7">
        <div className="rounded-2xl border border-red-200 bg-gradient-to-br from-red-50/80 to-white p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-red-700">
            Estimated Flowable Fill Order
          </p>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <p className="text-4xl font-extrabold tracking-tight text-slate-950">
              {unit === "imperial"
                ? `${results.orderCuYd.toFixed(2)} yd³`
                : `${results.orderCuM.toFixed(2)} m³`}
            </p>
            <p className="text-sm font-semibold text-slate-600">
              (
              {unit === "imperial"
                ? `${results.orderCuM.toFixed(2)} m³ · ${results.orderCuFt.toFixed(1)} ft³`
                : `${results.orderCuYd.toFixed(2)} yd³ · ${results.orderCuFt.toFixed(1)} ft³`}
              )
            </p>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <p className="text-xs font-medium text-slate-500">
                Estimated Weight
              </p>
              <p className="mt-0.5 text-lg font-bold text-slate-900">
                {unit === "imperial"
                  ? `${results.totalShortTons.toFixed(2)} tons`
                  : `${results.totalMetricTonnes.toFixed(2)} tonnes`}
              </p>
              <p className="text-[11px] text-slate-500">
                {unit === "imperial"
                  ? `${Math.round(results.totalLbs).toLocaleString()} lbs`
                  : `${Math.round(results.totalKg).toLocaleString()} kg`}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <p className="text-xs font-medium text-slate-500">
                Ready-Mix Cost
              </p>
              <p className="mt-0.5 text-lg font-bold text-slate-900">
                ${results.estimatedCost.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>
              <p className="text-[11px] text-slate-500">
                Material only (excl. short-load)
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <p className="text-xs font-medium text-slate-500">
                10 yd³ Mixer Trucks
              </p>
              <p className="mt-0.5 text-lg font-bold text-slate-900">
                {results.trucks10Yd} {results.trucks10Yd === 1 ? "truck" : "trucks"}
              </p>
              <p className="text-[11px] text-slate-500">
                {MIX_PRESETS[grade].psi}
              </p>
            </div>
          </div>

          {results.hasPipeDeduction && (
            <p className="mt-3 text-xs text-slate-600">
              <strong>Pipe deduction applied:</strong> Gross trench{" "}
              {results.grossCuYd.toFixed(2)} yd³ − Pipe{" "}
              {results.pipeCuYd.toFixed(2)} yd³ = Net{" "}
              {results.netCuYd.toFixed(2)} yd³ (before {waste || 0}% waste).
            </p>
          )}
        </div>

        {visual}
      </div>
    </div>
  );
}