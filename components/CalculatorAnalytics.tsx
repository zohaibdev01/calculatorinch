"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const EXCLUDED_PREFIXES = ["/guides", "/about", "/contact", "/privacy", "/terms"];

function isCalculatorPath(pathname: string): boolean {
  if (!pathname || pathname === "/") return false;
  if (EXCLUDED_PREFIXES.some((p) => pathname.startsWith(p))) return false;
  const parts = pathname.split("/").filter(Boolean);
  return parts.length >= 2;
}

function getCalculatorName(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  return parts[parts.length - 1] || "unknown";
}

function sendEvent(eventName: string, params: Record<string, string>) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", eventName, params);
}

export default function CalculatorAnalytics() {
  const pathname = usePathname() || "";

  useEffect(() => {
    if (!isCalculatorPath(pathname)) return;

    const calculatorName = getCalculatorName(pathname);
    let started = false;

    const handleInteraction = (e: Event) => {
      if (started) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const tag = target.tagName.toLowerCase();
      if (tag === "input" || tag === "select" || tag === "textarea") {
        started = true;
        sendEvent("calculator_start", {
          calculator_name: calculatorName,
          page_path: pathname,
        });
      }
    };

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const button = target.closest("button") as HTMLButtonElement | null;
      if (!button) return;

      const label = (button.textContent || "").trim().toLowerCase();
      if (!label) return;

      if (label.includes("calculate") || label.includes("estimate")) {
        sendEvent("calculator_result", {
          calculator_name: calculatorName,
          page_path: pathname,
        });
      } else if (label.includes("copy")) {
        sendEvent("copy_result", {
          calculator_name: calculatorName,
          page_path: pathname,
        });
      } else if (label.includes("reset") || label.includes("clear")) {
        started = false;
        sendEvent("calculator_reset", {
          calculator_name: calculatorName,
          page_path: pathname,
        });
      }
    };

    document.addEventListener("input", handleInteraction, true);
    document.addEventListener("change", handleInteraction, true);
    document.addEventListener("click", handleClick, true);

    return () => {
      document.removeEventListener("input", handleInteraction, true);
      document.removeEventListener("change", handleInteraction, true);
      document.removeEventListener("click", handleClick, true);
    };
  }, [pathname]);

  return null;
}