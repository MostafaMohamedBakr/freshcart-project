import { getProductdetails } from '@/api/productDetails.api'
import AddBtn from '@/app/_components/AddBtn/AddBtn'
import SingleProduct from '@/app/_components/SingleProduct/SingleProduct'
import { Button } from '@/components/ui/button' 
import { getRelatedProducts } from '@/ProductCategoryAction/relatedProducts.action'
import { product } from '@/types/product.type'
import { log } from 'console'
import React from 'react'

export default async function ProductDetails({ params } : {params : Promise< {id : string }>}) {

    const { id } = await params

    const data = await getProductdetails(id)

    if(!data) return <h1>no product details here</h1>

   const res = await getRelatedProducts(data.category._id)

    return <>
        <div className="container flex w-[80%] mx-auto my-6">
            <div className="w-1/4">
                <div className='p-2'>
                    <img src={data.imageCover} className='w-full' alt="" />
                </div>
            </div>
            <div className="w-3/4 p-10" >
                <div className='p-2'>
                    <h2 className='text-3xl font-bold'>{data.title}</h2>
                    <p className='text-gray-500'>{data.description}</p>
                    <h3 className='text-2xl text-emerald-400 my-2'>{data.category.name}</h3>
                    <div className='flex justify-between w-full my-2'>
                        <span className='font-bold'>{data.price}EGP</span>
                        <span><i className='fa fa-star text-yellow-300'></i> {data.ratingsAverage}</span>
                    </div>
                    <AddBtn id = {data.id}/>
                </div>
            </div>

        </div>

            <div className="container w-[80%] mx-auto mt-10">
                <h2 className='my-7 font-semibold text-2xl text-emerald-600'>Related Products</h2>
              <div className='flex flex-wrap'>
                {res.data.map((prod : product) => {
                  return <SingleProduct product={prod} key={prod.id} />
                })}
              </div>
        
            </div>
    </>
}
