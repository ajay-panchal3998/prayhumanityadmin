import React from 'react'
import useColors from '../helper/Colors'

const CustomSubmitbtn = ({
    title,
    onclick,
    disabled
}) => {
    const colors = useColors();
    return (
        <button className={`mt-8 px-8 py-2 text-white rounded-md font-medium hover:scale-95 duration-500 ${disabled ? 'opacity-50' : ''}`}
            style={{ backgroundColor: colors.tableHead }}
            onClick={onclick}
            disabled={disabled}
        >
            {title}
        </button>
    )
}

export default CustomSubmitbtn