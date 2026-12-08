import { useProducts } from "../hooks/useProductQueries"
import ProductCard from "../components/ProductCard"
import ProductCardSkeleton from "../components/ProductCardSkeleton"
import ErrorState from "../components/ErrorState"

/** หน้าหลัก (Items Page) — แสดงรายการสินค้าทั้งหมดจาก Fake Store API (อย่างน้อย 20 รายการ) */
function HomePage() {
  const { data: products, isLoading, isError, error, refetch } = useProducts()

  return (
    <div className="max-w-6xl mx-auto px-4">
      <h1 className="text-4xl font-bold text-center mb-2 pt-10 text-blue-700">My Product✨</h1>
      <p className="text-center text-gray-400 text-sm mb-2">
        ข้อมูลสินค้าทั้งหมดดึงมาจาก Fake Store API แบบเรียลไทม์
      </p>

      {isError && (
        <ErrorState
          message={error instanceof Error ? error.message : undefined}
          onRetry={() => void refetch()}
        />
      )}

      {!isError && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 justify-items-center gap-6 p-6">
          {isLoading
            ? Array.from({ length: 8 }).map((_, index) => <ProductCardSkeleton key={index} />)
            : products?.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
    </div>
  )
}

export default HomePage
