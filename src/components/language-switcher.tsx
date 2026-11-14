"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  locales: [{ code: string; name: string }];
  defaultLocale: string;
  onChange: (locale: string) => void;
}

export function LanguageSwitcher({
  locales,
  defaultLocale,
  onChange,
}: LanguageSwitcherProps) {
  const [locale, setLocale] = useState<string>(defaultLocale);

  useEffect(() => {
    // Read locale from path or cookie
    const pathLocale = window.location.pathname.split("/")[1];
    if (supportedLocales.includes(pathLocale as any)) {
      setLocale(pathLocale as string);
    } else {
      setLocale(defaultLocale);
    }
  }, []);

  const supportedLocales = locales.map((l) => l.code);

  return (
    <div className="flex items-center gap-2">
      {locales.map((lang) => (
        <Button
          key={lang.code}
          variant="outline"
          size="icon"
          className={cn(
            "p-2 rounded-md",
            locale === lang.code ? "signal-ink" : "",
            "flex items-center justify-center w-8 h-8"
          )}
          onClick={() => onChange(lang.code)}
        >
          {lang.nativeName}
        </Button>
      ))}
    </div>
  );
}

// Helper type
type SupportedLocale = "en" | "fr" | "de";

const nativeNames: Record<SupportedLocale, string> = {
  en: "English",
  fr: "Français",
  de: "Deutsch",
};

const displayNames: Record<SupportedLocale, string> = {
  en: "EN",
  fr: "FR",
  de: "DE",
};