import React from 'react'

const DonationIcon = ({
    color,
    width
}) => {
    return (
        <svg className={` `}
            style={{ color: color, width: width }}
            fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.592 1L21 12m-6 4h4a2 2 0 002-2v-4a2 2 0 00-2-2H7a2 2 0 00-2 2v4a2 2 0 002 2h4m-7 4H9m2 0h2" />
        </svg>
    )
}
export default DonationIcon