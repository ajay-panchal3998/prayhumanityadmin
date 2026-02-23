import React, { useEffect, useState } from 'react'
import { getIcon } from '../../../helper/Helper';
import { getDonationHistory } from '../../../helper/CallApis';
import MoneyDonationHis from '../donationTypes/MoneyDonationHis';
import FoodDonationHis from '../donationTypes/FoodDonationHis';
import BloodDonationHis from '../donationTypes/BloodDonationHis';
import ClothDonationHis from '../donationTypes/ClothDonationHis';
import ToysDonationHis from '../donationTypes/ToysDonationHis';
import BooksDonationHis from '../donationTypes/BooksDonationHis';
import GiftDonationHis from '../donationTypes/GiftDonationHis';
import CharityDonationHis from '../donationTypes/CharityDonationHis';
import { setTitle } from '../../../../redux/themeSlice';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const DonationLinks = ({ userId, ngoId, urgentId }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [activeTab, setActiveTab] = useState('Money');
    let [historyData, sethistoryData] = useState([]);
    if (userId) historyData = historyData.filter((data) => data.user_id === userId);
    if (ngoId) historyData = historyData.filter((data) => data.ngo_id === ngoId);
    if (urgentId) historyData = historyData.filter((data) => data.urgent_id === urgentId);

    const moneydata = historyData.filter((data) => data.type === "money");
    const fooddata = historyData.filter((data) => data.type === "food");
    const charitydata = historyData.filter((data) => data.type === "charity");
    const giftdata = historyData.filter((data) => data.type === "gift");
    const toysdata = historyData.filter((data) => data.type === "toys");
    const booksdata = historyData.filter((data) => data.type === "books");
    const blooddata = historyData.filter((data) => data.type === "blood");
    const clothdata = historyData.filter((data) => data.type === "cloth");

    const tabs = [
        {
            title: 'Money',
            icon: 'FaMoneyBillAlt',
            iconLib: 'Font Awesome 5',
            component: <MoneyDonationHis data={moneydata} userId={userId} ngoId={ngoId} />,
            badge: moneydata?.length
        },
        {
            title: 'Food',
            icon: 'FaUtensils',
            iconLib: 'Font Awesome 5',
            component: <FoodDonationHis data={fooddata} userId={userId} ngoId={ngoId} />,
            badge: fooddata?.length
        },
        {
            title: 'Blood',
            icon: 'FaTint',
            iconLib: 'Font Awesome 5',
            component: <BloodDonationHis data={blooddata} userId={userId} ngoId={ngoId} />,
            badge: blooddata?.length
        },
        {
            title: 'Cloth',
            icon: 'FaTshirt',
            iconLib: 'Font Awesome 5',
            component: <ClothDonationHis data={clothdata} userId={userId} ngoId={ngoId} />,
            badge: clothdata?.length
        },
        {
            title: 'Books',
            icon: 'FaBook',
            iconLib: 'Font Awesome 5',
            component: <BooksDonationHis data={booksdata} userId={userId} ngoId={ngoId} />,
            badge: booksdata?.length
        },
        {
            title: 'Toys',
            icon: 'MdToys',
            iconLib: 'MaterialIcons',
            component: <ToysDonationHis data={toysdata} userId={userId} ngoId={ngoId} />,
            badge: toysdata?.length

        },
        {
            title: 'Gift',
            icon: 'FaGift',
            iconLib: 'Font Awesome 5',
            component: <GiftDonationHis data={giftdata} userId={userId} ngoId={ngoId} />,
            badge: giftdata?.length
        },

        {
            title: 'Charity',
            icon: 'FaHandHoldingHeart',
            iconLib: 'Font Awesome 5',
            component: <CharityDonationHis data={charitydata} userId={userId} ngoId={ngoId} />,
            badge: charitydata?.length
        },
    ];

    useEffect(() => {
        (async () => {
            const data = await getDonationHistory(navigate);
            if (!ngoId && !userId && !urgentId) dispatch(setTitle({ title: "Donation History" }));
            sethistoryData(data);
        })();
    }, [])

    return (
        <div className={`w-full h-full ${ngoId || userId || urgentId ? '' : 'p-4 md:px-6 md:py-5'} bg-bg-container`}>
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
                            <div className='absolute h-[20px] w-[20px] -top-1 -right-3 transform -translate-x-1/2 bg-sidebar-active rounded-full flex items-center justify-center' >
                                <span className='text-white text-[11px]'>
                                    {tab.badge || 0}
                                </span>
                            </div>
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

export default DonationLinks