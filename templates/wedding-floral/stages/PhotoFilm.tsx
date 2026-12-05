"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import type { InvitationData } from "../../types";
import "../styles/photo-film.css";

type Dim = { w: number; h: number };

const sparkles = [
    { left: "3.1%", top: "22.3%", size: "3.88989px", d: "3.20s", w: "2.09s" },
    { left: "58.5%", top: "79.9%", size: "3.05943px", d: "2.36s", w: "0.34s" },
    { left: "14.1%", top: "7.3%", size: "4.60779px", d: "2.70s", w: "2.90s" },
    { left: "28.4%", top: "19.6%", size: "3.903px", d: "4.01s", w: "2.07s" },
    { left: "32.6%", top: "45%", size: "3.84434px", d: "2.72s", w: "0.10s" },
    { left: "33.7%", top: "47.5%", size: "6.5369px", d: "3.21s", w: "2.63s" },
    { left: "52.5%", top: "46.2%", size: "6.70018px", d: "3.14s", w: "1.99s" },
    { left: "80.6%", top: "87.4%", size: "7.84876px", d: "3.44s", w: "0.39s" },
    { left: "7.5%", top: "68.3%", size: "6.20859px", d: "3.16s", w: "0.10s" },
    { left: "25.6%", top: "99.8%", size: "7.0559px", d: "3.57s", w: "0.46s" },
    { left: "71.1%", top: "33.9%", size: "7.98293px", d: "3.93s", w: "1.90s" },
    { left: "27.3%", top: "21.5%", size: "4.99034px", d: "4.27s", w: "0.74s" },
    { left: "77.1%", top: "79.6%", size: "5.49502px", d: "4.23s", w: "1.20s" },
    { left: "8.1%", top: "77.1%", size: "6.6908px", d: "2.19s", w: "1.00s" },
    { left: "98.7%", top: "5.7%", size: "4.41764px", d: "4.38s", w: "1.06s" },
    { left: "26.7%", top: "43.9%", size: "3.25417px", d: "3.55s", w: "0.31s" },
    { left: "4.7%", top: "96.4%", size: "6.88736px", d: "3.12s", w: "1.91s" },
    { left: "45.8%", top: "25.1%", size: "6.69975px", d: "4.25s", w: "2.59s" },
    { left: "27.9%", top: "35.2%", size: "7.79799px", d: "4.45s", w: "2.75s" },
    { left: "71.1%", top: "53.4%", size: "6.61135px", d: "3.11s", w: "0.24s" },
    { left: "26.1%", top: "43.8%", size: "5.66685px", d: "3.13s", w: "2.34s" },
    { left: "9.3%", top: "52.9%", size: "4.39249px", d: "2.31s", w: "0.05s" },
];

const START_MS = 600; // wait before the first photo lands
const STEP_MS = 1800; // time between photos landing
const LAND_MS = 1200; // last photo lands, then the ending begins
const HOLD_MS = 4200; // ending: hero photo + names, then leave
const HEART_SIZE = 2.4; // multiplies your sparkle sizes

// Where each photo starts (x0, y0, r0) and rests (x, y, r). Reused in a loop.
const LANDINGS = [
    { x0: "-70cqw", y0: "-60cqw", r0: "-24deg", x: "-6cqw", y: "-3cqw", r: "-7deg" },
    { x0: "70cqw", y0: "-50cqw", r0: "22deg", x: "7cqw", y: "2cqw", r: "6deg" },
    { x0: "-65cqw", y0: "60cqw", r0: "-20deg", x: "-4cqw", y: "5cqw", r: "-3deg" },
    { x0: "65cqw", y0: "55cqw", r0: "26deg", x: "5cqw", y: "-4cqw", r: "4deg" },
    { x0: "0cqw", y0: "-80cqw", r0: "-12deg", x: "0cqw", y: "0cqw", r: "-2deg" },
];

