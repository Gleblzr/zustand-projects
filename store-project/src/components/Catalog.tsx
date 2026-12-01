import { Link } from "react-router-dom";
import type { Product } from "../store/useCartStore.ts";
import { useQuery } from "@tanstack/react-query";

async function getProducts(): Promise<Product[]> {
    const response = await fetch("https://fakestoreapi.com/products/");
    if (!response.ok) {
        throw new Error("Failed to fetch data");
    }
    return response.json();
}

const Catalog = () => {
    const { data, isPending, isError, error } = useQuery({
        queryKey: ["products"],
        queryFn: getProducts,
        staleTime: 1000 * 60 * 5,
    });


    return (
        <div className="max-w-5xl mx-auto py-8 px-4">

            <h1 className="text-2xl font-bold mb-6 border-b border-black pb-2">
                Catalog
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                { isPending && <div>Loading...</div> }
                { isError && <div>{ error.message }</div> }
                {data?.map((product) => {
                    return (
                        <Link to={`/product/${product.id}`} key={product.id} className="border border-black p-4 flex flex-col justify-between hover:bg-neutral-50 transition cursor-pointer">
                            <div>
                                <img
                                    src={product.image}
                                    alt=""
                                    className="h-48 w-full object-contain mb-4"
                                />
                                <p className="text-xs uppercase text-neutral-500 mb-1">
                                    {product.category}
                                </p>
                                <h2 className="font-bold text-base mb-2 line-clamp-2">
                                    {product.title}
                                </h2>
                            </div>

                            <div className="pt-3 border-t border-neutral-200 flex items-center justify-between">
                                <span className="font-bold text-lg">{product.price + "$"}</span>
                                <span className="text-sm underline">View →</span>
                            </div>
                        </Link>
                    )
                })}
            </div>
        </div>
    );
};

export default Catalog;
