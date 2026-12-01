import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Product = {
    id: number,
    title: string,
    price: number,
    description: string,
    category: string,
    image: string
}

type CartItem = {
    product: Product,
    quantity: number
}

type CartStore = {
    cart: CartItem[],
    addProduct: (product: Product) => void,
    removeProduct: (id: number) => void,
    decreaseQuantity: (id: number) => void,
    increaseQuantity: (id: number) => void
    clearCart: () => void
}


export const useCartStore = create<CartStore>()(
    persist(
        (setState) => ({
            cart: [],
            addProduct: (product) =>
                setState((state) => {
                    const existingItem = state.cart.find((item) => item.product.id === product.id);

                    if (existingItem) {
                        return {
                            cart: state.cart.map((item) => {
                                if (item.product.id === product.id) {
                                    return {
                                        ...item,
                                        quantity: item.quantity + 1,
                                    };
                                }
                                return item;
                            }),
                        };
                    }

                    return {
                        cart: [...state.cart, {product, quantity: 1}],
                    };
                }),

            removeProduct: (id: number) =>
                setState((state) => ({
                    cart: state.cart.filter(item => item.product.id !== id)
                })),

            decreaseQuantity: (id) =>
                setState((state) => ({
                    cart: state.cart.map((item) => {
                            if (item.product.id === id) {
                                return {
                                    ...item,
                                    quantity: item.quantity - 1
                                }
                            }
                            return item;
                        }
                    ).filter(item => item.quantity > 0)
                })),

            increaseQuantity: (id) => setState((state) => ({
                cart: state.cart.map(item => {
                    if (item.product.id === id) {
                        return {
                            ...item,
                            quantity: item.quantity + 1
                        }
                    }
                    return item;
                })
            })),

            clearCart: () => setState(() => ({cart: []}))
        }),
        {
            name: "cart-storage",
        }
    )
)