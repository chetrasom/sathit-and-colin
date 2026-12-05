/* eslint-disable @next/next/no-img-element */
import CoverCopyExit from "./CoverCopyExit"

export default function DecorationCover() {
    return (
        <div 
            aria-labelledby="cover-decoration"
            className="absolute inset-0"
            style={{
            "--cover-decoration-relief": "none",
            "--tpl-font-primary":
            '"Khmer Unicode F1", "Noto Sans Khmer", "Khmer Sans", sans-serif',
            "--tpl-font-secondary":
            '"KantumruyPro Medium", "Noto Sans Khmer", "Khmer Sans", sans-serif',
            "--tpl-font-accent":
            '"Khmer Unicode F1", "Noto Sans Khmer", "Khmer Sans", sans-serif',
            "--tpl-font-decorative":
            '"KantumruyPro Medium", "Noto Sans Khmer", "Khmer Sans", sans-serif',
            "--tpl-color-primary": "#635c52",
            "--tpl-color-secondary": "#635c52",
            "--tpl-color-accent": "#635c52",
            "--tpl-color-guestname": "#635c52",
            "--opening-pace": "1",
        } as React.CSSProperties}
        >
            {/* Cover-decoration-TOP */}
            <div 
                className="cover-decoration-slot absolute top-0 left-0 right-0"
                style={{ zIndex: 25 }}
            >
                <img
                    src="/cover-top.webp" 
                    alt="Top decoration"
                    className=" cover-decoration cover-decoration-top block h-auto w-full"
                    data-align="top"
                    loading="eager"
                    draggable={false}
                />
            </div>

            {/* Cover-decoration-Bottom */}
            <div
                className="cover-decoration-slot pointer-events-none absolute bottom-0 left-0right-0"
                style={{ zIndex: 25 }}
            >
                <img
                    src="/cover-bottom.webp"
                    alt="Bottom decoration"
                    aria-hidden="true"
                    className=" cover-decoration cover-decoration-bottom block h-auto w-full"
                    data-align="bottom"
                    loading="eager"
                    draggable={false}
                />
            </div>

            {/* Cover-copy-exit */}
            <CoverCopyExit />

        </div>
    )
}
