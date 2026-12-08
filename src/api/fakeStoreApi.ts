import sampleProducts from '../../api-sample/products.json'
import type { Category, Product } from '../types'

const BASE_URL = 'https://fakestoreapi.com'
const REQUEST_TIMEOUT_MS = 8000

/**
 * ใช้ข้อมูลตัวอย่าง (api-sample/products.json) สำรองเมื่อ API ล่ม/เครือข่ายมีปัญหา
 * ตั้ง VITE_DISABLE_SAMPLE_FALLBACK=true ใน .env เพื่อปิด fallback
 * (ใช้ตอนสาธิต Error State + ปุ่ม Retry ในคลิปนำเสนอ)
 */
const FALLBACK_ENABLED = import.meta.env.VITE_DISABLE_SAMPLE_FALLBACK !== 'true'

const fallbackProducts: Product[] = sampleProducts as Product[]

/** Error ที่ "ไม่ควร" ใช้ข้อมูลสำรอง เช่น ไม่พบสินค้า (ไม่ใช่ปัญหาเครือข่าย) */
class NotFoundError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'NotFoundError'
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

/** ตรวจว่า JSON ที่ได้มาเป็นสินค้าจริง (Fake Store API บางครั้งตอบ 200 พร้อม body ว่าง/null) */
function isProduct(value: unknown): value is Product {
  if (!isRecord(value)) return false
  return (
    typeof value.id === 'number' &&
    typeof value.title === 'string' &&
    typeof value.price === 'number' &&
    typeof value.description === 'string' &&
    typeof value.category === 'string' &&
    typeof value.image === 'string' &&
    isRecord(value.rating) &&
    typeof value.rating.rate === 'number' &&
    typeof value.rating.count === 'number'
  )
}

function isProductList(value: unknown): value is Product[] {
  return Array.isArray(value) && value.every(isProduct)
}

function isStringList(value: unknown): value is Category[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string')
}

/** fetch + timeout + ตรวจ HTTP status + แปลง JSON อย่างปลอดภัย (คืนค่า unknown เพื่อไม่ต้องใช้ any) */
async function getJson(path: string): Promise<unknown> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
  try {
    const res = await fetch(`${BASE_URL}${path}`, { signal: controller.signal })
    if (!res.ok) throw new Error(`API Error: HTTP ${res.status}`)
    const text = await res.text()
    if (!text) return null
    return JSON.parse(text) as unknown
  } finally {
    clearTimeout(timer)
  }
}

/** ถ้าเปิด fallback → ใช้ข้อมูลสำรอง, ถ้าปิด → โยน error เพื่อให้ TanStack Query แสดง Error State */
function resolveFallback<T>(error: unknown, fallback: () => T): T {
  if (error instanceof NotFoundError || !FALLBACK_ENABLED) {
    throw error instanceof Error ? error : new Error('เชื่อมต่อ API ไม่สำเร็จ')
  }
  return fallback()
}

export async function fetchProducts(): Promise<Product[]> {
  try {
    const data = await getJson('/products')
    if (!isProductList(data) || data.length === 0) throw new Error('รูปแบบข้อมูลสินค้าไม่ถูกต้อง')
    return data
  } catch (error) {
    return resolveFallback(error, () => fallbackProducts)
  }
}

export async function fetchProductById(id: number): Promise<Product> {
  const numericId = Number(id)
  if (!Number.isFinite(numericId)) throw new NotFoundError('รหัสสินค้าไม่ถูกต้อง')

  try {
    const data = await getJson(`/products/${numericId}`)
    // Fake Store API ตอบ 200 + body ว่างเมื่อไม่มี id นี้ → ถือว่า "ไม่พบสินค้า"
    if (data === null || (isRecord(data) && Object.keys(data).length === 0)) {
      throw new NotFoundError('ไม่พบสินค้านี้')
    }
    if (!isProduct(data)) throw new Error('รูปแบบข้อมูลสินค้าไม่ถูกต้อง')
    return data
  } catch (error) {
    return resolveFallback(error, () => {
      const found = fallbackProducts.find((p) => p.id === numericId)
      if (!found) throw new NotFoundError('ไม่พบสินค้านี้')
      return found
    })
  }
}

export async function fetchCategories(): Promise<Category[]> {
  try {
    const data = await getJson('/products/categories')
    if (!isStringList(data) || data.length === 0) throw new Error('รูปแบบข้อมูลหมวดหมู่ไม่ถูกต้อง')
    return data
  } catch (error) {
    return resolveFallback(error, () => Array.from(new Set(fallbackProducts.map((p) => p.category))))
  }
}

export async function fetchProductsByCategory(category: Category): Promise<Product[]> {
  try {
    const data = await getJson(`/products/category/${encodeURIComponent(category)}`)
    if (!isProductList(data)) throw new Error('รูปแบบข้อมูลสินค้าไม่ถูกต้อง')
    return data
  } catch (error) {
    return resolveFallback(error, () => fallbackProducts.filter((p) => p.category === category))
  }
}
