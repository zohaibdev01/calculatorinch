import type { MetadataRoute } from "next";

const SITE_URL = "https://calculatorinch.com";

type SitemapEntry = {
  path: string;
  lastModified: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

const CORE_DATE = "2026-12-21";
const TODAY_DATE = "2026-12-22";
const LAUNCH_DATE = "2026-12-06";
const PAINT_UPDATED = "2026-12-21";

const entries: SitemapEntry[] = [
  // Home & Category Hubs
  { path: "/", lastModified: CORE_DATE, changeFrequency: "weekly", priority: 1 },
  { path: "/concrete", lastModified: LAUNCH_DATE, changeFrequency: "weekly", priority: 0.85 },
  { path: "/brick-block", lastModified: LAUNCH_DATE, changeFrequency: "weekly", priority: 0.85 },
  { path: "/tile", lastModified: LAUNCH_DATE, changeFrequency: "weekly", priority: 0.85 },
  { path: "/flooring", lastModified: LAUNCH_DATE, changeFrequency: "weekly", priority: 0.85 },
  { path: "/paint", lastModified: PAINT_UPDATED, changeFrequency: "weekly", priority: 0.85 },

  // Concrete (21)
  { path: "/concrete/concrete-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/concrete/cement-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/concrete/fence-post-concrete-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/concrete/concrete-bag-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/concrete/concrete-yard-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/concrete/concrete-slab-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.9 },
  { path: "/concrete/rebar-calculator", lastModified: CORE_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/concrete/concrete-volume-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/concrete/concrete-footing-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/concrete/concrete-driveway-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/concrete/concrete-patio-calculator", lastModified: CORE_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/concrete/concrete-wall-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/concrete/concrete-column-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/concrete/concrete-stairs-calculator", lastModified: CORE_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/concrete/concrete-curb-calculator", lastModified: CORE_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/concrete/concrete-block-fill-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/concrete/gravel-calculator", lastModified: CORE_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/concrete/sand-calculator", lastModified: CORE_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/concrete/concrete-cost-calculator", lastModified: CORE_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/concrete/concrete-mix-calculator", lastModified: CORE_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/concrete/concrete-weight-calculator", lastModified: CORE_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/concrete/flow-fill-calculator", lastModified: CORE_DATE, changeFrequency: "monthly", priority: 0.8 },

  // Brick & Block (10)
  { path: "/brick-block/brick-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/brick-block/brick-wall-calculator", lastModified: CORE_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/brick-block/brick-paver-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/brick-block/concrete-block-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/brick-block/cinder-block-calculator", lastModified: CORE_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/brick-block/block-wall-calculator", lastModified: CORE_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/brick-block/mortar-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/brick-block/mortar-mix-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/brick-block/brick-cost-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/brick-block/block-fill-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },

  // Tile (10)
  { path: "/tile/tile-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/tile/floor-tile-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/tile/wall-tile-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/tile/bathroom-tile-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/tile/shower-tile-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/tile/backsplash-tile-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/tile/tile-grout-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/tile/tile-adhesive-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/tile/tile-spacing-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/tile/tile-cost-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },

  // Flooring (8)
  { path: "/flooring/flooring-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/flooring/laminate-flooring-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/flooring/vinyl-flooring-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/flooring/hardwood-flooring-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/flooring/carpet-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/flooring/floor-area-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/flooring/floor-underlayment-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/flooring/flooring-cost-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },

  // Paint (9)
  { path: "/paint/paint-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/paint/wall-paint-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/paint/room-paint-calculator", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/paint/ceiling-paint-calculator", lastModified: PAINT_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: "/paint/exterior-paint-calculator", lastModified: PAINT_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: "/paint/primer-calculator", lastModified: PAINT_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: "/paint/paint-coverage-calculator", lastModified: PAINT_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: "/paint/paint-cost-calculator", lastModified: PAINT_UPDATED, changeFrequency: "monthly", priority: 0.8 },
  { path: "/paint/house-painting-cost-calculator", lastModified: TODAY_DATE, changeFrequency: "monthly", priority: 0.85 },

  // Guides Hub + 8 Guides
  { path: "/guides", lastModified: TODAY_DATE, changeFrequency: "weekly", priority: 0.8 },
  { path: "/guides/how-many-80lb-bags-of-concrete-for-a-fence-post", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.75 },
  { path: "/guides/concrete-slab-cost-guide", lastModified: "2026-12-11", changeFrequency: "monthly", priority: 0.75 },
  { path: "/guides/how-much-concrete-to-fill-cmu-block", lastModified: TODAY_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/guides/how-much-tile-adhesive-do-i-need", lastModified: TODAY_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/guides/how-many-gallons-of-paint-for-a-house", lastModified: TODAY_DATE, changeFrequency: "monthly", priority: 0.8 },
  { path: "/guides/how-much-concrete-for-a-10x10-slab", lastModified: TODAY_DATE, changeFrequency: "monthly", priority: 0.75 },
  { path: "/guides/20x20-concrete-slab-cost", lastModified: TODAY_DATE, changeFrequency: "monthly", priority: 0.75 },
  { path: "/guides/cost-to-paint-a-12x12-room", lastModified: TODAY_DATE, changeFrequency: "monthly", priority: 0.75 },
  { path: "/guides/whole-house-painting-cost", lastModified: "2026-12-25", changeFrequency: "monthly", priority: 0.8 },
  { path: "/guides/rebar-spacing-for-concrete-slab", lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.8 },
  { path: "/guides/can-you-paint-a-concrete-slab", lastModified: "2026-12-28", changeFrequency: "monthly", priority: 0.7 },
  { path: "/guides/how-to-insulate-a-concrete-slab-floor", lastModified: "2026-12-29", changeFrequency: "monthly", priority: 0.7 },
  { path: "/guides/how-many-floor-tiles-do-i-need", lastModified: "2026-12-29", changeFrequency: "monthly", priority: 0.7 },
  { path: "/guides/30x30-concrete-slab-cost", lastModified: "2026-12-28", changeFrequency: "monthly", priority: 0.7 },

  // Trust & Legal
  { path: "/about", lastModified: CORE_DATE, changeFrequency: "monthly", priority: 0.5 },
  { path: "/contact", lastModified: LAUNCH_DATE, changeFrequency: "monthly", priority: 0.5 },
  { path: "/disclaimer", lastModified: LAUNCH_DATE, changeFrequency: "yearly", priority: 0.3 },
  { path: "/privacy-policy", lastModified: LAUNCH_DATE, changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms-and-conditions", lastModified: LAUNCH_DATE, changeFrequency: "yearly", priority: 0.3 },
  {
    url: "https://calculatorinch.com/guides/kitchen-backsplash-tile-cost-guide",
    lastModified: new Date("2026-12-30"),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return entries.map((e) => ({
    url: `${SITE_URL}${e.path}`,
    lastModified: new Date(`${e.lastModified}T00:00:00.000Z`),
    changeFrequency: e.changeFrequency,
    priority: e.priority,
  }));
}