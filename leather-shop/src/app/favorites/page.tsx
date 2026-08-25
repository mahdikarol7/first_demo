"use client"

import Link from "next/link"
import Image from "next/image"
import { Heart, ShoppingBag, ChevronLeft } from "lucide-react"
import { useCart } from "@/components/cart/CartContext"
import { toast } from "sonner"

function formatPrice(price: number): string {
  return new Intl.NumberFormat("fa-IR").format(price)
}

export default function FavoritesPage() {
  const { favorites, toggleFavorite, addToCart } = useCart()

  if (favorites.length === 0) {
    return (
      <section className="section-padding">
        <div className="container-luxury">
          <div className="mx-auto max-w-md rounded-2xl bg-white py-16 text-center ring-1 ring-leather-100">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-cream-100">
              <Heart className="h-7 w-7 text-leather-500" />
            </div>
            <h1 className="text-2xl font-bold text-black-900">لیست علاقه‌مندی خالی است</h1>
            <p className="mt-2 text-sm text-leather-500">محصولات مورد علاقه‌تان را با قلب ذخیره کنید.</p>
            <Link
              href="/"
              className="mt-6 inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-black-900 px-6 text-sm font-semibold text-cream-50 hover:bg-leather-800"
            >
              مشاهده محصولات
              <ChevronLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section-padding">
      <div className="container-luxury">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-black-900 lg:text-3xl">علاقه‌مندی‌ها</h1>
          <p className="mt-1 text-sm text-leather-500">{favorites.length} محصول ذخیره شده</p>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {favorites.map((item) => (
            <article key={item.id} className="group relative flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-leather-100">
              <Link href={`/product/${item.slug}`} className="relative block aspect-[4/5] overflow-hidden bg-cream-50">
                <Image
                  src={item.image || "/products/shoe-1.jpg"}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <button
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    toggleFavorite(item)
                    toast.success("از علاقه‌مندی‌ها حذف شد")
                  }}
                  className="absolute top-3 left-3 rounded-full bg-black-900/50 p-2 text-cream-50 hover:bg-black-900"
                  aria-label="حذف از علاقه‌مندی‌ها"
                >
                  <Heart className="h-4 w-4 fill-current" />
                </button>
              </Link>
              <div className="flex flex-1 flex-col gap-2 p-4">
                <Link href={`/product/${item.slug}`}>
                  <h3 className="line-clamp-2 min-h-[40px] text-sm font-semibold text-black-900 hover:text-leather-700">
                    {item.name}
                  </h3>
                </Link>
                <p className="mt-auto text-sm font-bold text-black-900">
                  {formatPrice(item.price)} <span className="text-xs font-normal text-leather-500">تومان</span>
                </p>
                <button
                  onClick={() => {
                    addToCart({
                      id: item.id,
                      slug: item.slug,
                      name: item.name,
                      price: item.price,
                      image: item.image,
                    })
                    toast.success("به سبد خرید اضافه شد")
                  }}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-black-900 text-sm font-semibold text-cream-50 hover:bg-leather-800"
                >
                  <ShoppingBag className="h-4 w-4" />
                  افزودن به سبد
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
