"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { SkipForward } from "lucide-react";
import type { InvitationData } from "../../types";

const DISPLAY_MS = 4000; // how long each photo stays fully visible
const CROSSFADE_MS = 1000; // crossfade between photos
const HOLES = 12; // sprocket holes per side

// One vertical strip of sprocket holes
function Sprockets() {
    return (
        <div className="flex w-7 shrink-0 flex-col justify-around bg-neutral-950 py-3 md:w-8">
        {Array.from({ length: HOLES }).map((_, i) => (
            <span
            key={i}
            className="mx-auto block h-3 w-3 rounded-sm bg-rose-50/90 md:h-3.5 md:w-3.5"
            />
        ))}
        </div>
    );
}

export default function Gallery({
    data,
    onFinish,
}: {
    data: InvitationData;
    onFinish: () => void;
}) {
    const photos = data.galleryPhotos;
    const lastIndex = photos.length - 1;

    const [index, setIndex] = useState(0);
    const isLast = index === lastIndex;

    // Auto slideshow: runs again every time the photo changes
    useEffect(() => {
        const timer = setTimeout(() => {
        if (isLast) {
            onFinish(); // last photo: stop here, no loop
        } else {
            setIndex((i) => i + 1);
        }
        }, DISPLAY_MS + CROSSFADE_MS);

        return () => clearTimeout(timer);
    }, [index, isLast, onFinish]);

    return (
        <section className="relative flex min-h-screen flex-col items-center justify-center bg-neutral-900 px-4 py-10">
        {/* Skip: top-right, jumps to Main Content */}
        <button
            type="button"
            onClick={onFinish}
            className="absolute right-4 top-4 z-20 flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-sm text-white backdrop-blur-sm transition hover:bg-white/25"
        >
            Skip <SkipForward className="size-4" />
        </button>

        {/* Film frame */}
        <div className="flex w-full max-w-xs overflow-hidden rounded-sm shadow-2xl shadow-black/60 md:max-w-sm">
            <Sprockets />

            {/* Photo area, 3:4 */}
            <div className="relative aspect-[3/4] flex-1 overflow-hidden bg-neutral-800">
            {photos.map((src, i) => (
                <Image
                key={src}
                src={src}
                alt={`${data.groomName} and ${data.brideName} photo ${i + 1}`}
                fill
                priority={i === 0}
                sizes="(max-width: 384px) 80vw, 320px"
                className={`object-cover transition-opacity ${
                    i === index ? "opacity-100" : "opacity-0"
                }`}
                style={{ transitionDuration: `${CROSSFADE_MS}ms` }}
                />
            ))}

            {/* Soft vignette so the photo feels like old film */}
            <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.45)]" />
            </div>

            <Sprockets />
        </div>

        {/* Counter: bottom-center, like 01 / 05 */}
        <p className="mt-8 font-mono text-sm tracking-[0.3em] text-rose-100">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(photos.length).padStart(2, "0")}
        </p>
        </section>
    );
}