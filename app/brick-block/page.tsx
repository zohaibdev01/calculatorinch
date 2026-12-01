// app/brick-block/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories } from "@/lib/calculators";
import CategoryDirectory from "@/components/CategoryDirectory";

export const metadata: Metadata = {
  title: "Brick & Block Calculators",
  description:
    "Find brick, brick wall, paver, concrete block, cinder block, mortar, and masonry cost calculators.",
  alternates: { canonical: "/brick-block" },
};

export default function BrickBlockPage() {
  const category = categories.find((item) => item.href === "/brick-block");
  if (!category) notFound();

  return <CategoryDirectory category={category} />;
}