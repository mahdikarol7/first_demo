"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"
import { useRouter, useParams } from "next/navigation"

const mockCollections = {
  "fall-1405": {
    name: "پاییز ۱۴۰۵",
    slug: "fall-1405",
    image: "/collections/fall.jpg",
    description: "کالکشن پاییز ۱۴۰۵ با الهام از رنگ‌های طبیعت و بافت‌های چرم طبیعی، مجموعه‌ای شیک و مدرن برای فصل سرما ارائه می‌دهد.",
    type: "NEW_ARRIVAL",
    products: [
      { id: "1", name: "کفش چرم مردانه کلاسیک", price: 3200000, discount: 15, image: "/products/shoe-1.jpg", isNew: true },
      { id: "2", name: "کیف دستی زنانه چرم طباعی", price: 4500000, discount: 0, image: "/products/bag-1.jpg", isFeatured: true },
      { id: "3", name: "کفش اسپرت چرم نئوپرن", price: 2800000, discount: 20, image: "/products/shoe-2.jpg", isNew: true },
      { id: "4", name: "کیف کتف مردانه مسنجر", price: 3800000, discount: 10, image: "/products/bag-2.jpg" },
      { id: "5", name: "کفش کتانی زنانه پاشنه پایین", price: 2500000, discount: 25, image: "/products/shoe-3.jpg", isNew: true },
      { id: "6", name: "کیف لپ‌تاپ چرم Executive", price: 5200000, discount: 0, image: "/products/bag-3.jpg", isFeatured: true },
    ],
  },
  "natural-leather": {
    name: "چرم طبیعی",
    slug: "natural-leather",
    image: "/collections/leather.jpg",
    description: "مجموعه چرم طبیعی با بهترین کیفیت چرم گوسفند و گاوی، پردازش شده با روش‌های سنتی و مدرن.",
    type: "LEATHER",
    products: [
      { id: "7", name: "بوت چرم مردانه چلسی", price: 4200000, discount: 12, image: "/products/shoe-4.jpg" },
      { id: "8", name: "کیف کروس‌بادی زنانه مینی", price: 3100000, discount: 18, image: "/products/bag-4.jpg", isNew: true },
    ],
  },
  sport: { name: "اسپرت", slug: "sport", image: "/collections/sport.jpg", description: "", type: "SPORT", products: [] },
  formal: { name: "رسمی", slug: "formal", image: "/collections/formal.jpg", description: "", type: "FORMAL", products: [] },
  women: { name: "زنانه", slug: "women", image: "/collections/women.jpg", description: "", type: "WOMEN", products: [] },
  men: { name: "مردانه", slug: "men", image: "/collections/men.jpg", description: "", type: "MEN", products: [] },
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat("fa-IR").format(price)
}

function ProductCard({ product }: { product: any }) {
  const finalPrice = Math.round(product.price * (1 - product.discount / 100))

  return (
    <article className="group card-luxury relative">
      <div className="relative aspect-square overflow-hidden bg-leather-50">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {(product.isNew || product.discount > 0) && (
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && (
              <span className="px-2.5 py-1 bg-gold-muted-500 text-black-900 text-xs font-semibold rounded-full">
                جدید
              </span>
            )}
            {product.discount > 0 && (
              <span className="px-2.5 py-1 bg-error text-cream-50 text-xs font-semibold rounded-full">
                -{product.discount}%
              </span>
            )}
          </div>
        )}
        {product.isFeatured && (
          <div className="absolute top-3 right-3">
            <span className="px-2.5 py-1 bg-black-900 text-cream-50 text-xs font-semibold rounded-full">
              ویژه
            </span>
          </div>
        )}
      </div>

      <div className="p-4 space-y-2">
        <h3 className="font-medium text-black-900 line-clamp-1 group-hover:text-gold-muted-600 transition-colors">
          {product.name}
        </h3>
        <div className="flex items-baseline gap-2">
          <span className="font-display font-semibold text-black-900">
            {formatPrice(finalPrice)} تومان
          </span>
          {product.discount > 0 && (
            <span className="text-leather-500 line-through text-sm">
              {formatPrice(product.price)} تومان
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

export default function CollectionPage() {
  const params = useParams()
  const router = useRouter()
  const slug = params.slug as string
  const collection = mockCollections[slug as keyof typeof mockCollections] || mockCollections["fall-1405"]

  return (
    <section className="section-padding">
      <div className="container-luxury">
        {/* Hero */}
        <div className="relative rounded-3xl overflow-hidden mb-16">
          <Image
            src={collection.image}
            alt={collection.name}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black-900/70 via-black-900/30 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="container-luxury relative z-10">
              <span className="inline-block px-4 py-1.5 bg-gold-muted-500/90 backdrop-blur text-black-900 text-sm font-semibold rounded-full mb-6 tracking-wide">
                {collection.name}
              </span>
              <h1 className="font-display text-4xl lg:text-6xl font-medium text-cream-50 leading-tight mb-4">
                {collection.name}
              </h1>
              {collection.description && (
                <p className="text-lg lg:text-xl text-cream-200 max-w-2xl leading-relaxed">
                  {collection.description}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {collection.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {collection.products.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-2xl font-medium text-leather-600 mb-4">
              محصولی در این کالکشن وجود ندارد
            </h3>
            <p className="text-leather-500 mb-8">
              به زودی محصولات جدید اضافه خواهد شد
            </p>
            <Button variant="secondary" href="/collections">
              بازگشت به کالکشن‌ها
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}