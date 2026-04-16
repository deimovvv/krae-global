import { notFound } from "next/navigation";
import { records, getRecordBySlug } from "@/data/records";
import { RecordDetailClient } from "@/components/RecordDetailClient";
import type { Metadata } from "next";

/* ── Static params for all known records ── */
export function generateStaticParams() {
    return records.map((r) => ({ slug: r.slug }));
}

/* ── Dynamic metadata ── */
export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const record = getRecordBySlug(slug);
    if (!record) return { title: "Record Not Found" };

    return {
        title: `${record.title} — ${record.artist}`,
        description: record.description[0],
        openGraph: {
            title: `${record.title} — ${record.artist}`,
            description: record.description[0],
            type: "music.album",
            ...(record.cover && {
                images: [{ url: record.cover, alt: record.title }],
            }),
        },
        twitter: {
            card: "summary_large_image",
            title: `${record.title} — ${record.artist}`,
            description: record.description[0],
            ...(record.cover && { images: [record.cover] }),
        },
    };
}

/* ── Page Component ── */
export default async function RecordDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const record = getRecordBySlug(slug);
    if (!record) notFound();

    return <RecordDetailClient record={record} />;
}
