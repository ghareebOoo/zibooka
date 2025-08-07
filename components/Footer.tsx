"use client"
import React from 'react'
import logo from "../public/src/assets/logo.png"
import Image from 'next/image'
import { useRouter } from 'next/navigation'

export default function Footer() {
    const router = useRouter()
  return (
    <div className='mt-16 py-20 bg-gradient-to-l from-primary via-white'>

        <div className='px-4 md:px-8 flex flex-col lg:flex-row gap-8'>

            <div className='w-full'>
                <div onClick={()=> { router.push("/")}} className='cursor-pointer flex items-end'>
                    <Image src={logo} width={60} height={40} alt='logo' className='hidden md:block' />
                    <span className='relative top-1 text-2xl font-bold text-black'>Zibook<span className='text-secondary'>a.</span></span>
                </div>
                <p className='mt-5 text-base font-medium text-gray-50 max-w-[470px]'>Discover stylish clothing and shoes online, crafted for comfort and quality. Shop fashion-forward designs that elevate your look and fit every lifestyle.</p>
            </div>
            <div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>

                <div className='w-full'>
                    <h2 className='text-xl font-bold'>Quick Links</h2>
                    <div className='mt-8 flex flex-col gap-2'>
                        <p className='cursor-pointer text-base font-medium duration-500 transition-all hover:underline'>Home</p>
                        <p className='cursor-pointer text-base font-medium duration-500 transition-all hover:underline'>Best Sellers</p>
                        <p className='cursor-pointer text-base font-medium duration-500 transition-all hover:underline'>Offers & Deals</p>
                        <p className='cursor-pointer text-base font-medium duration-500 transition-all hover:underline'>Contact Us</p>
                        <p className='cursor-pointer text-base font-medium duration-500 transition-all hover:underline'>FAQs</p>
                    </div>
                </div>

                <div className='w-full'>
                    <h2 className='text-xl font-bold'>Need Help?</h2>
                    <div className='mt-8 flex flex-col gap-2'>
                        <p className='cursor-pointer text-base font-medium duration-500 transition-all hover:underline'>Delivery Information</p>
                        <p className='cursor-pointer text-base font-medium duration-500 transition-all hover:underline'>Return & Refund Policy</p>
                        <p className='cursor-pointer text-base font-medium duration-500 transition-all hover:underline'>Payment Methods</p>
                        <p className='cursor-pointer text-base font-medium duration-500 transition-all hover:underline'>Track your Order</p>
                        <p className='cursor-pointer text-base font-medium duration-500 transition-all hover:underline'>Contact Us</p>
                    </div>
                </div>

                <div className='w-full'>
                    <h2 className='text-xl font-bold'>Follow Us</h2>
                    <div className='mt-8 flex flex-col gap-2'>
                        <p className='cursor-pointer text-base font-medium duration-500 transition-all hover:underline'>Instagram</p>
                        <p className='cursor-pointer text-base font-medium duration-500 transition-all hover:underline'>Twitter</p>
                        <p className='cursor-pointer text-base font-medium duration-500 transition-all hover:underline'>Facebook</p>
                        <p className='cursor-pointer text-base font-medium duration-500 transition-all hover:underline'>YouTube</p>
                    </div>
                </div>

            </div>
        </div>
         
        <div className='mt-10 w-full h-[1px] bg-gray-50'></div>
        <p className='mt-3 text-center text-gray-50 font-semibold'>Copyright 2025 © CodeAtUsman All Right Reserved.</p>
    </div>
  )
}
