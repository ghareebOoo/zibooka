"use client"
import React from 'react'
import OurText from './OurText'
import {categories} from "../public/src/assets/data"
import Image from 'next/image'
import { useRouter } from 'next/navigation'
export default function Categories() {
  const router = useRouter()
  return (
    <div className='px-4 md:px-8 mt-16'>
        <OurText heading={"Category"} spans={"List"}/>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-7 gap-5">
            {categories.map((item , index)=>{
                return <div onClick={()=>router.push(`/shop/${item.name.toLowerCase()}`) } key={index} className={`cursor-pointer ${item.name === "Academic" || item.name === "Horror" || item.name === "Adventure" || item.name === "Horror"  ? "bg-primary" :  item.name === "History" || item.name === "Health" ? "bg-primary-dull" : "bg-tertiary"} rounded-md flex flex-col justify-center items-center p-5 gap-5`}>
                    <Image src={item.image} alt='image' width={200} height={200} />
                    <h3 className='text-xl font-semibold'>{item.name}</h3>
                </div>
            })}
        </div>
    </div>
  )
}
