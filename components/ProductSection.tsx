'use client'

import { hachiProducts } from '@/data/products'
import ProductCard from './ProductCard'

const ProductSection = () => {
  return (
    <section className="relative py-20 px-4 md:px-8 bg-[#0D150D]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-[#F5F0E8] mb-4 tracking-tight">
            Our Menu
          </h2>
          <p className="text-lg text-[#C4B99A] max-w-2xl mx-auto">
            Crafted fresh every day. From our kitchen to your bowl, every dish tells a story of passion and flavor.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {hachiProducts.map((product, idx) => (
            <div
              key={product.id}
              style={{
                animation: `slideUp 0.6s ease-out ${idx * 0.1}s both`,
              }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProductSection
