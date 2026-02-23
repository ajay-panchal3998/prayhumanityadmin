import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { getIcon, isTabAssign } from '../helper/Helper';
import NavItem from './NavItem';
import { RiMenuUnfold3Line } from "react-icons/ri";
import Header from '../screens/header/Header';
import { useSelector } from 'react-redux';

const Layout = ({ children }) => {
    const [isOpen, setIsOpen] = useState(null);
    const themeMode = useSelector((state) => state.Theme.themeMode);
    const titledata = useSelector((state) => state.Theme.title);
    const assignedRoutes = useSelector((state) => {
        const routesArray = state?.Token?.userRoutes;
        return Array.isArray(routesArray) && routesArray[0]?.routes
            ? routesArray[0].routes
            : [];
    });

    const adminRole = useSelector((state) => state?.Token?.userDetails?.role || "");
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('Dashboard');

    const handleTabClick = (tabName) => {
        setActiveTab(tabName);
        setIsSidebarOpen(false);
    };

    const toggleSubMenu = (label) => {
        setIsOpen((prev) => (prev === label ? null : label));
    };

    const sidebarItems = [
        isTabAssign(assignedRoutes, adminRole, 1) && { label: 'Dashboard', icon: { name: 'MdDashboard', iconlib: 'MaterialIcons' }, href: '/' },
        isTabAssign(assignedRoutes, adminRole, 2) && { label: 'Users Details', icon: { name: 'FaUsers', iconlib: 'Font Awesome 5' }, href: '/users' },
        isTabAssign(assignedRoutes, adminRole, 3) && { label: "Ngo's Details", icon: { name: 'PiBuildingOfficeBold', iconlib: 'Phosphor Icons' }, href: '/ngo' },
        isTabAssign(assignedRoutes, adminRole, 4) && { label: 'Ngo Urgent Need', icon: { name: 'RiAlarmWarningLine', iconlib: 'Remix Icon' }, href: '/urgent' },
        isTabAssign(assignedRoutes, adminRole, 5) && { label: 'Donation History', icon: { name: 'FaHandsHoldingCircle', iconlib: 'Font Awesome 6' }, href: '/donationhistory' },
        isTabAssign(assignedRoutes, adminRole, 6) && { label: 'Bank Kyc Details', icon: { name: 'PiBankBold', iconlib: 'Phosphor Icons' }, href: '/bankkycdetail' },
        isTabAssign(assignedRoutes, adminRole, 7, 9, 10) && {
            label: 'Settings', icon: { name: 'FiSettings', iconlib: 'Bootstrap Icons' },
            subMenu: [
                isTabAssign(assignedRoutes, adminRole, 7) && { label: 'Content Management', icon: { name: 'TbFileText', iconlib: 'Tabler Icons' }, href: '/settings/privacy' },
                isTabAssign(assignedRoutes, adminRole, 9) && { label: 'Donation Limit', icon: { name: 'RiMoneyDollarCircleLine', iconlib: 'Remix Icon' }, href: '/settings/donationlimit' },
                isTabAssign(assignedRoutes, adminRole, 10) && { label: 'Donation Subtype', icon: { name: 'FaCodeBranch', iconlib: 'Font Awesome 5' }, href: '/settings/donationsubtype' }
            ].filter(Boolean),
        },
        isTabAssign(assignedRoutes, adminRole, 8) && {
            label: 'Security', icon: { name: 'MdOutlineAdminPanelSettings', iconlib: 'MaterialIcons' },
            subMenu: [{ label: 'Admins', icon: { name: 'RiAdminLine', iconlib: 'Remix Icon' }, href: '/security/adminusers', }].filter(Boolean),
        },
    ].filter(Boolean);
    return (
        <div className='w-full bg-bg-main h-screen' >
            <aside className="flex justify-between">
                <div className={`w-64 bg-bg-main fixed lg:static inset-y-0 left-0 z-30 shadow-lg transform transition-transform duration-500 ease-out-in h-screen  ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 flex flex-col`} >

                    <div className="h-36 p-4 flex items-center justify-center">
                        <Link to="/" className="flex items-center gap-1">
                            <img
                                src={themeMode === 'dark' ? require('../.././assests/images/white_logo.png') : require('../.././assests/images/logoImage.png')}
                                className="w-32 "
                                alt="logo"
                            />
                        </Link>
                    </div>

                    <nav className="flex-1  pb-4 pl-4 overflow-auto relative">
                        {sidebarItems.map((item, index) => (
                            <NavItem
                                key={index}
                                href={item.href}
                                icon={getIcon(item.icon?.name, item.icon?.iconlib, 20, '#a5adc6')}
                                label={item.label}
                                active={activeTab}
                                isOpen={isOpen === item.label}
                                toggleSubMenu={() => toggleSubMenu(item.label)}
                                onClick={handleTabClick}
                                subMenu={item.subMenu}
                            />
                        ))}
                    </nav>
                </div>
                <main className="flex-1 flex flex-col min-w-0 relative h-screen overflow-auto">
                    <button
                        className="absolute top-3 left-4 lg:hidden z-50 cursor-pointer hover:text-sky-500"
                        onClick={() => setIsSidebarOpen(true)}
                    >
                        <RiMenuUnfold3Line />
                    </button>
                    <Header
                        title={titledata?.mainTitle}
                        subTitle={titledata?.subTitle || ''}
                    />
                    {children}
                </main>
            </aside>
        </div>
    )
}
export default Layout



