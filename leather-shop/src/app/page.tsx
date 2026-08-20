"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect, useRef } from "react"
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Truck,
  BadgeCheck,
  RotateCcw,
  Shield,
  Heart,
  ShoppingCart,
  Tag,
  Flame,
  Crown,
  Zap,
  Gift,
  Package,
  MoreHorizontal,
} from "lucide-react"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"

const banners = [
  { id: 1, image: "/hero/banner1.jpg", title: "کالکشن پاییز ۱۴۰۵", subtitle: "تا ۵۰٪ تخفیف", link: "/collections/fall-1405" },
  { id: 2, image: "/hero/banner2.jpg", title: "کیف‌های چرم طبیعی", subtitle: "ضمانت اصالت", link: "/category/bag" },
  { id: 3, image: "/hero/banner3.jpg", title: "کفش‌های رسمية مردانه", subtitle: "شیک و راحتی", link: "/category/shoe?gender=men" },
]

const categories = [
  { name: "کفش مردانه", slug: "shoe", icon: "👞", count: "۲۴۵ کالا", color: "bg-blue-500", sub: ["رسمی", "ورزشی", "کجوال", "بوت", "صندل"] },
  { name: "کفش زنانه", slug: "shoe", icon: "👠", count: "۱۸۹ کالا", color: "bg-pink-500", sub: ["پاشنه", "فلت", "بوت", "ورزشی", "صندل"] },
  { name: "کیف دستی", slug: "bag", icon: "👜", count: "۱۵۶ کالا", color: "bg-purple-500", sub: ["چرم", "کैनوس", "پارتی", "کار"] },
  { name: "کیف کتف", slug: "bag", icon: "🎒", count: "۹۸ کالا", color: "bg-orange-500", sub: ["بک‌پک", "م سنگر", "لپ‌تاپ", "مدرسه"] },
  { name: "کیف پول", slug: "accessory", icon: "👛", count: "۶۷ کالا", color: "bg-green-500", sub: ["مردانه", "زنانه", "کارت‌خوان", "سکه"] },
  { name: "اکسسوری", slug: "accessory", icon: "🧣", count: "۲۳۴ کالا", color: "bg-red-500", sub: ["کمربند", "ساعت", "عینک", "کلاه", "شال"] },
  { name: "کفش بچه‌گانه", slug: "shoe", icon: "👟", count: "۸۹ کالا", color: "bg-cyan-500", sub: ["مردانه", "زنانه", "ورزشی", "مدرسه"] },
  { name: "برندها", slug: "brands", icon: "🏷️", count: "۴۵ برند", color: "bg-indigo-500", sub: ["NOVA", "ECCO", "Clarks", "Geox", "Timberland"] },
]

const flashSaleProducts = [
  { id: 1, name: "کفش چرم مردانه کلاسیک نوا", price: 3200000, discount: 35, originalPrice: 4900000, image: "/products/shoe-1.jpg", badge: "فروش فوری", rating: 4.8, reviews: 124, isExpress: true },
  { id: 2, name: "کیف دستی زنانه چرم طباعی", price: 4500000, discount: 25, originalPrice: 6000000, image: "/products/bag-1.jpg", badge: "پرطرفدار", rating: 4.9, reviews: 89, isExpress: true },
  { id: 3, name: "بوت چرم مردانه چلسی", price: 4200000, discount: 30, originalPrice: 6000000, image: "/products/shoe-4.jpg", badge: "جدید", rating: 4.7, reviews: 56, isExpress: false },
  { id: 4, name: "کیف کتف مردانه مسنجر", price: 3800000, discount: 20, originalPrice: 4750000, image: "/products/bag-2.jpg", badge: "بهترین فروش", rating: 4.6, reviews: 112, isExpress: true },
  { id: 5, name: "کفش اسپرت چرم نئوپرن", price: 2800000, discount: 40, originalPrice: 4650000, image: "/products/shoe-2.jpg", badge: "فروش فوری", rating: 4.5, reviews: 78, isExpress: true },
  { id: 6, name: "کیف لپ‌تاپ چرم Executive", price: 5200000, discount: 15, originalPrice: 6100000, image: "/products/bag-3.jpg", badge: "ویژه", rating: 4.8, reviews: 45, isExpress: true },
]

