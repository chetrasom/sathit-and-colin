import type { CardStyle, HostConfig } from "../config";
import type { InvitationData } from "@/templates/types";


// Components
// import HostInfo from "../sections/HostInfo";
// import EventInfo from "../sections/EventInfo";

// TEMPORARY=========
import HostInfo from "@/app/test/components/sections/HostInfo";
import EventInfo from "@/app/test/components/sections/EventInfo"
import InvitationHeroCountdown from "@/app/test/components/sections/Countdown";
import EventSchedule from "@/app/test/components/sections/EventSchedule";
import EventLocationMap from "@/app/test/components/sections/EventLocationMap";
import PhotoGallerySection, { type GalleryPhoto } from "@/app/test/components/sections/PhotoGallerySection";
import Gratitute from "@/app/test/components/sections/Gratitute";

const COUPLE_PHOTOS: GalleryPhoto[] = [
    {
        id: "1",
        url: "/couple/c1.jpg",
        captionKm: "ពេលល្ងាចនៅមាត់សមុទ្រ",
        captionEn: "Golden Sunset",
    },
    {
        id: "2",
        url: "/couple/c2.jpg",
        captionKm: "ស្នាមញញឹមក្រោមម្លប់ឈើ",
        captionEn: "Garden Stroll",
    },
    {
        id: "3",
        url: "/couple/c3.jpg",
        captionKm: "ក្តីស្រឡាញ់ដ៏ផ្អែមល្ហែម",
        captionEn: "Sweet Moment",
    },
    {
        id: "4",
        url: "/couple/c4.jpg",
        captionKm: "ដើរជាមួយគ្នាគ្រប់ជំហាន",
        captionEn: "Together Always",
    },
    {
        id: "5",
        url: "/couple/c4.jpg",
        captionKm: "ដើរជាមួយគ្នាគ្រប់ជំហាន",
        captionEn: "Together Always",
    },
    // {
    //     id: "6",
    //     url: "/templates/wedding-floral/gallery/6.jpg",
    //     captionKm: "ដើរជាមួយគ្នាគ្រប់ជំហាន",
    //     captionEn: "Together Always",
    // },
    // {
    //     id: "7",
    //     url: "/templates/wedding-floral/gallery/7.jpg",
    //     captionKm: "ដើរជាមួយគ្នាគ្រប់ជំហាន",
    //     captionEn: "Together Always",
    // },
];

// Full class names, so Tailwind can find them
const CARD: Record<CardStyle, string> = {
    none: "",
    tint: "rounded-3xl bg-white/50",
    glass: "rounded-3xl border border-white/60 bg-white/40 shadow-xl backdrop-blur-md",
};

// Placeholder sections, so we can test the scroll. Real sections replace these one by one.
const SECTIONS = [
    // "Host-info",
    "Photo-band",
    "Event-info",
    "Dress-code",
    "Agenda",
    "Host-message",
    "Video-section",
    "Gallery-section",
    "Payment-QR code",
    "Comment-section",
    "Footer",
];

export default function MainSections({
    card,
    height = 85,
    data,
    host
}: {
    card: CardStyle;
    height?: number;
    data: InvitationData;
    host: HostConfig;
}) {
    return (
        <div className="absolute inset-0 z-20 flex items-center justify-center">
            <div
                className={`relative w-full overflow-hidden animate-[mainSlideUp_800ms_var(--sc-ease-out)_both] motion-reduce:animate-none ${CARD[card]}`}
                style={{ height: `calc(${height} * var(--stage-vh))` }}
            >
                {/* The only scroller */}
                <div className="no-scrollbar relative z-10 h-full overflow-x-hidden overflow-y-auto overscroll-contain">
                    <div className="mx-auto w-[calc(85*var(--stage-vw))] max-w-full">

                        {/* <HostInfo data={data} host={host} /> */}
                        {/* <EventInfo /> */}

                        <HostInfo />
                        
                        <EventInfo />

                        <InvitationHeroCountdown
                            targetDate="2026-12-18T07:00:00+07:00"
                            backgroundImageUrl="/couple/c1.jpg"
                            // coupleNamesKm="សុភា & អាឡិចសាន់ដឺ"
                            // coupleNamesEn="Sophia & Alexander"
                        />

                        <EventSchedule />
                        
                        {/* <EventLocationMap
                            variant="orchid"
                            // latitude={11.6002191}
                            // longitude={104.8829263}
                        /> */}

                        <EventLocationMap
                            variant="orchid"
                            latitude={11.5414846}
                            longitude={104.8864478}
                        />

                        <PhotoGallerySection 
                            photos={COUPLE_PHOTOS} 
                            allowUpload={false}
                        />

                        <Gratitute />

                        {/* {SECTIONS.map((name) => (
                            <section
                                key={name}
                                className="mb-4 flex h-56 items-center justify-center rounded-2xl border border-dashed border-[#635c52]/40 text-sm text-[#635c52]"
                            >
                                {name}
                            </section>
                        ))} */}
                    </div>
                </div>
            </div>
        </div>
    );
}