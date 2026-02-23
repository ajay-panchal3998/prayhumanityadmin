import React from 'react'

const CustomPrevBtn = ({
    disabled,
    handleClick
}) => {

    return (
        <button
            className="py-1 px-3 rounded-md cursor-pointer ease-in duration-[0.4s] hover:scale-[0.8] bg-primary text-white"
            disabled={disabled}
            onClick={handleClick}
        >
            Previous
        </button>
    )
}

export default CustomPrevBtn