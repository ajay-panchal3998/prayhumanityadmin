import React, { useState } from 'react';
import { CopyValue, delayFuncation, getIcon, handleChange } from '../helper/Helper';
import { useSelector } from 'react-redux';

const CustomInputBox = ({
    title,
    iconName,
    iconLib,
    iconSize = 20,
    name,
    placeholder,
    type,
    value,
    setformData,
    setIsStateChange
}) => {
    const mode = useSelector((state) => state.Theme.themeMode);
    const [copied, setCopied] = useState(false);

    const handleCopyClick = () => {
        CopyValue(value);
        setCopied(true);
        delayFuncation(3000, () => { setCopied(false) });
    };

    return (
        <div className='w-full lg:w-[98%] rounded-xl p-4 flex items-center gap-4 bg-bg-main'  >
            <div className='w-12 h-12 rounded-xl flex items-center justify-center text-text'
                style={{
                    boxShadow: mode === 'dark'
                        ? '3px 3px 6px #0f172a, -3px -3px 6px #334155'
                        : '4px 4px 8px #d9d9d9, -4px -4px 8px #ffffff',
                }}
            >
                {getIcon(iconName, iconLib, 22, '')}
            </div>
            <div className='w-full flex flex-col gap-2'>
                <div className='flex items-center justify-between'>
                    <p className='font-medium text-text'>{title}</p>
                    <button
                        onClick={handleCopyClick}
                        className='p-1 rounded-full hover:bg-opacity-10 hover:bg-gray-400 transition-colors'
                        aria-label={copied ? "Copied!" : "Copy to clipboard"}
                    >
                        {copied ? (
                            <span className="text-green-500">
                                {getIcon('TbCheck', 'Tabler Icons', 18, 'currentColor')}
                            </span>
                        ) : (
                            <span className='text-text'>
                                {getIcon('TbCopy', 'Tabler Icons', 18, '')}
                            </span>
                        )}
                    </button>
                </div>
                <input
                    className={`w-full rounded-lg px-3 py-2 bg-bg-container ${mode === 'dark' ? 'bg-gray-800 shadow-inner text-white' : 'bg-gray-50 shadow-inner text-gray-800'}`}
                    name={name}
                    type={type}
                    value={value}
                    placeholder={placeholder}
                    onChange={(e) => {
                        setIsStateChange(true);
                        handleChange(e, setformData);
                    }}
                />
            </div>
        </div>
    );
};

export default CustomInputBox;