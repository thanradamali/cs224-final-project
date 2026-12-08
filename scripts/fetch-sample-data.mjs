// รันครั้งเดียวก่อนส่งงาน: npm run fetch-sample-data
// ดึงข้อมูลจริงจาก Fake Store API มาเก็บเป็นไฟล์ตัวอย่าง api-sample/products.json
// (ตามข้อกำหนดการส่งงาน: "ไฟล์ตัวอย่างข้อมูล .json ที่ได้จาก Public API ที่เลือกใช้")
import { mkdir, writeFile } from "node:fs/promises"

const API_URL = "https://fakestoreapi.com/products"

const response = await fetch(API_URL)
if (!response.ok) {
  throw new Error(`ดึงข้อมูลตัวอย่างไม่สำเร็จ: HTTP ${response.status}`)
}

const products = await response.json()

await mkdir("api-sample", { recursive: true })
await writeFile("api-sample/products.json", JSON.stringify(products, null, 2) + "\n", "utf-8")

console.log(`บันทึก ${products.length} รายการลง api-sample/products.json เรียบร้อยแล้ว`)
