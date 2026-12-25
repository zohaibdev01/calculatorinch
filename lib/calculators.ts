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
      "Calculate concrete volume, quantities, mix proportions, weight, and costs for slabs, footings, driveways, walls, and other concrete projects.",
    icon: "concrete",
    calculators: [
      { name: "Concrete Calculator", href: "/concrete/concrete-calculator" },
      { name: "Cement Calculator", href: "/concrete/cement-calculator" },
      { name: "Fence Post Concrete Calculator", href: "/concrete/fence-post-concrete-calculator" },
      { name: "Concrete Bag Calculator", href: "/concrete/concrete-bag-calculator" },
      { name: "Concrete Yard Calculator", href: "/concrete/concrete-yard-calculator" },
      { name: "Concrete Slab Calculator", href: "/concrete/concrete-slab-calculator" },
      { name: "Rebar Calculator", href: "/concrete/rebar-calculator" },
      { name: "Concrete Volume Calculator", href: "/concrete/concrete-volume-calculator" },
      { name: "Concrete Footing Calculator", href: "/concrete/concrete-footing-calculator" },
      { name: "Concrete Driveway Calculator", href: "/concrete/concrete-driveway-calculator" },
      { name: "Concrete Patio Calculator", href: "/concrete/concrete-patio-calculator" },
      { name: "Concrete Wall Calculator", href: "/concrete/concrete-wall-calculator" },
      { name: "Concrete Column Calculator", href: "/concrete/concrete-column-calculator" },
      { name: "Concrete Stairs Calculator", href: "/concrete/concrete-stairs-calculator" },
      { name: "Concrete Curb Calculator", href: "/concrete/concrete-curb-calculator" },
      { name: "Concrete Block Fill Calculator", href: "/concrete/concrete-block-fill-calculator" },
      { name: "Gravel Calculator", href: "/concrete/gravel-calculator" },
      { name: "Sand Calculator", href: "/concrete/sand-calculator" },
      { name: "Concrete Cost Calculator", href: "/concrete/concrete-cost-calculator" },
      { name: "Concrete Mix Calculator", href: "/concrete/concrete-mix-calculator" },
      { name: "Concrete Weight Calculator", href: "/concrete/concrete-weight-calculator" },
    ],
  },
  {
    name: "Brick & Block Calculators",
    href: "/brick-block",
    description:
      "Estimate bricks, blocks, mortar, and material quantities for walls and masonry projects.",
    icon: "brick",
    calculators: [
      { name: "Brick Calculator", href: "/brick-block/brick-calculator" },
      { name: "Brick Wall Calculator", href: "/brick-block/brick-wall-calculator" },
      { name: "Brick Paver Calculator", href: "/brick-block/brick-paver-calculator" },
      { name: "Concrete Block Calculator", href: "/brick-block/concrete-block-calculator" },
      { name: "Cinder Block Calculator", href: "/brick-block/cinder-block-calculator" },
      { name: "Block Wall Calculator", href: "/brick-block/block-wall-calculator" },
      { name: "Flow Fill Calculator", href: "/concrete/flow-fill-calculator" },
      { name: "Mortar Calculator", href: "/brick-block/mortar-calculator" },
      { name: "Mortar Mix Calculator", href: "/brick-block/mortar-mix-calculator" },
      { name: "Brick Cost Calculator", href: "/brick-block/brick-cost-calculator" },
      { name: "Block Fill Calculator", href: "/brick-block/block-fill-calculator" },
    ],
  },
  {
    name: "Tile Calculators",
    href: "/tile",
    description:
      "Work out tile quantities, grout, adhesive, spacing, and costs for floors, walls, bathrooms, and showers.",
    icon: "tile",
    calculators: [
      { name: "Tile Calculator", href: "/tile/tile-calculator" },
      { name: "Floor Tile Calculator", href: "/tile/floor-tile-calculator" },
      { name: "Wall Tile Calculator", href: "/tile/wall-tile-calculator" },
      { name: "Bathroom Tile Calculator", href: "/tile/bathroom-tile-calculator" },
      { name: "Shower Tile Calculator", href: "/tile/shower-tile-calculator" },
      { name: "Backsplash Tile Calculator", href: "/tile/backsplash-tile-calculator" },
      { name: "Tile Grout Calculator", href: "/tile/tile-grout-calculator" },
      { name: "Tile Adhesive Calculator", href: "/tile/tile-adhesive-calculator" },
      { name: "Tile Spacing Calculator", href: "/tile/tile-spacing-calculator" },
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
      { name: "Flooring Calculator", href: "/flooring/flooring-calculator" },
      { name: "Laminate Flooring Calculator", href: "/flooring/laminate-flooring-calculator" },
      { name: "Vinyl Flooring Calculator", href: "/flooring/vinyl-flooring-calculator" },
      { name: "Hardwood Flooring Calculator", href: "/flooring/hardwood-flooring-calculator" },
      { name: "Carpet Calculator", href: "/flooring/carpet-calculator" },
      { name: "Floor Area Calculator", href: "/flooring/floor-area-calculator" },
      { name: "Floor Underlayment Calculator", href: "/flooring/floor-underlayment-calculator" },
      { name: "Flooring Cost Calculator", href: "/flooring/flooring-cost-calculator" },
    ],
  },
  {
    name: "Paint Calculators",
    href: "/paint",
    description:
      "Estimate paint coverage, quantities, and costs for walls, rooms, ceilings, and exterior painting projects.",
    icon: "paint",
    calculators: [
      { name: "Paint Calculator", href: "/paint/paint-calculator" },
      { name: "Wall Paint Calculator", href: "/paint/wall-paint-calculator" },
      { name: "Room Paint Calculator", href: "/paint/room-paint-calculator" },
      { name: "Ceiling Paint Calculator", href: "/paint/ceiling-paint-calculator" },
      { name: "Exterior Paint Calculator", href: "/paint/exterior-paint-calculator" },
      { name: "Primer Calculator", href: "/paint/primer-calculator" },
      { name: "Paint Coverage Calculator", href: "/paint/paint-coverage-calculator" },
      { name: "Paint Cost Calculator", href: "/paint/paint-cost-calculator" },
      { name: "House Painting Cost Calculator", href: "/paint/house-painting-cost-calculator" },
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