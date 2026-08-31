"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { useSession, signOut } from "next-auth/react"
import {
  Search,
  Menu,
  X,
  ShoppingCart,
  Heart,
  User,
  Truck,
  RotateCcw,
  Shield,
  Headphones,
  ChevronDown,
  ChevronLeft,
  Home,
  Grid,
  Bell,
  MapPin,
  LogOut,
} from "lucide-react"
import { Button } from "@/components/ui/Button"
import { useCart } from "@/components/cart/CartContext"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

const mainCategories = [
  {
    name: "کفش",
    href: "/category/shoe",
    icon: "👟",
    children: [
      { label: "کفش مردانه", href: "/collections/men" },
      { label: "کفش زنانه", href: "/collections/women" },
      { label: "کفش ورزشی", href: "/collections/sport" },
      { label: "کفش رسمی", href: "/collections/formal" },
      { label: "همه کفش‌ها", href: "/category/shoe" },
    ],
  },
  {
    name: "کیف",
    href: "/category/bag",
    icon: "👜",
    children: [
      { label: "کیف زنانه", href: "/collections/women" },
      { label: "کیف مردانه", href: "/collections/men" },
      { label: "کیف چرم طبیعی", href: "/collections/natural-leather" },
      { label: "همه کیف‌ها", href: "/category/bag" },
    ],
  },
  {
    name: "اکسسوری",
    href: "/category/accessory",
    icon: "🧣",
    children: [
      { label: "کمربند", href: "/category/belt" },
      { label: "ساعت", href: "/category/watch" },
      { label: "همه اکسسوری‌ها", href: "/category/accessory" },
    ],
  },
]

const topBarLinks = [
  { label: "پشتیبانی ۲۴/۷", icon: Headphones },
  { label: "ارسال رایگان بالای ۲ میلیون", icon: Truck },
  { label: "۷ روز ضمانت بازگشت", icon: RotateCcw },
  { label: "اصالت کالا ۱۰۰٪", icon: Shield },
]

