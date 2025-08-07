"use client"
import React, { useEffect, useState } from 'react'
import OurText from '@/components/OurText'
import { useBook } from '@/context/BookContext'
import Image from 'next/image'
import { TbShoppingBagPlus } from 'react-icons/tb'

export default function Shop() {
    const {books , addToCart , search} = useBook()
    
    const [currentPage , setCurrentPage] = useState<number>(1)

    const ourBooks = search ? books.filter((item) => item.name.toLowerCase().includes(search.toLowerCase())) : books;
    
    const perPage = 10
    const totalPages = Math.ceil(ourBooks.length / perPage) 
    const paginatedBooks =  ourBooks.slice(((currentPage -1) * perPage) , (perPage * currentPage))
    

    useEffect(()=>{
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    },[currentPage])

 
  return (
    <div className='px-4 md:px-8 mt-16'>
        <OurText heading={"All"} spans={"Products"} desc={"Explore our collection of stylish clothing and footwear made for comfort, quality, and everyday confidence."}/>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {paginatedBooks.map((item , index)=>{
                return  <div key={index} className='bg-primary p-4 w-full rounded-md flex flex-col items-center gap-2'>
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
            })}
        </div>

        <div className='mt-8 flex items-center justify-center gap-4'>

            <button onClick={()=> setCurrentPage(prev=>prev-1)} disabled={currentPage === 1} className={`${currentPage === 1 ? "opacity-30 cursor-not-allowed bg-gray-50" : "bg-tertiary"} cursor-pointer text-white rounded-md px-2 py-2`}>Prev</button>

            {Array.from({length: totalPages}).map((_, index)=>{
                return <button onClick={()=> setCurrentPage(index+1)} key={index} className={`cursor-pointer w-8 h-8 rounded-full text-base ${currentPage === index+1 ? "text-white bg-secondary" : "text-black bg-primary"}`}>{index+1}</button>
            })}

            <button onClick={()=> setCurrentPage(prev=>prev+1)} disabled={currentPage === totalPages} className={`${currentPage === totalPages ? "opacity-30 cursor-not-allowed bg-gray-50" : "bg-tertiary"} cursor-pointer text-white rounded-md px-2 py-2`}>Next</button>

        </div>
    </div>
  )
}
