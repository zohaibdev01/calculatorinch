// app/paint/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories } from "@/lib/calculators";
import CategoryDirectory from "@/components/CategoryDirectory";

export const metadata: Metadata = {
  title: "Paint Calculators",
  description:
    "Explore paint calculators for walls, rooms, ceilings, exterior projects, primer, paint coverage, and painting costs.",
  alternates: { canonical: "/paint" },
};

export default function PaintPage() {
  const category = categories.find((item) => item.href === "/paint");
  if (!category) notFound();

  return <CategoryDirectory category={category} />;
}