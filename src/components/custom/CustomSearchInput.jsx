import React from 'react'
import { BiSearchAlt } from 'react-icons/bi';
import { useSelector } from 'react-redux';

const CustomSearchInput = ({
    type = "text",
    value,
    handleChange
}) => {
    const themeMode = useSelector((state) => state.Theme.themeMode);
    const lightMode = themeMode === 'light' ? true : false
    return (
        <div className="relative xl:w-1/3 lg:w-1/2 w-full ">
            <input
                class={`rounded-full h-[42px] pl-12 pr-4 py-2 text-gray-800 
                ${lightMode ? 'bg-gray-50 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-blue-100 focus:outline-none' : 'bg-[#404040] text-white placeholder:text-gray-100 outline-none'}
               shadow-sm hover:shadow-md transition-all duration-200 ease-in-out
               w-full placeholder:text-gray-400 placeholder:italic`}
                type={type}
                value={value}
                onChange={handleChange}
                placeholder="Search anything..."
            />
            <button class="absolute top-1/2 -translate-y-1/2 left-4 pr-2">
                <BiSearchAlt size={21} className={`text-gray-400 hover:text-primary ${lightMode ? '' : 'text-gray-100 '}`} />
            </button>
        </div>
    )
}

export default CustomSearchInput