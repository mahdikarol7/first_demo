"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  Package,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { cn } from "@/lib/utils"

const mockProducts = [
  { id: "1", name: "کفش چرم مردانه کلاسیک", sku: "SH-MC-001", price: 3200000, discount: 15, stock: 25, category: "کفش مردانه", collection: "رسمی", isActive: true, isFeatured: true, isNew: true, image: "/products/shoe-1.jpg" },
  { id: "2", name: "کیف دستی زنانه چرم طباعی", sku: "BG-WH-002", price: 4500000, discount: 0, stock: 12, category: "کیف زنانه", collection: "زنانه", isActive: true, isFeatured: true, isNew: false, image: "/products/bag-1.jpg" },
  { id: "3", name: "کفش اسپرت چرم نئوپرن", sku: "SH-SP-003", price: 2800000, discount: 20, stock: 45, category: "کفش مردانه", collection: "اسپرت", isActive: true, isFeatured: false, isNew: true, image: "/products/shoe-2.jpg" },
  { id: "4", name: "کیف کتف مردانه مسنجر", sku: "BG-MS-004", price: 3800000, discount: 10, stock: 8, category: "کیف مردانه", collection: "مردانه", isActive: true, isFeatured: false, isNew: false, image: "/products/bag-2.jpg" },
  { id: "5", name: "کفش کتانی زنانه پاشنه پایین", sku: "SH-WL-005", price: 2500000, discount: 25, stock: 30, category: "کفش زنانه", collection: "زنانه", isActive: true, isFeatured: false, isNew: true, image: "/products/shoe-3.jpg" },
  { id: "6", name: "کیف لپ‌تاپ چرم Executive", sku: "BG-LT-006", price: 5200000, discount: 0, stock: 15, category: "کیف مردانه", collection: "مردانه", isActive: true, isFeatured: true, isNew: false, image: "/products/bag-3.jpg" },
  { id: "7", name: "بوت چرم مردانه چلسی", sku: "SH-MB-007", price: 4200000, discount: 12, stock: 18, category: "کفش مردانه", collection: "رسمی", isActive: true, isFeatured: false, isNew: false, image: "/products/shoe-4.jpg" },
  { id: "8", name: "کیف کروس‌بادی زنانه مینی", sku: "BG-CB-008", price: 3100000, discount: 18, stock: 22, category: "کیف زنانه", collection: "زنانه", isActive: false, isFeatured: false, isNew: true, image: "/products/bag-4.jpg" },
]

const categories = ["کفش مردانه", "کفش زنانه", "کیف مردانه", "کیف زنانه", "اکسسوری"]
const collections = ["پاییز ۱۴۰۵", "چرم طبیعی", "اسپرت", "رسمی", "زنانه", "مردانه"]

function formatPrice(price: number): string {
  return new Intl.NumberFormat("fa-IR").format(price)
}

