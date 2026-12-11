// app/api/markdown/route.ts
const MARKDOWN = `# Calculator Inch

Free online construction and DIY material calculators for concrete, brick and block masonry, tiles, flooring, and paint projects.

- Website: https://calculatorinch.com
- Contact: calculatorinch@gmail.com

## Calculator Categories
- [Concrete Calculators](https://calculatorinch.com/concrete)
- [Brick & Block Calculators](https://calculatorinch.com/brick-block)
- [Tile Calculators](https://calculatorinch.com/tile)
- [Flooring Calculators](https://calculatorinch.com/flooring)
- [Paint Calculators](https://calculatorinch.com/paint)

## Popular Tools
- [Concrete Cost Calculator](https://calculatorinch.com/concrete/concrete-cost-calculator)
- [Concrete Slab Calculator](https://calculatorinch.com/concrete/concrete-slab-calculator)
- [Paint Cost Calculator](https://calculatorinch.com/paint/paint-cost-calculator)
- [Tile Calculator](https://calculatorinch.com/tile/tile-calculator)
- [Mortar Calculator](https://calculatorinch.com/brick-block/mortar-calculator)
`;

export function GET() {
  return new Response(MARKDOWN, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
    },
  });
}