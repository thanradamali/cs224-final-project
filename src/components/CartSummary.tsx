import type { CartProductRow } from "../hooks/useCartProducts"

interface CartSummaryProps {
  rows: CartProductRow[]
}

/** สรุปยอดรวม — คำนวณจากราคา (Server State ที่โหลดสำเร็จแล้วเท่านั้น) คูณจำนวน (Client State) */
function CartSummary({ rows }: CartSummaryProps) {
  const loadedRows = rows.filter((row) => row.product !== undefined)
  const totalAmount = rows.reduce((sum, row) => sum + row.quantity, 0)
  const totalPrice = loadedRows.reduce((sum, row) => sum + (row.product?.price ?? 0) * row.quantity, 0)
  const hasUnloaded = loadedRows.length < rows.length

  return (
    <div className="mt-4 space-y-1">
      <div className="flex justify-between text-sm text-gray-500 font-bold">
        <span>จำนวนชิ้นรวม</span>
        <span>{totalAmount} ชิ้น</span>
      </div>
      <div className="flex justify-between text-lg font-bold">
        <span className="text-gray-500">ราคารวมทั้งหมด (Total Price)</span>
        <span className="text-blue-600">${totalPrice.toFixed(2)}</span>
      </div>
      {hasUnloaded && (
        <p className="text-xs text-gray-400 text-right">* ยอดรวมยังไม่รวมรายการที่โหลดไม่สำเร็จด้านบน</p>
      )}
    </div>
  )
}

export default CartSummary
