"use client";

import { useState } from "react";
import ShowcaseFrame from "@/templates/wedding-floral/components/ShowcaseFrame";
import DecorationFalling, {
    type FallingAmount,
    type FallingSpeed,
} from "@/templates/wedding-floral/components/DecorationFalling";
import { PRESETS, type FallingType } from "@/templates/wedding-floral/components/falling/presets";

import DecorationBackground from "@/templates/wedding-floral/components/DecorationBackground";
import DecorationCover from "@/templates/wedding-floral/components/DecorationCover";

function Row<T extends string>({
    options,
    value,
    onChange,
}: {
    options: T[];
    value: T;
    onChange: (v: T) => void;
}) {
    return (
        <div className="flex justify-center gap-2">
        {options.map((o) => (
            <button
            key={o}
            onClick={() => onChange(o)}
            className={`rounded px-3 py-1 text-sm ${
                o === value ? "bg-white text-black" : "bg-black/60 text-white"
            }`}
            >
            {o}
            </button>
        ))}
        </div>
    );
}

export default function PreviewFalling() {
    const [type, setType] = useState<FallingType>("petals");
    const [speed, setSpeed] = useState<FallingSpeed>("normal");
    const [amount, setAmount] = useState<FallingAmount>("normal");

    const [isOpen, setIsOpen] = useState(false);

    return (
        <ShowcaseFrame>
            <DecorationBackground
                // color="#fdf2f4"
                // videoSrc="/templates/wedding-floral/bg-video.mp4"
                imageSrc="/templates/wedding-floral/cover-bg-02.webp"
            />

            <DecorationCover isOpen={isOpen} onOpen={() => setIsOpen(true)} />

            <div className="absolute inset-0" />
                <DecorationFalling
                    key={`${type}-${speed}-${amount}`}
                    type={type}
                    speed={speed}
                    amount={amount}
                />

                <div className="absolute bottom-4 left-0 right-0 z-50 flex flex-col gap-2 px-4">
                    <Row options={Object.keys(PRESETS) as FallingType[]} value={type} onChange={setType} />
                    <Row options={["slow", "normal", "fast"] as FallingSpeed[]} value={speed} onChange={setSpeed} />
                    <Row options={["min", "normal", "max"] as FallingAmount[]} value={amount} onChange={setAmount} />
                </div>
        </ShowcaseFrame>
    );
}