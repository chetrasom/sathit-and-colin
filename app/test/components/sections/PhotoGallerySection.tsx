"use client";

import "../styles/gallery.css";

import React, { useState, useEffect, useRef } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Plus,
  Sparkles,
  Heart,
  Image as ImageIcon,
  Maximize2,
} from "lucide-react";

export interface GalleryPhoto {
  id: string;
  url: string;
  captionKm: string;
  captionEn: string;
  tilt?: string;
}

interface PhotoGallerySectionProps {
  photos?: GalleryPhoto[];
  allowUpload?: boolean;
}

const DEFAULT_PHOTOS: GalleryPhoto[] = [
  {
    id: "photo-1",
    url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
    captionKm: "ពេលល្ងាចនៅមាត់សមុទ្រ",
    captionEn: "Golden Sunset by the Shore",
    tilt: "-2.2deg",
  },
  {
    id: "photo-2",
    url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=85",
    captionKm: "ស្នាមញញឹមក្រោមម្លប់ឈើ",
    captionEn: "Laughter in the Garden",
    tilt: "2.2deg",
  },
  {
    id: "photo-3",
    url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85",
    captionKm: "ក្តីស្រឡាញ់ដ៏ផ្អែមល្ហែម",
    captionEn: "Tender Moment Together",
    tilt: "-1.8deg",
  },
  {
    id: "photo-4",
    url: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=900&q=85",
    captionKm: "ដើរជាមួយគ្នាគ្រប់ជំហាន",
    captionEn: "Walking Hand in Hand",
    tilt: "1.8deg",
  },
  {
    id: "photo-5",
    url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=85",
    captionKm: "រាំលេងក្រោមពន្លឺថ្ងៃលិច",
    captionEn: "Dusk Celebration Dance",
    tilt: "-2deg",
  },
  {
    id: "photo-6",
    url: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=85",
    captionKm: "ចិញ្ចៀននៃសេចក្តីស្រឡាញ់",
    captionEn: "Vows & Forever Rings",
    tilt: "2deg",
  },
];

const EXTRA_SAMPLE_PHOTOS: GalleryPhoto[] = [
  {
    id: "extra-1",
    url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=85",
    captionKm: "ផ្កាអ័រគីដេនិងក្តីសង្ឃឹម",
    captionEn: "Blossoms & Promise",
  },
  {
    id: "extra-2",
    url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85",
    captionKm: "ពេលវេលាដ៏មានតម្លៃ",
    captionEn: "Cherished Keepsake",
  },
];

const TILTS = ["-2.2deg", "2.2deg", "-1.8deg", "1.8deg", "-2deg", "2deg"];