const newArrivals = [
  { id: 7, name: "کفش کتانی زنانه پاشنه پایین", price: 2500000, discount: 10, originalPrice: 2780000, image: "/products/shoe-3.jpg", badge: "جدید", rating: 4.6, reviews: 34, isExpress: false },
  { id: 8, name: "کیف کروس‌بادی زنانه مینی", price: 3100000, discount: 18, originalPrice: 3780000, image: "/products/bag-4.jpg", badge: "ترند", rating: 4.7, reviews: 28, isExpress: true },
  { id: 9, name: "کمربند چرم طبیعی مردانه", price: 890000, discount: 22, originalPrice: 1140000, image: "/products/accessory-1.jpg", badge: "جدید", rating: 4.5, reviews: 67, isExpress: false },
  { id: 10, name: "ساعت مچی چرم زنانه", price: 1850000, discount: 12, originalPrice: 2100000, image: "/products/accessory-2.jpg", badge: "محدود", rating: 4.8, reviews: 23, isExpress: true },
  { id: 11, name: "کفش رسمی مردانه پرینس", price: 3650000, discount: 8, originalPrice: 3970000, image: "/products/shoe-1.jpg", badge: "جدید", rating: 4.4, reviews: 41, isExpress: false },
  { id: 12, name: "کیف باک‌پک چرم ضد آب", price: 4200000, discount: 28, originalPrice: 5800000, image: "/products/bag-2.jpg", badge: "جدید", rating: 4.6, reviews: 19, isExpress: true },
]

const bestSellers = [
  { id: 13, name: "کفش چرم مردانه کلاسیک", price: 3200000, discount: 15, originalPrice: 3760000, image: "/products/shoe-1.jpg", badge: "بestseller", rating: 4.9, reviews: 456, isExpress: true },
  { id: 14, name: "کیف دستی چرم زنانه", price: 4500000, discount: 10, originalPrice: 5000000, image: "/products/bag-1.jpg", badge: "بestseller", rating: 4.8, reviews: 312, isExpress: true },
  { id: 15, name: "بوت چرم چلسی", price: 4200000, discount: 12, originalPrice: 4770000, image: "/products/shoe-4.jpg", badge: "بestseller", rating: 4.7, reviews: 278, isExpress: true },
  { id: 16, name: "کیف کتف مسنجر", price: 3800000, discount: 8, originalPrice: 4130000, image: "/products/bag-2.jpg", badge: "بestseller", rating: 4.6, reviews: 195, isExpress: false },
  { id: 17, name: "کفش اسپرت نئوپرن", price: 2800000, discount: 20, originalPrice: 3500000, image: "/products/shoe-2.jpg", badge: "بestseller", rating: 4.7, reviews: 234, isExpress: true },
  { id: 18, name: "کیف لپ‌تاپ Executive", price: 5200000, discount: 5, originalPrice: 5470000, image: "/products/bag-3.jpg", badge: "بestseller", rating: 4.8, reviews: 167, isExpress: true },
]

const brands = [
  { name: "NOVA", logo: "/brands/nova.svg", count: "۴۵ کالا" },
  { name: "ECCO", logo: "/brands/ecco.svg", count: "۳۲ کالا" },
  { name: "Clarks", logo: "/brands/clarks.svg", count: "۲۸ کالا" },
  { name: "Geox", logo: "/brands/geox.svg", count: "۲۲ کالا" },
  { name: "Timberland", logo: "/brands/timberland.svg", count: "۱۹ کالا" },
  { name: "Skechers", logo: "/brands/skechers.svg", count: "۳۵ کالا" },
  { name: "Adidas", logo: "/brands/adidas.svg", count: "۴۱ کالا" },
  { name: "Nike", logo: "/brands/nike.svg", count: "۳۸ کالا" },
  { name: "Puma", logo: "/brands/puma.svg", count: "۲۵ کالا" },
  { name: "Cat Footwear", logo: "/brands/cat.svg", count: "۱۵ کالا" },
]

function formatPrice(price: number): string {
  return new Intl.NumberFormat("fa-IR").format(price)
}

