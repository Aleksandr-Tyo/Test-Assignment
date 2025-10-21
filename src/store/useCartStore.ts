import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CartItem {
    id: number
    title: string
    image: string
    price: number
    quantity: number
    brand: number
}

interface CartStore {
    cartItems: CartItem[]
    addToCart: (item: Omit<CartItem, 'quantity'>) => void
    updateQuantity: (id: number, quantity: number) => void
    removeFromCart: (id: number) => void
    clearCart: () => void
}

export const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
            cartItems: [],

            addToCart: (item) => {
                const existing = get().cartItems.find(i => i.id === item.id)
                if (existing) {
                    set({
                        cartItems: get().cartItems.map(i =>
                            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
                        ),
                    })
                } else {
                    set({ cartItems: [...get().cartItems, { ...item, quantity: 1 }] })
                }
            },

            updateQuantity: (id, quantity) => {
                set({
                    cartItems: get().cartItems.map(i =>
                        i.id === id ? { ...i, quantity: Math.max(1, quantity) } : i
                    ),
                })
            },

            removeFromCart: (id) =>
                set({ cartItems: get().cartItems.filter(i => i.id !== id) }),

            clearCart: () => set({ cartItems: [] }),
        }),
        {
            name: 'cart-storage',
        }
    )
)
