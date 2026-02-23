import React, { useState } from 'react'
import CustomAuthHeader from '../custom/CustomAuthHeader'
import CustomAuthInput from '../custom/CustomAuthInput'
import CustomAuthBtn from '../custom/CustomAuthBtn'
import { ApiCall, delayFuncation, showToast } from '../helper/Helper'
import { Link, useNavigate } from 'react-router-dom'
import CustomLoader from '../custom/CustomLoader'

const Forgot = () => {
    const navigate = useNavigate();
    const [loader, setloader] = useState(false);
    const [formData, setformData] = useState({
        userId: "",
    })
    const [isError, setIsError] = useState(false);

    function handleValidation() {
        const { userId, password } = formData;
        return userId && password && !isError
    }

    async function ForgotPasswordApi() {
        setloader(true)
        const header = { "Content-Type": "application/json" };
        const subUri = "/admin/forgetAppPassword";
        const body = {
            userid: formData.userId,
        };
        try {
            const res = await ApiCall(header, subUri, body)
            if (res.status === 200) {
                const message = res?.data?.message;
                showToast("success", message);
                navigate('/updatepassword');
            }
        } catch (error) {
            delayFuncation(500, () => {
                showToast("error", error);
                setloader(false);
            });
        } finally {
            delayFuncation(500, () => {
                setloader(false);
            });
            setformData({
                userid: ""
            })
        }
    }


    function handleSubmit() {
        if (handleValidation()) {
            ForgotPasswordApi()
        }
    }
    return (
        <div className='w-screen h-screen bg-[#e1e6ff] flex items-center justify-center'>
            {loader && <div className='w-full h-screen absolute top-0 left-0 z-10 bg-[#ffffff93] flex items-center justify-center'>
                <CustomLoader />
            </div>}
            <div className=' w-[1050px] h-[610px] rounded-lg shadow-lg bg-cover bg-center flex p-3 sm:p-8'
                style={{ backgroundImage: `url(${require('../../assests/images/coverimg.png')})` }}
            >
                <div className='w-full md:w-1/2 hidden md:flex flex-col items-start gap-8 relative'>
                    <div className='w-full flex flex-col items-center gap-2'>
                        <div className='w-full flex items-center justify-center gap-2 pl-8'>
                            <img
                                src={require('../../assests/images/white_logo.png')}
                                alt="logo"
                                className='object-fill w-24 '
                            />
                            <p className='text-xl font-black text-white mt-2'>Pray Humanity</p>
                        </div>
                        <p className='pl-8 text-lg text-white tracking-wider font-bold'>Small change, big difference.</p>
                    </div>
                    <img
                        src={require('../../assests/images/dashboardimg.png')}
                        alt="" className='object-fill w-full '
                    />
                    <img
                        src={require('../../assests/images/aeroplane2.png')}
                        alt=""
                        className='w-60 absolute -bottom-20 -left-40 z-40 hidden md:block'
                    />
                </div>

                <div className='w-full md:w-1/2 flex justify-center md:justify-end'>
                    <div className='w-full sm:w-[85%] h-full flex flex-col p-3 py-6 sm:p-6 lg:p-10 bg-white rounded-3xl'>
                        <img
                            src={require('../../assests/images/logoImage.png')}
                            alt="logo"
                            className='w-24 mx-auto mb-1'
                        />
                        <CustomAuthHeader
                            title="Forgot Password"
                            subtitle="Enter your user Id"
                        />
                        <div className='flex flex-col gap-4'>
                            <CustomAuthInput
                                name="userId"
                                type="text"
                                placeholder="Enter UserId"
                                value={formData.userId}
                                setformData={setformData}
                                setIsError={setIsError}
                                handleSubmit={handleSubmit}
                            />
                            <CustomAuthBtn
                                title="Send OTP"
                                onclick={handleSubmit}
                                disabled={!handleValidation()}
                            />
                            <div className='flex items-center gap-1 -mt-1 mx-auto'>
                                <span className='text-sm'>Back to login </span>
                                <Link to="/login" className='text-sm text-[#1660d8] cursor-pointer'>Login ?</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Forgot
