import React, { useEffect, useState } from 'react'
import { getIcon } from '../../../helper/Helper';
import { getUrgentList } from '../../../helper/CallApis';
import MoneyUrgent from '../urgenttypes/MoneyUrgent';
import FoodUrgent from '../urgenttypes/FoodUrgent';
import CharityUrgent from '../urgenttypes/CharityUrgent';
import ToysUrgent from '../urgenttypes/ToysUrgent';
import BooksUrgent from '../urgenttypes/BooksUrgent';
import BloodUrgent from '../urgenttypes/BloodUrgent';
import ClothUrgent from '../urgenttypes/ClothUrgent';
import GiftUrgent from '../urgenttypes/GiftUrgent';
import { useDispatch } from 'react-redux';
import { setTitle } from '../../../../redux/themeSlice';
import { useNavigate } from 'react-router-dom';

const UrgentLinks = ({ ngoId }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [activeTab, setActiveTab] = useState('Money');
    let [data, setdata] = useState([]);
    if (ngoId) data = data.filter((data) => data.ngo_id === ngoId);
    const moneydata = data.filter((data) => data.type === "money");
    const fooddata = data.filter((data) => data.type === "food");
    const charitydata = data.filter((data) => data.type === "charity");
    const giftdata = data.filter((data) => data.type === "gift");
    const toysdata = data.filter((data) => data.type === "toys");
    const booksdata = data.filter((data) => data.type === "books");
    const blooddata = data.filter((data) => data.type === "blood");
    const clothdata = data.filter((data) => data.type === "cloth");

    const tabs = [
        {
            title: 'Money',
            icon: 'FaMoneyBillAlt',
            iconLib: 'Font Awesome 5',
            component: <MoneyUrgent data={moneydata} ngoId={ngoId} />,
            badge: moneydata?.length
        },
        {
            title: 'Food',
            icon: 'FaUtensils',
            iconLib: 'Font Awesome 5',
            component: <FoodUrgent data={fooddata} ngoId={ngoId} />,
            badge: fooddata?.length
        },
        {
            title: 'Blood',
            icon: 'FaTint',
            iconLib: 'Font Awesome 5',
            component: <BloodUrgent data={blooddata} ngoId={ngoId} />,
            badge: blooddata?.length
        },
        {
            title: 'Cloth',
            icon: 'FaTshirt',
            iconLib: 'Font Awesome 5',
            component: <ClothUrgent data={clothdata} ngoId={ngoId} />,
            badge: clothdata?.length
        },
        {
            title: 'Books',
            icon: 'FaBook',
            iconLib: 'Font Awesome 5',
            component: <BooksUrgent data={booksdata} ngoId={ngoId} />,
            badge: booksdata?.length
        },
        {
            title: 'Toys',
            icon: 'MdToys',
            iconLib: 'MaterialIcons',
            component: <ToysUrgent data={toysdata} ngoId={ngoId} />,
            badge: toysdata?.length

        },
        {
            title: 'Gift',
            icon: 'FaGift',
            iconLib: 'Font Awesome 5',
            component: <GiftUrgent data={giftdata} ngoId={ngoId} />,
            badge: giftdata?.length
        },
        {
            title: 'Charity',
            icon: 'FaHandHoldingHeart',
            iconLib: 'Font Awesome 5',
            component: <CharityUrgent data={charitydata} ngoId={ngoId} />,
            badge: charitydata?.length
        },
    ];

    useEffect(() => {
        (async () => {
            setdata(await getUrgentList(navigate));
            if (!ngoId) dispatch(setTitle({ title: "Ngo Urgent Need" }));
        })();
    }, []);

    return (
        <div className={`w-full h-full ${!ngoId ? 'p-4 md:px-6 md:py-5' : ''}  bg-bg-container`} >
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
                                <span className='text-white text-[11px]'> {tab?.badge || 0} </span>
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
export default UrgentLinks;