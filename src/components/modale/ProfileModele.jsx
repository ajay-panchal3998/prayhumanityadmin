import React from 'react'
import { getIcon, getInitials, showToast } from '../helper/Helper'
import { useDispatch, useSelector } from 'react-redux'
import { setThemeMode } from '../../redux/themeSlice';
import { setToken } from '../../redux/tokenSlice';
import { useNavigate } from 'react-router-dom';
import { getDashdata } from '../helper/CallApis';

const ProfileModele = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const mode = useSelector((state) => state.Theme.themeMode);
    const userDetails = useSelector((state) => state.Token.userDetails);
    const initialName = getInitials(userDetails.name);

    const toggleMode = () => {
        dispatch(setThemeMode(mode === 'dark' ? 'light' : 'dark'))
    };

    const handleLogout = async () => {
        dispatch(setToken(""));
        await getDashdata(navigate);
        showToast('success', 'Logout successfully');
    }

    return (
        <div className={`w-56 p-4 rounded-lg shadow-lg absolute top-20 right-10 flex flex-col gap-3 overflow-hidden z-30 border ${mode === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"}`}   >
            {/* User Info */}
            <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold capitalize ${mode === "dark" ? "bg-indigo-900 text-indigo-300" : "bg-indigo-100 text-indigo-600"
                    }`}>
                    {initialName}
                </div>

                <div>
                    <p className={`font-medium text-sm capitalize ${mode === "dark" ? "text-white" : "text-gray-800"
                        }`}>
                        {userDetails.name}
                    </p>
                    <p className={`text-xs ${mode === "dark" ? "text-gray-400" : "text-gray-500"
                        }`}>
                        {userDetails.email}
                    </p>
                </div>
            </div>

            <div className={`w-full h-[1px] my-1 ${mode === "dark" ? "bg-gray-700" : "bg-gray-100"
                }`}></div>

            <div className={`flex items-center gap-2 px-2 py-1 rounded transition-colors ${mode === "dark" ? "hover:bg-gray-700" : "hover:bg-gray-50"
                }`}>
                <span className={`text-sm ${mode === "dark" ? "text-gray-300" : "text-gray-600"
                    }`}>
                    Role:
                </span>
                <span className={`text-sm font-medium ${mode === "dark" ? "text-indigo-400" : "text-indigo-600"
                    }`}>
                    {userDetails.role}
                </span>
            </div>

            {/* Theme Toggle */}
            <div className={`flex items-center justify-between px-2 py-1 rounded transition-colors ${mode === "dark" ? "hover:bg-gray-700" : "hover:bg-gray-50"
                }`}>
                <span className={`text-sm font-medium ${mode === "dark" ? "text-gray-300" : "text-gray-600"
                    }`}>
                    Dark Mode
                </span>
                <label className="relative inline-flex items-center cursor-pointer">
                    <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={mode === 'dark'}
                        onChange={toggleMode}
                    />
                    <div className={`w-11 h-6 rounded-full peer ${mode === "dark" ? "bg-gray-700" : "bg-gray-200"
                        }`}>
                        <div className={`absolute top-[2px] left-[2px] bg-white border rounded-full h-5 w-5 transition-all ${mode === "dark"
                            ? "translate-x-full border-gray-600"
                            : "border-gray-300"
                            }`}></div>
                    </div>
                </label>
            </div>

            {/* Logout */}
            <div className={`flex items-center gap-1 px-2 py-1 rounded transition-colors cursor-pointer ${mode === "dark" ? "hover:bg-gray-700" : "hover:bg-red-50"
                }`}
                onClick={handleLogout}
            >
                <span className="text-sm font-medium text-red-500">Logout</span>
                <span className='text-red-500'> {getIcon('TbLogout', 'Tabler Icons', 16, '')}</span>
            </div>
        </div>
    )
}

export default ProfileModele