# CS240 Final Project — สรุปสิ่งที่ทำเพิ่ม และสิ่งที่ต้องทำต่อ

โปรเจกต์นี้ต่อยอดจากงาน Week 12 (Product Cart เดิม) ให้ครบตามข้อกำหนด Final Project:
**Modern Decoupled SPA: React Router + Zustand + TanStack Query**

## สิ่งที่ทำเพิ่ม/แก้ไขแล้ว

1. **Data Source** — เปลี่ยนจากข้อมูล mock ในไฟล์ (`src/data/products.ts`, 8 รายการ) มาเป็น
   [Fake Store API](https://fakestoreapi.com/docs) (Public REST API, 20 รายการ) ผ่าน
   `src/api/fakeStoreApi.ts`
2. **TanStack Query (React Query v5)** — ติดตั้งใหม่ (`@tanstack/react-query`), ตั้งค่า `staleTime`
   กลางที่ `src/lib/queryClient.ts`, ครอบ `<App />` ด้วย `QueryClientProvider` ใน `src/main.tsx`,
   และสร้าง hooks ที่ `src/hooks/useProductQueries.ts` (`useProducts`, `useProduct`, `useCategories`,
   `useProductsByCategory`) — ดูแล Server State + Caching ทั้งหมด ไม่มีการใช้ `useEffect + useState`
   ดึงข้อมูลเองที่ไหนเลย
3. **Zustand** (`src/stores/useCartStore.ts`) — ปรับให้เก็บเฉพาะ `{ id, quantity }` ของสินค้าใน
   ตะกร้า/คอลเลกชัน (Client State) เท่านั้น **ไม่มีการก๊อปปี้ข้อมูลสินค้าทั้งก้อนจาก API มาเก็บซ้ำ**
   ส่วนรายละเอียดสินค้าจะถูกต่อเข้ากับ Query Cache ผ่าน `src/hooks/useCartProducts.ts`
4. **5 หน้าตามข้อกำหนด:**
   - Items Page: `src/pages/HomePage.tsx` (route `/`)
   - Detail Page: `src/pages/ProductDetailPage.tsx` (route `/product/:id`, Dynamic Route)
   - Personal Collection (Product Cart): `src/pages/CartPage.tsx` (route `/cart`)
   - About Page: `src/pages/AboutPage.tsx` (route `/about`)
   - Custom Extended Page (เพิ่มใหม่): `src/pages/CategoriesPage.tsx` (route `/categories`) —
     เรียกดูสินค้าแยกตามหมวดหมู่จาก API
5. **Loading / Error State ทุกจุดที่เรียก API** — `src/components/ProductCardSkeleton.tsx`,
   skeleton เฉพาะหน้า Detail/Cart, และ `src/components/ErrorState.tsx` (มีปุ่ม "ลองใหม่อีกครั้ง")
6. **TypeScript** — กำหนด interface ให้ข้อมูล API ทั้งหมด (`src/types.ts`), ไม่มีการใช้ `any` ที่ไหนเลย
7. **ลบไฟล์/โค้ดที่ไม่ใช้แล้ว** — `src/data/products.ts`, `src/components/Cart.tsx` (ซ้ำซ้อนกับ
   `CartPage.tsx` และไม่มีใครเรียกใช้), รูปภาพสินค้าเก่าใน `public/` ที่ไม่ได้ใช้แล้ว, โฟลเดอร์
   `dist/` (ลบตามข้อกำหนดก่อนส่งงาน)

## ⚠️ สิ่งที่ "ต้องทำต่อ" ก่อนส่งงานจริง (สำคัญ)

ไฟล์นี้ถูกแก้ไขในระบบที่ **ไม่มีอินเทอร์เน็ตสำหรับ `npm install`** และไม่มี Node modules ติดตั้งไว้
จึงไม่สามารถรัน `npm install`, `npm run dev`, หรือ `npm run build` เพื่อทดสอบจริงให้ได้ — โค้ดเขียน
ตาม API ของแต่ละไลบรารีอย่างระมัดระวัง แต่ **ควรทดสอบรันจริงก่อนส่งงานเสมอ**

1. **ติดตั้ง dependency ใหม่ที่เพิ่มเข้าไป:**
   ```bash
   npm install
   npm run dev
   ```
2. **แก้ข้อมูลสมาชิกคนที่ 3 ในหน้า About** — ที่ `src/pages/AboutPage.tsx` อาเรย์ `team` (รายการสุดท้าย)
   ใส่ชื่อ-นามสกุล, ชื่อเล่น, รหัสนักศึกษาจริงแทนข้อความ placeholder
3. **ใส่ "หน้าที่ในโปรเจกต์" ของสมาชิกทั้ง 3 คน** — ตอนนี้เว้นเป็น "หน้าที่คนที่ 1/2/3" ไว้ตามที่แจ้ง
4. **เปลี่ยนรูปสมาชิกคนที่ 2 และ 3** — ตอนนี้ใช้ `public/avatar-placeholder.svg` แทนรูปจริง (มีป้าย
   "TODO" กำกับไว้ในหน้า About) ให้แทนที่ด้วยไฟล์รูปจริงแล้วแก้ `photo` ในอาเรย์ `team`
5. **สร้างไฟล์ตัวอย่างข้อมูล API ตามจริง** — รัน `npm run fetch-sample-data` (ต้องมีอินเทอร์เน็ต)
   จะได้ไฟล์ `api-sample/products.json` จาก Fake Store API จริง ใส่แนบไว้ในไฟล์ Zip ตามข้อกำหนด
6. **ถ่ายภาพหน้าจอ (Screenshots)** — ดูรายการที่ต้องถ่ายใน `screenshots/README.md` แล้ววางไฟล์ภาพ
   ไว้ในโฟลเดอร์ `screenshots/`
7. **Deploy / Repository / วิดีโอนำเสนอ** — ตามข้อกำหนดการส่งงาน (Live Deployment แนะนำ Vercel/
   Netlify/Cloudflare Pages — มีไฟล์ `public/_redirects` รองรับ Netlify ไว้แล้ว, ลิงก์ Repository,
   คลิปวิดีโอนำเสนอ 15 นาที)
8. **ก่อน Zip ส่งงาน** — ลบ `node_modules/` และ `dist/` ออกก่อน แล้วตั้งชื่อไฟล์ตามรูปแบบ
   `FinalProject_รหัสนักศึกษา_ชื่อเว็บ.zip`

## หมายเหตุเรื่อง API ที่เลือกใช้

เลือกใช้ **Fake Store API** เพราะมีสินค้าให้ตรงกับเงื่อนไขขั้นต่ำ (20 รายการ) พอดี และต่อยอดจาก
ธีม "ตะกร้าสินค้า" ของโปรเจกต์เดิมได้โดยไม่ต้องเปลี่ยนดีไซน์/สไตล์ของหน้าเว็บเลย (เปลี่ยนเฉพาะ
แหล่งข้อมูลและโครงสร้างโค้ดด้านใน) หากต้องการเปลี่ยนไปใช้ API อื่น ให้แก้ที่ `src/api/fakeStoreApi.ts`
และ `src/types.ts` เป็นหลัก
