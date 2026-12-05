"use client";

import { useEffect } from "react";
import Image from "next/image";
import { SkipForward } from "lucide-react";
import type { InvitationData } from "../../types";

const TOTAL_MS = 12000; // how long the intro scene plays
// Heading font for Khmer names. Use the variable your layout.tsx really defines.
// Every variable has its own fallback, so the line never becomes invalid.
const FONT_NAME = 'var(--font-moul, "Moul"), var(--font-khmer-unicode-local, "Noto Sans Khmer"), var(--font-noto-khmer, "Noto Sans Khmer"), sans-serif';

export default function Intro({
    data,
    onFinish,
}: {
    data: InvitationData;
    onFinish: () => void;
}) {
    const formattedDate = new Date(data.date).toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
    });

    // End the scene by itself after TOTAL_MS
    useEffect(() => {
        const timer = setTimeout(onFinish, TOTAL_MS);
        return () => clearTimeout(timer);
    }, [onFinish]);

    return (


        <section className="relative flex h-full items-end justify-center overflow-hidden bg-rose-950">
    {/* Photo with a slow zoom (the same photo that was behind the doors) */}
    <div className="absolute inset-0 animate-slow-zoom">
        <Image
            src={data.couplePhoto}
            alt={`${data.groomName} and ${data.brideName}`}
            fill
            priority
            sizes="(min-width: 481px) 600px, 100vw"
            className="object-cover"
        />
    </div>

    {/* Mask */}
    <div
        // className="absolute inset-0 bg-linear-to-b from-rose-950/60 via-rose-900/40 to-rose-950/80"
        className="absolute inset-0 bg-linear-to-b from-purple-300/40 via-pink-300/30 to-purple-950/60"
        // className="absolute inset-0 bg-linear-to-b from-pink-200/45 via-pink-400/30 to-rose-950/55"
        // className="absolute inset-0 bg-linear-to-b from-violet-200/30 via-purple-300/25 to-indigo-950/55"
    />

    {/* Extra dark fade behind the text, so it stays readable on any photo */}
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-black/60 to-transparent" />

    {/* Text appears line by line, at the bottom */}
    <div className="relative z-10 px-6 pb-16 text-center text-white">
        <p
            className="animate-fade-in-up text-sm uppercase tracking-[0.4em] text-rose-100"
            style={{ animationDelay: "0.8s" }}
        >
            Together with their families
        </p>

        <h1
            className="animate-fade-in-up khmer-text mt-4 text-3xl font-normal text-balance"
            style={{ animationDelay: "2.4s", fontFamily: FONT_NAME }}
        >
            {data.groomName}
            <span className="block py-1 text-xl text-rose-200">&</span>
            {data.brideName}
        </h1>

        <p
            className="animate-fade-in-up mt-4 text-base text-rose-50"
            style={{ animationDelay: "4.2s" }}
        >
            We cordially invite you to celebrate our engagement.
        </p>

        <div
            className="animate-fade-in-up mx-auto my-4 h-px w-24 bg-rose-200"
            style={{ animationDelay: "5.6s" }}
        />

        <p
            className="animate-fade-in-up font-serif text-2xl text-rose-50"
            style={{ animationDelay: "5.6s" }}
        >
            {formattedDate}
        </p>
    </div>
</section>
    );
}