export default function PhotoFilm({
    data,
    onFinish,
}: {
    data: InvitationData;
    onFinish: () => void;
}) {
    const photos = data.galleryPhotos;
    const total = photos.length;

    const [count, setCount] = useState(0); // how many photos have landed
    const [ending, setEnding] = useState(false);

    // Real size of every photo, filled in after they all load
    const [dims, setDims] = useState<Record<string, Dim> | null>(null);

    // Load and decode all photos first, so nothing changes size mid-animation
    useEffect(() => {
        let cancelled = false;

        Promise.all(
        photos.map(
            (src) =>
            new Promise<[string, Dim]>((resolve) => {
                const img = new window.Image();

                img.onload = () => {
                const dim = { w: img.naturalWidth, h: img.naturalHeight };
                (img.decode ? img.decode() : Promise.resolve())
                    .catch(() => {})
                    .then(() => resolve([src, dim]));
                };

                img.onerror = () => resolve([src, { w: 3, h: 4 }]);
                img.src = src;
            })
        )
        ).then((entries) => {
        if (!cancelled) setDims(Object.fromEntries(entries));
        });

        return () => {
        cancelled = true;
        };
    }, [photos]);

    // One timer chain: land photos, then the ending, then leave
    useEffect(() => {
        if (!dims) return; // wait until all photos are loaded

        let delay: number;
        let action: () => void;

        if (count < total) {
        delay = count === 0 ? START_MS : STEP_MS;
        action = () => setCount((c) => c + 1);
        } else if (!ending) {
        delay = LAND_MS;
        action = () => setEnding(true);
        } else {
        delay = HOLD_MS;
        action = onFinish;
        }

        const timer = setTimeout(action, delay);
        return () => clearTimeout(timer);
    }, [dims, count, ending, total, onFinish]);

    return (
        <section className="relative flex h-full justify-center bg-[#3b2d10]">

        <div className={`photo-film${ending ? " ending" : ""}`}>
            {/* Blurred background: all photos are rendered, so they preload too */}
            <div className="pf-bg">
            {photos.map((src, i) => (
                <div
                key={src}
                className={i === count - 1 ? "on" : ""}
                style={{ backgroundImage: `url(${src})` }}
                />
            ))}
            </div>

            <div className="pf-vignette" />

            {/* Photos landing one by one */}
            <div className="pf-stack">
            {photos.slice(0, count).map((src, i) => {
                const L = LANDINGS[i % LANDINGS.length];
                const isLast = i === total - 1;
                const isUnder = i < count - 1;
                const d = dims?.[src] ?? { w: 3, h: 4 };
                const landscape = d.w > d.h;

                return (
                <figure
                    key={src}
                    className={`pf-card ${landscape ? "pf-l" : "pf-p"} in${
                    isUnder ? " under" : ""
                    }${isLast ? " last" : ""}`}
                    style={
                    {
                        "--x0": L.x0,
                        "--y0": L.y0,
                        "--r0": L.r0,
                        "--x": L.x,
                        "--y": L.y,
                        "--r": L.r,
                    } as CSSProperties
                    }
                >
                    <Image
                    src={src}
                    alt={`${data.groomName} and ${data.brideName} photo ${i + 1}`}
                    width={d.w}
                    height={d.h}
                    sizes={landscape ? "76vw" : "60vw"}
                    unoptimized
                    priority
                    />
                </figure>
                );
            })}
            </div>

            {/* Floating hearts (fixed numbers, so no hydration errors) */}
            <div className="pf-sparkles" aria-hidden="true">
            {sparkles.map((s, index) => (
                <i
                key={index}
                style={
                    {
                    left: s.left,
                    top: s.top,
                    width: `calc(${s.size} * ${HEART_SIZE})`,
                    height: `calc(${s.size} * ${HEART_SIZE})`,
                    "--d": s.d,
                    "--w": s.w,
                    "--r": `${((index % 5) - 2) * 12}deg`,
                    } as CSSProperties
                }
                />
            ))}
            </div>

            {/* Couple names */}
            <div className="pf-names-shade" aria-hidden="true" />
            <p className="pf-names">
                <span>{data.groomName}</span>
                <i>និង</i>
                <span>{data.brideName}</span>
            </p>
        </div>
        </section>
    );
}