"use client";

import { useEffect, useState, useCallback } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";

/**
 * RouteChangeLoader — Shows the KRAE isotipo with a breathing animation
 * during client-side page transitions. Intercepts internal link clicks
 * and shows the loader until the new route resolves.
 */
export function RouteChangeLoader() {
    const pathname = usePathname();
    const [isLoading, setIsLoading] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    // When pathname changes, the new page has loaded → begin exit
    useEffect(() => {
        if (isLoading) {
            // Give a minimum display time so the logo is always seen
            const minTimer = setTimeout(() => {
                setIsLoading(false);
            }, 600);
            return () => clearTimeout(minTimer);
        }
    }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

    // Manage visibility for the fade-out transition
    useEffect(() => {
        if (isLoading) {
            setIsVisible(true);
        } else if (isVisible) {
            const fadeTimer = setTimeout(() => {
                setIsVisible(false);
            }, 300); // matches CSS fade-out duration
            return () => clearTimeout(fadeTimer);
        }
    }, [isLoading]); // eslint-disable-line react-hooks/exhaustive-deps

    // Intercept clicks on internal links
    const handleClick = useCallback(
        (e: MouseEvent) => {
            const anchor = (e.target as HTMLElement).closest("a");
            if (!anchor) return;

            const href = anchor.getAttribute("href");
            if (!href) return;

            // Only intercept internal navigation links
            if (
                href.startsWith("/") &&
                !href.startsWith("//") &&
                href !== pathname &&
                !anchor.hasAttribute("download") &&
                anchor.target !== "_blank"
            ) {
                setIsLoading(true);
            }
        },
        [pathname]
    );

    useEffect(() => {
        document.addEventListener("click", handleClick, true);
        return () => document.removeEventListener("click", handleClick, true);
    }, [handleClick]);

    if (!isVisible) return null;

    return (
        <div
            className={`route-loader ${isLoading ? "route-loader--enter" : "route-loader--exit"}`}
        >
            <div className="route-loader__content">
                <Image
                    src="/logo/logoKrae-dark.png"
                    alt="KRAE"
                    width={200}
                    height={60}
                    className="route-loader__logo scale-125"
                    priority
                />
            </div>
        </div>
    );
}
