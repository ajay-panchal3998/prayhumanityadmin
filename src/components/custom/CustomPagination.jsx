import React from 'react'
import CustomPrevBtn from './CustomPrevBtn'
import CustomNextBtn from './CustomNextBtn'

const CustomPagination = ({
    currentPage,
    totalPages,
    handlePageChange,
    setCurrentPage
}) => {
    return (
        <div className="flex items-center justify-end gap-2 mt-4">
            <CustomPrevBtn
                disabled={currentPage === 1}
                handleClick={() => handlePageChange(currentPage - 1, setCurrentPage)}
            />
            <div className='text-text' >
                Page {currentPage} of {totalPages}
            </div>
            <CustomNextBtn
                disabled={currentPage === totalPages}
                handleClick={() => handlePageChange(currentPage + 1, setCurrentPage)}
            />
        </div>
    )
}

export default CustomPagination