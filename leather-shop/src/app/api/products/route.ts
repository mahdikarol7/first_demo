import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")
    const collection = searchParams.get("collection")
    const sortBy = searchParams.get("sortBy") || "newest"
    const priceMin = searchParams.get("priceMin")
    const priceMax = searchParams.get("priceMax")
    const size = searchParams.get("size")
    const color = searchParams.get("color")
    const featured = searchParams.get("featured")
    const isNew = searchParams.get("isNew")
    const limit = parseInt(searchParams.get("limit") || "20")
    const page = parseInt(searchParams.get("page") || "1")
    const skip = (page - 1) * limit

    const where: any = {
      isActive: true,
    }

    if (category) {
      where.category = { slug: category }
    }

    if (collection) {
      where.collection = { slug: collection }
    }

    if (featured === "true") {
      where.isFeatured = true
    }

    if (isNew === "true") {
      where.isNew = true
    }

    if (priceMin || priceMax) {
      where.price = {}
      if (priceMin) where.price.gte = parseFloat(priceMin)
      if (priceMax) where.price.lte = parseFloat(priceMax)
    }

    if (size) {
      where.sizes = { contains: size }
    }

    if (color) {
      where.colors = { contains: color }
    }

    const orderBy: any = {}
    switch (sortBy) {
      case "price_asc":
        orderBy.price = "asc"
        break
      case "price_desc":
        orderBy.price = "desc"
        break
      case "popular":
        orderBy.createdAt = "desc"
        break
      case "newest":
      default:
        orderBy.createdAt = "desc"
        break
    }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        take: limit,
        skip,
        include: {
          category: true,
          collection: true,
        },
      }),
      prisma.product.count({ where }),
    ])

    const formattedProducts = products.map((product) => ({
      ...product,
      price: Number(product.price),
      finalPrice: Number(product.price) * (1 - product.discount / 100),
      images: product.images ? product.images.split(",") : [],
      colors: product.colors ? product.colors.split(",") : [],
      sizes: product.sizes ? product.sizes.split(",") : [],
    }))

    return NextResponse.json({
      products: formattedProducts,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    })
  } catch (error) {
    console.error("Error fetching products:", error)
    return NextResponse.json(
      { error: "محصولات یافت نشدند" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      name,
      slug,
      description,
      price,
      discount,
      images,
      categoryId,
      collectionId,
      colors,
      sizes,
      isFeatured,
      isNew,
      isActive,
      stock,
      sku,
    } = body

    const product = await prisma.product.create({
      data: {
        name,
        slug,
        description,
        price,
        discount: discount || 0,
        images: Array.isArray(images) ? images.join(",") : images,
        categoryId,
        collectionId,
        colors: Array.isArray(colors) ? colors.join(",") : colors,
        sizes: Array.isArray(sizes) ? sizes.join(",") : sizes,
        isFeatured: isFeatured || false,
        isNew: isNew || false,
        isActive: isActive !== false,
        stock: stock || 0,
        sku,
      },
    })

    return NextResponse.json(product, { status: 201 })
  } catch (error) {
    console.error("Error creating product:", error)
    return NextResponse.json(
      { error: "خطا در ایجاد محصول" },
      { status: 500 }
    )
  }
}