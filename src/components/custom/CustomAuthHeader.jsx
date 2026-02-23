import React from 'react'

const CustomAuthHeader = ({
    title,
    subtitle
}) => {
    return (
        <>
            <span className="text-2xl font-bold mx-auto text-zinc-700 inline-block bg-clip-text mt-3">
                {title}
            </span>
            <p className='text-sm mb-10 mx-auto text-zinc-700'>{subtitle}</p>
        </>
    )
}

export default CustomAuthHeader
