// components/CategoryIcons.tsx
import type { CalculatorCategory } from "@/lib/calculators";

type IconProps = {
  type: CalculatorCategory["icon"];
  className?: string;
};

export function CategoryIconSvg({ type, className = "h-8 w-8" }: IconProps) {
  switch (type) {
    case "concrete":
      /* Concrete Mixer Drum & Pouring Chute */
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          {/* Base Frame & Wheels */}
          <path
            d="M8 36H34M12 36L16 26M30 36L27 28"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="12"
            cy="37.5"
            r="3"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <circle
            cx="32"
            cy="37.5"
            r="3"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          {/* Tilted Mixer Drum */}
          <path
            d="M15 21L21 11L33 16L29 28L17 25L15 21Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Drum Band */}
          <path
            d="M18 16L31 22"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Pouring Concrete Stream */}
          <path
            d="M33 15C36.5 16 39 19 39 24V28"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            d="M35 29H43"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "brick":
      /* Staggered Masonry Wall + Trowel */
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <rect
            x="7"
            y="10"
            width="15"
            height="7.5"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <rect
            x="26"
            y="10"
            width="15"
            height="7.5"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <rect
            x="7"
            y="20.5"
            width="7.5"
            height="7.5"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <rect
            x="18.5"
            y="20.5"
            width="15"
            height="7.5"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <rect
            x="37.5"
            y="20.5"
            width="3.5"
            height="7.5"
            rx="1"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <rect
            x="7"
            y="31"
            width="15"
            height="7.5"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <rect
            x="26"
            y="31"
            width="15"
            height="7.5"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="2.2"
          />
        </svg>
      );

    case "tile":
      /* Diagonal Ceramic Tile Grid with Grout Lines */
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <rect
            x="8"
            y="8"
            width="32"
            height="32"
            rx="4"
            stroke="currentColor"
            strokeWidth="2.3"
          />
          <path
            d="M24 8V40M8 24H40"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <rect
            x="12"
            y="12"
            width="8"
            height="8"
            rx="1.2"
            fill="currentColor"
            fillOpacity="0.24"
          />
          <rect
            x="28"
            y="28"
            width="8"
            height="8"
            rx="1.2"
            fill="currentColor"
            fillOpacity="0.24"
          />
          <circle cx="24" cy="24" r="2" fill="currentColor" />
        </svg>
      );

    case "flooring":
      /* Hardwood / Laminate Staggered Planks */
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <rect
            x="8"
            y="9"
            width="32"
            height="30"
            rx="3.5"
            stroke="currentColor"
            strokeWidth="2.3"
          />
          <path
            d="M8 19H40M8 29H40"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <path
            d="M21 9V19M30 19V29M17 29V39"
            stroke="currentColor"
            strokeWidth="2.1"
          />
          <rect
            x="21"
            y="19"
            width="9"
            height="10"
            fill="currentColor"
            fillOpacity="0.2"
          />
          <rect
            x="8"
            y="9"
            width="13"
            height="10"
            fill="currentColor"
            fillOpacity="0.12"
          />
        </svg>
      );

    case "paint":
      /* Paint Roller + Fresh Coat Stroke */
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          {/* Roller Cylinder */}
          <rect
            x="9"
            y="8"
            width="24"
            height="11"
            rx="3"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="2.3"
          />
          {/* Roller Wire Frame */}
          <path
            d="M33 13.5H37.5C39.1569 13.5 40.5 14.8431 40.5 16.5V20.5C40.5 22.1569 39.1569 23.5 37.5 23.5H24.5C22.8431 23.5 21.5 24.8431 21.5 26.5V29"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          {/* Handle */}
          <rect
            x="18.5"
            y="29"
            width="6"
            height="11"
            rx="2.5"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="2.3"
          />
          {/* Paint Drop */}
          <path
            d="M12 24.5C12 24.5 9.5 27.5 9.5 29.2C9.5 30.6 10.6 31.7 12 31.7C13.4 31.7 14.5 30.6 14.5 29.2C14.5 27.5 12 24.5 12 24.5Z"
            fill="currentColor"
            fillOpacity="0.28"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      );
  }
}