"use client";
import { useTranslations } from "@/hooks/useTranslations";

interface ErrorStateProps {
  onRetry?: () => void;
}

export default function ErrorState({ onRetry }: ErrorStateProps) {
  const { t } = useTranslations();
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
      <p className="text-sm text-muted">{t("dashboard.error")}</p>
      {onRetry && (
        <button onClick={onRetry} className="text-xs text-c-blue hover:underline">
          {t("dashboard.retry")}
        </button>
      )}
    </div>
  );
}
