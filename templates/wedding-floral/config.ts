import type { InvitationData } from "../types";
import type { DecorationImage } from "./components/DecorationCover";
import type { FallingAmount, FallingSpeed } from "./components/DecorationFalling";
import type { FallingType } from "./components/falling/presets";

export type CoverConfig = {
    background: {
        color: string; // base color, also what you see while loading
        imageSrc?: string; // artwork on top
        videoSrc?: string; // optional looping video
    };
    decorationTop?: DecorationImage; // leave out = no top decoration
    decorationBottom?: DecorationImage; // leave out = no bottom decoration
    doorMs: number; // how long the doors take to open
    readyTimeoutMs: number; // show the cover anyway after this long
};

export type CardStyle = "none" | "tint" | "glass";

// A box inside the photo area, in % of the area's width and height
export type Box = { left: number; top: number; width: number; height: number };

export type DuetConfig = {
    color: string; // gold used for titles, names and the plain outline
    foil: boolean; // true = animated gold shine on the text
    mask?: string; // window-shaped mask for the photo (transparent WebP or PNG)
    frame?: {
        src: string; // frame image drawn over the photo
        aspect: number; // width / height of the photo area
        photo: Box; // where the photo sits inside the area
        art: Box; // where the frame image sits (can overflow past 0 and 100)
    };
    ring?: { src: string; width: number; height: number };
};

export type HostConfig = {
    layout: "arch" | "duet";
    duet: DuetConfig;
};

export type MainConfig = {
    background: {
        color: string;
        imageSrc?: string;
    };
    decorationTop?: DecorationImage; // leave out = no top decoration
    decorationBottom?: DecorationImage; // leave out = no bottom decoration
    card: CardStyle; // look of the card behind the sections
    cardHeight?: number; // % of the stage height (default 85)
    host: HostConfig;
};

export type TemplateConfig = {
    slug: string;
    name: string;
    category: string;
    musicSrc: string;
    cover: CoverConfig;
    falling?: { type: FallingType; speed: FallingSpeed; amount: FallingAmount }; // leave out = no falling
    crossfadeMs: number; // blend time between stages
    lens?: { color: string; fadeMs?: number }; // leave out = no light pulse
    main: MainConfig;
};

export const config: TemplateConfig = {
    slug: "wedding-floral",
    name: "Floral Wedding",
    category: "wedding",
    musicSrc: "/templates/wedding-floral/music.mp3",

    cover: {
        background: {
            color: "#fdf2f4",
            imageSrc: "/cover-engagement.png",
            // imageSrc: "/templates/wedding-floral/cover-bg-01.webp",
            // videoSrc: ""
        },
        decorationTop: {
            src: "/cover-top.webp",
            width: 1080, // ← real pixel size of the file
            height: 540,
        },
        decorationBottom: {
            src: "/cover-bottom.webp",
            width: 1080, // ← real pixel size of the file
            height: 540,
        },
        doorMs: 3000,
        readyTimeoutMs: 8000,
    },

    falling: { type: "hearts", speed: "slow", amount: "normal" },
    crossfadeMs: 1200,
    lens: { color: "#ffffff", fadeMs: 2000 }, // #ffd68c Warm gold, #ffc1d0(Soft pink), #ffffff(Plain white flash), #bfe3ff(Cool blue, for a birthday or a party)

    main: {
        background: {
            color: "#f3effa",
            imageSrc: "/temp-image/Dreamy Lavender Meadow Invitation Background.png",
        },
        // decorationTop: {
        //     src: "/cover-top.webp",
        //     width: 1080, // ← real pixel size of the file
        //     height: 540,
        // },
        // decorationBottom: {
        //     src: "/cover-bottom.webp",
        //     width: 1080, // ← real pixel size of the file
        //     height: 540,
        // },
        card: "none",
        cardHeight: 85,

        host: {
            layout: "duet",
            duet: {
                color: "#c2965b",
                foil: true,
                // Add these when you have the images (your original numbers are filled in):
                // mask: "/templates/wedding-floral/duet-mask.webp",
                mask: "/templates/wedding-floral/gallery/1.jpg",
                frame: {
                    src: "/temp-image/Ornate Golden Floral Wedding Frame.png",
                    aspect: 0.7288515237051825,
                    photo: { left: 0.460829, top: 0.33557, width: 99.0783, height: 99.3289 },
                    art: { left: -2.30415, top: -3.3557, width: 105.991, height: 107.383 },
                },
                ring: { src: "/temp-image/ring.webp", width: 300, height: 300 },
            },
        },
    },
};



// Data
export const defaultData: InvitationData = {
    // groomName: "Sathit",
    // brideName: "Colin",
    groomName: "សាធីត",
    brideName: "កូលីន",
    date: "2026-12-18",
    venue: "Grand Palace Hall, Phnom Penh",
    mapUrl: "https://maps.google.com/?q=Phnom+Penh",
    couplePhoto: "/couple/c1.jpg",
    message: "Together with our families, we invite you to celebrate our engagement.",
    galleryPhotos: [
        "/couple/c1.jpg",
        "/couple/c2.jpg",
        "/couple/c3.jpg",
        "/couple/c4.jpg",
        "/couple/c5.jpg",
        // "/templates/wedding-floral/gallery/2.jpg",
        // "/templates/wedding-floral/gallery/3.jpg",
        // "/templates/wedding-floral/gallery/4.jpg",
        // "/templates/wedding-floral/gallery/5.jpg",
        // "/templates/wedding-floral/gallery/6.jpg",
        // "/templates/wedding-floral/gallery/7.jpg",
    ],
    // groomPhoto: "/templates/wedding-floral/gallery/1.jpg",
    groomPhoto: "/couple/c1.jpg",
    bridePhoto: "/templates/wedding-floral/gallery/2.jpg",
};