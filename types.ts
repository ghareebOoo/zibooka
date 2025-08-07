import { StaticImageData } from "next/image";

export type Categories = {
    name: string;
    image: string | StaticImageData
}

export type DummyBooks = {
    _id: string;
    name: string;
    image: (string | StaticImageData)[];
    offerPrice: number;
    price: number;
    description: string;
    category: string;
    date: number;
    popular: boolean;
    inStock: boolean;
}

export type DummyAddress = {
    _id: string;
    userId: string;
    firstName: string;
    lastName: string;
    email: string;
    street: string;
    city: string;
    state: string;
    zipcode: number,
    country: string;
    phone: string;
}

export type blogs = {
    title: string;
    category: string;
    image: string | StaticImageData
}


type Items = {
    book: DummyBooks;
    quantity: number;
    size: string;
}

type Address = {
    
    firstName:  string;
    lastName: string;
    street:  string; 
    city:  string;
    state: string;
    country: string;
    zipcode:  string;
    phone:  string;
}

export type DummyOrders = {
    _id: string;
    userId: string;
    items: Items[]
    address: Address
    amount: number;
    paymentMethod: string;
    isPaid: boolean;
    status: string;
    createdAt: string;
}