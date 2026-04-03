'use client'

import { hachiFeatures } from '@/data/products'

const FeatureSection = () => {
  return (
    <section className="relative py-24 px-4 md:px-8 bg-[#080D08]">
      <div className="max-w-6xl mx-auto space-y-20">
        {hachiFeatures.map((feature, idx) => (
          <div
            key={idx}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            style={{
              flexDirection: feature.position === 'right' ? 'row-reverse' : 'row',
            }}
          >
            {/* Text Content */}
            <div className="space-y-6 animate-slide-up" style={{ animationDelay: `${idx * 0.2}s` }}>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-[#F5F0E8] tracking-tight">
                {feature.title}
              </h3>
              <p className="text-lg text-[#C4B99A] leading-relaxed">
                {feature.description}
              </p>
              <div className="pt-4">
                <div className="inline-block w-12 h-1 bg-gradient-to-r from-[#D4A840] to-[#4A8C5C]" />
              </div>
            </div>

            {/* Image */}
            <div className="relative overflow-hidden rounded-lg border border-[#2E4A2E]">
              <img
                src={feature.image}
                alt={feature.title}
                className="w-full h-64 md:h-96 object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none" />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default FeatureSection
