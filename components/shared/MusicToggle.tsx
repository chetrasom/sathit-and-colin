import Image from "next/image";

export default function MusicToggle({
    isPlaying,
    onToggle,
}: {
    isPlaying: boolean;
    onToggle: () => void;
}) {
    return (
        <button
            type="button"
            onClick={onToggle}
            aria-label={isPlaying ? "Pause music" : "Play music"}
            aria-pressed={isPlaying}
            className="absolute bottom-4 right-4 z-50 flex size-11 items-center justify-center rounded-full shadow-md transition active:scale-95"
        >
            <Image
                src="/couple/musicToggle.webp" // ← your image
                alt=""
                aria-hidden="true"
                width={88}
                height={88}
                sizes="44px"
                draggable={false}
                className={`size-full rounded-full object-cover animate-spin motion-reduce:animate-none ${
                    isPlaying ? "" : "opacity-60"
                }`}
                style={{
                    animationDuration: "3s", // spin speed: bigger = slower
                    animationPlayState: isPlaying ? "running" : "paused",
                }}
            />
        </button>
    );
}