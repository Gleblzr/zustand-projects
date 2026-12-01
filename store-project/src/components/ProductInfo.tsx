import { type Product, useCartStore } from "../store/useCartStore.ts";
import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "react-router";

async function fetchProduct(id: string): Promise<Product> {
    const response = await fetch(`https://fakestoreapi.com/products/${id}`);
    if (!response.ok) {
        throw new Error("Failed to fetch data");
    }
    return response.json();
}

const ProductInfo = () => {
    const { id } = useParams();
    const addProduct = useCartStore((state) => state.addProduct);

    const { data, isPending, isError, error } = useQuery({
        queryKey: ["product", id],
        queryFn: () => fetchProduct(id!),
        enabled: !!id,
        staleTime: 1000 * 60 * 5,
    });

    return (
        <div className="max-w-5xl mx-auto py-8 px-4">
            <Link
                to="/"
                className="inline-block text-sm underline mb-6 hover:text-neutral-600"
            >
                ← Back to Catalog
            </Link>

            {isPending && <div className="text-sm">Loading...</div>}
            {isError && <div className="text-sm text-red-600">{error.message}</div>}

            {data && (
                <div className="border border-black p-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                    <div className="border border-neutral-200 p-6 flex items-center justify-center bg-white">
                        <img
                            src={data.image}
                            alt={data.title}
                            className="h-80 w-full object-contain"
                        />
                    </div>

                    <div className="flex flex-col justify-between space-y-6">
                        <div className="space-y-3">
                            <p className="text-xs uppercase text-neutral-500">
                                {data.category}
                            </p>
                            <h1 className="text-2xl font-bold leading-snug">
                                {data.title}
                            </h1>
                            <p className="text-2xl font-bold border-y border-neutral-200 py-3">
                                ${data.price}
                            </p>
                            <p className="text-sm text-neutral-700 leading-relaxed">
                                {data.description}
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => addProduct(data)}
                            className="w-full bg-black text-white py-3 px-6 text-sm font-medium hover:bg-neutral-800 transition cursor-pointer"
                        >
                            Add to Cart
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductInfo;
