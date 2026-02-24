import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Dish } from '../types'

interface CartItem {
  dish: Dish
  quantity: number
  specialInstructions?: string
}

interface CartState {
  items: CartItem[]
  isOpen: boolean
  addItem: (dish: Dish, quantity?: number, specialInstructions?: string) => void
  removeItem: (dishId: string) => void
  updateQuantity: (dishId: string, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  setCartOpen: (open: boolean) => void
  getTotal: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      addItem: (dish, quantity = 1, specialInstructions) => {
        const items = get().items
        const existingItem = items.find(item => item.dish.id === dish.id)
        
        if (existingItem) {
          set({
            items: items.map(item =>
              item.dish.id === dish.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          })
        } else {
          set({ items: [...items, { dish, quantity, specialInstructions }] })
        }
      },
      removeItem: (dishId) => {
        set({ items: get().items.filter(item => item.dish.id !== dishId) })
      },
      updateQuantity: (dishId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(dishId)
          return
        }
        set({
          items: get().items.map(item =>
            item.dish.id === dishId ? { ...item, quantity } : item
          )
        })
      },
      clearCart: () => set({ items: [] }),
      toggleCart: () => set({ isOpen: !get().isOpen }),
      setCartOpen: (open) => set({ isOpen: open }),
      getTotal: () => {
        return get().items.reduce(
          (total, item) => total + item.dish.price * item.quantity,
          0
        )
      },
    }),
    {
      name: 'peking-kitty-cart',
    }
  )
)
