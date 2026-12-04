// lib/calculators.ts
export type CalculatorItem = {
  name: string;
  href: string;
};

export type CalculatorCategory = {
  name: string;
  href: string;
  description: string;
  icon: "concrete" | "brick" | "tile" | "flooring" | "paint";
  calculators: CalculatorItem[];
};

export const categories: CalculatorCategory[] = [
  {
    name: "Concrete Calculators",
    href: "/concrete",
    description:
      "Calculate concrete volume, quantities, and costs for slabs, footings, driveways, walls, and other concrete projects.",
    icon: "concrete",
    calculators: [
      { name: "Concrete Calculator", href: "/concrete/concrete-calculator" }, //SEO done
      { name: "Cement Calculator", href: "/concrete/cement-calculator" },//SEO Done
      { name: "Concrete Bag Calculator", href: "/concrete/concrete-bag-calculator" },//SEO done
      { name: "Concrete Yard Calculator", href: "/concrete/concrete-yard-calculator" }, //Seo done
      { name: "Concrete Slab Calculator", href: "/concrete/concrete-slab-calculator" }, //seo done
      { name: "Concrete Volume Calculator", href: "/concrete/concrete-volume-calculator" },//SEO done
      { name: "Concrete Footing Calculator", href: "/concrete/concrete-footing-calculator" },//SEO done
      { name: "Concrete Driveway Calculator", href: "/concrete/concrete-driveway-calculator" }, //seo done
      { name: "Concrete Patio Calculator", href: "/concrete/concrete-patio-calculator" }, //seo done
      { name: "Concrete Wall Calculator", href: "/concrete/concrete-wall-calculator" },//Seo done
      { name: "Concrete Column Calculator", href: "/concrete/concrete-column-calculator" },//SEo done
      { name: "Concrete Stairs Calculator", href: "/concrete/concrete-stairs-calculator" }, //seo done
      { name: "Concrete Curb Calculator", href: "/concrete/concrete-curb-calculator" }, //done
      { name: "Concrete Block Fill Calculator", href: "/concrete/concrete-block-fill-calculator" },
      { name: "Gravel Calculator", href: "/concrete/gravel-calculator"},// done
      { name: "Sand Calculator", href: "/concrete/sand-calculator"}, // done
      { name: "Concrete Cost Calculator", href: "/concrete/concrete-cost-calculator" },
    ],
  },
  { 
    name: "Brick & Block Calculators",
    href: "/brick-block",
    description:
      "Estimate bricks, blocks, mortar, and material quantities for walls and masonry projects.",
    icon: "brick",
    calculators: [
      { name: "Brick Calculator", href: "/brick-block/brick-calculator" },//SEO done
      { name: "Brick Wall Calculator", href: "/brick-block/brick-wall-calculator" },//SEO done
      { name: "Brick Paver Calculator", href: "/brick-block/brick-paver-calculator" },//SEO done
      { name: "Concrete Block Calculator", href: "/brick-block/concrete-block-calculator" },//seo done
      { name: "Cinder Block Calculator", href: "/brick-block/cinder-block-calculator" },//seo done
      { name: "Block Wall Calculator", href: "/brick-block/block-wall-calculator" },//SEO done
      { name: "Mortar Calculator", href: "/brick-block/mortar-calculator" },//SEO done
      { name: "Mortar Mix Calculator", href: "/brick-block/mortar-mix-calculator" },//SEO done
      { name: "Brick Cost Calculator", href: "/brick-block/brick-cost-calculator" },//seo done
      { name: "Block Fill Calculator", href: "/brick-block/block-fill-calculator" },//seo done
    ],
  },
  {
    name: "Tile Calculators",
    href: "/tile",
    description:
      "Work out tile quantities, grout, adhesive, spacing, and costs for floors, walls, bathrooms, and showers.",
    icon: "tile",
    calculators: [
      { name: "Tile Calculator", href: "/tile/tile-calculator" },//seo dONE
      { name: "Floor Tile Calculator", href: "/tile/floor-tile-calculator" },//SEO done
      { name: "Wall Tile Calculator", href: "/tile/wall-tile-calculator" },//seo done
      { name: "Bathroom Tile Calculator", href: "/tile/bathroom-tile-calculator" },//SEO doe
      { name: "Shower Tile Calculator", href: "/tile/shower-tile-calculator" },//SEO done
      { name: "Backsplash Tile Calculator", href: "/tile/backsplash-tile-calculator" },//SEO done
      { name: "Tile Grout Calculator", href: "/tile/tile-grout-calculator" },//SEO Done
      { name: "Tile Adhesive Calculator", href: "/tile/tile-adhesive-calculator" },//seo done
      { name: "Tile Spacing Calculator", href: "/tile/tile-spacing-calculator" },//seo done
      { name: "Tile Cost Calculator", href: "/tile/tile-cost-calculator" },
    ],
  },
  {
    name: "Flooring Calculators",
    href: "/flooring",
    description:
      "Estimate flooring materials and project costs for laminate, vinyl, hardwood, carpet, and underlayment.",
    icon: "flooring",
    calculators: [
      { name: "Flooring Calculator", href: "/flooring/flooring-calculator" },//SEO Done
      { name: "Laminate Flooring Calculator", href: "/flooring/laminate-flooring-calculator" },//SEO DONE
      { name: "Vinyl Flooring Calculator", href: "/flooring/vinyl-flooring-calculator" },//SEO DOne
      { name: "Hardwood Flooring Calculator", href: "/flooring/hardwood-flooring-calculator" },//SEO DONE
      { name: "Carpet Calculator", href: "/flooring/carpet-calculator" },//SEO done 
      { name: "Floor Area Calculator", href: "/flooring/floor-area-calculator" },//SEO Done
      { name: "Floor Underlayment Calculator", href: "/flooring/floor-underlayment-calculator" },//SEO done
      { name: "Flooring Cost Calculator", href: "/flooring/flooring-cost-calculator" },//SEO done
    ],
  },
  {
    name: "Paint Calculators",
    href: "/paint",
    description:
      "Estimate paint coverage, quantities, and costs for walls, rooms, ceilings, and exterior painting projects.",
    icon: "paint",
    calculators: [
      { name: "Paint Calculator", href: "/paint/paint-calculator" },// seo dONE
      { name: "Wall Paint Calculator", href: "/paint/wall-paint-calculator" },//SEO DONE
      { name: "Room Paint Calculator", href: "/paint/room-paint-calculator" },//SEO Done
      { name: "Ceiling Paint Calculator", href: "/paint/ceiling-paint-calculator" },//SEO Done
      { name: "Exterior Paint Calculator", href: "/paint/exterior-paint-calculator" },//SEO DONE
      { name: "Primer Calculator", href: "/paint/primer-calculator" },//SEO Done
      { name: "Paint Coverage Calculator", href: "/paint/paint-coverage-calculator" },//SEO Done
      { name: "Paint Cost Calculator", href: "/paint/paint-cost-calculator" },//SEO Done
    ],
  },
];  

export const allCalculators = categories.flatMap((category) =>
  category.calculators.map((calculator) => ({
    ...calculator,
    categoryName: category.name,
    categoryHref: category.href,
  })),
);
