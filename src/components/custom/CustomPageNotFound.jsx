import React from 'react'

const DataNotFound = () => {
    return (
        <div className='w-full flex flex-col items-center'>
            <img
                className='w-[500px] h-[500px] '
                src={require('../../../assets/Images/DataNotFound.png')}
                alt="datanot found"
            />
            <p className='text-2xl font-semibold text-slate-700'>
                Data Not Found
            </p>
        </div>
    )
}

export default DataNotFound