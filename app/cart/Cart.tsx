"use client"
import OurText from '@/components/OurText'
import { useBook } from '@/context/BookContext'
import Image from 'next/image'
import React, { useMemo, useState } from 'react'
import { FaMinus, FaPlus } from 'react-icons/fa'

export default function Cart() {
    const {cart , books , deleteBook , addBook , minusBook , totalAmount} = useBook()

    const cartItems = useMemo(()=> books.filter((book)=> cart[book._id])  , [cart , books])
  
    const [tab , setTab] = useState(true)

    const tax = Math.ceil(totalAmount * 0.02) 
  return (
    <div className='px-4 md:px-8 mt-16'>
        <OurText heading={"Cart"} spans={"Overview"} desc={"Explore our collection of stylish clothing and footwear made for comfort, quality, and everyday confidence."}/>

        <div className='flex flex-col xl:flex-row gap-8'>

            <div className='w-full xl:max-w-[70%]'>
                <div className='mt-8 grid grid-cols-[6fr_1fr_2fr] gap-8 w-full bg-primary rounded-md px-2 py-3'>
                    <div className='text-[14px] md:text-lg font-bold'>
                        Product Details
                    </div>
                    <div className='flex justify-end text-[14px] md:text-lg font-bold'>
                        Subtotal
                    </div>
                    <div className='flex justify-end md:justify-start text-[14px] md:text-lg font-bold'>
                        Action
                    </div>
                </div>
                 {cartItems.map((item , index)=>{
                    return  <div key={index} className='mt-8 grid grid-cols-2 md:grid-cols-9 gap-8 w-full bg-primary rounded-md px-2 py-3'>
                    <div className='col-span-2 md:col-span-6 flex justify-between md:justify-start items-stretch gap-5'>
                        <div className='flex'>
                            <Image src={item.image[0]} alt='image' width={80} height={80} className='rounded-md'/>
                        </div>
                        <div className='flex flex-col items-end md:items-start justify-between'>
                            <h3 className='text-base font-semibold'>{item.name}</h3>
                            <div className='flex items-center gap-2 bg-white rounded-full px-2 py-2 w-fit'>
                                <div onClick={()=>{minusBook(item._id)}} className='cursor-pointer bg-primary w-7 h-7 rounded-full flex justify-center items-center'>
                                    <FaMinus className='text-xl'/>
                                </div>

                                <div>{cart[item._id]}</div>
                                
                                <div onClick={()=>{addBook(item._id)}} className='cursor-pointer bg-primary w-7 h-7 rounded-full flex justify-center items-center'>
                                    <FaPlus className='text-xl'/>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='flex flex-col items-start justify-center col-span-1 md:col-span-1 text-[14px] md:text-lg font-bold'>
                        ${item.offerPrice * cart[item._id]}
                    </div>
                    <div onClick={()=>{deleteBook(item._id)}} className='flex flex-col items-end md:items-start justify-center col-span-1 md:col-span-2 cursor-pointer text-[14px] md:text-lg font-bold text-secondary'>
                       Delete
                    </div>
                </div>
                })}
            </div>

            <div className='mt-8 pt-8 w-full h-auto xl:h-[545px] xl:max-w-[30%] bg-primary p-5 rounded-md'>
                <span className='text-2l font-bold text-black'>Order Details <span className='text-secondary'>{`(${cartItems.reduce((acc, cur)=> acc + cart[cur._id] , 0)} items)`}</span></span>
                <div className='mt-8 py-6 border-y-[1px] border-gray-50'>
                    <h3 className='text-xl md:text-2xl font-semibold'>Where to ship your order?</h3>
                    <div className='mt-8 flex items-center gap-8'>
                        <span onClick={()=>{setTab(!tab)}} className={`text-[12px] md:text-base cursor-pointer rounded-full px-4 py-1 ${tab ? "bg-secondary text-white" : "bg-white text-black"}`}>Cash on Delivery</span>
                        <span onClick={()=>{setTab(!tab)}} className={`text-[12px] md:text-base cursor-pointer rounded-full px-4 py-1 ${tab ? "bg-white text-black" : "bg-secondary text-white"}`}>Stripe</span>
                    </div>
                </div>
                <div className='w-full mt-8 flex flex-col gap-8'>
                    <div className='flex items-center justify-between'>
                        <span className='text-base font-semibold text-black'>Price</span>
                        <span className='text-base font-semibold'>{totalAmount}</span>
                    </div>
                    <div className='flex items-center justify-between'>
                        <span className='text-base font-semibold text-black'>Tax (2%)</span>
                        <span className='text-base font-semibold'>{`$${tax}`}</span>
                    </div>
                    <div className='flex items-center justify-between'>
                        <span className='text-base font-semibold text-black'>Total Amount:</span>
                        <span className='text-base font-semibold'>${(tax + totalAmount)}</span>
                    </div>
                </div>
                <button className='mt-12 w-full h-[50px] bg-black rounded-md text-white'>Proceed to Order</button>
            </div>

        </div>
    </div>
  )
}
