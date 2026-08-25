"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Heart, ShoppingBag, Truck, Shield, RotateCcw, Star, Minus, Plus, Share2, ArrowRight, Check, Truck as TruckIcon, Shield as ShieldIcon, RotateCcw as RotateCcwIcon, Heart as HeartIcon } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Card, CardContent } from "@/components/ui/Card"
import { cn } from "@/lib/utils"
import { useCart } from "@/components/cart/CartContext"
import { toast } from "sonner"
import { useRouter, useParams } from "next/navigation"

const mockProduct = {
  id: "1",
  name: "کفش چرم مردانه کلاسیک دستی",
  slug: "mens-classic-leather-shoe-nova",
  description: "این کفش کلاسیک مردانه از بهترین چرم گوسفند طبیعی تولید شده و با دقت و ظرافت دست‌سازانه آراسته شده است. پاشنه چوبی طبیعی و کف چرم باکیفیت، راحتی و دوام بی‌نظیری را فراهم می‌کند. مناسب برای مناسبت‌های رسمی، محیط کار و استفاده روزانه.",
  price: 3200000,
  discount: 15,
  images: [
    "/products/shoe-1.jpg",
    "/products/shoe-2.jpg",
    "/products/shoe-3.jpg",
    "/products/shoe-4.jpg",
  ],
  category: { name: "کفش", slug: "shoe" },
  collection: { name: "رسمی", slug: "formal" },
  colors: ["قهوه‌ای تیره", "قهوه‌ای روشن", "سیاه"],
  sizes: ["40", "41", "42", "43", "44"],
  isFeatured: true,
  isNew: true,
  stock: 25,
  sku: "SH-MC-001",
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat("fa-IR").format(price)
}

function shapeProduct(raw: any): any {
  return {
    ...raw,
    images: Array.isArray(raw.images) ? raw.images : raw.images ? raw.images.split(",") : [],
    colors: Array.isArray(raw.colors) ? raw.colors : raw.colors ? raw.colors.split(",") : [],
    sizes: Array.isArray(raw.sizes) ? raw.sizes : raw.sizes ? raw.sizes.split(",") : [],
  }
}

