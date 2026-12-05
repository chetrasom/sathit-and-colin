import Image from "next/image";
import type { InvitationData } from "../../types";

export default function Transition({ data }: { data: InvitationData }) {
    const formattedDate = new Date(data.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });

    return (
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
            {/* 1. Background photo */}
            <Image
                src={data.couplePhoto}
                alt={`${data.groomName} and ${data.brideName}`}
                fill
                priority
                className="object-cover"
            />

            {/* 2. Mask: dark rose gradient over the photo */}
            <div className="absolute inset-0 bg-linear-to-b from-rose-950/60 via-rose-900/40 to-rose-950/80" />

            {/* 3. Text on top */}
            <div className="relative z-10 px-6 text-center text-white">
                <p
                    className="animate-fade-in-up text-sm uppercase tracking-[0.4em] text-rose-100"
                    style={{ animationDelay: "0.3s" }}
                >
                    Save the Date
                </p>

                <h1
                    className="animate-fade-in-up mt-6 font-serif text-5xl md:text-7xl"
                    style={{ animationDelay: "0.9s" }}
                >
                    {data.groomName} & {data.brideName}
                </h1>

                <div
                    className="animate-fade-in-up mx-auto my-8 h-px w-24 bg-rose-200"
                    style={{ animationDelay: "1.5s" }}
                />

                <p
                    className="animate-fade-in-up font-serif text-2xl text-rose-50"
                    style={{ animationDelay: "1.5s" }}
                >
                    {formattedDate}
                </p>
            </div>
        </section>
    );
}