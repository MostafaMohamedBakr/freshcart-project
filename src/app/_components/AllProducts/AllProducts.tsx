import { getAllProducts } from '@/api/allProducts.api'
import React from 'react'
import SingleProduct from '../SingleProduct/SingleProduct'
import { product } from '@/types/product.type'

export default async function AllProducts() {
  const data = await getAllProducts()
  return <>
    <div className="container w-[80%] mx-auto mt-10">
      <div className='flex flex-wrap'>
        {data.map((prod : product) => {
          return <SingleProduct product={prod} key={prod.id} />
        })}
      </div>

    </div>
  </>
}
