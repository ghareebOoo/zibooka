import React from 'react'
import OurText from './OurText'
import { RiSecurePaymentLine, RiSoundModuleLine } from 'react-icons/ri'
import { FaUsersLine } from 'react-icons/fa6'
import { TbLocation } from 'react-icons/tb'
export default function AboutUs() {
  return (
    <div className='px-4 md:px-8 mt-16'>

        <div className='flex flex-col lg:flex-row gap-8'>

            <div className='py-20 w-full xl:max-w-[70%] bg-gradient-to-l from-tertiary/40'>
                <h2 className='text-2xl font-bold'>Our Journey So Far</h2>
                <p className='mt-5 text-gray-50 text-base font-normal'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio cupiditate magni quasi earum unde, corrupti quidem illum ea laborum vel tempora dignissimos aspernatur iusto doloribus, totam blanditiis commodi!</p>
                <div className='mt-8 flex items-center gap-8'>

                    <div className='flex flex-col justify-center items-center'>
                        <span className='text-[26px] md:text-3xl font-semibold'>15k+</span>
                        <p className='text-[12px] sm:text-base md:text-lg font-semibold text-gray-50'>Happy clients</p>
                    </div>

                    <div className='flex flex-col justify-center items-center'>
                        <span className='text-[26px] md:text-3xl font-semibold'>29k+</span>
                        <p className='text-[12px] sm:text-base md:text-lg font-semibold text-gray-50'>Books stock</p>
                    </div>

                    <div className='flex flex-col justify-center items-center'>
                        <span className='text-[26px] md:text-3xl font-semibold'>45k+</span>
                        <p className='text-[12px] sm:text-base md:text-lg font-semibold text-gray-50'>Total Sales</p>
                    </div>

                </div>
            </div>

            <div className='w-full xl:max-w-[30%] flex flex-col items-start lg:items-center justify-center'>
                <div className=''>
                    <OurText heading={"About"} spans={"Us"} />

                    <div className='mt-5 flex flex-col items-start w-full gap-4'>

                        <div className='flex items-center gap-2'>
                            <RiSecurePaymentLine className='text-2xl'/>
                            <div>
                                <h3 className='text-lg font-bold'>Fast & Secure</h3>
                                <p className="text-base font-semibold text-gray-50">Optimized performance</p>
                            </div>
                        </div>

                        <div className='flex items-center gap-2'>
                            <RiSoundModuleLine className='text-2xl'/>
                            <div>
                                <h3 className='text-lg font-bold'>Advanced Filtering</h3>
                                <p className="text-base font-semibold text-gray-50">Find items quickly</p>
                            </div>
                        </div>

                        <div className='flex items-center gap-2'>
                            <FaUsersLine className='text-2xl'/>
                            <div>
                                <h3 className='text-lg font-bold'>User Reviews</h3>
                                <p className="text-base font-semibold text-gray-50">Ratings & feedback</p>
                            </div>
                    </div>

                    <div className='flex items-center gap-2'>
                        <TbLocation className='text-2xl'/>
                        <div>
                            <h3 className='text-lg font-bold'>Order Tracking</h3>
                            <p className="text-base font-semibold text-gray-50">Live order status</p>
                        </div>
                    </div>

                    </div>
                </div>
            </div>

        </div>

    </div>
  )
}