function OrchidCornerAccent({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
    >
      <circle cx="36" cy="36" r="56" fill="url(#orchidSoftGlow)" />
      <path
        d="M10 128C28 102 52 82 82 70"
        stroke="#6B21A8"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M38 98C52 108 66 112 76 110C68 98 52 94 38 98Z"
        stroke="#7E22CE"
        strokeWidth="1.1"
        fill="#F3E8FF"
        fillOpacity="0.65"
      />
      <g transform="translate(34, 34) rotate(-14)">
        <path
          d="M10 -22C24 -12 28 4 12 18C-2 6 -2 -12 10 -22Z"
          stroke="#581C87"
          strokeWidth="1.3"
          fill="#FAF5FF"
          fillOpacity="0.75"
        />
        <path
          d="M14 14C34 2 56 8 64 24C50 36 28 30 14 14Z"
          stroke="#581C87"
          strokeWidth="1.3"
          fill="#FDF4FF"
          fillOpacity="0.75"
        />
        <path
          d="M10 14C-10 2 -30 10 -36 26C-22 36 -2 30 10 14Z"
          stroke="#581C87"
          strokeWidth="1.3"
          fill="#FDF4FF"
          fillOpacity="0.75"
        />
        <path
          d="M12 18C28 30 34 50 24 62C12 52 10 34 12 18Z"
          stroke="#6B21A8"
          strokeWidth="1.2"
          fill="#F5D0FE"
          fillOpacity="0.45"
        />
        <circle cx="12" cy="14" r="4.5" fill="#E879F9" fillOpacity="0.45" />
        <circle cx="12" cy="12" r="1.8" fill="#7E22CE" />
      </g>
      <defs>
        <radialGradient
          id="orchidSoftGlow"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(36 36) scale(56)"
        >
          <stop stopColor="#F5D0FE" stopOpacity="0.55" />
          <stop offset="0.65" stopColor="#E9D5FF" stopOpacity="0.25" />
          <stop offset="1" stopColor="#FAF7F2" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export default function PhotoGallerySection({
  photos: initialPhotos = DEFAULT_PHOTOS,
  allowUpload = true,
}: PhotoGallerySectionProps) {
  const [lang, setLang] = useState<"km" | "en">("km");
  const [photos, setPhotos] = useState<GalleryPhoto[]>(() =>
    initialPhotos.map((p, idx) => ({
      ...p,
      tilt: p.tilt ?? TILTS[idx % TILTS.length],
    }))
  );
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState<"next" | "prev">("next");
  const [slideAnimKey, setSlideAnimKey] = useState(0);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchCurrentX = useRef<number | null>(null);

  const isKhmer = lang === "km";
  const totalPhotos = photos.length;

  const openLightbox = (index: number) => {
    setSlideDirection("next");
    setSlideAnimKey((k) => k + 1);
    setActiveIndex(index);
  };

  const closeLightbox = () => {
    setActiveIndex(null);
  };

  const goToIndex = (nextIdx: number, direction: "next" | "prev") => {
    if (totalPhotos === 0) return;
    const wrappedIndex = ((nextIdx % totalPhotos) + totalPhotos) % totalPhotos;
    setSlideDirection(direction);
    setSlideAnimKey((k) => k + 1);
    setActiveIndex(wrappedIndex);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIndex === null) return;
    goToIndex(activeIndex - 1, "prev");
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIndex === null) return;
    goToIndex(activeIndex + 1, "next");
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        goToIndex(activeIndex - 1, "prev");
      } else if (event.key === "ArrowRight") {
        goToIndex(activeIndex + 1, "next");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, totalPhotos]);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeIndex]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const uploadedItems: GalleryPhoto[] = files.map((file, idx) => {
      const nextNum = photos.length + idx + 1;
      return {
        id: `uploaded-${Date.now()}-${idx}`,
        url: URL.createObjectURL(file),
        captionKm: `រូបភាពពិសេសទី ${nextNum}`,
        captionEn: `Special Moment #${nextNum}`,
        tilt: TILTS[(photos.length + idx) % TILTS.length],
      };
    });

    setPhotos((prev) => [...prev, ...uploadedItems]);
    e.target.value = "";
  };

  const handleAddSamplePhoto = () => {
    const remaining = EXTRA_SAMPLE_PHOTOS.filter(
      (sample) => !photos.some((p) => p.id === sample.id)
    );
    if (remaining.length === 0) return;

    const chosen = remaining[0];
    setPhotos((prev) => [
      ...prev,
      {
        ...chosen,
        tilt: TILTS[prev.length % TILTS.length],
      },
    ]);
  };

  const canAddMoreSamples = EXTRA_SAMPLE_PHOTOS.some(
    (sample) => !photos.some((p) => p.id === sample.id)
  );

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!e.touches || e.touches.length === 0) return;
    touchStartX.current = e.touches[0].clientX;
    touchCurrentX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!e.touches || e.touches.length === 0) return;
    touchCurrentX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchCurrentX.current === null) return;
    const deltaX = touchCurrentX.current - touchStartX.current;
    const swipeThreshold = 45;

    if (deltaX < -swipeThreshold && activeIndex !== null) {
      goToIndex(activeIndex + 1, "next");
    } else if (deltaX > swipeThreshold && activeIndex !== null) {
      goToIndex(activeIndex - 1, "prev");
    }

    touchStartX.current = null;
    touchCurrentX.current = null;
  };

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <div className="mx-auto w-full max-w-[430px] overflow-hidden rounded-[2rem] border border-purple-200/80 bg-gradient-to-b from-[#FAF7F2] via-[#FAF5FF] to-[#F6EFFC] shadow-[0_24px_65px_-18px_rgba(59,7,100,0.28)]">
      {/* Gallery Section (2 Photos Per Row) */}
      <section
        id="gallery"
        aria-labelledby="gallery-heading"
        className="relative px-4 pt-8 pb-10"
      >
        <OrchidCornerAccent className="pointer-events-none -top-2 -left-2 absolute h-36 w-36" />
        <OrchidCornerAccent
          flip
          className="pointer-events-none -top-2 -right-2 absolute h-36 w-36"
        />

        <div className="relative z-10 text-center">
          <h2
            id="gallery-heading"
            className={`font-semibold text-[#3B0764] ${
              isKhmer
                ? "font-khmer-display text-2xl sm:text-[26px]"
                : "font-editorial text-3xl sm:text-4xl tracking-wide"
            }`}
          >
            {isKhmer ? "រូបថត" : "Photo Gallery"}
          </h2>

          <p className="mt-1 text-xs text-[#6E5385]">
            {isKhmer
              ? "ចុចលើរូបភាពណាមួយដើម្បីមើលធំ និងអូសមើលបន្ត"
              : "Tap any Polaroid to preview & slide through memories"}
          </p>
        </div>

        <div className="relative z-10 mt-7 grid grid-cols-2 gap-3.5 sm:gap-4">
          {photos.map((photo, index) => {
            const caption = isKhmer ? photo.captionKm : photo.captionEn;

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => openLightbox(index)}
                aria-label={`${caption} — ${isKhmer ? "បើកមើលរូបភាព" : "Open preview"}`}
                style={{ transform: `rotate(${photo.tilt ?? "0deg"})` }}
                className="group relative w-full cursor-pointer rounded-sm border border-[#E9D8F5] bg-white p-2 pb-4 text-left shadow-[0_12px_24px_-8px_rgba(59,7,100,0.22),0_3px_8px_rgba(0,0,0,0.08)] transition-all duration-300 ease-out hover:z-20 hover:scale-[1.03] hover:rotate-0 hover:border-[#C084FC] hover:shadow-[0_18px_34px_-10px_rgba(107,33,168,0.34)] focus:outline-none focus:ring-2 focus:ring-[#7E22CE]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-purple-50">
                  <img
                    src={photo.url}
                    alt={caption}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  <span className="pointer-events-none absolute right-1.5 bottom-1.5 inline-flex items-center gap-1 rounded-full bg-[#3B0764]/80 px-2 py-0.5 text-[10px] font-medium text-purple-100 opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
                    <Maximize2 className="h-2.5 w-2.5 text-[#E879F9]" />
                    <span>{isKhmer ? "មើល" : "View"}</span>
                  </span>
                </div>

                <div className="mt-2 flex items-center justify-between gap-1.5 px-0.5">
                  <span className="truncate text-[11px] font-medium text-[#3B0764]">
                    {caption}
                  </span>
                  <Heart className="h-3 w-3 shrink-0 fill-[#D946EF] text-[#C026D3] opacity-75 transition-transform duration-200 group-hover:scale-125" />
                </div>
              </button>
            );
          })}
        </div>

        <OrchidCornerAccent
          flip
          className="pointer-events-none -bottom-2 -left-2 absolute h-28 w-28 rotate-180 opacity-65"
        />
        <OrchidCornerAccent
          className="pointer-events-none -bottom-2 -right-2 absolute h-28 w-28 rotate-180 opacity-65"
        />
      </section>

      {/* Lightbox Slide Modal */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isKhmer ? "ការមើលរូបភាពធំ" : "Photo Gallery Lightbox"}
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="animate-backdrop fixed inset-0 z-50 flex flex-col justify-between bg-[#160524]/92 backdrop-blur-md p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-2xl items-center justify-between text-white"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-300/25 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-purple-100 backdrop-blur-xs">
              <ImageIcon className="h-3.5 w-3.5 text-[#E879F9]" />
              <span>
                {activeIndex + 1} / {totalPhotos}
              </span>
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              aria-label={isKhmer ? "បិទ" : "Close preview"}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-purple-300/30 bg-white/10 text-white transition hover:bg-[#7E22CE] active:scale-95"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative mx-auto my-auto flex w-full max-w-2xl items-center justify-center">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={isKhmer ? "រូបភាពមុន" : "Previous photo"}
              className="z-20 mr-2 sm:mr-4 flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-purple-300/30 bg-[#2E1065]/75 text-white shadow-lg backdrop-blur-xs transition hover:scale-105 hover:bg-[#7E22CE] active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              key={`${activePhoto.id}-${slideAnimKey}`}
              onClick={(e) => e.stopPropagation()}
              className={`${
                slideDirection === "next" ? "animate-slide-next" : "animate-slide-prev"
              } w-full max-w-[340px] sm:max-w-[390px] rounded-md border border-purple-200/70 bg-[#FAF8FC] p-3 pb-5 shadow-[0_25px_70px_rgba(0,0,0,0.65)]`}
            >
              <div className="aspect-[4/5] w-full overflow-hidden rounded-xs bg-purple-950/20">
                <img
                  src={activePhoto.url}
                  alt={isKhmer ? activePhoto.captionKm : activePhoto.captionEn}
                  draggable={false}
                  className="h-full w-full object-cover object-center select-none"
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 px-1">
                <div>
                  <p className="text-sm font-semibold text-[#2E1065]">
                    {isKhmer ? activePhoto.captionKm : activePhoto.captionEn}
                  </p>
                  <p className="text-[11px] text-[#7E22CE]">
                    {isKhmer ? activePhoto.captionEn : activePhoto.captionKm}
                  </p>
                </div>
                <Heart className="h-4 w-4 shrink-0 fill-[#C026D3] text-[#9333EA]" />
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label={isKhmer ? "រូបភាពបន្ទាប់" : "Next photo"}
              className="z-20 ml-2 sm:ml-4 flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-purple-300/30 bg-[#2E1065]/75 text-white shadow-lg backdrop-blur-xs transition hover:scale-105 hover:bg-[#7E22CE] active:scale-95"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-2xl flex-col items-center gap-2.5"
          >
            <div className="flex max-w-full items-center gap-2 overflow-x-auto px-2 py-1">
              {photos.map((thumb, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() =>
                      goToIndex(idx, idx > activeIndex ? "next" : "prev")
                    }
                    aria-label={`${isKhmer ? "ទៅរូបទី" : "Go to photo"} ${idx + 1}`}
                    className={`h-11 w-11 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-all duration-200 ${
                      isSelected
                        ? "scale-105 border-[#E879F9] ring-2 ring-[#A855F7]/60"
                        : "border-white/20 opacity-55 hover:opacity-90"
                    }`}
                  >
                    <img
                      src={thumb.url}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              {photos.map((dot, idx) => (
                <button
                  key={dot.id}
                  type="button"
                  onClick={() =>
                    goToIndex(idx, idx > activeIndex ? "next" : "prev")
                  }
                  aria-label={`${isKhmer ? "ស្លាយទី" : "Slide"} ${idx + 1}`}
                  className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-6 bg-[#E879F9]"
                      : "w-1.5 bg-white/35 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}