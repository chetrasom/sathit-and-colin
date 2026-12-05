interface ScheduleItem {
    time: string;
    title: string;
    side: "left" | "right";
}

const schedule: ScheduleItem[] = [
    { time: "៧:០០ ព្រឹក", title: "ជួបជុំភ្ញៀវកិត្តិយស បងប្អូន និងពិសារភោជនីអាហារពេលព្រឹក", side: "right" },
    { time: "៨:០០ ព្រឹក", title: "ចាប់ផ្តើមកិច្ចពិធី", side: "left" },
    { time: "១១:០០ ព្រឹក", title: "ពិសារភោជនីអាហារពេលថ្ងៃត្រង់", side: "right" },

    // {
    //     time: "៦:៣០ ព្រឹក",
    //     title: "ជួបជុំភ្ញៀវកិត្តិយសដើម្បីរៀបចំហែជំនួន",
    //     side: "right",
    // },

    // { time: "៧:០០ ព្រឹក", title: "ពិធីហែជំនួន (កំណត់)", side: "left" },
    // { time: "៨:០០ ព្រឹក", title: "ពិធីបំពាក់ចិញ្ចៀន", side: "right" },
    // {
    //     time: "៩:០០ ព្រឹក",
    //     title: "ពិធីសូត្រមន្តចម្រើនព្រះបរិត្ត",
    //     side: "left",
    // },
    // { time: "១០:០០ ព្រឹក", title: "ពិធីកាត់សក់បង្កក់សិរី", side: "right" },
    // { time: "១១:០០ ព្រឹក", title: "ពិធីជាវខាន់ស្លា", side: "left" },
    // {
    //     time: "១២:០០ ថ្ងៃត្រង់",
    //     title: "ពិធីបង្វិលពពិល សំពះផ្ទឹមសែនចងដៃ",
    //     side: "right",
    // },
    // {
    //     time: "៥:០០ ល្ងាច",
    //     title: "ទទួលភ្ញៀវកិត្តិយសពិសា ភោជនាហារ ពេលល្ងាច ដោយមេត្រីភាព។",
    //     side: "left",
    // },
];

// Fonts. Every variable has its own fallback, so the line never becomes invalid.
const FONT_MOUL =
    'var(--font-moul, "Moul"), var(--font-noto-khmer, "Noto Sans Khmer"), sans-serif';
const FONT_BODY =
    'var(--font-battambang, "Battambang"), var(--font-noto-khmer, "Noto Sans Khmer"), sans-serif';

// Colors for a light background. Change them here.
const COLOR = {
    line: "#a86f00", // timeline line and branches
    dot: "#d9a21b", // dots
    title: "#5a4a2e", // item titles
    date: "#7a5a22", // the date line
};

// One item's text. The time uses the gold gradient class from globals.css.
function Content({
    item,
    align,
}: {
    item: ScheduleItem;
    align: "text-left" | "text-right";
}) {
    return (
        <div className={align}>
            <p
                className="gradient-text-gold khmer-text text-[13px]"
                style={{ fontFamily: FONT_MOUL }}
            >
                វេលាម៉ោង <span className="whitespace-nowrap">{item.time}</span>
            </p>

            <p
                className="khmer-text mt-1 text-[14px]"
                style={{ color: COLOR.title, fontFamily: FONT_BODY }}
            >
                {item.title}
            </p>
        </div>
    );
}

// Winding path geometry (viewBox is 64 wide and 100 tall, one row)
const CENTER = 32; // middle of the column
const DOT_RIGHT = 54;
const DOT_LEFT = 10;

// Each row draws two halves: the end of the road coming from the previous dot,
// and the start of the road going to the next dot. Together the rows join
// into one continuous S-shaped road.
function buildPath(side: "left" | "right", hasPrev: boolean, hasNext: boolean) {
    const x = side === "right" ? DOT_RIGHT : DOT_LEFT;
    const cx = (x + CENTER) / 2; // control point, halfway between the dot and the center

    const top = hasPrev
        ? `M${CENTER} 0 C${cx} 12.5 ${x} 25 ${x} 50` // from the previous dot, arriving at this dot
        : `M${x} 50`; // first row: the road starts at the dot
    const bottom = hasNext
        ? ` C${x} 75 ${cx} 87.5 ${CENTER} 100` // from this dot, leaving for the next dot
        : ""; // last row: the road ends at the dot

    return top + bottom;
}

function Branch({
    side,
    hasPrev,
    hasNext,
}: {
    side: "left" | "right";
    hasPrev: boolean;
    hasNext: boolean;
}) {
    const x = side === "right" ? DOT_RIGHT : DOT_LEFT;

    return (
        <div className="relative">
            <svg
                viewBox="0 0 64 100"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full overflow-visible"
            >
                <path
                    d={buildPath(side, hasPrev, hasNext)}
                    stroke={COLOR.line}
                    strokeWidth={1.4}
                    strokeOpacity={0.9}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                />
            </svg>

            {/* The dot is a normal element, so it stays round on any row height */}
            <span
                aria-hidden="true"
                className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/80"
                style={{
                    left: x,
                    backgroundColor: COLOR.dot,
                    boxShadow: "0 0 6px rgba(217,162,27,0.5)",
                }}
            />
        </div>
    );
}

function ScheduleItemRow({
    item,
    hasPrev,
    hasNext,
}: {
    item: ScheduleItem;
    hasPrev: boolean;
    hasNext: boolean;
}) {
    const isRight = item.side === "right";

    return (
        <div className="grid min-h-28 grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)]">
            <div className="self-center py-3 pr-1">
                {!isRight && <Content item={item} align="text-right" />}
            </div>

            <Branch side={item.side} hasPrev={hasPrev} hasNext={hasNext} />

            <div className="self-center py-3 pl-1">
                {isRight && <Content item={item} align="text-left" />}
            </div>
        </div>
    );
}

export default function EventSchedule() {
    return (
        <section id="schedule" className="relative animate-fade-in-up py-10">
            <div className="relative z-10 px-6">
                <h2
                    className="gradient-text-gold khmer-text mb-4 text-center text-lg"
                    style={{ fontFamily: FONT_MOUL }}
                >
                    របៀបវារៈកម្មវិធី
                </h2>

                <div className="flex flex-col gap-8 px-2">
                    <div className="flex flex-col items-center gap-3">
                        <p
                            className="khmer-text text-center text-[15px]"
                            style={{ fontFamily: FONT_MOUL, color: COLOR.date }}
                        >
                            កម្មវិធី ថ្ងៃសុក្រ ទី១៨ ខែធ្នូ ឆ្នាំ២០២៦
                        </p>

                        <div className="flex items-center gap-2" aria-hidden="true">
                            <span
                                className="h-px w-16"
                                style={{
                                    background: `linear-gradient(to right, transparent, ${COLOR.line})`,
                                }}
                            />
                            <span
                                className="size-1.5 rotate-45"
                                style={{ background: COLOR.line }}
                            />
                            <span
                                className="h-px w-16"
                                style={{
                                    background: `linear-gradient(to left, transparent, ${COLOR.line})`,
                                }}
                            />
                        </div>
                    </div>

                    {/* The list. One straight line runs behind all the rows. */}
                    
                    <div className="relative w-full pt-2">
                        <div className="w-full pt-2">
                            {schedule.map((item, i) => (
                                <ScheduleItemRow
                                    key={item.time}
                                    item={item}
                                    hasPrev={i > 0}
                                    hasNext={i < schedule.length - 1}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}