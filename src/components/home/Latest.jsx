import React from "react";
import { MdLocationOn } from "react-icons/md";
import { FaHouse } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

import bhutaniCityCenter from '../../assets/bhutani/bhutaniMain.webp'
import ats from '../../assets/atsHomekraft/atsCard.jpeg'
import aceAcre from '../../assets/AceAcreVille/boxImg.jpg';


const Latest = () => {
    const navigate = useNavigate();
    const latestData = [
        {
            id: 0,
            name: "ACE ACREVILLE",
            img: aceAcre,
            location: "Sector 22-A, Yamuna Expressway",
            type: "Apartments",
            area: "Luxury Apartments",
            price: "2.60 CR",
            route: "/ace-acre-ville"
        },
        {
            id: 1,
            name: "ATS HOMEKRAFT",
            img: ats,
            route: "ats-homekraft",
            type: "Plots",
            price: "1.80 CR",
            area: "Plotted Development",
            location: "Sector 22-D, Yamuna Expressway",
        },
        {
            id: 2,
            name: "BHUTANI CITY CENTER",
            img: bhutaniCityCenter,
            route: "/bhutani-city-center",
            type: "Commercial",
            price: "19.80 Lacs",
            area: "Studio/Retail/Food Court",
            location: "Sector 32, Noida",
        }
    ]


    return (<>
        <div className="py-16 px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-800">Projects Podcast</h2>
                <h3 className="text-xl font-semibold text-gray-600 mt-2">
                    Turning Real Estate Dreams into Reality
                </h3>
            </div>
            <div className="max-w-7xl mx-auto">
                <h3 className="text-3xl font-bold text-gray-800 mb-8">Latest Launches</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {latestData.map((pro, index) => (
                        <div
                            onClick={() => navigate(`${pro.route}`)}
                            key={pro.id}
                            className="relative flex flex-col text-gray-700 bg-white shadow-lg  hover:shadow-2xl cursor-pointer rounded-xl overflow-hidden transition-transform duration-300 transform hover:scale-105"
                        >
                            <div className="relative h-80">
                                <img
                                    src={pro.img}
                                    alt={pro.name}
                                    className="object-cover w-full h-full"
                                />
                                <span className="absolute top-4 right-4 bg-gradient-to-r from-blue-500 to-green-500 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-md">
                                    {pro.type}
                                </span>
                            </div>
                            <div className="p-6" >
                                <p className="text-xl font-semibold text-gray-900 mb-2">{pro.name}</p>
                                <p className="text-gray-600 text-sm flex items-center gap-1">
                                    <FaHouse className="text-blue-500" />
                                    {pro.area}
                                </p>
                                <div className="flex items-center justify-between mt-1">
                                    <p className="text-gray-600 text-sm flex items-center gap-1 w-1/2">
                                        <MdLocationOn className="text-blue-500" size={18} />
                                        {pro.location}
                                    </p>
                                    <p className="text-sm text-gray-900 flex items-center justify-end w-1/2">
                                        <span className="bg-green-500 text-white px-2 py-1 rounded-full shadow-md flex items-center gap-1">
                                            Starts from ₹ {pro.price}
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </>
    )
}
export default Latest