"use client";

import { useEffect } from "react";

type ModelContext = {
  registerTool: (
    tool: {
      name: string;
      description: string;
      inputSchema: Record<string, unknown>;
      execute: (input: Record<string, unknown>) => unknown;
    },
    options?: { signal?: AbortSignal }
  ) => void;
};

export default function WebMcpTools() {
  useEffect(() => {
    const nav = navigator as Navigator & { modelContext?: ModelContext };
    if (typeof nav === "undefined" || !nav.modelContext?.registerTool) {
      return;
    }

    const controller = new AbortController();

    try {
      nav.modelContext.registerTool(
        {
          name: "estimate_concrete_slab",
          description:
            "Estimate concrete cubic yards and 80lb bags needed for a rectangular slab.",
          inputSchema: {
            type: "object",
            properties: {
              lengthFt: { type: "number", description: "Slab length in feet" },
              widthFt: { type: "number", description: "Slab width in feet" },
              thicknessIn: {
                type: "number",
                description: "Slab thickness in inches (default 4)",
              },
            },
            required: ["lengthFt", "widthFt"],
          },
          execute: ({ lengthFt, widthFt, thicknessIn = 4 }) => {
            const l = Number(lengthFt) || 0;
            const w = Number(widthFt) || 0;
            const t = Number(thicknessIn) || 4;
            const cubicFeet = l * w * (t / 12);
            const cubicYards = Number((cubicFeet / 27).toFixed(2));
            const bags80lb = Math.ceil(cubicFeet / 0.6);
            return {
              content: [
                {
                  type: "text",
                  text: JSON.stringify({
                    cubicFeet: Number(cubicFeet.toFixed(2)),
                    cubicYards,
                    bags80lb,
                    calculatorUrl:
                      "https://calculatorinch.com/concrete/concrete-slab-calculator",
                  }),
                },
              ],
            };
          },
        },
        { signal: controller.signal }
      );
    } catch {
      // Ignore on unsupported browsers
    }

    return () => controller.abort();
  }, []);

  return null;
}