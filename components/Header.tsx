"use client"
import React, { useMemo, useState } from 'react'
import logo from "../public/src/assets/logo.png"
import Image from 'next/image'
import { CiHome , CiShop , CiUser  } from "react-icons/ci";
import { FaBloggerB , FaSearch  , FaBars } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { IoClose } from "react-icons/io5";
import { useBook } from '@/context/BookContext';
import LoginAndRegister from './LoginAndRegister';
import { FaUserCircle } from "react-icons/fa";
import { CiLogout } from "react-icons/ci";






export default function Header() {

    const links = useMemo(()=>(
        [
            {
                label: "Home",
                icon: <CiHome className='text-3xl'/>,
                href: "/"
            },
            {
                label: "Shop",
                icon: <CiShop className='text-3xl'/>,
                 href: "/shop"
            },
            {
                label: "Blog",
                icon: <FaBloggerB className='text-3xl'/>,
                href: "/blog"
            },
            {
                label: "Contact",
                icon: <MdOutlineEmail className='text-3xl'/>,
                href: "/contact"
            },
        ]
    ),[])

    const pathName = usePathname()

    const [myWidth , setMyWidth] = useState(false)
    const [showLogout , setShowLogout] = useState(false)
  

    const router = useRouter()

    const {cart , cartReady , showNav , setShowNav , myRegis , setMyRegis , token , setToken , search , setSearch} = useBook()

  
  return ( 
    <>

       {/* HEADER */}

      <div className='px-4 md:px-8 py-4 w-full flex justify-between items-center '>

        <div onClick={()=> { router.push("/")}} className='cursor-pointer flex items-end'>
            <Image src={logo} width={60} height={40} alt='logo' className='hidden md:block' />
            <span className='relative top-1 text-2xl font-bold text-black'>Zibook<span className='text-secondary'>a.</span></span>
        </div>

         {/* DESKTOP NAV */}

        <div className='hidden lg:flex items-center gap-8 bg-primary rounded-full px-2 py-2 shadow-md'>
            {links.map((item , index)=>{
                return <Link  key={index} href={token !== null ? item.href :  "/"} className={`${pathName === item.href ? "border-[1px] border-gray-50 px-2 py-1 rounded-full bg-white" : ""} flex items-center gap-2`}>
                    <span className='text-lg font-bold transition-all duration-500 hover:text-secondary'>{item.label}</span>
                    <span>{item.icon}</span>
                </Link>
            })}
        </div>

        {/* MOBILE NAV */}

        <div className={`${showNav ? "opacity-100 h-[300px]" : "opacity-0 h-0"} overflow-hidden w-[230px] lg:hidden fixed z-40 p-5 flex flex-col justify-between items-start bg-white top-[92px] right-[32px] shadow-md rounded-md transition-all duration-700`}>
                {links.map((item , index)=>{
                return <Link  onClick={() => { setShowNav(false);}} key={index} href={token !== null ? item.href :  "/"} className={`${pathName === item.href ? "border-[1px] border-gray-50 px-2 py-1 rounded-full bg-white" : ""} flex items-start gap-2`}>
                    <span className='text-lg font-bold transition-all duration-500 hover:text-secondary'>{item.label}</span>
                    <span>{item.icon}</span>
                </Link>
            })}
        </div>

        <div className='flex items-center gap-2 md:gap-8'>

            <div onClick={()=>{
                setShowNav(!showNav)
            }} className="lg:hidden cursor-pointer">
                {showNav ? <IoClose className="text-2xl"/> :  <FaBars className="text-2xl"/>}
            </div>

            <div className='relative hidden xl:block'>
                <div onClick={()=>{
                    setMyWidth(!myWidth)
                }} className='cursor-pointer absolute top-[50%] translate-y-[-50%] right-1 bg-primary w-12 h-12 rounded-full flex items-center justify-center'>
                    <FaSearch  className='text-2xl'/>
                </div> 
                <input value={search} onChange={(e)=>{ router.push("/shop"); setSearch(e.target.value)}} className={`${myWidth ? " opacity-100 w-[300px]" : "w-0 opacity-0"} border-gray-50  border-[1px] transition-all duration-500 px-2 py-3.5 rounded-full`} placeholder='Search book...'/>
            </div>

             {cartReady ?  <div onClick={()=>{if (!token){ router.push("/")}else{ router.push("/cart")}; setShowNav(false)}} className='cursor-pointer relative'>
                <span className='text-xl font-bold'>cart</span>
                <span className='text-base font-semibold text-white absolute -top-6 right-0 bg-secondary w-7 h-7 rounded-full flex items-center justify-center'>{Object.values(cart).reduce((acc, curr) => acc + curr, 0)}</span>
            </div> : <div className="text-center text-lg">Loading cart...</div>}

            {token ? <div onClick={()=>setShowLogout(!showLogout)} className="cursor-pointer flex items-center gap-2 bg-primary transition-all duration-500 hover:bg-transparent px-2 py-2 rounded-full">
                <span className='text-lg font-bold'>User</span>
                <FaUserCircle className='text-3xl'/>
            </div> :   <div onClick={()=> setMyRegis(true)} className="cursor-pointer flex items-center gap-2 bg-primary transition-all duration-500 hover:bg-transparent px-2 py-2 rounded-full">
                <span className='text-lg font-bold'>Login</span>
                <CiUser className='text-3xl'/>
            </div>}
            {showLogout &&    <div onClick={()=>{setToken(null); setShowLogout(false); localStorage.removeItem("token")}} className='cursor-pointer fixed z-50 top-[92px] right-[32px] w-[100px] h-[80px] bg-white rounded-md shadow-md flex flex-col justify-center items-center'>
                <span className='text-lg font-bold'>Log out</span> 
                <CiLogout className='text-3xl'/>
            </div>}
         
        </div>

    </div>

     {/* LOGINANDREGISTER */}

     {myRegis && <LoginAndRegister />}

    </>
  
  )
}
