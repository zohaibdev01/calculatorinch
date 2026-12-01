// app/concrete/concrete-volume-calculator/concrete-volume-calculator-client.tsx
"use client";

import { useId, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Box,
  Calculator,
  Check,
  CheckCircle2,
  Copy,
  RefreshCw,
} from "lucide-react";

type UnitSystem = "imperial" | "metric";

const SHAPES = {
  rectangular: { label: "Rectangular", hint: "Slab, footing, wall" },
  cylinder: { label: "Cylinder", hint: "Pier, column, post" },
  triangle: { label: "Triangle", hint: "Wedge, ramp, gable" },
  trapezoid: { label: "Trapezoid", hint: "Retaining wall" },
  stairs: { label: "Stairs", hint: "Solid wedge steps" },
  direct: { label: "Direct Vol", hint: "Known ft³ or m³" },
} as const;

type ShapeKey = keyof typeof SHAPES;

type Props = {
  initialShape: string;
  initialL: string;
  initialW: string;
  initialT: string;
  initialDia: string;
  initialH: string;
  initialB: string;
  initialLn: string;
  initialTw: string;
  initialBw: string;
  initialSt: string;
  initialTd: string;
  initialRh: string;
  initialSw: string;
  initialV: string;
  initialCount: string;
  initialWaste: string;
  initialUnit: string;
  visual?: ReactNode;
};

type Result = {
  volumePerUnitBase: number; // ft³ or m³
  netBase: number; // ft³ or m³
  totalBase: number; // ft³ or m³
  ft3: number;
  yd3: number;
  m3: number;
  liters: number;
  gallons: number;
  steps: string[];
};

const MAX_DIMENSION = 100000;
const MAX_COUNT = 500;
const FT3_PER_YD3 = 27;
const M3_PER_FT3 = 0.028316846592;
const FT3_PER_M3 = 1 / M3_PER_FT3;
const LITERS_PER_FT3 = 28.316846592;
const GAL_PER_FT3 = 7.4805194805;

function isShapeKey(val: string): val is ShapeKey {
  return Object.prototype.hasOwnProperty.call(SHAPES, val);
}

function parsePositive(raw: string, max = MAX_DIMENSION): number | null {
  if (!raw.trim()) return null;
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 && n <= max ? n : null;
}

function parseCount(raw: string, fallback = 1): number | null {
  if (!raw.trim()) return fallback;
  const n = Number(raw);
  return Number.isInteger(n) && n >= 1 && n <= MAX_COUNT ? n : null;
}

function parseWaste(raw: string): number | null {
  if (!raw.trim()) return 0;
  const n = Number(raw);
  return Number.isFinite(n) && n >= 0 && n <= 100 ? n : null;
}

function formatNumber(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return "—";
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
  }).format(value);
}

function convertDimension(value: string, factor: number): string {
  if (!value.trim()) return "";
  const n = Number(value);
  if (!Number.isFinite(n)) return "";
  return Number((n * factor).toFixed(4)).toString();
}

