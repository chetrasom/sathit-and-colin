import type { ReactNode } from "react";

export default function ShowcaseFrame({ children }: { children: ReactNode }) {
    return (
        <div className="font-kantumruy flex min-h-dvh w-full select-none items-center justify-center overflow-hidden bg-neutral-600">
            {/* Phones (480px and under): full width. Bigger screens: a 9:16 column. */}
            <div className="@container relative mx-auto h-dvh w-full max-w-none overflow-hidden min-[481px]:max-w-[56.25dvh] [--sc-ease-out:cubic-bezier(0.23,1,0.32,1)]">
                {children}
            </div>
        </div>
    );
}
