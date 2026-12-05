import { Calendar, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { InvitationData } from "../../types";

export default function Location({ data }: { data: InvitationData }) {
    const formattedDate = new Date(data.date).toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
    });
    
    return (
        <section className="bg-rose-50 text-center px-6 py-20">
            <h2 className="mb-10 font-serif text-3xl text-rose-900 md:text-4xl">
                Wedding Details
            </h2>

            <div className="mx-auto max-w-md space-y-6 text-rose-900">
                <div className="flex flex-col items-center gap-2">
                    <Calendar className="size-6 text-rose-400" />
                    <p className="text-lg">{formattedDate}</p>
                </div>

                <div className="flex flex-col items-center gap-2">
                    <Clock className="size-6 text-rose-400" />
                    <p className="text-lg">5:00 PM</p>
                </div>

                <div className="flex flex-col items-center gap-2">
                    <MapPin className="size-6 text-rose-400" />
                    <p className="text-lg">{data.venue}</p>
                </div>

                <Button size="lg" className="mt-4 bg-rose-700 hover:bg-rose-80">
                    <a 
                        href={data.mapUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                    >
                        <MapPin /> Open in Google Maps
                    </a>
                </Button>
            </div>
        </section>
    )
}
