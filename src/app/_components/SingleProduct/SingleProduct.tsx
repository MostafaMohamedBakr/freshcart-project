
import React from 'react'
import { Button } from "@/components/ui/button"
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import Link from 'next/link'
import Image from 'next/image'
import { product } from '@/types/product.type'
import AddBtn from '../AddBtn/AddBtn';
import AddToWishlistBtn from "../AddBtn/AddToWishlistBtn";

export default function SingleProduct({ product } : {product : product} ) {
    return <>
        <div className='w-full md:w-1/2 lg:w-1/3 xl:w-1/4 2xl:w-1/5' key={product.id}>
            <div className='p-2'>
                <Card className='p-2'>
                    <Link href = {`/products/${product.id}`}>
                        <CardHeader>
                            <CardTitle><Image src={product.imageCover} width={500} height={500} alt="product img" /></CardTitle>
                            <CardDescription className='text-emerald-600 font-semibold'>{product.category.name}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className='font-bold text-xl line-clamp-1'>{product.title}</p>
                        </CardContent>
                        <CardFooter>
                            <div className='flex justify-between w-full'>
                                <span>{product.price}EGP</span>
                                <span><i className='fa fa-star text-yellow-300'></i> {product.ratingsAverage}</span>
                            </div>
                        </CardFooter>
                    </Link>
                    <AddBtn id ={product.id}/>
                    <AddToWishlistBtn id={product.id} />
                </Card>
            </div>
        </div>
    </>
}
