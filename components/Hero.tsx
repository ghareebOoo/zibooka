"use client"
import { useBook } from '@/context/BookContext';
import React, {useMemo } from 'react'
import { FaArrowRight } from "react-icons/fa";
import { Autoplay } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';
import { TbShoppingBagPlus } from "react-icons/tb";

// Import Swiper styles
import 'swiper/css';
import Image from 'next/image';
export default function Hero() {

    const {books} = useBook()

    const popularBooks = useMemo(() => books.slice(0, 6), [books]);



  return (
    <div className='px-4 md:px-8 h-[700px]'>
        <div className='flex h-full gap-8'>
            <div className='w-full xl:max-w-[70%] rounded-md p-5 hero-left bg-cover bg-center flex flex-col items-start justify-center'>
               <div>
                    <h2 className='text-xl md:text-2xl text-secondary font-bold'>Explore Books You{`'`}ll Love</h2>
                    <p className='text-2xl sm:text-4xl md:text-5xl font-bold'>Find Your Next Book</p>
                    <p className='text-2xl md:text-3xl font-semibold'>Up to 40% Off This Week</p>
               </div>
                <p className='mt-8 xl:max-w-[590px] text-base text-gray-50 font-normal'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Assumenda doloribus reprehenderit quia! Totam mollitia distinctio, quam quia voluptates ex pariatur fuga. Harum!</p>
                <div className='mt-5 flex items-center justify-between gap-5 group cursor-pointer w-full xl:w-[320px] bg-white px-2 py-2 rounded-full'>
                    <p className='font-medium text-[12px] md:text-base'>Check our model connection</p>
                    <div className='w-11 h-11 rounded-full flex justify-center items-center bg-secondary transition-all duration-500 group-hover:bg-primary'>
                        <FaArrowRight className='text-xl text-white transition-all duration-500 group-hover:text-black'/>
                    </div>
                </div>
            </div>
            <div className='w-full xl:max-w-[30%] hidden xl:block rounded-md p-2 hero-right bg-cover'>
                <Swiper className='h-full'
                    modules={[Autoplay]}
                   slidesPerView={1}
                   autoplay={{
                    delay: 1500,
                    disableOnInteraction: false
                   }}
                >
                    {popularBooks.map((item , index)=>{
                        return <SwiperSlide className='h-full flex flex-col justify-center items-center' key={index}>
                            <div className='h-full flex flex-col justify-center items-center'>
                                <div className='p-4 h-[600px] w-full rounded-md bg-white flex flex-col items-center gap-2'>
                                    <Image src={item.image[0]} alt='image' width={300} height={200} className='w-full h-[500px] object-cover rounded-md'/>
                                    <div className='w-full flex items-center justify-between'>
                                        <h3 className='text-base font-medium line-clamp-1'>{item.name}</h3>
                                        <span className='text-base font-bold text-secondary'>{`$${item.offerPrice}.00`}</span>
                                    </div>
                                    <div className='w-full flex items-center justify-between'>
                                        <p className='text-base font-normal text-gray-50 line-clamp-1'>{item.description}</p>
                                        <TbShoppingBagPlus className='text-4xl cursor-pointer'/>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    })}

            </Swiper>
            </div>
        </div>
    </div>
  )
}
