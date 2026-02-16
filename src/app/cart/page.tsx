"use client";

import { getServerSession } from "next-auth";
import React, { useContext, useEffect, useState } from "react";
import { authOptions } from "../../../auth";
import { redirect } from "next/navigation";
import { getUserCart } from "@/CartActions/getUserCart.action";
import { removeCartItem } from "@/CartActions/removeCartItem.action";
import { toast } from "sonner";
import { updateCartItem } from "@/CartActions/updateCartItem.action";
import { Button } from "@/components/ui/button";
import { removeCart } from "@/CartActions/removeCart.action";
import { CartContext } from "@/context/CartContext";
import { ProductCartType } from "@/types/cart.type";
import Link from "next/link";
import { checkoutCash } from "@/CheckoutActions/checkoutCash.action";
import Image from "next/image";



export default function Cart() {

  const [isLoading, setIsLoading] = useState(true)
  const [disableFlag, setDisableFlag] = useState(false)
  const [updateLoading, setUpdateLoading] = useState(false)
  const [currentId, setCurrentId] = useState('')
  const [cartId, setCartId] = useState('')
  const [products, setProducts] = useState([])
  const [disableUpdateBtn, setDisableUpdateBtn] = useState(false)
  const { numberOfItems, setNumberOfItems } = useContext(CartContext)!
  const [totalPrice, setTotalPrice] = useState(0)

  async function getUserCartProducts() {

    const res = await getUserCart()
    setCartId(res.cartId);
    if (res.status == "success") {
      setProducts(res.data.products)
      setTotalPrice(res.data.totalCartPrice)
      setIsLoading(false)

    } else {
      setIsLoading(false)

    }

  }

  async function removeProductFromCart(id: string) {
    setDisableFlag(true)
    const res = await removeCartItem(id)
    console.log(res);

    if (res.status == "success") {
      toast.success("product is removed successfully", {
        duration: 2000,
        position: "top-center"
      })
      setProducts(res.data.products)
      setDisableFlag(false)
      getUserCartProducts()

      let sum = 0
      res.data.products.forEach((product: ProductCartType) => {
        sum += product.count
      })

      setNumberOfItems(sum);

    } else {
      toast.error("product can't be removed", {
        duration: 2000,
        position: "top-center"
      })
      setDisableFlag(false)


    }


  }

  async function updateCartProduct(id: string, count: string, sign: string) {
    setDisableUpdateBtn(true)
    setCurrentId(id)

    setUpdateLoading(true)
    const res = await updateCartItem(id, count)
    console.log(res);

    if (res.status == "success") {
      toast.success("product Qtn updated", {
        position: "top-center",
        duration: 2000
      })
      setProducts(res.data.products)
      setUpdateLoading(false)
      setDisableUpdateBtn(false)
      getUserCartProducts()

      if (sign == "+") {
        setNumberOfItems(numberOfItems + 1)
      } else if (sign == "-") {
        setNumberOfItems(numberOfItems - 1)
      }

    } else {
      toast.error("product Qtn can't be updated", {
        position: "top-center",
        duration: 2000
      })
      setUpdateLoading(true)
      setDisableUpdateBtn(false)


    }
  }

  async function removeUserCart() {
    const res = await removeCart()
    console.log(res);
    if (res.message == "success") {
      setProducts([])
    }

  }

  useEffect(() => {
    function flag(){
      getUserCartProducts()
    }
    flag()
  }, [])

  return <>
    {isLoading ? <h1 className="text-2xl text-emerald-600 font-bold text-center">loading....</h1> :
      products.length > 0 ?
        <div className="w-3/4 mx-auto">
          <Button className="bg-emerald-600 text-white my-6 block ms-auto  " onClick={() => removeUserCart()}>clear cart</Button>
          <h2 className="text-2xl text-emerald-600 font-semibold text-center mb-10">Total Price : {totalPrice}</h2>
          <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
            <table className="w-full text-sm text-left rtl:text-right text-body">
              <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
                <tr>
                  <th scope="col" className="px-16 py-3">
                    <span className="sr-only">Image</span>
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Product
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Qty
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Price
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {products.map((prod: ProductCartType) => {
                  return <tr key={prod.product.id} className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium">
                    <td className="p-4">
                      <Image width={600} height={600} src={prod.product.imageCover} className="w-16 md:w-24 max-w-full max-h-full" alt="" />
                    </td>
                    <td className="px-6 py-4 font-semibold text-heading">
                      {prod.product.title}
                    </td>
                    <td className="px-6 py-4">
                      <form className="max-w-xs mx-auto">
                        <label htmlFor="counter-input-1" className="sr-only">Choose quantity:</label>
                        <div className="relative flex items-center">
                          <button disabled={disableUpdateBtn} onClick={() => updateCartProduct(prod.product.id, `${prod.count - 1}`, "-")} type="button" id="decrement-button-1" data-input-counter-decrement="counter-input-1" className=" disabled:bg-slate-600 disabled:text-white flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6">
                            <svg className="w-3 h-3 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" /></svg>
                          </button>
                          {currentId == prod.product.id ? updateLoading ? <i className="fas fa-spinner fa-spin"></i> : <span className="mx-2">{prod.count}</span> : <span className="mx-2">{prod.count}</span>}

                          <button disabled={disableUpdateBtn} onClick={() => updateCartProduct(prod.product.id, `${prod.count + 1}`, "+")} type="button" id="increment-button-1" data-input-counter-increment="counter-input-1" className=" disabled:bg-slate-600 disabled:text-white flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6">
                            <svg className="w-3 h-3 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7 7V5" /></svg>
                          </button>
                        </div>
                      </form>
                    </td>
                    <td className="px-6 py-4 font-semibold text-heading">
                      {prod.price * prod.count} EGP
                    </td>
                    <td className="px-6 py-4">
                      <button disabled={disableFlag} className=" disabled:bg-slate-700 disabled:text-white p-2 rounded-lg font-medium text-red-600 hover:underline cursor-pointer" onClick={() => removeProductFromCart(prod.product.id)}>Remove</button>
                    </td>
                  </tr>
                })}

              </tbody>
            </table>
          </div>

          <Button className="bg-emerald-600 text-white my-6 block ms-auto cursor-pointer ">
            <Link href={`/checkout/${cartId}`}>Pay By Visa</Link>
          </Button>
          <Button className="bg-emerald-600 text-white my-6 block ms-auto cursor-pointer">
            <Link  href={`/checkout/${cartId}`}>Pay By Cash</Link>
          </Button>


        </div> : <h1 className="text-2xl text-emerald-600 font-bold text-center cursor-pointer ">no products in your cart</h1>}


  </>

}