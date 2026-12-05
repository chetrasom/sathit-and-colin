"use client";

import { useCallback, useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import CoverCopyExit from "./CoverCopyExit";

export type DecorationImage = {
    src: string;
    width: number; // real pixel size of the file
    height: number;
};

// Same classes for both slots: slide away and fade when the cover opens.
// --opening-pace: lower = faster, higher = slower (1 = normal).
const slot =
    "pointer-events-none absolute inset-x-0 z-25 transition-[transform,opacity] duration-[calc(800ms*var(--opening-pace,1))] ease-(--sc-ease-out)";

export const themeVars = {
    "--cover-decoration-relief": "none",

    "--tpl-font-primary": "var(--font-khmer-unicode-local), sans-serif",
    // "--tpl-font-primary": "var(--font-inter-khmer-looped), sans-serif",

    "--tpl-font-secondary":'"KantumruyPro Medium", "Noto Sans Khmer", "Khmer Sans", sans-serif',

    "--tpl-font-accent":
        "var(--font-khmer-unicode-local), sans-serif",

    "--tpl-font-decorative":
        '"KantumruyPro Medium", "Noto Sans Khmer", "Khmer Sans", sans-serif',

    "--tpl-color-primary": "#635c52",
    "--tpl-color-secondary": "#635c52",
    "--tpl-color-accent": "#635c52",
    "--tpl-color-guestname": "#635c52",

    "--opening-pace": "1",
} as CSSProperties;

// One decoration at the top or the bottom edge
function Slot({
    position,
    image,
    isOpen,
    onDone,
}: {
    position: "top" | "bottom";
    image: DecorationImage;
    isOpen: boolean;
    onDone: () => void;
}) {
    const isTop = position === "top";

    return (
        <div
            className={`${slot} ${isTop ? "top-0" : "bottom-0"} ${
                isOpen
                    ? isTop
                        ? "-translate-y-full opacity-0"
                        : "translate-y-full opacity-0"
                    : ""
            }`}
        >
            <Image
                src={image.src}
                alt=""
                aria-hidden="true"
                width={image.width}
                height={image.height}
                priority
                sizes="(min-width: 640px) 600px, 100vw"
                draggable={false}
                className="block h-auto w-full"
                onLoad={onDone}
                onError={onDone} // a broken file never blocks the cover
            />
        </div>
    );
}

export default function DecorationCover({
    isOpen,
    onOpen,
    guestName,
    top,
    bottom,
    onAssetsReady,
}: {
    isOpen: boolean;
    onOpen: () => void;
    guestName?: string;
    top?: DecorationImage; // leave out = no top decoration
    bottom?: DecorationImage; // leave out = no bottom decoration
    onAssetsReady?: () => void; // called once, when every decoration that exists has loaded
}) {
    const total = (top ? 1 : 0) + (bottom ? 1 : 0);
    const loadedRef = useRef(0);
    const firedRef = useRef(false);

    const markDone = useCallback(() => {
        if (firedRef.current) return;
        loadedRef.current += 1;
        if (loadedRef.current >= total) {
            firedRef.current = true;
            onAssetsReady?.();
        }
    }, [total, onAssetsReady]);

    // No decorations at all: there is nothing to wait for
    useEffect(() => {
        if (total === 0 && !firedRef.current) {
            firedRef.current = true;
            onAssetsReady?.();
        }
    }, [total, onAssetsReady]);

    return (
        <div className="absolute inset-0" style={themeVars}>
            {top && (
                <Slot position="top" image={top} isOpen={isOpen} onDone={markDone} />
            )}

            {bottom && (
                <Slot
                    position="bottom"
                    image={bottom}
                    isOpen={isOpen}
                    onDone={markDone}
                />
            )}

            {/* Header, logo, invite line, guest name */}
            <CoverCopyExit isOpen={isOpen} onOpen={onOpen} guestName={guestName} />
        </div>
    );
}