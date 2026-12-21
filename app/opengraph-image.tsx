import { ImageResponse } from "next/og";

// The preview image for links to the app (sign-in, templates).
export const alt = "AIDesk — AIKONA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none"><rect width="128" height="128" rx="28" fill="#1E1F21"/><path d="M22 44V30a8 8 0 0 1 8-8h14M84 22h14a8 8 0 0 1 8 8v14M106 84v14a8 8 0 0 1-8 8H84M44 106H30a8 8 0 0 1-8-8V84" stroke="#DBFE02" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><rect x="34" y="34" width="25" height="60" rx="6" fill="#1C2ED8"/><rect x="67" y="34" width="27" height="26" rx="6" fill="#F2F1EC"/><rect x="67" y="68" width="6.5" height="26" rx="3.2" fill="#F2F1EC"/><rect x="78" y="68" width="4" height="26" rx="2" fill="#DBFE02"/><rect x="86" y="68" width="8" height="26" rx="3.5" fill="#F2F1EC"/></svg>`;

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#F5F5F4", color: "#151516" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/svg+xml;base64,${Buffer.from(mark).toString("base64")}`} width={84} height={84} alt="" />
          <span style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1 }}>AIDesk</span>
          <span style={{ fontSize: 24, fontWeight: 600, color: "#111CC4", letterSpacing: 1.5, marginLeft: 8 }}>AIKONA</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: -2, lineHeight: 1.06 }}>Задачи, проекты и знания команды.</div>
          <div style={{ fontSize: 32, color: "#55555A", lineHeight: 1.3 }}>
            Self-hosted рабочее пространство AIKONA на базе Flowplan (AGPL-3.0).
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <div style={{ display: "flex", height: 10, width: 160, background: "#111CC4", borderRadius: 2 }} />
          <div style={{ display: "flex", height: 10, width: 44, background: "#DBFE02", borderRadius: 2 }} />
        </div>
      </div>
    ),
    size,
  );
}
