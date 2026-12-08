import type { CartProductRow } from "../hooks/useCartProducts"
import { useCartStore } from "../stores/useCartStore"

interface CartItemRowProps {
  row: CartProductRow
}

/** แถวสินค้าในตะกร้า — quantity มาจาก Zustand (Client State), รายละเอียดสินค้ามาจาก TanStack Query (Server State) */
function CartItemRow({ row }: CartItemRowProps) {
  const setQuantity = useCartStore((state) => state.setQuantity)
  const removeItem = useCartStore((state) => state.removeItem)

  if (row.isLoading) {
    return (
      <div className="flex items-center gap-3 border-b border-gray-200 py-3 animate-pulse">
        <div className="w-16 h-16 rounded-xl bg-gray-200" />
        <div className="grow min-w-32 space-y-2">
          <div className="h-4 w-2/3 rounded-full bg-gray-200" />
          <div className="h-3 w-1/3 rounded-full bg-gray-200" />
        </div>
      </div>
    )
  }

  if (row.isError || !row.product) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 py-3">
        <p className="text-sm text-gray-400">โหลดข้อมูลสินค้า #{row.id} ไม่สำเร็จ</p>
        <div className="flex items-center gap-2">
          <button className="btn btn-xs btn-outline btn-primary" onClick={row.refetch}>
            ลองใหม่
          </button>
          <button
            className="btn btn-xs btn-error btn-outline"
            onClick={() => removeItem(row.id)}
            aria-label="ลบรายการนี้"
          >
            🗑 ลบ
          </button>
        </div>
      </div>
    )
  }

  const { product, quantity } = row

  return (
    <div className="flex flex-wrap items-center gap-3 border-b border-gray-200 py-3 ">
      <img
        src={product.image}
        alt={product.title}
        className="w-16 h-16 rounded-xl object-contain bg-white border "
      />

      <div className="grow min-w-32">
        <p className="font-bold text-sm text-gray-800 line-clamp-1">{product.title}</p>
        <p className="text-xs text-gray-500">${product.price.toFixed(2)} / ชิ้น</p>
      </div>

      <div className="inline-flex items-center rounded-full border border-blue-600 bg-white overflow-hidden">
        <button
          className="w-8 h-8 text-blue-600 text-lg leading-none hover:bg-blue-50 disabled:text-gray-300 disabled:hover:bg-white cursor-pointer disabled:cursor-not-allowed"
          onClick={() => setQuantity(row.id, quantity - 1)}
          disabled={quantity <= 1}
          aria-label="ลดจำนวน"
        >
          −
        </button>

        <input
          type="number"
          min={1}
          value={quantity}
          onChange={(e) => setQuantity(row.id, Number(e.target.value))}
          className="w-10 h-8 text-center text-sm font-bold text-black bg-white outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          aria-label="จำนวน"
        />

        <button
          className="w-8 h-8 text-blue-600 text-lg leading-none hover:bg-blue-50 cursor-pointer"
          onClick={() => setQuantity(row.id, quantity + 1)}
          aria-label="เพิ่มจำนวน"
        >
          +
        </button>
      </div>

      <p className="w-24 text-right font-bold text-blue-600">
        ${(product.price * quantity).toFixed(2)}
      </p>

      <button
        className="btn btn-sm btn-error btn-outline"
        onClick={() => removeItem(row.id)}
        aria-label={`ลบ ${product.title}`}
      >
        🗑 ลบ
      </button>
    </div>
  )
}

export default CartItemRow
