"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { User, Package, Heart, Settings, LogOut, Mail, Lock, Phone, MapPin, CreditCard } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { cn } from "@/lib/utils"
import { useCart } from "@/components/cart/CartContext"
import { toast } from "sonner"

const tabs = [
  { id: "profile", label: "پروفایل", icon: User },
  { id: "orders", label: "سفارش‌ها", icon: Package },
  { id: "favorites", label: "علاقه‌مندی‌ها", icon: Heart },
  { id: "addresses", label: "آدرس‌ها", icon: MapPin },
  { id: "settings", label: "تنظیمات", icon: Settings },
]

const mockUser = {
  name: "احمد محمدی",
  email: "ahmad.mohammadi@example.com",
  phone: "۰۹۱۲۳۴۵۶۷۸۹",
  avatar: null,
  joinDate: "۱۴۰۲/۰۵/۱۲",
  role: "CUSTOMER",
}

const mockOrders = [
  { id: "ORD-2024-001", date: "۱۴۰۳/۰۸/۱۵", status: "DELIVERED", total: 7500000, items: 3 },
  { id: "ORD-2024-002", date: "۱۴۰۳/۰۷/۲۲", status: "SHIPPED", total: 3200000, items: 1 },
  { id: "ORD-2024-003", date: "۱۴۰۳/۰۶/۱۰", status: "CANCELLED", total: 4500000, items: 2 },
  { id: "ORD-2024-004", date: "۱۴۰۳/۰۵/۰۳", status: "DELIVERED", total: 2800000, items: 1 },
]

const mockAddresses = [
  { id: "1", name: "آدرس خانه", phone: "۰۹۱۲۳۴۵۶۷۸۹", province: "تهران", city: "تهران", address: "خیابان ولیعصر، کوچه ۱۲، پلاک ۴۵، واحد ۳", postalCode: "۱۲۳۴۵۶۷۸۹۰", isDefault: true },
  { id: "2", name: "آدرس محل کار", phone: "۰۲۱۸۸۷۷۶۶۵۵", province: "تهران", city: "تهران", address: "میدان فردوسی، خیابان حمیদ، پلاک ۱۲، طبقه ۳", postalCode: "۱۱۱۱۱۱۱۱۱۱", isDefault: false },
]

function formatPrice(price: number): string {
  return new Intl.NumberFormat("fa-IR").format(price)
}

function formatStatus(status: string) {
  const statuses: Record<string, { label: string; color: string }> = {
    PENDING: { label: "در انتظار تایید", color: "bg-warning/10 text-warning" },
    CONFIRMED: { label: "تایید شده", color: "bg-info/10 text-info" },
    PROCESSING: { label: "در حال پردازش", color: "bg-gold-muted-500/10 text-gold-muted-700" },
    SHIPPED: { label: "ارسال شده", color: "bg-gold-muted-500/10 text-gold-muted-700" },
    DELIVERED: { label: "تحویل داده شده", color: "bg-success/10 text-success" },
    CANCELLED: { label: "لغو شده", color: "bg-error/10 text-error" },
    RETURNED: { label: "مرجوع شده", color: "bg-leather-500/10 text-leather-700" },
  }
  return statuses[status] || { label: status, color: "bg-leather-100 text-leather-700" }
}

