/* eslint-disable @next/next/no-img-element */
import MainSections from "./MainSections"

export default function MainContentTest() {
    return (
        <div id='showcase-wrapper' className='font-kantumruy min-h-dvh w-full h-full flex justify-center items-center bg-neutral-600 overflow-hidden select-none'>
            <div
                id='showcase-container'
                className="relative mx-auto select-none h-dvh w-full overflow-hidden [--sc-ease-out:cubic-bezier(0.23,1,0.32,1)] [@media(min-width:481px),(min-height:801px)]:w-[56.25dvh] [@media(min-width:481px),(min-height:801px)]:max-w-[56.25dvh]"
            >
               
                <div className="absolute inset-0 z-20">
                    <div 
                        className="main-stage absolute inset-0 z-10"

                        // sm not style
                        // style={{
                        //     right: "auto",
                        //     bottom: "auto",
                        //     width: "390px",
                        //     height: "693.511px",
                        //     transform: "scale(1.24872)",
                        //     transformOrigin: "0px 0px",
                        // }}
                    >
                        {/* Background-Color */}
                        <div className="absolute inset-0 w-full h-full object-cover bg-transparent"></div>

                        {/* Background-Image */}
                        <div
                            className="decoration-backdrop absolute inset-0 w-full h-full object-cover"
                            style={{
                                zIndex: 0,
                                opacity: 1,
                            }}
                        >
                            <img
                                // src="/public/temp-image/Dreamy Khmer Wedding Garden Frame.webp"
                                src="/temp-image/Dreamy Lavender Meadow Invitation Background.png"
                                alt="Wedding floral decoration"
                                className="h-full w-full object-cover"
                                loading="eager"
                                draggable={false}
                            />
                        </div>

                        {/* Top Decoration */}
                        {/* <img
                            // src="/cover-top.webp"
                            src="/temp-image/Orchid Gold Filigree Floral Border.png"
                            alt="Top decoration"
                            data-align="top"
                            className="deco-piece pointer-events-none absolute top-0 left-0 right-0 w-full h-auto"
                            loading="eager"
                            draggable={false}
                            style={{
                                animation:
                                    "deco-in-from-top 800ms var(--sc-ease-out, cubic-bezier(0.23, 1, 0.32, 1)) 300ms 1 normal backwards",
                                transformOrigin: "50% 0%",
                                zIndex: 25,
                            }}
                        /> */}

                        {/* Bottom Decoration */}
                        {/* <img
                            src="/cover-bottom.webp"
                            alt="Bottom decoration"
                            data-align="bottom"
                            className="deco-piece pointer-events-none absolute bottom-0 left-0 right-0 w-full h-auto"
                            loading="eager"
                            draggable={false}
                            style={{
                                animation:
                                    "deco-in-from-bottom 800ms var(--sc-ease-out, cubic-bezier(0.23, 1, 0.32, 1)) 400ms 1 normal backwards",
                                transformOrigin: "50% 100%",
                                zIndex: 25,
                            }}
                        /> */}

                        {/* Main Sections */}
                        <MainSections />

                    </div>
                </div>

            </div>
        </div>
    )
}
