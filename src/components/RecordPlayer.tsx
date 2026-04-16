"use client";

import { KraePlayer } from "@/components/KraePlayer";

interface Track {
    number: number;
    title: string;
    duration: string;
}

interface RecordPlayerProps {
    embedUrl: string;
    tracklist: Track[];
    albumTitle: string;
    artist: string;
}

export function RecordPlayer({ embedUrl, tracklist, albumTitle, artist }: RecordPlayerProps) {
    return (
        <KraePlayer
            embedUrl={embedUrl}
            tracklist={tracklist}
            albumTitle={albumTitle}
            artist={artist}
        />
    );
}
