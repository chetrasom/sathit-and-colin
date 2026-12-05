"use client";

import { useSyncExternalStore } from "react";

// Type
import type { InvitationData } from "@/templates/types";

type TimeLeft = {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
};

// Helper function
function getTimeLeft(date: string, now: number): TimeLeft {
    const diff = new Date(`${date}T00:00:00`).getTime() - now;

    if (diff <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
    };
}

// Tells React: "call this function every second"
function subscribe(callback: () => void) {
    const timer = setInterval(callback, 1000);
    return () => clearInterval(timer);
}

// Rounded to the second so React sees a stable value between ticks
function getSnapshot() {
    return Math.floor(Date.now() / 1000) * 1000;
}

// Used during server rendering, where there is no real clock to show
function getServerSnapshot() {
  return null;
}

export default function Countdown({ data }: { data: InvitationData }) {
    const now = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
    const timeLeft = now === null ? null : getTimeLeft(data.date, now);

    const items = [
        { label: "Days", value: timeLeft?.days },
        { label: "Hours", value: timeLeft?.hours },
        { label: "Minutes", value: timeLeft?.minutes },
        { label: "Seconds", value: timeLeft?.seconds },
    ];

    return (
        <section className="bg-card text-center px-6 py-20">
            <h2 className="mb-10 font-serif text-3xl text-rose-900 md:text-4xl">
                Count down to our day
            </h2>

            <div className="mx-auto grid max-w-2xl grid-cols-2 gap-4 md:grid-cols-4">
                {items.map((item) => (
                    <div 
                        key={item.label}
                        className="rounded-xl border border-rose-200 bg-rose-50 py-6"
                    >
                        <p className="font-serif text-4xl text-rose-900 md:text-5xl">
                            {item.value ?? "--"}
                        </p>
                        <p className="mt-2 text-sm uppercase tracking-widest text-rose-400">
                            {item.label}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    )
}
