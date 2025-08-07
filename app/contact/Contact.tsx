import OurText from '@/components/OurText'
import React from 'react'

export default function Contact() {
  return (
    <div className='px-4 md:px-8 mt-16'>
        <OurText heading={"Delivery"} spans={"Information"} desc={"Check out our newest books arriving weekly with fresh ideas, exciting plots, and vibrant voices"}/>
        <form className="mt-8">

            <div className='mb-8 flex flex-col md:flex-row items-center gap-8'>
                <input type="text" className='w-full outline-none px-4 py-2 rounded-md bg-primary' placeholder='First Name'/>
                <input type="text" className='w-full outline-none px-4 py-2 rounded-md bg-primary' placeholder='Last Name'/>
            </div>

            <div className='mb-8 flex flex-col md:flex-row items-center gap-8'>
                <input type="email" className='w-full outline-none px-4 py-2 rounded-md bg-primary' placeholder='Your Email'/>
                <input type="tel" className='w-full outline-none px-4 py-2 rounded-md bg-primary' placeholder='Your Phone'/>
            </div>
  
            <input type="text" className='mb-8 w-full outline-none px-4 py-2 rounded-md bg-primary' placeholder='Your Street'/>
          
            <div className='mb-8 flex flex-col md:flex-row items-center gap-8'>
                <input type="text" className='w-full outline-none px-4 py-2 rounded-md bg-primary' placeholder='Your City'/>
                <input type="text" className='w-full outline-none px-4 py-2 rounded-md bg-primary' placeholder='Your State'/>
            </div>

            <div className='mb-8 flex flex-col md:flex-row items-center gap-8'>
                <input type="text" className='w-full outline-none px-4 py-2 rounded-md bg-primary' placeholder='Your Zip Code'/>
                <input type="text" className='w-full outline-none px-4 py-2 rounded-md bg-primary' placeholder='Your Country'/>
            </div>

            <button className='cursor-pointer px-4 py-2 rounded-md w-full bg-black text-white'>Add Address</button>

        </form>
    </div>
  )
}
