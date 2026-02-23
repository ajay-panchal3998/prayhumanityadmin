import React, { useEffect, useState } from 'react'
import { getIcon } from '../helper/Helper'


const CustomAuthInput = ({
    type = 'text',
    name,
    value,
    placeholder,
    setformData,
    confirmPassword,
    setIsError,
    handleSubmit
}) => {
    const [isPasswordVisiable, setisPasswordVisiable] = useState(false);
    const [error, seterror] = useState('');
    const [showError, setShowError] = useState(false);

    function validateField(field, value) {
        let errorMessage = "";
        let isError = false;
        if (!value) {
            seterror("");
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const userNameRegex = /^[a-zA-Z\s]{3,30}(['][a-zA-Z]+)*$/;
        const useridRegex = /^.{3,30}$/;
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

        switch (field) {
            case 'fullname':
                if (!userNameRegex.test(value)) {
                    errorMessage = "FullName must be 3 to 30 characters long*";
                    isError = true;
                }
                break;
            case 'email':
                if (!emailRegex.test(value)) {
                    errorMessage = "Invalid email format*";
                    isError = true;
                }
                break;
            case 'userId':
                if (!useridRegex.test(value)) {
                    errorMessage = "UserId must be 3 to 30 char long*";
                    isError = true;
                }
                break;
            case 'password':
            case 'currentPassword':
                if (!passwordRegex.test(value)) {
                    errorMessage = "Please strengthen your password*";
                    isError = true;
                }
                break;
            case 'confirmpassword':
                if (value !== confirmPassword) {
                    errorMessage = "Confirm password not match*";
                    isError = true;
                }
                break;
            default:
                break;
        }
        seterror(errorMessage);
        setIsError(isError)
    }

    function handleChange(e) {
        const { name, value } = e.target;
        const trimValue = value.trim();
        setformData((prevData) => ({
            ...prevData,
            [name]: trimValue
        }))
        validateField(name, trimValue)
    }

    const handleKeyPress = (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            handleSubmit();
        }
    };

    useEffect(() => {
        let timer;
        if (error) {
            timer = setTimeout(() => {
                setShowError(true);
            }, 400);
        } else {
            setShowError(false);
        }

        return () => clearTimeout(timer);
    }, [error]);
    return (
        <div className='w-full relative mb-2 mx-auto'>
            <div className="relative w-full">
                <input
                    className="w-full p-2.5 pl-3 rounded-xl outline-none text-sm border border-zinc-300 duration-200 ease-out peer"
                    type={type === 'password' ? (!isPasswordVisiable ? 'text' : 'password') : type}
                    name={name}
                    value={value}
                    onChange={handleChange}
                    placeholder=" "
                    {...(handleSubmit && { onKeyPress: handleKeyPress })}
                />
                <label
                    className="absolute left-3 top-0 text-[13px] text-zinc-500 transition-all duration-200 ease-out bg-white px-1 -translate-y-1/2 peer-placeholder-shown:text-md peer-placeholder-shown:top-2.5 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:bg-transparent peer-placeholder-shown:px-0 peer-focus:top-0 peer-focus:text-xs peer-focus:bg-white peer-focus:px-1 peer-focus:-translate-y-1/2 pointer-events-none"
                >
                    {placeholder}
                </label>
            </div>

            {
                value?.length > 0 && !error && <span className={`absolute ${type === 'password' ? 'top-11' : 'top-3'}  right-3 text-[#4285f4]`} >
                    {getIcon('FaCheckCircle', 'Font Awesome 5', 16, '')}
                </span>
            }

            {type === 'password' &&
                <button className={`absolute top-3 right-3 cursor-pointer`}
                    onClick={() => setisPasswordVisiable((prev) => !prev)}
                >
                    {getIcon(isPasswordVisiable ? 'VscEye' : 'VscEyeClosed', 'vscIcons', 16)}
                </button>
            }
            {error && (
                <p
                    className={` text-red-500 text-sm right-0 absolute transition-all duration-300 ease-out 
                        ${showError ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
                    `}
                >
                    {error}
                </p>
            )}

        </div>
    )
}

export default CustomAuthInput