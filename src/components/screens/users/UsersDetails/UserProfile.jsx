import React, { useEffect, useState } from 'react';
import { getUserList, updateDeactiveStatus } from '../../../helper/CallApis';
import { CopyValue, formatDateTimenumber, getIcon, showPopUpImage, showToast } from '../../../helper/Helper';
import DonationIcon from './custom/DonationIcon';
import { useNavigate } from 'react-router-dom';
const UserProfile = ({ userId }) => {
    const navigate = useNavigate();
    const imgUrl = process.env.REACT_APP_ImgURI;
    const [formData, setFormData] = useState({});
    const fetchdata = async () => {
        const data = await getUserList(navigate);
        const filterdata = data.filter((ngo) => ngo.user_id === userId);
        setFormData(...filterdata);
    }
    useEffect(() => {
        fetchdata();
    }, [])

    const handleStatusChange = async (email, status) => {
        const body = { email, status };
        const res = await updateDeactiveStatus(body);
        if (res.success) {
            await showToast('success', res.message)
            await fetchdata();
        }
    }

    const registrationDate = formatDateTimenumber(formData?.registration_date);
    const userImg = formData.profile_img ? `${imgUrl}${formData?.profile_img}` : require('../../../../assests/images/avator.png');

    return (
        <div className="max-w-6xl mx-auto p-4 md:p-6">
            {/* Profile Header */}
            <div className=" rounded-2xl shadow-lg overflow-hidden mb-8">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 md:p-8 text-white">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        {/* Profile Image */}
                        <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white/20 bg-white/10 flex items-center justify-center overflow-hidden">
                            <img
                                onClick={() => showPopUpImage(userImg)}
                                className="object-cover w-full h-full cursor-pointer"
                                src={userImg} alt={formData?.full_name}
                            />
                        </div>

                        {/* User Info */}
                        <div className="flex-1 text-center md:text-left">
                            <h1 className="text-2xl md:text-3xl font-bold mb-1 capitalize">{formData?.full_name}</h1>
                            <div className='flex items-center gap-1'>
                                <p className="text-blue-100 mb-2">User ID: {formData?.user_id}</p>
                                <span
                                    className='cursor-pointer hover:opacity-80 transition-opacity -mt-1.5'
                                    onClick={() => CopyValue(formData.user_id)}
                                    title='Copy to clipboard'
                                >
                                    {getIcon('TbClipboardCopy', 'Tabler Icons', 16, '#f5f0f0')}
                                </span>

                            </div>
                            <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-2">
                                <span className="inline-flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full text-sm">
                                    {getIcon('HiOutlineUser', 'Heroicons', 17, '#fff')}
                                    Donor
                                </span>
                                <span className="inline-flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full text-sm">
                                    {getIcon('LuCalendarMinus2', 'Font Awesome 8', 16, '#fff')}
                                    Joined {registrationDate}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Bar */}
                <div className="bg-user-bg p-4 ">
                    <div className="flex flex-wrap justify-center gap-4 md:gap-8">
                        <a className="flex items-center gap-1 text-ngo-para ">
                            {getIcon('FiPhone', 'Bootstrap Icons', 17, '#2563eb')}
                            {formData?.phone}
                        </a>
                        <a className="flex items-center gap-1 text-ngo-para ">
                            {getIcon('MdOutlineEmail', 'MaterialIcons', 19, '#2563eb')}
                            {formData?.email}
                        </a>
                    </div>
                </div>
            </div>

            {/* Profile Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-user-bg rounded-2xl shadow-lg p-6">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-1 text-ngo-heading ">
                        {getIcon('RiUserLine', 'Remix Icon', 19, '#2B5BE5')}
                        Personal Information
                    </h2>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-ngo-paraHead mb-1">Address</label>
                            <div className="p-3 bg-user-bginput rounded-lg border border-ngo-border">
                                <p className="text-ngo-heading capitalize">{formData?.address}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-ngo-paraHead mb-1">City</label>
                                <div className="p-3 bg-user-bginput rounded-lg border border-ngo-border">
                                    <p className="text-ngo-heading capitalize">{formData?.city}</p>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-ngo-paraHead mb-1">State</label>
                                <div className="p-3 bg-user-bginput rounded-lg border border-ngo-border">
                                    <p className="text-ngo-heading capitalize">{formData?.state}</p>
                                </div>
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-ngo-paraHead mb-1">Country</label>
                                <div className="p-3 bg-user-bginput rounded-lg border border-ngo-border">
                                    <p className="text-ngo-heading capitalize">{formData?.country}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Donation Stats */}
                <div className="bg-user-bg rounded-2xl shadow-lg p-6">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-1 text-ngo-heading">
                        <DonationIcon color='#48BB78' width='20px' />
                        Donation Statistics
                    </h2>

                    <div className="space-y-4">
                        <div className="bg-user-bgblue50 rounded-xl p-4 border border-user-bgblue100">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-blue-600 font-medium">Total Contribution</p>
                                    <p className="text-2xl font-bold text-blue-800">₹{formData?.total_amount}</p>
                                </div>
                                <div className="bg-user-bgblue100 p-3 rounded-full">
                                    <DonationIcon color='#2563eb' width='24px' />
                                </div>
                            </div>
                        </div>

                        <div className="bg-user-bggreen50 rounded-xl p-4 border border-user-bggreen100">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-green-600 font-medium">NGO's Supported</p>
                                    <p className="text-2xl font-bold text-green-800">{formData?.ngos_count}</p>
                                </div>
                                <div className="bg-user-bggreen100 p-4 rounded-full">
                                    <span className='text-green-600'>
                                        {getIcon('TbBuildingCommunity', 'Tabler Icons', 23, '')}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-user-bg rounded-2xl shadow-lg p-6">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-1 text-ngo-heading">
                        <span className='text-purple-500'>
                            {getIcon('LuEye', 'Font Awesome 8', 20, '')}
                        </span>
                        Account Details
                    </h2>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 bg-user-bginput rounded-lg border border-ngo-border">
                            <div>
                                <p className="text-sm text-user-acctext">User ID</p>
                                <div className='flex items-center gap-1'>
                                    <p className="font-medium text-ngo-heading">{formData?.user_id}</p>
                                    <span className="text-sm text-user-acctext hover:opacity-60 transition-all duration-300 cursor-pointer" >
                                        <span
                                            onClick={() => CopyValue(formData.userId)}
                                        >
                                            {getIcon('TbCopy', 'Tabler Icons', 18, '')}
                                        </span>
                                    </span>
                                </div>
                            </div>
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </div>

                        <div className="flex items-center justify-between p-3 bg-user-bginput rounded-lg border border-ngo-border">
                            <div>
                                <p className="text-sm text-user-acctext">Registration Date</p>
                                <p className="font-medium text-ngo-heading">{registrationDate}</p>
                            </div>
                            <span className='text-gray-400'>
                                {getIcon('LuCalendar', 'Font Awesome 8', 18, '')}
                            </span>
                        </div>

                        <div className="flex items-center justify-between p-3 bg-user-bginput rounded-lg border border-ngo-border">
                            <div>
                                <p className="text-sm text-user-acctext">Deactive Status</p>
                                <p className="font-medium text-ngo-heading">{formData.block === 1 ? 'Deactive' : 'Active'}</p>

                            </div>
                            <span className='text-gray-400'>
                                <label className=" items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name="block"
                                        checked={formData.block}
                                        className="sr-only peer"
                                        onChange={(e) => handleStatusChange(formData.email, formData.block === 1 ? 0 : 1)}
                                    />
                                    <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-rose-300 dark:peer-focus:ring-blue-600 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary dark:peer-checked:bg-primary"></div>
                                </label>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserProfile;
