"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react"
import { useState, useEffect } from "react"
import { useRouter, useSearchParams, useParams } from "next/navigation"
import { Button } from "@/components/ui/Button"
import { cn, formatPrice } from "@/lib/utils"

export default function CategoryPage() {
  const router = useRouter()

  const params = useParams()
  const paramSlug = Array.isArray(params.slug) ? params.slug[0] : params.slug
  const searchParams = useSearchParams()
  const categorySlug = searchParams.get("slug") || paramSlug || "shoe"
  const [products, setProducts] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [category, setCategory] = useState({ name: "کفش", slug: "shoe" })
  const [sortBy, setSortBy] = useState("newest")
  const [filters, setFilters] = useState<{ priceMin: number | null; priceMax: number | null; size: number | null; color: string | null }>({ priceMin: null, priceMax: null, size: null, color: null })
  const [minPrice, setMinPrice] = useState(0)
  const [maxPrice, setMaxPrice] = useState(99999999)

  // Fetch category and products
  useEffect(() => {
    async function fetchData() {
      setIsLoading(true)
      try {
        // Category name comes from the list endpoint — there is no single-category route
        try {
          const catRes = await fetch("/api/categories")
          if (catRes.ok) {
            const all = await catRes.json()
            const found = all.find((c: any) => c.slug === categorySlug)
            if (found) setCategory({ name: found.name, slug: found.slug })
          }
        } catch {
          /* keep local default */
        }

        // Fetch products via REST API
        const params: Record<string, string> = {
          category: categorySlug,
          sortBy,
          priceMin: String(minPrice),
          priceMax: String(maxPrice),
        }
        if (filters.size != null) params.size = String(filters.size)
        if (filters.color) params.color = filters.color
        const qs = new URLSearchParams(params).toString()
        const prodRes = await fetch(`/api/products?${qs}`)
        if (prodRes.ok) {
          const prodData = await prodRes.json()
          const toArray = (v: any) => (Array.isArray(v) ? v : v ? String(v).split(",") : [])
          const formatted = (prodData.products ?? []).map((p: any) => ({
            ...p,
            images: toArray(p.images),
            colors: toArray(p.colors),
            sizes: toArray(p.sizes),
          }))
          setProducts(formatted)
        }
      } catch (error) {
        console.error("Error fetching category data:", error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [categorySlug, sortBy, minPrice, maxPrice, filters])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="card-luxury text-center py-16">
          <div className="w-16 h-16 rounded-xl bg-cream-100 mx-auto mb-6 animate-spin border-border-leather-100" />
          <h3 className="text-2xl font-medium text-black-900 mb-2">بارگذاری محصولات...</h3>
          <p className="text-leather-600">لطفاً صبر کنید</p>
        </div>
      </div>
    )
  }

  // Calculate displayed price range
  const filteredProducts = products.length > 0
    ? products.filter(p => {
        if (filters.priceMin !== null && p.finalPrice < filters.priceMin) return false
        if (filters.priceMax !== null && p.finalPrice > filters.priceMax) return false
        if (filters.size && !p.sizes.includes(filters.size)) return false
        if (filters.color && !p.colors.includes(filters.color)) return false
        return true
      })
    : products

  const priceRange = filteredProducts.length > 0
    ? {
        min: Math.min(...filteredProducts.map(p => p.finalPrice)),
        max: Math.max(...filteredProducts.map(p => p.finalPrice)),
      }
    : { min: minPrice, max: maxPrice }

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
              <span className="text-leather-400">{category.name}</span>
            </li>
          </ol>
        </nav>

        {/* Filters Sidebar (mobile) */}
        {typeof window !== "undefined" && window.innerWidth < 1024 && (
          <div className="mb-12">
            <div className="card-luxury p-4 mb-6">
              <h3 className="font-medium text-lg text-black-900 mb-4">فیلترها</h3>

              {/* Price Filter */}
              <div className="mb-4">
                <label className="label-luxury block text-sm font-medium text-leather-600 mb-2">
                  قیمت
                </label>
                <div className="relative">
                  <p className="text-xs text-leather-400 absolute left-0 top-1/2 -translate-y-1/2">
                    {formatPrice(priceRange.min)} - {formatPrice(priceRange.max)}
                  </p>
                  <input
                    type="range"
                    min={Math.floor(priceRange.min / 100000) * 100000}
                    max={Math.ceil(priceRange.max / 100000) * 100000}
                    value={filters.priceMin ?? Math.floor(priceRange.min / 100000) * 100000}
                    onChange={(e) => {
                      const min = parseInt(e.target.value)
                      const max = parseInt((document.getElementById("max-price") as HTMLInputElement | null)?.value ?? String(priceRange.max)) || priceRange.max
                      setFilters({ ...filters, priceMin: min })
                      if (document.getElementById("max-price")) {
                        ;(document.getElementById("max-price") as HTMLInputElement).value = String(max)
                      }
                    }}
                    id="min-price"
                    className="w-full h-6 appearance-none rounded-full bg-leather-100 cursor-pointer"
                  />
                  <input
                    type="range"
                    min={Math.floor(priceRange.min / 100000) * 100000}
                    max={Math.ceil(priceRange.max / 100000) * 100000}
                    value={filters.priceMax ?? Math.ceil(priceRange.max / 100000) * 100000}
                    onChange={(e) => {
                      const max = parseInt(e.target.value)
                      const min = parseInt((document.getElementById("min-price") as HTMLInputElement | null)?.value ?? String(priceRange.min)) ?? priceRange.min
                      setFilters({ ...filters, priceMax: max })
                      if (document.getElementById("min-price")) {
                        ;(document.getElementById("min-price") as HTMLInputElement).value = String(min)
                      }
                    }}
                    id="max-price"
                    className="w-full h-6 appearance-none rounded-full bg-leather-100 cursor-pointer ml-6"
                  />
                </div>
              </div>

              {/* Size Filter */}
              {categorySlug === "shoe" && (
                <div className="mb-4">
                  <label className="label-luxury block text-sm font-medium text-leather-600 mb-2">
                    سایز
                  </label>
                  <div className="flex gap-2 flex-wrap">
                    {[40, 41, 42, 43, 44].map((size) => (
                      <Button
                        key={size}
                        variant={filters.size === size ? "primary" : "secondary"}
                        size="sm"
                        onClick={() => setFilters({ ...filters, size: filters.size === size ? null : size })}
                        className="px-3 py-1.5 text-xs"
                      >
                        {size}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* Color Filter */}
              {categorySlug === "shoe" && (
                <div className="mb-4">
                  <label className="label-luxury block text-sm font-medium text-leather-600 mb-2">
                    رنگ
                  </label>
                  <div className="flex gap-2 flex-wrap">
                    {["قهوه‌ای", "سفید", "سیاه", "قمی"].map((color) => (
                      <Button
                        key={color}
                        variant={filters.color === color ? "primary" : "secondary"}
                        size="sm"
                        onClick={() => setFilters({ ...filters, color: filters.color === color ? null : color })}
                        className="px-3 py-1.5 text-xs"
                      >
                        {color}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {isLoading ? (
            <div className="col-span-full">
              <div className="card-luxury h-64 flex items-center justify-center animate-spin">
                <svg className="h-8 w-8 text-leather-400" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="4" />
                  <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              </div>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="col-span-full text-center py-20">
              <h3 className="text-2xl font-medium text-leather-600 mb-4">
                محصولی یافت نشد
              </h3>
              <p className="text-leather-500">
                تلاش می‌کنیم محصولات مناسب را پیدا کنید. فیلترها را تغییر دهید یا جستجو را باز کنید.
              </p>
              <Link href="/collections/fall-1405" className="btn-secondary inline-block px-4 py-2.5 text-sm">
                مشاهده کالکشن‌ها
              </Link>
            </div>
          ) : (
            filteredProducts.map((product) => (
              <article key={product.id} className="group card-luxury relative">
                <div className="relative aspect-square overflow-hidden bg-leather-50">
                  <Image
                    src={product.images?.[0] || "/placeholder.svg"}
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
                      {formatPrice(product.finalPrice)}
                    </span>
                    {product.discount > 0 && (
                      <span className="text-leather-500 line-through text-sm">
                        {formatPrice(product.price)}
                      </span>
                    )}
                  </div>
                  <Link
                    href={`/product/${product.slug}`}
                    className="text-leather-400 text-sm hover:text-gold-muted-400 transition-colors underline"
                  >
                    جزئیات
                  </Link>
                </div>
              </article>
            ))
          )}
        </div>

        {/* Sort and pagination (desktop) */}
        {typeof window !== "undefined" && window.innerWidth >= 1024 && (
          <div className="mt-12 flex items-center justify-between">
            <div className="text-leather-500 text-sm">
              نمایش {filteredProducts.length > 0 ? filteredProducts.length : products.length} محصول
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm">
                ← {category.name}
              </Button>
              <Button variant="secondary" size="sm">باشد</Button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
