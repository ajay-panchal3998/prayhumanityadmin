import React from 'react'
import '../.././index.css'

const CustomAuthBtn = ({
    title,
    onclick,
    disabled,
}) => {
    return (
        <button className={`w-full mx-auto p-2.5 rounded-xl text-sm font-bold text-white shadow-2xl shadow-sky-200 bg-[#4285f4] cursor-pointer hover:scale-[1.04] active:scale-[0.94] duration-200 ease-out ${disabled ? 'opacity-70' : ''}`}
            onClick={onclick}
            disabled={disabled}
        >
            {title}
        </button>
    )
}

export default CustomAuthBtn