import React from 'react'

const Nodatafound = ({
    title = "Data Not Found"
}) => {
    return (

        <div className="w-full  text-center py-4 text-gray-500">
            {title}
        </div>

    )
}

export default Nodatafound