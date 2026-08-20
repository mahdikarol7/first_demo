import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const active = searchParams.get("active") !== "false"
    const type = searchParams.get("type")

    const where: any = {}
    if (active) where.isActive = true
    if (type) where.type = type

    const collections = await prisma.collection.findMany({
      where,
      orderBy: { sortOrder: "asc" },
      include: {
        _count: {
          select: { products: true },
        },
      },
    })

    return NextResponse.json(collections)
  } catch (error) {
    console.error("Error fetching collections:", error)
    return NextResponse.json(
      { error: "کالکشن‌ها یافت نشدند" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, slug, description, image, type, isActive, sortOrder } = body

    const collection = await prisma.collection.create({
      data: {
        name,
        slug,
        description,
        image,
        type,
        isActive: isActive !== false,
        sortOrder: sortOrder || 0,
      },
    })

    return NextResponse.json(collection, { status: 201 })
  } catch (error) {
    console.error("Error creating collection:", error)
    return NextResponse.json(
      { error: "خطا در ایجاد کالکشن" },
      { status: 500 }
    )
  }
}