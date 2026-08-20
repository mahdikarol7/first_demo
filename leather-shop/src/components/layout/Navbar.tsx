"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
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
  Home,
  Grid,
  Bell,
  MapPin,
} from "lucide-react"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"

const mainCategories = [
  { name: "کفش", href: "/category/shoe", icon: "👟", children: ["کفش مردانه", "کفش زنانه", "کفش بچه‌گانه", "کفش ورزشی", "کفش رسمی", "کفش کلاسیک", "بوت", "صندل"] },
  { name: "کیف", href: "/category/bag", icon: "👜", children: ["کیف دستی", "کیف کتف", "کیف باک‌پک", "کیف لپ‌تاپ", "کیف مسافرت", "کیف کروس‌بادی", "کیف پول", "کیف مدرس"] },
  { name: "اکسسوری", href: "/category/accessory", icon: "🧣", children: ["کمربند", "کفش‌نامه", "آویز", "گره‌بند", "ساعت", "عینک آفتابی", "کلاه", "شال"] },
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
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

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
      <div className="bg-neutral-100 border-b border-neutral-200 hidden lg:block">
        <div className="container-dk py-2">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-600">
            <div className="flex items-center gap-4">
              {topBarLinks.map((link, i) => (
                <span key={i} className="flex items-center gap-1.5 hover:text-primary-600 transition-colors cursor-default">
                  <link.icon className="h-3.5 w-3.5 text-primary-500" />
                  {link.label}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-primary-500" />
                <span>تهران، ایران</span>
              </span>
              <Link href="/login" className="hover:text-primary-600 transition-colors">ورود / ثبت‌نام</Link>
              <Link href="/cart" className="hover:text-primary-600 transition-colors">سبد خرید</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={cn(
        "sticky top-0 z-50 bg-white border-b border-neutral-200 transition-all duration-200",
        isScrolled && "shadow-md"
      )}>
        <div className="container-dk">
          <div className="flex items-center justify-between h-16 lg:h-14 gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="NOVA - صفحه اصلی">
              <div className="w-9 h-9 rounded-lg bg-primary-500 flex items-center justify-center">
                <span className="font-bold text-white text-lg">ن</span>
              </div>
              <span className="font-bold text-xl text-neutral-900 hidden sm:block">NOVA</span>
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
              <button type="submit" className="absolute left-0 top-0 bottom-0 w-12 bg-primary-500 text-white rounded-l-lg flex items-center justify-center hover:bg-primary-600 transition-colors hidden sm:block" aria-label="جستجو">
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
            <div className="flex items-center gap-1 lg:gap-2 shrink-0">
              <Link href="/" className="relative p-2 rounded-lg hover:bg-neutral-100 transition-colors" aria-label="خانه">
                <Home className="h-5 w-5 text-neutral-600" />
              </Link>

              <Link href="/categories" className="relative p-2 rounded-lg hover:bg-neutral-100 transition-colors lg:hidden" aria-label="دسته‌بندی‌ها">
                <Grid className="h-5 w-5 text-neutral-600" />
              </Link>

              <Link href="/favorites" className="relative p-2 rounded-lg hover:bg-neutral-100 transition-colors" aria-label="علاقه‌مندی‌ها">
                <Heart className="h-5 w-5 text-neutral-600" />
                <span className="absolute -top-1 -left-1 bg-primary-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">3</span>
              </Link>

              <Link href="/cart" className="relative p-2 rounded-lg hover:bg-neutral-100 transition-colors" aria-label="سبد خرید">
                <ShoppingCart className="h-5 w-5 text-neutral-600" />
                <span className="absolute -top-1 -left-1 bg-primary-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">2</span>
              </Link>

              <Link href="/notifications" className="relative p-2 rounded-lg hover:bg-neutral-100 transition-colors hidden lg:block" aria-label="اعلان‌ها">
                <Bell className="h-5 w-5 text-neutral-600" />
              </Link>

              <div className="relative" onMouseEnter={() => setActiveMegaMenu("user")} onMouseLeave={() => setActiveMegaMenu(null)}>
                <Link href="/account" className="flex items-center gap-1.5 p-2 rounded-lg hover:bg-neutral-100 transition-colors" aria-label="حساب کاربری">
                  <User className="h-5 w-5 text-neutral-600" />
                  <span className="hidden lg:block text-sm font-medium text-neutral-700">حساب کاربری</span>
                  <ChevronDown className="h-4 w-4 text-neutral-400 hidden lg:block" />
                </Link>
                {activeMegaMenu === "user" && (
                  <div className="absolute left-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-neutral-200 py-2 animate-scale-in z-50">
                    <Link href="/account" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50">پروفایل من</Link>
                    <Link href="/account/orders" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50">سفارش‌ها</Link>
                    <Link href="/account/favorites" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50">علاقه‌مندی‌ها</Link>
                    <Link href="/account/addresses" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50">آدرس‌ها</Link>
                    <hr className="my-2 border-neutral-200" />
                    <button className="block w-full text-right px-4 py-2 text-sm text-error-600 hover:bg-neutral-50">خروج از حساب</button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Category Bar */}
          <nav className="hidden lg:block border-t border-neutral-200" aria-label="دسته‌بندی‌های اصلی">
            <div className="flex items-center h-12 overflow-x-auto gap-1 px-2 pb-1" role="tablist">
              <button
                role="tab"
                aria-selected={pathname === "/"}
                className={cn(
                  "px-3 py-1.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap",
                  pathname === "/"
                    ? "bg-primary-50 text-primary-600"
                    : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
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
                        ? "bg-primary-50 text-primary-600"
                        : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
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
                      className="absolute right-0 top-full mt-1 w-64 bg-white rounded-lg shadow-lg border border-neutral-200 py-2 animate-scale-in z-50"
                    >
                      {cat.children.map((child) => (
                        <Link
                          key={child}
                          href={`${cat.href}?sub=${encodeURIComponent(child)}`}
                          className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-primary-600"
                        >
                          {child}
                        </Link>
                      ))}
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
              <div className="w-8 h-8 rounded-lg bg-primary-500 flex items-center justify-center">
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
              <button type="submit" className="absolute left-0 top-0 bottom-0 w-12 bg-primary-500 text-white rounded-l-lg flex items-center justify-center">
                <Search className="h-5 w-5" />
              </button>
            </div>
          </form>

          {/* Mobile Categories */}
          <nav className="flex-1 p-4 space-y-4" aria-label="دسته‌بندی‌های موبایل">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-neutral-900">دسته‌بندی‌ها</h3>
            </div>
            <Link href="/" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary-50 text-primary-600 font-medium">
              <Home className="h-5 w-5" />
              خانه
            </Link>
            {mainCategories.map((cat) => (
              <div key={cat.name} className="space-y-1">
                <Link href={cat.href} className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-neutral-100 transition-colors font-medium text-neutral-900">
                  <span className="text-xl">{cat.icon}</span>
                  <span className="flex-1">{cat.name}</span>
                  <ChevronDown className="h-5 w-5 text-neutral-400" />
                </Link>
              </div>
            ))}
          </nav>

          {/* Mobile Bottom Actions */}
          <div className="p-4 border-t border-neutral-200 space-y-3">
            <Link href="/account" className="btn-secondary w-full justify-center gap-2 py-3">
              <User className="h-5 w-5" />
              ورود / ثبت‌نام
            </Link>
            <Link href="/cart" className="btn-primary w-full justify-center gap-2 py-3">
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