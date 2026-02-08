import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaBars, FaTimes, FaSignOutAlt } from "react-icons/fa";
import logo from "../../../assets/INVESTYCOONS LOGO.png";

const Sidebar = () => {
    const navigate = useNavigate()
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleLogout = () => {
        navigate('/')
        setIsModalOpen(false);
    }

    return (
        <>
            {/* Mobile Sidebar Toggle Button */}
            <div className="lg:hidden fixed top-4 left-4 z-50">
                <button
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    className="text-gray-800 text-3xl focus:outline-none focus:ring-2 focus:ring-gray-400 p-2 rounded-md"
                    aria-label="Toggle Sidebar"
                >
                    {isSidebarOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>

            {/* Sidebar */}
            <div
                className={`fixed inset-y-0 left-0 bg-gradient-to-b from-gray-800 to-gray-900 text-white w-64 p-6 shadow-lg transform transition-transform ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"
                    } lg:translate-x-0 lg:block`}
            >
                {/* Logo */}
                <div className="flex justify-center mb-8">
                    <img className="w-40" src={logo} alt="Company Logo" />
                </div>

                {/* Navigation Links */}
                <ul className="space-y-6">
                    <li>
                        <NavLink
                            to="/dashboard"
                            className={({ isActive }) =>
                                `block text-lg font-medium px-4 py-2 rounded-md transition-colors ${isActive
                                    ? "bg-green-600 text-white"
                                    : "text-gray-300 hover:bg-green-700 hover:text-white"
                                }`
                            }
                            onClick={() => setIsSidebarOpen(false)}
                        >
                            Leads
                        </NavLink>
                    </li>

                    {/* Add More Links Here */}
                </ul>

                {/* Logout Button */}
                <div className="absolute bottom-6 left-6">
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-2 text-gray-300 hover:text-white transition"
                    >
                        <FaSignOutAlt />
                        Logout
                    </button>
                </div>
            </div>

            {/* Sidebar Overlay (for mobile) */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                ></div>
            )}

            {/* Logout Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white p-6 rounded-lg shadow-lg">
                        <p className="text-lg font-semibold">Are you sure you want to logout?</p>
                        <div className="flex justify-end gap-4 mt-4">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400 transition"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleLogout}
                                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
                            > Logout
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Sidebar;



// import React, { useState } from 'react';
// import { NavLink } from 'react-router-dom';
// import { FaBars, FaTimes } from 'react-icons/fa';
// import logo from "../../../assets/INVESTYCOONS LOGO.png"


// const Sidebar = () => {
//     const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//     const [isModalOpen, setIsModalOpen] = useState(false);

//     const handleLogout = () => {
//         console.log('User logged out.');
//         setIsModalOpen(false);
//     }

//     return (
//         <>
//             <div className="lg:hidden fixed top-4 left-4 z-50">
//                 <button
//                     onClick={() => setIsSidebarOpen(!isSidebarOpen)}
//                     className="text-gray-800 text-3xl focus:outline-none"
//                 >
//                     {isSidebarOpen ? <FaTimes /> : <FaBars />}
//                 </button>
//             </div>

//             <div
//                 className={`fixed inset-y-0 left-0 bg-gradient-to-b from-gray-800 to-gray-900 text-white w-64 p-6 shadow-lg transform transition-transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
//                     } lg:translate-x-0 lg:block`}
//             >
//                 <div className="text-center mb-8">
//                     <img className="w-full items-center mb-6" src={logo} alt='companylogo' />
//                 </div>

//                 <ul className="space-y-6">
//                     <li>
//                         <NavLink
//                             to="/leads"
//                             className={({ isActive }) =>
//                                 `block text-lg font-medium px-4 py-2 rounded-md transition-colors ${isActive
//                                     ? 'bg-green-600 text-white'
//                                     : 'text-gray-300 hover:bg-green-700 hover:text-white'
//                                 }`
//                             }
//                         >
//                             Leads
//                         </NavLink>
//                     </li>
//                 </ul>
//             </div>


//             {isSidebarOpen && (
//                 <div
//                     className="fixed inset-0 bg-black bg-opacity-50 lg:hidden"
//                     onClick={() => setIsSidebarOpen(false)}
//                 ></div>
//             )}
//         </>
//     );
// };

// export default Sidebar;
