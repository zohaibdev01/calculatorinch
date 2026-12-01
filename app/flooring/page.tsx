// app/flooring/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories } from "@/lib/calculators";
import CategoryDirectory from "@/components/CategoryDirectory";

export const metadata: Metadata = {
  title: "Flooring Calculators",
  description:
    "Calculate flooring materials and costs for laminate, vinyl, hardwood, carpet, floor area, and underlayment projects.",
  alternates: { canonical: "/flooring" },
};

export default function FlooringPage() {
  const category = categories.find((item) => item.href === "/flooring");
  if (!category) notFound();

  return <CategoryDirectory category={category} />;
}