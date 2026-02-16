import Link from 'next/link';


async function getBrandProducts(brandId: string) {
  
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products?brand=${brandId}`);
    if (!res.ok) throw new Error('Failed to fetch products');
    const response = await res.json();
    return response.data;
}

export default async function BrandDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  
    const { id } = await params;
    const products = await getBrandProducts(id);

    return (
        <div className="container w-[80%] mx-auto py-10 px-4">
            <h1 className="text-3xl font-bold mb-8 text-emerald-600 text-center my-6 ">
                Products of this Brand
            </h1>

            <div className="w-full md:w-1/2 lg:w-1/3 xl:w-1/4 2xl:w-1/5">
                {products.length > 0 ? products.map((item: any) => (
                    <div key={item._id} className="border p-3 rounded-lg hover:shadow-lg transition-all">
                        <img src={item.imageCover} alt={item.title} className="w-full h-48 object-contain mb-3" />
                        <h2 className="font-bold text-sm line-clamp-1">{item.title}</h2>
                        <p className="text-emerald-600 font-bold mt-2">{item.price} EGP</p>
                        
                    </div>
                )) : (
                    <p className="col-span-full text-center py-10 text-gray-400">No products found.</p>
                )}
            </div>
        </div>
    );
}