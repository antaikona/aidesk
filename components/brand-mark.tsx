// AIDesk (AIKONA) brand mark (approved V3 Soft-Clay · Visor Scanner):
// Rounded corner viewfinder brackets (#DBFE02) framing an offset Kanban grid
// (#1C2ED8 ultramarine + #F2F1EC ceramic + #DBFE02 laser bar) on matte #1E1F21.
// Keep in sync with public/icon.svg.
export type BrandMarkAnimation = "flow" | "stack";

export function BrandMark({ size = 32, animation }: { size?: number; animation?: BrandMarkAnimation }) {
  return (
    <svg
      className={animation ? `brand-mark brand-mark-${animation}` : "brand-mark"}
      width={size}
      height={size}
      viewBox="0 0 128 128"
      fill="none"
      aria-hidden="true"
    >
      <rect className="brand-mark-tile" width="128" height="128" rx="28" fill="#1E1F21" />
      <path
        className="brand-mark-l1"
        d="M22 44V30a8 8 0 0 1 8-8h14M84 22h14a8 8 0 0 1 8 8v14M106 84v14a8 8 0 0 1-8 8H84M44 106H30a8 8 0 0 1-8-8V84"
        stroke="#DBFE02"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g className="brand-mark-ink brand-mark-plan">
        <rect x="34" y="34" width="25" height="60" rx="6" fill="#1C2ED8" />
        <rect x="67" y="34" width="27" height="26" rx="6" fill="#F2F1EC" />
        <rect x="67" y="68" width="6.5" height="26" rx="3.2" fill="#F2F1EC" />
        <rect x="78" y="68" width="4" height="26" rx="2" fill="#DBFE02" />
        <rect x="86" y="68" width="8" height="26" rx="3.5" fill="#F2F1EC" />
      </g>
    </svg>
  );
}
