import { useId } from "react";

type Variant = "gold" | "orchid";

interface EventLocationMapProps {
    title?: string;
    venueAddress?: string;
    latitude?: number;
    longitude?: number;
    buttonLabel?: string;
    /** "gold" matches the page, "orchid" matches the purple countdown and Skip button */
    variant?: Variant;
}

// Fonts. Every variable has its own fallback, so the line never becomes invalid.
const FONT_MOUL =
    'var(--font-moul, "Moul"), var(--font-noto-khmer, "Noto Sans Khmer"), sans-serif';
const FONT_BODY =
    'var(--font-kantumruy-pro, "Noto Sans Khmer"), var(--font-noto-khmer, "Noto Sans Khmer"), sans-serif';

// Colors. Change them here.
const PALETTE = {
    gold: {
        text: "#5a4a2e",
        line: "#a86f00", // heart outline
        glow: "rgba(168,111,0,0.35)", // heart shadow
        mapBg: "#f3e6c4", // shows while the map loads
        button: {
            top: "#f2c230",
            midTop: "#d9a21b",
            midBottom: "#b4832a",
            bottom: "#7a4812",
            outerStroke: "#5a3a08",
            innerStroke: "#8a5a1a",
        },
    },
    orchid: {
        text: "#4c1d95",
        line: "#7e22ce",
        glow: "rgba(88,28,135,0.35)",
        mapBg: "#f3e8ff",
        button: {
            top: "#c084fc",
            midTop: "#7e22ce",
            midBottom: "#581c87",
            bottom: "#3b0764",
            outerStroke: "#3b0764",
            innerStroke: "#6b21a8",
        },
    },
} as const;

// A heart in 0 to 1 coordinates, so it fits any size
const HEART =
    "M0.5 0.95 C0.5 0.95 0.02 0.62 0.02 0.3 C0.02 0.13 0.15 0.02 0.28 0.02 C0.38 0.02 0.46 0.08 0.5 0.17 C0.54 0.08 0.62 0.02 0.72 0.02 C0.85 0.02 0.98 0.13 0.98 0.3 C0.98 0.62 0.5 0.95 0.5 0.95 Z";

const KBACH_PATH =
    "M 46 8 L 354 8 Q 358 16 366 16 C 378 16 380 26 392 40 C 380 54 378 64 366 64 Q 358 64 354 72 L 46 72 Q 42 64 34 64 C 22 64 20 54 8 40 C 20 26 22 16 34 16 Q 42 16 46 8 Z";

