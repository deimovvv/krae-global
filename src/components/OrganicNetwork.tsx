"use client";

import { useRef, useEffect, useCallback } from "react";

/* ═══════════════════════════════════════════════
   OrganicNetwork — Minimal Network Canvas
   Small clean dots connected by visible thin lines
   forming an organic, living network structure.
   ═══════════════════════════════════════════════ */

interface Node {
    x: number;
    y: number;
    originX: number;
    originY: number;
    vx: number;
    vy: number;
    radius: number;
    phase: number;
    cluster: number;
}

interface ThemePalette {
    dot: string;
    line: string;
}

const DARK_PALETTE: ThemePalette = {
    dot: "rgba(237, 237, 237,",
    line: "rgba(237, 237, 237,",
};

const LIGHT_PALETTE: ThemePalette = {
    dot: "rgba(60, 60, 60,",
    line: "rgba(60, 60, 60,",
};

/* ── Smooth noise for organic drift ── */
function noise(x: number, y: number, t: number): number {
    return (
        Math.sin(x * 0.8 + t * 0.2) * Math.cos(y * 0.6 + t * 0.15) +
        Math.sin(x * 0.3 - t * 0.1) * Math.cos(y * 0.9 + t * 0.25)
    ) * 0.5;
}

interface OrganicNetworkProps {
    className?: string;
    variant?: "dark" | "light";
}

