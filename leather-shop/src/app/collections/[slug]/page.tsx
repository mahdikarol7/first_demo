"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useParams } from "next/navigation"

const collectionImages: Record<string, string> = {
  "fall-1405": "/collections/fall.jpg",
  "natural-leather": "/collections/leather.jpg",
  sport: "/collections/sport.jpg",
  formal: "/collections/formal.jpg",
  women: "/collections/women.jpg",
  men: "/collections/men.jpg",
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat("fa-IR").format(price)
}

function ProductCard({ product }: { product: any }) {
  const finalPrice = Math.round(product.price * (1 - product.discount / 100))

  return (
    <article className="group card-luxury relative">
      <Link href={`/product/${product.slug}`} className="block">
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
      </Link>
    </article>
  )
}

export default function CollectionPage() {
  const params = useParams()
  const slug = (Array.isArray(params.slug) ? params.slug[0] : params.slug) ?? "fall-1405"

  const [collection, setCollection] = useState<any>(null)
  const [products, setProducts] = useState<any[]>([])

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const [colRes, prodRes] = await Promise.all([
          fetch("/api/collections"),
          fetch(`/api/products?collection=${slug}&sortBy=newest&limit=24`),
        ])
        if (cancelled) return
        if (colRes.ok) {
          const all = await colRes.json()
          setCollection(all.find((c: any) => c.slug === slug) ?? null)
        }
        if (prodRes.ok) {
          const data = await prodRes.json()
          setProducts(
            (data.products ?? []).map((p: any) => ({
              ...p,
              image: (Array.isArray(p.images) ? p.images[0] : p.images?.split(",")[0]) || "/products/shoe-1.jpg",
            }))
          )
        }
      } catch (e) {
        console.error("Error loading collection:", e)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [slug])

  const heroImage = collectionImages[slug] ?? "/collections/fall.jpg"
  const name = collection?.name ?? "کالکشن"
  const description = collection?.description ?? ""

  return (
    <section className="section-padding">
      <div className="container-luxury">
        {/* Hero */}
        <div className="relative rounded-3xl overflow-hidden mb-16">
          <Image
            src={heroImage}
            alt={name}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black-900/70 via-black-900/30 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="container-luxury relative z-10">
              <span className="inline-block px-4 py-1.5 bg-gold-muted-500/90 backdrop-blur text-black-900 text-sm font-semibold rounded-full mb-6 tracking-wide">
                {name}
              </span>
              <h1 className="font-display text-4xl lg:text-6xl font-medium text-cream-50 leading-tight mb-4">
                {name}
              </h1>
              {description && (
                <p className="text-lg lg:text-xl text-cream-200 max-w-2xl leading-relaxed">
                  {description}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-2xl font-medium text-leather-600 mb-4">
              محصولی در این کالکشن وجود ندارد
            </h3>
            <p className="text-leather-500 mb-8">
              به زودی محصولات جدید اضافه خواهد شد
            </p>
              <Link href="/category/shoe" className="btn-secondary inline-block px-4 py-2.5 text-sm">
                مشاهده محصولات
              </Link>
          </div>
        )}
      </div>
    </section>
  )
}