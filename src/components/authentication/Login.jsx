import React, { useState } from 'react'
import CustomAuthHeader from '../custom/CustomAuthHeader'
import CustomAuthInput from '../custom/CustomAuthInput'
import CustomAuthBtn from '../custom/CustomAuthBtn'
import { ApiCall, delayFuncation, getTabNames, showToast } from '../helper/Helper'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { setToken, setUserDetails, setUserRoutes } from '../../redux/tokenSlice'
import CustomLoader from '../custom/CustomLoader'

const Login = () => {
    const naviage = useNavigate();
    const dispatch = useDispatch();
    const location = useLocation();
    const { email } = location.state || {};
    const [loader, setloader] = useState(false);
    const [formData, setformData] = useState({
        email: email ? email : "",
        password: ""
    })
    const [isError, setIsError] = useState(false);

    function handleValidation() {
        const { email, password } = formData;
        return email && password && !isError
    }

    async function LoginApi() {
        setloader(true)
        const header = { "Content-Type": "application/json" };
        const subUri = "/admin/login";
        const body = {
            email: formData.email,
            password: formData.password,
        };
        try {
            const res = await ApiCall(header, subUri, body);

            if (res.status === 200) {
                const message = res?.data?.message;
                const token = res?.data?.result?.token;
                const userDetails = res?.data?.result?.user;
                const routes = res?.data?.result?.routes;
                dispatch(setUserDetails(userDetails));
                dispatch(setToken(token));
                dispatch(setUserRoutes(routes));
                naviage('/', res.data);
                const adminRole = res?.data?.result?.user?.role;
                if (adminRole == "Team" || adminRole == "Support") {
                    const assignedRoutes = res?.data?.result?.routes[0]?.routes;
                    const parsedRoutes = assignedRoutes ? JSON.parse(assignedRoutes) : [0];
                    const firstTab = parsedRoutes[0];
                    const tabName = getTabNames(Number((firstTab)))
                    naviage(`/${tabName?.tabRoute}`);
                } else {
                    naviage("/");
                }

                showToast("success", message);
                delayFuncation(1000, () => {
                    setloader(false);
                });
            }
        } catch (error) {
            delayFuncation(1000, () => {
                showToast("error", error);
                setloader(false);
            });
        } finally {
            setformData({
                email: "",
                password: ""
            })
        }
    }

    function handleSubmit() {
        if (handleValidation()) {
            LoginApi()
        }
    }
    return (
        <div className='w-screen h-screen bg-[#e1e6ff] flex items-center justify-center'>
            {loader && <div className='w-full h-screen absolute top-0 left-0 z-10 bg-[#ffffff93] flex items-center justify-center'>
                <CustomLoader />
            </div>}
            <div className='w-[1050px] h-[610px] rounded-lg shadow-lg bg-cover bg-center flex p-3 sm:p-8'
                style={{ backgroundImage: `url(${require('../../assests/images/coverimg.png')})` }}
            >
                <div className='w-full md:w-1/2 hidden md:flex flex-col items-start gap-8 relative'>
                    <div className='w-full flex flex-col items-center gap-2 '>
                        <div className='w-full flex items-center justify-center gap-2'>
                            <img
                                src={require('../../assests/images/white_logo.png')}
                                alt="logo"
                                className='object-fill w-24'
                            />
                            <p className='text-xl font-black text-white mt-2'>Pray Humanity</p>
                        </div>
                        <p className='text-lg text-white tracking-wider font-bold '>Small change, big difference.</p>
                    </div>
                    <img
                        src={require('../../assests/images/dashboardimg.png')}
                        alt="" className='object-fill w-full'
                    />
                    <img
                        src={require('../../assests/images/aeroplane2.png')}
                        alt=""
                        className='w-60 absolute -bottom-20 -left-40 z-40 hidden md:block'
                    />
                </div>

                <div className='w-full md:w-1/2 flex justify-center md:justify-end relative '>
                    <div className='w-full sm:w-[85%] h-full flex flex-col p-3 py-6 sm:p-6 lg:p-10 bg-white rounded-3xl relative z-20 overflow-hidden'>

                        <img
                            src={require('../../assests/images/logoImage.png')}
                            alt="logo"
                            className='w-24 mx-auto mb-1'
                        />
                        <CustomAuthHeader
                            title="Welcome back!"
                            subtitle="Please Enter your details"
                        />
                        <div className='flex flex-col gap-4'>
                            <CustomAuthInput
                                name="email"
                                type="text"
                                placeholder="Email Address"
                                value={formData.email}
                                setformData={setformData}
                                setIsError={setIsError}
                            />
                            <CustomAuthInput
                                name="password"
                                type="password"
                                placeholder="Enter Password"
                                value={formData.password}
                                setformData={setformData}
                                setIsError={setIsError}
                                handleSubmit={handleSubmit}
                            />
                            <div className='w-full flex items-center justify-end'>
                                <Link to="/forgot" className='text-sm text-zinc-900 text-start pl-2 -mt-1 '>Forgot Password ?</Link >
                            </div>
                            <CustomAuthBtn
                                title="Login Now"
                                onclick={handleSubmit}
                                disabled={!handleValidation()}
                            />
                            <div className='flex items-center gap-1 -mt-1 mx-auto'>
                                <span className='text-sm'>Don't have an account</span>
                                <Link to="/signup" className='text-sm text-[#1660d8] cursor-pointer'>Create account</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Login