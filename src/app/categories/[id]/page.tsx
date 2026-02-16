import Image from 'next/image';
import Link from 'next/link';


async function getCategoryProducts(id: string) {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products?category[in]=${id}`);
    
    if (!res.ok) {
        throw new Error('Failed to fetch products'); 
    }
    
    const response = await res.json();
    return response.data;
}


async function getCategoryData(id: string) {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/categories/${id}`);
    if (!res.ok) throw new Error('Failed to fetch category details');
    const response = await res.json();
    return response.data;
}

export default async function CategoryDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    
    const { id } = await params;

    
    const [category, products] = await Promise.all([
        getCategoryData(id),
        getCategoryProducts(id)
    ]);

    return (
        <div className="container w-[80%] mx-auto py-10 px-4 ">
            
            <div className="w-full md:w-1/2 lg:w-1/3 xl:w-1/4 2xl:w-1/5 bg-white p-6 rounded-2xl shadow-sm items-center mb-12 border border-gray-100">
                <div className="flex justify-center items-center bg-gray-50 rounded-xl overflow-hidden h-64 border">
                    <img 
                        src={category.image} 
                        alt={category.name} 
                        className="h-full w-40 object-contain p-4"
                    />
                </div>
                <div className="flex flex-col space-y-4">
                    <span className="text-emerald-500 font-semibold uppercase text-xs tracking-widest">Category Details</span>
                    <h1 className="text-4xl font-extrabold text-gray-900">{category.name}</h1>
                    <p className="text-gray-500 text-lg leading-relaxed">
                      all the new products of <span className="font-bold text-gray-800">{category.name}</span>.
                    </p>
                </div>
            </div>

            <h2 className="text-2xl font-bold mb-8 text-gray-800">
                Products In This Category ({products.length})
            </h2>

            <div className="w-full md:w-1/2 lg:w-1/3 xl:w-1/4 2xl:w-1/5">
                {products.length > 0 ? products.map((item: any) => (
                    <div key={item._id} className="group border p-4 rounded-xl hover:shadow-xl transition-all bg-white shadow-sm">
                        <div className="relative h-56 mb-4 overflow-hidden rounded-lg bg-gray-50 flex items-center justify-center">
                            <img 
                                src={item.imageCover} 
                                alt={item.title} 
                                className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                            />
                        </div>
                        <h3 className="text-xs font-bold text-emerald-600 mb-1">{item.category.name}</h3>
                        <h2 className="font-bold text-gray-800 text-sm line-clamp-1 mb-2">{item.title}</h2>
                        <div className="flex justify-between items-center mt-3">
                            <span className="font-extrabold text-gray-900">{item.price} EGP</span>
                            <div className="flex items-center text-yellow-500 text-xs font-bold">
                                ★ {item.ratingsAverage}
                            </div>
                        </div>
                        
                    </div>
                )) : (
                    <div className="col-span-full text-center py-20 bg-gray-50 rounded-2xl border-dashed border-2 text-gray-400">
                        no products here
                    </div>
                )}
            </div>
        </div>
    );
}