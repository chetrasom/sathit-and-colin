import { Heart } from "lucide-react";
import type { InvitationData } from "../../types";

export default function Hero({ data }: { data: InvitationData }) {
    const formattedDate = new Date(data.date).toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
    });

    return (
        <section className="flex min-h-screen flex-col items-center justify-center bg-rose-50 px-6 text-center">
            <p className="mb-6 text-sm uppercase tracking-[0.3em] text-rose-400">
                We are getting married
            </p>

            <h1 className="font-serif text-6xl text-rose-900 md:text-8xl">
                {data.groomName}
            </h1>

            <Heart className="my-4 size-8! fill-rose-300 text-rose-300" />

            <h1 className="font-serif text-6xl text-rose-900 md:text-8xl">
                {data.brideName}
            </h1>

            <div className="my-10 h-px w-24 bg-rose-300" />

            <p className="max-w-md text-lg leading-relaxed text-rose-800">
                {data.message}
            </p>

            <p className="mt-8 font-serif text-2xl text-rose-900">{formattedDate}</p>
        </section>
    );
}
