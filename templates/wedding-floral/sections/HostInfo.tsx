import type { CSSProperties } from "react";
import Image from "next/image";
import type { InvitationData } from "../../types";
import DuetCouple from "../components/DuetCouple";
import type { HostConfig } from "../config";

// Texts. They move into the messages files when we do Khmer + EN.
const TITLE = "សិរីមង្គលអាពាហ៍ពិពាហ៍";
const LABEL = { groom: "កូនកំលោះ", bride: "កូនក្រមុំ" };

const themeVars = {
    "--arch-ink": "#635c52",
    "--arch-accent": "#635c52",
} as CSSProperties;

// The curve (viewBox 60 x 90) and the dot at its end, as % of the viewBox
const THREAD_PATH = "M 7 7 C 33 29 41 55 50 82";
const DOT = { left: "83.33%", top: "91.11%" };

// One person: an arch photo with a thin outline, then a label and the name
function Card({
    src,
    alt,
    label,
    name,
    delay,
    enter,
    className = "",
}: {
    src?: string;
    alt: string;
    label: string;
    name: string;
    delay: number; // seconds
    enter: { x: string; y: string }; // where the photo slides in from
    className?: string;
}) {
    return (
        <article className={`relative z-1 w-full min-w-0 text-center ${className}`}>
        <figure
            className="mb-4 animate-[archPhotoIn_560ms_cubic-bezier(0.23,1,0.32,1)_both] motion-reduce:animate-none"
            style={
            {
                animationDelay: `${delay}s`,
                "--arch-in-x": enter.x,
                "--arch-in-y": enter.y,
            } as CSSProperties
            }
        >
            {/* Outer arch outline, 6px outside the photo */}
            <div className="relative after:pointer-events-none after:absolute after:-inset-1.5 after:rounded-[999px_999px_14px_14px] after:border after:border-[color-mix(in_srgb,var(--arch-accent)_70%,transparent)]">
            {/* Arch photo, 4:5, with a light inner line */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[999px_999px_10px_10px] bg-[#635c52] shadow-[0_12px_26px_#3e3a3629] after:pointer-events-none after:absolute after:inset-[7px] after:rounded-[inherit] after:border after:border-white/50">
                {/* No photo yet: show the plain arch, never an empty src */}
                {src ? (
                <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes="(min-width: 481px) 220px, 40vw"
                    draggable={false}
                    className="object-cover"
                />
                ) : null}
            </div>
            </div>
        </figure>

        <p className="khmer-text text-sm font-(family-name:--tpl-font-secondary) text-(color:--arch-ink)/80">
            {label}
        </p>
        <h3 className="khmer-text text-lg font-normal font-(family-name:--tpl-font-primary) text-(color:--arch-ink)">
            {name}
        </h3>
        </article>
    );
}

export default function HostInfo({
    data,
    host,
}: {
    data: InvitationData;
    host: HostConfig;
}) {
    return (
        <div className="khmer-text w-full overflow-x-hidden" style={themeVars}>
            {/* Welcome row */}
            <div className="mb-2 flex w-full justify-center">
                <h2 className="khmer-text mt-2 w-full text-center text-2xl font-normal whitespace-pre-line font-(family-name:--tpl-font-primary) text-(color:--arch-ink)">
                    <span className="inline-block animate-[revealWord_400ms_cubic-bezier(0.16,1,0.3,1)_100ms_both] motion-reduce:animate-none">
                        {TITLE}
                    </span>
                </h2>
            </div>

            {host.layout === "duet" ? (
                /* Duet: two framed photos, the ring, gold captions */
                <DuetCouple
                    groom={{ name: data.groomName, image: data.groomPhoto }}
                    bride={{ name: data.brideName, image: data.bridePhoto }}
                    cfg={host.duet}
                />
            ) : (
                /* Arch: two columns, the bride's card sits a little lower */
                <div className="relative grid grid-cols-2 items-start justify-items-center gap-x-[clamp(10px,calc(4*var(--stage-vw)),24px)] px-1.5 pt-2 pb-1 text-(color:--arch-accent)">
                    {/* Thread: draws itself from the groom's card to the bride's card, behind the photos */}
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 60 90"
                        preserveAspectRatio="none"
                        fill="none"
                        className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
                    >
                        <path
                            d={THREAD_PATH}
                            pathLength={1}
                            stroke="currentColor"
                            strokeWidth={1}
                            strokeLinecap="round"
                            vectorEffect="non-scaling-stroke"
                            style={{ strokeDasharray: 1 }}
                            className="animate-[threadDraw_1200ms_ease-out_1230ms_both] motion-reduce:animate-none"
                        />
                    </svg>
                    {/* The dot is a normal element, so it stays round on any card size */}
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute z-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current animate-[threadDot_400ms_ease-out_2080ms_both] motion-reduce:animate-none"
                        style={DOT}
                    />

                    <Card
                        src={data.groomPhoto}
                        alt={data.groomName}
                        label={LABEL.groom}
                        name={data.groomName}
                        delay={0.21}
                        enter={{ x: "-8%", y: "-5%" }}
                    />
                    <Card
                        className="mt-10"
                        src={data.bridePhoto}
                        alt={data.brideName}
                        label={LABEL.bride}
                        name={data.brideName}
                        delay={0.45}
                        enter={{ x: "8%", y: "5%" }}
                    />
                </div>
            )}
        </div>
    );
}