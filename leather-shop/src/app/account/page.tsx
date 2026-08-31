"use client"

import { useState } from "react"
import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { User, Package, Heart, Settings, LogOut, Mail, Lock, Phone, MapPin, CreditCard, Loader2 } from "lucide-react"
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
  const { data: session, status } = useSession()
  const router = useRouter()
  const { favorites, toggleFavorite, addToCart } = useCart()
  const [activeTab, setActiveTab] = useState("profile")
  const [isEditing, setIsEditing] = useState(false)
  const [isSigningOut, setIsSigningOut] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  })

  if (status === "loading") {
    return (
      <section className="section-padding">
        <div className="container-luxury">
          <div className="flex justify-center items-center min-h-[60vh]">
            <Loader2 className="h-8 w-8 animate-spin text-gold-muted-600" />
          </div>
        </div>
      </section>
    )
  }

  if (status === "unauthenticated" || !session?.user) {
    router.push("/sign-in")
    return null
  }

  const user = session.user

  const handleSignOut = async () => {
    setIsSigningOut(true)
    try {
      await signOut({ redirect: false })
      toast.success("با موفقیت خارج شدید")
      router.push("/")
      router.refresh()
    } catch {
      toast.error("خطا در خروج از حساب")
    } finally {
      setIsSigningOut(false)
    }
  }

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsEditing(false)
    toast.success("اطلاعات ذخیره شد")
  }

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault()
    toast.success("رمز عبور تغییر کرد")
  }

  return (
    <section className="section-padding">
      <div className="container-luxury">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <Card variant="luxury" className="sticky top-24">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-gold-muted-100 flex items-center justify-center overflow-hidden">
                    {user.image ? (
                      <Image src={user.image} alt={user.name || ""} width={64} height={64} className="rounded-full object-cover" />
                    ) : (
                      <User className="h-8 w-8 text-gold-muted-600" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-medium text-black-900">{user.name || "کاربر"}</h3>
                    <p className="text-sm text-leather-500 truncate max-w-[160px]">{user.email}</p>
                  </div>
                </div>

                <div className="border-t border-leather-100 pt-4 mb-4">
                  <p className="text-sm text-leather-500">ایمیل</p>
                  <p className="font-medium text-black-900 text-sm truncate">{user.email}</p>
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
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-error hover:bg-error/10"
                    onClick={handleSignOut}
                    disabled={isSigningOut}
                  >
                    {isSigningOut ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <LogOut className="h-5 w-5" />
                    )}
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
                  <form className="space-y-6 max-w-md" onSubmit={handleProfileUpdate}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input
                        label="نام کامل"
                        value={isEditing ? formData.name : (user.name || "")}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        disabled={!isEditing}
                      />
                      <Input
                        label="ایمیل"
                        type="email"
                        value={user.email || ""}
                        disabled
                      />
                    </div>

                    <div className="flex gap-4 pt-4 border-t border-leather-100">
                      {isEditing ? (
                        <>
                          <Button type="submit" className="flex-1">ذخیره تغییرات</Button>
                          <Button variant="secondary" type="button" onClick={() => setIsEditing(false)}>انصراف</Button>
                        </>
                      ) : (
                        <Button variant="secondary" type="button" onClick={() => {
                          setFormData({ name: user.name || "", email: user.email || "", phone: "" })
                          setIsEditing(true)
                        }}>ویرایش پروفایل</Button>
                      )}
                    </div>
                  </form>

                  <div className="mt-8 pt-8 border-t border-leather-100">
                    <h4 className="font-medium text-black-900 mb-4">تغییر رمز عبور</h4>
                    <form className="space-y-4 max-w-md" onSubmit={handlePasswordChange}>
                      <Input label="رمز عبور فعلی" type="password" />
                      <Input label="رمز عبور جدید" type="password" />
                      <Input label="تکرار رمز عبور جدید" type="password" />
                      <Button variant="secondary" type="submit">تغییر رمز عبور</Button>
                    </form>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Orders Tab */}
            {activeTab === "orders" && (
              <Card variant="luxury">
                <CardContent className="p-12 text-center">
                  <Package className="mx-auto h-10 w-10 text-leather-300" />
                  <p className="mt-4 font-medium text-black-900">هنوز سفارشی ثبت نکرده‌اید</p>
                  <Link href="/collections" className="mt-4 inline-block text-sm text-gold-muted-600 hover:text-gold-muted-700">
                    مشاهده محصولات
                  </Link>
                </CardContent>
              </Card>
            )}

            {/* Favorites Tab */}
            {activeTab === "favorites" && (
              favorites.length === 0 ? (
                <Card variant="luxury">
                  <CardContent className="p-12 text-center">
                    <Heart className="mx-auto h-10 w-10 text-leather-300" />
                    <p className="mt-4 font-medium text-black-900">لیست علاقه‌مندی خالی است</p>
                    <Link href="/collections" className="mt-4 inline-block text-sm text-gold-muted-600 hover:text-gold-muted-700">
                      مشاهده محصولات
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
              <Card variant="luxury">
                <CardContent className="p-12 text-center">
                  <MapPin className="mx-auto h-10 w-10 text-leather-300" />
                  <p className="mt-4 font-medium text-black-900">هنوز آدرسی ذخیره نکرده‌اید</p>
                  <Button variant="secondary" className="mt-4" onClick={() => toast.info("به زودی...")}>
                    <MapPin className="h-5 w-5" />
                    افزودن آدرس جدید
                  </Button>
                </CardContent>
              </Card>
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
