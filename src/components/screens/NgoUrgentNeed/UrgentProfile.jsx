import React from 'react';
import { CopyValue, getIcon, truncateString } from '../../helper/Helper';

const UrgentProfile = ({ data }) => {

    const DetailRow = ({ label, value, iconName, iconLib }) => {
        return (
            <p className='flex items-center text-ngo-para gap-2'>
                {iconName && getIcon(iconName, iconLib, 18, '#4A5568')}
                <span className='font-semibold'>{label}:</span> {value}
            </p>
        );
    };

    return (
        <div className='w-full p-4 bg-bg-container min-h-screen'>
            <div className='max-w-6xl mx-auto bg-bg-main rounded-xl shadow-md overflow-hidden'>
                {/* Header Section */}
                <div className='relative p-6 md:p-8 bg-gradient-to-r from-blue-600 to-indigo-700 text-white'>
                    <div className='flex flex-col md:flex-row items-start md:items-center gap-6'>
                        {/* Urgent Image / NGO Logo */}
                        <div className='relative group'>
                            <div className='w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white shadow-lg overflow-hidden bg-white flex items-center justify-center'>
                                {data?.UrgentImage ? (
                                    <img src={data?.UrgentImage} alt={data?.UrgentName} className='w-full h-full object-cover' />
                                ) : (
                                    <span className='text-gray-400 text-center text-xs'>No Image</span>
                                )}
                            </div>
                        </div>

                        {/* Urgent Info */}
                        <div className='flex-1'>
                            <div>
                                <h1 className='text-2xl md:text-3xl font-bold mb-1'>{data?.UrgentName}</h1>
                            </div>
                            <div className='mt-3 flex flex-wrap gap-2'>
                                <span className='px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm flex items-center gap-1 group relative'>
                                    <span>Urgent ID: {data?.UrgentId}</span>
                                    <span
                                        className='cursor-pointer hover:opacity-80 transition-opacity'
                                        onClick={() => CopyValue(data.UrgentId)}
                                        title='Copy to clipboard'
                                    >
                                        {getIcon('TbClipboardCopy', 'Tabler Icons', 16, '#fff')}
                                        <span className='absolute -top-7 left-1/2 -translate-x-1/2 bg-gray-700 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap'>
                                            Copy
                                            <span className='absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-gray-700 transform rotate-45'></span>
                                        </span>
                                    </span>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8'>
                    <div className='lg:col-span-2 space-y-6'>
                        <div className='bg-ngo-bgShade h-40 p-5 rounded-lg border border-ngo-border shadow-sm relative group overflow-visible'>
                            <h2 className='text-xl font-bold text-ngo-heading mb-3'>Description</h2>
                            <p className='text-ngo-para leading-6 cursor-pointer'>{truncateString(data?.Description, 240)}</p>
                            {data.Description && (
                                <div className="absolute left-1/2 -translate-x-1/2 bottom-5 mb-2 w-max max-w-xs overflow-hidden p-2 bg-[#e2e7ffe8] text-gray-800 text-xs rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-50 border border-gray-200">
                                    {data.Description}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className='lg:col-span-1 space-y-6'>
                        <div className='bg-ngo-bgShade p-5 md:h-40 rounded-lg border border-ngo-border shadow-sm overflow-hidden'>
                            <h2 className='text-xl font-bold text-ngo-heading mb-3'>Associated NGO</h2>
                            <div className='flex items-center gap-4 mb-4'>
                                <div className='w-16 h-16 rounded-full overflow-hidden border-2 border-gray-300 bg-white flex-shrink-0'>
                                    {data?.NgoImage ? (
                                        <img src={data?.NgoImage} alt={data?.NgoName} className='w-full h-full object-cover' />
                                    ) : (
                                        <div className='w-full h-full flex items-center justify-center text-gray-400 text-xs'>No Image</div>
                                    )}
                                </div>
                                <div>
                                    <h3 className='text-lg font-semibold text-ngo-heading'>{data?.NgoName}</h3>
                                    <p className='text-sm text-ngo-para flex items-center gap-1'>
                                        <span>  NGO ID: {data?.NgoId}</span>
                                        <span
                                            className=' cursor-pointer hover:opacity-80 transition-opacity'
                                            onClick={() => CopyValue(data.NgoId)}
                                            title='Copy NGO ID'
                                        >
                                            {getIcon('TbClipboardCopy', 'Tabler Icons', 14, '#6B7280')}
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='lg:col-span-3 space-y-6'>
                        <div className='bg-ngo-bgShade p-5 rounded-lg border border-ngo-border shadow-sm overflow-hidden'>
                            <h2 className='text-xl font-bold text-ngo-heading mb-3'>Urgent Details</h2>
                            <div className='space-y-3'>
                                {data.BloodGroup && <DetailRow label="Blood Group" value={data.BloodGroup} iconName="FaTint" iconLib='Font Awesome 5' />}
                                {data.Quantity && <DetailRow label="Quantity" value={data.Quantity} iconName="FaBoxes" iconLib='Font Awesome 5' />}
                                {data.Amount && <DetailRow label="Amount" value={data.Amount} iconName="FaMoneyBillAlt" iconLib='Font Awesome 5' />}
                                {data.Gender && <DetailRow label="Gender" value={data.Gender} iconName="FaInfoCircle" iconLib='Font Awesome 5' />}
                                {data.Address && <DetailRow label="Address" value={data.Address} iconName="FaMapMarkerAlt" iconLib='Font Awesome 5' />}
                                <DetailRow label="Status" value={data?.Status} iconName="FaCheckCircle" iconLib='Font Awesome 5' />
                                {data.Date && <DetailRow label="Date" value={data.Date} iconName="FaCalendarAlt" iconLib='Font Awesome 5' />}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};
export default UrgentProfile;