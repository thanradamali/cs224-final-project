// ข้อมูลที่มาจาก Public REST API (Fake Store API) — ต้องกำหนด Type ให้ครบ ห้ามใช้ any

export interface ProductRating {
  rate: number
  count: number
}

/** รูปร่างข้อมูลสินค้าตามที่ Fake Store API ส่งกลับมาจริง (Server State) */
export interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating: ProductRating
}

/** รายชื่อหมวดหมู่สินค้า (Fake Store API คืนค่าเป็น string[]) */
export type Category = string

/**
 * Client State ของ "คอลเลกชันส่วนตัว" (ตะกร้าสินค้า)
 * เก็บเฉพาะ id ของสินค้า + จำนวนที่เลือกเท่านั้น — "ห้าม" ก้อปปี้ข้อมูลสินค้าทั้งก้อนจาก API มาเก็บซ้ำ
 * ข้อมูลรายละเอียดสินค้า (ราคา/ชื่อ/รูป) จะถูกดึงจาก TanStack Query Cache ตาม id นี้เสมอ
 */
export interface CartEntry {
  id: number
  quantity: number
}
