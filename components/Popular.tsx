"use client"
import OurText from './OurText'
import { useBook } from '@/context/BookContext';
import React, {useMemo } from 'react'
import { Autoplay } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';
import { TbShoppingBagPlus } from "react-icons/tb";
import Image from 'next/image';

export default function Popular() {

    const {books , addToCart} = useBook()
        
    const popularBooks = useMemo(() => books.filter((item)=> item.popular).slice(0 , 6), [books]);
  return (
    <div className='px-4 md:px-8 mt-16'>
        <OurText heading={"Popular"} spans={"Products"} desc={"Explore our top-selling books loved for their powerful stories, creative writing, and lasting impact."}/>
         <div className="mt-10">
            <Swiper className=''
                modules={[Autoplay]}
                slidesPerView={1}
                spaceBetween={15}
                breakpoints={{320:{slidesPerView: 1} , 768:{slidesPerView: 2} , 991:{slidesPerView: 3} , 1024:{slidesPerView: 4} , 1280:{slidesPerView: 5}}}
                autoplay={{
                delay: 1500,
                disableOnInteraction: false
                }}
                >
                    {popularBooks.map((item , index)=>{
                        return <SwiperSlide className="" key={index}>
                            <div className=''>
                                <div className='bg-primary p-4 w-full rounded-md flex flex-col items-center gap-2'>
                                    <Image src={item.image[0]} alt='image' width={300} height={200} className='w-full object-cover rounded-md'/>
                                    <div className='mt-4 w-full flex items-center justify-between'>
                                        <h3 className='text-base font-medium line-clamp-1'>{item.name}</h3>
                                        <span className='text-base font-bold text-secondary'>{`$${item.offerPrice}.00`}</span>
                                    </div>
                                    <div className='w-full flex items-center justify-between'>
                                        <p className='text-base font-normal text-gray-50 line-clamp-1'>{item.description}</p>
                                        <TbShoppingBagPlus onClick={()=>{addToCart(item._id)}} className='text-4xl cursor-pointer'/>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    })}
            
            </Swiper>
        </div>
    </div>
  )
}
