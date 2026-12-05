/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import type { CSSProperties } from "react";
import "../styles/text-effect.css";
import "../styles/host-info.css";

const GOLD = "#c2965b";
const FONT_MOUL = "var(--font-moul, var(--font-noto-khmer)), sans-serif";

export default function HostInfo() {
    return (
        <div id="host-info">
            <div className="host-duet khmer-text">
                {/* Welcome row */}
                <div className="welcome-row">
                    <div className="welcome-content mt-2">
                        <h3
                            className="duet-name khmer-text-fix tfx tfx--foil tfx--gold tfx--anim-shimmer text-2xl"
                            style={{
                                color: "rgb(194, 142, 34)",
                                fontFamily:
                                    'Moul, "Noto Sans Khmer", "Khmer Sans", sans-serif',
                            }}
                            data-tfx-lit="shimmer"
                        >
                            <span className="host-fs-name">
                                <span
                                    className="bounce-word"
                                    style={{ animationDelay: "0.1s" }}
                                >
                                    <span
                                        className="tfx-ink"
                                        style={
                                            {
                                                "--tfx-sheen-delay": "750ms",
                                                "--tfx-shimmer-delay": "6291ms",
                                            } as React.CSSProperties
                                        }
                                    >
                                        សេរីមង្គលភ្ជាប់ពាក្យ
                                    </span>
                                </span>
                            </span>
                        </h3>
                        {/* <h2
                            className="tfx tfx--foil tfx--gold khmer-text text-xl font-normal whitespace-pre-line"
                            style={{ fontFamily: FONT_MOUL, color: GOLD }}
                            data-tfx-lit="shimmer"
                        >
                            <span className="welcome-type">
                                <span className="reveal-word" style={{ animationDelay: "0.1s" }}>
                                    <span
                                        className="tfx-ink"
                                        style={
                                            {
                                                "--tfx-sheen-delay": "750ms",
                                                "--tfx-shimmer-delay": "7950ms",
                                            } as CSSProperties
                                        }
                                    >
                                        សិរីមង្គលភ្ជាប់ពាក្យ
                                    </span>
                                </span>
                            </span>
                        </h2> */}
                    </div>
                </div>

                {/* Break line */}
                <div
                    className="host-breakline is-animated"
                    aria-hidden="true"
                    style={{ color: GOLD, animationDelay: "0.21s" }}
                >
                    <span className="host-breakline__rule host-breakline__rule--left" />
                    <img className="host-breakline__motif" src="/temp-image/ring.webp" alt="" />
                    <span className="host-breakline__rule host-breakline__rule--right" />
                </div>

                {/* Duet couple */}
                <div className="grid w-full grid-cols-[minmax(0,1fr)_var(--duet-join)_minmax(0,1fr)] px-0.5 mt-4 gap-y-[calc(var(--duet-drop)+0.7rem)]">
                    {/* Groom */}
                    <div 
                        className="relative self-start min-w-0 row-start-1 col-start-1"
                        style={{
                            "--duet-photo-at": "0.8500000000000001s",
                        } as React.CSSProperties}
                    >
                        <div
                            className="host-framed-photo host-framed-photo--window bounce-in-element"
                            style={{
                                animationDelay: "0.85s",
                                "--hfp-aspect": "0.7327044025157232",
                            } as React.CSSProperties}
                        >
                            <div
                                className="hfp-photo"
                                style={{
                                    background: "rgb(194, 142, 34)",
                                    left: "3.86266%",
                                    top: "6.28931%",
                                    width: "91.4163%",
                                    height: "89.6226%",
                                    maskImage: "url(/temp-image/mask.png)",
                                }}
                            >
                                <img
                                    src="/couple/c1.jpg"
                                    alt="sathit profile"
                                    className="hfp-photo__img"
                                />
                            </div>

                            {/* Frame */}
                            <img
                                src="/temp-image/frame.webp"
                                alt=""
                                className="hfp-art hfp-art--placed"
                                draggable={false}
                                style={{
                                    left: "-1.28755%",
                                    top: "-0.314465%",
                                    width: "103.004%",
                                    height: "100.629%",
                                }}
                            />
                        </div>
                    </div>

                    {/* Bride */}
                    <div 
                        className="relative self-start min-w-0 row-start-1 col-start-3 mt-(--duet-stagger)"
                        style={{
                            "--duet-photo-at": "1s",
                        } as React.CSSProperties}
                    >
                        <div
                            className="host-framed-photo host-framed-photo--window bounce-in-element"
                            style={{
                                animationDelay: "1s",
                                "--hfp-aspect": "0.7327044025157232",
                            } as React.CSSProperties}
                        >
                            <div
                                className="hfp-photo"
                                style={{
                                    background: "rgb(194, 142, 34)",
                                    left: "3.86266%",
                                    top: "6.28931%",
                                    width: "91.4163%",
                                    height: "89.6226%",
                                    maskImage: "url(/temp-image/mask.png)",
                                }}
                            >
                                <img
                                    src="/couple/c1.jpg"
                                    alt="colin profile"
                                    className="hfp-photo__img"
                                />
                            </div>

                            {/* Frame */}
                            <img
                                src="/temp-image/frame.webp"
                                alt=""
                                className="hfp-art hfp-art--placed"
                                draggable={false}
                                style={{
                                    left: "-1.28755%",
                                    top: "-0.314465%",
                                    width: "103.004%",
                                    height: "100.629%",
                                }}
                            />
                        </div>
                    </div>

                    {/* Duet-mark */}
                    <div className="duet-mark relative z-10 col-start-2 row-start-1 flex min-w-0 items-center justify-center self-center">
                        <Image
                            src="/temp-image/ring.webp"
                            alt=""
                            aria-hidden="true"
                            width={1000}
                            height={1000}
                            draggable={false}
                            className="bounce-in-element h-auto w-[clamp(80px,18vw,180px)] max-w-none object-contain"
                            style={{ 
                                animationDelay: "1.15s",
                                maxWidth: "100%",
                                height: "auto"
                            }}
                        />
                    </div>      

                    <div className="duet-caption duet-caption--first">
                        <p
                            className="duet-title khmer-text-fix tfx tfx--foil tfx--gold tfx--anim-sheen"
                            style={{
                                color: "rgb(194, 142, 34)",
                                fontFamily:
                                    'KantumruyPro-SemiBold, "Noto Sans Khmer", "Khmer Sans", sans-serif',
                            }}
                            data-tfx-lit="sheen"
                        >
                            <span className="host-fs-title">
                                <span
                                    className="bounce-word"
                                    style={{ animationDelay: "1.3s" }}
                                >
                                    <span
                                        // className="tfx-ink"
                                        style={{ "--tfx-sheen-delay": "1950ms" } as React.CSSProperties}
                                    >
                                        កូនប្រុសនាម
                                    </span>
                                </span>
                            </span>
                        </p>

                        <h3
                            className="duet-name khmer-text-fix tfx tfx--foil tfx--gold tfx--anim-shimmer"
                            style={{
                                color: "rgb(194, 142, 34)",
                                fontFamily:
                                    'Moul, "Noto Sans Khmer", "Khmer Sans", sans-serif',
                            }}
                            data-tfx-lit="shimmer"
                        >
                            <span className="host-fs-name">
                                <span
                                    className="bounce-word"
                                    style={{ animationDelay: "1.41s" }}
                                >
                                    <span
                                        className="tfx-ink"
                                        style={
                                            {
                                                "--tfx-sheen-delay": "2060ms",
                                                "--tfx-shimmer-delay": "6261ms",
                                            } as React.CSSProperties
                                        }
                                    >
                                        ខេង
                                    </span>
                                </span>{" "}
                                <span
                                    className="bounce-word"
                                    style={{ animationDelay: "1.44s" }}
                                >
                                    <span
                                        className="tfx-ink"
                                        style={
                                            {
                                                "--tfx-sheen-delay": "2090ms",
                                                "--tfx-shimmer-delay": "6291ms",
                                            } as React.CSSProperties
                                        }
                                    >
                                        សាធីត
                                    </span>
                                </span>
                            </span>
                        </h3>
                    </div>

                    <div className="duet-caption duet-caption--second">
                        <p
                            className="duet-title khmer-text-fix tfx tfx--foil tfx--gold tfx--anim-sheen"
                            style={{
                                color: "rgb(194, 142, 34)",
                                fontFamily:
                                    'KantumruyPro-SemiBold, "Noto Sans Khmer", "Khmer Sans", sans-serif',
                            }}
                            data-tfx-lit="sheen"
                        >
                            <span className="host-fs-title">
                                <span
                                    className="bounce-word"
                                    style={{ animationDelay: "1.3s" }}
                                >
                                    <span
                                        // className="tfx-ink"
                                        style={{ "--tfx-sheen-delay": "1950ms" } as React.CSSProperties}
                                    >
                                        កូនស្រីនាម
                                    </span>
                                </span>
                            </span>
                        </p>

                        <h3
                            className="duet-name khmer-text-fix tfx tfx--foil tfx--gold tfx--anim-shimmer"
                            style={{
                                color: "rgb(194, 142, 34)",
                                fontFamily:
                                    'Moul, "Noto Sans Khmer", "Khmer Sans", sans-serif',
                            }}
                            data-tfx-lit="shimmer"
                        >
                            <span className="host-fs-name">
                                <span
                                    className="bounce-word"
                                    style={{ animationDelay: "1.41s" }}
                                >
                                    <span
                                        className="tfx-ink"
                                        style={
                                            {
                                                "--tfx-sheen-delay": "2060ms",
                                                "--tfx-shimmer-delay": "6261ms",
                                            } as React.CSSProperties
                                        }
                                    >
                                        សម
                                    </span>
                                </span>{" "}
                                <span
                                    className="bounce-word"
                                    style={{ animationDelay: "1.44s" }}
                                >
                                    <span
                                        className="tfx-ink"
                                        style={
                                            {
                                                "--tfx-sheen-delay": "2090ms",
                                                "--tfx-shimmer-delay": "6291ms",
                                            } as React.CSSProperties
                                        }
                                    >
                                        កូលីន
                                    </span>
                                </span>
                            </span>
                        </h3>
                    </div>

                </div>

            </div>
        </div>
    );
}