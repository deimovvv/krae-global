"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocale } from "@/providers/LocaleProvider";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

const navLinks = [
    { key: "records" as const, href: "/records" },
    { key: "experiences" as const, href: "/experiences" },
    { key: "archive" as const, href: "/archive" },
    { key: "lab" as const, href: "/lab" },
    { key: "community" as const, href: "/community" },
    { key: "about" as const, href: "/about" },
    { key: "contact" as const, href: "/contact" },
];

export function MobileMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const { t } = useLocale();

    return (
        <>
            {/* Hamburger button */}
            <button
                className="md:hidden text-foreground relative z-[60] w-8 h-8 flex flex-col items-center justify-center gap-1.5"
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? "Close menu" : "Open menu"}
            >
                <span
                    className={`block w-5 h-px bg-foreground transition-all duration-300 ${isOpen ? "rotate-45 translate-y-[3.5px]" : ""
                        }`}
                />
                <span
                    className={`block w-5 h-px bg-foreground transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
                        }`}
                />
            </button>

            {/* Fullscreen Menu */}
            <div
                className={`fixed top-0 left-0 w-screen h-screen bg-background z-[55] md:hidden transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                    }`}
            >
                <div className="flex flex-col items-center justify-center h-full">
                    <nav className="flex flex-col items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.key}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="text-lg tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors duration-300 uppercase"
                            >
                                {t.nav[link.key]}
                            </Link>
                        ))}
                    </nav>

                    <div className="mt-12 pt-8 border-t border-border">
                        <LanguageSwitcher />
                    </div>
                </div>
            </div>
        </>
    );
}