export default function EventLocationMap({
    title = "ទីតាំងកម្មវិធី",
    venueAddress = "មជ្ឈមណ្ឌល​អាពាហ៍​ពិពាហ៍ សន្និបាត និង​ពិព័រណ៍​ ឌឹព្រីមៀរសែនសុខ (អាគារ A) រាជធានីភ្នំពេញ។",
    latitude = 11.6002191,
    longitude = 104.8829263,
    buttonLabel = "មើលក្នុង Google Map",
    variant = "gold",
}: EventLocationMapProps) {
    const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
    const clipId = `heart-clip-${uid}`;
    const p = PALETTE[variant];

    // The simple embed form that needs no API key
    const embedSrc = `https://maps.google.com/maps?q=${latitude},${longitude}&z=16&output=embed`;
    const externalMapUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;

    return (
        <section
            id="location"
            aria-labelledby="location-heading"
            className="mx-auto flex w-full max-w-md flex-col items-center px-4 py-6"
        >
            {/* The heart shape used to cut the map. Not display:none, or some browsers ignore it. */}
            <svg width="0" height="0" className="absolute" aria-hidden="true">
                <defs>
                    <clipPath id={clipId} clipPathUnits="objectBoundingBox">
                        <path d={HEART} />
                    </clipPath>
                </defs>
            </svg>

            {/* Heading */}
            <h2
                id="location-heading"
                className="gradient-text-gold khmer-text text-center text-lg sm:text-xl"
                style={{ fontFamily: FONT_MOUL }}
            >
                {title}
            </h2>

            {/* Venue address */}
            <p
                className="khmer-text mt-1 px-2 py-2 text-center text-sm whitespace-pre-line sm:text-base"
                style={{ color: p.text, fontFamily: FONT_BODY }}
            >
                {venueAddress}
            </p>

            {/* Heart-shaped map */}
            <div className="my-4 flex w-full justify-center">
                <div
                    className="relative aspect-square w-[88%]"
                    style={{ filter: `drop-shadow(0 10px 18px ${p.glow})` }}
                >
                    {/* The map, cut into a heart */}
                    <div
                        className="absolute inset-0"
                        style={{
                            clipPath: `url(#${clipId})`,
                            WebkitClipPath: `url(#${clipId})`,
                            backgroundColor: p.mapBg,
                        }}
                    >
                        {/* pointer-events-none: a finger on the map must scroll the page, not move the map */}
                        <iframe
                            title="Event Venue Map"
                            src={embedSrc}
                            tabIndex={-1}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="pointer-events-none absolute inset-0 block h-full w-full border-0"
                        />
                    </div>

                    {/* Outline: a heart drawn on top, because a clip cuts off borders */}
                    <svg
                        viewBox="0 0 1 1"
                        preserveAspectRatio="none"
                        fill="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                    >
                        <path
                            d={HEART}
                            stroke={p.line}
                            strokeWidth={2.5}
                            strokeLinejoin="round"
                            vectorEffect="non-scaling-stroke"
                        />
                    </svg>
                </div>
            </div>

            {/* Ornate action button */}
            <div className="mt-1 flex w-full justify-center">
                <a
                    href={externalMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex w-[250px] cursor-pointer items-center justify-center text-xs text-white transition-transform duration-200 active:scale-[0.98] md:w-[280px] md:text-sm"
                    style={{ aspectRatio: "5 / 1", fontFamily: FONT_MOUL }}
                >
                    <svg
                        viewBox="0 0 400 80"
                        className="absolute inset-0 h-full w-full drop-shadow-[0_3px_4px_rgba(0,0,0,0.25)]"
                        aria-hidden="true"
                    >
                        <defs>
                            <linearGradient id={`kbach-fill-${uid}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0" stopColor={p.button.top} />
                                <stop offset="0.45" stopColor={p.button.midTop} />
                                <stop offset="0.55" stopColor={p.button.midBottom} />
                                <stop offset="1" stopColor={p.button.bottom} />
                            </linearGradient>

                            <radialGradient
                                id={`kbach-sheen-${uid}`}
                                cx="0.5"
                                cy="0.42"
                                r="0.5"
                                gradientTransform="matrix(1 0 0 0.35 0 0.27)"
                            >
                                <stop offset="0" stopColor="#ffffff" stopOpacity="0.45" />
                                <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
                            </radialGradient>

                            <clipPath id={`kbach-clip-${uid}`}>
                                <path d={KBACH_PATH} />
                            </clipPath>

                            <linearGradient id={`kbach-glint-${uid}`} x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
                                <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.65" />
                                <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
                            </linearGradient>
                        </defs>

                        <path d={KBACH_PATH} fill={`url(#kbach-fill-${uid})`} />
                        <path d={KBACH_PATH} fill={`url(#kbach-sheen-${uid})`} />

                        <g clipPath={`url(#kbach-clip-${uid})`}>
                            <g transform="skewX(-25)">
                                <rect
                                    x="-120"
                                    y="-10"
                                    width="70"
                                    height="100"
                                    fill={`url(#kbach-glint-${uid})`}
                                >
                                    <animateTransform
                                        attributeName="transform"
                                        type="translate"
                                        values="0 0; 560 0; 560 0"
                                        keyTimes="0; 0.45; 1"
                                        calcMode="spline"
                                        keySplines="0.45 0 0.55 1; 0 0 1 1"
                                        dur="6s"
                                        repeatCount="indefinite"
                                    />
                                </rect>
                            </g>
                        </g>

                        <path d={KBACH_PATH} fill="none" stroke={p.button.outerStroke} strokeWidth="1.6" />
                        <path
                            d={KBACH_PATH}
                            fill="none"
                            stroke={p.button.innerStroke}
                            strokeOpacity="0.6"
                            strokeWidth="1.2"
                            transform="translate(200 40) scale(0.955 0.8) translate(-200 -40)"
                        />
                        <path
                            d={KBACH_PATH}
                            fill="none"
                            stroke="#ffffff"
                            strokeOpacity="0.45"
                            strokeWidth="0.8"
                            transform="translate(200 41) scale(0.955 0.8) translate(-200 -40)"
                        />
                    </svg>

                    <span
                        className="khmer-text relative z-10"
                        style={{ textShadow: "rgba(0, 0, 0, 0.35) 0px 1px 2px" }}
                    >
                        {buttonLabel}
                    </span>
                </a>
            </div>
        </section>
    );
}