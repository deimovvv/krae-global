"use client";

import Link from "next/link";
import { useLocale } from "@/providers/LocaleProvider";

export default function ExperiencesPage() {
    const { t } = useLocale();

    const experiences = [
        { title: "Investigación de Campo — Uspallata", date: "2026.03", location: "Mendoza", href: "/experiences/uspallata-field-research" }
    ];

    return (
        <main className="min-h-screen pt-32 md:pt-48">
            <div className="container-krae">
                <p className="text-ui text-muted-foreground mb-8">{t.experiences.section}</p>
                <h1 className="text-foreground max-w-4xl mb-8">
                    {t.experiences.heading1}
                    <br />
                    <span className="text-muted-foreground">{t.experiences.heading2}</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mb-16">
                    {t.experiences.description}
                </p>

                <div className="divider mb-16" />

                {/* Timeline-style layout */}
                <div className="space-y-0">
                    {experiences.map((event, i) => (
                        <Link
                            key={i}
                            href={event.href}
                            className="group border-b border-border py-8 md:py-12 cursor-pointer flex items-baseline justify-between gap-8 hover:bg-surface-elevated/50 transition-colors duration-500 px-4 -mx-4"
                        >
                            <div className="flex items-baseline gap-8">
                                <span className="text-meta hidden md:block w-24">{event.date}</span>
                                <h3 className="text-xl md:text-2xl text-foreground group-hover:translate-x-2 transition-transform duration-500">
                                    {event.title}
                                </h3>
                            </div>
                            <span className="text-meta">{event.location}</span>
                        </Link>
                    ))}
                </div>

                <div className="section-gap" />
            </div>
        </main>
    );
}
