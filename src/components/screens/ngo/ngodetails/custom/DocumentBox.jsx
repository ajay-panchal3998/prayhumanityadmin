import React from 'react'
import { FiFileText } from 'react-icons/fi'
import { showPopUpImage } from '../../../../helper/Helper'

const DocumentBox = ({
    title,
    subtitle,
    bgColor,
    color,
    img
}) => {
    return (
        <div className='flex items-center gap-4 p-4 bg-ngo-bgDocu rounded-lg cursor-pointer'
            onClick={() => showPopUpImage(img)}
        >
            <div className='p-3 rounded-lg'
                style={{ backgroundColor: bgColor, color: color }}
            >
                <FiFileText className="h-5 w-5" />
            </div>
            <div>
                <h3 className='font-semibold text-ngo-heading '>{title}</h3>
                <p className='text-sm text-ngo-paraHead'>{subtitle}</p>
            </div>
        </div>
    )
}

export default DocumentBox