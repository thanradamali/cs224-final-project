import { Link } from "react-router"
import { useCartStore } from "../stores/useCartStore"
import type { Product } from "../types"

interface ProductCardProps {
  product: Product
}

function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)

  return (
    <Link
      to={`/product/${product.id}`}
      className="w-64 rounded-3xl bg-white p-4 text-gray-800 shadow-md font-bold text-center flex flex-col hover:shadow-lg transition-shadow group"
    >
      <figure className="relative">
        <img
          className="border-2 rounded-3xl w-full aspect-square object-contain bg-white group-hover:scale-105 transition-transform"
          src={product.image}
          alt={product.title}
          loading="lazy"
        />
        <span className="badge badge-sm badge-primary absolute top-2 left-2 capitalize font-normal">
          {product.category}
        </span>
      </figure>

      <p className="mt-2 text-sm line-clamp-2">{product.title}</p>

      <p className="font-light text-xs mt-1.5 grow line-clamp-2">{product.description}</p>

      <div className="flex items-center justify-between mt-2 gap-2">
        <p className="text-2xl text-blue-700">${product.price.toFixed(2)}</p>
        <button
          className="btn btn-primary text-xs"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            addItem(product.id)
          }}
        >
          Buy Now
        </button>
      </div>
    </Link>
  )
}

export default ProductCard
