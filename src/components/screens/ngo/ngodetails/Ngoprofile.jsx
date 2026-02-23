import React, { useEffect, useState } from 'react';
import { FiCheckCircle, FiArrowLeft, FiArrowRight, FiAlertTriangle, FiXCircle } from 'react-icons/fi';
import { editNgoVerifyStatus, getNgoList, updateDeactiveStatus } from '../../../helper/CallApis';
import { CopyValue, fixedAmount, formatDateTimenumber, getIcon, showPopUpImage, showToast } from '../../../helper/Helper';
import ContectInfoBox from './custom/ContectInfoBox';
import DocumentBox from './custom/DocumentBox';
import CustomProfileItemsBox from './custom/CustomProfileItemsBox'
import { useNavigate } from 'react-router-dom';

const NGOProfile = ({ ngoId }) => {
    const navigate = useNavigate();
    const imgUrl = process.env.REACT_APP_ImgURI;
    const [formData, setFormData] = useState({});
    const fetchData = async () => {
        const data = await getNgoList(navigate);
        const filterdata = data.filter((ngo) => ngo.ngo_id === ngoId);
        setFormData(...filterdata);
    }
    useEffect(() => {
        fetchData()
    }, [])
    const [activeCertificate, setActiveCertificate] = useState(0);
    const logoImg = formData.ngo_image ? `${imgUrl}${formData?.ngo_image}` : require('../../../../assests/images/avator.png');
    const certificateLength = formData?.cartificate_img?.length;
    const review = fixedAmount(formData?.review, 1);
    const registrationDate = formatDateTimenumber(formData?.registration_date);
    const contectname = `${formData?.contact_name} ${formData?.designation}`;
    const gstimg = `${imgUrl}${formData?.gst_no}`;
    const pancardimg = `${imgUrl}${formData?.pan_card}`;
    const Certificateactiveimg = `${imgUrl}${formData?.cartificate_img?.[activeCertificate]}`;
    const status = formData?.is_verified;

    const renderRatingStars = (rating) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;

        for (let i = 0; i < fullStars; i++) stars.push(<span key={`full-${i}`} className="text-yellow-400">★</span>);

        if (hasHalfStar) stars.push(<span key="half" className="text-yellow-400">½</span>);

        const emptyStars = 5 - stars.length;
        for (let i = 0; i < emptyStars; i++) stars.push(<span key={`empty-${i}`} className="text-gray-300">★</span>);

        return stars;
    };

    const handleVerificationToggle = async (ngoId, newStatus) => {
        const res = editNgoVerifyStatus(ngoId, newStatus, navigate);
        if (res) setFormData(prev => ({ ...prev, is_verified: newStatus }));
    };

    const handleStatusChange = async (email, status) => {
        const body = { email, status };
        const res = await updateDeactiveStatus(body);
        if (res.success) {
            await showToast('success', res.message)
            await fetchData();
        }
    }

    return (
        <div className='w-full p-4 bg-bg-container min-h-screen'>
            <div className='max-w-6xl mx-auto bg-bg-main rounded-xl shadow-md overflow-hidden'>

                {/* Header Section */}
                <div className='relative p-6 md:p-8 bg-gradient-to-r from-blue-600 to-indigo-700 text-white'>
                    <div className='flex flex-col md:flex-row items-start md:items-center gap-6'>
                        {/* NGO Logo */}
                        <div className='relative group'>
                            <div className='w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white shadow-lg overflow-hidden bg-white'>
                                <img src={logoImg} alt={formData?.ngo_name} className='w-full h-full object-cover' />
                            </div>
                            <div className={`absolute -bottom-2 -right-2 p-2 rounded-full border-4 border-white ${status === 1 ? 'bg-emerald-500' : 'bg-amber-500'} shadow-lg`}>
                                {status ? (
                                    <FiCheckCircle className="h-5 w-5 text-white" />
                                ) : (
                                    <FiAlertTriangle className="h-5 w-5 text-white" />
                                )}
                            </div>
                        </div>

                        {/* NGO Info */}
                        <div className='flex-1'>
                            <div>
                                <h1 className='text-2xl md:text-3xl font-bold mb-1'>{formData?.ngo_name}</h1>
                                <p className='text-lg opacity-90'>{formData?.type}</p>
                            </div>
                            <div className='mt-3 flex flex-wrap gap-2'>
                                <span className='px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm flex items-center gap-1 group relative'>
                                    <span>NGO ID: {formData?.ngo_id}</span>
                                    <span
                                        className='cursor-pointer hover:opacity-80 transition-opacity'
                                        onClick={() => CopyValue(formData.ngo_id)}
                                        title='Copy to clipboard'
                                    >
                                        {getIcon('TbClipboardCopy', 'Tabler Icons', 16, '#fff')}
                                        <span className='absolute -top-7 left-1/2 -translate-x-1/2 bg-gray-700 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap'>
                                            Copy
                                            <span className='absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-gray-700 transform rotate-45'></span>
                                        </span>
                                    </span>
                                </span>
                                <span className='px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm flex items-center'>
                                    {renderRatingStars(review)}
                                    <span className='ml-1'>{review}</span>
                                </span>
                            </div>
                        </div>
                        <div className='md:ml-auto'>
                            <button
                                onClick={() => handleVerificationToggle(formData.ngo_id, status === 1 ? 0 : 1)}
                                className={`px-5 py-2.5 rounded-lg font-semibold flex items-center gap-2 transition-all shadow-md hover:shadow-lg active:scale-[0.98] group relative ${status === 1 ? 'bg-white text-red-600 hover:bg-red-50 border border-red-200' : 'bg-white text-green-600 hover:bg-green-50 border border-green-200'}`}  >
                                {status === 1 ? (
                                    <>
                                        <FiXCircle className="h-5 w-5" />
                                        <span>Unverify NGO</span>
                                    </>
                                ) : (
                                    <>
                                        <FiCheckCircle className="h-5 w-5" />
                                        <span>Verify NGO</span>
                                    </>
                                )}
                                <span className='absolute -top-8 left-1/2 -translate-x-1/2 bg-[#2424248a] text-white text-xs font-medium px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap'>
                                    Click here to {status === 1 ? 'un verify' : 'verify'} ngo
                                    <span className='absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-[#2424248a] transform rotate-45'></span>
                                </span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className='p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8'>
                    {/* Left Column */}
                    <div className='lg:col-span-2 space-y-6'>
                        {/* Impact Metrics */}
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                            <>
                                <CustomProfileItemsBox number={formData?.total_donation} title="Total Collection" />
                                <CustomProfileItemsBox number={review} title="Total Review" />
                            </>
                        </div>

                        {/* Mission Section */}
                        <div className='bg-ngo-bgShade p-5 rounded-lg border border-ngo-border shadow-sm'>
                            <h2 className='text-xl font-bold text-ngo-heading  mb-3'>Our Mission</h2>
                            <p className='text-ngo-para leading-6'>{formData.description} </p>
                        </div>

                        {/* Contact Information */}
                        <div className='bg-ngo-bgShade p-6 rounded-lg border  border-ngo-border shadow-sm'>
                            <h2 className='text-xl font-bold text-ngo-heading  mb-4'>Contact Information</h2>
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                                <ContectInfoBox title='Email' data={formData?.email} textColor='#2563eb' icon='FiMail' ilib='Bootstrap Icons' />
                                <ContectInfoBox title='Phone' data={formData?.phone} textColor='#2563eb' icon='FiPhone' ilib='Bootstrap Icons' />
                                <ContectInfoBox title='Address' data={formData?.address} icon='FiMapPin' ilib='Bootstrap Icons' />
                                <ContectInfoBox title='City' data={formData?.city} icon='PiCity' ilib='Phosphor Icons' />
                                <ContectInfoBox title='State' data={formData.state} icon='BsGeoAlt' ilib='Bootstrap Icons 2' />
                                <ContectInfoBox title='Country' data={formData.country} icon='BsGlobe2' ilib='Bootstrap Icons 2' />
                                <ContectInfoBox title='Contact Person' data={contectname} icon='FiCalendar' ilib='Bootstrap Icons' />
                                <div className='flex items-start gap-4'>
                                    <div className='p-3 bg-blue-100 rounded-full text-blue-600 mt-1'>
                                        {getIcon('RiSwap3Line', 'Remix Icon', 20, '#2563eb')}
                                    </div>
                                    <div className='flex-1'>
                                        <h3 className='font-semibold text-ngo-paraHead text-sm'>Deactive Status</h3>
                                        <a className=' hover:underline capitalize'
                                            style={{ color: 'var(--ngoPara)' }}
                                        >
                                            {formData.block === 1 ? 'Deactive' : 'active'}
                                        </a>
                                    </div>
                                    <span className='text-gray-400 mt-3 -ml-5'>
                                        <label className=" items-center cursor-pointer">
                                            <input
                                                type="checkbox"
                                                name="block"
                                                checked={formData.block}
                                                className="sr-only peer"
                                                onChange={(e) => handleStatusChange(formData.email, formData.block === 1 ? 0 : 1)}
                                            />
                                            <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-rose-300 dark:peer-focus:ring-blue-600 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary dark:peer-checked:bg-primary"></div>
                                        </label>
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Registration Details */}
                        <div className='bg-ngo-bgShade p-6 rounded-lg border border-ngo-border shadow-sm'>
                            <h2 className='text-xl font-bold text-ngo-heading mb-4'>Registration Details</h2>
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                                <ContectInfoBox title='Registration Number' data={formData?.registered_no} icon='FiFileText' ilib='Bootstrap Icons' />
                                <ContectInfoBox title='Registration Date' data={registrationDate} icon='FiCalendar' ilib='Bootstrap Icons' />
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className='lg:col-span-1 space-y-6'>
                        {/* Key Documents */}
                        <div className='bg-ngo-bgShade p-6 rounded-lg border  border-ngo-border shadow-sm'>
                            <h2 className='text-xl font-bold text-ngo-heading  mb-4'>Key Documents</h2>
                            <div className='space-y-3'>
                                <DocumentBox title='GST Document' subtitle='Tax registration document' bgColor='#fee2e2' color='#ef4444' img={gstimg} />
                                <DocumentBox title='PAN Card' subtitle='Permanent Account Number' bgColor='#dbeafe' color='#3b82f6' img={pancardimg} />
                            </div>
                        </div>

                        {/* Certificates Gallery */}
                        <div className='bg-ngo-bgShade p-6 rounded-lg border  border-ngo-border shadow-sm'>
                            <h2 className='text-xl font-bold text-ngo-heading  mb-4'>
                                Certificates ({certificateLength})
                            </h2>
                            <div className='space-y-4'>
                                <div className='relative h-48 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center'>
                                    <img
                                        onClick={() => showPopUpImage(Certificateactiveimg)}
                                        src={Certificateactiveimg} alt={`Certificate ${activeCertificate + 1}`}
                                        className='max-h-full max-w-full object-contain'
                                    />
                                    {certificateLength > 1 && (
                                        <>
                                            <button
                                                onClick={() => setActiveCertificate(prev => (prev === 0 ? certificateLength - 1 : prev - 1))}
                                                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-1 rounded-full"
                                            >
                                                <FiArrowLeft className="h-4 w-4" />
                                            </button>
                                            <button
                                                onClick={() => setActiveCertificate(prev => (prev === certificateLength - 1 ? 0 : prev + 1))}
                                                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-1 rounded-full"
                                            >
                                                <FiArrowRight className="h-4 w-4" />
                                            </button>
                                        </>
                                    )}
                                </div>
                                <div className='flex overflow-x-auto gap-2 pb-2'>
                                    {formData?.cartificate_img?.map((img, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setActiveCertificate(index)}
                                            className={`flex-shrink-0 w-16 h-16 rounded border-2 ${activeCertificate === index ? 'border-blue-500' : ' border-ngo-border'}`}
                                        >
                                            <img src={`${imgUrl}${img}`} alt={`Thumbnail ${index + 1}`} className='w-full h-full object-cover' />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default NGOProfile;