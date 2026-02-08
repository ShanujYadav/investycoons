import React from "react"
import resale from '../../assets/resale.png'

export const Resale = () => {
    return (
        <div className="px-6 py-10">
            <h3 className="text-3xl font-bold font-sans text-gray-800 mb-14">
                Rigid To Resale
            </h3>
            <div class="w-full h-[400px] flex items-center justify-center">
                <img src={resale} alt="Image1" class="w-full h-full object-cover" />
            </div>
        </div>
    );
}