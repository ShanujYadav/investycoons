import React, { useState } from "react";

import REVERINE from '../../assets/reverine/boxImg.webp';
import PRESTIGE from '../../assets/prestige/boxImg.png';
import indore from '../../assets/godrejIndore/boxImg.jpg';
import lodha from '../../assets/lodhaGoa/boxImg.jpg';
import ska from '../../assets/ska/boxImg.jpg';
import noida from '../../assets/hot/noida plot.jpg';
import sobhaReality from '../../assets/sobhaReality/boxImg.webp';
import atsPR from '../../assets/atsPR/boxImg.jpg';
import aceAcre from '../../assets/AceAcreVille/boxImg.jpg';
import purvanchal from '../../assets/purvanchal/boxImg.jpg';

import CYBERTHUM from '../../assets/bhutanicyber/Bhtani Cyberthum main feed (internal 1st page).jpg';
import atsPious from '../../assets/atsPious/mainFeed-1.jpg'

import { useNavigate } from "react-router-dom";

export const Hot = () => {
    const navigate = useNavigate();
    const [visibleCount, setVisibleCount] = useState(8);

    const highlights = [
        { img: REVERINE, name: "GODREJ REVERINE", location: "Sec-44, Noida", type: "Apartments", price: "5.60 cr", route: "/godrej-reverine" },
        { img: PRESTIGE, name: "PRESTIGE CITY", location: "Siddharth Vihar, NH-24", type: "Apartments", price: "1.25 cr", route: "/prestige-city" },
        { img: indore, name: "GODREJ - INDORE", location: "Ujjain Road, Indore", type: "Plots", price: "96 lacs", route: "/godrej-indore" },
        { img: lodha, name: "LODHA - GOA", location: " Bicholim Beach, Goa", type: "Plots", price: "89.99 lacs", route: "/lodha-goa" },
        { img: ska, name: "SKA - GREATER NOIDA", location: "Zeta-1, Gr. Noida", type: "Apartments", price: "1.35 cr", route: "/ska-greater-noida" },
        { img: noida, name: "RESIDENTIAL PLOTS", location: "Jewar/Solda, Yamuna Exp.", type: "Plots", price: "24.99 lacs", route: "/noida-airport-plots" },
        { img: CYBERTHUM, name: "BHUTANI CYBERTHUM", location: "Sec-140A, Noida Exp.", type: "Commercial", price: "15 lacs", route: "/bhutani-cyberthum" },
        { img: sobhaReality, name: "SOBHA REALITY", location: "Eta-2, Gr. Noida", type: "Apartments", price: "1.25 cr", route: "/sobha-reality" },
        { img: atsPious, name: "ATS PIOUS ORCHARDS", location: "Sec-150, Noida Exp.", type: "Apartments", price: "3.99 cr", route: "/ats-pious-orchards" },
        { img: atsPR, name: "ATS Picturesque Reprieves", location: "Sec-152, Noida Exp.", type: "Apartments", price: "4.49 cr", route: "/ats-picturesque-reprieves" },
        { img: aceAcre, name: "ACE Acer", location: "Sec-22A, Yamuna Exp.", type: "Apartments", price: "4.49 cr", route: "/ace-acer-ville" },
        { img: purvanchal, name: "Purvanchal", location: "Sec 22-D, Yamuna Exp.", type: "Apartments", price: "4.49 cr", route: "/purvanchal" }
    ];


    const showMore = () => {
        setVisibleCount(highlights.length);
    };
    return (
        <div className="px-6 py-10 bg-gray-100">
            <h3 className="text-3xl font-bold text-gray-800 mb-14">Hot Highlight</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {highlights.slice(0, visibleCount).map((highlight, index) => (
                    <div
                        key={index}
                        className="relative flex flex-col overflow-hidden rounded-xl bg-white shadow-lg transition-transform duration-300 cursor-pointer hover:scale-105"
                        onClick={() =>
                            navigate(`${highlight.route}`)}
                    >
                        <img src={highlight.img} alt={highlight.name} className="w-full h-60 object-cover" />
                        <span className="absolute top-4 right-4 bg-gradient-to-r from-blue-500 to-green-500 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-md">
                            {highlight.type}
                        </span>

                        <div className="p-3">
                            <div className="flex items-center justify-between">
                                <p className="text-xl font-semibold text-gray-900 uppercase">{highlight.name}</p>
                            </div>
                            <p className="text-gray-600 text-sm mb-1">{highlight.location}</p>
                            <span className="bg-green-500 text-white px-2 text-xs py-1 rounded-full shadow-md">
                                Starts from ₹ {highlight.price}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {visibleCount < highlights.length && (
                <div className="flex justify-center mt-6">
                    <button
                        onClick={showMore}
                        className="px-6 py-2 text-white bg-green-500 rounded-lg shadow-md hover:bg-green-700 transition duration-300"
                    >
                        See More
                    </button>
                </div>
            )}
        </div>
    );
};