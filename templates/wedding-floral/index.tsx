"use client";

import { useCallback, useRef, useState } from "react";
import { SkipForward } from "lucide-react";
import MusicToggle from "@/components/shared/MusicToggle";
import type { InvitationData } from "../types";
import { config } from "./config";
import ShowcaseFrame from "./components/ShowcaseFrame";
import DecorationFalling from "./components/DecorationFalling";
import LensEffect from "./components/LensEffect";
import Cover from "./stages/Cover";
import Intro from "./stages/Intro";
import Gallery from "./stages/PhotoFilm";
import MainContent from "./stages/MainContent";

type Stage = "cover" | "intro" | "gallery" | "main";

const DOOR_MS = config.cover.doorMs + 100; // doors finish, plus a small buffer
const CROSSFADE_MS = config.crossfadeMs;

export default function WeddingFloral({ data }: { data: InvitationData }) {
    const [stage, setStage] = useState<Stage>("cover");
    const [prevStage, setPrevStage] = useState<Stage | null>(null);
    const [doorsOpen, setDoorsOpen] = useState(false);
    const [showCover, setShowCover] = useState(true);
    const [isPlaying, setIsPlaying] = useState(false);
    const [coverReady, setCoverReady] = useState(false);

    const audioRef = useRef<HTMLAudioElement>(null);
    const busyRef = useRef(false);

    // Crossfade between stages
    const goTo = useCallback((from: Stage, to: Stage) => {
        if (busyRef.current) return;
        busyRef.current = true;

        setPrevStage(from);
        setStage(to);

        setTimeout(() => {
        setPrevStage(null);
        busyRef.current = false;
        }, CROSSFADE_MS);
    }, []);

    const handleIntroFinish = useCallback(() => goTo("intro", "gallery"), [goTo]);
    const handleGalleryFinish = useCallback(() => goTo("gallery", "main"), [goTo]);

    // The one Skip button: from the Intro or the Photo Film straight to Main Content
    const canSkip = !showCover && (stage === "intro" || stage === "gallery");
    const handleSkip = useCallback(() => {
        if (stage === "intro" || stage === "gallery") goTo(stage, "main");
    }, [stage, goTo]);

    const handleCoverReady = useCallback(() => setCoverReady(true), []);

    function handleOpen() {
        if (doorsOpen) return;

        // Must run inside the click, or the browser blocks the sound
        audioRef.current?.play().catch((err) => console.error("Audio error:", err));

        setDoorsOpen(true);
        setStage("intro");

        setTimeout(() => setShowCover(false), DOOR_MS);
    }

    function handleToggleMusic() {
        const audio = audioRef.current;
        if (!audio) return;

        if (audio.paused) {
        audio.play().catch((err) => console.error("Audio error:", err));
        } else {
        audio.pause();
        }
    }

    function renderStage(s: Stage) {
        switch (s) {
        case "intro":
            return <Intro data={data} onFinish={handleIntroFinish} />;
        case "gallery":
            return <Gallery data={data} onFinish={handleGalleryFinish} />;
        case "main":
            return <MainContent cfg={config.main} data={data} />;
        default:
            return null;
        }
    }

    const visibleStages =
        stage === "cover" ? [] : prevStage ? [prevStage, stage] : [stage];

    // TEST
    // return (
    //     <ShowcaseFrame>
    //         <MainContent cfg={config.main} data={data} />;
    //     </ShowcaseFrame>
    // )

    return (
        <ShowcaseFrame>
            <audio
                ref={audioRef}
                src={config.musicSrc}
                loop
                preload="auto"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onError={(e) =>
                console.error("Audio failed to load:", e.currentTarget.error)
                }
            />

            {/* Intro / Photo Film / Main: they crossfade into each other */}
            {visibleStages.map((s) => (
                <div
                    key={s}
                    className={`absolute inset-0 ${
                        s === stage
                        ? `z-10 ${prevStage ? "animate-fade-in" : ""}`
                        : "z-0"
                    }`}
                    style={{ animationDuration: `${CROSSFADE_MS}ms` }}
                >
                    {renderStage(s)}
                </div>
            ))}

            {/* Cover (doors): on top, removed after the doors finish */}
            {showCover && (
                <div
                    className={`absolute inset-0 z-20 ${
                        doorsOpen ? "pointer-events-none" : ""
                    }`}
                >
                    {/* <Cover isOpen={doorsOpen} onOpen={handleOpen} /> */}
                    <Cover
                        cfg={config.cover}
                        isOpen={doorsOpen}
                        onOpen={handleOpen}
                        onReady={handleCoverReady}
                    />
                </div>
            )}

            {/* Shared layers: they stay on screen through every stage */}
            {config.falling && (
                <DecorationFalling {...config.falling} visible={coverReady} />
            )}
            
            {config.lens && <LensEffect isOpen={doorsOpen} {...config.lens} />}

            {/* The one Skip button: straight to Main Content */}
            {canSkip && (
                <button
                    type="button"
                    onClick={handleSkip}
                    className="animate-fade-in absolute right-4 top-4 z-50 flex items-center gap-1.5 rounded-full bg-purple-500/30 px-4 py-2 text-sm text-white backdrop-blur-sm transition hover:bg-purple-500/45"
                >
                    រំលង <SkipForward className="size-4" />
                </button>
            )}

            {stage !== "cover" && (
                <MusicToggle isPlaying={isPlaying} onToggle={handleToggleMusic} />
            )}
        </ShowcaseFrame>
    );
}