export default function AccountPage() {
  const { favorites, toggleFavorite, addToCart } = useCart()
  const [activeTab, setActiveTab] = useState("profile")
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: mockUser.name,
    email: mockUser.email,
    phone: mockUser.phone,
  })

  return (
    <section className="section-padding">
      <div className="container-luxury">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <Card variant="luxury" className="sticky top-24">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-gold-muted-100 flex items-center justify-center">
                    {mockUser.avatar ? (
                      <Image src={mockUser.avatar} alt={mockUser.name} fill className="rounded-full" />
                    ) : (
                      <User className="h-8 w-8 text-gold-muted-600" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-medium text-black-900">{mockUser.name}</h3>
                    <p className="text-sm text-leather-500">{mockUser.email}</p>
                  </div>
                </div>

                <div className="border-t border-leather-100 pt-4 mb-4">
                  <p className="text-sm text-leather-500">عضویت از</p>
                  <p className="font-medium text-black-900">{mockUser.joinDate}</p>
                </div>

                <nav className="space-y-1" aria-label="منوی حساب کاربری">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-right",
                        activeTab === tab.id
                          ? "bg-gold-muted-50 text-gold-muted-700 border border-gold-muted-200"
                          : "text-leather-600 hover:bg-cream-100 hover:text-black-900"
                      )}
                      role="tab"
                      aria-selected={activeTab === tab.id}
                    >
                      <tab.icon className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                      {tab.label}
                    </button>
                  ))}
                </nav>

                <div className="border-t border-leather-100 pt-4 mt-4">
                  <Button variant="ghost" className="w-full justify-start text-error hover:bg-error/10" onClick={() => alert("خروج از حساب")}>
                    <LogOut className="h-5 w-5" />
                    خروج از حساب
                  </Button>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Content */}
          <div className="flex-1">
            {/* Profile Tab */}
            {activeTab === "profile" && (
              <Card variant="luxury">
                <CardHeader className="border-b border-leather-100">
                  <CardTitle>اطلاعات پروفایل</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <form className="space-y-6 max-w-md" onSubmit={(e) => { e.preventDefault(); setIsEditing(false); alert("اطلاعات ذخیره شد") }}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input
                        label="نام کامل"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        disabled={!isEditing}
                      />
                      <Input
                        label="ایمیل"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        disabled={!isEditing}
                      />
                      <Input
                        label="شماره تماس"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        disabled={!isEditing}
                      />
                    </div>

                    <div className="flex gap-4 pt-4 border-t border-leather-100">
                      {isEditing ? (
                        <>
                          <Button type="submit" className="flex-1">ذخیره تغییرات</Button>
                          <Button variant="secondary" type="button" onClick={() => setIsEditing(false)}>انصراف</Button>
                        </>
                      ) : (
                        <Button variant="secondary" type="button" onClick={() => setIsEditing(true)}>ویرایش پروفایل</Button>
                      )}
                    </div>
                  </form>

                  <div className="mt-8 pt-8 border-t border-leather-100">
                    <h4 className="font-medium text-black-900 mb-4">تغییر رمز عبور</h4>
                    <form className="space-y-4 max-w-md">
                      <Input label="رمز عبور فعلی" type="password" />
                      <Input label="رمز عبور جدید" type="password" />
                      <Input label="تکرار رمز عبور جدید" type="password" />
                      <Button variant="secondary">تغییر رمز عبور</Button>
                    </form>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Orders Tab */}
            {activeTab === "orders" && (
              <div className="space-y-4">
                {mockOrders.map((order) => {
                  const statusInfo = formatStatus(order.status)
                  return (
                    <Card key={order.id} variant="luxury">
                      <CardContent className="p-6">
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-leather-100 flex items-center justify-center">
                              <Package className="h-6 w-6 text-leather-700" />
                            </div>
                            <div>
                              <p className="font-medium text-black-900">{order.id}</p>
                              <p className="text-sm text-leather-500">{order.date} • {order.items} کالای</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className={cn("px-3 py-1.5 rounded-full text-sm font-medium", statusInfo.color)}>
                              {statusInfo.label}
                            </span>
                            <span className="font-display font-semibold text-black-900">
                              {formatPrice(order.total)} تومان
                            </span>
                            <Button variant="secondary" size="sm">مشاهده جزئیات</Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            )}

            {/* Favorites Tab */}
            {activeTab === "favorites" && (
              favorites.length === 0 ? (
                <Card variant="luxury">
                  <CardContent className="p-12 text-center">
                    <Heart className="mx-auto h-10 w-10 text-leather-300" />
                    <p className="mt-4 font-medium text-black-900">لیست علاقه‌مندی خالی است</p>
                    <Link href="/favorites" className="mt-4 inline-block text-sm text-leather-600 hover:text-black-900">
                      مشاهده صفحه علاقه‌مندی‌ها
                    </Link>
                  </CardContent>
                </Card>
              ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {favorites.map((fav) => (
                    <Card key={fav.id} variant="luxury" padding="none">
                      <div className="relative aspect-square overflow-hidden bg-leather-50">
                        <Image
                          src={fav.image || "/products/shoe-1.jpg"}
                          alt={fav.name}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                        <button
                          onClick={() => {
                            toggleFavorite(fav)
                            toast.success("از علاقه‌مندی‌ها حذف شد")
                          }}
                          className="absolute top-3 left-3 p-2 rounded-full bg-black-900/50 text-cream-50 hover:bg-black-900 transition-colors"
                          aria-label="حذف از علاقه‌مندی‌ها"
                        >
                          <Heart className="h-5 w-5 fill-current" />
                        </button>
                      </div>
                      <CardContent className="p-4 space-y-2">
                        <Link href={`/product/${fav.slug}`}>
                          <h3 className="font-medium text-black-900 line-clamp-1 hover:text-leather-700">{fav.name}</h3>
                        </Link>
                        <div className="flex items-baseline gap-2">
                          <span className="font-display font-semibold text-black-900">
                            {formatPrice(fav.price)} تومان
                          </span>
                        </div>
                        <Button
                          variant="secondary"
                          size="sm"
                          className="w-full"
                          onClick={() => {
                            addToCart({
                              id: fav.id,
                              slug: fav.slug,
                              name: fav.name,
                              price: fav.price,
                              image: fav.image,
                            })
                            toast.success("به سبد خرید اضافه شد")
                          }}
                        >
                          افزودن به سبد
                        </Button>
                      </CardContent>
                    </Card>
                ))}
              </div>
              )
            )}

            {/* Addresses Tab */}
            {activeTab === "addresses" && (
              <div className="space-y-4">
                {mockAddresses.map((addr) => (
                  <Card key={addr.id} variant="luxury">
                    <CardContent className="p-6">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-xl bg-leather-100 flex items-center justify-center flex-shrink-0">
                            <MapPin className="h-6 w-6 text-leather-700" />
                          </div>
                          <div>
                            <div className="flex items-center gap-3">
                              <h4 className="font-medium text-black-900">{addr.name}</h4>
                              {addr.isDefault && (
                                <span className="px-2 py-1 text-xs font-medium bg-gold-muted-100 text-gold-muted-700 rounded-full">
                                  پیش‌فرض
                                </span>
                              )}
                            </div>
                            <p className="text-leather-600 mt-1">{addr.address}</p>
                            <p className="text-sm text-leather-500">{addr.city}، {addr.province} • {addr.postalCode}</p>
                            <p className="text-sm text-leather-500">{addr.phone}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="secondary" size="sm">ویرایش</Button>
                          {!addr.isDefault && (
                            <Button variant="ghost" size="sm" className="text-gold-muted-600 hover:text-gold-muted-700">
                              پیش‌فرض کردن
                            </Button>
                          )}
                          <Button variant="ghost" size="sm" className="text-error hover:text-error">حذف</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                <Button variant="secondary" className="w-full justify-center gap-2" onClick={() => alert("افزودن آدرس جدید")}>
                  <MapPin className="h-5 w-5" />
                  افزودن آدرس جدید
                </Button>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <div className="space-y-6">
                <Card variant="luxury">
                  <CardHeader className="border-b border-leather-100">
                    <CardTitle>تنظیمات اعلان‌ها</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    {[
                      { title: "اعلان ایمیل", desc: "اطلاعات سفارش، تخفیف‌ها و اخبار", icon: Mail },
                      { title: "اعلان پیامکی", desc: "پیامک برای وضعیت سفارش", icon: Phone },
                      { title: "اعلان پوش", desc: "اعلان‌های مرورگر و اپلیکیشن", icon: CreditCard },
                    ].map((setting) => (
                      <div key={setting.title} className="flex items-center justify-between py-3 border-b border-leather-100 last:border-0">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-leather-100 flex items-center justify-center">
                            <setting.icon className="h-5 w-5 text-leather-700" />
                          </div>
                          <div>
                            <p className="font-medium text-black-900">{setting.title}</p>
                            <p className="text-sm text-leather-500">{setting.desc}</p>
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" defaultChecked className="sr-only peer" />
                          <div className="w-11 h-6 bg-leather-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-gold-muted-500/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-leather-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gold-muted-500"></div>
                        </label>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card variant="luxury">
                  <CardHeader className="border-b border-leather-100">
                    <CardTitle>حریم خصوصی و امنیت</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <Button variant="secondary" className="w-full justify-start gap-2">
                      <Lock className="h-5 w-5" />
                      احراز هویت دو مرحله‌ای
                    </Button>
                    <Button variant="secondary" className="w-full justify-start gap-2">
                      <CreditCard className="h-5 w-5" />
                      مدیریت دستگاه‌های فعال
                    </Button>
                    <Button variant="ghost" className="w-full justify-start gap-2 text-error hover:bg-error/10">
                      <User className="h-5 w-5" />
                      حذف حساب کاربری
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}