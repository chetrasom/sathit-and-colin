const FONTS = [
    { name: "Moul", v: "--font-moul" },
    { name: "Moulpali", v: "--font-moulpali" },
    { name: "Hanuman", v: "--font-hanuman" },
    { name: "Noto Serif Khmer", v: "--font-noto-serif-khmer" },
    { name: "Battambang", v: "--font-battambang" },
];

export default function PreviewFonts() {
    return (
        <main className="mx-auto max-w-md space-y-6 bg-[#fdf2f4] p-6 text-[#635c52]">
        {FONTS.map((f) => (
            <section key={f.name} style={{ fontFamily: `var(${f.v}), sans-serif` }}>
            <p className="font-sans text-xs opacity-60">{f.name}</p>
            <h1 className="text-2xl leading-[1.8]">សិរីមង្គលអាពាហ៍ពិពាហ៍</h1>
            <h2 className="text-lg leading-[1.8]">អ្នកស្រី សៅ ស្រីស្រស់ និងស្វាមី</h2>
            </section>
        ))}
        </main>
    );
}