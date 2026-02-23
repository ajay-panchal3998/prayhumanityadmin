import React from 'react'
import { NavLink } from "react-router-dom";
import { getIcon } from '../helper/Helper';
import usecolors from '../helper/Colors';

const NavItem = ({
    href,
    icon,
    label,
    onClick,
    subMenu,
    isOpen,
    toggleSubMenu
}) => {
    const colors = usecolors();

    if (subMenu) {
        return (
            <div className=''>
                <div className='w-full h-10 p-3 hover:text-maruneColor flex items-center justify-between cursor-pointer'
                    onClick={toggleSubMenu}
                >
                    <div className='flex items-center gap-3'>
                        {icon}
                        <p className={`text-md font-medium text-sidebar-inactive`}>
                            {label}
                        </p>
                    </div>
                    <span className='text-sidebar-inactive'
                        style={{ transform: isOpen ? 'rotate(270deg)' : 'rotate(0deg)', transition: 'transform 0.4s ease' }}
                    >
                        {getIcon('IoChevronForward', 'Ionicons 5', '20', '')}
                    </span>
                </div>

                {isOpen && (
                    <div className="ml-6 space-y-1">
                        {subMenu.map((item, index) => {
                            const href = item?.href;
                            const iconName = item?.icon?.name;
                            const iconLib = item?.icon?.iconlib;
                            const subMenuLabel = item?.label;

                            return (
                                <NavLink
                                    key={index}
                                    to={href}
                                    onClick={onClick}
                                    className={`w-full flex justify-between cursor-pointer`}
                                >
                                    {({ isActive }) => (
                                        <div className={`w-full h-8 p-3 flex items-center`}>
                                            {getIcon(iconName, iconLib, 18, '#a5adc6')}
                                            <p className={`text-sm font-medium pl-3 ${isActive ? 'text-sidebar-active' : 'text-sidebar-inactive'}`}>
                                                {subMenuLabel}
                                            </p>
                                        </div>
                                    )}
                                </NavLink>
                            )
                        })}
                    </div>
                )}
            </div>
        );
    }

    return (
        <NavLink
            to={href}
            className={`w-full flex justify-between cursor-pointer`}
            onClick={onClick}
        >
            {({ isActive }) => (
                <div className='w-full h-10 p-3 flex items-center gap-3'>
                    {icon}
                    <p className={`text-md font-medium ${isActive ? 'text-sidebar-active' : 'text-sidebar-inactive'}`}>
                        {label}
                    </p>
                </div>
            )}
        </NavLink>
    )
}

export default NavItem;