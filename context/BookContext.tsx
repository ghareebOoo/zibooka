"use client"
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {dummyBooks} from "../public/src/assets/data"
import {DummyBooks} from "../types"

type BookData = {
    showNav: boolean;
    setShowNav: React.Dispatch<React.SetStateAction<boolean>>
    myRegis: boolean;  
    setMyRegis: React.Dispatch<React.SetStateAction<boolean>>;
    search: string;
    setSearch: React.Dispatch<React.SetStateAction<string>>;
    books: DummyBooks[];
    setBooks: React.Dispatch<React.SetStateAction<DummyBooks[]>>
    cart: { [key: string]: number };
    setCart: React.Dispatch<React.SetStateAction<{ [key: string]: number }>>
    addToCart: (id:string)=> void
    deleteBook: (id:string)=> void
    addBook: (id:string)=> void
    minusBook: (id:string)=> void
    totalAmount : number
    cartReady: boolean
    setToken: React.Dispatch<React.SetStateAction<string | null>>
    token: string | null
}


export const BookContext = createContext<BookData | undefined>(undefined)

export default function BookContextProvider({children}:{children:React.ReactNode}) {

    const [showNav , setShowNav] = useState<boolean>(false)
    const [myRegis , setMyRegis] = useState<boolean>(false)
    const [books , setBooks] = useState<DummyBooks[]>([])
    const [search , setSearch] = useState<string>("")
    const [cart , setCart] = useState<{ [key: string]: number }>({})
    const [token ,setToken] = useState<string | null>(localStorage.getItem("token"))

    const [cartReady , setCartReady] = useState<boolean>(false)

    const fetchBooks = useCallback(()=>{
        setBooks(dummyBooks)
    },[])

    useEffect(()=>{
        fetchBooks()
    },[fetchBooks])

   const addToCart = (itemId: string) => {
        setCart((prevCart)=>{
            const newCart = {...prevCart}
            if(newCart[itemId]){
                newCart[itemId] += 1
            }else{
                newCart[itemId] = 1
            }
            return newCart;
        })
    };

    const totalAmount = useMemo(() => {
    let total = 0;

    for (const itemId in cart) {
        const quantity = cart[itemId];
        if (quantity > 0) {
            const cartInfo = books.find((item) => item._id === itemId);
            if (cartInfo) {
            total += cartInfo.offerPrice * quantity;
            }
        }
    }

    return total;
    } , [cart, books]);


   const deleteBook = (itemId: string) => {
        setCart((prevItem) => {
            const newItem = { ...prevItem }
            delete newItem[itemId]; 
            return newItem;
        });
    };


    const addBook = (itemId: string)=>{
           setCart((prevItem) => {
            const newItem = { ...prevItem }
            if(newItem[itemId]){
                newItem[itemId] += 1
            }
            return newItem;
        });
    }

    const minusBook = (itemId: string)=>{
           setCart((prevItem) => {
            const newItem = { ...prevItem }
            if(newItem[itemId] > 1){
                newItem[itemId] -= 1
            }
            return newItem;
        });
    }


    useEffect(()=>{
    const savedItems = localStorage.getItem("myItems")
    if (savedItems) {
        const parsedCart = JSON.parse(savedItems) as { [key: string]: number };
        setCart(parsedCart); 
    }
    setCartReady(true)
   },[])

    
   useEffect(()=>{
    if(cartReady){
        localStorage.setItem("myItems" , JSON.stringify(cart))
    }
   },[cart , cartReady])


 
  return (
    <BookContext.Provider value={{showNav , setShowNav , myRegis , setMyRegis , books , setBooks , search , setSearch , cart , setCart , addToCart , totalAmount , deleteBook , addBook , minusBook , cartReady , token ,setToken}}>
        {children}
    </BookContext.Provider>
  )
}



export const useBook = ()=>{
    const context = useContext(BookContext)

    if(!context){
        throw new Error("can not find your context book")
    }

    return context
}