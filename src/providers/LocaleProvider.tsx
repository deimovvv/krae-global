"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { dictionaries, type Locale, type Dictionary } from "@/lib/i18n";

interface LocaleContextType {
    locale: Locale;
    t: Dictionary;
    setLocale: (locale: Locale) => void;
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export function LocaleProvider({
    children,
    defaultLocale = "en",
}: {
    children: ReactNode;
    defaultLocale?: Locale;
}) {
    const [locale, setLocaleState] = useState<Locale>(defaultLocale);

    const setLocale = useCallback((newLocale: Locale) => {
        setLocaleState(newLocale);
        if (typeof window !== "undefined") {
            localStorage.setItem("krae-locale", newLocale);
            document.documentElement.lang = newLocale;
        }
    }, []);

    const t = dictionaries[locale];

    return (
        <LocaleContext.Provider value={{ locale, t, setLocale }}>
            {children}
        </LocaleContext.Provider>
    );
}

export function useLocale() {
    const context = useContext(LocaleContext);
    if (!context) throw new Error("useLocale must be used within LocaleProvider");
    return context;
}
