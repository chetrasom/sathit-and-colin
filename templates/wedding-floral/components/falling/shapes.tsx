import type { ReactNode } from "react";

// w and h are the viewBox size. body is filled with the particle color.
// shade (optional) is a dark overlay that gives depth.
export type Shape = { w: number; h: number; body: ReactNode; shade?: ReactNode };

export const SHAPES = {
    petal: {
        w: 32,
        h: 40,
        body: (
        <path d="M15.2 37.8C10.2 32 3.4 23.4 3 15.4C2.6 8.6 7.4 3.2 14.4 2.8C21.8 2.4 29.2 6.4 29.2 14.4C29.2 23 22 32 17 37.8C16.5 38.4 15.7 38.4 15.2 37.8Z" />
        ),
        shade: (
        <path
            d="M14.4 2.8C21.8 2.4 29.2 6.4 29.2 14.4C29.2 23 22 32 17 37.8C16.7 38.1 16.4 38.2 16.1 38.2C18.6 26.4 18.4 13.6 14.4 2.8Z"
            fill="#000"
            fillOpacity={0.28}
        />
        ),
    },
    leaf: {
        w: 32,
        h: 40,
        body: (
        <path d="M16 2C8 10 4 18 6 27c1.5 6 6 10 10 11 4-1 8.5-5 10-11 2-9-2-17-10-25z" />
        ),
        shade: (
        <path
            d="M16 2C8 10 4 18 6 27c1.5 6 6 10 10 11C14 26 14 12 16 2z"
            fill="#000"
            fillOpacity={0.22}
        />
        ),
    },
    heart: {
        w: 24,
        h: 24,
        body: (
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        ),
    },
    star: {
        w: 24,
        h: 24,
        body: (
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        ),
    },
    snow: {
        w: 10,
        h: 10,
        body: <circle cx={5} cy={5} r={5} />,
    },
    rain: {
        w: 2,
        h: 20,
        body: <rect width={2} height={20} rx={1} />,
    },
} satisfies Record<string, Shape>;

export type ShapeName = keyof typeof SHAPES;