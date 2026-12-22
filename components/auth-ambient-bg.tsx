"use client";

import { useEffect, useRef } from "react";

type Color4BgInstance = {
  destroy?: () => void;
  update?: (key: string, value: unknown) => void;
  _update?: () => void;
};

type Color4BgGlobal = {
  AmbientLightBg?: new (opts: {
    dom: string;
    colors: string[];
    seed?: number;
    loop?: boolean;
  }) => Color4BgInstance;
};

declare global {
  interface Window {
    Color4Bg?: Color4BgGlobal;
    C4B_SPEED?: number;
  }
}

const SCRIPT_SRC = "/vendor/color4bg/AmbientLightBg.min.js?v=1";
const CONTAINER_ID = "aid-auth-ambient";

// Distinct WebGL palettes & seeds per theme:
// - Light: clean cobalt + azure + ice blue (no muddy dark corner)
// - Dark: deep obsidian + midnight indigo + cyan neon glow (cyberpunk night mood)
const LIGHT_COLORS = ["#1D4ED8", "#2563EB", "#3B82F6", "#60A5FA", "#93C5FD", "#4F46E5"];
const DARK_COLORS = ["#050716", "#0B1142", "#1A2FB8", "#00B8D9", "#3B42F6", "#060920"];
const LIGHT_SEED = 512;
const DARK_SEED = 7319;

function isDarkTheme(): boolean {
  const el = document.documentElement;
  if (el.classList.contains("dark")) return true;
  const attr = el.getAttribute("data-theme");
  if (attr === "dark") return true;
  if (attr === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function loadScriptOnce(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
    if (existing) {
      if (window.Color4Bg?.AmbientLightBg) {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("color4bg load error")), { once: true });
      return;
    }
    const sc = document.createElement("script");
    sc.src = src;
    sc.async = true;
    sc.onload = () => resolve();
    sc.onerror = () => reject(new Error("color4bg load error"));
    document.head.appendChild(sc);
  });
}

export function AuthAmbientBg() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 960px)").matches) return;

    let cancelled = false;
    let inst: Color4BgInstance | null = null;
    let currentDark = isDarkTheme();
    let rafId = 0;

    // Normalize speed across 60Hz / 120Hz displays
    window.C4B_SPEED = 0.28;
    let frames = 0;
    let t0 = 0;
    const probe = (t: number) => {
      if (cancelled) return;
      if (!t0) t0 = t;
      if (++frames < 8) {
        rafId = requestAnimationFrame(probe);
      } else {
        const hz = Math.min(1000 / Math.max((t - t0) / (frames - 1), 1), 144);
        window.C4B_SPEED = (0.28 * 60) / hz;
      }
    };
    rafId = requestAnimationFrame(probe);

    const mount = () => {
      if (cancelled || !window.Color4Bg?.AmbientLightBg) return;
      if (inst?.destroy) {
        try {
          inst.destroy();
        } catch {
          // ignore
        }
      }
      host.innerHTML = "";
      try {
        inst = new window.Color4Bg.AmbientLightBg({
          dom: CONTAINER_ID,
          colors: currentDark ? DARK_COLORS : LIGHT_COLORS,
          seed: currentDark ? DARK_SEED : LIGHT_SEED,
          loop: true,
        });
        host.dataset.ready = "1";
      } catch {
        // WebGL unavailable — CSS fallback stays visible
      }
    };

    void loadScriptOnce(SCRIPT_SRC)
      .then(() => mount())
      .catch(() => {
        // Fallback CSS gradient remains
      });

    const mo = new MutationObserver(() => {
      const nextDark = isDarkTheme();
      if (nextDark === currentDark) return;
      currentDark = nextDark;
      mount();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      mo.disconnect();
      if (inst?.destroy) {
        try {
          inst.destroy();
        } catch {
          // ignore
        }
      }
      host.innerHTML = "";
    };
  }, []);

  return <div ref={ref} id={CONTAINER_ID} className="auth-ambient-bg" aria-hidden="true" />;
}
