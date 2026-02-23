import React from 'react'
import useColors from '../helper/Colors';

const CustomCopyRight = () => {
    const colors = useColors();

    return (
        <div className="w-full h-14 rounded-xl flex items-center justify-center mt-3"
            style={{
                backgroundColor: colors.bgTable
            }}
        >
            <div className=" py-6">
                <h6 className="text-[15px] text-center text-slate-500">
                    Copyright © Designed & Developed by StarorkOn 2025
                </h6>
            </div>
        </div>
    )
}

export default CustomCopyRight