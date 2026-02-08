import React from 'react'
import { FaUsers } from "react-icons/fa6";
import { GrProjects } from "react-icons/gr";
import { IoLocation } from "react-icons/io5";
import { FaHandshake, FaBuilding } from "react-icons/fa";


const Numbers = () => {
    const data = [
        {
            id: 0,
            icon: <IoLocation size={25} />,
            number: "20+",
            title: "Locations Offer"
        },
        {
            id: 1,
            icon: <FaUsers size={25} />,
            number: "25+",
            title: "Leading Developers"
        },
        {
            id: 2,
            icon: <FaBuilding size={22} />,
            number: "50+",
            title: "Best Projects"
        },
        {
            id: 3,
            icon: <GrProjects size={25} />,
            number: "70+",
            title: "Options Available"
        },
        {
            id: 4,
            icon: <FaHandshake size={23} />,
            number: "100+",
            title: "Hot Deal"
        }
    ]

    return (
        <section className="container px-6 py-4 mx-auto">
            <div className="grid grid-cols-1 gap-6 my-10 px-8 md:grid-cols-3 lg:grid-cols-5">
                {data.map((item, index) => (
                    <div
                        key={index}
                        className="flex items-center p-4 bg-white border-2 border-gray-200 rounded-lg shadow-sm"
                    >
                        <div className="p-3 mr-4 bg-green-500 text-white rounded-full">
                            {item.icon}
                        </div>
                        <div className="px-6">
                            <p className="mb-2 text-3xl font-bold text-gray-900">
                                {item.number}
                            </p>
                            <p className="text-md font-normal text-gray-500">{item.title}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>

    )
}

export default Numbers