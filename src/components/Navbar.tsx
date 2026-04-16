"use client";

import Link from "next/link";
import Image from "next/image";
import { useLocale } from "@/providers/LocaleProvider";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { MobileMenu } from "@/components/MobileMenu";

export function Navbar() {
    const { t } = useLocale();

    return (
        <nav
            className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-border"
            style={{ background: "rgba(242, 241, 237, 0.7)" }}
        >
            <div className="container-krae flex items-center justify-between h-16">
                <Link href="/" className="flex items-center">
                    <Image
                        src="/logo/logoKrae-dark.png"
                        alt="KRAE"
                        width={250}
                        height={50}
                        className="h-9 md:h-12 w-auto scale-110 origin-left"
                        priority
                    />
                </Link>
                <div className="hidden md:flex items-center gap-8">
                    <Link href="/records" className="text-ui text-muted-foreground hover-underline transition-colors hover:text-foreground">{t.nav.records}</Link>
                    <Link href="/experiences" className="text-ui text-muted-foreground hover-underline transition-colors hover:text-foreground">{t.nav.experiences}</Link>
                    <Link href="/archive" className="text-ui text-muted-foreground hover-underline transition-colors hover:text-foreground">{t.nav.archive}</Link>
                    <Link href="/lab" className="text-ui text-muted-foreground hover-underline transition-colors hover:text-foreground">{t.nav.lab}</Link>
                    <Link href="/community" className="text-ui text-muted-foreground hover-underline transition-colors hover:text-foreground">{t.nav.community}</Link>
                    <Link href="/about" className="text-ui text-muted-foreground hover-underline transition-colors hover:text-foreground">{t.nav.about}</Link>
                    <Link href="/contact" className="text-ui text-muted-foreground hover-underline transition-colors hover:text-foreground">{t.nav.contact}</Link>
                    <LanguageSwitcher />
                </div>
                <MobileMenu />
            </div>
        </nav>
    );
}
