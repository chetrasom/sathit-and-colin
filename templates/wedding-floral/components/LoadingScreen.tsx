import { Loader2 } from "lucide-react";
import ShowcaseFrame from "./ShowcaseFrame";

// Same pink and brown as the Cover, so the handoff to the Cover is seamless
export default function LoadingScreen() {
    return (
        <ShowcaseFrame>
            <div
                className="absolute inset-0 flex items-center justify-center bg-[#fdf2f4]"
                role="status"
                aria-label="Loading invitation"
            >
                <Loader2 className="size-9 animate-spin text-[#635c52]/70 motion-reduce:animate-none" />
            </div>
        </ShowcaseFrame>
    );
}