function calculateVolume(params: {
  shape: ShapeKey;
  l: string;
  w: string;
  t: string;
  dia: string;
  h: string;
  b: string;
  ln: string;
  tw: string;
  bw: string;
  st: string;
  td: string;
  rh: string;
  sw: string;
  v: string;
  count: string;
  waste: string;
  unit: UnitSystem;
}): { result: Result } | { error: string } {
  const { shape, unit } = params;
  const isImp = unit === "imperial";
  const lenUnit = isImp ? "ft" : "m";
  const smallUnit = isImp ? "in" : "cm";
  const smallDiv = isImp ? 12 : 100;
  const baseUnit = isImp ? "ft³" : "m³";

  const count = parseCount(params.count, 1);
  if (count === null) {
    return { error: `Quantity must be a whole number between 1 and ${MAX_COUNT}.` };
  }

  const waste = parseWaste(params.waste);
  if (waste === null) {
    return { error: "Waste allowance must be between 0% and 100%." };
  }

  let volOne = 0;
  const steps: string[] = [];

  if (shape === "rectangular") {
    const l = parsePositive(params.l);
    const w = parsePositive(params.w);
    const t = parsePositive(params.t);
    if (l === null || w === null || t === null) {
      return { error: "Enter valid length, width, and thickness greater than zero." };
    }
    const tBase = t / smallDiv;
    volOne = l * w * tBase;
    steps.push(
      `Thickness: ${formatNumber(t, 2)} ${smallUnit} ÷ ${smallDiv} = ${formatNumber(tBase, 4)} ${lenUnit}.`,
      `Volume per unit: ${formatNumber(l, 3)} × ${formatNumber(w, 3)} × ${formatNumber(tBase, 4)} = ${formatNumber(volOne, 3)} ${baseUnit}.`,
    );
  } else if (shape === "cylinder") {
    const dia = parsePositive(params.dia);
    const h = parsePositive(params.h);
    if (dia === null || h === null) {
      return { error: "Enter valid diameter and height greater than zero." };
    }
    const radiusBase = dia / 2 / smallDiv;
    volOne = Math.PI * radiusBase * radiusBase * h;
    steps.push(
      `Radius: (${formatNumber(dia, 2)} ${smallUnit} ÷ 2) ÷ ${smallDiv} = ${formatNumber(radiusBase, 4)} ${lenUnit}.`,
      `Volume per cylinder: π × ${formatNumber(radiusBase, 4)}² × ${formatNumber(h, 3)} = ${formatNumber(volOne, 3)} ${baseUnit}.`,
    );
  } else if (shape === "triangle") {
    const b = parsePositive(params.b);
    const h = parsePositive(params.h);
    const ln = parsePositive(params.ln);
    if (b === null || h === null || ln === null) {
      return { error: "Enter valid base, height, and length greater than zero." };
    }
    volOne = 0.5 * b * h * ln;
    steps.push(
      `Volume per triangular prism: 0.5 × ${formatNumber(b, 3)} × ${formatNumber(h, 3)} × ${formatNumber(ln, 3)} = ${formatNumber(volOne, 3)} ${baseUnit}.`,
    );
  } else if (shape === "trapezoid") {
    const tw = parsePositive(params.tw);
    const bw = parsePositive(params.bw);
    const h = parsePositive(params.h);
    const ln = parsePositive(params.ln);
    if (tw === null || bw === null || h === null || ln === null) {
      return {
        error: "Enter valid top width, bottom width, height, and length greater than zero.",
      };
    }
    volOne = 0.5 * (tw + bw) * h * ln;
    steps.push(
      `Volume per trapezoidal prism: 0.5 × (${formatNumber(tw, 3)} + ${formatNumber(bw, 3)}) × ${formatNumber(h, 3)} × ${formatNumber(ln, 3)} = ${formatNumber(volOne, 3)} ${baseUnit}.`,
    );
  } else if (shape === "stairs") {
    const st = parseCount(params.st, 0);
    const td = parsePositive(params.td);
    const rh = parsePositive(params.rh);
    const sw = parsePositive(params.sw);
    if (st === null || st < 1 || td === null || rh === null || sw === null) {
      return {
        error: "Enter valid number of steps (1–500), tread depth, riser height, and stair width.",
      };
    }
    const runBase = (st * td) / smallDiv;
    const riseBase = (st * rh) / smallDiv;
    volOne = 0.5 * runBase * riseBase * sw;
    steps.push(
      `Total run: ${st} × ${formatNumber(td, 2)} ${smallUnit} = ${formatNumber(runBase, 3)} ${lenUnit}; Total rise: ${st} × ${formatNumber(rh, 2)} ${smallUnit} = ${formatNumber(riseBase, 3)} ${lenUnit}.`,
      `Solid stair wedge volume: 0.5 × ${formatNumber(runBase, 3)} × ${formatNumber(riseBase, 3)} × ${formatNumber(sw, 3)} = ${formatNumber(volOne, 3)} ${baseUnit}.`,
    );
  } else {
    const v = parsePositive(params.v, 10000000);
    if (v === null) {
      return { error: `Enter a direct volume greater than zero (${baseUnit}).` };
    }
    volOne = v;
    steps.push(`Direct input volume per item: ${formatNumber(volOne, 3)} ${baseUnit}.`);
  }

  if (!Number.isFinite(volOne) || volOne <= 0) {
    return { error: "Dimensions are too large to calculate safely." };
  }

  const netBase = volOne * count;
  const totalBase = netBase * (1 + waste / 100);

  const ft3 = isImp ? totalBase : totalBase * FT3_PER_M3;
  const yd3 = ft3 / FT3_PER_YD3;
  const m3 = isImp ? totalBase * M3_PER_FT3 : totalBase;
  const liters = m3 * 1000;
  const gallons = ft3 * GAL_PER_FT3;

  if (count > 1) {
    steps.push(
      `Net volume for ${count} identical units: ${formatNumber(volOne, 3)} × ${count} = ${formatNumber(netBase, 3)} ${baseUnit}.`,
    );
  }
  steps.push(
    `With ${waste}% waste: ${formatNumber(netBase, 3)} × ${(1 + waste / 100).toFixed(2)} = ${formatNumber(totalBase, 3)} ${baseUnit}.`,
    `Multi-unit conversions: ${formatNumber(ft3, 2)} ft³ | ${formatNumber(yd3, 3)} yd³ | ${formatNumber(m3, 3)} m³ | ${formatNumber(liters, 1)} L | ${formatNumber(gallons, 1)} US gal.`,
  );

  return {
    result: {
      volumePerUnitBase: volOne,
      netBase,
      totalBase,
      ft3,
      yd3,
      m3,
      liters,
      gallons,
      steps,
    },
  };
}

