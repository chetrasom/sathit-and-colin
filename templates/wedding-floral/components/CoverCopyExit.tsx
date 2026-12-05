/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import "../styles/cover.css";

// Texts. They move into the messages files when we do Khmer + EN.
const COPY = {
    // header: "សិរីមង្គលអាពាហ៍ពិពាហ៍",
    header: "សិរីមង្គលពិធីភ្ជាប់ពាក្យ",
    invite: "សូមគោរពអញ្ជើញ",

    // defaultGuest: "អ្នកស្រី សៅ ស្រីស្រស់",
    defaultGuest: "សូមចុចបើកសំបុត្រ",
    // defaultGuest: "លោក ខេង សាធីត និងភរិយា",
    // defaultGuest: "អ្នកស្រី សៅ ស្រីស្រស់ និងស្វាមី",
    // defaultGuest: "ឯកឧត្តមបណ្ឌិត សុខ ចាន់វិសាល វឌ្ឍនៈសុភមង្គល",
    // defaultGuest: "ឯកឧត្តមបណ្ឌិត សុខ ចាន់វិសាល វឌ្ឍនៈសុភមង្គល និង ឯកឧត្តមបណ្ឌិត សុខ ចាន់វិសាល",
};

const FONT_SCALE = 1; // makes all cover text bigger or smaller

// 1 unit = 1px on a 390px wide phone, and it scales with the frame width
const units = {
    "--cover-px": "calc(100cqw / 390)",
    "--cover-rem": "calc(15.1437 * var(--cover-px))",
} as CSSProperties;

const SIZE_HEADER = `calc(clamp(calc(0.78125 * var(--cover-rem)), 3.125dvh, calc(1.5 * var(--cover-rem))) * ${FONT_SCALE})`;
const SIZE_INVITE = `calc(clamp(calc(0.75 * var(--cover-rem)), 2.2dvh, var(--cover-rem)) * ${FONT_SCALE})`;

// Guest name plaque: one horizontal image
const PLAQUE = {
    // src: "/templates/wedding-floral/guest-plaque.webp",
    src: "/Luxurious Orchid Gold Floral Frame.png",
    width: 900, // ← real pixel size of your file
    height: 260, // ← real pixel size of your file
};
const PLAQUE_W = 300; // plaque width in units (390 = full phone width)
const NAME_MAX_W = 85; // name max width, % of the plaque (lower = more room beside the ornaments)
const SIZE_GUEST = `calc(clamp(calc(0.65 * var(--cover-rem)), 2vh, calc(1.2 * var(--cover-rem))) * ${FONT_SCALE})`;

// Entrance animations. Full class names, so Tailwind can find them.
const IN_0 =
    "animate-[coverFadeIn_1s_ease-out_both] motion-reduce:animate-none";
const IN_200 =
    "animate-[coverFadeIn_1s_ease-out_200ms_both] motion-reduce:animate-none";
const IN_400 =
    "animate-[coverFadeIn_1s_ease-out_400ms_both] motion-reduce:animate-none";

