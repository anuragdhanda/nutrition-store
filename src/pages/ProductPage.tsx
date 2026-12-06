import { useState, type MouseEvent } from 'react'
import {
  BadgeCheck,
  Banknote,
  ChevronRight,
  Heart,
  Minus,
  MessageCircle,
  Plus,
  RotateCcw,
  SearchPlus,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Button, buttonStyles } from '@/components/ui/Button'
import { QuantityStepper } from '@/components/ui/QuantityStepper'
import { Rating } from '@/components/ui/Rating'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ProductCard } from '@/components/product/ProductCard'
import { ProductImage } from '@/components/product/ProductImage'
import { getProductBySlug, getRelatedProducts } from '@/data/products'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { discountPercent, formatINR } from '@/lib/utils'
import { whatsappLink } from '@/lib/whatsapp'
import { useCartStore } from '@/store/cartStore'
import { useToastStore } from '@/store/toastStore'
import { useWishlistStore } from '@/store/wishlistStore'
import type { Product } from '@/types'
import { NotFoundPage } from '@/pages/NotFoundPage'

const REVIEWS = [
  {
    id: 'rev-1',
    name: 'Rahul S.',
    city: 'Narwana',
    rating: 5,
    date: '12 Nov 2026',
    title: 'Mixes clean, no bloating',
    text: 'I have been using this for six weeks. Mixes easily in water and does not feel heavy. The team helped me pick the right flavour and quantity.',
    verified: true,
  },
  {
    id: 'rev-2',
    name: 'Neha K.',
    city: 'Jind',
    rating: 5,
    date: '28 Oct 2026',
    title: 'Genuine product, fast delivery',
    text: 'Batch code checked and delivery reached in two days. Price was better than what I found online for the same pack.',
    verified: true,
  },
  {
    id: 'rev-3',
    name: 'Vikas B.',
    city: 'Kaithal',
    rating: 4,
    date: '03 Oct 2026',
    title: 'Good value for the price',
    text: 'Taste is good and the scoop is accurate. I would have liked a larger size option, but overall a solid buy.',
    verified: true,
  },
  {
    id: 'rev-4',
    name: 'Aman',
    city: 'Rohtak',
    rating: 5,
    date: '18 Sep 2026',
    title: 'Diet guidance made the difference',
    text: 'The product is good, but the free diet guidance is what actually helped. Simple food swaps and a training routine I could follow.',
    verified: true,
  },
]

const ratingBreakdown = [
  { stars: 5, percent: 78 },
  { stars: 4, percent: 14 },
  { stars: 3, percent: 5 },
  { stars: 2, percent: 2 },
  { stars: 1, percent: 1 },
]

type ProductTab = 'description' | 'nutrition' | 'usage' | 'reviews'

