"use client";
// The frame of the pages before signing in (sign-in, registration, password
// reset, second factor, linking an account): on wide screens split in two –
// on the left a panel in Flowplan's colours with the logo and one line, on
// the right the page's own column. Phones and narrow windows show only the
// column (app/globals.css, "Sign-in: split layout").
import { useEffect, useState, type ReactNode } from "react";
import { optInDesktopChrome } from "@/lib/desktop-chrome";
import { BrandLogo, useBrand } from "./brand-logo";
import { useLocale, useT } from "./i18n";
import { AuthAmbientBg } from "./auth-ambient-bg";

const AIDESK_TAGLINES_RU: ReadonlyArray<readonly [string, string]> = [
  ["Проекты, заметки и ИИ.", "И 14 вкладок «на потом»."],
  ["Всё важное — здесь.", "Чтобы не потерять снова."],
  ["Идеи в безопасности.", "От ваших же рук."],
  ["Место, где задачи", "двигаются. Ну почти."],
  ["Рабочее пространство.", "На этот раз доведём."],
  ["Не Notion. Не Jira.", "Просто работает."],
  ["Штаб гениальных мыслей.", "И списков покупок."],
];

export function AuthLayout({
  children,
  instanceName = "",
  className = "",
  signedOut = false,
  busy = false,
}: {
  children: ReactNode;
  instanceName?: string;
  className?: string;
  // data-signed-out: the offline service worker (public/sw.js) does not
  // store this page as the app.
  signedOut?: boolean;
  // Signing in is under way: the panel's mark flows (#851); the page says
  // so in its own status.
  busy?: boolean;
}) {
  const t = useT();
  const locale = useLocale();
  const [taglineIdx, setTaglineIdx] = useState(0);
  // The host's or the instance's own logo and name (#1127, lib/branding.ts).
  const brand = useBrand();
  const name = brand.name || instanceName;
  // The desktop app's window frame (desktop 1.5.0, app/desktop-chrome.css):
  // the sign-in pages leave the traffic lights room too, so a signed-out
  // window keeps its frame.
  useEffect(() => {
    optInDesktopChrome();
    setTaglineIdx(Math.floor(Math.random() * AIDESK_TAGLINES_RU.length));
  }, []);
  const ruTagline = AIDESK_TAGLINES_RU[taglineIdx] ?? AIDESK_TAGLINES_RU[0];
  return (
    <main className={`login auth-split${className ? ` ${className}` : ""}`} data-signed-out={signedOut ? "" : undefined}>
      <div className="auth-panel">
        <AuthAmbientBg />
        {brand.logo ? (
          // An own logo carries its own name; Flowplan stays named below it.
          <div className="auth-panel-brand auth-panel-own">
            <BrandLogo size={40} alt={name} />
            <span className="auth-panel-made">{t("Mit Flowplan", "Made with Flowplan")}</span>
          </div>
        ) : (
          <div className="auth-panel-brand">
            <BrandLogo size={34} animation={busy ? "flow" : undefined} />
            <span className="aid-wordmark">AIDesk</span>
            {name && <span className="auth-panel-instance"> · {name}</span>}
          </div>
        )}
        <p className="auth-panel-line">
          {locale === "ru" ? (
            <>
              {ruTagline[0]}
              <br />
              {ruTagline[1]}
            </>
          ) : (
            <>
              {t("Raum für deine", "Room for your")}
              <br />
              {t("nächste große Idee.", "next big idea.")}
            </>
          )}
        </p>
      </div>
      <div className="auth-side">{children}</div>
    </main>
  );
}
