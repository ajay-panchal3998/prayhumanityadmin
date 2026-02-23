import React from 'react'
import { getIcon } from '../../../../helper/Helper'

const ContectInfoBox = ({
    title,
    data,
    textColor = 'var(--ngoPara)',
    icon,
    ilib,
    isize = 20,
    iColor = "#2563eb"
}) => {
    return (
        <div className='flex items-start gap-4'>
            <div className='p-3 bg-blue-100 rounded-full text-blue-600 mt-1'>
                {getIcon(icon, ilib, isize, iColor)}
            </div>
            <div className='flex-1'>
                <h3 className='font-semibold text-ngo-paraHead text-sm'>{title}</h3>

                <a className=' hover:underline capitalize'
                    style={{ color: textColor }}
                >
                    {data}
                </a>
            </div>
        </div>
    )
}

export default ContectInfoBox