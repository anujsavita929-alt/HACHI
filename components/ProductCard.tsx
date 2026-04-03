'use client'

import { HachiProduct } from '@/data/products'

interface ProductCardProps {
  product: HachiProduct
}

const ProductCard = ({ product }: ProductCardProps) => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <span key={i} className={i < Math.floor(rating) ? 'text-[#D4A840]' : 'text-[#2E4A2E]'}>
        ★
      </span>
    ))
  }

  return (
    <div className="group relative overflow-hidden rounded-lg border border-[#2E4A2E] bg-[#162016] p-6 transition-all duration-300 hover:border-[#D4A840] hover:shadow-lg hover:shadow-[#D4A840]/20">
      {/* Product Image */}
      <div className="mb-4 h-48 overflow-hidden rounded bg-[#0D150D]">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Product Details */}
      <h3 className="text-xl font-serif font-600 text-[#F5F0E8] mb-2">
        {product.name}
      </h3>

      {/* Rating */}
      <div className="flex gap-1 mb-3">
        {renderStars(product.rating)}
        <span className="text-sm text-[#C4B99A] ml-2">
          {product.rating}
        </span>
      </div>

      {/* Description */}
      <p className="text-sm text-[#C4B99A] mb-4 line-clamp-3">
        {product.description}
      </p>

      {/* Features */}
      <div className="flex flex-wrap gap-2 mb-4">
        {product.features.slice(0, 2).map((feature, idx) => (
          <span
            key={idx}
            className="text-xs px-2 py-1 rounded bg-[#0D150D] text-[#D4A840] border border-[#2E4A2E]"
          >
            {feature}
          </span>
        ))}
      </div>

      {/* Price & CTA */}
      <div className="flex items-center justify-between">
        <span className="text-lg font-serif font-600 text-[#D4A840]">
          {product.price}
        </span>
        <button className="px-4 py-2 rounded bg-[#D4A840] text-black font-sans font-600 transition-all hover:bg-[#E8B85F] active:scale-95">
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default ProductCard
