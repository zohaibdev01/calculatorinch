// app/tile/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories } from "@/lib/calculators";
import CategoryDirectory from "@/components/CategoryDirectory";

export const metadata: Metadata = {
  title: "Tile Calculators",
  description:
    "Explore tile calculators for floors, walls, bathrooms, showers, backsplashes, grout, adhesive, spacing, and tile costs.",
  alternates: { canonical: "/tile" },
};

export default function TilePage() {
  const category = categories.find((item) => item.href === "/tile");
  if (!category) notFound();

  return <CategoryDirectory category={category} />;
}