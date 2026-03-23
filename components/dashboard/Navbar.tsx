"use client";

import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { logout } from "@/store/slices/authSlice";
import { setLocale } from "@/store/slices/localeSlice";
import { useRouter } from "next/navigation";
import { useTranslations } from "@/hooks/useTranslations";
import { Locale } from "@/types/covid";

export default function Navbar() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { t, locale } = useTranslations();
  const user = useAppSelector((s) => s.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    router.push("/login");
  };

  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-14 items-center justify-between">
          <div className="flex items-center gap-6">
            <p
              className="text-sm tracking-[0.12em] uppercase text-muted"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              CovidTrack
            </p>
            <div className="hidden sm:block h-3.5 w-px bg-border" />
            <p className="hidden sm:block text-xs text-faint">{t("nav.subtitle")}</p>
          </div>

          <div className="flex items-center gap-5">
            {/* Locale */}
            <div className="flex items-center gap-0.5">
              {(["en", "fr"] as Locale[]).map((l) => (
                <button
                  key={l}
                  onClick={() => dispatch(setLocale(l))}
                  className={`px-2 py-0.5 text-xs rounded transition-colors font-mono ${
                    locale === l
                      ? "text-ink font-medium"
                      : "text-faint hover:text-muted"
                  }`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>

            <div className="h-3.5 w-px bg-border" />

            {user && (
              <span className="hidden sm:block text-xs text-muted">{user.email}</span>
            )}

            <button
              onClick={handleLogout}
              className="text-xs text-muted hover:text-c-red transition-colors"
            >
              {t("nav.logout")}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
