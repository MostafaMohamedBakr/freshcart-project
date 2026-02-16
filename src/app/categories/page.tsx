import Image from 'next/image';
import Link from 'next/link';


export default async function CategoriesPage() {
    

    const res = await fetch("https://ecommerce.routemisr.com/api/v1/categories");
    const response = await res.json();
    const categories = response.data; 

    return (
        <div className=" w-[80%] mx-auto py-10 px-4">
            <h1 className="text-3xl font-bold text-emerald-600 mb-8 text-center ">Our Categories</h1>
            
            <div className="w-full md:w-1/2 lg:w-1/3 xl:w-1/4 2xl:w-1/5 items-center justify-center ">
                {categories.map((cat:any) => (
                    
                    <Link href={`/categories/${cat._id}`} key={cat._id} className="group">
                        <div className=" border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all ">
                            <div className="h-32 w-full  flex items-center justify-center bg-gray-50 ">
                                <img 
                                    src={cat.image} 
                                    alt={cat.name} 
                                    className="w-auto h-full object-contain p-2 group-hover:scale-110 transition-transform duration-300"
                                />
                            </div>
                            <div className="p-2 bg-white text-center border-t">
                                <h2 className="font-bold text-gray-800">{cat.name}</h2>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}