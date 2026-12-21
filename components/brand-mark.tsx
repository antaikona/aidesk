import { useId } from "react";

// AIDesk (AIKONA) brand mark (Variant V1): barcode-A cutout on AIKONA
// ultramarine (#111CC4) with an Acid Volt (#DBFE02) diagonal laser cut.
// Keep in sync with public/icon.svg.
export type BrandMarkAnimation = "flow" | "stack";

export function BrandMark({ size = 32, animation }: { size?: number; animation?: BrandMarkAnimation }) {
  const id = useId();
  return (
    <svg
      className={animation ? `brand-mark brand-mark-${animation}` : "brand-mark"}
      width={size}
      height={size}
      viewBox="0 0 128 128"
      fill="none"
      aria-hidden="true"
    >
      <rect className="brand-mark-tile" width="128" height="128" rx="28" fill="#111CC4" />
      <defs>
        <clipPath id={id}>
          <polygon points="64,18 106,108 82,108 64,66 46,108 22,108" />
        </clipPath>
      </defs>
      <g className="brand-mark-ink brand-mark-plan" clipPath={`url(#${id})`}>
        <rect x="20" y="16" width="8" height="96" fill="#F5F5F4" />
        <rect x="32" y="16" width="4" height="96" fill="#F5F5F4" />
        <rect x="40" y="16" width="10" height="96" fill="#F5F5F4" />
        <rect x="54" y="16" width="6" height="96" fill="#F5F5F4" />
        <rect x="64" y="16" width="11" height="96" fill="#F5F5F4" />
        <rect x="79" y="16" width="4" height="96" fill="#F5F5F4" />
        <rect x="87" y="16" width="9" height="96" fill="#F5F5F4" />
        <rect x="100" y="16" width="6" height="96" fill="#F5F5F4" />
      </g>
      <polygon className="brand-mark-l1" points="18,86 112,56 112,68 18,98" fill="#111CC4" />
      <polygon className="brand-mark-l2" points="20,88 110,58 110,65 20,95" fill="#DBFE02" />
    </svg>
  );
}
