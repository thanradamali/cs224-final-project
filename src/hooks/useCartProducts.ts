import { useQueries } from "@tanstack/react-query"
import { fetchProductById } from "../api/fakeStoreApi"
import { STALE_TIME } from "../lib/queryClient"
import { useCartStore } from "../stores/useCartStore"
import type { Product } from "../types"

export interface CartProductRow {
  id: number
  quantity: number
  product: Product | undefined
  isLoading: boolean
  isError: boolean
  refetch: () => void
}

/**
 * รวมข้อมูล Client State (id + quantity จาก Zustand) เข้ากับ Server State (รายละเอียดสินค้าจาก
 * TanStack Query) สำหรับหน้าคอลเลกชัน/ตะกร้า — เป็นจุดเดียวที่ "ต่อ" สอง store เข้าด้วยกัน
 * โดย Zustand ไม่รู้จักข้อมูลสินค้าเลย และ TanStack Query ไม่รู้จักจำนวนที่ผู้ใช้เลือกเลย
 */
export function useCartProducts() {
  const entries = useCartStore((state) => state.items)

  const results = useQueries({
    queries: entries.map((entry) => ({
      queryKey: ["product", entry.id],
      queryFn: () => fetchProductById(entry.id),
      staleTime: STALE_TIME,
    })),
  })

  const rows: CartProductRow[] = entries.map((entry, index) => {
    const result = results[index]
    return {
      id: entry.id,
      quantity: entry.quantity,
      product: result?.data,
      isLoading: result?.isLoading ?? false,
      isError: result?.isError ?? false,
      refetch: () => {
        void result?.refetch()
      },
    }
  })

  return {
    rows,
    isLoading: rows.some((row) => row.isLoading),
    isError: rows.some((row) => row.isError),
    refetchAll: () => {
      results.forEach((result) => {
        void result.refetch()
      })
    },
  }
}
