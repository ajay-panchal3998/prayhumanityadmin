import React from 'react'

const DataNotFound = () => {
    return (
        <div className='w-full h-[calc(100vh-200px)] flex flex-col items-center justify-center'>
            <img
                className='w-[800px] '
                src={require('../../../assests/images/pagenotfound.png')}
                alt="datanot found"
            />
            <p className='text-2xl font-semibold text-text'>
                Page Not Found
            </p>
        </div>
    )
}
export default DataNotFound