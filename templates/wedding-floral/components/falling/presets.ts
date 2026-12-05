import type { ShapeName } from "./shapes";

export type FallingPreset = {
    shapes: ShapeName[]; // one or more, picked randomly per particle
    colors: string[];
    count: number; // keep it under about 40 for phones
    size: [number, number]; // width in px (min, max)
    duration: [number, number]; // seconds to fall the full height (fastest, slowest)
    drift: [number, number]; // px moved sideways during the fall
    spin: number; // max degrees of rotation during the fall
    sway: number; // px of side-to-side wobble (0 = none)
    blur: number; // max blur in px, only for far (small) particles
    opacity: [number, number];
};

export const PRESETS = {
    petals: {
        shapes: ["petal"],
        colors: ["#f2c1cb", "#e7a3b3", "#fbe1e7", "#d98ca0"],
        count: 18,
        size: [9, 18],
        duration: [9, 16],
        drift: [-60, 90],
        spin: 360,
        sway: 18,
        blur: 1.6,
        opacity: [0.55, 0.95],
    },
    leaves: {
        shapes: ["leaf"],
        colors: ["#6f9b5a", "#8db36f", "#4f7d45", "#b8c97a"],
        count: 16,
        size: [12, 22],
        duration: [8, 14],
        drift: [-80, 80],
        spin: 540,
        sway: 24,
        blur: 1.2,
        opacity: [0.6, 0.95],
    },
    hearts: {
        shapes: ["heart"],
        colors: ["#f4a6b8", "#e8758f", "#fbd0da"],
        count: 14,
        size: [10, 20],
        duration: [8, 14],
        drift: [-40, 40],
        spin: 60,
        sway: 14,
        blur: 1,
        opacity: [0.6, 0.95],
    },
    stars: {
        shapes: ["star"],
        colors: ["#fff3c4", "#f0c95a", "#ffffff"],
        count: 22,
        size: [6, 14],
        duration: [6, 12],
        drift: [-30, 30],
        spin: 180,
        sway: 8,
        blur: 0.6,
        opacity: [0.5, 1],
    },
    snow: {
        shapes: ["snow"],
        colors: ["#ffffff"],
        count: 40,
        size: [3, 8],
        duration: [10, 20],
        drift: [-40, 40],
        spin: 0,
        sway: 14,
        blur: 1.5,
        opacity: [0.5, 0.9],
    },
    rain: {
        shapes: ["rain"],
        colors: ["#cfe3f5", "#a9c8e6"],
        count: 50,
        size: [1.5, 3],
        duration: [0.9, 1.6],
        drift: [0, 0],
        spin: 0,
        sway: 0,
        blur: 0,
        opacity: [0.3, 0.7],
    },
} satisfies Record<string, FallingPreset>;

export type FallingType = keyof typeof PRESETS;