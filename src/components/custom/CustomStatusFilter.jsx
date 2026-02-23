import React, { memo, useState } from "react";
import { useSelector } from "react-redux";

const getIcon = (iconName) => {
    switch (iconName) {
        case "FiFilter":
            return (
                <svg
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    height="22"
                    width="22"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
                </svg>
            );
        case "FiChevronDown":
            return (
                <svg
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    height="22"
                    width="22"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
            );
        default:
            return null;
    }
};

const CustomStatusFilter = ({
    statusArray,
    selectedStatus,
    onStatusChange
}) => {
    const themeMode = useSelector((state) => state.Theme.themeMode);
    const darkMode = themeMode === 'dark' ? true : false;
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const handleStatusClick = (status) => {
        onStatusChange(status);
        setIsDropdownOpen(false);
    };

    return (
        <div className="relative">
            <button
                className={`rounded-full h-[42px] px-6 py-2 flex items-center justify-center gap-2
                    text-gray-500 border border-gray-200
                  ${darkMode ? 'bg-[#404040] text-white border-none' : 'bg-gray-50'}
                 shadow-sm hover:shadow-lg transition-all duration-200 ease-in-out
                 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 italic`}
                onClick={() => setIsDropdownOpen((prev) => !prev)}
            >
                {getIcon("FiFilter")}
                <span className="mt-0.5 font-medium">{selectedStatus}</span>
                <span className={`transform transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : 'rotate-0'}`}>
                    {getIcon("FiChevronDown")}
                </span>
            </button>

            {isDropdownOpen && (
                <div className="absolute top-full mt-2 w-48 rounded-md shadow-lg z-10 bg-white">
                    <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="status-menu">
                        {statusArray.map((status) => (
                            <button
                                key={status}
                                className={`block w-full text-left px-4 py-2 text-sm 
                                    hover:bg-gray-100 
                                    ${selectedStatus === status ? 'font-semibold' : ''}`}
                                role="menuitem"
                                onClick={() => handleStatusClick(status)}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default memo(CustomStatusFilter);