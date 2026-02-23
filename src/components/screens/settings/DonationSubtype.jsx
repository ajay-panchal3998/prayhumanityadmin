import React, { useEffect, useState } from 'react';
import { get_donation_subtype, updateDonationSubtype } from '../../helper/CallApis';
import CustomHeading from '../../custom/CustomHeading';
import { useDispatch, useSelector } from 'react-redux';
import { setTitle } from '../../../redux/themeSlice';
import { showToast } from '../../helper/Helper';
import CustomSubmitbtn from '../../custom/CustomSubmitbtn';

const SocialAccounts = ({ navigate }) => {
    const dispatch = useDispatch();
    const [isStateChange, setIsStateChange] = useState(false);
    const [donationTypes, setDonationTypes] = useState([]);
    const [newSubtype, setNewSubtype] = useState({});
    const mode = useSelector((state) => state.Theme.themeMode);

    const fetchData = async () => {
        try {
            const fetchedTypes = await get_donation_subtype(navigate);
            if (fetchedTypes && Array.isArray(fetchedTypes)) {
                const parsedTypes = fetchedTypes.map(type => ({
                    ...type,
                    sub_type: JSON.parse(type.sub_type.replace(/'/g, '"'))
                }));
                setDonationTypes(parsedTypes);
            }
        } catch (error) {
            console.error("Error fetching donation limits:", error);
        }
    };

    const handleAddSubtype = (typeId) => {
        const subtypeToAdd = newSubtype[typeId];
        if (subtypeToAdd && subtypeToAdd.trim() !== '') {
            const updatedTypes = donationTypes.map(type => {
                if (type.id === typeId) {
                    return { ...type, sub_type: [...type.sub_type, subtypeToAdd] };
                }
                return type;
            });
            setDonationTypes(updatedTypes);
            setNewSubtype({ ...newSubtype, [typeId]: '' });
            setIsStateChange(true);
        }
    };

    const handleRemoveSubtype = (typeId, subIndex) => {
        const updatedTypes = donationTypes.map(type => {
            if (type.id === typeId) {
                const newSubtypes = type.sub_type.filter((_, index) => index !== subIndex);
                return { ...type, sub_type: newSubtypes };
            }
            return type;
        });
        setDonationTypes(updatedTypes);
        setIsStateChange(true);
    };

    const handleSubmit = async () => {
        const payload = donationTypes.map(type => ({
            id: type.id,
            type: type.type,
            sub_type: JSON.stringify(type.sub_type)
        }));

        try {
            const res = await updateDonationSubtype(payload);
            if (res.success) {
                showToast('success', res.message);
                setIsStateChange(false);
            } else {
                showToast('error', res.message);
            }
        } catch (error) {
            console.error("Error updating donation limits:", error);
            showToast('error', 'An error occurred while updating.');
        }
    };

    useEffect(() => {
        dispatch(setTitle({ title: "Settings", subTitle: "Donation Subtype" }));
        fetchData();
    }, []);

    return (
        <div className='bg-bg-container w-full  md:px-7 md:py-5'>
            <CustomHeading title={`Donation Subtype`} />
            <div className='w-full p-3 rounded-xl bg-shade'>
                <div className='lg:p-5 p-2 bg-bg-container'>
                    <div className="grid grid-cols-1 gap-y-4">
                        {donationTypes.map((donation) => (
                            <div key={donation.id} className="md:p-4 p-2 bg-shade rounded-lg shadow-md">
                                <h2 className="text-xl font-bold text-text capitalize mb-2">
                                    {donation.type}
                                </h2>
                                <div className="flex flex-wrap gap-2 mb-3">
                                    {donation.sub_type.map((sub, subIndex) => (
                                        <div
                                            key={subIndex}
                                            className="md:px-4 px-2 md:py-2 py-1 bg-blue-500 text-white rounded-full text-sm font-medium flex items-center gap-2"
                                        >
                                            {sub}
                                            <button
                                                className="bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs"
                                                onClick={() => handleRemoveSubtype(donation.id, subIndex)}
                                            >
                                                &times;
                                            </button>
                                        </div>
                                    ))}
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    <input
                                        type="text"
                                        placeholder={`Add new subtype for ${donation.type}`}
                                        value={newSubtype[donation.id] || ''}
                                        onChange={(e) => setNewSubtype({ ...newSubtype, [donation.id]: e.target.value })}
                                        className={`flex-grow md:px-3 px-2 md:py-2 py-1 mr-1 bg-bg-container rounded-lg ${mode === 'dark' ? 'bg-gray-800 shadow-inner text-white' : 'bg-gray-100 shadow-inner text-gray-800'}`}
                                    />
                                    <button
                                        className="md:px-4 px-2.5 md:py-2 py-1 bg-blue-500 text-white rounded-md"
                                        onClick={() => handleAddSubtype(donation.id)}
                                    >
                                        Add
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className='flex justify-end '>
                        <CustomSubmitbtn
                            title='Update'
                            onclick={handleSubmit}
                            disabled={!isStateChange}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SocialAccounts;