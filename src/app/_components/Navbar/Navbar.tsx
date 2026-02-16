"use client";

import { CartContext } from '@/context/CartContext';
import { WishlistContext } from '@/context/wishListContext';
import { signOut, useSession } from 'next-auth/react';
import Link from 'next/link'
import { useContext } from 'react';



export default function Navbar() {

    const { numberOfItems, setNumberOfItems } = useContext(CartContext)!

    const { wishlistIds } = useContext(WishlistContext)!
    const { data: session, status } = useSession();
    function logOut() {
        signOut({
            callbackUrl: "/login"
        })
    }
    const wishlistCount = wishlistIds.length
    return (
        <>
            <nav className='bg-emerald-600 text-white fixed start-0 top-0 end-0 z-50'>
                <div className="container w-full lg:w-[80%] mx-auto p-2 flex flex-col lg:flex-row justify-between items-center">
                    <div className="left">
                        <ul className='flex gap-2 lg:gap-6 items-center'>
                            <li className='text-lg lg:text-2xl'><Link href="/"><i className="fa-solid fa-cart-arrow-down"></i>Fresh Cart</Link></li>
                            <li><Link href="/">Home</Link></li>
                            {session && <li><Link className="relative" href="/cart">Cart
                                {numberOfItems > 0 && <span className="absolute -top-3 -end-3 flex justify-center items-center bg-white  text-black rounded-lg size-5">{numberOfItems}</span>}
                            </Link></li>}
                            <li><Link href="/products">Products</Link></li>
                            <li><Link href="/categories">Categories</Link></li>
                            <li><Link href="/brands">Brands</Link></li>
                            <li className="relative">
                                <Link href="/wishlist" className="inline-block relative">
                                    <i className="fa-solid fa-heart text-lg text-red-600 my-2 mx-1 px-2"></i>
                                    {wishlistCount > 0 && (
                                        <span
                                            className="absolute top-0 left-full bg-red-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center"
                                        >
                                            {wishlistCount}
                                        </span>
                                    )}
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div className="right">
                        <ul className='flex gap-2'>

                            {!session ?
                                <>
                                    <li><i className="fa-brands fa-facebook"></i></li>
                                    <li><i className="fa-brands fa-twitter"></i></li>
                                    <li><i className="fa-brands fa-youtube"></i></li>
                                    <li><i className="fa-brands fa-instagram"></i></li>
                                    <li><i className="fa-brands fa-linkedin"></i></li>
                                    <li><Link href="/login">login</Link></li>
                                    <li><Link href="/register">register</Link></li>
                                </> : <>
                                    <li onClick={logOut} className='cursor-pointer'>signout</li>


                                    <li>/ hay , {session?.user.name}</li>
                                </>
                            }

                        </ul>
                    </div>
                </div>
            </nav>
        </>
    )
}
