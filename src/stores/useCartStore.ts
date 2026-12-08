import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { CartEntry } from "../types"

/**
 * Zustand = Client State เท่านั้น
 * เก็บแค่ "id" ของสินค้าที่อยู่ในตะกร้า + จำนวนชิ้น (quantity) — ไม่เก็บชื่อ/ราคา/รูปของสินค้า
 * เพราะข้อมูลสินค้าทั้งหมดเป็น Server State ที่ TanStack Query ดูแลเรื่องดึงข้อมูล + Caching ให้แล้ว
 * (ดู src/hooks/useCartProducts.ts สำหรับจุดที่นำ id เหล่านี้ไปต่อกับข้อมูลสินค้าจริงจาก Query Cache)
 */
interface CartState {
  items: CartEntry[]
  addItem: (id: number) => void
  removeItem: (id: number) => void
  setQuantity: (id: number, quantity: number) => void
  clear: () => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      addItem: (id) =>
        set((state) => {
          const exists = state.items.some((entry) => entry.id === id)
          if (exists) {
            return {
              items: state.items.map((entry) =>
                entry.id === id ? { ...entry, quantity: entry.quantity + 1 } : entry
              ),
            }
          }
          return { items: [...state.items, { id, quantity: 1 }] }
        }),

      setQuantity: (id, quantity) =>
        set((state) => {
          const safeQuantity = Number.isFinite(quantity) ? Math.max(1, Math.floor(quantity)) : 1
          return {
            items: state.items.map((entry) =>
              entry.id === id ? { ...entry, quantity: safeQuantity } : entry
            ),
          }
        }),

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((entry) => entry.id !== id),
        })),

      clear: () => set({ items: [] }),
    }),
    { name: "cart-storage" }
  )
)