function ProductCard({ product, compact = false }: { product: any; compact?: boolean }) {
  const finalPrice = product.price
  const hasDiscount = product.discount > 0

  return (
    <Link
      href={`/product/${product.id}`}
      className={cn(
        "card-dk group relative overflow-hidden flex flex-col h-full transition-all duration-200",
        compact && "min-w-[160px] w-[160px] flex-shrink-0"
      )}
    >
      <div className="relative aspect-square overflow-hidden bg-neutral-50">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes={compact ? "160px" : "(max-width: 640px) 100vw, (max-width: 1024px) 25vw, 16vw"}
        />
        {product.badge && (
          <span className="absolute top-2 right-2 badge badge-primary text-xs px-2 py-1">
            {product.badge}
          </span>
        )}
        {hasDiscount && (
          <span className="absolute top-2 left-2 badge badge-orange text-xs px-2 py-1">
            -{product.discount}%
          </span>
        )}

        {/* Quick Actions */}
        <div className="absolute bottom-2 left-2 right-2 flex gap-2 opacity-0 translate-y-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
          <button
            className="flex-1 btn-primary py-1.5 text-xs gap-1"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); alert("افزودن به سبد خرید") }}
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            سبد
          </button>
          <button
            className="btn-ghost p-1.5 rounded-full w-9 h-9"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); alert("افزودن به علاقه‌مندی‌ها") }}
            aria-label="افزودن به علاقه‌مندی‌ها"
          >
            <Heart className="h-4 w-4 text-neutral-600 group-hover:text-error-500" />
          </button>
        </div>
      </div>

      <div className="p-3 flex-1 flex flex-col min-h-0">
        <h3 className="font-medium text-neutral-900 truncate-2 group-hover:text-primary-600 transition-colors mb-1.5 line-clamp-2">
          {product.name}
        </h3>

        <div className="flex items-center gap-1.5 mb-2">
          <Star className="h-3.5 w-3.5 fill-warning-500 text-warning-500" />
          <span className="text-xs text-neutral-600">{product.rating}</span>
          <span className="text-xs text-neutral-400">({product.reviews})</span>
        </div>

        <div className="flex items-baseline gap-2 mt-auto">
          <span className="font-bold text-neutral-900 text-lg">{formatPrice(finalPrice)}</span>
          {hasDiscount && (
            <span className="text-xs text-neutral-400 line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>

        {product.isExpress && (
          <div className="flex items-center gap-1 text-xs text-success-600 mt-2">
            <Truck className="h-3.5 w-3.5" />
            <span>ارسال 익سپرس</span>
          </div>
        )}
      </div>
    </Link>
  )
}

function CategoryCard({ category }: { category: typeof categories[0] }) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className="card-dk p-4 flex flex-col items-center text-center group hover-lift"
    >
      <div className={cn("w-14 h-14 rounded-xl flex items-center justify-center mb-3 text-2xl", category.color)}>
        <span>{category.icon}</span>
      </div>
      <h3 className="font-bold text-neutral-900 text-sm mb-0.5 group-hover:text-primary-600 transition-colors">
        {category.name}
      </h3>
      <p className="text-xs text-neutral-500">{category.count}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-1">
        {category.sub.slice(0, 3).map((sub) => (
          <span key={sub} className="text-[10px] text-neutral-500 hover:text-primary-600 transition-colors px-1.5 py-0.5 rounded">
            {sub}
          </span>
        ))}
      </div>
    </Link>
  )
}

function Carousel({ children, className }: { children: React.ReactNode; className?: string }) {
  const [scrollX, setScrollX] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const [showLeft, setShowLeft] = useState(false)
  const [showRight, setShowRight] = useState(true)

  const scrollLeft = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: -320, behavior: "smooth" })
    }
  }

  const scrollRight = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: 320, behavior: "smooth" })
    }
  }

  const handleScroll = () => {
    if (containerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current
      setShowLeft(scrollLeft > 10)
      setShowRight(scrollLeft + clientWidth < scrollWidth - 10)
    }
  }

  return (
    <div className={cn("relative", className)}>
      {showLeft && (
        <button
          onClick={scrollLeft}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-20 bg-white/90 backdrop-blur border border-neutral-200 rounded-r-lg flex items-center justify-center shadow-lg hover:bg-neutral-50 transition-colors"
          aria-label="اسکرول به چپ"
        >
          <ChevronRight className="h-5 w-5 text-neutral-700" />
        </button>
      )}

      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 -ml-4 px-4"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {children}
      </div>

      {showRight && (
        <button
          onClick={scrollRight}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-20 bg-white/90 backdrop-blur border border-neutral-200 rounded-l-lg flex items-center justify-center shadow-lg hover:bg-neutral-50 transition-colors"
          aria-label="اسکرول به راست"
        >
          <ChevronLeft className="h-5 w-5 text-neutral-700" />
        </button>
      )}
    </div>
  )
}

function SectionHeader({ title, href, icon }: { title: string; href?: string; icon?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        {icon && <span className="text-xl">{icon}</span>}
        <h2 className="font-bold text-xl text-neutral-900">{title}</h2>
      </div>
      {href && (
        <Link href={href} className="btn-ghost text-sm">
          مشاهده همه
          <ChevronLeft className="h-4 w-4" />
        </Link>
      )}
    </div>
  )
}

