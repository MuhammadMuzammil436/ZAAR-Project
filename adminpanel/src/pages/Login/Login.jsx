import React, { useEffect, useState } from 'react'
import { InputField } from '../../components/InputField'
import Buttons from '../../components/Buttons'
import Loading from '../../components/Loading'

const Login = () => {
    const [LoadingShow, setLoadingShow] = useState(false)
    const [form, setForm] = useState({
        email: "",
        password: "",
    });
    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };
    const handleForm = (e) => {
        e.preventDefault()
        setForm((prev) => ({
            ...prev,
            email: '',
            password: '',
        }));
        setLoadingShow(!LoadingShow)

        setTimeout(() => {
            setLoadingShow(false)
        }, 3000);
    }

    return (
        <>
            {LoadingShow && <Loading />}
            <div className='w-full h-screen flex justify-center items-center'>
                <form onSubmit={handleForm}>
                    <div>
                        <div className='flex flex-col gap-1 justify-center items-center mb-6'>
                            <h1 className='text-4xl font-bold'>Stores</h1>
                            <p className='uppercase text-gray-500 text-sm tracking-wider'>admin panel access</p>
                        </div>
                        <div className='w-100 flex flex-col gap-5 shadow-md border-1 border-gray-200 p-10'>
                            <InputField text='Email' functions={handleChange} name='email' value={form.email} />
                            <InputField text='Password' type="password" value={form.password} functions={handleChange} name='password' children={<a href="" className='float-right text-xs text-gray-500'>Forget?</a>} />
                            <div className='flex gap-1'>
                                <input type="checkbox" className='border-1 border-black' /> <p className='text-xs text-gray-500'>Keep me logged in</p>
                            </div>
                            <Buttons />
                            <div className="w-full h-px bg-gray-200 mt-3"></div>
                            <p className='mt-3 text-center text-xs text-gray-300'>
                                STRICTLY FOR AUTHORIZED PERSONNEL ONLY.
                                ALL ACCESS ATTEMPTS ARE LOGGED.
                            </p>
                        </div>
                        <p className='text-center mt-3 text-gray-400 text-sm'>&#169; 2026 Stores. All Right Reserved</p>
                    </div>
                </form>
            </div>
        </>

    )
}

export default Login