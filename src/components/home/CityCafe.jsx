import React from "react"

import noida from '../../assets/cityCafe/images (13).jpeg'
import gurgaon from '../../assets/cityCafe/images (14).jpeg'
import mumbai from '../../assets/cityCafe/mumbai.jpg'
import indore from '../../assets/cityCafe/5a.jpg'

export const CityCafe = () => {

    const highlights = [
        {
            img: noida,
            title: "NOIDA",
            subtitle: ""
        },
        {
            img: gurgaon,
            title: "GURUGRAM",
            subtitle: ""
        },
        {
            img: mumbai,
            title: "MUMBAI",
            subtitle: ""
        },
        {
            img: indore,
            title: "INDORE",
            subtitle: ""
        },
    ];

    return (
        <div className="px-6 py-10 ">
            <h3 className="text-3xl font-bold font-sans text-gray-800 mb-8">
                City Cafe
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {highlights.map((item, index) => (
                    <div key={index} className="flex flex-col items-center p-4">
                        <img
                            src={item.img}
                            alt={item.title}
                            className="w-40 h-40 rounded-full object-cover transition-transform duration-300 ease-in-out hover:scale-110 hover:shadow-lg"
                        />
                        <h4 className="mt-3 text-lg font-semibold text-gray-900">{item.title}</h4>
                        <p className="text-gray-600 text-sm">{item.subtitle}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}