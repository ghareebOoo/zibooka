import React from 'react'

type props = {
    heading: string;
    spans: string;
    desc?: string
}

export default function OurText({heading , spans , desc}:props) {
  return (
    <div>
        <div className='flex items-center gap-1'>
            <h2 className='font-bold text-3xl capitalize'>{heading}</h2>
            <span className='text-2xl text-gray-50 font-semibold underline'>{spans}</span>
        </div>
        <p className='mt-2 font-normal text-base max-w-[420px]'>{desc}</p>
    </div>
  )
}
