import { blogs } from '@/public/src/assets/data'
import Image from 'next/image'
import React from 'react'

export default function page() {
  return (
    <div className='px-4 md:px-8 mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8'>
      {blogs.map((item , index)=>{
        return <div key={index}>
          <Image src={item.image} alt='image' width={300} height={200} className='w-full rounded-md' />
          <div className='mt-5'>
            <h2 className='text-xl font-semibold text-gray-50'>{item.category}</h2>
            <h3 className='line-clamp-1 text-lg font-normal'>{item.title}</h3>
            <p className='mt-3'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Expedita, tempore error?</p>
            <button className='mt-6 text-base font-semibold underline'>continue reading</button>
          </div>
        </div>
      })}
    </div>
  )
}
