// Fonts. Every variable has its own fallback, so the line never becomes invalid.
const FONT_MOUL =
  'var(--font-moul, "Moul"), var(--font-noto-khmer, "Noto Sans Khmer"), sans-serif';
const FONT_BODY =
  'var(--font-kantumruy-pro, "Noto Sans Khmer"), sans-serif';
const FONT_SCRIPT = 'var(--font-great-vibes, "Great Vibes"), cursive';

// Texts. They move into the messages files when we do Khmer + EN.
const COPY = {
    heading: "យើងខ្ញុំមានកិត្តិយសសូមគោរពអញ្ជើញ",
    message:
        "សម្តេច ទ្រង់ ឯកឧត្តម លោកជំទាវ លោកអ្នកឧកញ៉ា អ្នកឧកញ៉ា ឧកញ៉ា លោក លោកស្រី អ្នកនាង កញ្ញា ព្រមទាំងប្រិយមិត្តអញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយស ដើម្បីប្រសិទ្ធិពរជ័យសិរីសួស្តី ជ័យមង្គល ក្នុងពិធីភ្ជាប់ពាក្យ កូនប្រុសស្រី របស់យើងខ្ញុំទាំងពីរ។",
    groomLabel: "កូនប្រុសនាម",
    brideLabel: "កូនស្រីនាម",
    groom: "ខេង សាធីត",
    bride: "សម កូលីន",
    month: "ខែធ្នូ",
    weekday: "ថ្ងៃសុក្រ",
    day: "១៨",
    time: "ម៉ោង ៧ ព្រឹក",
    year: "២០២៦",
};

export default function EventInfo() {
    return (
        <section className="my-10 flex flex-col items-center gap-7 py-10 text-center [--gold-line:rgba(150,96,26,0.75)]">
        {/* Heading, divider and message */}
        <div className="flex flex-col items-center gap-3">
            <h2
            className="gradient-text-gold khmer-text text-base sm:text-lg"
            style={{ fontFamily: FONT_MOUL }}
            >
            {COPY.heading}
            </h2>

            <div className="flex items-center gap-2" aria-hidden="true">
            <span
                className="h-px w-16"
                style={{ background: "linear-gradient(to right, transparent, var(--gold-line))" }}
            />
            <span className="size-1.5 rotate-45 bg-(--gold-line)" />
            <span
                className="h-px w-16"
                style={{ background: "linear-gradient(to left, transparent, var(--gold-line))" }}
            />
            </div>

            <p
            className="text-center text-[15px] leading-loose text-[#7a5a22]"
            style={{ fontFamily: FONT_BODY }}
            >
            {COPY.message}
            </p>
        </div>

        {/* Names */}
        <div className="flex w-full items-center justify-center">
            <div className="flex flex-1 flex-col items-center justify-center space-y-1.5">
            <p className="text-sm text-[#8a6a35] italic" style={{ fontFamily: FONT_BODY }}>
                {COPY.groomLabel}
            </p>
            <h3
                className="gradient-text-gold khmer-text text-base"
                style={{ fontFamily: FONT_MOUL }}
            >
                {COPY.groom}
            </h3>
            </div>

            <span
            className="gradient-text-gold -mx-3 -my-2 px-3 py-2 text-5xl leading-none"
            style={{ fontFamily: FONT_SCRIPT }}
            >
            &
            </span>

            <div className="flex flex-1 flex-col items-center justify-center space-y-1.5">
            <p className="text-sm text-[#8a6a35] italic" style={{ fontFamily: FONT_BODY }}>
                {COPY.brideLabel}
            </p>
            <h3
                className="gradient-text-gold khmer-text text-base"
                style={{ fontFamily: FONT_MOUL }}
            >
                {COPY.bride}
            </h3>
            </div>
        </div>

        {/* Date card */}
        <div id="date-card">
            <div className="flex flex-col items-center gap-0.5">
            <p
                className="gradient-text-gold khmer-text text-base pb-1"
                style={{ fontFamily: FONT_MOUL }}
            >
                {COPY.month}
            </p>

            <div className="flex w-full items-center justify-center gap-2">
                <span
                className="gradient-text-gold khmer-text w-28 border-y border-(--gold-line) py-1 text-center text-sm font-semibold"
                style={{ fontFamily: FONT_BODY }}
                >
                {COPY.weekday}
                </span>

                <span
                className="gradient-text-gold khmer-text text-5xl leading-tight"
                style={{ fontFamily: FONT_MOUL }}
                >
                {COPY.day}
                </span>

                <span
                className="gradient-text-gold khmer-text w-28 border-y border-(--gold-line) py-1 text-center text-sm font-semibold"
                style={{ fontFamily: FONT_BODY }}
                >
                {COPY.time}
                </span>
            </div>

            <p
                className="gradient-text-gold khmer-text text-base"
                style={{ fontFamily: FONT_MOUL }}
            >
                {COPY.year}
            </p>
            </div>
        </div>
        </section>
    );
}