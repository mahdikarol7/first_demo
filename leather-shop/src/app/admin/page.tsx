"use client"

import Link from "next/link"
import { Package, ShoppingBag, Users, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"

const stats = [
  { label: "کل محصولات", value: "۱۴۲", change: "+۱۲", changeType: "up", icon: Package },
  { label: "سفارش‌های امروز", value: "۲۳", change: "+۵", changeType: "up", icon: ShoppingBag },
  { label: "کاربران فعال", value: "۱،۲۳۴", change: "+۳%", changeType: "up", icon: Users },
  { label: "فروش ماهانه", value: "۴۸۵ م", change: "+۱۸%", changeType: "up", icon: TrendingUp },
]

const recentOrders = [
  { id: "ORD-001", customer: "احمد محمدی", date: "۱۴۰۳/۰۸/۱۹", status: "DELIVERED", total: 7500000 },
  { id: "ORD-002", customer: "فاطمه رضایی", date: "۱۴۰۳/۰۸/۱۹", status: "SHIPPED", total: 3200000 },
  { id: "ORD-003", customer: "رضا کریمی", date: "۱۴۰۳/۰۸/۱۸", status: "PROCESSING", total: 4500000 },
  { id: "ORD-004", customer: "مریم احمدی", date: "۱۴۰۳/۰۸/۱۸", status: "PENDING", total: 2800000 },
  { id: "ORD-005", customer: "علی حسینی", date: "۱۴۰۳/۰۸/۱۷", status: "CANCELLED", total: 5200000 },
]

const lowStockProducts = [
  { name: "کفش چرم مردانه کلاسیک", sku: "SH-MC-001", stock: 3, category: "کفش" },
  { name: "کیف دستی زنانه چرم", sku: "BG-WH-002", stock: 1, category: "کیف" },
  { name: "بوت چرم مردانه چلسی", sku: "SH-MB-003", stock: 5, category: "کفش" },
  { name: "کیف لپ‌تاپ چرم", sku: "BG-LT-004", stock: 2, category: "کیف" },
]

function formatPrice(price: number): string {
  return new Intl.NumberFormat("fa-IR").format(price)
}

function formatStatus(status: string) {
  const statuses: Record<string, { label: string; color: string }> = {
    PENDING: { label: "در انتظار", color: "bg-warning/10 text-warning" },
    CONFIRMED: { label: "تایید شده", color: "bg-info/10 text-info" },
    PROCESSING: { label: "پردازش", color: "bg-gold-muted-500/10 text-gold-muted-700" },
    SHIPPED: { label: "ارسال شده", color: "bg-gold-muted-500/10 text-gold-muted-700" },
    DELIVERED: { label: "تحویل داده", color: "bg-success/10 text-success" },
    CANCELLED: { label: "لغو شده", color: "bg-error/10 text-error" },
    RETURNED: { label: "مرجوع", color: "bg-leather-500/10 text-leather-700" },
  }
  return statuses[status] || { label: status, color: "bg-leather-100 text-leather-700" }
}

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.label} variant="luxury">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-leather-500 mb-1">{stat.label}</p>
                  <p className="font-display text-3xl font-semibold text-black-900">{stat.value}</p>
                  <div className="flex items-center gap-1 mt-2">
                    {stat.changeType === "up" ? (
                      <ArrowUpRight className="h-4 w-4 text-success" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-error" />
                    )}
                    <span className={cn("text-sm font-medium", stat.changeType === "up" ? "text-success" : "text-error")}>
                      {stat.change} نسبت به ماه قبل
                    </span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-xl bg-gold-muted-100 flex items-center justify-center">
                  <stat.icon className="h-6 w-6 text-gold-muted-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Orders & Low Stock */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <Card variant="luxury">
          <CardHeader className="flex flex-row items-center justify-between border-b border-leather-100">
            <CardTitle>آخرین سفارش‌ها</CardTitle>
            <Link href="/admin/orders" className="text-sm text-gold-muted-600 hover:text-gold-muted-700 font-medium">
              مشاهده همه
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-leather-100 bg-cream-50">
                    <th className="px-6 py-3 text-right text-sm font-medium text-leather-500">شناسه</th>
                    <th className="px-6 py-3 text-right text-sm font-medium text-leather-500">مشتری</th>
                    <th className="px-6 py-3 text-right text-sm font-medium text-leather-500">تاریخ</th>
                    <th className="px-6 py-3 text-right text-sm font-medium text-leather-500">وضعیت</th>
                    <th className="px-6 py-3 text-right text-sm font-medium text-leather-500">مبلغ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-leather-100">
                  {recentOrders.map((order) => {
                    const statusInfo = formatStatus(order.status)
                    return (
                      <tr key={order.id} className="hover:bg-cream-50 transition-colors">
                        <td className="px-6 py-4 text-right text-sm font-mono text-black-900">{order.id}</td>
                        <td className="px-6 py-4 text-right text-sm text-black-900">{order.customer}</td>
                        <td className="px-6 py-4 text-right text-sm text-leather-500">{order.date}</td>
                        <td className="px-6 py-4 text-right">
                          <span className={cn("px-2.5 py-1 rounded-full text-xs font-medium", statusInfo.color)}>
                            {statusInfo.label}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right text-sm font-medium text-black-900">
                          {formatPrice(order.total)} تومان
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Low Stock Alert */}
        <Card variant="luxury">
          <CardHeader className="flex flex-row items-center justify-between border-b border-leather-100">
            <CardTitle className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-error" />
              محصولات کم‌موجود
            </CardTitle>
            <Link href="/admin/products?stock=low" className="text-sm text-gold-muted-600 hover:text-gold-muted-700 font-medium">
              مشاهده همه
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-leather-100">
              {lowStockProducts.map((product) => (
                <div key={product.sku} className="p-4 flex items-center justify-between hover:bg-cream-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-leather-100 flex items-center justify-center">
                      <Package className="h-5 w-5 text-leather-700" />
                    </div>
                    <div>
                      <p className="font-medium text-black-900">{product.name}</p>
                      <p className="text-sm text-leather-500">{product.sku} • {product.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-sm font-medium",
                      product.stock <= 2 ? "bg-error/10 text-error" : "bg-warning/10 text-warning"
                    )}>
                      {product.stock} عدد
                    </span>
                    <Button variant="ghost" size="sm">ویرایش</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card variant="luxury">
        <CardHeader className="border-b border-leather-100">
          <CardTitle>عملیات سریع</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link href="/admin/products/new">
              <Button variant="secondary" className="w-full justify-start gap-3 h-20">
                <Package className="h-6 w-6" />
                <div className="text-right">
                  <p className="font-medium text-black-900">افزودن محصول</p>
                  <p className="text-sm text-leather-500">محصول جدید بسازید</p>
                </div>
              </Button>
            </Link>
            <Link href="/admin/categories/new">
              <Button variant="secondary" className="w-full justify-start gap-3 h-20">
                <Package className="h-6 w-6" />
                <div className="text-right">
                  <p className="font-medium text-black-900">دسته‌بندی جدید</p>
                  <p className="text-sm text-leather-500">سازماندهی بهتر</p>
                </div>
              </Button>
            </Link>
            <Link href="/admin/collections/new">
              <Button variant="secondary" className="w-full justify-start gap-3 h-20">
                <Package className="h-6 w-6" />
                <div className="text-right">
                  <p className="font-medium text-black-900">کالکشن جدید</p>
                  <p className="text-sm text-leather-500">مجموعه بسازید</p>
                </div>
              </Button>
            </Link>
            <Link href="/admin/banners/new">
              <Button variant="secondary" className="w-full justify-start gap-3 h-20">
                <Package className="h-6 w-6" />
                <div className="text-right">
                  <p className="font-medium text-black-900">بنر جدید</p>
                  <p className="text-sm text-leather-500">تبلیغات صفحه اصلی</p>
                </div>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}