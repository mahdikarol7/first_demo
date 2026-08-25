"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import {
  ChevronLeft,
  Star,
  Truck,
  BadgeCheck,
  RotateCcw,
  Headphones,
  Heart,
  ShoppingCart,
  Crown,
  Sparkles,
  Tag,
  ArrowLeft,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useCart } from "@/components/cart/CartContext"
import { toast } from "sonner"

const heroSlides = [
  {
    id: 1,
    image: "/hero/banner1.jpg",
    eyebrow: "کالکشن جدید NOVA",
    title: "چرم طبیعی،\nبرای ماندن در زمان",
    subtitle: "کیف، کفش و اکسسوری با طراحی مینیمال و دوخت ماندگار",
    primaryCta: { label: "مشاهده کالکشن", href: "/collections/fall-1405" },
    secondaryCta: { label: "پرفروش‌ترین‌ها", href: "/category/shoe" },
  },
  {
    id: 2,
    image: "/hero/banner2.jpg",
    eyebrow: "انتخاب سردبیر",
    title: "کیف‌های چرم\nبرای استایل شهری",
    subtitle: "از مدل‌های روزمره تا رسمی، با کیفیتی که قابل لمس است",
    primaryCta: { label: "مشاهده کیف‌ها", href: "/category/bag" },
    secondaryCta: { label: "کالکشن زنانه", href: "/collections/women" },
  },
  {
    id: 3,
    image: "/hero/banner3.jpg",
    eyebrow: "استایل رسمی مردانه",
    title: "کفش‌هایی که\nاعتماد می‌سازند",
    subtitle: "فرم کلاسیک، متریال ممتاز، راحتی روزانه",
    primaryCta: { label: "مشاهده کفش مردانه", href: "/collections/men" },
    secondaryCta: { label: "محصولات جدید", href: "/collections/fall-1405" },
  },
]

const featuredCategories = [
  { name: "کفش مردانه", slug: "shoe", count: "۲۴۵ محصول", image: "/products/shoe-1.jpg", href: "/collections/men" },
  { name: "کیف زنانه", slug: "bag", count: "۱۵۶ محصول", image: "/products/bag-1.jpg", href: "/collections/women" },
  { name: "اکسسوری", slug: "accessory", count: "۲۳۴ محصول", image: "/products/accessory-1.jpg", href: "/category/accessory" },
]

const brands = [
  { name: "NOVA", count: "۴۵ کالا", href: "/category/shoe" },
  { name: "ECCO", count: "۳۲ کالا", href: "/category/shoe" },
  { name: "Clarks", count: "۲۸ کالا", href: "/collections/formal" },
  { name: "Geox", count: "۲۲ کالا", href: "/collections/sport" },
  { name: "Timberland", count: "۱۹ کالا", href: "/category/bag" },
  { name: "Skechers", count: "۳۵ کالا", href: "/collections/sport" },
]

type HomeProduct = {
  id: string
  slug: string
  name: string
  price: number
  finalPrice: number
  discount: number
  images: string[]
  categoryName?: string
  badge?: string
  rating?: number
  reviews?: number
  isExpress?: boolean
  stock?: number
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat("fa-IR").format(price)
}

function mapApiProduct(p: any): HomeProduct {
  const images = Array.isArray(p.images) ? p.images : p.images ? p.images.split(",") : []
  const seed = (p.slug ?? p.name ?? "").length
  const reviews = 10 + (seed % 90)
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    price: Number(p.price),
    finalPrice: Number(p.finalPrice ?? Math.round(Number(p.price) * (1 - (p.discount ?? 0) / 100))),
    discount: p.discount ?? 0,
    images,
    categoryName: p.category?.name,
    badge: p.isNew ? "جدید" : p.isFeatured ? "ویژه" : undefined,
    rating: 5,
    reviews,
    isExpress: Boolean(p.isFire),
    stock: Number(p.stock ?? 0),
  }
}

function SectionHeading({
  title,
  subtitle,
  href,
}: {
  title: string
  subtitle?: string
  href?: string
}) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-gold-muted-500">
          <Tag className="h-3.5 w-3.5" />
          {subtitle}
        </p>
        <h2 className="text-2xl font-bold text-black-900 lg:text-3xl">{title}</h2>
      </div>
      {href && (
        <Link href={href} className="inline-flex items-center gap-1 text-sm font-medium text-leather-600 transition-colors hover:text-black-900">
          مشاهده همه
          <ChevronLeft className="h-4 w-4" />
        </Link>
      )}
    </div>
  )
}

