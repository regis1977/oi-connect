import type { CSSProperties } from "react";

type TopoFieldProps = {
  className?: string;
  style?: CSSProperties;
};

/**
 * Lightweight SSB topographic background.
 * A quiet grid and slowly drifting contour lines create depth without
 * competing with the page content.
 */
export default function TopoField({ className = "", style }: TopoFieldProps) {
  return (
    <div aria-hidden="true" className={`ssb-topo ${className}`} style={style}>
      <div className="ssb-topo__grid" />
      <svg className="ssb-topo__contours" viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMid slice">
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M-180 170 C80 20 180 360 420 205 S760 30 970 190 1280 370 1600 150" />
          <path d="M-180 205 C80 55 180 395 420 240 S760 65 970 225 1280 405 1600 185" />
          <path d="M-180 240 C80 90 180 430 420 275 S760 100 970 260 1280 440 1600 220" />
          <path d="M-180 275 C80 125 180 465 420 310 S760 135 970 295 1280 475 1600 255" />
          <path d="M-180 590 C90 420 230 760 470 590 S790 430 1010 600 1320 760 1600 540" />
          <path d="M-180 625 C90 455 230 795 470 625 S790 465 1010 635 1320 795 1600 575" />
          <path d="M-180 660 C90 490 230 830 470 660 S790 500 1010 670 1320 830 1600 610" />
          <path d="M-180 695 C90 525 230 865 470 695 S790 535 1010 705 1320 865 1600 645" />
          <path d="M180 -100 C360 120 90 300 290 470 S520 770 300 1100" />
          <path d="M215 -100 C395 120 125 300 325 470 S555 770 335 1100" />
          <path d="M250 -100 C430 120 160 300 360 470 S590 770 370 1100" />
          <path d="M1040 -100 C850 120 1160 310 960 500 S760 800 990 1100" />
          <path d="M1075 -100 C885 120 1195 310 995 500 S795 800 1025 1100" />
          <path d="M1110 -100 C920 120 1230 310 1030 500 S830 800 1060 1100" />
        </g>
      </svg>
      <div className="ssb-topo__vignette" />
    </div>
  );
}
