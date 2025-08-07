import React from 'react'
import OurText from './OurText'
import Image from 'next/image'
import book22 from "../public/src/assets/book_22.png"
import { TbShoppingBagPlus } from "react-icons/tb";
export default function Features() {
  return (
    <div className='px-4 md:px-8 mt-16 bg-primary'>
      
        <div className="flex w-full justify-between py-20">

            <div className='flex-1'>

                <div className=''>
                    <OurText heading={"Featured"} spans={"Books"} desc={"Browse featured books carefully selected for quality, imagination, storytelling, and unique characters"}/>
                </div>

                <div className="md:p-5 mt-8 w-full rounded-md bg-transparent md:bg-white flex flex-col md:flex-row items-stretch gap-5">
                    <div className='flex w-full md:w-[300px]'>
                        <Image src={book22} width={300} height={200} alt='image' className='rounded-md w-full'/>
                    </div>
                    <div className='w-full md:flex-grow'>
                        <h3 className='text-xl font-bold'>Night of the Shadows</h3>
                        <span className='text-base font-semibold text-gray-50'>Horror</span>
                        <div className="mt-3 flex items-center gap-5">
                            <span className='text-base text-secondary font-bold'>$15.00</span>
                            <span className='text-base text-gray-50 font-semibold line-through'>$25.00</span>
                            <span className='text-base text-green-600 font-medium bg-green-200 w-fit block rounded-full px-2'>save 5</span>
                        </div>
                        <div className="w-full my-6 grid grid-cols-1 gap-8">

                            <div className='grid grid-cols-2 w-full'>
                                <h4 className='font-medium text-base'>Published: <span className='font-normal text-gray-50'>2023</span></h4>
                                <h4 className='font-medium text-base'>Pages: <span className='font-normal text-gray-50'>300</span></h4>
                            </div>
                            <div className='grid grid-cols-2 w-full'>
                                <h4 className='font-medium text-base'>Language: <span className='font-normal text-gray-50'>English</span></h4>
                                <h4 className='font-medium text-base'>Stock: <span className='font-normal text-gray-50'>In Stock</span></h4>
                            </div>
                            
                        </div>

                        <p className="text-gray-50 text-base font-medium mb-5">When night falls, evil rises. A town is stalked by dark figures and fearsome creatures unknown</p>
                        <button className='cursor-pointer bg-secondary rounded-full px-4 py-2 flex items-center justify-center gap-2 text-white'>
                            <TbShoppingBagPlus className="text-3xl"/>
                            Add to cart
                        </button>
                    </div>
                </div>

            </div>

            <div className='hidden xl:flex flex-1 w-full featrures bg-cover'>
            </div>

        </div>
    </div>
  )
}
