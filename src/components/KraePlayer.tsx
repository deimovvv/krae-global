"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface Track {
    number: number;
    title: string;
    duration: string;
}

interface KraePlayerProps {
    embedUrl: string;
    tracklist: Track[];
    albumTitle: string;
    artist: string;
}

/**
 * KraePlayer — Custom audio player wrapping a hidden SoundCloud iframe.
 * Layout: Tracklist on top → Playback controls at the bottom.
 */
export function KraePlayer({ embedUrl, tracklist, albumTitle, artist }: KraePlayerProps) {
    const iframeRef = useRef<HTMLIFrameElement>(null);
    const widgetRef = useRef<any>(null);
    const progressInterval = useRef<NodeJS.Timeout | null>(null);

    const [isReady, setIsReady] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [hasStarted, setHasStarted] = useState(false);
    const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
    const [progress, setProgress] = useState(0);
    const [currentTime, setCurrentTime] = useState("0:00");
    const [trackDuration, setTrackDuration] = useState("0:00");
    const [scTrackCount, setScTrackCount] = useState(0);
    const [scTracks, setScTracks] = useState<{ title: string; duration: string }[]>([]);

    // Load SC Widget API script
    useEffect(() => {
        if (typeof window !== "undefined" && !(window as any).SC) {
            const script = document.createElement("script");
            script.src = "https://w.soundcloud.com/player/api.js";
            script.async = true;
            script.onload = () => initWidget();
            document.body.appendChild(script);
        } else {
            initWidget();
        }

        return () => {
            if (progressInterval.current) clearInterval(progressInterval.current);
        };
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const initWidget = useCallback(() => {
        if (!iframeRef.current || !(window as any).SC) return;

        const SC = (window as any).SC;
        const widget = SC.Widget(iframeRef.current);
        widgetRef.current = widget;

        widget.bind(SC.Widget.Events.READY, () => {
            setIsReady(true);

            widget.getSounds((sounds: any[]) => {
                setScTrackCount(sounds.length);
                const live = sounds.map((s: any, i: number) => {
                    const durSec = Math.floor(s.duration / 1000);
                    const dm = Math.floor(durSec / 60);
                    const ds = durSec % 60;
                    return {
                        title: s.title || tracklist[i]?.title || `Track ${i + 1}`,
                        duration: `${dm}:${String(ds).padStart(2, "0")}`,
                    };
                });
                setScTracks(live);
            });

            widget.bind(SC.Widget.Events.PLAY, () => {
                setIsPlaying(true);
                setHasStarted(true);
                startProgressTracking();
            });

            widget.bind(SC.Widget.Events.PAUSE, () => {
                setIsPlaying(false);
                stopProgressTracking();
            });

            widget.bind(SC.Widget.Events.FINISH, () => {
                setIsPlaying(false);
                stopProgressTracking();
            });

            widget.bind(SC.Widget.Events.PLAY_PROGRESS, (data: any) => {
                setProgress(data.relativePosition * 100);
                const totalSec = Math.floor(data.currentPosition / 1000);
                const m = Math.floor(totalSec / 60);
                const s = totalSec % 60;
                setCurrentTime(`${m}:${String(s).padStart(2, "0")}`);

                widget.getDuration((dur: number) => {
                    const dSec = Math.floor(dur / 1000);
                    const dm = Math.floor(dSec / 60);
                    const ds = dSec % 60;
                    setTrackDuration(`${dm}:${String(ds).padStart(2, "0")}`);
                });
            });
        });
    }, []);

    const startProgressTracking = () => {
        stopProgressTracking();
        progressInterval.current = setInterval(() => {
            widgetRef.current?.getCurrentSoundIndex((index: number) => {
                setCurrentTrackIndex(index);
            });
        }, 500);
    };

    const stopProgressTracking = () => {
        if (progressInterval.current) {
            clearInterval(progressInterval.current);
            progressInterval.current = null;
        }
    };

    const handlePlayPause = () => {
        if (!widgetRef.current || !isReady) return;
        widgetRef.current.toggle();
    };

    const handleStop = () => {
        if (!widgetRef.current || !isReady) return;
        widgetRef.current.pause();
        widgetRef.current.seekTo(0);
        setProgress(0);
        setCurrentTime("0:00");
        setIsPlaying(false);
        setHasStarted(false);
        stopProgressTracking();
    };

    const handleTrackClick = (index: number) => {
        if (!widgetRef.current || !isReady) return;
        widgetRef.current.skip(index);
        widgetRef.current.play();
    };

    const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!widgetRef.current || !isReady) return;
        const bar = e.currentTarget;
        const rect = bar.getBoundingClientRect();
        const ratio = (e.clientX - rect.left) / rect.width;

        widgetRef.current.getDuration((duration: number) => {
            widgetRef.current.seekTo(ratio * duration);
        });
    };

    // Use live SoundCloud data when available, fallback to hardcoded tracklist
    const displayTracks = scTracks.length > 0
        ? scTracks.map((sc, i) => ({
            number: i + 1,
            title: sc.title,
            duration: sc.duration,
        }))
        : tracklist;

    const totalDuration = displayTracks.reduce((acc, t) => {
        const [m, s] = t.duration.split(":").map(Number);
        return acc + m * 60 + s;
    }, 0);
    const totalMin = Math.floor(totalDuration / 60);
    const totalSec = totalDuration % 60;

    return (
        <div className="krae-player">
            {/* Hidden SoundCloud iframe */}
            <iframe
                ref={iframeRef}
                src={embedUrl}
                width="100%"
                height="0"
                frameBorder="no"
                allow="autoplay"
                style={{ position: "absolute", width: 0, height: 0, opacity: 0, pointerEvents: "none" }}
            />

            {/* ── Header ── */}
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-border/50">
                <span className="text-meta text-muted-foreground/50">
                    {displayTracks.length} tracks · {totalMin}:{String(totalSec).padStart(2, "0")}
                </span>
                <span className="text-meta text-muted-foreground/30">
                    {artist}
                </span>
            </div>

            {/* ── Tracklist ── */}
            <div className="krae-player__tracklist">
                {displayTracks.map((track, i) => {
                    const isActive = i === currentTrackIndex && hasStarted;
                    const isClickable = i < scTrackCount;

                    return (
                        <button
                            key={track.number}
                            onClick={() => isClickable && handleTrackClick(i)}
                            disabled={!isClickable}
                            className={`krae-player__track ${isActive ? "krae-player__track--active" : ""}`}
                        >
                            <div className="flex items-center gap-5 min-w-0">
                                <span className="krae-player__track-index">
                                    {isActive && isPlaying ? (
                                        <>
                                            <span className="krae-player__eq krae-player__track-default">
                                                <span /><span /><span />
                                            </span>
                                            <svg className="krae-player__track-hover" width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
                                                <rect x="3" y="2" width="4" height="12" rx="1" />
                                                <rect x="9" y="2" width="4" height="12" rx="1" />
                                            </svg>
                                        </>
                                    ) : (
                                        <>
                                            <span className="krae-player__track-default">
                                                {String(track.number).padStart(2, "0")}
                                            </span>
                                            <svg className="krae-player__track-hover" width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
                                                <path d="M4 2v12l10-6L4 2z" />
                                            </svg>
                                        </>
                                    )}
                                </span>
                                <span className={`truncate transition-all duration-300 ${isActive ? "text-foreground" : "text-foreground/80"}`}>
                                    {track.title}
                                </span>
                            </div>
                            <span className="text-meta shrink-0">
                                {track.duration}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* ── Playback Controls Bar (bottom) ── */}
            <div className={`krae-player__controls ${hasStarted ? "krae-player__controls--active" : ""}`}>
                {/* Progress bar */}
                <div
                    className="krae-player__progress-bar"
                    onClick={handleSeek}
                    role="progressbar"
                    aria-valuenow={progress}
                >
                    <div
                        className="krae-player__progress-fill"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                <div className="flex items-center gap-3 mt-3">
                    {/* Play/Pause */}
                    <button
                        onClick={handlePlayPause}
                        disabled={!isReady}
                        className="krae-player__play-btn"
                        aria-label={isPlaying ? "Pause" : "Play"}
                    >
                        {isPlaying ? (
                            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                                <rect x="3" y="2" width="4" height="12" rx="1" />
                                <rect x="9" y="2" width="4" height="12" rx="1" />
                            </svg>
                        ) : (
                            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                                <path d="M4 2.5v11l9-5.5L4 2.5z" />
                            </svg>
                        )}
                    </button>

                    {/* Stop */}
                    <button
                        onClick={handleStop}
                        disabled={!isReady}
                        className="krae-player__stop-btn"
                        aria-label="Stop"
                    >
                        <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
                            <rect x="2" y="2" width="12" height="12" rx="1" />
                        </svg>
                    </button>

                    {/* Track info */}
                    <div className="flex-1 min-w-0">
                        <p className="text-foreground text-sm truncate">
                            {displayTracks[currentTrackIndex]?.title || albumTitle}
                        </p>
                    </div>

                    {/* Time */}
                    <span className="text-meta shrink-0 tabular-nums text-muted-foreground">
                        {currentTime} / {trackDuration}
                    </span>
                </div>
            </div>
        </div>
    );
}
