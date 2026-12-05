import DecorationBackground from "../components/DecorationBackground";
import DecorationCover from "../components/DecorationCover";
import FallingAnimation from "../components/FallingAnimation";
import LensEffect from "../components/LensEffect";

export default function CoverTest() {
    return (
        <div id='showcase-wrapper' className='font-kantumruy min-h-dvh w-full h-full flex justify-center items-center bg-neutral-600 overflow-hidden select-none'>
            <div
                id='showcase-container'
                className=" relative mx-auto select-none h-dvh w-full overflow-hidden [--sc-ease-out:cubic-bezier(0.23,1,0.32,1)] [@media(min-width:481px),(min-height:801px)]:w-[56.25dvh] [@media(min-width:481px),(min-height:801px)]:max-w-[56.25dvh]"
            >
                
                {/* Background or Video */}
                <DecorationBackground />
                
                {/* Cover decoration */}
                <DecorationCover />

                {/* ✍ TODO:: Falling Animation */}
                <FallingAnimation />

                {/* ✍ TODO:: Len Effect */}
                <LensEffect />
            
            </div>
        </div>
    )
}