export function Navbar() {
  const router = useRouter()
  const pathname = usePathname()
  const { data: session } = useSession()
  const { cartCount, favorites } = useCart()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [isSigningOut, setIsSigningOut] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  return (
    <>
      {/* Top Bar */}
      <div className="bg-cream-50 border-b border-leather-100 hidden lg:block">
        <div className="container-dk py-2">
          <div className="flex flex-wrap items-center justify-between gap-3 text-[13px] font-medium text-neutral-700 leading-6">
            <div className="flex items-center justify-between gap-8">
              {topBarLinks.map((link, i) => (
                <span key={i} className="flex items-center gap-2 hover:text-leather-700 transition-colors cursor-default whitespace-nowrap">
                  <link.icon className="h-3.5 w-3.5 text-gold-muted-600" />
                  {link.label}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-5">
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold-muted-600" />
                <span>تهران، ایران</span>
              </span>
              {session?.user ? (
                <Link href="/account" className="hover:text-leather-700 transition-colors">{session.user.name || session.user.email}</Link>
              ) : (
                <Link href="/sign-in" className="hover:text-leather-700 transition-colors">ورود / ثبت‌نام</Link>
              )}
              <Link href="/cart" className="hover:text-leather-700 transition-colors">سبد خرید</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={cn(
        "sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-leather-100 transition-all duration-200",
        isScrolled && "shadow-luxury"
      )}>
        <div className="container-dk">
          <div className="flex items-center justify-between h-16 lg:h-14 gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="NOVA - صفحه اصلی">
              <div className="w-9 h-9 rounded-lg bg-black-900 flex items-center justify-center">
                <span className="font-bold text-cream-50 text-lg">ن</span>
              </div>
              <span className="font-bold text-xl text-black-900 hidden sm:block tracking-tight">NOVA</span>
            </Link>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex-1 max-w-2xl lg:max-w-3xl mx-4 relative" role="search">
              <label htmlFor="main-search" className="sr-only">جستجوی محصولات</label>
              <div className="relative w-full">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" aria-hidden="true" />
                <input
                  id="main-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="جستجوی کفش، کیف، اکسسوری..."
                  className="input-dk pr-10 pl-4 py-2.5 w-full text-sm"
                  autoComplete="off"
                />
              </div>
              <button type="submit" className="absolute left-0 top-0 bottom-0 w-12 bg-black-900 text-cream-50 rounded-l-lg flex items-center justify-center hover:bg-leather-700 transition-colors hidden sm:block" aria-label="جستجو">
                <Search className="h-5 w-5" />
              </button>
            </form>

            {/* Mobile Search Toggle */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-neutral-100 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-label="جستجو و منو"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Actions */}
            <div className="flex items-center gap-1 lg:gap-1.5 shrink-0">
              <Link href="/" className="icon-tip relative p-2 rounded-lg hover:bg-cream-50 hover:text-leather-600 transition-colors" data-tip="خانه" aria-label="خانه">
                <Home className="h-5 w-5 text-neutral-600" />
              </Link>

              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="icon-tip relative p-2 rounded-lg hover:bg-cream-50 hover:text-leather-600 transition-colors lg:hidden"
                data-tip="دسته‌بندی‌ها"
                aria-label="دسته‌بندی‌ها"
              >
                <Grid className="h-5 w-5 text-neutral-600" />
              </button>

              <Link href="/favorites" className="icon-tip relative p-2 rounded-lg hover:bg-cream-50 hover:text-leather-600 transition-colors" data-tip="علاقه‌مندی‌ها" aria-label="علاقه‌مندی‌ها">
                <Heart className="h-5 w-5 text-neutral-600" />
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -left-1 bg-gold-muted-500 text-cream-50 text-[10px] font-bold min-w-4 h-4 px-0.5 rounded-full flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </Link>

              <Link href="/cart" className="icon-tip relative p-2 rounded-lg hover:bg-cream-50 hover:text-leather-600 transition-colors" data-tip="سبد خرید" aria-label="سبد خرید">
                <ShoppingCart className="h-5 w-5 text-neutral-600" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -left-1 bg-gold-muted-500 text-cream-50 text-[10px] font-bold min-w-4 h-4 px-0.5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              <Link href="/notifications" className="icon-tip relative p-2 rounded-lg hover:bg-cream-50 hover:text-leather-600 transition-colors hidden lg:block" data-tip="اعلان‌ها" aria-label="اعلان‌ها">
                <Bell className="h-5 w-5 text-neutral-600" />
              </Link>

              <div className="relative" onMouseEnter={() => setActiveMegaMenu("user")} onMouseLeave={() => setActiveMegaMenu(null)}>
                <Link href={session?.user ? "/account" : "/sign-in"} className="flex items-center gap-1.5 p-2 rounded-lg hover:bg-cream-50 hover:text-leather-600 transition-colors" aria-label="حساب کاربری">
                  <User className="h-5 w-5 text-neutral-600" />
                  <span className="hidden lg:block text-sm font-medium text-neutral-700">
                    {session?.user ? (session.user.name || "حساب کاربری") : "ورود"}
                  </span>
                  <ChevronDown className="h-4 w-4 text-neutral-400 hidden lg:block" />
                </Link>
                {activeMegaMenu === "user" && (
                  <div className="absolute left-0 top-full mt-2 w-48 bg-white rounded-xl shadow-luxury border border-leather-100 py-2 animate-scale-in z-50">
                    {session?.user ? (
                      <>
                        <Link href="/account" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-cream-50 hover:text-leather-600 transition-colors">پروفایل من</Link>
                        <Link href="/account?tab=orders" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-cream-50 hover:text-leather-600 transition-colors">سفارش‌ها</Link>
                        <Link href="/favorites" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-cream-50 hover:text-leather-600 transition-colors">علاقه‌مندی‌ها</Link>
                        <hr className="my-2 border-leather-100" />
                        <button
                          onClick={async () => {
                            setIsSigningOut(true)
                            await signOut({ redirect: false })
                            toast.success("با موفقیت خارج شدید")
                            router.push("/")
                            setIsSigningOut(false)
                          }}
                          disabled={isSigningOut}
                          className="flex items-center gap-2 w-full text-right px-4 py-2 text-sm text-error hover:bg-error/5 transition-colors"
                        >
                          <LogOut className="h-4 w-4" />
                          خروج از حساب
                        </button>
                      </>
                    ) : (
                      <>
                        <Link href="/sign-in" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-cream-50 hover:text-leather-600 transition-colors">ورود</Link>
                        <Link href="/sign-up" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-cream-50 hover:text-leather-600 transition-colors">ثبت‌نام</Link>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Category Bar */}
          <nav className="hidden lg:block border-t border-leather-100" aria-label="دسته‌بندی‌های اصلی">
            <div className="flex items-center h-12 overflow-x-auto gap-1 px-2 pb-1" role="tablist">
              <button
                role="tab"
                aria-selected={pathname === "/"}
                className={cn(
                  "px-3 py-1.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap",
                  pathname === "/"
                    ? "bg-leather-50 text-leather-700"
                    : "text-neutral-600 hover:bg-cream-50 hover:text-black-900"
                )}
                onClick={() => router.push("/")}
              >
                خانه
              </button>
              {mainCategories.map((cat) => (
                <div key={cat.name} className="relative" onMouseEnter={() => setActiveMegaMenu(cat.name)} onMouseLeave={() => setActiveMegaMenu(null)}>
                  <button
                    role="tab"
                    aria-selected={pathname.startsWith(cat.href)}
                    aria-controls={`mega-${cat.name}`}
                    aria-expanded={activeMegaMenu === cat.name}
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap",
                      pathname.startsWith(cat.href) || activeMegaMenu === cat.name
                        ? "bg-leather-50 text-leather-700"
                        : "text-neutral-600 hover:bg-cream-50 hover:text-black-900"
                    )}
                    onClick={() => router.push(cat.href)}
                  >
                    <span className="text-lg">{cat.icon}</span>
                    {cat.name}
                    <ChevronDown className="h-3.5 w-3.5 text-neutral-400" />
                  </button>

                  {activeMegaMenu === cat.name && (
                    <div
                      id={`mega-${cat.name}`}
                      role="tabpanel"
                      className="absolute right-0 top-full mt-1 w-80 bg-white rounded-2xl shadow-luxury border border-leather-100 py-3 px-2 animate-scale-in z-50"
                    >
                      <div className="px-3 py-2 flex items-center justify-between">
                        <span className="font-bold text-black-900">{cat.name}</span>
                        <Link
                          href={cat.href}
                          className="inline-flex items-center gap-1 text-xs font-medium text-gold-muted-600 hover:text-black-900 transition-colors"
                        >
                          مشاهده همه
                          <ChevronLeft className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                      <div className="px-1 pb-1 pt-2 flex flex-col">
                        {cat.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="block px-3 py-2 text-sm text-neutral-700 hover:bg-cream-50 hover:text-black-900 hover:font-medium rounded-lg transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden bg-white overflow-y-auto transition-transform duration-300",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
        role="dialog"
        aria-label="منوی موبایل"
      >
        <div className="flex flex-col h-full">
          {/* Mobile Header */}
          <div className="flex items-center justify-between p-4 border-b border-neutral-200 sticky top-0 bg-white z-10">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-black-900 flex items-center justify-center">
                <span className="font-bold text-white">ن</span>
              </div>
              <span className="font-bold text-xl text-neutral-900">NOVA</span>
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 rounded-lg hover:bg-neutral-100 transition-colors"
              aria-label="بستن منو"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="p-4 border-b border-neutral-200" role="search">
            <label htmlFor="mobile-search" className="sr-only">جستجو</label>
            <div className="relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" />
              <input
                id="mobile-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجوی کفش، کیف، اکسسوری..."
                className="input-dk pr-10 w-full"
                autoComplete="off"
              />
              <button type="submit" className="absolute left-0 top-0 bottom-0 w-12 bg-black-900 text-cream-50 rounded-l-lg flex items-center justify-center">
                <Search className="h-5 w-5" />
              </button>
            </div>
          </form>

          {/* Mobile Categories */}
          <nav className="flex-1 p-4 space-y-4" aria-label="دسته‌بندی‌های موبایل">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-neutral-900">دسته‌بندی‌ها</h3>
            </div>
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-leather-50 text-leather-700 font-medium">
              <Home className="h-5 w-5" />
              خانه
            </Link>
            {mainCategories.map((cat) => (
              <div key={cat.name} className="space-y-1">
                <Link href={cat.href} onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-neutral-100 transition-colors font-medium text-neutral-900">
                  <span className="text-xl">{cat.icon}</span>
                  <span className="flex-1">{cat.name}</span>
                  <ChevronDown className="h-5 w-5 text-neutral-400" />
                </Link>
              </div>
            ))}
          </nav>

          {/* Mobile Bottom Actions */}
          <div className="p-4 border-t border-neutral-200 space-y-3">
            {session?.user ? (
              <>
                <Link href="/account" className="btn-secondary w-full justify-center gap-2 py-3">
                  <User className="h-5 w-5" />
                  حساب کاربری
                </Link>
                <button
                  onClick={async () => {
                    await signOut({ redirect: false })
                    toast.success("با موفقیت خارج شدید")
                    router.push("/")
                    setIsMobileMenuOpen(false)
                  }}
                  className="flex items-center justify-center gap-2 w-full py-3 px-4 text-sm font-medium text-error hover:bg-error/5 rounded-lg border border-error/20 transition-colors"
                >
                  <LogOut className="h-5 w-5" />
                  خروج از حساب
                </button>
              </>
            ) : (
              <>
                <Link href="/sign-in" className="btn-secondary w-full justify-center gap-2 py-3">
                  <User className="h-5 w-5" />
                  ورود
                </Link>
                <Link href="/sign-up" className="btn-luxe w-full justify-center gap-2 py-3">
                  ثبت‌نام
                </Link>
              </>
            )}
            <Link href="/cart" className="btn-luxe w-full justify-center gap-2 py-3">
              <ShoppingCart className="h-5 w-5" />
              سبد خرید
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  )
}