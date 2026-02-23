import React, { useEffect, useState } from 'react';
import { assignRoutes, getFilesRoutes } from '../../helper/CallApis';
import Select from "react-select";
import { useSelector } from 'react-redux';
import { getIcon, getInitials } from '../../helper/Helper';
import { customstyle } from './assigntabstyles';
import { useNavigate } from 'react-router-dom';

const AssignTabs = ({
    onclick,
    admin_id,
    routes,
    restartapi,
    name
}) => {
    const navigate = useNavigate();
    const initialname = getInitials(name);
    const mode = useSelector((state) => state.Theme.themeMode);
    const [allAvailableRoutes, setAllAvailableRoutes] = useState([]);
    const [selectedOptions, setSelectedOptions] = useState([]);
    const [selectedUserTabs, setSelectedUserTabs] = useState([]);

    const options = allAvailableRoutes?.map((item) => ({
        id: item?.id,
        value: item?.routes_name,
        label: item?.routes_name
    }));

    const handleChange = (selected) => {
        setSelectedOptions(selected);
        setSelectedUserTabs(selected?.map(item => item.id));
    };

    const handleclick = async () => {
        const dataToSend = { routeid: selectedUserTabs, adminid: admin_id };
        const res = await assignRoutes(dataToSend, navigate);
        if (res) {
            await restartapi();
            await onclick();
        }
    }

    const getAllRoutesData = async () => {
        const res = await getFilesRoutes(navigate);
        if (res) {
            setAllAvailableRoutes(res);
        } else {
            setAllAvailableRoutes([]);
        }
    }

    useEffect(() => {
        getAllRoutesData();
    }, []);

    useEffect(() => {
        if (allAvailableRoutes.length > 0 && routes) {
            const initialSelected = allAvailableRoutes
                .filter((item) => routes.includes(item.id))
                .map((item) => ({
                    id: item.id,
                    value: item.routes_name,
                    label: item.routes_name
                }));
            setSelectedOptions(initialSelected);
            setSelectedUserTabs(initialSelected.map(item => item.id));
        }
    }, [allAvailableRoutes, routes]);

    return (
        <div className='w-full h-full absolute top-0 left-0 z-30 flex items-center justify-center bg-modal-overlay bg-opacity-50 '>
            <div
                className={`lg:w-[650px] w-[90%] h-[500px] rounded-lg flex flex-col gap-3 p-3 relative bg-modal-bg`} >
                <span className='absolute top-2 right-2 hover:rotate-180 cursor-pointer duration-300 ease-in-out text-ngo-heading'
                    onClick={onclick}
                >
                    {getIcon('RxCrossCircled', 'Radix Icons', 25, '')}
                </span>
                <h3 className='pt-5 mx-auto text-xl font-bold text-ngo-heading'>Admin Approval</h3>

                {/* User Avatars Section */}
                <div className="flex justify-between items-center pb-4 border-b border-ngo-border">
                    {/* Admin Avatar */}
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-violet-700 rounded-full flex items-center justify-center shadow-lg transform transition-transform duration-300 hover:scale-105">
                        <span className="text-3xl font-bold text-white">{initialname} </span>
                    </div>

                    {/* Assigned Users Avatars */}
                    <div className="flex items-center -space-x-3">
                        <div
                            className="w-10 h-10 rounded-full flex justify-center items-center bg-blue-100 p-1 border-2 border-white shadow-md transform transition-transform duration-300 hover:scale-110"
                        >
                            <span className="text-base font-semibold text-blue-700">
                                ab
                            </span>
                        </div>
                        <div className="w-10 h-10 rounded-full flex justify-center items-center bg-green-100 p-1 border-2 border-white shadow-md transform transition-transform duration-300 hover:scale-110">
                            <span className="text-base font-semibold text-green-700">
                                cd
                            </span>
                        </div>
                    </div>
                </div>

                <div className="w-full flex flex-col md:flex-row justify-between gap-6">
                    <div className="flex-1 min-w-0">
                        <p className="font-semibold text-lg text-ngo-heading mb-3">Assigned User Tabs</p>
                        <div className={`${mode === 'dark' ? 'bg-zinc-800' : 'bg-gray-50'}  border border-ngo-border rounded-lg p-3 h-48 overflow-y-auto custom-scrollbar shadow-inner`}>
                            {selectedOptions.length === 0 ? (
                                <p className="text-ngo-para italic text-sm py-2 px-1">
                                    No tabs assigned yet. Select from the dropdown.
                                </p>
                            ) : (
                                selectedOptions.map((item, index) => (
                                    <div
                                        className={`px-4 py-2 my-1 rounded-md text-ngo-heading text-sm font-medium transition-colors duration-200 ${index % 2 === 0 ? mode === 'dark' ? 'bg-zinc-700' : "bg-blue-100" : mode === 'dark' ? 'bg-gray-700' : "bg-indigo-100"
                                            }`}
                                        key={item.id}
                                    >
                                        {item.label}
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    <div className="flex-1 min-w-0 md:min-w-[20rem]">
                        <p className="font-semibold text-lg text-ngo-heading mb-3">Select Tabs to Assign</p>
                        <div className="relative">
                            <Select
                                options={options}
                                isMulti
                                closeMenuOnSelect={false}
                                hideSelectedOptions={false} // This is crucial for keeping unselected items visible
                                onChange={handleChange}
                                value={selectedOptions}
                                className={`p-1 min-w-[10rem] max-w-[25rem] `}
                                styles={mode === 'dark' ? customstyle() : ''}
                                getOptionLabel={(e) => (
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={selectedOptions.some(
                                                (opt) => opt.id === e.id
                                            )}
                                            className="mr-2"
                                            readOnly
                                        />
                                        {e.label}
                                    </div>
                                )}
                            />
                        </div>
                    </div>
                </div>

                <div className="w-full flex justify-end pt-4 border-t border-ngo-border">
                    <button
                        className="px-8 py-3 uppercase rounded-lg bg-gradient-to-r from-blue-600 via-blue-800 to-violet-900 text-white font-bold tracking-wide shadow-lg hover:shadow-xl transform transition-all duration-300 ease-in-out hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2"
                        onClick={handleclick}
                    >
                        Save Assignments
                    </button>
                </div>
            </div>

            <style>
                {`
                        .custom-scrollbar::-webkit-scrollbar {
                            width: 8px;
                        }
                        .custom-scrollbar::-webkit-scrollbar-track {
                            background: #f1f1f1;
                            border-radius: 10px;
                        }
                        .custom-scrollbar::-webkit-scrollbar-thumb {
                            background: #cbd5e1; /* slate-300 */
                            border-radius: 10px;
                        }
                        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                            background: #94a3b8; /* slate-400 */
                        }
                    `}
            </style>
        </div>
    );
};
export default AssignTabs;