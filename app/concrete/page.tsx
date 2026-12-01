// app/concrete/page.tsx
import type { Metadata } from "next";
import { categories } from "@/lib/calculators";
import CategoryDirectory from "@/components/CategoryDirectory";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Concrete Calculators",
  description:
    "Explore concrete calculators for slabs, volume, footings, driveways, patios, walls, columns, stairs, and concrete costs.",
  alternates: { canonical: "/concrete" },
};

export default function ConcretePage() {
  const category = categories.find((item) => item.href === "/concrete");
  if (!category) notFound();

  return <CategoryDirectory category={category} />;
}