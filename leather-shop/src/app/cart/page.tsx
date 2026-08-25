"use client"

import Link from "next/link"
import Image from "next/image"
import { Minus, Plus, Trash2, ShoppingBag, ChevronLeft, Truck } from "lucide-react"
import { useCart } from "@/components/cart/CartContext"
import { toast } from "sonner"

function formatPrice(price: number): string {
  return new Intl.NumberFormat("fa-IR").format(price)
}

const FREE_SHIPPING_THRESHOLD = 2_000_000

export default function CartPage() {
  const { cart, cartCount, cartTotal, updateQty, removeFromCart, clearCart } = useCart()
  const shipping = cartTotal >= FREE_SHIPPING_THRESHOLD || cartTotal === 0 ? 0 : 150_000
  const payable = cartTotal + shipping
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - cartTotal)

  if (cart.length === 0) {
    return (
      <section className="section-padding">
        <div className="container-luxury">
          <div className="mx-auto max-w-md rounded-2xl bg-white py-16 text-center ring-1 ring-leather-100">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-cream-100">
              <ShoppingBag className="h-7 w-7 text-leather-500" />
            </div>
            <h1 className="text-2xl font-bold text-black-900">سبد خرید خالی است</h1>
            <p className="mt-2 text-sm text-leather-500">محصولی به سبد اضافه نشده. از فروشگاه شروع کنید.</p>
            <Link
              href="/"
              className="mt-6 inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-black-900 px-6 text-sm font-semibold text-cream-50 hover:bg-leather-800"
            >
              بازگشت به فروشگاه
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
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-black-900 lg:text-3xl">سبد خرید</h1>
            <p className="mt-1 text-sm text-leather-500">{cartCount} کالا در سبد شماست</p>
          </div>
          <button
            onClick={() => {
              clearCart()
              toast.success("سبد خرید خالی شد")
            }}
            className="text-sm text-leather-500 hover:text-error"
          >
            خالی کردن سبد
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="space-y-4">
            {cart.map((item) => (
              <article
                key={`${item.id}-${item.size ?? ""}-${item.color ?? ""}`}
                className="flex gap-4 rounded-2xl bg-white p-4 ring-1 ring-leather-100"
              >
                <Link href={`/product/${item.slug}`} className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-cream-50">
                  <Image
                    src={item.image || "/products/shoe-1.jpg"}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link href={`/product/${item.slug}`} className="line-clamp-2 font-medium text-black-900 hover:text-leather-700">
                        {item.name}
                      </Link>
                      <p className="mt-1 text-xs text-leather-500">
                        {item.size && <span>سایز {item.size}</span>}
                        {item.size && item.color && <span> · </span>}
                        {item.color && <span>{item.color}</span>}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        removeFromCart(item.id, item.size, item.color)
                        toast.success("از سبد حذف شد")
                      }}
                      className="rounded-lg p-2 text-leather-400 hover:bg-error/10 hover:text-error"
                      aria-label="حذف از سبد"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <div className="flex items-center overflow-hidden rounded-xl border border-leather-200">
                      <button
                        onClick={() => updateQty(item.id, item.size, item.color, -1)}
                        className="flex h-9 w-9 items-center justify-center text-leather-600 hover:bg-cream-50"
                        aria-label="کاهش تعداد"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center text-sm font-medium">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.id, item.size, item.color, 1)}
                        className="flex h-9 w-9 items-center justify-center text-leather-600 hover:bg-cream-50"
                        aria-label="افزایش تعداد"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="font-semibold text-black-900">
                      {formatPrice(item.price * item.qty)} <span className="text-xs font-normal text-leather-500">تومان</span>
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="h-fit rounded-2xl bg-white p-6 ring-1 ring-leather-100 lg:sticky lg:top-24">
            <h2 className="font-bold text-black-900">خلاصه سفارش</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-leather-500">جمع کالاها</dt>
                <dd className="font-medium text-black-900">{formatPrice(cartTotal)} تومان</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-leather-500">هزینه ارسال</dt>
                <dd className="font-medium text-black-900">
                  {shipping === 0 ? "رایگان" : `${formatPrice(shipping)} تومان`}
                </dd>
              </div>
            </dl>
            {remainingForFree > 0 && (
              <p className="mt-4 flex items-start gap-2 rounded-xl bg-cream-50 p-3 text-xs text-leather-600">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-gold-muted-500" />
                {formatPrice(remainingForFree)} تومان تا ارسال رایگان
              </p>
            )}
            <div className="mt-4 flex justify-between border-t border-leather-100 pt-4">
              <span className="font-medium text-black-900">مبلغ قابل پرداخت</span>
              <span className="text-lg font-bold text-black-900">{formatPrice(payable)} تومان</span>
            </div>
            <Link
              href="/checkout"
              className="mt-5 flex h-12 w-full items-center justify-center rounded-xl bg-black-900 text-sm font-semibold text-cream-50 hover:bg-leather-800"
            >
              ادامه فرآیند خرید
            </Link>
            <Link href="/" className="mt-3 flex h-11 w-full items-center justify-center text-sm text-leather-600 hover:text-black-900">
              ادامه خرید
            </Link>
          </aside>
        </div>
      </div>
    </section>
  )
}
