/* eslint-disable @next/next/no-img-element */
import WeddingFloralLogo from "./WeddingFloralLogo"

export default function CoverCopyExit() {
    return (
        <div 
            className="absolute inset-0 flex justify-center text-center cursor-pointer"
            style={{ zIndex: 30, touchAction: "none" }}
        >
            <div
                className="absolute flex flex-col w-full mx-auto inner-container-rows"
                // style={{ top: "23.5vh", height: "53vh" }}
                style={{ top: "12.5vh", height: "53vh" }}
            >
                
                {/* Header*/}
                <div 
                    className="content-row-header flex items-center justify-center animate-fadeIn"
                    style={{
                        height: "18.75%",
                        "--cover-font-scale": "1",
                    } as React.CSSProperties}
                >
                    <div className="w-full flex items-center justify-center header-content-container">
                        <h1
                            className="scaled-header font-regular khmer-text-fix capitalize text-center"
                            style={{
                                fontFamily:
                                    'var(--cover-block-font, "Khmer Unicode F1", "Noto Sans Khmer", "Khmer Sans", sans-serif)',
                                color: "var(--cover-block-color, #635c52)",
                                whiteSpace: "pre-line",
                            }}
                        >
                            <span>
                                សិរីមង្គលអាពាហ៍ពិពាហ៍
                            </span>
                        </h1>
                    </div>
                </div>

                {/* Logo */}
                <div
                    className="content-row-logo flex items-center justify-center animate-fadeIn animation-delay-200"
                    style={{ height: "48%" }}
                >
                    <div 
                        className="cover-logo-wrapper flex items-center justify-center h-full w-full"
                        style={{
                            "--cover-logo-scale": "1",
                        } as React.CSSProperties}
                    >
                        <div 
                            className="fallback-logo-container cover-logo-scaled"
                            style={{
                                color: "rgb(59, 130, 246)",
                                filter: "drop-shadow(rgba(99, 92, 82, 0.25) 0px 4px 20px)",
                            }}
                        >
                            <div className="fallback-logo">
                                {/* <WeddingFloralLogo /> */}
                                <img src="/title-engagement.png" alt="" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Invite */}
                <div 
                    className="content-row-invite flex items-center justify-center animate-fadeIn animation-delay-400"
                    style={{
                        height: "8.75%",
                        "--cover-font-scale": "1",
                        overflow: "visible",
                    } as React.CSSProperties}
                >
                    <div
                        className="invite-content-container flex items-center justify-center w-full"
                        style={{ height: "60%" }}
                    >
                        <p
                            className="scaled-invite-text khmer-text-fix text-center"
                            style={{
                                color: "var(--cover-block-color, #635c52)",
                                fontFamily:
                                    'var(--cover-block-font, "KantumruyPro Medium", "Noto Sans Khmer", "Khmer Sans", sans-serif)',
                                textShadow: "none",
                            }}
                        >
                            <span>សូមគោរពអញ្ជើញ</span>
                        </p>
                    </div>
                </div>

                {/* Guest frame */}
                <div
                    className="content-row-guest flex items-center justify-center"
                    style={{
                        height: "16%",
                        "--cover-font-scale": "1",
                        overflow: "visible",
                        zIndex: 100,
                    } as React.CSSProperties}
                >
                    <div className="guest-content-container flex w-full items-center justify-center">
                        <div className="guest-name-container">
                            <div
                                className="premium-name-frame"
                                style={{
                                    "--primary-color": "#635c52",
                                    "--accent-glow": "#635c52",
                                    maxWidth: "min(100%, 300.691px)",
                                } as React.CSSProperties}
                            >
                                <div
                                    className="split-frame-container is-fitted"
                                    aria-hidden="true"
                                    style={{
                                        width: "350.64px",
                                        height: "74.92px",
                                        marginLeft: "-0.39px",
                                        marginTop: "0.91px",
                                    }}
                                >
                                    <img
                                        src="/left-frame-tran.png"
                                        alt=""
                                        className="frame-left"
                                        draggable={false}
                                    />

                                    <div className="frame-middle-wrapper">
                                        <div
                                        className="frame-middle"
                                        draggable={false}
                                        style={{
                                            backgroundImage:
                                            'url("/middle-frame-tran.png")',
                                        }}
                                        />
                                    </div>

                                    <img
                                        src="/right-frame-tran.png"
                                        alt=""
                                        className="frame-right"
                                        draggable={false}
                                    />
                                </div>

                                <h2
                                    className="scaled-guest-name font-regular khmer-text-fix text-center guest-name-single-line"
                                    style={{
                                        fontFamily:
                                            'var(--cover-block-font, "Khmer Unicode F1", "Noto Sans Khmer", "Khmer Sans", sans-serif)',
                                        color: "var(--cover-block-color, #635c52)",
                                        fontWeight: "normal",
                                        background: "none transparent",
                                        transform: "scale(1)",
                                        transformOrigin: "center center",
                                        maxWidth: "276.93px",
                                    }}
                                >
                                    <span className="guest-name-measure-probe" aria-hidden="true">
                                        ភ្ញៀវកិត្តិយស
                                    </span>

                                    <span className="bounce-word" style={{ animationDelay: "1s" }}>
                                        <span>ភ្ញៀវកិត្តិយស</span>
                                    </span>
                                </h2>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}
