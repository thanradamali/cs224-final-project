import { useCartStore } from "../stores/useCartStore"
import { useCartProducts } from "../hooks/useCartProducts"
import CartItemRow from "../components/CartItemRow"
import CartSummary from "../components/CartSummary"

/**
 * ระบบคอลเลกชันส่วนตัว (Personal Collection System) — "Product Cart"
 * Zustand เก็บแค่ id + quantity, ส่วนรายละเอียดสินค้าทั้งหมดมาจาก TanStack Query (useCartProducts)
 */
function CartPage() {
  const clear = useCartStore((state) => state.clear)
  const { rows, refetchAll } = useCartProducts()

  const handleCheckout = () => {
    alert("สั่งซื้อสินค้าเรียบร้อยแล้ว ขอบคุณที่ใช้บริการ!")
    clear()
  }

  if (rows.length === 0) {
    return (
      <div className="max-w-3xl mx-4 sm:mx-auto mt-6 rounded-3xl bg-white p-6 shadow-md">
        <h2 className="text-2xl font-bold flex items-center gap-2 text-gray-600 mb-6">Product Cart</h2>
        <div className="flex flex-col items-center justify-center gap-2 py-12 text-gray-400">
          <span className="text-6xl" aria-hidden="true">
            🛒
          </span>
          <p className="text-lg font-bold">กรุณาเลือก Product</p>
          <p className="text-sm">ตะกร้าของคุณยังว่างอยู่</p>
        </div>
      </div>
    )
  }

  const hasError = rows.some((row) => row.isError)

  return (
    <div className="max-w-3xl mx-4 sm:mx-auto mt-6 rounded-3xl bg-white p-6 shadow-md">
      <h2 className="text-2xl font-bold flex items-center gap-2 text-gray-600 mb-6">
        Product Cart
        <span className="badge badge-primary">{rows.length}</span>
      </h2>

      {hasError && (
        <div className="flex items-center justify-between gap-3 mb-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-500">
          <span>มีบางรายการโหลดไม่สำเร็จ</span>
          <button className="btn btn-xs btn-error btn-outline" onClick={refetchAll}>
            ลองใหม่ทั้งหมด
          </button>
        </div>
      )}

      {rows.map((row) => (
        <CartItemRow key={row.id} row={row} />
      ))}

      <CartSummary rows={rows} />

      <button className="btn btn-primary w-full mt-4" onClick={handleCheckout}>
        สั่งซื้อ / ชำระเงิน
      </button>
    </div>
  )
}

export default CartPage
