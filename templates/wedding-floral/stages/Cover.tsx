"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import DecorationBackground from "../components/DecorationBackground";
import DecorationCover from "../components/DecorationCover";
import type { CoverConfig } from "../config";

// The door duration is set inline from cfg.doorMs
const DOOR =
  "absolute inset-y-0 overflow-hidden will-change-transform transition-transform ease-in-out";

// The full cover design. Both doors render one copy, each shows its own half.
// Until "ready": invisible, ignores taps, and all text animations are paused,
// so everything fades in and starts together.
function Design({
    cfg,
    ready,
    onReady,
    onOpen,
    guestName,
}: {
    cfg: CoverConfig;
    ready: boolean;
    onReady: () => void;
    onOpen: () => void;
    guestName?: string;
}) {
    // No artwork image = nothing to wait for on the background
    const doneRef = useRef({ bg: !cfg.background.imageSrc, deco: false });

    function mark(key: "bg" | "deco") {
        doneRef.current[key] = true;
        if (doneRef.current.bg && doneRef.current.deco) onReady();
    }

  return (
        <div
            className={`absolute inset-0 transition-opacity duration-700 ${
                ready
                ? "opacity-100"
                : "pointer-events-none opacity-0 **:paused"
            }`}
        >
            <DecorationBackground
                color={cfg.background.color}
                imageSrc={cfg.background.imageSrc}
                videoSrc={cfg.background.videoSrc}
                onImageReady={() => mark("bg")}
            />
            {/* isOpen stays false: the doors do the opening, the decorations stay put */}
            <DecorationCover
                isOpen={false}
                onOpen={onOpen}
                guestName={guestName}
                // top={cfg.decorationTop}
                // bottom={cfg.decorationBottom}
                onAssetsReady={() => mark("deco")}
            />
        </div>
    );
}

export default function Cover({
    cfg,
    isOpen,
    onOpen,
    onReady,
    guestName,
}: {
    cfg: CoverConfig;
    isOpen: boolean;
    onOpen: () => void;
    onReady?: () => void; // called when the whole cover is loaded and showing
    guestName?: string;
}) {
    const [ready, setReady] = useState(false);

    const handleReady = useCallback(() => {
        setReady(true);
        onReady?.();
    }, [onReady]);

    // Safety net: never leave the cover blank
    useEffect(() => {
        const timer = setTimeout(handleReady, cfg.readyTimeoutMs);
        return () => clearTimeout(timer);
    }, [handleReady, cfg.readyTimeoutMs]);

    const doorTime = `${cfg.doorMs}ms`;

    return (
        <section
            className="relative h-full overflow-hidden"
            style={{
                perspective: "1600px",
                backgroundColor: isOpen ? "transparent" : cfg.background.color,
            }}
        >
            {/* Left door: hinged on the left edge. 1px overlap hides the seam. */}
            <div
                className={`${DOOR} left-0 w-[calc(50%+1px)] origin-left`}
                style={{
                    transform: isOpen ? "rotateY(-110deg)" : "rotateY(0deg)",
                    transitionDuration: doorTime,
                }}
            >
                {/* 100cqw = the full frame width, so the design is the same size as a whole cover */}
                <div className="absolute inset-y-0 left-0 w-[100cqw]">
                    <Design
                        cfg={cfg}
                        ready={ready}
                        onReady={handleReady}
                        onOpen={onOpen}
                        guestName={guestName}
                    />
                </div>
            </div>

            {/* Right door: hinged on the right edge. Tapping it opens too. */}
            <div
                className={`${DOOR} right-0 w-[calc(50%+1px)] origin-right ${
                ready ? "cursor-pointer" : ""
                }`}
                style={{
                    transform: isOpen ? "rotateY(110deg)" : "rotateY(0deg)",
                    transitionDuration: doorTime,
                }}
                onClick={ready ? onOpen : undefined}
            >
                {/* Copy for the right half. Hidden from screen readers and the keyboard,
                    because the left copy already has the Open button. */}
                <div className="absolute inset-y-0 right-0 w-[100cqw]" aria-hidden="true" inert>
                    <Design
                        cfg={cfg}
                        ready={ready}
                        onReady={handleReady}
                        onOpen={onOpen}
                        guestName={guestName}
                    />
                </div>
            </div>

            {/* Loading spinner: appears only if loading takes more than 0.4s, so fast
                connections never see it. It disappears when the cover is ready. */}
            {!ready && !isOpen && (
                <div
                    className="animate-fade-in pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
                    style={{ animationDelay: "400ms" }}
                    role="status"
                    aria-label="Loading invitation"
                >
                    <Loader2 className="size-9 animate-spin text-[#635c52]/70 motion-reduce:animate-none" />
                </div>
            )}
        </section>
    );
}