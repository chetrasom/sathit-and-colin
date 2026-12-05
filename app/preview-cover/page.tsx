"use client";

import { useState } from "react";
import ShowcaseFrame from "@/templates/wedding-floral/components/ShowcaseFrame";
import DecorationBackground from "@/templates/wedding-floral/components/DecorationBackground";
import DecorationCover from "@/templates/wedding-floral/components/DecorationCover";

export default function PreviewCover() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <ShowcaseFrame>
            <DecorationBackground
                color="#fdf2f4"
                // imageSrc="/templates/wedding-floral/cover-bg-01.webp"
            />
            <DecorationCover isOpen={isOpen} onOpen={() => setIsOpen(true)} />

            {/* Temporary reset button for testing */}
            <button
                onClick={() => setIsOpen(false)}
                className="absolute bottom-4 left-4 z-50 rounded bg-black/70 px-3 py-1 text-sm text-white"
            >
                Reset
            </button>
        </ShowcaseFrame>
    );
}