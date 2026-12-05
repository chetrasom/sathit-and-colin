import type { CSSProperties } from "react";
import { SHAPES } from "./falling/shapes";
import { PRESETS, type FallingPreset, type FallingType } from "./falling/presets";
import "../styles/falling.css";

// Speed: multiplies the fall time (bigger number = slower)
const SPEED = { slow: 1.7, normal: 1, fast: 0.6 } as const;

// Amount: multiplies the number of particles
const AMOUNT = { min: 0.4, normal: 1, max: 1.8 } as const;

const MAX_PARTICLES = 80; // safety limit for phones

export type FallingSpeed = keyof typeof SPEED;
export type FallingAmount = keyof typeof AMOUNT;

// Seeded random: same numbers on server and browser, so no hydration errors
function mulberry32(a: number) {
    return () => {
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

const r2 = (n: number) => Math.round(n * 100) / 100;
const lerp = (range: [number, number], t: number) =>
    range[0] + (range[1] - range[0]) * t;

export default function DecorationFalling({
    type = "petals",
    speed = "normal",
    amount = "normal",
    visible = true,
    count,
    colors,
    seed = 7,
}: {
    type?: FallingType;
    speed?: FallingSpeed; // slow | normal | fast
    amount?: FallingAmount; // min | normal | max
    visible?: boolean; // false fades the whole layer out
    count?: number; // overrides the preset's base count
    colors?: string[]; // overrides the preset colors
    seed?: number; // change it for a different pattern
}) {
    const base: FallingPreset = PRESETS[type];

    const total = Math.min(
        MAX_PARTICLES,
        Math.max(1, Math.round((count ?? base.count) * AMOUNT[amount]))
    );

    const p: FallingPreset = {
        ...base,
        count: total,
        colors: colors ?? base.colors,
    };

    const rand = mulberry32(seed);

    const items = Array.from({ length: p.count }, (_, i) => {
        const depth = rand(); // 0 = far (small, slow, blurry), 1 = near
        const shape = SHAPES[p.shapes[Math.floor(rand() * p.shapes.length)]];
        const size = lerp(p.size, depth);
        const dur = lerp([p.duration[1], p.duration[0]], depth) * SPEED[speed];
        const blur = p.blur * (1 - depth);

        const style = {
        left: `${r2(rand() * 100)}%`,
        width: `${r2(size)}px`,
        height: `${r2((size * shape.h) / shape.w)}px`,
        color: p.colors[Math.floor(rand() * p.colors.length)],
        filter: blur > 0.4 ? `blur(${r2(blur)}px)` : undefined,
        "--dur": `${r2(dur)}s`,
        "--delay": `${r2(-rand() * dur)}s`, // negative: already falling at load
        "--drift": `${r2(lerp(p.drift, rand()))}px`,
        "--spin": `${r2((rand() * 2 - 1) * p.spin)}deg`,
        "--o": r2(lerp(p.opacity, rand())),
        } as CSSProperties;

        const swayStyle = {
        "--sway": `${p.sway}px`,
        "--sway-dur": `${r2(2 + rand() * 2.5)}s`,
        } as CSSProperties;

        return (
        <div key={i} className="df-item absolute top-0" style={style}>
            <div className="df-sway h-full w-full" style={swayStyle}>
                <svg
                    viewBox={`0 0 ${shape.w} ${shape.h}`}
                    fill="currentColor"
                    className="block h-full w-full overflow-visible"
                >
                    {shape.body}
                    {"shade" in shape && shape.shade}
                </svg>
            </div>
        </div>
        );
    });

    return (
        <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-31 overflow-hidden @container-size transition-opacity duration-2400 ease-out motion-reduce:hidden ${
                visible ? "opacity-100" : "opacity-0"
            }`}
        >
            {items}
        </div>
    );
}