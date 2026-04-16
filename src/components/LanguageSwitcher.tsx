"use client";

import { useLocale } from "@/providers/LocaleProvider";
import type { Locale } from "@/lib/i18n";

const locales: { code: Locale; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "es", label: "ES" },
];

export function LanguageSwitcher() {
    const { locale, setLocale } = useLocale();

    return (
        <div className="flex items-center gap-1 text-ui">
            {locales.map((l, i) => (
                <span key={l.code} className="flex items-center gap-1">
                    <button
                        onClick={() => setLocale(l.code)}
                        className={`transition-colors duration-300 ${locale === l.code
                                ? "text-foreground"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                        aria-label={`Switch to ${l.label}`}
                    >
                        {l.label}
                    </button>
                    {i < locales.length - 1 && (
                        <span className="text-muted-foreground/40 mx-0.5">/</span>
                    )}
                </span>
            ))}
        </div>
    );
}
