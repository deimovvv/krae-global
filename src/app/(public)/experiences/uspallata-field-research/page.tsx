"use client";

import Link from "next/link";
import { useLocale } from "@/providers/LocaleProvider";

export default function UspallatePage() {
    const { t } = useLocale();

    return (
        <main className="min-h-screen pt-32 md:pt-48">
            <div className="container-krae">
                {/* ── Header ── */}
                <div className="mb-4">
                    <Link
                        href="/experiences"
                        className="text-ui text-muted-foreground hover-underline transition-colors hover:text-foreground"
                    >
                        {t.uspallata.back}
                    </Link>
                </div>

                <p className="text-ui text-muted-foreground mb-8">
                    {t.uspallata.section}
                </p>

                <h1 className="text-foreground max-w-5xl mb-6">
                    {t.uspallata.heading1}
                    <br />
                    <span className="text-muted-foreground">{t.uspallata.heading2}</span>
                </h1>

                <div className="flex flex-wrap items-baseline gap-x-12 gap-y-2 mb-16">
                    <span className="text-meta">21 — 22 Mar 2026</span>
                    <span className="text-meta">Uspallata, Mendoza</span>
                    <span className="text-meta">2 días · 1 noche</span>
                </div>

                <div className="divider mb-16" />

                {/* ── Description ── */}
                <section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 mb-20">
                    <div className="md:col-span-4">
                        <p className="text-ui text-muted-foreground">
                            {t.uspallata.aboutTitle}
                        </p>
                    </div>
                    <div className="md:col-span-8">
                        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                            {t.uspallata.aboutP1}
                        </p>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            {t.uspallata.aboutP2}
                        </p>
                    </div>
                </section>

                {/* ── Logistics ── */}
                <section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 mb-20">
                    <div className="md:col-span-4">
                        <p className="text-ui text-muted-foreground">
                            {t.uspallata.logistics}
                        </p>
                    </div>
                    <div className="md:col-span-8">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div>
                                <p className="text-ui text-muted-foreground mb-2">{t.uspallata.meetingPoint}</p>
                                <p className="text-foreground">{t.uspallata.meetingPointValue}</p>
                            </div>
                            <div>
                                <p className="text-ui text-muted-foreground mb-2">{t.uspallata.mobility}</p>
                                <p className="text-foreground">{t.uspallata.mobilityValue}</p>
                            </div>
                            <div>
                                <p className="text-ui text-muted-foreground mb-2">{t.uspallata.stay}</p>
                                <p className="text-foreground">{t.uspallata.stayValue}</p>
                            </div>
                            <div>
                                <p className="text-ui text-muted-foreground mb-2">{t.uspallata.meals}</p>
                                <p className="text-foreground">{t.uspallata.mealsValue}</p>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="divider mb-16" />

                {/* ── What's Included ── */}
                <section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 mb-20">
                    <div className="md:col-span-4">
                        <p className="text-ui text-muted-foreground">
                            {t.uspallata.includesTitle}
                        </p>
                    </div>
                    <div className="md:col-span-8">
                        <ul className="space-y-4">
                            {t.uspallata.includes.map((item, i) => (
                                <li
                                    key={i}
                                    className="flex items-start gap-4 text-foreground"
                                >
                                    <span className="text-meta mt-1 shrink-0">
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                    <span className="text-base leading-relaxed">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <div className="divider mb-16" />

                {/* ── Schedule ── */}
                <section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 mb-20">
                    <div className="md:col-span-4">
                        <p className="text-ui text-muted-foreground">
                            {t.uspallata.scheduleTitle}
                        </p>
                    </div>
                    <div className="md:col-span-8">
                        <div className="space-y-0">
                            {t.uspallata.schedule.map((slot, i) => (
                                <div
                                    key={i}
                                    className="border-b border-border py-5 flex items-start gap-6"
                                >
                                    <span className="text-meta w-16 shrink-0 pt-0.5">
                                        {slot.time}
                                    </span>
                                    <div>
                                        <p className="text-foreground font-medium mb-1">
                                            {slot.activity}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            {slot.detail}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── CTA ── */}
                <section className="text-center py-20">
                    <p className="text-muted-foreground mb-8 text-lg">
                        {t.uspallata.cta}
                    </p>
                    <Link
                        href="/contact"
                        className="inline-block border border-foreground text-foreground px-10 py-4 text-ui hover:bg-foreground hover:text-background transition-colors duration-500"
                    >
                        {t.uspallata.ctaButton}
                    </Link>
                </section>

                <div className="section-gap" />
            </div>
        </main>
    );
}
