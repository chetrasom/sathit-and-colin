// Components sections
import HostInfo from "../components/sections/HostInfo"
// import PhotoBandTest from "../components/sections/PhotoBandTest"
import EventInfo from "../components/sections/EventInfo"
import InvitationHeroCountdown from "../components/sections/Countdown";
import EventSchedule from "../components/sections/EventSchedule";
import EventLocationMap from "../components/sections/EventLocationMap";
import PhotoGallerySection, { type GalleryPhoto } from "../components/sections/PhotoGallerySection";
import Gratitute from "../components/sections/Gratitute";

const COUPLE_PHOTOS: GalleryPhoto[] = [
    {
        id: "1",
        url: "/templates/wedding-floral/gallery/1.jpg",
        captionKm: "ពេលល្ងាចនៅមាត់សមុទ្រ",
        captionEn: "Golden Sunset",
    },
    {
        id: "2",
        url: "/templates/wedding-floral/gallery/2.jpg",
        captionKm: "ស្នាមញញឹមក្រោមម្លប់ឈើ",
        captionEn: "Garden Stroll",
    },
    {
        id: "3",
        url: "/templates/wedding-floral/gallery/3.jpg",
        captionKm: "ក្តីស្រឡាញ់ដ៏ផ្អែមល្ហែម",
        captionEn: "Sweet Moment",
    },
    {
        id: "4",
        url: "/templates/wedding-floral/gallery/4.jpg",
        captionKm: "ដើរជាមួយគ្នាគ្រប់ជំហាន",
        captionEn: "Together Always",
    },
    {
        id: "5",
        url: "/templates/wedding-floral/gallery/5.jpg",
        captionKm: "ដើរជាមួយគ្នាគ្រប់ជំហាន",
        captionEn: "Together Always",
    },
    {
        id: "6",
        url: "/templates/wedding-floral/gallery/6.jpg",
        captionKm: "ដើរជាមួយគ្នាគ្រប់ជំហាន",
        captionEn: "Together Always",
    },
    {
        id: "7",
        url: "/templates/wedding-floral/gallery/7.jpg",
        captionKm: "ដើរជាមួយគ្នាគ្រប់ជំហាន",
        captionEn: "Together Always",
    },
];

export default function MainSections() {
    return (
        <div className="absolute inset-0 overflow-hidden z-20">
            <div className="absolute inset-0 z-20 overflow-y-auto custom-scrollbar">
                <div className="min-h-full py-10 flex items-center justify-center">
                    <div className='liquid-glass-card animate-slideUp liquid-glass-card--open'>
                        <div className='stage-scroll relative z-10 h-full overflow-y-auto overscroll-contain custom-scrollbar stage-scroll--open'>
                            <div className='stage-scroll__column'>
                                
                                <HostInfo />

                                <EventInfo />

                                <InvitationHeroCountdown
                                    targetDate="2026-12-18T17:00:00+07:00"
                                    backgroundImageUrl="/temp-image/couple.webp"
                                    // coupleNamesKm="សុភា & អាឡិចសាន់ដឺ"
                                    // coupleNamesEn="Sophia & Alexander"
                                />

                                <EventSchedule />
                                
                                <EventLocationMap
                                    variant="orchid"
                                    // latitude={11.6002191}
                                    // longitude={104.8829263}
                                />

                                <PhotoGallerySection 
                                    photos={COUPLE_PHOTOS} 
                                    allowUpload={false}
                                />

                                <Gratitute />

                                {/* <PhotoBandTest /> */}

                                {/* Host-info */}
                                {/* Photo-band */}
                                {/* Event-info */}
                                {/* Dress-code */}
                                {/* Agenda */}
                                {/* Host-message */}
                                {/* Video-section */}
                                {/* Gallery-section */}
                                {/* Payment-QR code */}
                                {/* Comment-section */}
                                {/* Footer */}

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
