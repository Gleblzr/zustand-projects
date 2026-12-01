import { useCartStore } from "../store/useCartStore.ts";

const Cart = () => {
    const { cart, removeProduct, decreaseQuantity, increaseQuantity, clearCart } = useCartStore();
    return (
        <div className="max-w-4xl mx-auto py-8 px-4">
            <h1 className="text-2xl font-bold mb-6 border-b border-black pb-2">
                Cart
            </h1>

            <div className="space-y-4">
                {cart.map((item) => {
                    return (
                        <div
                            key={item.product.id}
                            className="border border-black p-4 flex flex-col sm:flex-row items-center justify-between gap-4"
                        >
                            <div className="flex items-center gap-4 w-full sm:w-1/2">
                                <img
                                    src={`${item.product.image}`}
                                    alt=""
                                    className="h-16 w-16 object-contain border border-neutral-200 p-1 shrink-0"
                                />
                                <p className="font-bold text-sm line-clamp-2">
                                    {item.product.title}
                                </p>
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => decreaseQuantity(item.product.id)}
                                    className="w-8 h-8 border border-black flex items-center justify-center hover:bg-black hover:text-white transition cursor-pointer"
                                >
                                    -
                                </button>
                                <p className="w-6 text-center font-medium text-sm">
                                    {item.quantity}
                                </p>
                                <button
                                    onClick={() => increaseQuantity(item.product.id)}
                                    className="w-8 h-8 border border-black flex items-center justify-center hover:bg-black hover:text-white transition cursor-pointer"
                                >
                                    +
                                </button>
                            </div>

                            <p className="font-bold text-sm">
                                Total price: ${(item.quantity * item.product.price).toFixed(2)}
                            </p>

                            <div>
                                <button
                                    onClick={() => removeProduct(item.product.id)}
                                    aria-label="Remove item"
                                    className="w-8 h-8 flex items-center justify-center text-neutral-500 hover:text-black hover:border hover:border-black transition cursor-pointer"
                                >
                                    ✕
                                </button>
                            </div>

                        </div>
                    );
                })}

                {cart.length > 0 && (
                    <button
                        onClick={() => clearCart()}
                        className="border border-black px-4 py-2 text-sm hover:bg-neutral-100 transition cursor-pointer"
                    >
                        Clear cart
                    </button>
                )}
            </div>

            <div className="mt-8 pt-4 border-t border-black flex justify-between items-center font-bold text-lg">
                <span>
                    Total cart price: $
                    {cart
                        .reduce((acc, cur) => {
                            return acc + cur.product.price * cur.quantity;
                        }, 0)
                        .toFixed(2)}
                </span>
            </div>
        </div>
    );
};

export default Cart;
