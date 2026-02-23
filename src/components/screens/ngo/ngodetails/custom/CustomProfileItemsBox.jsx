import React from 'react'

const CustomProfileItemsBox = ({
    title,
    number
}) => {
    return (
        <div className='bg-ngo-boxbg p-4 rounded-lg border border-ngo-border'>
            <div className='text-2xl font-bold text-ngo-boxtext'>
                {number}
            </div>
            <div className='text-sm text-ngo-boxtext'>{title}</div>
        </div>
    )
}

export default CustomProfileItemsBox