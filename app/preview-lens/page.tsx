"use client";

import { useState } from "react";
import ShowcaseFrame from "@/templates/wedding-floral/components/ShowcaseFrame";
import DecorationBackground from "@/templates/wedding-floral/components/DecorationBackground";
import LensEffect from "@/templates/wedding-floral/components/LensEffect";

export default function PreviewLens() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <ShowcaseFrame>
            <DecorationBackground color="#fdf2f4" imageSrc="/templates/wedding-floral/cover-bg-02.webp" />
            <LensEffect isOpen={isOpen} />

            <div className="absolute bottom-4 left-0 right-0 z-50 flex justify-center gap-2">
                <button onClick={() => setIsOpen(true)} className="rounded bg-black/70 px-3 py-1 text-sm text-white">
                Open (burst)
                </button>
                <button onClick={() => setIsOpen(false)} className="rounded bg-black/70 px-3 py-1 text-sm text-white">
                Reset
                </button>
            </div>
        </ShowcaseFrame>
    );
}