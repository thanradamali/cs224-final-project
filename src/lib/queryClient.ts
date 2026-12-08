import { QueryClient } from "@tanstack/react-query"

/**
 * ค่า staleTime กลาง: ข้อมูลสินค้าจาก API เปลี่ยนไม่บ่อย จึงตั้งให้ "สด" อยู่ได้ 5 นาที
 * ก่อนที่ TanStack Query จะ refetch ใหม่โดยอัตโนมัติ (ลดการยิง request ซ้ำ ๆ โดยไม่จำเป็น)
 */
export const STALE_TIME = 5 * 60 * 1000 // 5 นาที

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: STALE_TIME,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})
