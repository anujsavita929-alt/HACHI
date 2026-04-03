import HeroCanvasAnimation from '@/components/HeroCanvasAnimation'
import ProductSection from '@/components/ProductSection'
import FeatureSection from '@/components/FeatureSection'
import FinalCTA from '@/components/FinalCTA'

export default function Home() {
  return (
    <main className="bg-[#080D08]">
      <HeroCanvasAnimation />
      <ProductSection />
      <FeatureSection />
      <FinalCTA />
    </main>
  )
}
