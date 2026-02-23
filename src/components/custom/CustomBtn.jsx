import React from 'react'
const CustomBtn = ({
    title,
    bgColor
}) => {
    return (
        <button className='py-1 px-3 rounded text-sm text-bg-main'
            style={{
                backgroundColor: bgColor
            }}
        >
            {title}
        </button>
    )
}
export default CustomBtn