function ProductDetail({ product }: { product: Product }) {
  const navigate = useNavigate()
  const [activeImage, setActiveImage] = useState(0)
  const [flavor, setFlavor] = useState(product.flavors[0])
  const [size, setSize] = useState(product.sizes[0])
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState<ProductTab>('description')
  const [zoomed, setZoomed] = useState(false)
  const [zoomOrigin, setZoomOrigin] = useState('50% 50%')
  const [imageLoaded, setImageLoaded] = useState(false)
  const [helpfulIds, setHelpfulIds] = useState<string[]>([])

  const addItem = useCartStore((state) => state.addItem)
  const wishlistIds = useWishlistStore((state) => state.ids)
  const toggleWishlist = useWishlistStore((state) => state.toggle)
  const addToast = useToastStore((state) => state.addToast)
  const isWished = wishlistIds.includes(product.id)
  const off = discountPercent(product.price, product.mrp)
  const outOfStock = product.stock === 0
  const related = getRelatedProducts(product, 4)

  const relatedHref = `/shop?category=${product.category}`
  const enquiry = whatsappLink(
    `Hi Shri Ram Nutrition! I want to order:\n\n${product.name}\nFlavour: ${flavor}\nSize: ${size}\nQty: ${quantity}\nPrice: ${formatINR(product.price)}\n\nPlease confirm availability and delivery.`,
  )

  const addToCart = () => {
    if (outOfStock) return
    addItem(product, { flavor, size, quantity })
    addToast({
      type: 'success',
      title: 'Added to cart',
      description: `${product.name} · ${flavor} · ${size}`,
    })
  }

  const buyNow = () => {
    if (outOfStock) return
    addItem(product, { flavor, size, quantity })
    navigate('/checkout')
  }

  const handleWishlist = () => {
    const added = toggleWishlist(product.id)
    addToast({
      type: added ? 'success' : 'info',
      title: added ? 'Saved to wishlist' : 'Removed from wishlist',
      description: product.name,
    })
  }

  const handleZoomMove = (event: MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width) * 100
    const y = ((event.clientY - bounds.top) / bounds.height) * 100
    setZoomOrigin(`${x}% ${y}%`)
  }

  return (
    <>
      <div className="container-wide pb-28 pt-5 sm:pt-7 lg:pb-16">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Shop', to: '/shop' },
            { label: product.categoryName, to: relatedHref },
            { label: product.name },
          ]}
        />

        <div className="grid gap-7 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 xl:gap-16">
          {/* Gallery */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="grid gap-2 sm:grid-cols-[84px_1fr] sm:gap-3">
              <div className="order-2 flex gap-2 sm:order-1 sm:flex-col">
                {product.images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => {
                      setActiveImage(index)
                      setImageLoaded(false)
                      setZoomed(false)
                    }}
                    className={`w-16 shrink-0 overflow-hidden rounded-md border-2 bg-soft p-1 transition focus-ring sm:w-full dark:bg-white/5 ${
                      activeImage === index ? 'border-ink dark:border-gold' : 'border-transparent hover:border-line dark:hover:border-white/20'
                    }`}
                    aria-label={`View image ${index + 1} of ${product.name}`}
                    aria-pressed={activeImage === index}
                  >
                    <img src={image} alt="" className="aspect-square w-full object-contain" loading="lazy" />
                  </button>
                ))}
                <div className="flex w-16 shrink-0 flex-col items-center justify-center rounded-md border border-line bg-soft p-1 text-center dark:border-white/10 dark:bg-white/5 sm:w-full">
                  <ShieldCheck className="h-4 w-4 text-gold" aria-hidden="true" />
                  <p className="mt-1 text-[8px] font-semibold uppercase tracking-[0.08em] text-muted dark:text-white/45">
                    100% authentic
                  </p>
                </div>
              </div>

              <div className="order-1 sm:order-2">
                <div
                  className="group relative overflow-hidden rounded-lg border border-line bg-soft dark:border-white/10 dark:bg-white/[0.04]"
                  onMouseEnter={() => setZoomed(true)}
                  onMouseLeave={() => setZoomed(false)}
                  onMouseMove={handleZoomMove}
                  onClick={() => {
                    // Tap-to-zoom improves the gallery on touch devices.
                    if (window.matchMedia('(hover: none)').matches) setZoomed((value) => !value)
                  }}
                >
                  <div className="aspect-square w-full">
                    {!imageLoaded && <div className="absolute inset-0 animate-pulse bg-soft dark:bg-white/5" aria-hidden="true" />}
                    <img
                      src={product.images[activeImage]}
                      alt={`${product.brand} ${product.name} — image ${activeImage + 1}`}
                      onLoad={() => setImageLoaded(true)}
                      className={`h-full w-full object-contain p-4 transition-transform duration-300 sm:p-8 ${
                        imageLoaded ? 'opacity-100' : 'opacity-0'
                      } ${zoomed ? 'scale-[1.85]' : 'scale-100'}`}
                      style={{ transformOrigin: zoomOrigin }}
                      loading="eager"
                    />
                  </div>

                  <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
                    {product.bestSeller && <Badge variant="dark">Best seller</Badge>}
                    {product.isNew && <Badge variant="gold">New</Badge>}
                    {off > 0 && <Badge variant="gold">{off}% off</Badge>}
                  </div>

                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation()
                      setZoomed((value) => !value)
                    }}
                    className="absolute bottom-3 right-3 inline-flex h-11 items-center gap-2 rounded-full border border-line bg-paper/95 px-3 text-[10px] font-semibold shadow-sm backdrop-blur-sm transition hover:border-ink focus-ring dark:border-white/15 dark:bg-ink/90 dark:hover:border-gold"
                    aria-label={zoomed ? 'Reset image zoom' : 'Zoom product image'}
                  >
                    <SearchPlus className="h-4 w-4" aria-hidden="true" />
                    {zoomed ? 'Reset' : 'Zoom'}
                  </button>
                </div>
                <p className="mt-2 hidden text-center text-[10px] text-muted dark:text-white/40 sm:block">
                  Hover to zoom · click the image controls for accessibility
                </p>
              </div>
            </div>
          </div>

          {/* Product information */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted dark:text-white/50">
              {product.brand}
            </p>
            <h1 className="mt-1.5 font-display text-[2.1rem] font-medium leading-[1.02] tracking-[-0.02em] sm:text-[2.9rem]">
              {product.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('reviews')}
                className="rounded focus-ring"
                aria-label="Jump to reviews"
              >
                <Rating rating={product.rating} reviewsCount={product.reviewsCount} size="md" />
              </button>
              <span className="h-3 w-px bg-line dark:bg-white/15" aria-hidden="true" />
              <span className={`text-xs font-medium ${outOfStock ? 'text-danger' : 'text-success'}`}>
                {outOfStock ? 'Out of stock' : product.stock <= 5 ? `Only ${product.stock} left` : 'In stock'}
              </span>
              <Badge variant={product.goal === 'gain' ? 'gold' : 'success'}>
                Suitable for: {product.goal === 'gain' ? 'Weight Gain' : 'Weight Loss'}
              </Badge>
            </div>

            <div className="mt-5 flex flex-wrap items-end gap-2.5">
              <p className="font-display text-[2.3rem] font-semibold leading-none tracking-tight">
                {formatINR(product.price)}
              </p>
              <p className="pb-0.5 text-sm text-muted line-through dark:text-white/40">{formatINR(product.mrp)}</p>
              {off > 0 && (
                <p className="pb-0.5 text-sm font-semibold text-success">Save {off}% ({formatINR(product.mrp - product.price)})</p>
              )}
            </div>
            <p className="mt-1 text-[11px] text-muted dark:text-white/45">Inclusive of all taxes · Free delivery above ₹999</p>

            <div className="mt-6 space-y-5 border-y border-line py-5 dark:border-white/10">
              <div>
                <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.14em]">
                  Flavour: <span className="font-medium normal-case tracking-normal text-muted dark:text-white/55">{flavor}</span>
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {product.flavors.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setFlavor(option)}
                      className={`min-h-10 rounded border px-3.5 text-xs font-medium transition focus-ring ${
                        flavor === option
                          ? 'border-ink bg-ink text-paper dark:border-paper dark:bg-paper dark:text-ink'
                          : 'border-line text-ink hover:border-ink dark:border-white/20 dark:text-paper dark:hover:border-gold'
                      }`}
                      aria-pressed={flavor === option}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.14em]">
                  Size: <span className="font-medium normal-case tracking-normal text-muted dark:text-white/55">{size}</span>
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {product.sizes.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSize(option)}
                      className={`min-h-10 rounded border px-3.5 text-xs font-medium transition focus-ring ${
                        size === option
                          ? 'border-ink bg-ink text-paper dark:border-paper dark:bg-paper dark:text-ink'
                          : 'border-line text-ink hover:border-ink dark:border-white/20 dark:text-paper dark:hover:border-gold'
                      }`}
                      aria-pressed={size === option}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <QuantityStepper value={quantity} onChange={setQuantity} disabled={outOfStock} />
                <p className="text-xs text-muted dark:text-white/50">
                  {quantity > 1 ? `${quantity} units selected` : 'Ready to dispatch'}
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-2 xs:grid-cols-2">
              <Button
                size="lg"
                fullWidth
                onClick={addToCart}
                disabled={outOfStock}
                leftIcon={<ShoppingBag className="h-4 w-4" />}
              >
                Add to cart
              </Button>
              <Button size="lg" fullWidth variant="secondary" onClick={buyNow} disabled={outOfStock}>
                Buy now
              </Button>
            </div>

            <div className="mt-2 grid grid-cols-[1fr_auto] gap-2">
              <a
                href={enquiry}
                target="_blank"
                rel="noreferrer"
                className={buttonStyles({
                  variant: 'secondary',
                  fullWidth: true,
                  className: 'border-success/40 text-success hover:border-success hover:bg-success/5',
                })}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> Order on WhatsApp
              </a>
              <button
                type="button"
                onClick={handleWishlist}
                aria-label={isWished ? 'Remove from wishlist' : 'Save to wishlist'}
                aria-pressed={isWished}
                className="inline-flex h-11 w-14 items-center justify-center rounded-md border border-line transition hover:border-ink focus-ring dark:border-white/20 dark:hover:border-gold"
              >
                <Heart className={`h-5 w-5 ${isWished ? 'fill-gold text-gold' : ''}`} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-line pt-5 dark:border-white/10">
              {[
                { icon: BadgeCheck, label: 'Authenticity checked' },
                { icon: Truck, label: 'All India delivery' },
                { icon: Banknote, label: 'Cash on delivery' },
                { icon: RotateCcw, label: '7-day return policy' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-[11px] text-muted dark:text-white/55">
                  <Icon className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  {label}
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-md border border-line bg-soft/70 p-3.5 dark:border-white/10 dark:bg-white/[0.035]">
              <p className="text-xs font-semibold">Special offer: use code SRN10</p>
              <p className="mt-1 text-[11px] text-muted dark:text-white/50">
                Get 10% off up to ₹500 on orders above ₹1,499. Apply the code at cart.
              </p>
            </div>
          </div>
        </div>

        {/* Detail tabs */}
        <div className="mt-12 border-t border-line pt-8 dark:border-white/10 sm:mt-16">
          <div
            role="tablist"
            aria-label="Product details"
            className="hide-scrollbar flex gap-1 overflow-x-auto border-b border-line dark:border-white/10"
          >
            {[
              { id: 'description' as const, label: 'Description' },
              { id: 'nutrition' as const, label: 'Nutrition facts' },
              { id: 'usage' as const, label: 'How to use' },
              { id: 'reviews' as const, label: `Reviews (${product.reviewsCount.toLocaleString('en-IN')})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={activeTab === tab.id}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`relative min-h-12 shrink-0 px-3.5 text-xs font-semibold transition sm:px-5 sm:text-sm ${
                  activeTab === tab.id
                    ? 'text-ink dark:text-paper'
                    : 'text-muted hover:text-ink dark:text-white/50 dark:hover:text-paper'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <span className="absolute inset-x-2 bottom-0 h-0.5 bg-gold sm:inset-x-4" aria-hidden="true" />
                )}
              </button>
            ))}
          </div>

          <div className="py-7">
            {activeTab === 'description' && (
              <div
                role="tabpanel"
                id="panel-description"
                aria-labelledby="tab-description"
                className="grid gap-7 lg:grid-cols-[1.25fr_0.75fr]"
              >
                <div>
                  <h2 className="font-display text-2xl font-semibold tracking-tight">About this product</h2>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-muted dark:text-white/60">{product.description}</p>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-muted dark:text-white/60">
                    At Shri Ram Nutrition, every order is packed by our team and checked against the
                    brand’s batch and expiry details. If you need help building it into your current
                    routine, call the store or send us a message before placing the order.
                  </p>
                  <div className="mt-5 grid gap-2 sm:grid-cols-2">
                    {product.tags.map((tag) => (
                      <div
                        key={tag}
                        className="flex items-center gap-2 rounded-md border border-line bg-soft/50 px-3 py-2.5 text-xs dark:border-white/10 dark:bg-white/[0.03]"
                      >
                        <BadgeCheck className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                        {tag}
                      </div>
                    ))}
                  </div>
                </div>
                <aside className="h-fit rounded-lg border border-line p-5 dark:border-white/10">
                  <p className="eyebrow">At a glance</p>
                  <dl className="mt-4 space-y-3 text-xs">
                    {[
                      ['Brand', product.brand],
                      ['Category', product.categoryName],
                      ['Goal', product.goal === 'gain' ? 'Weight gain / size' : 'Weight loss / lean'],
                      ['Formats', product.sizes.join(', ')],
                      ['Flavours', product.flavors.join(', ')],
                    ].map(([label, value]) => (
                      <div key={label} className="flex justify-between gap-4 border-b border-line pb-2.5 last:border-0 dark:border-white/10">
                        <dt className="text-muted dark:text-white/45">{label}</dt>
                        <dd className="text-right font-medium">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </aside>
              </div>
            )}

            {activeTab === 'nutrition' && (
              <div role="tabpanel" id="panel-nutrition" aria-labelledby="tab-nutrition" className="max-w-3xl">
                <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl font-semibold tracking-tight">Nutrition facts</h2>
                    <p className="mt-1 text-xs text-muted dark:text-white/50">
                      Serving size: {product.nutritionFacts.servingSize} · {product.nutritionFacts.servingsPerContainer} servings per pack
                    </p>
                  </div>
                  <Badge variant="outline">Per serving</Badge>
                </div>
                <div className="overflow-hidden rounded-md border border-line dark:border-white/10">
                  <table className="w-full text-left text-sm">
                    <caption className="sr-only">Nutrition facts for {product.name}</caption>
                    <thead>
                      <tr className="border-b border-line bg-ink text-paper dark:border-white/10">
                        <th scope="col" className="px-4 py-3 font-semibold">Nutrient</th>
                        <th scope="col" className="px-4 py-3 text-right font-semibold">Amount</th>
                        <th scope="col" className="px-4 py-3 text-right font-semibold">% RDA</th>
                      </tr>
                    </thead>
                    <tbody>
                      {product.nutritionFacts.rows.map((row, index) => (
                        <tr
                          key={row.label}
                          className={`border-b border-line last:border-0 dark:border-white/10 ${index % 2 === 1 ? 'bg-soft/50 dark:bg-white/[0.025]' : ''}`}
                        >
                          <th scope="row" className="px-4 py-3 font-medium">{row.label}</th>
                          <td className="px-4 py-3 text-right text-muted dark:text-white/60">{row.value}</td>
                          <td className="px-4 py-3 text-right text-muted dark:text-white/60">{row.perRda ?? '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-4 text-[11px] leading-relaxed text-muted dark:text-white/45">
                  Nutritional values are approximate and may vary slightly by flavour. Always check the
                  physical label before use. This information is for reference only and is not medical advice.
                </p>
              </div>
            )}

            {activeTab === 'usage' && (
              <div role="tabpanel" id="panel-usage" aria-labelledby="tab-usage" className="grid gap-6 lg:grid-cols-2">
                <div>
                  <h2 className="font-display text-2xl font-semibold tracking-tight">How to use</h2>
                  <p className="mt-3 text-sm leading-7 text-muted dark:text-white/60">{product.howToUse}</p>
                  <ol className="mt-5 space-y-3">
                    {[
                      'Measure the serving with the scoop provided. Do not use a wet scoop inside the pack.',
                      'Mix with water or milk in a shaker for 20–30 seconds until smooth.',
                      'Consume at the time that fits your routine and goals. Consistency matters more than perfect timing.',
                      'Seal the pack tightly and store in a cool, dry place away from direct sunlight.',
                    ].map((step, index) => (
                      <li key={step} className="flex gap-3 text-sm text-muted dark:text-white/60">
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-soft font-display text-[10px] font-semibold text-ink dark:bg-white/10 dark:text-paper">
                          0{index + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
                <aside className="h-fit rounded-lg border border-line bg-soft/60 p-5 dark:border-white/10 dark:bg-white/[0.035]">
                  <p className="font-display text-sm font-semibold uppercase tracking-[0.12em]">Good to know</p>
                  <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-muted dark:text-white/55">
                    <li>• This is a food supplement, not a medicine.</li>
                    <li>• Not intended for children, pregnant or nursing women unless advised by a doctor.</li>
                    <li>• If you take medication or have a medical condition, consult a qualified professional.</li>
                    <li>• Do not exceed the recommended daily serving.</li>
                    <li>• Keep out of reach of children and store away from moisture.</li>
                  </ul>
                </aside>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div role="tabpanel" id="panel-reviews" aria-labelledby="tab-reviews">
                <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
                  <aside>
                    <h2 className="font-display text-2xl font-semibold tracking-tight">Customer reviews</h2>
                    <div className="mt-4 flex items-end gap-3">
                      <p className="font-display text-5xl font-semibold leading-none">{product.rating.toFixed(1)}</p>
                      <div className="pb-1">
                        <Rating rating={product.rating} showValue={false} size="md" />
                        <p className="mt-1 text-[11px] text-muted dark:text-white/45">{product.reviewsCount.toLocaleString('en-IN')} verified reviews</p>
                      </div>
                    </div>
                    <div className="mt-5 space-y-2">
                      {ratingBreakdown.map((row) => (
                        <div key={row.stars} className="flex items-center gap-2 text-[10px]">
                          <span className="w-8 text-muted dark:text-white/45">{row.stars} star</span>
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line dark:bg-white/10">
                            <div className="h-full rounded-full bg-gold" style={{ width: `${row.percent}%` }} />
                          </div>
                          <span className="w-7 text-right text-muted dark:text-white/45">{row.percent}%</span>
                        </div>
                      ))}
                    </div>
                    <Button variant="secondary" fullWidth className="mt-5" onClick={() => addToast({ type: 'info', title: 'Review form is a prototype', description: 'Connect this to your review system before launch.' })}>
                      Write a review
                    </Button>
                  </aside>

                  <div className="divide-y divide-line dark:divide-white/10">
                    {REVIEWS.map((review) => {
                      const helpful = helpfulIds.includes(review.id)
                      return (
                        <article key={review.id} className="py-5 first:pt-0">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <p className="text-sm font-semibold">{review.name}</p>
                                {review.verified && (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-[9px] font-semibold text-success">
                                    <BadgeCheck className="h-2.5 w-2.5" aria-hidden="true" /> Verified
                                  </span>
                                )}
                              </div>
                              <p className="mt-0.5 text-[10px] text-muted dark:text-white/40">{review.city} · {review.date}</p>
                            </div>
                            <Rating rating={review.rating} showValue={false} />
                          </div>
                          <h3 className="mt-3 text-sm font-semibold">{review.title}</h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-muted dark:text-white/55">{review.text}</p>
                          <button
                            type="button"
                            onClick={() =>
                              setHelpfulIds((ids) =>
                                helpful ? ids.filter((id) => id !== review.id) : [...ids, review.id],
                              )
                            }
                            className={`mt-3 inline-flex min-h-8 items-center gap-1.5 text-[10px] transition ${
                              helpful ? 'font-semibold text-ink dark:text-paper' : 'text-muted hover:text-ink dark:text-white/40 dark:hover:text-paper'
                            }`}
                          >
                            {helpful ? <Minus className="h-3 w-3" aria-hidden="true" /> : <Plus className="h-3 w-3" aria-hidden="true" />}
                            Helpful
                          </button>
                        </article>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {related.length > 0 && (
          <section className="border-t border-line pt-10 dark:border-white/10">
            <SectionHeader
              eyebrow="Keep building"
              title="You may also like"
              description="Products commonly paired with this one by our customers."
              action={
                <Link to={relatedHref} className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold underline decoration-line underline-offset-4 hover:decoration-gold">
                  Shop {product.categoryName} <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile sticky order bar */}
      <div className="safe-bottom fixed inset-x-0 bottom-0 z-50 border-t border-line bg-paper/95 px-3 py-2.5 backdrop-blur-md dark:border-white/10 dark:bg-ink/95 lg:hidden">
        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1">
            <p className="font-display text-lg font-semibold leading-none">{formatINR(product.price)}</p>
            <p className="mt-1 truncate text-[10px] text-muted dark:text-white/45">{flavor} · {size}</p>
          </div>
          <Button size="md" onClick={addToCart} disabled={outOfStock} className="px-4">
            <ShoppingBag className="h-4 w-4" aria-hidden="true" /> Add
          </Button>
          <a
            href={enquiry}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-success text-paper transition hover:brightness-95 focus-ring"
            aria-label="Order this product on WhatsApp"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </>
  )
}

export function ProductPage() {
  const { slug } = useParams()
  const product = slug ? getProductBySlug(slug) : undefined
  useDocumentTitle(
    product?.name ?? 'Product not found',
    product?.description ?? 'The requested product could not be found.',
  )

  if (!product) return <NotFoundPage />

  return <ProductDetail key={product.id} product={product} />
}
