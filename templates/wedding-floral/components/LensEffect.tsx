import type { CSSProperties } from "react";
import "../styles/lens.css";

// "#ffd68c" or "#fd8" becomes "255 214 140", which the CSS needs
function hexToRgb(hex: string) {
    let h = hex.replace("#", "");
    if (h.length === 3) h = [...h].map((c) => c + c).join("");
    const n = parseInt(h, 16);
    if (Number.isNaN(n) || h.length !== 6) return "255 214 140"; // fallback: warm gold
    return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

export default function LensEffect({
    isOpen = false,
    color = "#ffd68c", // glow color, any hex code
    fadeMs = 2000, // how long the burst takes to fade
}: {
    isOpen?: boolean; // true plays the burst
    color?: string;
    fadeMs?: number;
}) {
    const vars = {
        "--screen-pulse-fade-ms": `${fadeMs}ms`,
        "--screen-pulse-fade-ease": "cubic-bezier(0.55, 0.085, 0.68, 0.53)",
        "--lens-rgb": hexToRgb(color),
    } as CSSProperties;

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-32 overflow-hidden motion-reduce:hidden"
            style={vars}
        >
            {/* Idle glow: fades away when the burst starts, so there is no pop */}
            <div
                className={`absolute inset-0 transition-opacity duration-500 ${
                    isOpen ? "opacity-0" : "opacity-100"
                }`}
            >
                <div
                    className="lens-glow lens-idle"
                    style={{ "--x": "85%", "--y": "0%", "--size": "130%" } as CSSProperties}
                />
            </div>

            {/* Burst: mounts when the guest taps Open */}
            {isOpen && (
                <div
                    className="lens-glow lens-burst"
                    style={{ "--x": "50%", "--y": "45%", "--size": "110%" } as CSSProperties}
                />
            )}
        </div>
    );
}