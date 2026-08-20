"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Package,
  Box,
  Image as ImageIcon,
  Users,
  Settings,
  ShoppingBag,
  BarChart2,
  LogOut,
  ChevronLeft,
  Menu,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/Button"

const adminNav = [
  { href: "/admin", label: "داشبورد", icon: LayoutDashboard },
  { href: "/admin/products", label: "محصولات", icon: Package },
  { href: "/admin/categories", label: "دسته‌بندی‌ها", icon: Box },
  { href: "/admin/collections", label: "کالکشن‌ها", icon: ImageIcon },
  { href: "/admin/banners", label: "بنرها", icon: ImageIcon },
  { href: "/admin/orders", label: "سفارش‌ها", icon: ShoppingBag },
  { href: "/admin/users", label: "کاربران", icon: Users },
  { href: "/admin/settings", label: "تنظیمات", icon: Settings },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-cream-100 flex">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-64 bg-cream-50 border-l border-leather-200 transform transition-transform duration-300 lg:translate-x-0",
          isSidebarOpen ? "translate-x-0" : "translate-x-full"
        )}
        aria-label="منوی مدیریت"
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-leather-200 flex items-center justify-between">
            <Link href="/admin" className="flex items-center gap-2">
              <span className="font-display text-xl font-medium text-black-900">NOVA</span>
              <span className="w-px h-6 bg-gold-muted-400" />
              <span className="text-xs font-medium text-leather-600 tracking-wider uppercase">Admin</span>
            </Link>
            <button
              className="lg:hidden p-2"
              onClick={() => setIsSidebarOpen(false)}
              aria-label="بستن منو"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto" aria-label="منوی اصلی ادمین">
            {adminNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                  pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href))
                    ? "bg-gold-muted-50 text-gold-muted-700 border border-gold-muted-200"
                    : "text-leather-600 hover:bg-cream-100 hover:text-black-900"
                )}
                aria-current={pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href)) ? "page" : undefined}
              >
                <item.icon className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-leather-200">
            <div className="flex items-center gap-3 px-3 py-2">
              <div className="w-8 h-8 rounded-full bg-gold-muted-100 flex items-center justify-center">
                <span className="text-xs font-medium text-gold-muted-700">A</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-black-900 truncate">مدیر سیستم</p>
                <p className="text-xs text-leather-500">ادمین</p>
              </div>
            </div>
            <Button variant="ghost" className="w-full justify-start gap-2 text-error hover:bg-error/10 mt-2" onClick={() => router.push("/")}>
              <LogOut className="h-5 w-5" />
              خروج به سایت
            </Button>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black-900/50 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Main Content */}
      <main className="flex-1 lg:ml-0 min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-cream-50/95 backdrop-blur-md border-b border-leather-100">
          <div className="flex items-center justify-between h-16 px-4 lg:px-8">
            <button
              className="lg:hidden p-2"
              onClick={() => setIsSidebarOpen(true)}
              aria-label="باز کردن منو"
            >
              <Menu className="h-6 w-6" />
            </button>

            <div className="flex-1 lg:flex-none">
              <h1 className="font-display text-xl font-medium text-black-900">
                {adminNav.find((item) => pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href)))?.label || "داشبورد"}
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <Link href="/" className="text-sm text-leather-500 hover:text-gold-muted-600 transition-colors">
                مشاهده سایت
              </Link>
              <div className="w-px h-6 bg-leather-200 hidden sm:block" />
              <Button variant="ghost" size="sm" onClick={() => router.push("/")}>
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}