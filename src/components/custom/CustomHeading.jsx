import React from 'react';

const CustomHeading = ({ title }) => {
  return (
    <div className='
      h-14 rounded-xl mb-4 flex items-center py-3 px-5 mt-3 md:mt-0
      bg-shade text-text
    '>
      <span className='text-lg'>{title}</span>
    </div>
  )
}

export default CustomHeading