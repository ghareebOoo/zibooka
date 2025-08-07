"use client"
import { useBook } from '@/context/BookContext'
import React, { ReactNode } from 'react'

export default function Children({children}:{children: ReactNode}) {

    const {token} = useBook()
  return (
    <>
    {token && <div>{children}</div>}
    </>
    
  )
}
