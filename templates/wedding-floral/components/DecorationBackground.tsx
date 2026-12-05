"use client";

import { useCallback, useState } from "react";
import Image from "next/image";

type Props = {
    color?: string; // layer 1: base color
    videoSrc?: string; // layer 2: optional looping video
    imageSrc?: string; // layer 3: artwork image on top
    onImageReady?: () => void; // called when the artwork is loaded and decoded
};

export default function DecorationBackground({
    color = "#ffffff",
    videoSrc,
    imageSrc,
    onImageReady,
}: Props) {
    const [videoReady, setVideoReady] = useState(false);

    // Runs when the <video> element appears
    const videoRef = useCallback((video: HTMLVideoElement | null) => {
        if (!video) return;

        video.muted = true;
        video.play().catch(() => {});

        // Already loaded (cached on reload)? Then onCanPlay will never fire.
        if (video.readyState >= 3) setVideoReady(true);
    }, []);

    return (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Layer 1: color */}
        <div className="absolute inset-0" style={{ backgroundColor: color }} />

        {/* Layer 2: video, fades in once it can play */}
        {videoSrc && (
            <video
            ref={videoRef}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                videoReady ? "opacity-100" : "opacity-0"
            }`}
            src={videoSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            onCanPlay={() => setVideoReady(true)}
            onPlaying={() => setVideoReady(true)}
            onError={(e) => console.error("Video error:", e.currentTarget.error)}
            />
        )}

        {/* Layer 3: artwork */}
        {imageSrc && (
            <div className="absolute inset-0 transition-[transform,opacity] duration-700 ease-(--sc-ease-out)">
            <Image
                src={imageSrc}
                alt=""
                fill
                priority
                sizes="(min-width: 640px) 600px, 100vw"
                draggable={false}
                className="object-cover"
                onLoad={(e) => {
                // Wait until the pixels are decoded, so the fade-in does not stutter
                const img = e.currentTarget;
                (img.decode ? img.decode() : Promise.resolve())
                    .catch(() => {})
                    .then(() => onImageReady?.());
                }}
                onError={() => onImageReady?.()} // never block the cover if the image fails
            />
            </div>
        )}
        </div>
    );
}