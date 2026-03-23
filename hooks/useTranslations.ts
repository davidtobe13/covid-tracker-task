"use client";

import { useAppSelector } from "@/hooks/redux";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";

const messages = { en, fr } as const;
type Messages = typeof en;

function getNestedValue(obj: Record<string, unknown>, path: string): string {
  const result = path.split(".").reduce<unknown>((acc, key) => {
    if (acc && typeof acc === "object") {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, obj);
  return (result as string) ?? path;
}

export function useTranslations() {
  const locale = useAppSelector((s) => s.locale.locale);
  const t = (key: string): string => {
    const msg = messages[locale] as unknown as Record<string, unknown>;
    return getNestedValue(msg, key);
  };
  return { t, locale };
}
