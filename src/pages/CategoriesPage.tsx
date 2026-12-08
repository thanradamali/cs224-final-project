import { useState } from "react"
import { useCategories, useProductsByCategory } from "../hooks/useProductQueries"
import ProductCard from "../components/ProductCard"
import ProductCardSkeleton from "../components/ProductCardSkeleton"
import ErrorState from "../components/ErrorState"

/**
 * หน้าพิเศษ (Custom Extended Page): เรียกดูสินค้าแยกตามหมวดหมู่
 * - ดึงรายชื่อหมวดหมู่จาก /products/categories (TanStack Query)
 * - เมื่อเลือกหมวดหมู่ (Client-side UI state ชั่วคราวด้วย useState) จะดึงสินค้าของหมวดนั้นจาก
 *   /products/category/:category แยกต่างหาก พร้อม Loading / Error state ของตัวเอง
 */
function CategoriesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const {
    data: categories,
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
    error: categoriesErrorObj,
    refetch: refetchCategories,
  } = useCategories()

  const {
    data: products,
    isLoading: isProductsLoading,
    isError: isProductsError,
    error: productsErrorObj,
    refetch: refetchProducts,
  } = useProductsByCategory(selectedCategory)

  return (
    <div className="max-w-6xl mx-auto px-4">
      <h1 className="text-4xl font-bold text-center mb-2 pt-10 text-blue-700">เลือกชมตามหมวดหมู่</h1>
      <p className="text-center text-gray-400 text-sm mb-8">
        หน้าพิเศษ (Custom Extended Page) — เรียกดูสินค้าแยกตามหมวดหมู่จาก Fake Store API
      </p>

      {isCategoriesError ? (
        <ErrorState
          message={categoriesErrorObj instanceof Error ? categoriesErrorObj.message : undefined}
          onRetry={() => void refetchCategories()}
        />
      ) : (
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {isCategoriesLoading
            ? Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="h-10 w-28 rounded-full bg-gray-200 animate-pulse" />
              ))
            : categories?.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`btn rounded-full capitalize ${
                    selectedCategory === category ? "btn-primary" : "btn-outline btn-primary"
                  }`}
                >
                  {category}
                </button>
              ))}
        </div>
      )}

      {selectedCategory === null && !isCategoriesLoading && !isCategoriesError && (
        <p className="text-center text-gray-400 py-12">เลือกหมวดหมู่ด้านบนเพื่อดูสินค้าในหมวดนั้น</p>
      )}

      {selectedCategory !== null && isProductsError && (
        <ErrorState
          message={productsErrorObj instanceof Error ? productsErrorObj.message : undefined}
          onRetry={() => void refetchProducts()}
        />
      )}

      {selectedCategory !== null && !isProductsError && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 justify-items-center gap-6 p-6">
          {isProductsLoading
            ? Array.from({ length: 4 }).map((_, index) => <ProductCardSkeleton key={index} />)
            : products?.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
    </div>
  )
}

export default CategoriesPage