function StatusBadge({ status, label }: { status: boolean; label: string }) {
  return (
    <span className={cn(
      "px-2.5 py-1 rounded-full text-xs font-medium",
      status ? "bg-success/10 text-success" : "bg-leather-100 text-leather-600"
    )}>
      {label}
    </span>
  )
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState(mockProducts)
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("")
  const [collectionFilter, setCollectionFilter] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(10)
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState<any>(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null)

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.includes(searchQuery) || product.sku.includes(searchQuery)
    const matchesCategory = !categoryFilter || product.category === categoryFilter
    const matchesCollection = !collectionFilter || product.collection === collectionFilter
    const matchesStatus = !statusFilter || (statusFilter === "active" ? product.isActive : !product.isActive)
    return matchesSearch && matchesCategory && matchesCollection && matchesStatus
  })

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)

  const handleDelete = (id: string) => {
    setProducts(products.filter((p) => p.id !== id))
    setShowDeleteConfirm(null)
  }

  const handleToggleStatus = (id: string) => {
    setProducts(products.map((p) => p.id === id ? { ...p, isActive: !p.isActive } : p))
  }

  const handleToggleFeatured = (id: string) => {
    setProducts(products.map((p) => p.id === id ? { ...p, isFeatured: !p.isFeatured } : p))
  }

  const handleAddProduct = (productData: any) => {
    const newProduct = {
      ...productData,
      id: String(Date.now()),
      image: productData.image || "/products/shoe-1.jpg",
    }
    setProducts([newProduct, ...products])
    setShowAddModal(false)
  }

  const handleUpdateProduct = (productData: any) => {
    setProducts(products.map((p) => p.id === productData.id ? productData : p))
    setEditingProduct(null)
  }

  return (
    <div className="space-y-6">
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-medium text-black-900">مدیریت محصولات</h1>
          <p className="text-leather-500 text-sm mt-1">مشاهده، ویرایش و افزودن محصولات جدید</p>
        </div>
        <Button onClick={() => setShowAddModal(true)} className="gap-2">
          <Plus className="h-5 w-5" />
          افزودن محصول
        </Button>
      </div>

      {/* Filters */}
      <Card variant="luxury">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-leather-400" />
              <input
                type="text"
                placeholder="جستجو در نام یا SKU..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1) }}
                className="input-luxury pr-10"
              />
            </div>
            <select
              value={categoryFilter}
              onChange={(e) => { setCategoryFilter(e.target.value); setCurrentPage(1) }}
              className="input-luxury max-w-xs"
            >
              <option value="">همه دسته‌بندی‌ها</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <select
              value={collectionFilter}
              onChange={(e) => { setCollectionFilter(e.target.value); setCurrentPage(1) }}
              className="input-luxury max-w-xs"
            >
              <option value="">همه کالکشن‌ها</option>
              {collections.map((col) => (
                <option key={col} value={col}>{col}</option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1) }}
              className="input-luxury max-w-xs"
            >
              <option value="">همه وضعیت‌ها</option>
              <option value="active">فعال</option>
              <option value="inactive">غیرفعال</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card variant="luxury">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-leather-100 bg-cream-50">
                  <th className="px-6 py-3 text-right text-sm font-medium text-leather-500">تصویر</th>
                  <th className="px-6 py-3 text-right text-sm font-medium text-leather-500">محصول</th>
                  <th className="px-6 py-3 text-right text-sm font-medium text-leather-500">دسته‌بندی / کالکشن</th>
                  <th className="px-6 py-3 text-right text-sm font-medium text-leather-500">قیمت / تخفیف</th>
                  <th className="px-6 py-3 text-right text-sm font-medium text-leather-500">موجودی</th>
                  <th className="px-6 py-3 text-right text-sm font-medium text-leather-500">وضعیت</th>
                  <th className="px-6 py-3 text-right text-sm font-medium text-leather-500">ویژگی‌ها</th>
                  <th className="px-6 py-3 text-right text-sm font-medium text-leather-500">عملیات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-leather-100">
                {paginatedProducts.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-12 text-center text-leather-500">
                      محصولی یافت نشد
                    </td>
                  </tr>
                ) : (
                  paginatedProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-cream-50 transition-colors">
                      <td className="px-6 py-4 text-right">
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-leather-50 flex-shrink-0">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div>
                          <p className="font-medium text-black-900">{product.name}</p>
                          <p className="text-sm text-leather-500 font-mono">{product.sku}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="space-y-1">
                          <span className="px-2 py-1 text-xs bg-leather-100 text-leather-700 rounded-full">
                            {product.category}
                          </span>
                          <span className="px-2 py-1 text-xs bg-gold-muted-100 text-gold-muted-700 rounded-full">
                            {product.collection}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="space-y-1">
                          <p className="font-display font-semibold text-black-900">
                            {formatPrice(Math.round(product.price * (1 - product.discount / 100)))} تومان
                          </p>
                          {product.discount > 0 && (
                            <p className="text-sm text-leather-500 line-through">
                              {formatPrice(product.price)} تومان
                            </p>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className={cn(
                          "px-2.5 py-1 rounded-full text-sm font-medium",
                          product.stock <= 5 ? "bg-error/10 text-error" : "bg-success/10 text-success"
                        )}>
                          {product.stock} عدد
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <StatusBadge status={product.isActive} label={product.isActive ? "فعال" : "غیرفعال"} />
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center gap-1">
                          {product.isFeatured && (
                            <span className="px-2 py-1 text-xs bg-black-900 text-cream-50 rounded-full">ویژه</span>
                          )}
                          {product.isNew && (
                            <span className="px-2 py-1 text-xs bg-gold-muted-500 text-black-900 rounded-full">جدید</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setEditingProduct(product)}
                            className="p-2 rounded-xl bg-leather-100 text-leather-600 hover:bg-gold-muted-100 hover:text-gold-muted-600 transition-colors"
                            aria-label="ویرایش"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => setShowDeleteConfirm(product.id)}
                            className="p-2 rounded-xl bg-leather-100 text-leather-600 hover:bg-error/10 hover:text-error transition-colors"
                            aria-label="حذف"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="px-6 py-4 border-t border-leather-100 flex items-center justify-between">
              <p className="text-sm text-leather-500">
                نمایش {(currentPage - 1) * itemsPerPage + 1} تا {Math.min(currentPage * itemsPerPage, filteredProducts.length)} از {filteredProducts.length}
              </p>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black-900/50" onClick={() => setShowAddModal(false)}>
          <div className="bg-cream-50 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-leather-100 flex items-center justify-between sticky top-0 bg-cream-50">
              <h2 className="font-display text-xl font-medium text-black-900">افزودن محصول جدید</h2>
              <button onClick={() => setShowAddModal(false)} className="p-2 rounded-xl hover:bg-leather-100 transition-colors">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <ProductForm
              onSubmit={handleAddProduct}
              onCancel={() => setShowAddModal(false)}
              categories={categories}
              collections={collections}
            />
          </div>
        </div>
      )}

      {/* Edit Product Modal */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black-900/50" onClick={() => setEditingProduct(null)}>
          <div className="bg-cream-50 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-leather-100 flex items-center justify-between sticky top-0 bg-cream-50">
              <h2 className="font-display text-xl font-medium text-black-900">ویرایش محصول</h2>
              <button onClick={() => setEditingProduct(null)} className="p-2 rounded-xl hover:bg-leather-100 transition-colors">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <ProductForm
              initialData={editingProduct}
              onSubmit={handleUpdateProduct}
              onCancel={() => setEditingProduct(null)}
              categories={categories}
              collections={collections}
            />
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black-900/50" onClick={() => setShowDeleteConfirm(null)}>
          <div className="bg-cream-50 rounded-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-lg font-medium text-black-900 mb-2">حذف محصول</h3>
            <p className="text-leather-600 mb-6">آیا از حذف این محصول اطمینان دارید؟ این عملیات قابل بازگشت نیست.</p>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={() => setShowDeleteConfirm(null)}>انصراف</Button>
              <Button variant="primary" className="bg-error hover:bg-error/90" onClick={() => handleDelete(showDeleteConfirm)}>حذف</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ProductForm({
  initialData,
  onSubmit,
  onCancel,
  categories,
  collections,
}: {
  initialData?: any
  onSubmit: (data: any) => void
  onCancel: () => void
  categories: string[]
  collections: string[]
}) {
  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    description: "",
    price: 0,
    discount: 0,
    stock: 0,
    category: "",
    collection: "",
    colors: "",
    sizes: "",
    isActive: true,
    isFeatured: false,
    isNew: false,
    image: "",
    ...initialData,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      ...formData,
      price: Number(formData.price),
      discount: Number(formData.discount),
      stock: Number(formData.stock),
      isActive: Boolean(formData.isActive),
      isFeatured: Boolean(formData.isFeatured),
      isNew: Boolean(formData.isNew),
      colors: formData.colors.split(",").map((c: string) => c.trim()),
      sizes: formData.sizes.split(",").map((s: string) => s.trim()),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="نام محصول *"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
        <Input
          label="SKU *"
          value={formData.sku}
          onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
          required
        />
        <Input
          label="قیمت (تومان) *"
          type="number"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          required
        />
        <Input
          label="تخفیف (%)"
          type="number"
          value={formData.discount}
          onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
          min={0}
          max={100}
        />
        <Input
          label="موجودی *"
          type="number"
          value={formData.stock}
          onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
          required
        />
        <div>
          <label className="label-luxury">دسته‌بندی *</label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="input-luxury"
            required
          >
            <option value="">انتخاب دسته‌بندی</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label-luxury">کالکشن</label>
          <select
            value={formData.collection}
            onChange={(e) => setFormData({ ...formData, collection: e.target.value })}
            className="input-luxury"
          >
            <option value="">انتخاب کالکشن</option>
            {collections.map((col) => (
              <option key={col} value={col}>{col}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="label-luxury">توضیحات</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={3}
          className="input-luxury resize-y"
        />
      </div>

      <Input
        label="رنگ‌ها (با کاما جدا کنید)"
        value={formData.colors}
        onChange={(e) => setFormData({ ...formData, colors: e.target.value })}
        placeholder="مثال: قهوه‌ای تیره, قهوه‌ای روشن, سیاه"
      />

      <Input
        label="سایزها (با کاما جدا کنید)"
        value={formData.sizes}
        onChange={(e) => setFormData({ ...formData, sizes: e.target.value })}
        placeholder="مثال: 40, 41, 42, 43, 44"
      />

      <Input
        label="آدرس عکس"
        value={formData.image}
        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
        placeholder="/products/shoe-1.jpg"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-leather-100">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.isActive}
            onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
            className="w-4 h-4 rounded border-leather-300 text-gold-muted-500 focus:ring-gold-muted-500"
          />
          <span className="text-sm text-black-900">محصول فعال است</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.isFeatured}
            onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
            className="w-4 h-4 rounded border-leather-300 text-gold-muted-500 focus:ring-gold-muted-500"
          />
          <span className="text-sm text-black-900">محصول ویژه</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.isNew}
            onChange={(e) => setFormData({ ...formData, isNew: e.target.checked })}
            className="w-4 h-4 rounded border-leather-300 text-gold-muted-500 focus:ring-gold-muted-500"
          />
          <span className="text-sm text-black-900">محصول جدید</span>
        </label>
      </div>

      <div className="flex gap-3 justify-end pt-4 border-t border-leather-100">
        <Button type="button" variant="secondary" onClick={onCancel}>انصراف</Button>
        <Button type="submit" className="gap-2">
          {initialData ? "ذخیره تغییرات" : "افزودن محصول"}
        </Button>
      </div>
    </form>
  )
}