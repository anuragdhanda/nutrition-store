import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import { SiteLayout } from '@/components/layout/SiteLayout'

// Route-level code splitting keeps the first paint focused on the storefront shell.
const AboutPage = lazy(() => import('@/pages/AboutPage').then((module) => ({ default: module.AboutPage })))
const AccountPage = lazy(() => import('@/pages/AccountPage').then((module) => ({ default: module.AccountPage })))
const AuthPage = lazy(() => import('@/pages/AuthPage').then((module) => ({ default: module.AuthPage })))
const BlogPostPage = lazy(() => import('@/pages/BlogPostPage').then((module) => ({ default: module.BlogPostPage })))
const CartPage = lazy(() => import('@/pages/CartPage').then((module) => ({ default: module.CartPage })))
const CheckoutPage = lazy(() => import('@/pages/CheckoutPage').then((module) => ({ default: module.CheckoutPage })))
const ContactPage = lazy(() => import('@/pages/ContactPage').then((module) => ({ default: module.ContactPage })))
const DietPlansPage = lazy(() => import('@/pages/DietPlansPage').then((module) => ({ default: module.DietPlansPage })))
const FAQPage = lazy(() => import('@/pages/FAQPage').then((module) => ({ default: module.FAQPage })))
const HomePage = lazy(() => import('@/pages/HomePage').then((module) => ({ default: module.HomePage })))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })))
const OrderSuccessPage = lazy(() => import('@/pages/OrderSuccessPage').then((module) => ({ default: module.OrderSuccessPage })))
const PrivacyPage = lazy(() => import('@/pages/PrivacyPage').then((module) => ({ default: module.PrivacyPage })))
const ProductPage = lazy(() => import('@/pages/ProductPage').then((module) => ({ default: module.ProductPage })))
const ShippingReturnsPage = lazy(() =>
  import('@/pages/ShippingReturnsPage').then((module) => ({ default: module.ShippingReturnsPage })),
)
const ShopPage = lazy(() => import('@/pages/ShopPage').then((module) => ({ default: module.ShopPage })))
const WishlistPage = lazy(() => import('@/pages/WishlistPage').then((module) => ({ default: module.WishlistPage })))

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="shop" element={<ShopPage />} />
        <Route path="product/:slug" element={<ProductPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="order-success" element={<OrderSuccessPage />} />
        <Route path="order-success/:orderId" element={<OrderSuccessPage />} />
        <Route path="wishlist" element={<WishlistPage />} />
        <Route path="login" element={<AuthPage />} />
        <Route path="account" element={<AccountPage />} />
        <Route path="diet-plans" element={<DietPlansPage />} />
        <Route path="diet-plans/:slug" element={<BlogPostPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="faq" element={<FAQPage />} />
        <Route path="shipping-returns" element={<ShippingReturnsPage />} />
        <Route path="privacy" element={<PrivacyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
