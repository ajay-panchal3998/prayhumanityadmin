// import React, { useState } from 'react'
// import { Files } from 'lucide-react';
// import { LiaCheckDoubleSolid } from "react-icons/lia";
// import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
// import { getIcon, showPopUpImage } from '../../../../helper/Helper';

// const StoryCard = ({
//     data
// }) => {
//     console.log(data, 'data')
//     const imgUrl = process.env.REACT_APP_ImgURI;
//     const images = data?.image;
//     const [activeImage, setActiveImage] = useState(0);
//     const imageslength = images.length;
//     const activeImgPath = `${imgUrl}${images?.[activeImage]}`;
//     const commentcount = data?.comments.length;
//     return (
//         <div className='md:w-[350px] w-full rounded-xl flex flex-col items-center gap-2 bg-bg-main overflow-hidden'>
//             <div className='w-full h-52 overflow-hidden bg-card-image relative bg-red-200'>
//                 <img
//                     // onClick={() => showPopUpImage(activeImgPath)}
//                     src={activeImgPath}
//                     alt={`Certificate ${activeImage + 1}`}
//                     className='object-cover w-full h-full'
//                 />
//                 {imageslength > 1 && (
//                     <>
//                         <button
//                             onClick={() => setActiveImage(prev => (prev === 0 ? imageslength - 1 : prev - 1))}
//                             className="absolute left-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-1 rounded-full"
//                         >
//                             <FiArrowLeft className="h-4 w-4" />
//                         </button>
//                         <button
//                             onClick={() => setActiveImage(prev => (prev === imageslength - 1 ? 0 : prev + 1))}
//                             className="absolute right-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-1 rounded-full"
//                         >
//                             <FiArrowRight className="h-4 w-4" />
//                         </button>
//                     </>
//                 )}
//             </div>
//             <div className='text-lg font-bold text-primary' >{data?.title}</div>
//             <div className='rounded-md bg-sky-50 flex gap-2 py-1 px-2 -mt-1 bg-card-id' >
//                 <span className='text-xs text-text'>{data?.story_id}</span>
//                 <span className='cursor-pointer text-text' >
//                     <Files size={16}
//                     />
//                 </span>
//             </div>
//             <div className='w-full flex items-center gap-4 px-3'>
//                 <div className='flex items-center gap-1 text-text'>
//                     {getIcon('LuMessageCircle', 'Font Awesome 8', 20, '')}
//                     <span className='text-[15px] text-text font-medium' >{commentcount}</span>
//                 </div>
//                 <div className='flex items-center gap-1 text-text'>
//                     {getIcon('FaRegHeart', 'Font Awesome 6', 20, '')}
//                     <span className='text-[15px] text-text font-medium' >{data?.likesCount}</span>
//                 </div>
//             </div>
//             <div className='w-full h-32 text-text p-3 pt-0 overflow-auto'>
//                 {data?.description}
//             </div>
//         </div>
//     )
// }

// export default StoryCard



import React, { useState } from 'react';
import { Files } from 'lucide-react';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { CopyValue, getIcon, showPopUpImage } from '../../../../helper/Helper';

const StoryCard = ({ data }) => {
    const imgUrl = process.env.REACT_APP_ImgURI;
    const images = data?.image || [];
    const [activeImage, setActiveImage] = useState(0);
    const imagesLength = images.length;
    const activeImgPath = `${imgUrl}${images[activeImage]}`;
    const commentCount = data?.comments?.length || 0;

    const handlePrevImage = () => {
        setActiveImage(prev => (prev === 0 ? imagesLength - 1 : prev - 1));
    };

    const handleNextImage = () => {
        setActiveImage(prev => (prev === imagesLength - 1 ? 0 : prev + 1));
    };

    return (
        <div className='md:w-[350px] w-full rounded-2xl flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'>
            {/* Image Slider Section */}
            <div className='w-full h-56 overflow-hidden relative bg-gray-100 dark:bg-gray-700 flex items-center justify-center'>
                {imagesLength > 0 ? (
                    <>
                        <img
                            onClick={() => showPopUpImage(activeImgPath)}
                            src={activeImgPath}
                            alt={`Story image ${activeImage + 1}`}
                            className='object-cover w-full h-full cursor-pointer transform hover:scale-105 transition-transform duration-300'
                        />
                        {imagesLength > 1 && (
                            <>
                                <button
                                    onClick={handlePrevImage}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-black bg-opacity-40 text-white p-2 rounded-full hover:bg-opacity-60 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white"
                                    aria-label="Previous image"
                                >
                                    <FiArrowLeft className="h-5 w-5" />
                                </button>
                                <button
                                    onClick={handleNextImage}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-black bg-opacity-40 text-white p-2 rounded-full hover:bg-opacity-60 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white"
                                    aria-label="Next image"
                                >
                                    <FiArrowRight className="h-5 w-5" />
                                </button>
                                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
                                    {images.map((_, index) => (
                                        <span
                                            key={index}
                                            className={`block w-2 h-2 rounded-full ${index === activeImage ? 'bg-white' : 'bg-gray-400 bg-opacity-70'} transition-colors duration-200`}
                                            aria-label={`Go to image ${index + 1}`}
                                        ></span>
                                    ))}
                                </div>
                            </>
                        )}
                    </>
                ) : (
                    <div className="text-gray-400 dark:text-gray-500 text-sm">No image available</div>
                )}
            </div>

            <div className='p-4 flex flex-col gap-3'>
                <h3 className='text-xl font-extrabold text-gray-900 dark:text-white leading-tight'>{data?.title || 'Untitled Story'}</h3>

                <div className='inline-flex items-center gap-2 py-1 px-3 rounded-full bg-blue-50 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-sm font-medium'>
                    <span className='mr-1'

                    >{data?.story_id || 'N/A'}</span>
                    <Files
                        size={16} onClick={() => CopyValue(data?.story_id)}
                        className='text-blue-600 dark:text-blue-400 cursor-pointer hover:text-blue-800 dark:hover:text-blue-200 transition-colors duration-200' title="Copy Story ID" />
                </div>

                {/* Stats */}
                <div className='flex items-center gap-6 mt-1 text-gray-600 dark:text-gray-400'>
                    <div className='flex items-center gap-1.5'>
                        {getIcon('LuMessageCircle', 'Font Awesome 8', 20, 'text-gray-500 dark:text-gray-400')}
                        <span className='text-base font-semibold'>{commentCount} Comments</span>
                    </div>
                    <div className='flex items-center gap-1.5'>
                        {getIcon('FaRegHeart', 'Font Awesome 6', 20, 'text-red-500 dark:text-red-400')}
                        <span className='text-base font-semibold'>{data?.likesCount || 0} Likes</span>
                    </div>
                </div>

                {/* Description */}
                <div className='text-gray-700 dark:text-gray-300 text-sm leading-relaxed h-24 overflow-y-auto custom-scrollbar pr-2 '>
                    {data?.description || 'No description provided for this story.'}
                </div>
            </div>
        </div>
    );
};

export default StoryCard;