"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/hooks/redux";
import { login } from "@/store/slices/authSlice";
import { useTranslations } from "@/hooks/useTranslations";
import clsx from "clsx";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const dispatch = useAppDispatch();
  const router = useRouter();
  const { t } = useTranslations();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    dispatch(login({ email }));
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-bg flex">
      {/* Left — brand panel */}
      <div
        className="hidden lg:flex lg:w-[44%] flex-col justify-between p-12"
        style={{ backgroundColor: "#1a1a1a", color: "#f5f2ed" }}
      >
        <div>
          <p className="text-xs tracking-[0.2em] uppercase font-mono opacity-50">
            CovidTrack
          </p>
        </div>

        <div>
          <h1
            className="text-5xl leading-[1.1] mb-6"
            style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontStyle: "italic" }}
          >
            Global pandemic
            <br />
            data, clearly.
          </h1>
          <p className="text-sm opacity-50 leading-relaxed max-w-xs">
            Real-time COVID-19 statistics across 231 countries. Five years of
            historical data. Updated continuously.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-8 border-t border-white/10 pt-8">
          {[
            { value: "704M+", label: "Total cases tracked" },
            { value: "231", label: "Countries covered" },
            { value: "5yr", label: "Historical data" },
          ].map((s) => (
            <div key={s.label}>
              <p
                className="text-2xl mb-1"
                style={{ fontFamily: "var(--font-display)", fontWeight: 300 }}
              >
                {s.value}
              </p>
              <p className="text-[11px] opacity-40 leading-tight">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right — form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-[360px]">
          {/* Mobile logo */}
          <p className="text-xs tracking-[0.2em] uppercase font-mono text-muted mb-10 lg:hidden">
            CovidTrack
          </p>

          <h2
            className="text-3xl mb-2"
            style={{ fontFamily: "var(--font-display)", fontWeight: 400 }}
          >
            Sign in
          </h2>
          <p className="text-sm text-muted mb-8">{t("login.hint")}</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">
                {t("login.emailLabel")}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("login.emailPlaceholder")}
                className={clsx(
                  "w-full border px-3.5 py-2.5 text-sm text-ink bg-card rounded",
                  "placeholder-faint outline-none transition-colors",
                  "focus:border-ink",
                  error ? "border-c-red" : "border-border hover:border-border-strong"
                )}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">
                {t("login.passwordLabel")}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={clsx(
                    "w-full border px-3.5 py-2.5 pr-12 text-sm text-ink bg-card rounded",
                    "placeholder-faint outline-none transition-colors",
                    "focus:border-ink",
                    error ? "border-c-red" : "border-border hover:border-border-strong"
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-faint hover:text-muted transition-colors text-xs font-mono"
                >
                  {showPassword ? "hide" : "show"}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs text-c-red">{error}</p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className={clsx(
                "w-full py-2.5 px-4 text-sm font-medium rounded transition-opacity",
                "bg-ink text-bg",
                isLoading ? "opacity-50 cursor-not-allowed" : "hover:opacity-85"
              )}
            >
              {isLoading ? "Signing in…" : t("login.button")}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
