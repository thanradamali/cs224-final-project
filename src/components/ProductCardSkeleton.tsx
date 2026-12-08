/** Skeleton Loader ขนาดเท่า ProductCard จริง ใช้ตอน isLoading ของรายการสินค้า */
function ProductCardSkeleton() {
  return (
    <div className="w-64 rounded-3xl bg-white p-4 shadow-md flex flex-col animate-pulse" aria-hidden="true">
      <div className="aspect-square w-full rounded-3xl bg-gray-200" />
      <div className="mt-3 h-4 w-3/4 rounded-full bg-gray-200" />
      <div className="mt-2 h-3 w-full rounded-full bg-gray-200" />
      <div className="mt-1 h-3 w-5/6 rounded-full bg-gray-200" />
      <div className="mt-3 flex items-center justify-between">
        <div className="h-6 w-14 rounded-full bg-gray-200" />
        <div className="h-7 w-16 rounded-full bg-gray-200" />
      </div>
    </div>
  )
}

export default ProductCardSkeleton