export default function CoverCopyExit({
    isOpen,
    onOpen,
    guestName = COPY.defaultGuest,
}: {
    isOpen: boolean;
    onOpen: () => void;
    guestName?: string;
}) {
    // Khmer counts every mark as a character, so the limits are higher than they look
    const nameLength = [...guestName].length;
    const nameScale = nameLength > 60 ? 0.7 : nameLength > 40 ? 0.82 : nameLength > 28 ? 0.92 : 1;

    return (
        <div
            role="button"
            tabIndex={isOpen ? -1 : 0}
            aria-label="Open invitation"
            onClick={onOpen}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpen();
                }
            }}
            className={`absolute inset-0 z-30 flex cursor-pointer touch-none justify-center text-center ${
                isOpen ? "pointer-events-none" : ""
            }`}
        >
            {/* Rows. When isOpen is true the whole block slides up and fades out. */}
            <div
                style={units}
                // className={`absolute inset-x-0 top-[23.5%] flex h-[53%] flex-col transition-[translate,opacity] duration-[calc(700ms*var(--opening-pace,1))] ease-(--sc-ease-out) ${
                //     isOpen ? "-translate-y-6 opacity-0" : ""
                // }`}

                className={`absolute inset-x-0 top-[13.5%] flex h-[53%] flex-col transition-[translate,opacity] duration-[calc(700ms*var(--opening-pace,1))] ease-(--sc-ease-out) ${
                    isOpen ? "-translate-y-6 opacity-0" : ""
                }`}
            >
                {/* Header */}
                <div
                    className={`flex h-[18.75%] shrink-0 items-center justify-center ${IN_0}`}
                >
                    <div className="flex w-full items-center justify-center px-(--cover-rem) py-[calc(0.5*var(--cover-rem))]">
                        {/* <h1
                            // className="khmer-text mx-auto my-[0.2em] block max-w-[95%] p-[calc(0.1*var(--cover-rem))] text-center font-normal whitespace-pre-line capitalize font-(family-name:--tpl-font-primary) 
                            // text-(--tpl-color-primary)"

                            className="khmer-text mx-auto my-[0.2em] block max-w-[95%] p-[calc(0.1*var(--cover-rem))] text-center font-normal whitespace-pre-line capitalize font-(family-name:--tpl-font-primary) 
                            text-white"
                            style={{ fontSize: SIZE_HEADER }}
                        >
                            {COPY.header}
                        </h1> */}

                        <h1
                            className="khmer-text mx-auto my-[0.2em] block max-w-[95%] p-[calc(0.1*var(--cover-rem))] text-center font-normal whitespace-pre-line capitalize font-(family-name:--tpl-font-primary) text-white [text-shadow:0_2px_6px_rgba(0,0,0,0.45)]"
                            style={{ fontSize: SIZE_HEADER }}
                        >
                            {COPY.header}
                        </h1>
                    </div>
                </div>

                {/* Logo */}
                <div
                    className={`flex h-[48%] shrink-0 items-center justify-center ${IN_200}`}
                >
                    <div className="flex h-full w-full items-center justify-center px-(--cover-rem)">
                        <div className="flex h-full w-full items-center justify-center p-[calc(0.5*var(--cover-rem))] text-[rgb(59,130,246)] drop-shadow-[0_4px_20px_rgba(99,92,82,0.25)]">
                            <div className="flex h-full w-full items-center justify-center [&_svg]:mx-auto [&_svg]:block [&_svg]:h-full [&_svg]:w-auto [&_svg]:max-w-[90%] [&_svg]:object-contain">
                                {/* <WeddingFloralLogo /> */}
                                {/* <img src="/title-engagement.png" alt="" /> */}
                                <img src="/temp-image/logo-1.webp" alt="" />
                                {/* <img src="/temp-image/logo-2.webp" alt="" /> */}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Invite */}
                <div
                    className={`flex h-[8.75%] shrink-0 items-center justify-center ${IN_400}`}
                >
                    <div className="flex h-[60%] w-full items-center justify-center px-(--cover-rem)">
                        <p
                            className="khmer-text mx-auto my-[0.2em] block max-w-[95%] p-[calc(0.1*var(--cover-rem))] text-center font-(family-name:--tpl-font-secondary) text-white [text-shadow:0_2px_6px_rgba(0,0,0,0.45)]"
                            style={{ fontSize: SIZE_INVITE }}
                        >
                            {COPY.invite}
                        </p>
                    </div>
                </div>

                {/* Guest name on a plaque */}
                <div className="relative z-10 mt-5 flex h-[16%] shrink-0 items-center justify-center">
                    <div className="flex w-full items-center justify-center px-(--cover-rem)">
                        {/* The plaque keeps its own shape (aspect ratio) */}
                        <div
                            className="relative animate-[coverFrameIn_800ms_cubic-bezier(0.25,0.46,0.45,0.94)_800ms_backwards] motion-reduce:animate-none"
                            style={{
                                width: `min(calc(${PLAQUE_W} * var(--cover-px)), 100%)`,
                                aspectRatio: `${PLAQUE.width} / ${PLAQUE.height}`,
                            }}
                        >
                            <img
                                src={PLAQUE.src}
                                alt=""
                                aria-hidden="true"
                                draggable={false}
                                // className="absolute inset-0 h-full w-full object-cover"
                                className="absolute inset-0 h-full w-full object-contain"
                            />

                            {/* Safe area: the name stays inside the empty center of the plaque */}
                            <div className="absolute inset-0 flex items-center justify-center px-[12%] py-[4%]">
                                <h2
                                    className="khmer-text m-0 block max-w-full text-center font-normal font-(family-name:--tpl-font-primary) text-pink-700"
                                    style={{ 
                                        maxWidth: `${NAME_MAX_W}%`,
                                        fontSize: `calc(${SIZE_GUEST} * ${nameScale})` 
                                    }}
                                >
                                    <span className="mt-1.5 line-clamp-2 block px-0.5 py-1 leading-[1.4]! animate-[coverBounceIn_800ms_cubic-bezier(0.25,0.46,0.45,0.94)_1s_backwards] motion-reduce:animate-none">
                                        {guestName}
                                    </span>
                                </h2>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}