function ProductCard({ product }: { product: HomeProduct }) {
  const { addToCart, toggleFavorite, isFavorite } = useCart()
  const hasDiscount = product.discount > 0
  const imageSrc = product.images?.[0] || "/products/shoe-1.jpg"
  const hoverImage = product.images?.[1] || imageSrc
  const isOutOfStock = Number(product.stock ?? 1) <= 0
  const favorited = isFavorite(product.id)

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-leather-100/70 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover hover:ring-leather-200">
      <Link href={`/product/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden bg-cream-50 lg:aspect-[5/6]">
        <Image
          src={imageSrc}
          alt={product.name}
          fill
          className={cn(
            "object-cover transition-all duration-500 group-hover:opacity-0",
            hoverImage !== imageSrc ? "opacity-100" : ""
          )}
          sizes="(max-width: 768px) 50vw, (max-width: 1280px) 25vw, 20vw"
        />
        {hoverImage !== imageSrc && (
          <Image
            src={hoverImage}
            alt=""
            fill
            className="absolute inset-0 object-cover opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:scale-[1.05]"
            sizes="(max-width: 768px) 50vw, (max-width: 1280px) 25vw, 20vw"
          />
        )}

        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/55">
            <span className="rounded-full bg-black-900 px-3 py-1.5 text-xs font-semibold text-cream-50">
              ناموجود
            </span>
          </div>
        )}

        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          {product.badge && (
            <span className="rounded-full border border-white/70 bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-leather-800 backdrop-blur">
              {product.badge}
            </span>
          )}
          <button
            className={cn(
              "ml-auto inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/50 bg-white/80 backdrop-blur-md transition-colors hover:bg-white/90",
              favorited ? "text-error" : "text-leather-700 hover:text-error"
            )}
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              toggleFavorite({
                id: product.id,
                slug: product.slug,
                name: product.name,
                price: product.finalPrice,
                image: product.images?.[0],
              })
              toast.success(favorited ? "از علاقه‌مندی‌ها حذف شد" : "به علاقه‌مندی‌ها اضافه شد")
            }}
            aria-label={favorited ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
            aria-pressed={favorited}
          >
            <Heart className={cn("h-4 w-4", favorited && "fill-current")} />
          </button>
        </div>

        {hasDiscount && (
          <span className="absolute bottom-3 right-3 rounded-full bg-black-900 px-2.5 py-1 text-xs font-semibold text-cream-50">
            {product.discount}٪ تخفیف
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-2.5 p-4 lg:gap-2.5 lg:p-4">
        <Link href={`/product/${product.slug}`}>
          <h3 className="line-clamp-2 min-h-[44px] text-sm font-semibold leading-6 text-black-900 transition-colors group-hover:text-leather-700 lg:min-h-[38px] lg:text-[13px] lg:leading-5">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1.5 text-xs text-leather-600">
          <Star className="h-3.5 w-3.5 fill-gold-muted-400 text-gold-muted-400" />
          <span className="font-medium">{product.rating}</span>
          {product.categoryName && <span className="text-leather-400">· {product.categoryName}</span>}
          {product.isExpress && (
            <span className="mr-auto inline-flex items-center gap-1 rounded-full bg-cream-50 px-2 py-0.5 text-[11px] text-leather-600">
              <Truck className="h-3 w-3" />
              ارسال سریع
            </span>
          )}
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-leather-50 pt-3">
          <div>
            <p className="text-base font-extrabold text-black-900 lg:text-sm">
              <span className="text-leather-600">{formatPrice(product.finalPrice)}</span> تومان
            </p>
            {hasDiscount && (
              <p className="mt-0.5 text-xs text-leather-400 line-through">{formatPrice(product.price)} تومان</p>
            )}
          </div>
          <button
            disabled={isOutOfStock}
            className="inline-flex h-10 min-w-[104px] items-center justify-center gap-1.5 rounded-xl bg-black-900 px-3 text-sm font-semibold text-cream-50 transition-colors hover:bg-leather-800 disabled:cursor-not-allowed disabled:opacity-50 lg:h-9 lg:min-w-[84px] lg:rounded-lg lg:px-2 lg:text-xs"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              addToCart({
                id: product.id,
                slug: product.slug,
                name: product.name,
                price: product.finalPrice,
                image: product.images?.[0],
              })
              toast.success("به سبد خرید اضافه شد")
            }}
          >
            <ShoppingCart className="h-4 w-4" />
            افزودن
          </button>
        </div>
      </div>
    </article>
  )
}

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [bestSellers, setBestSellers] = useState<HomeProduct[]>([])
  const [newArrivals, setNewArrivals] = useState<HomeProduct[]>([])

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5500)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const [featuredRes, newRes] = await Promise.all([
          fetch("/api/products?featured=true&sortBy=newest"),
          fetch("/api/products?isNew=true&sortBy=newest"),
        ])
        const featured = featuredRes.ok ? (await featuredRes.json()).products ?? [] : []
        const fresh = newRes.ok ? (await newRes.json()).products ?? [] : []
        if (cancelled) return
        if (featured.length) setBestSellers(featured.map(mapApiProduct).slice(0, 8))
        if (fresh.length) setNewArrivals(fresh.map(mapApiProduct).slice(0, 4))
      } catch (e) {
        console.error("Error loading products:", e)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  const slide = heroSlides[activeSlide]

  return (
    <>
      <section className="border-b border-leather-100 bg-cream-50/70">
        <div className="container-luxury py-5">
          <div className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm text-leather-700 sm:grid-cols-4 lg:gap-x-8">
            {[
              { icon: Truck, title: "ارسال رایگان", subtitle: "بالای ۲ میلیون" },
              { icon: BadgeCheck, title: "اصالت ۱۰۰٪", subtitle: "تضمین کالا" },
              { icon: RotateCcw, title: "مرجوعی ۷ روزه", subtitle: "خرید مطمئن" },
              { icon: Headphones, title: "پشتیبانی ۲۴/۷", subtitle: "همیشه پاسخگو" },
            ].map((item) => (
              <div key={item.title} className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-leather-700 shadow-card ring-1 ring-leather-100">
                  <item.icon className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <p className="font-semibold text-black-900">{item.title}</p>
                  <p className="mt-0.5 text-xs text-leather-500">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-luxury py-8 lg:py-12">
          <div className="grid items-stretch gap-5 lg:grid-cols-5">
            <div className="relative overflow-hidden rounded-3xl ring-1 ring-black-900/10 lg:col-span-3">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-black-900/85 via-black-900/55 to-black-900/20" />
              <div className="relative z-10 flex h-full min-h-[380px] flex-col justify-end p-6 text-cream-50 lg:min-h-[520px] lg:p-10">
                <p className="mb-4 inline-flex w-fit rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
                  {slide.eyebrow}
                </p>
                <h1 className="whitespace-pre-line text-4xl font-bold leading-tight lg:text-6xl">{slide.title}</h1>
                <p className="mt-4 max-w-md text-sm text-cream-100 lg:text-base">{slide.subtitle}</p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link href={slide.primaryCta.href} className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-cream-50 bg-cream-50 px-5 text-sm font-semibold text-black-900 transition-colors hover:bg-cream-100">
                    {slide.primaryCta.label}
                    <ChevronLeft className="h-4 w-4" />
                  </Link>
                  <Link href={slide.secondaryCta.href} className="inline-flex h-11 items-center rounded-xl border border-white/30 bg-white/10 px-5 text-sm font-semibold text-cream-50 backdrop-blur transition-colors hover:bg-white/20">
                    {slide.secondaryCta.label}
                  </Link>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center gap-4 lg:col-span-2">
              {heroSlides.map((item, index) => (
                <div
                  key={item.id}
                  className={cn(
                    "flex items-center gap-4 rounded-2xl p-3 transition-all",
                    activeSlide === index ? "bg-black-900 text-cream-50 ring-1 ring-black-900" : "bg-transparent ring-1 ring-transparent hover:bg-cream-50"
                  )}
                >
                  <button onClick={() => setActiveSlide(index)} className="flex w-full items-center gap-4 text-right">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                      <Image src={item.image} alt={item.title} fill className="object-cover" sizes="64px" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className={cn("text-xs", activeSlide === index ? "text-cream-200" : "text-leather-500")}>{item.eyebrow}</p>
                      <p className={cn("mt-1 line-clamp-2 text-sm font-semibold", activeSlide === index ? "text-cream-50" : "text-black-900")}>{item.title.replace("\n", " ")}</p>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-leather-100 bg-cream-50/50">
        <div className="container-luxury py-10">
          <SectionHeading title="دسته‌بندی‌های اصلی" subtitle="با یک نگاه مسیر خریدت را انتخاب کن" href="/category/shoe" />
          <div className="grid gap-6 md:grid-cols-3">
            {featuredCategories.map((category) => (
              <Link key={category.name} href={category.href} className="group block overflow-hidden rounded-3xl bg-cream-100 ring-1 ring-transparent transition-all hover:ring-cream-300">
                <div className="relative aspect-[16/10] overflow-hidden bg-cream-50">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black-900/70 via-black-900/25 to-transparent" />
                  <div className="absolute inset-x-5 bottom-5 text-cream-50">
                    <h3 className="text-2xl font-bold">{category.name}</h3>
                    <p className="mt-1 text-sm text-cream-100">{category.count}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-gold-muted-300 transition-colors group-hover:text-gold-muted-200">
                      مشاهده مجموعه
                      <ArrowLeft className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-luxury py-12">
          <SectionHeading title="پرفروش‌ترین‌ها" subtitle="محبوب‌ترین انتخاب‌های مشتریان NOVA" href="/collections/formal" />
          <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:overflow-visible sm:px-0 sm:pb-0">
            <div className="grid min-w-max auto-cols-[40vw] grid-flow-col gap-4 sm:min-w-0 sm:grid-flow-row sm:grid-cols-2 lg:grid-cols-8 lg:gap-3">
              {bestSellers.map((product) => (
                <div key={product.id} className="w-[40vw] sm:w-auto">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream-50/70">
        <div className="container-luxury py-10">
          <div className="grid gap-8 overflow-hidden rounded-[2rem] bg-leather-900 p-5 shadow-luxury lg:grid-cols-2 lg:p-10">
            <div className="relative min-h-[250px] overflow-hidden rounded-2xl">
              <Image src="/products/bag-1.jpg" alt="Featured Collection" fill className="object-cover opacity-40 transition-transform duration-700 hover:scale-105" sizes="(max-width: 1024px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-l from-leather-900/95 to-leather-900/30" />
            </div>
            <div className="flex flex-col justify-center">
              <p className="inline-flex w-fit items-center gap-1.5 rounded-full bg-gold-muted-500/15 px-3 py-1 text-xs font-semibold text-gold-muted-300">
                <Sparkles className="h-3.5 w-3.5" />
                کمپین ویژه هفته
              </p>
              <h3 className="mt-4 text-3xl font-bold text-cream-50 lg:text-4xl">کالکشن Signature Leather</h3>
              <p className="mt-3 text-sm leading-7 text-cream-200 lg:text-base">
                انتخابی محدود از کیف و کفش چرم طبیعی با رنگ‌بندی ویژه و تخفیف اختصاصی برای مدت کوتاه.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/collections/fall-1405" className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-cream-50 px-6 text-sm font-semibold text-black-900 transition-colors hover:bg-cream-100">
                  مشاهده کمپین
                  <ChevronLeft className="h-4 w-4" />
                </Link>
                <Link href="/category/bag" className="inline-flex h-11 items-center rounded-xl border border-cream-50/30 px-6 text-sm font-semibold text-cream-50 transition-colors hover:border-cream-50/60 hover:bg-white/10">
                  خرید کیف
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-luxury py-12">
          <SectionHeading title="نوآوردها" subtitle="محصولات تازه‌وارد با موجودی محدود" href="/collections/fall-1405" />
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-leather-100 bg-cream-50/60">
        <div className="container-luxury py-10">
          <SectionHeading title="برندهای محبوب" subtitle="برندهایی که مشتریان ما بیشترین اعتماد را به آن‌ها دارند" href="/collections/natural-leather" />
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
            {brands.map((brand) => (
              <Link
                key={brand.name}
                href={brand.href}
                className="group px-2 text-center transition-colors"
              >
                <p className="text-xl font-bold text-black-900 transition-colors group-hover:text-leather-700">{brand.name}</p>
                <span className="mx-auto mt-2 block h-px w-8 bg-leather-200 transition-all duration-300 group-hover:w-14 group-hover:bg-gold-muted-400" />
                <p className="mt-2 text-xs text-leather-500">{brand.count}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-luxury py-16 lg:py-20">
          <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] bg-black-900 px-6 py-12 text-center text-cream-50 lg:px-12">
            <div className="pointer-events-none absolute -top-24 start-0 h-64 w-64 rounded-full bg-gold-muted-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 end-0 h-64 w-64 rounded-full bg-leather-600/30 blur-3xl" />
            <div className="relative">
              <p className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-gold-muted-500/15 text-gold-muted-300">
                <Crown className="h-5 w-5" />
              </p>
              <h2 className="text-3xl font-bold lg:text-4xl">خبرنامه NOVA</h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-cream-200 lg:text-base">
                از جدیدترین کالکشن‌ها، پیشنهادهای ویژه و تخفیف‌های محدود زودتر از همه باخبر شوید.
              </p>
              <form className="mx-auto mt-8 flex max-w-md flex-col gap-2 sm:flex-row" action="/newsletter" method="POST">
                <input
                  type="email"
                  placeholder="ایمیل شما"
                  className="h-12 flex-1 rounded-xl border border-white/15 bg-white/10 px-4 text-sm text-cream-50 placeholder:text-cream-200/70 focus:border-gold-muted-400 focus:bg-white/15 focus:outline-none"
                  required
                />
                <button type="submit" className="inline-flex h-12 items-center justify-center rounded-xl bg-cream-50 px-6 text-sm font-semibold text-black-900 transition-colors hover:bg-cream-100">
                  عضویت در خبرنامه
                </button>
              </form>
              <p className="mt-4 text-xs text-cream-200/60">با عضویت، اولین نفری باشید که از تخفیف‌های ویژه مطلع می‌شود.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
