import React from 'react'

export default function FallingAnimation() {
    return (
        <div
            className='absolute inset-0 overflow-hidden pointer-events-none'
            aria-hidden="true"
            style={{
                zIndex: 31,
                opacity: 1,
                transition: "opacity 2400ms ease-out",
            }}
        >
            <div
                style={{
                    position: "absolute",
                    top: "-60px",
                    pointerEvents: "none",
                    willChange: "transform, opacity",
                    opacity: 0,
                    width: "5.63886px",
                    height: "7.04857px",
                    left: "87.0602%",
                }}
            >
                <svg
                    viewBox="0 0 32 40"
                    style={{
                        width: "100%",
                        height: "100%",
                        overflow: "visible",
                        filter: "blur(1.6px)",
                    }}
                >
                    <defs>
                        <linearGradient
                            id="fp-grad-210"
                            x1="0.18"
                            y1="0.12"
                            x2="0.82"
                            y2="0.88"
                        >
                            <stop offset="0" stopColor="hsl(37.1, 17.3%, 45.5%)" />
                            <stop offset="1" stopColor="hsl(37.1, 4.3%, 12.0%)" />
                        </linearGradient>
                    </defs>

                    <path
                        d="M15.2 37.8C10.2 32 3.4 23.4 3 15.4C2.6 8.6 7.4 3.2 14.4 2.8C21.8 2.4 29.2 6.4 29.2 14.4C29.2 23 22 32 17 37.8C16.5 38.4 15.7 38.4 15.2 37.8Z"
                        fill="url(#fp-grad-210)"
                    />

                    <path
                        d="M14.4 2.8C21.8 2.4 29.2 6.4 29.2 14.4C29.2 23 22 32 17 37.8C16.7 38.1 16.4 38.2 16.1 38.2C18.6 26.4 18.4 13.6 14.4 2.8Z"
                        fill="hsl(37.1, 4.3%, 12.0%)"
                        fillOpacity="0.28"
                    />
                </svg>
            </div>

            {/* The rest... */}
        </div>
    )
}
