import React from "react";

/**
 * HandwritingMaker icon set. Two-tone line icons drawn to match the "Hw"
 * monogram: a navy main stroke (currentColor, brand navy by default) and a
 * light-blue "ink" accent stroke, with rounded caps like a pen line.
 */
export type BrandIconName =
  | "pen"
  | "idea"
  | "sliders"
  | "text"
  | "palette"
  | "page"
  | "image"
  | "check"
  | "reset"
  | "school"
  | "home"
  | "learner"
  | "tool"
  | "article"
  | "printer"
  | "search"
  | "author";

const ACCENT = "#7FA8D8";

// Each icon: [main paths, accent paths]
const PATHS: Record<BrandIconName, [string[], string[]]> = {
  pen: [
    ["M15.5 4.5l4 4L9 19l-5 1 1-5z", "M13.5 6.5l4 4"],
    ["M3.5 21.5c3-1.2 5.5-.4 8 0s4.5.2 6.5-1"],
  ],
  idea: [
    ["M9 17.5h6", "M10 21h4", "M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V17h5.2v-1.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"],
    ["M12 7.5c-1.5 0-2.5 1-2.5 2.5"],
  ],
  sliders: [
    ["M4 6h16", "M4 12h16", "M4 18h16"],
    ["M9 4v4", "M15 10v4", "M7 16v4"],
  ],
  text: [
    ["M5 6V4.5h14V6", "M12 4.5V19", "M9 19h6"],
    ["M4 21.5c2.5-1 5-1 8 0s5.5 1 8 0"],
  ],
  palette: [
    ["M12 3a9 9 0 1 0 0 18c1.4 0 2-1 1.5-2.2-.6-1.4.3-2.8 1.8-2.8H18a3 3 0 0 0 3-3c0-5.5-4-10-9-10z"],
    ["M7.5 11.5h.01", "M10 7.5h.01", "M14.5 7.5h.01", "M17 11h.01"],
  ],
  page: [
    ["M6 2.5h8.5L19 7v14.5H6z", "M14.5 2.5V7H19"],
    ["M9 12h7", "M9 15.5h7", "M9 19h4"],
  ],
  image: [
    ["M3.5 5h17v14h-17z"],
    ["M3.5 16l5-5 4 4 2.5-2.5 5 5", "M15.5 9h.01"],
  ],
  check: [["M4.5 12.5l5 5 10-11"], []],
  reset: [
    ["M4 12a8 8 0 1 0 2.4-5.7"],
    ["M4 3.5v4.5h4.5"],
  ],
  school: [
    ["M3 10l9-5.5 9 5.5", "M5 10v9.5h14V10", "M10 19.5v-5h4v5"],
    ["M2.5 21.5h19"],
  ],
  home: [
    ["M3.5 11L12 4l8.5 7", "M5.5 9.5v10h13v-10"],
    ["M10 19.5v-4.5h4v4.5"],
  ],
  learner: [
    ["M12 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z", "M5 20.5c.6-3.8 3.4-6 7-6s6.4 2.2 7 6"],
    ["M17.5 3.5l.7 1.4 1.4.7-1.4.7-.7 1.4-.7-1.4-1.4-.7 1.4-.7z"],
  ],
  tool: [
    ["M4 7.5h10", "M4 16.5h6", "M18 7.5h2", "M14 16.5h6"],
    ["M16 5.5v4", "M12 14.5v4"],
  ],
  article: [
    ["M12 6.5C10 5 7 4.5 3.5 5v14c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z", "M12 6.5v14"],
    ["M6 9h3.5", "M6 12.5h3.5", "M14.5 9H18"],
  ],
  printer: [
    ["M7 8V3.5h10V8", "M7 17H4.5V9.5a1.5 1.5 0 0 1 1.5-1.5h12a1.5 1.5 0 0 1 1.5 1.5V17H17", "M7 13.5h10v7H7z"],
    ["M9.5 16.5h5", "M16.5 11h.01"],
  ],
  search: [
    ["M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13z", "M15.5 15.5l5 5"],
    ["M7.5 10.5a3 3 0 0 1 3-3"],
  ],
  author: [
    ["M14.5 4.5l3 3L9 16l-4 1 1-4z"],
    ["M4 20.5c3-1.5 6-1.5 9 0s5 1 7-.5"],
  ],
};

interface BrandIconProps {
  name: BrandIconName;
  size?: number;
  className?: string;
  /** Accessible label; omit for decorative icons. */
  title?: string;
}

export default function BrandIcon({ name, size = 20, className = "", title }: BrandIconProps) {
  const [main, accent] = PATHS[name];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block shrink-0 ${className}`}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {main.map((d, i) => (
        <path key={`m${i}`} d={d} stroke="currentColor" />
      ))}
      {accent.map((d, i) => (
        <path key={`a${i}`} d={d} stroke={ACCENT} />
      ))}
    </svg>
  );
}

/** Icon inside a soft brand-tinted tile, used for section and card icons. */
export function BrandIconTile({ name, size = 22, className = "" }: { name: BrandIconName; size?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center justify-center rounded-xl bg-brand-soft text-brand ${className}`}>
      <BrandIcon name={name} size={size} />
    </span>
  );
}
