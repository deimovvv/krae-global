"use client";

import Link from "next/link";
import Image from "next/image";
import { useLocale } from "@/providers/LocaleProvider";
import { records, type RecordEntry } from "@/data/records";
import { RecordPlayer } from "@/components/RecordPlayer";

export function RecordDetailClient({ record }: { record: RecordEntry }) {
    const { t } = useLocale();

    const totalDuration = record.tracklist.reduce((acc, track) => {
        const [m, s] = track.duration.split(":").map(Number);
        return acc + m * 60 + s;
    }, 0);
    const totalMin = Math.floor(totalDuration / 60);
    const totalSec = totalDuration % 60;

    return (
        <main className="min-h-screen pt-32 md:pt-48">
            <div className="container-krae">
                {/* ── Back link ── */}
                <div className="mb-8">
                    <Link
                        href="/records"
                        className="text-ui text-muted-foreground hover-underline transition-colors hover:text-foreground"
                    >
                        {t.recordDetail.back}
                    </Link>
                </div>

                {/* ── Hero ── */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 mb-16">
                    {/* Cover */}
                    <div className="md:col-span-5">
                        <div className="aspect-square bg-surface relative overflow-hidden">
                            {record.cover ? (
                                <Image
                                    src={record.cover}
                                    alt={record.title}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 40vw"
                                    priority
                                />
                            ) : (
                                <div className="absolute inset-0">
                                    <div
                                        className="absolute inset-0"
                                        style={{
                                            background: `
                                                radial-gradient(
                                                    circle at 30% 70%,
                                                    rgba(255,255,255,0.06) 0%,
                                                    transparent 50%
                                                ),
                                                radial-gradient(
                                                    circle at 80% 20%,
                                                    rgba(255,255,255,0.04) 0%,
                                                    transparent 40%
                                                )
                                            `,
                                        }}
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center p-8">
                                        <span
                                            className="text-foreground/[0.05] text-[6rem] md:text-[8rem] leading-none text-center break-words"
                                            style={{
                                                fontFamily: "var(--font-serif)",
                                                fontWeight: 300,
                                            }}
                                        >
                                            {record.title.split(" ")[0]}
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Info */}
                    <div className="md:col-span-7 flex flex-col justify-end">
                        <h1 className="text-foreground mb-4">
                            {record.title.split(" ").slice(0, -1).join(" ")}
                            <br />
                            <span className="text-muted-foreground">
                                {record.title.split(" ").slice(-1)[0]}
                            </span>
                        </h1>

                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-8">
                            <span className="text-meta">{record.artist}</span>
                            <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
                            <span className="text-meta">{record.date}</span>
                            <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
                            <span className="text-meta">{record.format}</span>
                            <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
                            <span className="text-meta">{record.genre}</span>
                        </div>

                        {record.location && (
                            <div className="mb-8">
                                <span className="text-ui text-muted-foreground">
                                    {t.recordDetail.recordedIn} {record.location}
                                </span>
                            </div>
                        )}

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2">
                            {record.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="text-ui text-muted-foreground/70 border border-border px-3 py-1"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="divider mb-16" />

                {/* ── Description ── */}
                <section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 mb-20">
                    <div className="md:col-span-4">
                        <p className="text-ui text-muted-foreground">
                            {t.recordDetail.aboutRecord}
                        </p>
                    </div>
                    <div className="md:col-span-8">
                        {record.description.map((para, i) => (
                            <p
                                key={i}
                                className="text-lg text-muted-foreground leading-relaxed mb-6 last:mb-0"
                            >
                                {para}
                            </p>
                        ))}
                    </div>
                </section>

                <div className="divider mb-16" />

                {/* ── Tracklist / Player ── */}
                <section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 mb-20">
                    <div className="md:col-span-4">
                        <p className="text-ui text-muted-foreground mb-2">
                            {t.recordDetail.tracklist}
                        </p>
                        <p className="text-meta">
                            {record.tracklist.length} {t.recordDetail.tracks} · {totalMin}:{String(totalSec).padStart(2, "0")}
                        </p>
                    </div>
                    <div className="md:col-span-8">
                        {record.embedUrl ? (
                            <RecordPlayer
                                embedUrl={record.embedUrl}
                                tracklist={record.tracklist}
                                albumTitle={record.title}
                                artist={record.artist}
                            />
                        ) : (
                            <div className="space-y-0">
                                {record.tracklist.map((track) => (
                                    <div
                                        key={track.number}
                                        className="group border-b border-border py-4 flex items-center justify-between gap-4 hover:bg-surface-elevated/30 transition-colors duration-500 px-4 -mx-4"
                                    >
                                        <div className="flex items-center gap-5 min-w-0">
                                            <span className="text-meta w-8 shrink-0 text-muted-foreground/50">
                                                {String(track.number).padStart(2, "0")}
                                            </span>
                                            <span className="text-foreground group-hover:translate-x-1 transition-transform duration-500 truncate">
                                                {track.title}
                                            </span>
                                        </div>
                                        <span className="text-meta shrink-0">
                                            {track.duration}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </section>

                <div className="divider mb-16" />

                {/* ── Credits ── */}
                <section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 mb-20">
                    <div className="md:col-span-4">
                        <p className="text-ui text-muted-foreground">
                            {t.recordDetail.credits}
                        </p>
                    </div>
                    <div className="md:col-span-8">
                        <div className="space-y-3">
                            {record.credits.map((credit, i) => (
                                <div
                                    key={i}
                                    className="flex items-baseline justify-between gap-4 border-b border-border/50 pb-3"
                                >
                                    <span className="text-meta text-muted-foreground/70">
                                        {credit.role}
                                    </span>
                                    <span className="text-foreground text-sm">
                                        {credit.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── External Links (if available) ── */}
                {record.links && record.links.length > 0 && (
                    <>
                        <div className="divider mb-16" />
                        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 mb-20">
                            <div className="md:col-span-4">
                                <p className="text-ui text-muted-foreground">
                                    {t.recordDetail.listenOn}
                                </p>
                            </div>
                            <div className="md:col-span-8">
                                <div className="flex flex-wrap gap-4">
                                    {record.links.map((link, i) => (
                                        <a
                                            key={i}
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-ui text-foreground border border-border-strong px-6 py-3 hover:bg-foreground hover:text-background transition-all duration-500"
                                        >
                                            {link.platform}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </section>
                    </>
                )}

                {/* ── Navigation between records ── */}
                <div className="divider mb-12" />
                <nav className="flex items-center justify-between py-8">
                    {(() => {
                        const idx = records.findIndex((r) => r.slug === record.slug);
                        const prev = idx > 0 ? records[idx - 1] : null;
                        const next = idx < records.length - 1 ? records[idx + 1] : null;
                        return (
                            <>
                                <div>
                                    {prev && (
                                        <Link
                                            href={`/records/${prev.slug}`}
                                            className="group"
                                        >
                                            <span className="text-ui text-muted-foreground block mb-1">
                                                {t.recordDetail.prev}
                                            </span>
                                            <span className="text-foreground group-hover:translate-x-[-4px] transition-transform duration-500 inline-block">
                                                {prev.title}
                                            </span>
                                        </Link>
                                    )}
                                </div>
                                <div className="text-right">
                                    {next && (
                                        <Link
                                            href={`/records/${next.slug}`}
                                            className="group"
                                        >
                                            <span className="text-ui text-muted-foreground block mb-1">
                                                {t.recordDetail.next}
                                            </span>
                                            <span className="text-foreground group-hover:translate-x-1 transition-transform duration-500 inline-block">
                                                {next.title}
                                            </span>
                                        </Link>
                                    )}
                                </div>
                            </>
                        );
                    })()}
                </nav>

                <div className="section-gap" />
            </div>
        </main>
    );
}
