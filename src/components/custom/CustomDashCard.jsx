// import React from 'react'
// import { getIcon } from '../helper/Helper'
// import { IndianRupee } from 'lucide-react'

// const CustomDashCard = ({
//     title,
//     numberdata,
//     icName,
//     icName2,
//     iconSize,
//     iColor
// }) => {
//     return (
//         <div className="2xl:w-[23.5%] lg:w-[49%] w-full bg-shade rounded-xl overflow-hidden flex items-center pl-15 gap-6 p-8 "

//         >
//             {getIcon(icName, icName2, iconSize, iColor)}
//             <div className='flex flex-col '>
//                 <p className='text-5xl font-normal text-text'>
//                     {numberdata}
//                 </p>
//                 <p className='text-lg text-slate-400 '>
//                     {title}
//                 </p>
//             </div>

//         </div>


//     )
// }

// export default CustomDashCard




import React from 'react'
import { getIcon } from '../helper/Helper'

const CustomDashCard = ({
    title,
    numberdata,
    icName,
    icName2,
    iconSize,
}) => {
    return (
        <div className="2xl:w-[23.5%] lg:w-[49%] w-full bg-shade rounded-xl overflow-hidden flex items-center justify-between pl-15 gap-6 p-8 ">
            <div className='flex flex-col gap-1.5 '>
                <span className='text-lg font-bold text-text'>{title}</span>
                <span className='font-medium text-text'> {numberdata}</span>
            </div>
            <div className='h-[50px] w-[50px] rounded-xl bg-primary text-white flex items-center justify-center'>
                {getIcon(icName, icName2, iconSize, '')}
            </div>
        </div>
    )
}
export default CustomDashCard





