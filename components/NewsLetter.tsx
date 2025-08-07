import React from 'react'
import { FaFacebookF , FaInstagram , FaDribbble  } from "react-icons/fa";

export default function NewsLetter() {
  return (
    <div className='px-4 md:px-8 mt-16'>
        <div className='w-full flex items-center justify-between flex-wrap gap-5'>

            <div className=''>
                <h2 className='text-2xl font-bold'>Subscribe newsletter</h2>
                <p className='text-base font-semibold text-gray-50'>Get latest information on Events, Sales & Offers.</p>
            </div> 

            <form className='flex items-center'>
                <input type='text' className='flex-grow w-full max-w-[60%] md:max-w-[70%] bg-primary h-[50px] outline-none px-4' placeholder='Email Address'/>
                <button type='submit' className='cursor-pointer text-base w-full max-w-[40%] md:max-w-[30%] text-white font-semibold h-[50px] px-8 bg-secondary'>Submit</button>
            </form>

            <div className='flex items-center gap-8'>

                <div className="cursor-pointer w-12 h-12 rounded-full bg-transparent flex items-center justify-center transition-all duration-500 hover:bg-secondary hover:text-white">
                    <FaFacebookF className='text-2xl'/>
                </div>

                <div className="cursor-pointer w-12 h-12 rounded-full bg-transparent flex items-center justify-center transition-all duration-500 hover:bg-secondary hover:text-white">
                    <FaInstagram className='text-2xl'/>
                </div>
                <div className="cursor-pointer w-12 h-12 rounded-full bg-transparent flex items-center justify-center transition-all duration-500 hover:bg-secondary hover:text-white">
                    <FaDribbble className='text-2xl'/>
                </div>

            </div>

        </div>
    </div>
  )
}
