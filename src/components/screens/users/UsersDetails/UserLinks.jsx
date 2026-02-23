import React, { useEffect, useState } from 'react'
import { getIcon } from '../../../helper/Helper';
import UserProfile from './UserProfile';
import DonationLinks from '../../donationhistory/donationlinks/Donationlinks';
import { useLocation } from 'react-router-dom';
import { setTitle } from '../../../../redux/themeSlice';
import { useDispatch } from 'react-redux';

const UserLinks = () => {
    const dispatch = useDispatch();
    const [activeTab, setActiveTab] = useState('Profile');
    const location = useLocation();
    const { state } = location;
    const userId = state?.userId;

    const tabs = [
        {
            title: 'Profile',
            icon: 'FaUser',
            iconLib: 'Font Awesome 5',
            component: <UserProfile userId={userId} />,
        },
        {
            title: 'Donation History',
            icon: 'FaHandsHoldingCircle',
            iconLib: 'Font Awesome 6',
            component: <DonationLinks userId={userId} />,
        }
    ];

    useEffect(() => {
        dispatch(setTitle({ title: "Users Details" }));
    }, [])

    return (
        <div className='w-full h-full p-4 md:p-6 bg-bg-container'>
            <div className='w-full h-full flex flex-col gap-4'>
                {/* Enhanced Tab Bar */}
                <div className='w-full flex items-center gap-1 p-1 bg-shade text-primary rounded-lg shadow-inner overflow-auto'>
                    {tabs.map((tab, index) => (
                        <button
                            key={index}
                            className={`relative px-4 py-2.5 flex items-center gap-2 rounded-md cursor-pointer transition-all duration-300 ease-in-out 
                                ${activeTab === tab.title
                                    ? 'bg-bg-container text-primary shadow-sm font-medium'
                                    : 'text-sidebar-inactive hover:bg-tabs-inactiveHover'
                                }`}
                            onClick={() => setActiveTab(tab.title)}
                        >
                            {getIcon(tab.icon, tab.iconLib, 16, 'shrink-0')}
                            <span className='text-sm whitespace-nowrap'>{tab.title}</span>
                            {activeTab === tab.title && (
                                <div className='absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4/5 h-0.5 bg-primary rounded-full' />
                            )}
                        </button>
                    ))}
                </div>

                {/* Tab Content with smooth transition */}
                <div className='flex-1 overflow-auto'>
                    {tabs.find(tab => tab.title === activeTab)?.component}
                </div>
            </div>
        </div>
    )
}
export default UserLinks