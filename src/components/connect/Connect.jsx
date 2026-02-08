import React, { useState } from 'react';
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ts, validatePhoneNumber } from '../utils/metaData';

const Connect = () => {
    const [data, setData] = useState({
        name: '',
        phone: '',
        email: '',
        message: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setData({
            ...data,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!data.name || !data.phone || !data.email || !data.message) {
            toast.error("All fields are required.");
            return;
        }

        if (!validatePhoneNumber(data.phone)) {
            toast.error("Invalid Phone Number");
            return;
        }

        try {
            const headers = {
                "Content-Type": "application/json",
                "pid": "INVST"
            }
            const body = JSON.stringify({
                meta: {
                    pid: "INVST",
                    appName: "investycoons",
                    ts: ts(),
                    reqAction: "connect",
                    location: "N/A",
                },
                pay: {
                    phone: data.phone,
                    name: data.name,
                    email: data.email,
                    message: data.message
                }
            })
            const response = await fetch(`${process.env.REACT_APP_BASEURL}/user/connect`, {
                method: "POST",
                body: body,
                headers: headers,
            })
            const res = await response.json()
            if (res.statusCode == '000') {
                toast.success(res.message)
            }
            else {
                toast.error(res.message)
            }
            setData({
                name: "",
                phone: "",
                email: "",
                message: ""
            })
        } catch (error) {
            toast.error("Something Went Wrong !");
        }
    }


    return (
        <div className='bg-slate-200'>
            <ToastContainer />
            <div className="text-center py-12">
                <h2 className="text-black font-bold text-3xl mb-6">Connect</h2>

                <div className="grid md:grid-cols-3 gap-6 text-center">
                    <div className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-lg transition">
                        <div className="bg-green-600 p-3 rounded-full inline-block">
                            <FaLocationDot color="white" size={25} />
                        </div>
                        <p className="mt-4 text-black">C-55, Sector - 2, Noida 201301</p>
                    </div>

                    <div className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-lg transition">
                        <div className="bg-green-600 p-3 rounded-full inline-block">
                            <FaPhoneAlt color="white" size={25} />
                        </div>
                        <p className="mt-4 text-black">+91 9311051597</p>
                    </div>

                    <div className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-lg transition">
                        <div className="bg-green-600 p-3 rounded-full inline-block">
                            <IoMdMail color="white" size={25} />
                        </div>
                        <p className="mt-4 text-black">connect@investycoons.com</p>
                    </div>
                </div>

                <div className="mt-12">
                    <h3 className="text-2xl font-semibold text-black mb-6">Send Us a Message</h3>
                    <form className="bg-white shadow-lg rounded-lg p-8 max-w-lg mx-auto" onSubmit={handleSubmit}>
                        <div className="mb-4 text-left">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                value={data.name}
                                onChange={handleChange}
                                className="w-full p-3 rounded-lg border border-gray-300"
                            />
                        </div>

                        <div className="mb-4 text-left">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Your Phone Number"
                                value={data.phone}
                                onChange={handleChange}
                                maxLength="10"
                                className="w-full p-3 rounded-lg border border-gray-300"
                            />
                        </div>

                        <div className="mb-4 text-left">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="Your Email"
                                value={data.email}
                                onChange={handleChange}
                                className="w-full p-3 rounded-lg border border-gray-300"
                            />
                        </div>

                        <div className="mb-4 text-left">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                            <textarea
                                name="message"
                                placeholder="Your Message"
                                value={data.message}
                                onChange={handleChange}
                                className="w-full p-3 rounded-lg border border-gray-300"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition">
                            Submit
                        </button>
                    </form>
                </div>
            </div>
        </div>

    );
};

export default Connect;
