"use client";

import { addToCart } from '@/CartActions/addToCart.action';
import { Button } from '@/components/ui/button'
import { CartContext } from '@/context/CartContext';
import { useContext } from 'react'
import { toast } from 'sonner';

export default function AddBtn({ id }: { id: string }) {

    const { numberOfItems, setNumberOfItems } = useContext(CartContext)!

    async function addProductToCart(id: string) {
        const res = await addToCart(id)
        console.log(res);
        
            if (res.status == "success") {
                toast.success(res.message, {
                    duration: 2000,
                    position: "top-center"
                })
                setNumberOfItems(numberOfItems + 1)
            } else {
                toast.error(res.message, {
                    duration: 2000,
                    position: "top-center"
                })
            }
        

    }

    return (
        <div>
            <Button onClick={() => addProductToCart(id)} className='bg-emerald-600 w-full'>Add to cart</Button>

        </div>
    )
}
