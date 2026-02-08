import React from "react"
import Marquee from 'react-fast-marquee';

import godrej from '../../assets/tycoons/goderj.png'
import lnt from '../../assets/tycoons/lnt.png'
import dlf from '../../assets/tycoons/dlf.png'
import max from '../../assets/tycoons/max.png'
import ace from '../../assets/tycoons/ace.png'
import ats from '../../assets/tycoons/ats.png'
import tata from '../../assets/tycoons/tata.png'
import sobha from '../../assets/tycoons/sobha.png'
import birla from '../../assets/tycoons/birla.png'
import heroHomes from '../../assets/tycoons/heroHomes.png'


export const Tycoons = () => {
    return (
        <div className="px-6 py-10 bg-gray-100">
            <h3 className="text-3xl font-bold font-sans text-gray-800 mb-8">
                Tycoons Of Town
            </h3>
            <div class="marquee-container py-5 px-20">
                <Marquee direction="left">
                    <div class="mx-7 sm:mx-5">
                        <img src={dlf} alt="DLF Logo" class="w-4/5 sm:max-w-xs" />
                    </div>
                    <div class="mx-7 sm:mx-5">
                        <img src={lnt} alt="L&T Logo" class="w-4/5 sm:max-w-xs" />
                    </div>
                    <div class="mx-7 sm:mx-5">
                        <img src={godrej} alt="Godrej Logo" class="w-4/5 sm:max-w-xs" />
                    </div>
                    <div class="mx-7 sm:mx-5">
                        <img src={max} alt="Max Logo" class="w-4/5 sm:max-w-xs" />
                    </div>
                    <div class="mx-7 sm:mx-5">
                        <img src={ace} alt="ace Logo" class="w-4/5 sm:max-w-xs" />
                    </div>
                    <div class="mx-7 sm:mx-5">
                        <img src={ats} alt="ats Logo" class="w-4/5 sm:max-w-xs" />
                    </div>
                    <div class="mx-7 sm:mx-5">
                        <img src={birla} alt="birla Logo" class="w-4/5 sm:max-w-xs" />
                    </div>
                    <div class="mx-7 sm:mx-5">
                        <img src={heroHomes} alt="heroHomes logo" class="w-4/5 sm:max-w-xs" />
                    </div>
                    <div class="mx-7 sm:mx-5">
                        <img src={sobha} alt="sobha logo" class="w-4/5 sm:max-w-xs" />
                    </div>
                    <div class="mx-7 sm:mx-5">
                        <img src={tata} alt="tata logo" class="w-4/5 sm:max-w-xs" />
                    </div>
                </Marquee>
            </div>
        </div>
    )
}