export function OrganicNetwork({ className = "", variant }: OrganicNetworkProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animFrameRef = useRef<number>(0);
    const mouseRef = useRef({ x: -9999, y: -9999, active: false });
    const nodesRef = useRef<Node[]>([]);
    const dprRef = useRef(1);
    const timeRef = useRef(0);
    const paletteRef = useRef<ThemePalette>(DARK_PALETTE);

    /* ── Detect theme ── */
    useEffect(() => {
        if (variant) {
            paletteRef.current = variant === "light" ? LIGHT_PALETTE : DARK_PALETTE;
            return;
        }
        const html = document.documentElement;
        const isDark = html.classList.contains("dark");
        paletteRef.current = isDark ? DARK_PALETTE : LIGHT_PALETTE;
    }, [variant]);

    /* ── Create nodes in organic clusters (avoiding center) ── */
    const initNodes = useCallback((width: number, height: number) => {
        const isMobile = width < 768;
        const totalNodes = isMobile ? 50 : 90;
        const clusterCount = isMobile ? 4 : 6;
        const nodes: Node[] = [];

        // Center exclusion zone
        const exCenterX = width * 0.5;
        const exCenterY = height * 0.48;
        const exRadiusX = width * 0.3;
        const exRadiusY = height * 0.18;

        const isInExclusion = (px: number, py: number) => {
            const dx = (px - exCenterX) / exRadiusX;
            const dy = (py - exCenterY) / exRadiusY;
            return dx * dx + dy * dy < 1;
        };

        // Cluster centers in peripheral zones
        const clusters: { x: number; y: number; spread: number }[] = [];
        const zones = [
            { xMin: 0.05, xMax: 0.95, yMin: 0.02, yMax: 0.25 },
            { xMin: 0.05, xMax: 0.95, yMin: 0.7, yMax: 0.95 },
            { xMin: 0.02, xMax: 0.22, yMin: 0.2, yMax: 0.8 },
            { xMin: 0.78, xMax: 0.98, yMin: 0.2, yMax: 0.8 },
        ];

        for (let c = 0; c < clusterCount; c++) {
            const zone = zones[c % zones.length];
            clusters.push({
                x: width * zone.xMin + Math.random() * width * (zone.xMax - zone.xMin),
                y: height * zone.yMin + Math.random() * height * (zone.yMax - zone.yMin),
                spread: 60 + Math.random() * 100,
            });
        }

        for (let i = 0; i < totalNodes; i++) {
            const isWanderer = Math.random() < 0.2;
            const clusterIdx = Math.floor(Math.random() * clusterCount);
            const cluster = clusters[clusterIdx];

            let x: number, y: number;
            let attempts = 0;

            do {
                if (isWanderer) {
                    x = width * 0.05 + Math.random() * width * 0.9;
                    y = height * 0.05 + Math.random() * height * 0.9;
                } else {
                    const angle = Math.random() * Math.PI * 2;
                    const dist = (Math.random() + Math.random()) * 0.5 * cluster.spread;
                    x = cluster.x + Math.cos(angle) * dist;
                    y = cluster.y + Math.sin(angle) * dist;
                }
                attempts++;
            } while (isInExclusion(x, y) && attempts < 25);

            x = Math.max(10, Math.min(width - 10, x));
            y = Math.max(10, Math.min(height - 10, y));

            // Small clean dots — no big spheres
            const sizeRoll = Math.random();
            let radius: number;
            if (sizeRoll < 0.6) {
                radius = 1.2 + Math.random() * 0.8; // tiny
            } else if (sizeRoll < 0.88) {
                radius = 2.0 + Math.random() * 1.2; // small
            } else {
                radius = 3.2 + Math.random() * 1.5; // medium accent
            }

            nodes.push({
                x, y,
                originX: x, originY: y,
                vx: 0, vy: 0,
                radius,
                phase: Math.random() * Math.PI * 2,
                cluster: isWanderer ? -1 : clusterIdx,
            });
        }

        nodesRef.current = nodes;
    }, []);

    /* ── Animation loop ── */
    const animate = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const dpr = dprRef.current;
        const width = canvas.width / dpr;
        const height = canvas.height / dpr;
        const mouse = mouseRef.current;
        const nodes = nodesRef.current;
        const pal = paletteRef.current;
        const time = (timeRef.current += 0.014);

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.save();
        ctx.scale(dpr, dpr);

        // Center exclusion repulsion
        const exCX = width * 0.5;
        const exCY = height * 0.48;
        const exRX = width * 0.34;
        const exRY = height * 0.22;

        /* ── Update physics ── */
        for (const node of nodes) {
            // Organic noise drift
            const nx = noise(node.originX * 0.004, node.originY * 0.004, time);
            const ny = noise(node.originX * 0.004 + 50, node.originY * 0.004 + 50, time * 0.8);
            node.vx += nx * 0.025;
            node.vy += ny * 0.025;

            // Individual oscillation
            node.vx += Math.sin(time * 0.4 + node.phase) * 0.008;
            node.vy += Math.cos(time * 0.3 + node.phase) * 0.008;

            // Center exclusion
            const cdx = (node.x - exCX) / exRX;
            const cdy = (node.y - exCY) / exRY;
            const centerDist = Math.sqrt(cdx * cdx + cdy * cdy);
            if (centerDist < 1 && centerDist > 0) {
                const push = (1 - centerDist) * 0.12;
                node.vx += (cdx / centerDist) * push * exRX * 0.008;
                node.vy += (cdy / centerDist) * push * exRY * 0.008;
            }

            // Mouse repulsion
            if (mouse.active) {
                const dx = node.x - mouse.x;
                const dy = node.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 160 && dist > 0) {
                    const force = (1 - dist / 160) ** 2 * 0.08;
                    node.vx += (dx / dist) * force;
                    node.vy += (dy / dist) * force;
                }
            }

            // Spring return
            node.vx += (node.originX - node.x) * 0.005;
            node.vy += (node.originY - node.y) * 0.005;

            // Friction
            node.vx *= 0.95;
            node.vy *= 0.95;

            node.x += node.vx;
            node.y += node.vy;

            // Bounds
            if (node.x < -10) node.vx += 0.2;
            if (node.x > width + 10) node.vx -= 0.2;
            if (node.y < -10) node.vy += 0.2;
            if (node.y > height + 10) node.vy -= 0.2;
        }

        /* ── Draw connections — the network lines ── */
        const connDist = 120;
        ctx.lineCap = "round";

        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[i].x - nodes[j].x;
                const dy = nodes[i].y - nodes[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < connDist) {
                    const t = 1 - dist / connDist;
                    let alpha = t * 0.15;

                    // Brighter near mouse
                    if (mouse.active) {
                        const midX = (nodes[i].x + nodes[j].x) / 2;
                        const midY = (nodes[i].y + nodes[j].y) / 2;
                        const mDist = Math.sqrt((midX - mouse.x) ** 2 + (midY - mouse.y) ** 2);
                        if (mDist < 180) {
                            alpha += (1 - mDist / 180) * 0.15;
                        }
                    }

                    ctx.beginPath();
                    ctx.moveTo(nodes[i].x, nodes[i].y);
                    ctx.lineTo(nodes[j].x, nodes[j].y);
                    ctx.strokeStyle = `${pal.line} ${alpha})`;
                    ctx.lineWidth = 0.6;
                    ctx.stroke();
                }
            }
        }

        /* ── Draw nodes — clean small dots ── */
        for (const node of nodes) {
            const breathe = Math.sin(time * 0.5 + node.phase) * 0.08;
            let opacity = 0.35 + breathe;

            // Mouse proximity
            if (mouse.active) {
                const dx = node.x - mouse.x;
                const dy = node.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 180) {
                    opacity += (1 - dist / 180) * 0.4;
                }
            }

            ctx.beginPath();
            ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            ctx.fillStyle = `${pal.dot} ${opacity})`;
            ctx.fill();
        }

        ctx.restore();
        animFrameRef.current = requestAnimationFrame(animate);
    }, []);

    /* ── Setup + resize ── */
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const resize = () => {
            const parent = canvas.parentElement;
            if (!parent) return;
            const rect = parent.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            dprRef.current = dpr;
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            canvas.style.width = `${rect.width}px`;
            canvas.style.height = `${rect.height}px`;
            initNodes(rect.width, rect.height);
        };

        const onMouseMove = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            mouseRef.current = {
                x: e.clientX - rect.left,
                y: e.clientY - rect.top,
                active: true,
            };
        };

        const onMouseLeave = () => {
            mouseRef.current = { x: -9999, y: -9999, active: false };
        };

        const onTouchMove = (e: TouchEvent) => {
            const touch = e.touches[0];
            const rect = canvas.getBoundingClientRect();
            mouseRef.current = {
                x: touch.clientX - rect.left,
                y: touch.clientY - rect.top,
                active: true,
            };
        };

        const onTouchEnd = () => {
            mouseRef.current = { x: -9999, y: -9999, active: false };
        };

        resize();
        animFrameRef.current = requestAnimationFrame(animate);

        window.addEventListener("resize", resize);
        canvas.addEventListener("mousemove", onMouseMove);
        canvas.addEventListener("mouseleave", onMouseLeave);
        canvas.addEventListener("touchmove", onTouchMove, { passive: true });
        canvas.addEventListener("touchend", onTouchEnd);

        return () => {
            cancelAnimationFrame(animFrameRef.current);
            window.removeEventListener("resize", resize);
            canvas.removeEventListener("mousemove", onMouseMove);
            canvas.removeEventListener("mouseleave", onMouseLeave);
            canvas.removeEventListener("touchmove", onTouchMove);
            canvas.removeEventListener("touchend", onTouchEnd);
        };
    }, [animate, initNodes]);

    return (
        <canvas
            ref={canvasRef}
            className={className}
            style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
            }}
        />
    );
}
