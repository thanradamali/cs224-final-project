import { useQuery, useQueryClient } from "@tanstack/react-query"
import {
  fetchCategories,
  fetchProductById,
  fetchProducts,
  fetchProductsByCategory,
} from "../api/fakeStoreApi"
import { STALE_TIME } from "../lib/queryClient"
import type { Product } from "../types"

/**
 * หน้ารายการสินค้า (Items Page)
 * ดึงสินค้าทั้งหมดจาก API ครั้งเดียว แล้วแตกเก็บลง Query Cache รายตัวด้วย (["product", id])
 * เพื่อให้หน้า Detail / Collection ที่เปิดต่อจากหน้านี้ไม่ต้องยิง request ซ้ำ (Caching ตาม Query ครอบคลุมทั้งแอป)
 */
export function useProducts() {
  const queryClient = useQueryClient()

  return useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const products = await fetchProducts()
      products.forEach((product) => {
        queryClient.setQueryData<Product>(["product", product.id], product)
      })
      return products
    },
    staleTime: STALE_TIME,
  })
}

/** หน้ารายละเอียดสินค้า (Detail Page) — Dynamic Route ตาม :id */
export function useProduct(id: number) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProductById(id),
    staleTime: STALE_TIME,
    enabled: Number.isFinite(id),
  })
}

/** หน้าพิเศษ (Custom Extended Page): รายชื่อหมวดหมู่ทั้งหมด */
export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
    staleTime: STALE_TIME,
  })
}

/** หน้าพิเศษ (Custom Extended Page): สินค้าตามหมวดหมู่ที่ผู้ใช้เลือก */
export function useProductsByCategory(category: string | null) {
  return useQuery({
    queryKey: ["products", "category", category],
    queryFn: () => fetchProductsByCategory(category as string),
    staleTime: STALE_TIME,
    enabled: category !== null,
  })
}
