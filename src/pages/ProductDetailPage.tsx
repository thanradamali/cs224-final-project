import { Link, useParams } from "react-router"
import { useProduct } from "../hooks/useProductQueries"
import { useCartStore } from "../stores/useCartStore"
import ErrorState from "../components/ErrorState"

/** หน้ารายละเอียดสินค้า (Detail Page) — Dynamic Route /product/:id */
function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const productId = Number(id)
  const addItem = useCartStore((state) => state.addItem)

  const { data: product, isLoading, isError, error, refetch } = useProduct(productId)

  if (!Number.isFinite(productId)) {
    return (
      <div className="max-w-3xl mx-4 sm:mx-auto mt-6 rounded-3xl bg-white p-6 shadow-md text-center">
        <h2 className="text-2xl font-bold text-gray-600 mb-4">ไม่พบสินค้า</h2>
        <p className="text-gray-500 mb-6">รหัสสินค้าไม่ถูกต้อง</p>
        <Link to="/" className="btn btn-primary">
          กลับหน้าแรก
        </Link>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-4 sm:mx-auto mt-6 rounded-3xl bg-white p-6 shadow-md animate-pulse">
        <div className="flex flex-col sm:flex-row gap-8">
          <div className="w-full sm:w-1/2 aspect-square rounded-2xl bg-gray-200" />
          <div className="w-full sm:w-1/2 flex flex-col justify-center gap-4">
            <div className="h-8 w-3/4 rounded-full bg-gray-200" />
            <div className="h-4 w-full rounded-full bg-gray-200" />
            <div className="h-4 w-5/6 rounded-full bg-gray-200" />
            <div className="h-8 w-1/3 rounded-full bg-gray-200" />
            <div className="h-11 w-40 rounded-full bg-gray-200" />
          </div>
        </div>
      </div>
    )
  }

  if (isError || !product) {
    return (
      <div className="max-w-3xl mx-4 sm:mx-auto mt-6 rounded-3xl bg-white p-6 shadow-md">
        <ErrorState
          message={error instanceof Error ? error.message : "ไม่พบสินค้าที่คุณค้นหาในระบบ"}
          onRetry={() => void refetch()}
        />
        <div className="text-center">
          <Link to="/" className="btn btn-outline btn-primary">
            กลับหน้าแรก
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-4 sm:mx-auto mt-6 rounded-3xl bg-white p-6 shadow-md">
      <Link to="/" className="inline-block mb-4 text-blue-600 hover:underline">
        ← กลับหน้าแรก
      </Link>

      <div className="flex flex-col sm:flex-row gap-8">
        <div className="w-full sm:w-1/2">
          <img
            src={product.image}
            alt={product.title}
            className="w-full rounded-2xl shadow-md object-contain aspect-square bg-white border"
          />
        </div>

        <div className="w-full sm:w-1/2 flex flex-col justify-center">
          <span className="badge badge-primary capitalize mb-2 w-fit">{product.category}</span>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">{product.title}</h2>
          <p className="text-gray-600 mb-2 text-lg">{product.description}</p>
          <p className="text-sm text-gray-400 mb-4">
            ⭐ {product.rating.rate.toFixed(1)} ({product.rating.count} รีวิว)
          </p>
          <p className="text-3xl font-bold text-blue-700 mb-6">${product.price.toFixed(2)}</p>

          <button className="btn btn-primary btn-lg w-fit" onClick={() => addItem(product.id)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailPage
