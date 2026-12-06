import { CategoryGrid } from '@/components/home/CategoryGrid'
import { GoalCards } from '@/components/home/GoalCards'
import { Hero } from '@/components/home/Hero'
import { InstagramSection } from '@/components/home/InstagramSection'
import { OfferStrip } from '@/components/home/OfferStrip'
import { ResultsSection } from '@/components/home/ResultsSection'
import { StoreVisit } from '@/components/home/StoreVisit'
import { WhyChooseUs } from '@/components/home/WhyChooseUs'
import { ProductCarousel } from '@/components/product/ProductCarousel'
import { BEST_SELLERS, NEW_ARRIVALS } from '@/data/products'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export function HomePage() {
  useDocumentTitle(
    'Weight Gain & Weight Loss Experts',
    'Genuine supplements, expert guidance and real results. Shop whey protein, mass gainers, fat burners and more at Shri Ram Nutrition, Narwana.',
  )

  return (
    <>
      <Hero />
      <GoalCards />
      <CategoryGrid />
      <ProductCarousel
        eyebrow="Most wanted"
        title="Best sellers"
        description="The products customers keep coming back for — tried, trusted and actually in stock."
        products={BEST_SELLERS.slice(0, 8)}
        viewAllTo="/shop?sort=featured"
      />
      <OfferStrip />
      <ProductCarousel
        eyebrow="Just landed"
        title="New arrivals"
        description="Fresh formulas and new sizes, checked and added to the shelf this month."
        products={NEW_ARRIVALS}
        viewAllTo="/shop?sort=newest"
      />
      <ResultsSection />
      <WhyChooseUs />
      <StoreVisit />
      <InstagramSection />
    </>
  )
}
