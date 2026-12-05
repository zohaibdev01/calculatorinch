// app/not-found.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Calculator, Home, MessageSquare } from "lucide-react";

const KEY_SEQUENCE = ["4", "0", "4", "="];
const ALL_KEYS = ["7", "8", "9", "4", "5", "6", "1", "2", "3", "C", "0", "="];

function AnimatedKeypad404() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setTimeout(
      () => {
        setStep((prev) => (prev + 1) % (KEY_SEQUENCE.length + 2));
      },
      step >= KEY_SEQUENCE.length ? 1200 : 550,
    );

    return () => clearTimeout(timer);
  }, [step]);

  const activeKey = step < KEY_SEQUENCE.length ? KEY_SEQUENCE[step] : null;
  const typedDigits = KEY_SEQUENCE.slice(0, Math.min(step + 1, 3)).join("");
  const showResult = step >= KEY_SEQUENCE.length;

  return (
    <div
      aria-hidden="true"
      className="mt-6 w-full max-w-[320px] rounded-2xl border border-[#e6dcd9] bg-[#fffaf9] p-4 shadow-xs"
    >
      <div className="rounded-xl border border-[#e5d8d5] bg-[#1e1b1a] px-3.5 py-2.5 text-right font-mono text-white">
        <div className="flex items-center justify-between text-[10px] tracking-wider text-[#b7a5a0] uppercase">
          <span className="inline-flex items-center gap-1 text-[#ff9b8a]">
            <Calculator size={11} />
            <span>404 Mode</span>
          </span>
          <span>PATH MISSING</span>
        </div>

        <div className="mt-1 min-h-[28px] text-xl font-bold tracking-wider">
          {showResult ? (
            <span className="text-[#ff8c79]">ERR 404</span>
          ) : (
            <span className="text-[#fff5f2]">
              {typedDigits || "0"}
              <span className="ml-0.5 inline-block h-4 w-1 animate-pulse bg-[#d65f4d]" />
            </span>
          )}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-sm font-semibold">
        {ALL_KEYS.map((keyLabel) => {
          const isPressed = activeKey === keyLabel;
          const isAccent = keyLabel === "=" || keyLabel === "C";

          return (
            <div
              key={keyLabel}
              className={`flex h-9 items-center justify-center rounded-lg border transition-all duration-150 ${
                isPressed
                  ? "scale-95 border-[#d65f4d] bg-[#d65f4d] text-white shadow-inner"
                  : isAccent
                    ? "border-[#f0d9d4] bg-[#fff1ee] text-[#d65f4d]"
                    : "border-[#eae2df] bg-white text-[#333]"
              }`}
            >
              {keyLabel}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] w-full items-center justify-center bg-white px-4 py-14 text-[#222]">
      <div className="flex w-full max-w-[540px] flex-col items-center rounded-3xl border border-[#ece5e3] bg-gradient-to-b from-[#fffaf9] to-white p-7 text-center shadow-[0_10px_30px_rgba(15,23,42,0.04)] sm:p-10">
        <span className="rounded-full border border-[#f2d7d1] bg-[#fff2ef] px-3 py-1 text-[11px] font-bold tracking-[1.4px] text-[#d65f4d] uppercase">
          404 · Page Not Found
        </span>

        <h1 className="mt-4 mb-0 text-[clamp(26px,5vw,38px)] leading-[1.15] font-extrabold tracking-[-1px] text-[#222]">
          We couldn&apos;t compute this page
        </h1>

        <p className="mt-2.5 mb-0 max-w-[420px] text-sm leading-relaxed text-[#666]">
          The URL you requested doesn&apos;t exist or may have moved. Head back
          to the homepage or let us know if something looks broken.
        </p>

        <AnimatedKeypad404 />

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#d65f4d] px-5 text-sm font-semibold text-white transition hover:bg-[#bd4e3e]"
          >
            <Home aria-hidden="true" size={16} />
            <span>Back to Homepage</span>
          </Link>

          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#e0d6d3] bg-white px-5 text-sm font-semibold text-[#333] transition hover:border-[#d65f4d] hover:text-[#d65f4d]"
          >
            <MessageSquare aria-hidden="true" size={15} />
            <span>Report Issue</span>
          </Link>
        </div>
      </div>
    </div>
  );
}