import * as React from 'react';
import { useState } from 'react';
import { getIcon, getInitials } from '../../helper/Helper';
import ProfileModele from '../../modale/ProfileModele';
import { useSelector } from 'react-redux';

const Header = ({ title, subTitle }) => {
    const userDetails = useSelector((state) => state.Token.userDetails);
    const initialName = getInitials(userDetails.name);
    const [open, setOpen] = useState(false);

    return (
        <header
            className='min-h-24 px-12 bg-bg-header md:px-6 py-2 flex items-center justify-between'
        >
            <div className='flex flex-col justify-start h-10'>
                <p className='text-xl font-bold text-text'>
                    {title}
                </p>
                {subTitle && (
                    <span className='flex items-center text-text'>
                        {getIcon('IoIosArrowForward', 'Ionicons', 18, '')}
                        <span
                            className='ml-1 text-sm font-medium text-text'
                        >
                            {subTitle}
                        </span>
                    </span>
                )}
            </div>

            {open && <ProfileModele />}

            <button
                className='h-14 w-14 bg-card-image border-2 border-card-shade rounded-full flex items-center justify-center cursor-pointer hover:scale-110 duration-100 ease-in p-1 text-lg font-semibold text-primary uppercase focus:outline-none focus:ring-2 focus:ring-card-shade focus:ring-opacity-75'
                onClick={() => setOpen(!open)}
                aria-label="User Profile"
            >
                {initialName || '---'}
            </button>
        </header>
    );
};
export default Header;