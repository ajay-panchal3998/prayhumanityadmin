import React, { useEffect, useState } from 'react';
import CustomInputBox from '../../custom/CustomInputBox';
import CustomSubmitbtn from '../../custom/CustomSubmitbtn';
import inputFields from '../../../assests/utils/SocialInputField.json';
import { getDonationLimitApi, updateDonationLimit } from '../../helper/CallApis';
import CustomHeading from '../../custom/CustomHeading';
import { useDispatch } from 'react-redux';
import { setTitle } from '../../../redux/themeSlice';
import { showToast } from '../../helper/Helper';

const SocialAccounts = ({ navigate }) => {
    const dispatch = useDispatch();
    const [isStateChange, setIsStateChange] = useState(false);
    const [formData, setFormData] = useState({});

    const fetchData = async () => {
        try {
            const donationLimits = await getDonationLimitApi(navigate);
            if (donationLimits && Array.isArray(donationLimits)) {
                const transformedData = donationLimits.reduce((acc, current) => {
                    if (current && current.type && typeof current.limit_quantity !== 'undefined') {
                        acc[current.type] = current.limit_quantity;
                    }
                    return acc;
                }, {});
                setFormData(transformedData);
            }
        } catch (error) {
            console.error("Error fetching donation limits:", error);
        }
    };
    console.log(formData, 'formdata000')
    const handleSubmit = async () => {
        const res = await updateDonationLimit(formData);
        if (res.success) showToast('success', res.message)
    };

    useEffect(() => {
        dispatch(setTitle({ title: "Settings", subTitle: "Donation Limit" }));
        fetchData();
    }, []);

    return (
        <div className='bg-bg-container w-full h-full md:px-7 md:py-5'>
            <CustomHeading title={`Donation Limit`} />
            <div className='w-full p-3 rounded-xl bg-shade'>
                <div className='lg:p-10 p-4 bg-bg-container'>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-[2%] gap-y-5">
                        {inputFields.map((field, index) => (
                            <CustomInputBox
                                key={index}
                                title={field.title}
                                iconName={field.iconName}
                                iconLib={field.iconLib}
                                name={field.name}
                                type="number"
                                placeholder={field.placeholder}
                                value={formData[field.name] || ""}
                                setformData={setFormData}
                                setIsStateChange={setIsStateChange}
                            />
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