function FlashSaleTimer() {
  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 34, seconds: 56 })

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev
        if (seconds > 0) {
          seconds--
        } else if (minutes > 0) {
          minutes--
          seconds = 59
        } else if (hours > 0) {
          hours--
          minutes = 59
          seconds = 59
        } else {
          return { hours: 0, minutes: 0, seconds: 0 }
        }
        return { hours, minutes, seconds }
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex items-center gap-1 bg-primary-500 text-white rounded-lg px-3 py-1.5">
      <Flame className="h-4 w-4" />
      <span className="font-bold text-sm">فروش فوری تمام می‌شود در</span>
      <span className="font-mono font-bold bg-white/20 px-1.5 rounded">{String(timeLeft.hours).padStart(2, "0")}</span>
      <span className="font-mono font-bold">:</span>
      <span className="font-mono font-bold bg-white/20 px-1.5 rounded">{String(timeLeft.minutes).padStart(2, "0")}</span>
      <span className="font-mono font-bold">:</span>
      <span className="font-mono font-bold bg-white/20 px-1.5 rounded">{String(timeLeft.seconds).padStart(2, "0")}</span>
    </div>
  )
}

export default function HomePage() {
  const [currentBanner, setCurrentBanner] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      {/* Hero Banner Carousel */}
      <section className="relative mb-6">
        <div className="relative h-[380px] lg:h-[480px] overflow-hidden rounded-xl">
          {banners.map((banner, index) => (
            <div
              key={banner.id}
              className={cn(
                "absolute inset-0 transition-opacity duration-500",
                index === currentBanner ? "opacity-100 z-10" : "opacity-0 z-0"
              )}
            >
              <Link href={banner.link} className="block h-full">
                <Image
                  src={banner.image}
                  alt={banner.title}
                  fill
                  className="object-cover"
                  priority={index === 0}
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-neutral-900/60 via-neutral-900/20 to-transparent" />
                <div className="absolute right-8 bottom-8 left-8 lg:right-12 lg:bottom-12 lg:left-auto lg:w-1/3">
                  <span className="inline-block bg-white/90 backdrop-blur text-neutral-900 text-sm font-semibold rounded-full px-3 py-1 mb-2">
                    {banner.subtitle}
                  </span>
                  <h2 className="text-3xl lg:text-4xl font-bold text-white mb-3 leading-tight">
                    {banner.title}
                  </h2>
                  <Button variant="secondary" className="bg-white text-neutral-900 hover:bg-neutral-100">
                    خرید الان
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                </div>
              </Link>
            </div>
          ))}

          {/* Banner Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {banners.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentBanner(index)}
                className={cn(
                  "w-2 h-2 rounded-full transition-all",
                  index === currentBanner
                    ? "bg-white w-6"
                    : "bg-white/50 hover:bg-white"
                )}
                aria-label={`اسلاید ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="mb-6">
        <div className="container-dk">
          <SectionHeader title="دسته‌بندی‌ها" icon="📂" href="/categories" />
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {categories.map((category) => (
              <CategoryCard key={category.name} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Flash Sale */}
      <section className="mb-6">
        <div className="container-dk">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-primary-500 flex items-center justify-center">
                <Flame className="h-5 w-5 text-white" />
              </div>
              <h2 className="font-bold text-xl text-neutral-900">فروش فوری</h2>
            </div>
            <FlashSaleTimer />
          </div>
          <Carousel>
            {flashSaleProducts.map((product) => (
              <ProductCard key={product.id} product={product} compact />
            ))}
          </Carousel>
        </div>
      </section>

      {/* Promotional Banners Grid */}
      <section className="mb-6">
        <div className="container-dk">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { title: "کفش مردانه", subtitle: "تا ۵۰٪ تخفیف", image: "/promo/shoe-men.jpg", href: "/category/shoe?gender=men", color: "from-blue-500 to-blue-600" },
              { title: "کیف زنانه", subtitle: "کالکشن جدید", image: "/promo/bag-women.jpg", href: "/category/bag?gender=women", color: "from-pink-500 to-pink-600" },
              { title: "اکسسوری", subtitle: "ارزان‌ترین‌ها", image: "/promo/accessory.jpg", href: "/category/accessory", color: "from-green-500 to-green-600" },
              { title: "برندها", subtitle: "محصولات اورجینال", image: "/promo/brands.jpg", href: "/brands", color: "from-purple-500 to-purple-600" },
            ].map((promo, i) => (
              <Link
                key={i}
                href={promo.href}
                className={cn(
                  "relative aspect-[4/3] rounded-xl overflow-hidden group",
                  promo.color
                )}
              >
                <Image
                  src={promo.image}
                  alt={promo.title}
                  fill
                  className="object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-300"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
                <div className="absolute inset-0 flex flex-col items-start justify-end p-5 text-white z-10">
                  <span className="text-sm font-medium mb-1">{promo.subtitle}</span>
                  <h3 className="font-bold text-xl lg:text-2xl">{promo.title}</h3>
                  <span className="mt-2 text-sm font-medium opacity-80 hover:opacity-100 transition-opacity">
                    مشاهده مجموعه
                    <ChevronLeft className="h-4 w-4 inline ml-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="mb-6">
        <div className="container-dk">
          <SectionHeader title="نوافتدها" href="/new-arrivals" icon={<Gift className="h-5 w-5" />} />
          <Carousel>
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} compact />
            ))}
          </Carousel>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="mb-6">
        <div className="container-dk">
          <SectionHeader title="پرفروش‌ترین‌ها" href="/best-sellers" icon={<Crown className="h-5 w-5 text-warning-500" />} />
          <Carousel>
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} compact />
            ))}
          </Carousel>
        </div>
      </section>

      {/* Brands Carousel */}
      <section className="mb-6">
        <div className="container-dk">
          <SectionHeader title="برندهای محبوب" href="/brands" icon={<Tag className="h-5 w-5" />} />
          <Carousel className="gap-6">
            {brands.map((brand) => (
              <Link
                key={brand.name}
                href={`/brand/${brand.name.toLowerCase()}`}
                className="card-dk min-w-[120px] w-[120px] flex-shrink-0 flex flex-col items-center justify-center p-4 gap-2 hover-lift"
              >
                <div className="w-20 h-20 rounded-lg bg-neutral-100 flex items-center justify-center">
                  <span className="font-bold text-neutral-700 text-lg">{brand.name}</span>
                </div>
                <span className="text-xs text-neutral-500">{brand.count}</span>
              </Link>
            ))}
          </Carousel>
        </div>
      </section>

      {/* Features / Services */}
      <section className="mb-6 bg-primary-50">
        <div className="container-dk py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Truck, title: "ارسال رایگان", desc: "سفارش‌های بالای ۲ میلیون تومان" },
              { icon: BadgeCheck, title: "اصالت کالا", desc: "۱۰۰٪ اورجینال تضمین شده" },
              { icon: RotateCcw, title: "استبدال ۷ روزه", desc: "بدون پرسش و شرط" },
              { icon: Shield, title: "پشتیبانی ۲۴/۷", desc: "همیشه در خدمتیم" },
            ].map((feature) => (
              <Link key={feature.title} href="#" className="flex items-center gap-4 p-4 bg-white rounded-xl hover-lift">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                  <feature.icon className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <p className="font-bold text-neutral-900">{feature.title}</p>
                  <p className="text-sm text-neutral-500">{feature.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="mb-6">
        <div className="container-dk">
          <div className="card-dk bg-gradient-to-r from-primary-600 to-primary-700 p-6 lg:p-10 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
              <Image src="/patterns/noise.png" alt="" fill className="object-cover" />
            </div>
            <div className="relative z-10 max-w-xl">
              <h2 className="font-bold text-2xl lg:text-3xl mb-3">عضو خبرنامه نووا شوید</h2>
              <p className="text-primary-100 mb-6 leading-relaxed">
                تخفیف‌های اختصاصی، اخبار کالکشن‌های جدید و پیشنهادهای ویژه را اولین‌ها باشید که دریافت می‌کنید.
              </p>
              <form className="flex gap-2 max-w-md" action="/newsletter" method="POST">
                <input
                  type="email"
                  placeholder="آدرس ایمیل شما"
                  className="input-dk flex-1 bg-white/10 border-white/20 text-white placeholder-primary-200 focus:bg-white/20"
                  required
                />
                <button type="submit" className="btn-secondary bg-white text-primary-600 hover:bg-primary-50 whitespace-nowrap">
                  اشتراک‌گذاری
                </button>
              </form>
              <p className="text-primary-200 text-xs mt-3">اسپم نمی‌فرستیم. هر زمان خواستید می‌توانید لغو اشتراک کنید.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}