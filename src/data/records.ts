/* ════════════════════════════════════════════════
   KRAE — Records Data
   Each record is a node in the KRAE sonic ecosystem.
   ════════════════════════════════════════════════ */

export interface Track {
    number: number;
    title: string;
    duration: string;
}

export interface Credit {
    role: string;
    name: string;
}

export interface RecordEntry {
    slug: string;
    title: string;
    subtitle?: string;
    artist: string;
    year: string;
    date: string;           // Full release date
    format: string;         // EP, LP, Single, etc.
    genre: string;
    location?: string;      // Where it was recorded
    cover?: string;         // Path to cover image in /public/images/records/
    description: string[];  // Multiple paragraphs
    tracklist: Track[];
    credits: Credit[];
    embedUrl?: string;      // SoundCloud / Bandcamp embed URL
    embedType?: "soundcloud" | "bandcamp" | "youtube";
    links?: { platform: string; url: string }[];
    tags: string[];
}

/* ── Records Catalog ── */
export const records: RecordEntry[] = [
    {
        slug: "ecos-del-travertino",
        title: "Ecos del Travertino",
        artist: "KRAE",
        year: "2026",
        date: "17 Mar 2026",
        format: "EP",
        genre: "Experimental / Ambient",
        location: "Buenos Aires",
        cover: "/images/ecos-del-travertino.jpg",
        description: [
            "Tres piezas que exploran la resonancia del travertino — piedra porosa, sedimentaria, formada por capas de tiempo. Cada track es un eco que atraviesa la materia, revelando las frecuencias ocultas dentro de la estructura geológica.",
            "Una colaboración que abre con Deimov & oyokai y se expande en dos piezas instrumentales de KRAE, donde la textura mineral se convierte en paisaje sonoro.",
        ],
        tracklist: [
            { number: 1, title: "Deimov & oyokai - Ecos del travertino", duration: "4:01" },
            { number: 2, title: "KRAE001", duration: "2:36" },
            { number: 3, title: "KRAE002", duration: "4:31" },
        ],
        credits: [
            { role: "Producción", name: "KRAE" },
            { role: "Colaboración", name: "Deimov & oyokai" },
            { role: "Mezcla", name: "KRAE" },
            { role: "Masterización", name: "KRAE" },
        ],
        embedUrl: "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/playlists/2207742776&color=%23ff5500&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false",
        embedType: "soundcloud",
        links: [
            { platform: "SoundCloud", url: "https://soundcloud.com/krae-616192608/sets/ecos-del-travertino" },
        ],
        tags: ["ambient", "experimental", "travertino", "colaboración"],
    },
    {
        slug: "fragmentos-del-silencio",
        title: "Fragmentos del Silencio",
        artist: "KRAE",
        year: "2025",
        date: "15 Nov 2025",
        format: "EP",
        genre: "Experimental / Ambient",
        location: "Buenos Aires",
        description: [
            "Cinco piezas construidas a partir del silencio. Cada fragmento es una exploración del espacio entre los sonidos — las pausas que contienen más información que las notas.",
            "Grabado durante sesiones nocturnas en un espacio abandonado del barrio de San Telmo, donde la arquitectura se convirtió en instrumento y la reverberación natural del lugar dictó la estructura de cada composición.",
        ],
        tracklist: [
            { number: 1, title: "Umbral", duration: "4:32" },
            { number: 2, title: "Grieta", duration: "6:18" },
            { number: 3, title: "Eco Interior", duration: "3:45" },
            { number: 4, title: "Materia Oscura", duration: "7:02" },
            { number: 5, title: "Residuo", duration: "5:11" },
        ],
        credits: [
            { role: "Producción", name: "KRAE" },
            { role: "Grabación de campo", name: "KRAE" },
            { role: "Mezcla", name: "KRAE" },
            { role: "Masterización", name: "KRAE" },
        ],
        tags: ["ambient", "experimental", "field-recording", "nocturno"],
    },
    {
        slug: "territorio-sonoro",
        title: "Territorio Sonoro",
        artist: "KRAE",
        year: "2025",
        date: "22 Jul 2025",
        format: "LP",
        genre: "Electroacoustic / Sound Art",
        location: "Mendoza",
        description: [
            "Un mapa sonoro de territorios inexplorados. Grabaciones de campo procesadas y recompuestas en un paisaje electroacústico que difumina los límites entre lo natural y lo sintético.",
            "El álbum documenta tres meses de investigación en la precordillera mendocina, donde cada pista corresponde a una coordenada geográfica específica y un momento particular del día.",
        ],
        tracklist: [
            { number: 1, title: "Coordenada I — Amanecer", duration: "8:14" },
            { number: 2, title: "Piedra y Viento", duration: "5:47" },
            { number: 3, title: "Estratos", duration: "6:33" },
            { number: 4, title: "Río Seco", duration: "4:20" },
            { number: 5, title: "Coordenada II — Mediodía", duration: "7:58" },
            { number: 6, title: "Erosión", duration: "5:02" },
            { number: 7, title: "Mineral", duration: "3:48" },
            { number: 8, title: "Coordenada III — Noche", duration: "9:15" },
        ],
        credits: [
            { role: "Composición", name: "KRAE" },
            { role: "Grabación de campo", name: "KRAE" },
            { role: "Síntesis", name: "KRAE" },
            { role: "Mezcla y Master", name: "KRAE" },
        ],
        tags: ["electroacoustic", "field-recording", "landscape", "precordillera"],
    },
];

/* ── Helpers ── */
export function getRecordBySlug(slug: string): RecordEntry | undefined {
    return records.find((r) => r.slug === slug);
}

export function getAllRecordSlugs(): string[] {
    return records.map((r) => r.slug);
}
