"use client"
import { useBook } from '@/context/BookContext'
import axios from 'axios'
import { useFormik } from 'formik'
import React, { useState } from 'react'
import * as yup from "yup"
import toast from "react-hot-toast";




type regis = {
    name: string;
    email: string;
    phone: string;
    password: string;
    rePassword: string;
}

type log = {
    email: string;
    password: string;
}
export default function LoginAndRegister() {
    const {setMyRegis , setToken} = useBook()
    const [showLogin , setShowLogin] = useState(false)
    const [errorMsg , setErrorMsg] = useState(null)

    

    const  handelRegister = async  (values:regis)=>{
        let id
        toast.loading("trying to create account")
        try{
            const options = {
            url: "https://ecommerce.routemisr.com/api/v1/auth/signup",
            method:"POST",
            data: {
                name: values.name,
                email: values.email,
                phone: values.phone,
                password: values.password,
                rePassword: values.rePassword,
            }
        }
        const {data} = await axios.request(options)
        console.log(data)
        toast.dismiss(id)
        if(data.message === "success"){
            toast.success("created accounat successfully")
            setShowLogin(!showLogin)
        }
        }catch(error:any){
            toast.dismiss(id)
            setErrorMsg(error.response.data.message)
            console.log("❌ Register failed:", error);
        }
    }

    const validationRegis = yup.object({
        name: yup.string().required("name is required").min(3,"must be at least 3 characters"),
        email: yup.string().required("email is required").email("it's not valid"),
        phone: yup.string().required("phone is required").matches(/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/, "Invalid phone number forma"),
        password: yup.string().required("password is required").matches(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/, "Minimum eight characters, at least one upper case English letter, one lower case English letter, one number and one special character"),
        rePassword: yup.string().required("rePassword is required").oneOf([yup.ref("password")],"password and repassword must be the same"),
    })

    
    const registerFormik = useFormik<regis>({
        initialValues:{
            name: "",
            email: "",
            phone: "",
            password: "",
            rePassword: "",
        },
        onSubmit: handelRegister ,
        validationSchema: validationRegis
    })

    const  handelLogin = async  (values:log)=>{
        let id
        toast.loading("trying to login")
        try{
            const options = {
            url: "https://ecommerce.routemisr.com/api/v1/auth/signin",
            method:"POST",
            data: {
                email: values.email,
                password: values.password,
            }
        }
        const {data} = await axios.request(options)
        console.log(data)
        toast.dismiss(id)
        if(data.message === "success"){
            localStorage.setItem("token" , data.token)
            setToken(data.token)
            toast.success("login successfully")
            setMyRegis(false)
        }
        }catch(error:any){
            toast.dismiss(id)
            setErrorMsg(error.response.data.message)
            console.log("❌ Register failed:", error);
        }
    }

 

    const validationLog = yup.object({
        email: yup.string().required("email is required").email("it's not valid"),
        password: yup.string().required("password is required"),
    })


    const loginFormik = useFormik<log>({
        initialValues:{
            email: "",
            password:""
        },
        onSubmit: handelLogin ,
        validationSchema: validationLog
    })


  return (
    <>
    <div onClick={()=> setMyRegis(false)} className='cursor-pointer w-full h-screen fixed z-30 bg-black/80 top-0'>
        <div onClick={(e)=> e.stopPropagation() } className={`p-5 cursor-pointer rounded-md absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] w-[300px] h-auto bg-white`}>
            <h2 className='text-center font-bold text-xl'><span className='text-secondary'>User</span> {showLogin ? "Login" : "Register"}</h2>

            {!showLogin && <form onSubmit={registerFormik.handleSubmit} className='mt-2'>
                <div>
                    <label className='text-base font-semibold text-gray-50'>Name</label>
                    <input type='text' name="name" value={registerFormik.values.name} onBlur={registerFormik.handleBlur} onChange={registerFormik.handleChange}  className='w-full h-[35px] rounded-md px-2 bg-white border-[1px] border-gray-50 outline-none' placeholder='Type Here...'/>
                    {registerFormik.errors.name && registerFormik.touched.name && <div className='text-red-500'>*{registerFormik.errors.name}</div>}
                </div>
                <div className='mt-2'>
                    <label className='text-base font-semibold text-gray-50'>Email</label>
                    <input type='email' name="email" value={registerFormik.values.email} onBlur={registerFormik.handleBlur} onChange={registerFormik.handleChange}  className='w-full h-[35px] rounded-md px-2 bg-white border-[1px] border-gray-50 outline-none' placeholder='Type Here...'/>
                    {errorMsg ? <div className="text-red-800">*{errorMsg}</div>:""}
                    {registerFormik.errors.email && registerFormik.touched.email && <div className='text-red-500'>*{registerFormik.errors.email}</div>}
                </div>
                <div className='mt-2'>
                    <label className='text-base font-semibold text-gray-50'>Phone</label>
                    <input type='tel' name="phone" value={registerFormik.values.phone} onBlur={registerFormik.handleBlur} onChange={registerFormik.handleChange} className='w-full h-[35px] rounded-md px-2 bg-white border-[1px] border-gray-50 outline-none' placeholder='Type Here...'/>
                    {registerFormik.errors.phone && registerFormik.touched.phone && <div className='text-red-500'>*{registerFormik.errors.phone}</div>}
                </div>
                <div className='mt-2'>
                    <label className='text-base font-semibold text-gray-50'>Password</label>
                    <input type='password' name="password" value={registerFormik.values.password} onBlur={registerFormik.handleBlur} onChange={registerFormik.handleChange} className='w-full h-[35px] rounded-md px-2 bg-white border-[1px] border-gray-50 outline-none' placeholder='Type Here...'/>
                    {registerFormik.errors.password && registerFormik.touched.password && <div className='text-red-500'>*{registerFormik.errors.password}</div>}
                </div>
                <div className='mt-2'>
                    <label className='text-base font-semibold text-gray-50'>RePassowrd</label>
                    <input type='password' name="rePassword" value={registerFormik.values.rePassword} onBlur={registerFormik.handleBlur} onChange={registerFormik.handleChange} className='w-full h-[35px] rounded-md px-2 bg-white border-[1px] border-gray-50 outline-none' placeholder='Type Here...'/>
                    {registerFormik.errors.rePassword && registerFormik.touched.rePassword && <div className='text-red-500'>*{registerFormik.errors.rePassword}</div>}
                </div>
                <button onClick={(e)=>{ e.preventDefault(); setShowLogin(true)}} className='mt-3 cursor-pointer text-base text-gray-50 font-semibold'>Already have account? <span className='text-secondary'>click here</span></button>
                <button type='submit' className='mt-5 w-full h-[35px] bg-secondary text-white cursor-pointer rounded-md'>Create Account</button>
            </form>}

             {showLogin && <form onSubmit={loginFormik.handleSubmit} className='mt-2'>
                <div className='mt-2'>
                    <label className='text-base font-semibold text-gray-50'>Email</label>
                    <input type='email' name="email" value={loginFormik.values.email} onBlur={loginFormik.handleBlur} onChange={loginFormik.handleChange}  className='w-full h-[35px] rounded-md px-2 bg-white border-[1px] border-gray-50 outline-none' placeholder='Type Here...'/>
                    {loginFormik.errors.email && loginFormik.touched.email && <div className='text-red-500'>*{loginFormik.errors.email}</div>}
                </div>
                <div className='mt-2'>
                    <label className='text-base font-semibold text-gray-50'>Password</label>
                    <input type='password' name="password" value={loginFormik.values.password}  onBlur={loginFormik.handleBlur} onChange={loginFormik.handleChange} className='w-full h-[35px] rounded-md px-2 bg-white border-[1px] border-gray-50 outline-none' placeholder='Type Here...'/>
                    {loginFormik.errors.password && loginFormik.touched.password && <div className='text-red-500'>*{loginFormik.errors.password}</div>}
                </div>
                {errorMsg ? <div className="text-red-800">*{errorMsg}</div>:""}
                <button onClick={(e)=>{ e.preventDefault(); setShowLogin(false)}} className='mt-3 cursor-pointer text-base text-gray-50 font-semibold'>Create an account? <span className='text-secondary'>click here</span></button>
                <button type='submit' className='mt-5 w-full h-[35px] bg-secondary text-white cursor-pointer rounded-md'>Login</button>
            </form>}
        </div>
    </div>
    </>
  )
}
