"use client";

import Link from "next/link";
import Image from "next/image";
import { useLocale } from "@/providers/LocaleProvider";
import { records } from "@/data/records";

export default function RecordsPage() {
    const { t } = useLocale();

    return (
        <main className="min-h-screen pt-32 md:pt-48">
            <div className="container-krae">
                <p className="text-ui text-muted-foreground mb-8">{t.records.section}</p>
                <h1 className="text-foreground max-w-4xl mb-8">
                    {t.records.heading1}
                    <br />
                    <span className="text-muted-foreground">{t.records.heading2}</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mb-16">
                    {t.records.description}
                </p>

                <div className="divider mb-16" />

                {/* ── Records Grid ── */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
                    {records.map((record, i) => (
                        <Link
                            key={record.slug}
                            href={`/records/${record.slug}`}
                            className="bg-background group cursor-pointer block"
                        >
                            {/* Cover area */}
                            <div className="aspect-square bg-surface relative overflow-hidden">
                                {record.cover ? (
                                    <Image
                                        src={record.cover}
                                        alt={record.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    />
                                ) : (
                                    <div
                                        className="absolute inset-0 opacity-[0.07] group-hover:opacity-[0.12] transition-opacity duration-700"
                                        style={{
                                            background: `
                                                radial-gradient(
                                                    ellipse at ${30 + i * 12}% ${40 + i * 8}%,
                                                    rgba(255,255,255,0.4) 0%,
                                                    transparent 60%
                                                )
                                            `,
                                        }}
                                    />
                                )}
                                {/* Index overlay */}
                                <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6">
                                    <span
                                        className="text-[4rem] md:text-[5rem] leading-none font-extralight text-foreground/[0.06] group-hover:text-foreground/[0.12] transition-colors duration-700"
                                        style={{ fontFamily: "var(--font-grotesk)" }}
                                    >
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                </div>
                                {/* Format badge */}
                                <div className="absolute top-4 right-4 md:top-6 md:right-6">
                                    <span className="text-ui text-muted-foreground/60 group-hover:text-muted-foreground transition-colors duration-500">
                                        {record.format}
                                    </span>
                                </div>
                                {/* Hover gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>
                            {/* Info */}
                            <div className="p-6 md:p-8">
                                <h3 className="text-lg text-foreground mb-1 group-hover:translate-x-1.5 transition-transform duration-500">
                                    {record.title}
                                </h3>
                                <div className="flex items-center gap-3">
                                    <p className="text-meta">{record.year}</p>
                                    <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
                                    <p className="text-meta">{record.genre.split(" / ")[0]}</p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="section-gap" />
            </div>
        </main>
    );
}
