

import { getAllProducts } from '@/api/allProducts.api';
import SingleProduct from '../_components/SingleProduct/SingleProduct';
import { product } from '@/types/product.type';
import { getRelatedProducts } from '@/ProductCategoryAction/relatedProducts.action';


export default async function Products({ searchParams }: { searchParams: { category?: string } }) {
    
    
    const categoryId = searchParams.category;
    
    let finalData;

    if (categoryId) {
        const response = await getRelatedProducts(categoryId);
        finalData = response.data; 
    } else {
        
        finalData = await getAllProducts();
    }

    return (
        <div className="container w-[80%] mx-auto py-10">
            <h1 className="text-2xl font-bold mb-5 text-emerald-600 text-center py-4">
                {categoryId ? "Related Products" : "All Products"}
            </h1>
            
            <div className="flex flex-wrap gap-y-6">
                {finalData && finalData.map((prod: product) => (
                    <SingleProduct product={prod} key={prod.id || prod._id} />
                ))}
            </div>
        </div>
    );
}