import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import REVERINE from '../../assets/reverine/boximg.jpeg';
import PRESTIGE from '../../assets/prestige/boxImg.png';
import indore from '../../assets/godrejIndore/boxImg.jpg';
import lodha from '../../assets/lodhaGoa/boxImg.jpg';
import ska from '../../assets/ska/boxImg.jpg';
import noida from '../../assets/noidaAirportPlot/boxImg.jpg';
import sobhaReality from '../../assets/sobhaReality/boxImg.webp';
import atsPR from '../../assets/atsPR/boxImg.jpg';
import purvanchal from '../../assets/purvanchal/boxImg.jpg';
import CYBERTHUM from '../../assets/bhutanicyber/boxImg.jpg';
import atsPious from '../../assets/atsPious/boxImg.jpg'
import noidaExtension from '../../assets/noidaEXT/noidaExtBox.jpg'
import godrejSector12 from '../../assets/godrejSector12/boxImg.jpg'
import bhutaniFilmCity from '../../assets/bhutaniFilmCity/boxImg.jpg'


export const Hot = () => {
    const navigate = useNavigate();
    const [visibleCount, setVisibleCount] = useState(8);

    const highlights = [
        { id: 0, img: godrejSector12, name: "GODREJ sector-12", location: "Sector 12, Noida", type: "Apartments", price: "", route: "/godrej-sector-12" },
        { id: 1, img: PRESTIGE, name: "PRESTIGE CITY", location: "Siddharth Vihar, NH-24", type: "Apartments", price: "1.25 CR", route: "/prestige-city" },
        { id: 2, img: sobhaReality, name: "SOBHA REALTY", location: "ETA-2, Greater Noida", type: "Apartments", price: "1.25 CR", route: "/sobha-reality" },
        { id: 3, img: REVERINE, name: "GODREJ REVERINE", location: "Sector 44, Noida", type: "Apartments", price: "5.60 CR", route: "/godrej-reverine" },
        { id: 4, img: ska, name: "SKA - GREATER NOIDA", location: "ZETA-1, Greater Noida", type: "Apartments", price: "1.35 CR", route: "/ska-greater-noida" },
        { id: 5, img: purvanchal, name: "Purvanchal City", location: "Sector 22-D, Yamuna Expressway", type: "Apartments", price: "1.35 CR", route: "/purvanchal-city" },
        { id: 6, img: atsPious, name: "ATS PIOUS ORCHARDS", location: "Sector 150, Noida Expressway", type: "Apartments", price: "3.99 CR", route: "/ats-pious-orchards" },
        { id: 7, img: noidaExtension, name: "Bhutani (NOIDA EXT.)", location: "Noida Extension (Greater Noida West)", price: "1.2 cr", type: "Commercial", route: "noida-extension", },
        { id: 8, img: indore, name: "GODREJ - INDORE", location: "Ujjain Road, Indore", type: "Plots", price: "96 Lacs", route: "/godrej-indore" },
        { id: 9, img: lodha, name: "LODHA - GOA", location: "Bicholim Beach, Goa", type: "Plots", price: "89.99 Lacs", route: "/lodha-goa" },
        { id: 10, img: atsPR, name: "ATS Picturesque Reprieve", location: "Sector 152, Noida Expressway", type: "Apartments", price: "4.49 CR", route: "/ats-picturesque-reprieves" },
        { id: 11, img: CYBERTHUM, name: "BHUTANI CYBERTHUM", location: "Sector 140-A, Noida Expressway", type: "Commercial", price: "15 Lacs", route: "/bhutani-cyberthum" },
        { id: 12, img: noida, name: "RESIDENTIAL PLOTS", location: "Jewar/Solda, Yamuna Expressway", type: "Plots", price: "24.99 Lacs", route: "/noida-airport-plots" },
        { id: 13, img: bhutaniFilmCity, name: "Bhutani Film City", location: "Sector 21, Yamuna Expressway", type: "Apartments", price: "", route: "/" },
    ]


    const showMore = () => {
        setVisibleCount(highlights.length);
    }

    return (
        <div className="px-6 py-10 bg-gray-100">
            <h3 className="text-3xl font-bold text-gray-800 mb-14">Hot Highlight</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {highlights.slice(0, visibleCount).map((data, index) => (
                    <div
                        key={index}
                        className="relative flex flex-col overflow-hidden rounded-xl bg-white shadow-lg transition-transform duration-300 cursor-pointer hover:scale-105"
                        onClick={() =>
                            navigate(`${data.route}`)}
                    >
                        <img src={data.img} alt={data.name} className="w-full h-60 object-cover" />
                        <span className="absolute top-4 right-4 bg-gradient-to-r from-blue-500 to-green-500 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-md">
                            {data.type}
                        </span>

                        <div className="p-3">
                            <div className="flex items-center justify-between">
                                <p className="text-xl font-semibold text-gray-900 uppercase">{data.name}</p>
                            </div>
                            <p className="text-gray-600 text-sm mb-1">{data.location}</p>
                            <span className="bg-green-500 text-white px-2 text-xs py-1 rounded-full shadow-md">
                                {data.id == 0 ? "Price Revealing Soon" : data.id == 13 ? "Price Revealing Soon" : `Starts from ₹ ${data.price}`}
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