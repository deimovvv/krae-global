"use client";

import Link from "next/link";
import { useState } from "react";
import { useLocale } from "@/providers/LocaleProvider";
import { records } from "@/data/records";

type Filter = "All" | "Records" | "Experiences";

const allItems = [
    ...records.map((r) => ({
        id: r.slug,
        title: r.title,
        type: "Record" as const,
        year: r.year,
        href: `/records/${r.slug}`,
    })),
    {
        id: "uspallata-field-research",
        title: "Investigación de Campo — Uspallata",
        type: "Experience" as const,
        year: "2026",
        href: "/experiences/uspallata-field-research",
    },
]
    .sort((a, b) => parseInt(b.year) - parseInt(a.year))
    .map((item, i, arr) => ({ ...item, absoluteNumber: arr.length - i }));

export default function ArchivePage() {
    const { t } = useLocale();
    const [currentFilter, setCurrentFilter] = useState<Filter>("All");

    const filters: { key: Filter; label: string }[] = [
        { key: "All", label: t.archive.filterAll },
        { key: "Records", label: t.archive.filterRecords },
        { key: "Experiences", label: t.archive.filterExperiences },
    ];

    const filteredItems =
        currentFilter === "All"
            ? allItems
            : allItems.filter((item) => item.type === currentFilter.slice(0, -1));

    return (
        <main className="min-h-screen pt-32 md:pt-48">
            <div className="container-krae">
                <p className="text-ui text-muted-foreground mb-8">{t.archive.section}</p>
                <h1 className="text-foreground max-w-4xl mb-8">
                    {t.archive.heading1}
                    <br />
                    <span className="text-muted-foreground">{t.archive.heading2}</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mb-16">
                    {t.archive.description}
                </p>

                <div className="divider mb-16" />

                {/* Filter bar */}
                <div className="flex items-center gap-6 mb-12 overflow-x-auto pb-4">
                    {filters.map((filter) => (
                        <button
                            key={filter.key}
                            onClick={() => setCurrentFilter(filter.key)}
                            className={`text-ui whitespace-nowrap transition-colors duration-300 ${
                                currentFilter === filter.key
                                    ? "text-foreground"
                                    : "text-muted-foreground hover:text-foreground"
                            }`}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>

                {/* Archive list mode */}
                <div className="space-y-0">
                    {filteredItems.length === 0 && (
                        <p className="text-ui text-muted-foreground py-8 border-t border-border mt-[-1px]">
                            {t.archive.empty}
                        </p>
                    )}
                    {filteredItems.map((item) => (
                        <Link
                            href={item.href}
                            key={item.id}
                            className="group border-b border-border py-6 flex items-center justify-between gap-4 hover:bg-surface-elevated/50 transition-colors duration-500 px-4 -mx-4"
                        >
                            <div className="flex items-center gap-6 min-w-0">
                                <span className="text-meta hidden md:block w-16 shrink-0 text-muted-foreground/50">
                                    {String(item.absoluteNumber).padStart(3, "0")}
                                </span>
                                <h3 className="text-lg text-foreground truncate group-hover:translate-x-1 transition-transform duration-500">
                                    {item.title}
                                </h3>
                            </div>
                            <div className="flex items-center gap-6 shrink-0">
                                <span className="text-ui text-muted-foreground hidden md:block">
                                    {item.type}
                                </span>
                                <span className="text-meta">{item.year}</span>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="section-gap" />
            </div>
        </main>
    );
}
