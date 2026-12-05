import type { CSSProperties } from "react";
import "../test/components/styles/text-effect.css";
import "../test/components/styles/host-info.css";

const GOLD = "#c2965b";
const FONT = 'var(--font-moul, "Moul"), var(--font-noto-khmer, "Noto Sans Khmer"), sans-serif';

const d = (v: Record<string, string>) => v as CSSProperties;

export default function PreviewText() {
    return (
        <main className="mx-auto max-w-md space-y-8 bg-[#f3effa] p-6 text-center">
        {/* 1. Big title: foil + shimmer (sweeps, then repeats every 6s) */}
        <div>
            <p className="mb-1 font-sans text-xs text-black/50">1. foil + shimmer, text-2xl</p>
            <h2
            className="tfx tfx--foil tfx--gold khmer-text text-2xl font-normal"
            style={{ fontFamily: FONT, color: GOLD }}
            data-tfx-lit="shimmer"
            >
            <span className="reveal-word" style={{ animationDelay: "0.1s" }}>
                <span
                className="tfx-ink"
                style={d({ "--tfx-sheen-delay": "750ms", "--tfx-shimmer-delay": "7950ms" })}
                >
                សិរីមង្គលអាពាហ៍ពិពាហ៍
                </span>
            </span>
            </h2>
        </div>

        {/* 2. Name: foil + sheen (one sweep, then still) */}
        <div>
            <p className="mb-1 font-sans text-xs text-black/50">2. foil + sheen, text-lg</p>
            <h3
            className="tfx tfx--foil tfx--gold khmer-text text-lg font-normal"
            style={{ fontFamily: FONT, color: GOLD }}
            data-tfx-lit="sheen"
            >
            <span className="reveal-word" style={{ animationDelay: "0.4s" }}>
                <span className="tfx-ink" style={d({ "--tfx-sheen-delay": "1000ms" })}>
                អ្នកស្រី សៅ ស្រីស្រស់
                </span>
            </span>
            </h3>
        </div>

        {/* 3. Small label: foil, no motion */}
        <div>
            <p className="mb-1 font-sans text-xs text-black/50">3. foil, no motion, text-sm</p>
            <p
            className="tfx tfx--foil tfx--gold khmer-text text-sm font-normal"
            style={{ fontFamily: FONT, color: GOLD }}
            >
            <span className="tfx-ink">កាលបរិច្ឆេទ</span>
            </p>
        </div>

        {/* 4. Plain gold: no effect (the lightest option) */}
        <div>
            <p className="mb-1 font-sans text-xs text-black/50">4. plain color, no effect</p>
            <p
            className="khmer-text text-lg font-normal"
            style={{ fontFamily: FONT, color: GOLD }}
            >
            កាលបរិច្ឆេទ
            </p>
        </div>

        {/* 5. Size that follows the screen */}
        <div>
            <p className="mb-1 font-sans text-xs text-black/50">5. size from the stage (6 units)</p>
            <h2
            className="tfx tfx--foil tfx--gold khmer-text font-normal"
            style={{ fontFamily: FONT, color: GOLD, fontSize: "calc(6 * 1cqw)" }}
            data-tfx-lit="sheen"
            >
            <span className="tfx-ink">សូមគោរពអញ្ជើញ</span>
            </h2>
        </div>

        {/* 6. Three texts with staggered shimmer, so they do not flash together */}
        <div>
            <p className="mb-1 font-sans text-xs text-black/50">6. staggered shimmer</p>
            {[7950, 8400, 8850].map((delay, i) => (
            <h3
                key={delay}
                className="tfx tfx--foil tfx--gold khmer-text text-lg font-normal"
                style={{ fontFamily: FONT, color: GOLD }}
                data-tfx-lit="shimmer"
            >
                <span className="tfx-ink" style={d({ "--tfx-shimmer-delay": `${delay}ms` })}>
                ឈ្មោះ {i + 1}
                </span>
            </h3>
            ))}
        </div>
        </main>
    );
}