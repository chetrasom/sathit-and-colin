/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import Image from "next/image";
import type { DuetConfig } from "../config";

type Person = { name: string; image?: string; title?: string };
type Side = "first" | "second";

// Default titles. They move into the messages files when we do Khmer + EN.
const TITLE: Record<Side, string> = {
    first: "កូនប្រុសនាម",
    second: "កូនស្រីនាម",
};

const FONT_TITLE = "var(--font-kantumruy-pro, var(--font-noto-khmer)), sans-serif";
const FONT_NAME = "var(--font-moul, var(--font-noto-khmer)), sans-serif";

// Full class names, so Tailwind can find them
const PHOTO_CELL: Record<Side, string> = {
    first: "col-start-1 row-start-1",
    second: "col-start-3 row-start-1",
};
const CAPTION_CELL: Record<Side, string> = {
    first: "col-start-1 row-start-2",
    second: "col-start-3 row-start-2",
};

function Photo({
    person,
    side,
    delay,
    cfg,
}: {
    person: Person;
    side: Side;
    delay: number;
    cfg: DuetConfig;
}) {
    const { frame, mask } = cfg;
    const box = frame?.photo ?? { left: 0, top: 0, width: 100, height: 100 };
    const plain = !mask && !frame; // no art at all: draw a simple gold arch

    // Both prefixes: iPhone Safari needs -webkit-
    const maskStyle: CSSProperties = mask
        ? {
            maskImage: `url(${mask})`,
            WebkitMaskImage: `url(${mask})`,
            maskSize: "100% 100%",
            WebkitMaskSize: "100% 100%",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
        }
        : {};

    return (
        <div
        className={`${PHOTO_CELL[side]} relative w-full animate-[duetBounceIn_700ms_cubic-bezier(0.34,1.4,0.64,1)_both] motion-reduce:animate-none`}
        style={{ animationDelay: `${delay}s`, aspectRatio: frame?.aspect ?? 0.8 }}
        >
        {/* The photo, cut into a window shape by the mask */}
        <div
            className={`absolute overflow-hidden ${
            plain ? "rounded-t-full rounded-b-lg border" : ""
            }`}
            style={{
            left: `${box.left}%`,
            top: `${box.top}%`,
            width: `${box.width}%`,
            height: `${box.height}%`,
            backgroundColor: cfg.color,
            borderColor: cfg.color,
            ...maskStyle,
            }}
        >
            {/* No photo yet: the colored shape shows, never an empty src */}
            {person.image ? (
            <Image
                src={person.image}
                alt={`${person.name} profile`}
                fill
                sizes="(min-width: 481px) 220px, 42vw"
                draggable={false}
                className="object-cover"
            />
            ) : null}
        </div>

        {/* Decorative frame on top. It can be bigger than the photo area. */}
        {frame && (
            <img
            src={frame.src}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none absolute max-w-none"
            style={{
                left: `${frame.art.left}%`,
                top: `${frame.art.top}%`,
                width: `${frame.art.width}%`,
                height: `${frame.art.height}%`,
            }}
            />
        )}
        </div>
    );
}

function Caption({
    person,
    side,
    cfg,
}: {
    person: Person;
    side: Side;
    cfg: DuetConfig;
}) {
    const foil = cfg.foil ? "tfx-foil" : "";
    const vars = {
        "--foil-dark": "#8a6a35",
        "--foil-mid": cfg.color,
        "--foil-light": "#f6e3b4",
    } as CSSProperties;

    return (
        <div className={`${CAPTION_CELL[side]} min-w-0 text-center`} style={vars}>
        {/* Title */}
        <p
            className={`khmer-text text-sm font-semibold ${foil}`}
            style={{ color: cfg.color, fontFamily: FONT_TITLE }}
        >
            <span className="inline-block animate-[revealWord_400ms_cubic-bezier(0.16,1,0.3,1)_1200ms_both] motion-reduce:animate-none">
            <span className="tfx-ink">{person.title ?? TITLE[side]}</span>
            </span>
        </p>

        {/* Name: each word appears one after another */}
        <h3
            className={`khmer-text text-lg font-normal ${foil}`}
            style={{ color: cfg.color, fontFamily: FONT_NAME }}
        >
            {person.name.split(" ").map((word, i) => (
            <span
                key={i}
                className="inline-block animate-[revealWord_400ms_cubic-bezier(0.16,1,0.3,1)_both] motion-reduce:animate-none"
                style={{ animationDelay: `${1.41 + i * 0.03}s` }}
            >
                <span
                className="tfx-ink"
                style={{ "--tfx-d": `${6 + i * 0.03}s` } as CSSProperties}
                >
                {word}
                </span>{" "}
            </span>
            ))}
        </h3>
        </div>
    );
}

export default function DuetCouple({
    groom,
    bride,
    cfg,
}: {
    groom: Person;
    bride: Person;
    cfg: DuetConfig;
}) {
    return (
        <div
        className="grid grid-cols-[1fr_auto_1fr] items-start gap-x-1.5 gap-y-3 px-2 pt-2 pb-1"
        style={{ color: cfg.color }}
        >
        <Photo person={groom} side="first" delay={0.85} cfg={cfg} />
        <Photo person={bride} side="second" delay={1} cfg={cfg} />

        {/* Ring between the photos. It overlaps both a little. */}
        {cfg.ring && (
            <div
            className="relative z-10 col-start-2 row-start-1 -mx-3 self-center animate-[duetBounceIn_700ms_cubic-bezier(0.34,1.4,0.64,1)_both] motion-reduce:animate-none"
            style={{ animationDelay: "1.15s" }}
            >
            <Image
                src={cfg.ring.src}
                alt=""
                aria-hidden="true"
                width={cfg.ring.width}
                height={cfg.ring.height}
                sizes="80px"
                draggable={false}
                className="h-auto w-[calc(18*var(--stage-vw))]"
            />
            </div>
        )}

        <Caption person={groom} side="first" cfg={cfg} />
        <Caption person={bride} side="second" cfg={cfg} />
        </div>
    );
}