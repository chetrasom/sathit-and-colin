/* eslint-disable @next/next/no-img-element */
export default function DecorationBackground() {
    return (
        <div className="absolute inset-0">
            {/* Background video */}
            {/* <video
                draggable={false}
                controlsList="nodownload noremoteplayback"
                disablePictureInPicture
                className="
                desktop-video-sizing
                pointer-events-none
                absolute inset-0
                h-full w-full
                object-cover
                opacity-0
                "
                data-video-type="sequential"
                playsInline
                preload="auto"
                style={{ zIndex: -10 }}
            /> */}

            {/* <video
                className="
                    absolute inset-0
                    h-full w-full
                    object-cover
                    pointer-events-none
                    desktop-video-sizing
                "
                src="https://videos.pexels.com/video-files/10720212/10720212-hd_2160_3840_30fps.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                draggable={false}
                controlsList="nodownload noremoteplayback"
                disablePictureInPicture
                aria-hidden="true"
            /> */}

            {/* Background color - disable index to see */}
            <div
                className="absolute inset-0 "
                style={{
                    backgroundColor: "rgb(255, 255, 255)",
                    // zIndex: -2,
                }}
            />

            {/* Decoration image */}
            <div
                className="decoration-backdrop absolute inset-0"
                style={{
                    zIndex: 0,
                    opacity: 1,
                }}
            >
                <img
                    src="/cover-engagement.png"
                    // src="/templates/wedding-floral/cover-bg-02.webp"
                    alt="Wedding floral decoration"
                    className="h-full w-full object-cover"
                    loading="eager"
                    draggable={false}
                />
            </div>
        </div>
    );
}