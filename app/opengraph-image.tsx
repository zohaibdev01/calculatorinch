import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Calculator Inch - Free Construction & Material Calculators";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const logoBuffer = fs.readFileSync(path.join(process.cwd(), "public/logo2.jpeg"));
  const logoSrc = "data:image/jpeg;base64," + logoBuffer.toString("base64");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0f172a",
          backgroundImage:
            "linear-gradient(to right, rgba(148,163,184,0.10) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.10) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          padding: "56px 68px",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Row: Brand Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "68px",
                height: "68px",
                borderRadius: "16px",
                backgroundColor: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "7px",
                boxShadow: "0 6px 18px rgba(0,0,0,0.35)",
              }}
            >
              <img
                src={logoSrc}
                width={54}
                height={54}
                alt="Calculator Inch Logo"
                style={{ objectFit: "contain" }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.02em" }}>
                Calculator Inch
              </span>
              <span style={{ fontSize: "18px", color: "#94a3b8" }}>
                calculatorinch.com
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "rgba(234,88,12,0.16)",
              border: "1px solid rgba(234,88,12,0.5)",
              borderRadius: "999px",
              padding: "10px 22px",
              fontSize: "18px",
              fontWeight: 700,
              color: "#fdba74",
            }}
          >
            Imperial &amp; Metric
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            Measure Smarter. Build With Precision.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "28px",
              color: "#cbd5e1",
              lineHeight: 1.35,
            }}
          >
            60 free construction &amp; material estimating calculators with instant waste-adjusted quantities.
          </div>
        </div>

        {/* Bottom Category Pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid rgba(148,163,184,0.22)",
            paddingTop: "26px",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            {["Concrete", "Rebar", "Tile", "Brick", "Flooring", "Paint"].map((item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  backgroundColor: "rgba(30,41,59,0.95)",
                  border: "1px solid rgba(148,163,184,0.25)",
                  borderRadius: "10px",
                  padding: "8px 18px",
                  fontSize: "19px",
                  fontWeight: 600,
                  color: "#e2e8f0",
                }}
              >
                {item}
              </div>
            ))}
          </div>
          <span style={{ fontSize: "19px", fontWeight: 700, color: "#fb923c" }}>
            100% Free - No Sign-Up
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}