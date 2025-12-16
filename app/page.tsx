import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { Stats } from '@/components/stats'
import { BrandPartners } from '@/components/brand-partners'
import { ProductCarousel } from '@/components/product-carousel'
import { Categories } from '@/components/categories'
import { Features } from '@/components/features'
import { Location } from '@/components/location'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Stats />
      <ProductCarousel />
      <BrandPartners />
      <Categories />
      <Features />
      <Location />
      <Footer />
    </main>
  )
}