export default function ConcreteVolumeCalculatorClient({
  initialShape,
  initialL,
  initialW,
  initialT,
  initialDia,
  initialH,
  initialB,
  initialLn,
  initialTw,
  initialBw,
  initialSt,
  initialTd,
  initialRh,
  initialSw,
  initialV,
  initialCount,
  initialWaste,
  initialUnit,
  visual,
}: Props) {
  const id = useId();
  const pathname = usePathname();
  const router = useRouter();

  const initUnitTyped: UnitSystem =
    initialUnit === "metric" ? "metric" : "imperial";
  const initShapeTyped: ShapeKey = isShapeKey(initialShape)
    ? initialShape
    : "rectangular";

  const [shape, setShape] = useState<ShapeKey>(initShapeTyped);
  const [unit, setUnit] = useState<UnitSystem>(initUnitTyped);

  // Shape dimensions
  const [l, setL] = useState(initialL);
  const [w, setW] = useState(initialW);
  const [t, setT] = useState(initialT);
  const [dia, setDia] = useState(initialDia);
  const [h, setH] = useState(initialH);
  const [b, setB] = useState(initialB);
  const [ln, setLn] = useState(initialLn);
  const [tw, setTw] = useState(initialTw);
  const [bw, setBw] = useState(initialBw);
  const [st, setSt] = useState(initialSt);
  const [td, setTd] = useState(initialTd);
  const [rh, setRh] = useState(initialRh);
  const [sw, setSw] = useState(initialSw);
  const [v, setV] = useState(initialV);

  const [count, setCount] = useState(initialCount || "1");
  const [waste, setWaste] = useState(initialWaste || "10");

  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const initialCalc = useMemo(() => {
    const attempt = calculateVolume({
      shape: initShapeTyped,
      l: initialL,
      w: initialW,
      t: initialT,
      dia: initialDia,
      h: initialH,
      b: initialB,
      ln: initialLn,
      tw: initialTw,
      bw: initialBw,
      st: initialSt,
      td: initialTd,
      rh: initialRh,
      sw: initialSw,
      v: initialV,
      count: initialCount || "1",
      waste: initialWaste || "10",
      unit: initUnitTyped,
    });
    return "result" in attempt ? attempt.result : null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [hasCalculated, setHasCalculated] = useState(Boolean(initialCalc));
  const displayedResult = result ?? (hasCalculated ? initialCalc : null);

  function clearComputed() {
    setResult(null);
    setHasCalculated(false);
    setError("");
    setCopied(false);
  }

  function createShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("shape", shape);
    if (shape === "rectangular") {
      if (l.trim()) url.searchParams.set("l", l.trim());
      if (w.trim()) url.searchParams.set("w", w.trim());
      if (t.trim()) url.searchParams.set("t", t.trim());
    } else if (shape === "cylinder") {
      if (dia.trim()) url.searchParams.set("dia", dia.trim());
      if (h.trim()) url.searchParams.set("h", h.trim());
    } else if (shape === "triangle") {
      if (b.trim()) url.searchParams.set("b", b.trim());
      if (h.trim()) url.searchParams.set("h", h.trim());
      if (ln.trim()) url.searchParams.set("ln", ln.trim());
    } else if (shape === "trapezoid") {
      if (tw.trim()) url.searchParams.set("tw", tw.trim());
      if (bw.trim()) url.searchParams.set("bw", bw.trim());
      if (h.trim()) url.searchParams.set("h", h.trim());
      if (ln.trim()) url.searchParams.set("ln", ln.trim());
    } else if (shape === "stairs") {
      if (st.trim()) url.searchParams.set("st", st.trim());
      if (td.trim()) url.searchParams.set("td", td.trim());
      if (rh.trim()) url.searchParams.set("rh", rh.trim());
      if (sw.trim()) url.searchParams.set("sw", sw.trim());
    } else if (shape === "direct") {
      if (v.trim()) url.searchParams.set("v", v.trim());
    }
    url.searchParams.set("n", count.trim() || "1");
    url.searchParams.set("waste", waste.trim() || "0");
    url.searchParams.set("u", unit);
    return url;
  }

  function syncUrl() {
    const url = createShareUrl();
    router.replace(`${pathname}${url.search}`, { scroll: false });
  }

  function handleCalculate(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const attempt = calculateVolume({
      shape,
      l,
      w,
      t,
      dia,
      h,
      b,
      ln,
      tw,
      bw,
      st,
      td,
      rh,
      sw,
      v,
      count,
      waste,
      unit,
    });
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
    setShape("rectangular");
    setL("");
    setW("");
    setT("");
    setDia("");
    setH("");
    setB("");
    setLn("");
    setTw("");
    setBw("");
    setSt("");
    setTd("");
    setRh("");
    setSw("");
    setV("");
    setCount("1");
    setWaste("10");
    clearComputed();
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
      setError("Clipboard access was blocked by your browser.");
    }
  }

  function handleUnitChange(nextUnit: UnitSystem) {
    if (nextUnit === unit) return;
    const lenFactor = unit === "imperial" ? 0.3048 : 1 / 0.3048;
    const smallFactor = unit === "imperial" ? 2.54 : 1 / 2.54;
    const volFactor = unit === "imperial" ? M3_PER_FT3 : FT3_PER_M3;

    setL((c) => convertDimension(c, lenFactor));
    setW((c) => convertDimension(c, lenFactor));
    setH((c) => convertDimension(c, lenFactor));
    setB((c) => convertDimension(c, lenFactor));
    setLn((c) => convertDimension(c, lenFactor));
    setTw((c) => convertDimension(c, lenFactor));
    setBw((c) => convertDimension(c, lenFactor));
    setSw((c) => convertDimension(c, lenFactor));

    setT((c) => convertDimension(c, smallFactor));
    setDia((c) => convertDimension(c, smallFactor));
    setTd((c) => convertDimension(c, smallFactor));
    setRh((c) => convertDimension(c, smallFactor));

    setV((c) => convertDimension(c, volFactor));

    setUnit(nextUnit);
    clearComputed();
  }

  const isImp = unit === "imperial";
  const lenLabel = isImp ? "ft" : "m";
  const smallLabel = isImp ? "in" : "cm";
  const baseVolLabel = isImp ? "ft³" : "m³";

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-100";

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* INPUTS */}
      <section
        aria-labelledby={`${id}-inputs`}
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:col-span-5"
      >
        <div className="mb-5 flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <h2
            id={`${id}-inputs`}
            className="flex items-center gap-2 text-lg font-bold text-slate-900"
          >
            <Box aria-hidden="true" className="h-5 w-5 text-red-700" />
            Volume Calculator Inputs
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
          {/* Unit Toggle */}
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-slate-800">
              Measurement system
            </legend>
            <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
              {(["imperial", "metric"] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  aria-pressed={unit === opt}
                  onClick={() => handleUnitChange(opt)}
                  className={`flex-1 rounded-md py-2 text-sm font-semibold ${
                    unit === opt
                      ? "bg-white text-red-700 shadow-sm"
                      : "text-slate-600"
                  }`}
                >
                  {opt === "imperial" ? "Imperial (ft / in)" : "Metric (m / cm)"}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Shape Selector */}
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-slate-800">
              Concrete pour shape
            </legend>
            <div className="grid grid-cols-3 gap-1.5">
              {(Object.keys(SHAPES) as ShapeKey[]).map((key) => {
                const item = SHAPES[key];
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={shape === key}
                    onClick={() => {
                      setShape(key);
                      clearComputed();
                    }}
                    className={`rounded-lg border px-2 py-2 text-center transition ${
                      shape === key
                        ? "border-red-500 bg-red-50 text-red-800"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <div className="text-xs font-bold">{item.label}</div>
                    <div className="mt-0.5 text-[10px] text-slate-500">
                      {item.hint}
                    </div>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Shape-specific fields */}
          {shape === "rectangular" && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor={`${id}-l`}
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Length ({lenLabel})
                  </label>
                  <input
                    id={`${id}-l`}
                    type="number"
                    min="0"
                    max={MAX_DIMENSION}
                    step="any"
                    inputMode="decimal"
                    required
                    value={l}
                    onChange={(e) => {
                      setL(e.target.value);
                      clearComputed();
                    }}
                    placeholder={isImp ? "e.g. 10" : "e.g. 3"}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`${id}-w`}
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Width ({lenLabel})
                  </label>
                  <input
                    id={`${id}-w`}
                    type="number"
                    min="0"
                    max={MAX_DIMENSION}
                    step="any"
                    inputMode="decimal"
                    required
                    value={w}
                    onChange={(e) => {
                      setW(e.target.value);
                      clearComputed();
                    }}
                    placeholder={isImp ? "e.g. 10" : "e.g. 3"}
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor={`${id}-t`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Thickness / Depth ({smallLabel})
                </label>
                <input
                  id={`${id}-t`}
                  type="number"
                  min="0"
                  max={MAX_DIMENSION}
                  step="any"
                  inputMode="decimal"
                  required
                  value={t}
                  onChange={(e) => {
                    setT(e.target.value);
                    clearComputed();
                  }}
                  placeholder={isImp ? "e.g. 4" : "e.g. 10"}
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {shape === "cylinder" && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor={`${id}-dia`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Diameter ({smallLabel})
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
                    clearComputed();
                  }}
                  placeholder={isImp ? "e.g. 12" : "e.g. 30"}
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor={`${id}-h`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Height / Depth ({lenLabel})
                </label>
                <input
                  id={`${id}-h`}
                  type="number"
                  min="0"
                  max={MAX_DIMENSION}
                  step="any"
                  inputMode="decimal"
                  required
                  value={h}
                  onChange={(e) => {
                    setH(e.target.value);
                    clearComputed();
                  }}
                  placeholder={isImp ? "e.g. 8" : "e.g. 2.5"}
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {shape === "triangle" && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor={`${id}-b`}
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Base width ({lenLabel})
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
                      clearComputed();
                    }}
                    placeholder="e.g. 4"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`${id}-th`}
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Height ({lenLabel})
                  </label>
                  <input
                    id={`${id}-th`}
                    type="number"
                    min="0"
                    max={MAX_DIMENSION}
                    step="any"
                    inputMode="decimal"
                    required
                    value={h}
                    onChange={(e) => {
                      setH(e.target.value);
                      clearComputed();
                    }}
                    placeholder="e.g. 3"
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor={`${id}-tln`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Length ({lenLabel})
                </label>
                <input
                  id={`${id}-tln`}
                  type="number"
                  min="0"
                  max={MAX_DIMENSION}
                  step="any"
                  inputMode="decimal"
                  required
                  value={ln}
                  onChange={(e) => {
                    setLn(e.target.value);
                    clearComputed();
                  }}
                  placeholder="e.g. 10"
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {shape === "trapezoid" && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor={`${id}-tw`}
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Top width ({lenLabel})
                  </label>
                  <input
                    id={`${id}-tw`}
                    type="number"
                    min="0"
                    max={MAX_DIMENSION}
                    step="any"
                    inputMode="decimal"
                    required
                    value={tw}
                    onChange={(e) => {
                      setTw(e.target.value);
                      clearComputed();
                    }}
                    placeholder="e.g. 1"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`${id}-bw`}
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Bottom width ({lenLabel})
                  </label>
                  <input
                    id={`${id}-bw`}
                    type="number"
                    min="0"
                    max={MAX_DIMENSION}
                    step="any"
                    inputMode="decimal"
                    required
                    value={bw}
                    onChange={(e) => {
                      setBw(e.target.value);
                      clearComputed();
                    }}
                    placeholder="e.g. 2"
                    className={inputClass}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor={`${id}-trh`}
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Height ({lenLabel})
                  </label>
                  <input
                    id={`${id}-trh`}
                    type="number"
                    min="0"
                    max={MAX_DIMENSION}
                    step="any"
                    inputMode="decimal"
                    required
                    value={h}
                    onChange={(e) => {
                      setH(e.target.value);
                      clearComputed();
                    }}
                    placeholder="e.g. 4"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`${id}-trln`}
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Length ({lenLabel})
                  </label>
                  <input
                    id={`${id}-trln`}
                    type="number"
                    min="0"
                    max={MAX_DIMENSION}
                    step="any"
                    inputMode="decimal"
                    required
                    value={ln}
                    onChange={(e) => {
                      setLn(e.target.value);
                      clearComputed();
                    }}
                    placeholder="e.g. 12"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          )}

          {shape === "stairs" && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor={`${id}-st`}
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Number of steps
                  </label>
                  <input
                    id={`${id}-st`}
                    type="number"
                    min="1"
                    max={MAX_COUNT}
                    step="1"
                    inputMode="numeric"
                    required
                    value={st}
                    onChange={(e) => {
                      setSt(e.target.value);
                      clearComputed();
                    }}
                    placeholder="e.g. 5"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`${id}-sw`}
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Stair width ({lenLabel})
                  </label>
                  <input
                    id={`${id}-sw`}
                    type="number"
                    min="0"
                    max={MAX_DIMENSION}
                    step="any"
                    inputMode="decimal"
                    required
                    value={sw}
                    onChange={(e) => {
                      setSw(e.target.value);
                      clearComputed();
                    }}
                    placeholder="e.g. 4"
                    className={inputClass}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor={`${id}-td`}
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Tread depth ({smallLabel})
                  </label>
                  <input
                    id={`${id}-td`}
                    type="number"
                    min="0"
                    max={MAX_DIMENSION}
                    step="any"
                    inputMode="decimal"
                    required
                    value={td}
                    onChange={(e) => {
                      setTd(e.target.value);
                      clearComputed();
                    }}
                    placeholder={isImp ? "e.g. 10" : "e.g. 25"}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`${id}-rh`}
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Riser height ({smallLabel})
                  </label>
                  <input
                    id={`${id}-rh`}
                    type="number"
                    min="0"
                    max={MAX_DIMENSION}
                    step="any"
                    inputMode="decimal"
                    required
                    value={rh}
                    onChange={(e) => {
                      setRh(e.target.value);
                      clearComputed();
                    }}
                    placeholder={isImp ? "e.g. 7" : "e.g. 18"}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          )}

          {shape === "direct" && (
            <div>
              <label
                htmlFor={`${id}-v`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Known volume ({baseVolLabel})
              </label>
              <input
                id={`${id}-v`}
                type="number"
                min="0"
                max={10000000}
                step="any"
                inputMode="decimal"
                required
                value={v}
                onChange={(e) => {
                  setV(e.target.value);
                  clearComputed();
                }}
                placeholder={isImp ? "e.g. 54" : "e.g. 2.5"}
                className={inputClass}
              />
            </div>
          )}

          {/* Quantity + Waste */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor={`${id}-count`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Quantity / Count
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
                  clearComputed();
                }}
                placeholder="1"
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
                max="100"
                step="any"
                inputMode="decimal"
                value={waste}
                onChange={(e) => {
                  setWaste(e.target.value);
                  clearComputed();
                }}
                placeholder="10"
                className={inputClass}
              />
            </div>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
          >
            <Calculator aria-hidden="true" className="h-5 w-5" />
            Calculate Concrete Volume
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

      {/* RESULTS */}
      <section
        aria-labelledby={`${id}-results`}
        className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 shadow-sm sm:p-6 lg:col-span-7"
      >
        <div className="mb-4 flex items-center gap-2 border-b border-slate-200 pb-3">
          <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-red-700" />
          <h2 id={`${id}-results`} className="text-lg font-bold text-slate-900">
            Concrete Volume Results
          </h2>
        </div>

        <div aria-live="polite" aria-atomic="true">
          {displayedResult ? (
            <div className="space-y-4">
              {/* Primary Cards */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    {isImp ? "Cubic Yards (yd³)" : "Cubic Meters (m³)"}
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-red-950">
                    {isImp
                      ? formatNumber(displayedResult.yd3, 2)
                      : formatNumber(displayedResult.m3, 2)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Includes {waste || 0}% waste allowance
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <p className="text-xs font-bold uppercase text-slate-600">
                    {isImp ? "Cubic Feet (ft³)" : "Cubic Yards (yd³)"}
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-950">
                    {isImp
                      ? formatNumber(displayedResult.ft3, 2)
                      : formatNumber(displayedResult.yd3, 2)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Net before waste: {formatNumber(displayedResult.netBase, 2)}{" "}
                    {baseVolLabel}
                  </p>
                </div>
              </div>

              {/* All 5 Volume Units */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-900">
                  Volume in every unit (with {waste || 0}% waste)
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Cubic feet (ft³)</dt>
                    <dd className="font-mono font-semibold text-slate-900">
                      {formatNumber(displayedResult.ft3, 3)} ft³
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2 bg-green-50/60 -mx-2 px-2 py-1 rounded">
                    <dt className="font-semibold text-slate-800">
                      Cubic yards (yd³)
                    </dt>
                    <dd className="font-mono font-bold text-green-900">
                      {formatNumber(displayedResult.yd3, 3)} yd³
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Cubic meters (m³)</dt>
                    <dd className="font-mono font-semibold text-slate-900">
                      {formatNumber(displayedResult.m3, 3)} m³
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2">
                    <dt className="text-slate-600">Liters (L)</dt>
                    <dd className="font-mono font-semibold text-slate-900">
                      {formatNumber(displayedResult.liters, 1)} L
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-600">US liquid gallons (gal)</dt>
                    <dd className="font-mono font-semibold text-slate-900">
                      {formatNumber(displayedResult.gallons, 1)} gal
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
                  Step-by-step calculation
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
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Box aria-hidden="true" className="mb-3 h-10 w-10 text-red-300" />
              <h3 className="text-sm font-bold text-slate-800">
                Your concrete volume will appear here
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Choose a shape, enter your dimensions, and click Calculate
                Concrete Volume.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}