import Image from "next/image";
import DecorationBackground from "../components/DecorationBackground";
import MainSections from "../components/MainSections";
import type { DecorationImage } from "../components/DecorationCover";
import type { MainConfig } from "../config";
import type { InvitationData } from "@/templates/types";
import "../styles/main-content.css";

import { themeVars } from "../components/DecorationCover";

// One decoration at the top or bottom edge. It stays fixed while the card scrolls.
function Deco({
    image,
    position,
}: {
    image: DecorationImage;
    position: "top" | "bottom";
}) {
    return (
        <div
            className={`pointer-events-none absolute inset-x-0 z-25 ${
                position === "top"
                ? "top-0 origin-top animate-[mainDecoInTop_800ms_var(--sc-ease-out)_300ms_backwards] motion-reduce:animate-none"
                : "bottom-0 origin-bottom animate-[mainDecoInBottom_800ms_var(--sc-ease-out)_400ms_backwards] motion-reduce:animate-none"
            }`}
        >
            <Image
                src={image.src}
                alt=""
                aria-hidden="true"
                width={image.width}
                height={image.height}
                priority
                sizes="(min-width: 481px) 600px, 100vw"
                draggable={false}
                className="block h-auto w-full"
            />
        </div>
    );
}

export default function MainContent({ 
    cfg, 
    data 
}: { 
    cfg: MainConfig; 
    data: InvitationData 
}) {
    return (
        <main className="main-stage absolute inset-0 overflow-hidden" style={themeVars}>
            <DecorationBackground
                color={cfg.background.color}
                imageSrc={cfg.background.imageSrc}
            />

            {cfg.decorationTop?.src && <Deco image={cfg.decorationTop} position="top" />}

            {cfg.decorationBottom?.src && (
            <   Deco image={cfg.decorationBottom} position="bottom" />
            )}

            <MainSections 
                card={cfg.card} 
                height={cfg.cardHeight} 
                data={data} 
                host={cfg.host} 
            />
        </main>
    );
}