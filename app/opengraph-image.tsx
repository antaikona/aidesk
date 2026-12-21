import { ImageResponse } from "next/og";

// The preview image for links to the app (sign-in, templates).
export const alt = "AIDesk — AIKONA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none"><rect width="128" height="128" rx="28" fill="#111CC4"/><defs><clipPath id="triA"><polygon points="64,18 106,108 82,108 64,66 46,108 22,108"/></clipPath></defs><g clip-path="url(#triA)"><rect x="20" y="16" width="8" height="96" fill="#F5F5F4"/><rect x="32" y="16" width="4" height="96" fill="#F5F5F4"/><rect x="40" y="16" width="10" height="96" fill="#F5F5F4"/><rect x="54" y="16" width="6" height="96" fill="#F5F5F4"/><rect x="64" y="16" width="11" height="96" fill="#F5F5F4"/><rect x="79" y="16" width="4" height="96" fill="#F5F5F4"/><rect x="87" y="16" width="9" height="96" fill="#F5F5F4"/><rect x="100" y="16" width="6" height="96" fill="#F5F5F4"/></g><polygon points="18,86 112,56 112,68 18,98" fill="#111CC4"/><polygon points="20,88 110,58 110,65 20,95" fill="#DBFE02"/></svg>`;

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
