import React, { useState } from 'react'
import CustomAuthHeader from '../custom/CustomAuthHeader'
import CustomAuthInput from '../custom/CustomAuthInput'
import CustomAuthBtn from '../custom/CustomAuthBtn'
import { ApiCall, delayFuncation, showToast } from '../helper/Helper'
import { Link, useNavigate } from 'react-router-dom'
import CustomLoader from '../custom/CustomLoader'

const Login = () => {
    const navigate = useNavigate();
    const [loader, setloader] = useState(false);
    const [formData, setformData] = useState({
        fullname: "",
        email: "",
        password: "",
        role: "",
        confirmPassword: ""
    })
    const [isError, setIsError] = useState(false);

    function handleValidation() {
        const { fullname, email, password, role } = formData;
        return fullname && email && password && role && !isError
    }

    async function SignApi() {
        setloader(true)
        const header = { "Content-Type": "application/json" };
        const subUri = "/admin/register";
        const body = {
            name: formData.fullname,
            email: formData.email,
            password: formData.password,
            role: formData.role,
        };
        try {
            const res = await ApiCall(header, subUri, body);
            if (res.status === 200) {
                const message = res?.data?.message;
                if (res.data.message === "Registered successfully") {
                    showToast("success", message);
                    navigate("/login", { state: { email: formData?.email } });
                }
            }
        } catch (error) {
            delayFuncation(500, async () => {
                await showToast("success", error);
                setloader(false);
            });
        } finally {
            setformData({
                fullname: "",
                email: "",
                password: "",
                confirmPassword: '',
                role: ''
            })
            delayFuncation(500, () => {
                setloader(false);
            });
        }
    }

    function handleSubmit() {
        if (handleValidation()) {
            SignApi()
        }
    }
    const adminrole = ["Select-Admin-Role", "Team", "Support"];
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
                            title="Create an account"
                            subtitle="Please Enter your details"
                        />
                        <div className='flex flex-col gap-3.5'>
                            <CustomAuthInput
                                name="fullname"
                                type="text"
                                placeholder="Enter Full Name"
                                value={formData.fullname}
                                setformData={setformData}
                                setIsError={setIsError}
                            />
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
                            <div className="flex md:justify-end justify-end items-center -mt-1">
                                <div className='p-0.5 pr-2 border border-zinc-300 rounded-xl'>
                                    <select
                                        name="role"
                                        id="role"
                                        className={`w-full p-[9px] rounded-xl outline-none bg-white text-sm placeholder:text-sm duration-200 ease-out ${formData.role === '' ? 'text-zinc-500' : ''}`}
                                        onChange={(e) =>
                                            setformData({ ...formData, role: e.target.value })
                                        }
                                    >
                                        {adminrole.map((item, index) => (
                                            <option
                                                key={index}
                                                value={item}
                                                disabled={index === 0}
                                                selected={index === 0}
                                            >
                                                {item}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <CustomAuthBtn
                                title="Create Account"
                                onclick={handleSubmit}
                                disabled={!handleValidation()}
                            />
                            <div className='flex items-center gap-1 -mt-1 mx-auto'>
                                <span className='text-sm'>Already have an account</span>
                                <Link to="/login" className='text-sm text-[#1660d8] cursor-pointer'>Login ?</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login