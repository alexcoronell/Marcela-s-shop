import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

// Definimos el tipo para un producto dentro del carrito
export type CartItem = {
  id: number;
  nombre: string;
  precio: number;
  imagen_url: string;
  quantity: number;
};

// Definimos el estado y las acciones del store
type CartState = {
  items: CartItem[];
  addItem: (product: Omit<CartItem, 'quantity'>) => void;
  removeItem: (itemId: number) => void;
  updateQuantity: (itemId: number, quantity: number) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product) => {
        const cart = get()
        const itemIndex = cart.items.findIndex((item) => item.id === product.id)

        if (itemIndex > -1) {
          // El producto ya existe, incrementamos la cantidad
          const newItems = [...cart.items]
          newItems[itemIndex].quantity += 1
          set({ items: newItems })
        } else {
          // El producto no existe, lo añadimos al carrito
          set({ items: [...cart.items, { ...product, quantity: 1 }] })
        }
      },
      removeItem: (itemId) => {
        set({ items: get().items.filter((item) => item.id !== itemId) })
      },
      updateQuantity: (itemId, quantity) => {
        if (quantity > 0) {
          set({
            items: get().items.map((item) =>
              item.id === itemId ? { ...item, quantity } : item
            ),
          })
        } else {
          // Si la cantidad es 0 o menos, eliminamos el producto
          get().removeItem(itemId)
        }
      },
      clearCart: () => {
        set({ items: [] })
      },
    }),
    {
      name: 'cart-storage', // nombre único para el guardado en localStorage
      storage: createJSONStorage(() => localStorage),
    }
  )
)