export default function ProductPage() {
  const params = useParams()
  const router = useRouter()
  const slug = params.slug as string
  const { addToCart, toggleFavorite, isFavorite } = useCart()

  const [product, setProduct] = useState<any>(mockProduct)
  const [isLoading, setIsLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState(0)
  const [selectedSize, setSelectedSize] = useState<number | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState("description")
  const [relatedProducts, setRelatedProducts] = useState<any[]>([])

  const isInWishlist = isFavorite(product.id)

  useEffect(() => {
    let cancelled = false
    async function load() {
      setIsLoading(true)
      try {
        const res = await fetch(`/api/products?${new URLSearchParams({ category: slug })}`)
        let found: any = null
        if (res.ok) {
          const data = await res.json()
          found = (data.products ?? []).find((p: any) => p.slug === slug)
        }
        if (!found) {
          const res2 = await fetch(`/api/products?sortBy=newest&limit=50`)
          if (res2.ok) {
            const data = await res2.json()
            found = (data.products ?? []).find((p: any) => p.slug === slug)
          }
        }
        if (!cancelled && found) {
          setProduct(shapeProduct(found))
          setSelectedSize(null)
        }
      } catch (e) {
        console.error("Error loading product:", e)
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [slug])

  const finalPrice = Math.round(product.price * (1 - product.discount / 100))

  const cartPayload = () => ({
    id: product.id,
    slug: product.slug,
    name: product.name,
    price: finalPrice,
    image: product.images?.[0],
    size: selectedSize !== null ? product.sizes[selectedSize] : undefined,
    color: product.colors?.[selectedColor],
    qty: quantity,
  })

  const handleAddToCart = () => {
    if (product.sizes?.length && selectedSize === null) {
      toast.error("لطفاً سایز را انتخاب کنید")
      return
    }
    addToCart(cartPayload())
    toast.success("به سبد خرید اضافه شد")
  }

  const handleBuyNow = () => {
    if (product.sizes?.length && selectedSize === null) {
      toast.error("لطفاً سایز را انتخاب کنید")
      return
    }
    addToCart(cartPayload())
    router.push("/checkout")
  }

  const handleToggleFavorite = () => {
    toggleFavorite({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: finalPrice,
      image: product.images?.[0],
    })
    toast.success(isInWishlist ? "از علاقه‌مندی‌ها حذف شد" : "به علاقه‌مندی‌ها اضافه شد")
  }

  useEffect(() => {
    let cancelled = false
    async function loadRelated() {
      try {
        const res = await fetch(`/api/products?category=${product.category?.slug}&sortBy=newest&limit=4`)
        if (res.ok) {
          const data = await res.json()
          if (!cancelled) {
            setRelatedProducts((data.products ?? []).map(shapeProduct).filter((p: any) => p.id !== product.id))
          }
        }
      } catch (e) {
        console.error("Error loading related products:", e)
      }
    }
    loadRelated()
    return () => {
      cancelled = true
    }
  }, [product.id, product.category?.slug])

  if (isLoading) {
    return (
      <section className="section-padding">
        <div className="container-luxury">
          <div className="card-luxury text-center py-16">
            <div className="w-16 h-16 rounded-xl bg-cream-100 mx-auto mb-6 animate-spin border-border-leather-100" />
            <h3 className="text-2xl font-medium text-black-900 mb-2">بارگذاری محصول...</h3>
            <p className="text-leather-600">لطفاً صبر کنید</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section-padding">
      <div className="container-luxury">
        {/* Breadcrumbs */}
        <nav aria-label="breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-leather-500 text-sm">
            <li>
              <Link href="/" className="hover:text-black-900 transition-colors">
                صفحه اصلی
              </Link>
            </li>
            <li>
              <span className="text-leather-400">/</span>
            </li>
            <li>
              <Link href={`/category/${product.category.slug}`} className="hover:text-black-900 transition-colors">
                {product.category.name}
              </Link>
            </li>
            <li>
              <span className="text-leather-400">/</span>
            </li>
            <li className="text-black-900 truncate max-w-[200px]">
              {product.name}
            </li>
          </ol>
        </nav>

        {/* Product Gallery & Info */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-leather-50">
              <Image
                src={product.images[selectedImage]}
                alt={`${product.name} - عکس ${selectedImage + 1}`}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {product.discount > 0 && (
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1.5 bg-error text-cream-50 text-sm font-semibold rounded-full">
                    -{product.discount}%
                  </span>
                </div>
              )}
              {product.isNew && (
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1.5 bg-gold-muted-500 text-black-900 text-sm font-semibold rounded-full">
                    جدید
                  </span>
                </div>
              )}
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((image: string, index: number) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={cn(
                    "relative flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all",
                    selectedImage === index
                      ? "border-gold-muted-500 shadow-gold"
                      : "border-leather-100 hover:border-leather-300"
                  )}
                  aria-label={`مشاهده عکس ${index + 1}`}
                  aria-current={selectedImage === index ? "true" : "false"}
                >
                  <Image
                    src={image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-leather-500 mb-1">NOVA Leather</p>
              <h1 className="font-display text-3xl lg:text-4xl font-medium text-black-900 mb-4">
                {product.name}
              </h1>

              {/* Rating & SKU */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-leather-600">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-gold-muted-500 text-gold-muted-500" />
                  <span>4.8</span>
                  <span className="text-leather-400">(۱۲۴ نظر)</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>کد محصول:</span>
                  <span className="font-mono text-black-900">{product.sku}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>موجودی:</span>
                  <span className={cn("font-medium", product.stock > 0 ? "text-success" : "text-error")}>
                    {product.stock > 0 ? `${product.stock} عدد در انبار` : "ناموجود"}
                  </span>
                </div>
              </div>
            </div>

            {/* Price */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-4 border-t border-leather-100">
              <span className="font-display text-3xl lg:text-4xl font-semibold text-black-900">
                {formatPrice(finalPrice)} تومان
              </span>
              {product.discount > 0 && (
                <span className="text-lg text-leather-500 line-through">
                  {formatPrice(product.price)} تومان
                </span>
              )}
              {product.discount > 0 && (
                <span className="px-3 py-1 bg-gold-muted-100 text-gold-muted-700 text-sm font-medium rounded-full">
                  {product.discount}% تخفیف
                </span>
              )}
            </div>

            {/* Color Selection */}
            <div>
              <label className="label-luxury">انتخاب رنگ</label>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color: string, index: number) => {
                  const active = selectedColor === index
                  return (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(index)}
                      className={cn(
                        "flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all",
                        active
                          ? "border border-gold-muted-400 bg-gold-muted-50 ring-1 ring-gold-muted-400/30"
                          : "border border-transparent border-leather-200 hover:border-leather-300"
                      )}
                      aria-pressed={active}
                    >
                      <span className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center">
                        <span
                          className={cn(
                            "h-5 w-5 rounded-full border transition-transform",
                            color === "قهوه‌ای تیره" && "bg-leather-800",
                            color === "قهوه‌ای روشن" && "bg-leather-400",
                            color === "سیاه" && "bg-black-900",
                            color === "قمی" && "bg-cream-300",
                            active && "ring-2 ring-gold-muted-500 ring-offset-1"
                          )}
                        />
                        {active && (
                          <Check className="absolute h-3 w-3 text-cream-50 mix-blend-difference" />
                        )}
                      </span>
                      <span className={cn("text-sm font-medium transition-colors", active ? "text-gold-muted-700" : "text-black-900")}>
                        {color}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <label className="label-luxury">انتخاب سایز</label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size: string, index: number) => {
                  const active = selectedSize === index
                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(active ? null : index)}
                      className={cn(
                        "w-12 h-12 rounded-xl font-medium text-sm transition-all",
                        active
                          ? "bg-gold-muted-50 text-gold-muted-700 ring-1 ring-gold-muted-400"
                          : "bg-cream-50 text-black-700 ring-1 ring-leather-200 hover:ring-gold-muted-500 hover:bg-gold-muted-50"
                      )}
                      aria-pressed={active}
                    >
                      {size}
                    </button>
                  )
                })}
              </div>
              {selectedSize === null && (
                <p className="text-error text-sm mt-2">لطفاً سایز را انتخاب کنید</p>
              )}
            </div>

            {/* Purchase Block */}
            <div className="rounded-xl border border-leather-100 bg-cream-50 p-4">
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-black-900">تعداد</span>
                <div className="flex items-center border border-leather-200 rounded-xl overflow-hidden bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-11 h-11 flex items-center justify-center text-leather-600 hover:bg-leather-50 transition-colors"
                    aria-label="کاهش تعداد"
                  >
                    <Minus className="h-5 w-5" />
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    min={1}
                    max={product.stock}
                    className="w-14 h-11 text-center border-x border-leather-200 focus:outline-none font-medium"
                    aria-label="تعداد"
                  />
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="w-11 h-11 flex items-center justify-center text-leather-600 hover:bg-leather-50 transition-colors"
                    aria-label="افزایش تعداد"
                  >
                    <Plus className="h-5 w-5" />
                  </button>
                </div>
                <span className="text-sm text-leather-500">موجودی: {product.stock} عدد</span>
              </div>

              <div className="mt-3 flex flex-col gap-3">
                <button
                  onClick={handleAddToCart}
                  className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-black-900 px-6 text-base font-semibold text-cream-50 transition-colors hover:bg-leather-800"
                >
                  <ShoppingBag className="h-5 w-5 shrink-0" />
                  افزودن به سبد
                </button>
                <button
                  onClick={handleBuyNow}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gold-muted-500 px-6 text-sm font-semibold text-black-900 transition-colors hover:bg-gold-muted-400"
                >
                  خرید فوری
                </button>
              </div>
            </div>

            {/* Wishlist & Share */}
            <div className="flex items-center gap-4 pt-4 border-t border-leather-100">
              <button
                onClick={handleToggleFavorite}
                className={cn(
                  "p-3 rounded-xl border transition-all",
                  isInWishlist
                    ? "bg-error/10 border-error text-error"
                    : "bg-cream-50 border-leather-200 text-leather-600 hover:border-gold-muted-500"
                )}
                aria-label={isInWishlist ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
              >
                <Heart className={cn("h-5 w-5", isInWishlist && "fill-current")} />
              </button>
              <button className="p-3 rounded-xl bg-cream-50 border border-leather-200 text-leather-600 hover:border-gold-muted-500 transition-all" aria-label="اشتراک‌گذاری">
                <Share2 className="h-5 w-5" />
              </button>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-leather-100">
              {[
                { icon: TruckIcon, title: "ارسال رایگان", desc: "بیش از ۲ میلیون تومان" },
                { icon: ShieldIcon, title: "ضمانت اصالت", desc: "۱۰۰٪ چرم طبیعی" },
                { icon: RotateCcwIcon, title: "استبدال ۷ روزه", desc: "بدون پرسش و دردسر" },
                { icon: HeartIcon, title: "طراحی اختصاصی", desc: "دست‌ساز و منحصر به فرد" },
              ].map((benefit) => (
                <div key={benefit.title} className="flex items-center gap-2.5">
                  <div className="w-9 h-9 shrink-0 rounded-lg bg-leather-100 flex items-center justify-center">
                    <benefit.icon className="h-4.5 w-4.5 text-leather-700" />
                  </div>
                  <div className="leading-tight">
                    <p className="font-medium text-black-900 text-xs">{benefit.title}</p>
                    <p className="text-leather-500 text-[11px] mt-0.5">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="card-luxury overflow-hidden">
          <div className="border-b border-leather-100">
            <nav className="flex -mb-px" aria-label="تب‌های محصول">
              {[
                { id: "description", label: "توضیحات", icon: null },
                { id: "specs", label: "مشخصات", icon: null },
                { id: "reviews", label: "نظرات (۱۲۴)", icon: null },
                { id: "shipping", label: "ارسال و تحویل", icon: null },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "px-6 py-4 font-medium text-sm border-b-2 transition-all",
                    activeTab === tab.id
                      ? "border-gold-muted-500 text-black-900"
                      : "border-transparent text-leather-500 hover:text-black-900 hover:border-leather-200"
                  )}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-8">
            {activeTab === "description" && (
              <div className="prose prose-leather max-w-none">
                <p className="text-leather-600 leading-relaxed whitespace-pre-line">{product.description}</p>
              </div>
            )}

            {activeTab === "specs" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  ["برند", "NOVA Leather"],
                  ["دسته‌بندی", product.category.name],
                  ["کالکشن", product.collection?.name || "—"],
                  ["جنس", "چرم طبیعی گوسفند"],
                  ["پاشنه", "چوب طبیعی"],
                  ["کف", "چرم طبیعی"],
                  ["نحوه تولید", "دست‌ساز"],
                  ["کشیدن", "بدون تسمه/کمربند"],
                  ["وزن", "حدود ۸۵۰ گرم"],
                  ["ضمانت", "۶ ماه"],
                  ["کشور سازنده", "ایران"],
                  ["مراقبت", "ضد آب و مرطوب‌کننده چرم"],
                ].map(([key, value]) => (
                  <div key={key} className="flex justify-between py-3 border-b border-leather-100 last:border-0">
                    <span className="text-leather-600">{key}</span>
                    <span className="font-medium text-black-900 text-left">{value}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-6">
                {[
                  { author: "احمد محمدی", date: "۱۴۰۳/۰۸/۱۵", rating: 5, text: "کیفیت فوق‌العاده، چرم خیلی نرم و راحت. دقیقاً همون چیزی بود که می‌خواستم. بسته‌بندی هم خیلی شیک بود." },
                  { author: "فاطمه رضایی", date: "۱۴۰۳/۰۷/۲۲", rating: 5, text: "کفش خیلی زیبا و باکیفیت. سایزش دقیق بود و پاشنه دراز طول نمی‌کشه. قطعاً مجدد خرید می‌کنم." },
                  { author: "رضا کریمی", date: "۱۴۰۳/۰۶/۱۰", rating: 4, text: "محصول عالی هست، فقط رنگ توی عکس‌ها کمی روشن‌تر به نظر می‌رسه. در کل راضی‌ام." },
                ].map((review, index) => (
                  <div key={index} className="card-luxury p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gold-muted-100 flex items-center justify-center">
                          <span className="font-medium text-gold-muted-700">
                            {review.author.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-black-900">{review.author}</p>
                          <p className="text-sm text-leather-500">{review.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={cn(
                              "h-4 w-4",
                              i < review.rating ? "fill-gold-muted-500 text-gold-muted-500" : "text-leather-200"
                            )}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-leather-600">{review.text}</p>
                  </div>
                ))}
                <Button variant="secondary" className="w-full">
                  مشاهده تمام نظرات
                </Button>
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="space-y-6">
                <div className="card-luxury p-6">
                  <h4 className="font-medium text-black-900 mb-4">روش‌های ارسال</h4>
                  <div className="space-y-3">
                    {[
                      { name: "پست پیشتاز", time: "۲-۴ روز کاری", price: "رایگان (سفارش > ۲ میلیون)", available: true },
                      { name: "تیپاکس", time: "۱-۳ روز کاری", price: "۴۵,۰۰۰ تومان", available: true },
                      { name: "تحویل در магаزین", time: "بلافاصله", price: "رایگان", available: true },
                    ].map((shipping, index) => (
                      <div key={index} className="flex items-center justify-between p-4 rounded-xl bg-cream-50 border border-leather-100">
                        <div>
                          <p className="font-medium text-black-900">{shipping.name}</p>
                          <p className="text-sm text-leather-500">زمان تحویل: {shipping.time}</p>
                        </div>
                        <div className="text-left">
                          <p className="font-medium text-black-900">{shipping.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card-luxury p-6">
                  <h4 className="font-medium text-black-900 mb-4">استبدال و مرجوعی</h4>
                  <ul className="space-y-2 text-leather-600">
                    <li className="flex items-start gap-2"><Shield className="h-5 w-5 text-gold-muted-500 flex-shrink-0 mt-0.5" /> امکان استبدال تا ۷ روز پس از تحویل</li>
                    <li className="flex items-start gap-2"><Shield className="h-5 w-5 text-gold-muted-500 flex-shrink-0 mt-0.5" /> مرجوعی کالا در صورت عیب ساخت تا ۳۰ روز</li>
                    <li className="flex items-start gap-2"><Shield className="h-5 w-5 text-gold-muted-500 flex-shrink-0 mt-0.5" /> کالا باید بدون استفاده و با بسته‌بندی اصلی باشد</li>
                    <li className="flex items-start gap-2"><Shield className="h-5 w-5 text-gold-muted-500 flex-shrink-0 mt-0.5" /> هزینه ارسال مرجوعی به حساب خریدار (مگر عیب ساخت)</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-3xl font-medium text-black-900">محصولات پیشنهادی</h2>
            <Button variant="ghost" className="gap-2 text-black-700 hover:text-gold-muted-600">
              مشاهده همه
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(relatedProducts.length ? relatedProducts : []).map((related) => (
              <Link key={related.id} href={`/product/${related.slug}`} className="group card-luxury relative">
                <div className="relative aspect-square overflow-hidden bg-leather-50">
                  <Image
                    src={related.images?.[0] || "/placeholder.svg"}
                    alt={related.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  {(related.isNew || related.discount > 0) && (
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      {related.isNew && (
                        <span className="px-2.5 py-1 bg-gold-muted-500 text-black-900 text-xs font-semibold rounded-full">
                          جدید
                        </span>
                      )}
                      {related.discount > 0 && (
                        <span className="px-2.5 py-1 bg-error text-cream-50 text-xs font-semibold rounded-full">
                          -{related.discount}%
                        </span>
                      )}
                    </div>
                  )}
                  {related.isFeatured && (
                    <div className="absolute top-3 right-3">
                      <span className="px-2.5 py-1 bg-black-900 text-cream-50 text-xs font-semibold rounded-full">
                        ویژه
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-4 space-y-2">
                  <h3 className="font-medium text-black-900 line-clamp-1 group-hover:text-gold-muted-600 transition-colors">
                    {related.name}
                  </h3>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display font-semibold text-black-900">
                      {formatPrice(Math.round(related.finalPrice ?? related.price * (1 - related.discount / 100)))} تومان
                    </span>
                    {related.discount > 0 && (
                      <span className="text-leather-500 line-through text-sm">
                        {formatPrice(related.price)} تومان
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}