"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { ChevronLeft, ShoppingBag, CreditCard, Banknote } from "lucide-react"
import { useCart } from "@/components/cart/CartContext"
import { toast } from "sonner"

function formatPrice(price: number): string {
  return new Intl.NumberFormat("fa-IR").format(price)
}

const FREE_SHIPPING_THRESHOLD = 2_000_000

export default function CheckoutPage() {
  const router = useRouter()
  const { cart, cartTotal, clearCart } = useCart()
  const [submitting, setSubmitting] = useState(false)
  const [payment, setPayment] = useState<"online" | "cod">("online")
  const [form, setForm] = useState({
    name: "",
    phone: "",
    province: "تهران",
    city: "تهران",
    address: "",
    postalCode: "",
  })

  const shipping = cartTotal >= FREE_SHIPPING_THRESHOLD || cartTotal === 0 ? 0 : 150_000
  const payable = cartTotal + shipping

  const setField = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      toast.error("نام، شماره تماس و آدرس را کامل کنید")
      return
    }
    setSubmitting(true)
    const orderId = `ORD-${Date.now().toString().slice(-8)}`
    toast.success(`سفارش ${orderId} ثبت شد`)
    clearCart()
    router.push("/account")
  }

  if (cart.length === 0) {
    return (
      <section className="section-padding">
        <div className="container-luxury">
          <div className="mx-auto max-w-md rounded-2xl bg-white py-16 text-center ring-1 ring-leather-100">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-cream-100">
              <ShoppingBag className="h-7 w-7 text-leather-500" />
            </div>
            <h1 className="text-2xl font-bold text-black-900">سبدی برای تسویه وجود ندارد</h1>
            <p className="mt-2 text-sm text-leather-500">ابتدا محصولی به سبد اضافه کنید.</p>
            <Link
              href="/cart"
              className="mt-6 inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-black-900 px-6 text-sm font-semibold text-cream-50 hover:bg-leather-800"
            >
              رفتن به سبد خرید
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
        <h1 className="mb-8 text-2xl font-bold text-black-900 lg:text-3xl">تسویه حساب</h1>

        <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            <div className="rounded-2xl bg-white p-6 ring-1 ring-leather-100">
              <h2 className="mb-5 font-bold text-black-900">اطلاعات تحویل</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm">
                  <span className="mb-1.5 block text-leather-600">نام و نام خانوادگی</span>
                  <input
                    required
                    value={form.name}
                    onChange={setField("name")}
                    className="h-11 w-full rounded-xl border border-leather-200 bg-cream-50 px-3 text-sm outline-none focus:border-gold-muted-400"
                  />
                </label>
                <label className="block text-sm">
                  <span className="mb-1.5 block text-leather-600">شماره تماس</span>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={setField("phone")}
                    className="h-11 w-full rounded-xl border border-leather-200 bg-cream-50 px-3 text-sm outline-none focus:border-gold-muted-400"
                    dir="ltr"
                  />
                </label>
                <label className="block text-sm">
                  <span className="mb-1.5 block text-leather-600">استان</span>
                  <input
                    value={form.province}
                    onChange={setField("province")}
                    className="h-11 w-full rounded-xl border border-leather-200 bg-cream-50 px-3 text-sm outline-none focus:border-gold-muted-400"
                  />
                </label>
                <label className="block text-sm">
                  <span className="mb-1.5 block text-leather-600">شهر</span>
                  <input
                    value={form.city}
                    onChange={setField("city")}
                    className="h-11 w-full rounded-xl border border-leather-200 bg-cream-50 px-3 text-sm outline-none focus:border-gold-muted-400"
                  />
                </label>
                <label className="block text-sm sm:col-span-2">
                  <span className="mb-1.5 block text-leather-600">آدرس کامل</span>
                  <textarea
                    required
                    rows={3}
                    value={form.address}
                    onChange={setField("address")}
                    className="w-full rounded-xl border border-leather-200 bg-cream-50 px-3 py-2 text-sm outline-none focus:border-gold-muted-400"
                  />
                </label>
                <label className="block text-sm">
                  <span className="mb-1.5 block text-leather-600">کد پستی</span>
                  <input
                    value={form.postalCode}
                    onChange={setField("postalCode")}
                    className="h-11 w-full rounded-xl border border-leather-200 bg-cream-50 px-3 text-sm outline-none focus:border-gold-muted-400"
                    dir="ltr"
                  />
                </label>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 ring-1 ring-leather-100">
              <h2 className="mb-4 font-bold text-black-900">روش پرداخت</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setPayment("online")}
                  className={`flex items-center gap-3 rounded-xl border p-4 text-right transition-colors ${
                    payment === "online"
                      ? "border-gold-muted-400 bg-gold-muted-50"
                      : "border-leather-200 hover:border-leather-300"
                  }`}
                >
                  <CreditCard className="h-5 w-5 text-leather-700" />
                  <span>
                    <span className="block text-sm font-semibold text-black-900">پرداخت آنلاین</span>
                    <span className="text-xs text-leather-500">درگاه بانکی</span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setPayment("cod")}
                  className={`flex items-center gap-3 rounded-xl border p-4 text-right transition-colors ${
                    payment === "cod"
                      ? "border-gold-muted-400 bg-gold-muted-50"
                      : "border-leather-200 hover:border-leather-300"
                  }`}
                >
                  <Banknote className="h-5 w-5 text-leather-700" />
                  <span>
                    <span className="block text-sm font-semibold text-black-900">پرداخت در محل</span>
                    <span className="text-xs text-leather-500">هنگام تحویل</span>
                  </span>
                </button>
              </div>
            </div>
          </div>

          <aside className="h-fit rounded-2xl bg-white p-6 ring-1 ring-leather-100 lg:sticky lg:top-24">
            <h2 className="font-bold text-black-900">سفارش شما</h2>
            <ul className="mt-4 space-y-3">
              {cart.map((item) => (
                <li key={`${item.id}-${item.size ?? ""}-${item.color ?? ""}`} className="flex gap-3">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-cream-50">
                    <Image
                      src={item.image || "/products/shoe-1.jpg"}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-sm font-medium text-black-900">{item.name}</p>
                    <p className="text-xs text-leather-500">
                      {item.qty} عدد
                      {item.size ? ` · سایز ${item.size}` : ""}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-medium">{formatPrice(item.price * item.qty)}</p>
                </li>
              ))}
            </ul>
            <dl className="mt-4 space-y-2 border-t border-leather-100 pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-leather-500">جمع کالاها</dt>
                <dd>{formatPrice(cartTotal)} تومان</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-leather-500">ارسال</dt>
                <dd>{shipping === 0 ? "رایگان" : `${formatPrice(shipping)} تومان`}</dd>
              </div>
              <div className="flex justify-between pt-2 text-base font-bold">
                <dt>قابل پرداخت</dt>
                <dd>{formatPrice(payable)} تومان</dd>
              </div>
            </dl>
            <button
              type="submit"
              disabled={submitting}
              className="mt-5 flex h-12 w-full items-center justify-center rounded-xl bg-black-900 text-sm font-semibold text-cream-50 hover:bg-leather-800 disabled:opacity-60"
            >
              {submitting ? "در حال ثبت..." : "ثبت سفارش"}
            </button>
            <Link href="/cart" className="mt-3 flex h-11 w-full items-center justify-center text-sm text-leather-600 hover:text-black-900">
              بازگشت به سبد
            </Link>
          </aside>
        </form>
      </div>
    </section>
  )
}
