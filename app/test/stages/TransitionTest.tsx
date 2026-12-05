import React from 'react'

export default function TransitionTest() {
    return (
        <div id='showcase-wrapper' className='font-kantumruy min-h-dvh w-full h-full flex justify-center items-center bg-neutral-600 overflow-hidden select-none'>
            <div
                id='showcase-container'
                className="bg-red-300 relative mx-auto select-none h-dvh w-full overflow-hidden [--sc-ease-out:cubic-bezier(0.23,1,0.32,1)] [@media(min-width:481px),(min-height:801px)]:w-[56.25dvh] [@media(min-width:481px),(min-height:801px)]:max-w-[56.25dvh]"
            >
                
                Transition Test
            
            </div>
        </div>
    )
}
