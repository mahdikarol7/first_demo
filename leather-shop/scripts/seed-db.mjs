import { PrismaClient } from "../src/generated/prisma/client.js"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Starting database seed...")

  const adminPassword = await bcrypt.hash("admin123", 12)
  const admin = await prisma.user.upsert({
    where: { email: "admin@nova.ir" },
    update: {},
    create: {
      email: "admin@nova.ir",
      name: "مدیر سیستم",
      password: adminPassword,
      role: "ADMIN",
      emailVerified: new Date(),
    },
  })
  console.log("✅ Admin user created:", admin.email)

  const customerPassword = await bcrypt.hash("customer123", 12)
  const customer = await prisma.user.upsert({
    where: { email: "customer@nova.ir" },
    update: {},
    create: {
      email: "customer@nova.ir",
      name: "احمد محمدی",
      password: customerPassword,
      role: "CUSTOMER",
      emailVerified: new Date(),
    },
  })
  console.log("✅ Demo customer created:", customer.email)

  const categories = await Promise.all([
    prisma.category.upsert({ where: { slug: "shoe" }, update: {}, create: { name: "کفش", slug: "shoe", description: "انواع کفش مردانه، زنانه و بچه‌گانه" } }),
    prisma.category.upsert({ where: { slug: "bag" }, update: {}, create: { name: "کیف", slug: "bag", description: "کیف دستی، کتف، باک‌پک و..." } }),
    prisma.category.upsert({ where: { slug: "accessory" }, update: {}, create: { name: "اکسسوری", slug: "accessory", description: "کمربند، ساعت، عینک، کلاه و..." } }),
  ])
  console.log("✅ Categories created:", categories.length)

  const shoeCategory = categories.find(c => c.slug === "shoe")
  const bagCategory = categories.find(c => c.slug === "bag")
  const accessoryCategory = categories.find(c => c.slug === "accessory")

  await Promise.all([
    prisma.category.upsert({ where: { slug: "mens-shoe" }, update: {}, create: { name: "کفش مردانه", slug: "mens-shoe", parentId: shoeCategory.id } }),
    prisma.category.upsert({ where: { slug: "womens-shoe" }, update: {}, create: { name: "کفش زنانه", slug: "womens-shoe", parentId: shoeCategory.id } }),
    prisma.category.upsert({ where: { slug: "kids-shoe" }, update: {}, create: { name: "کفش بچه‌گانه", slug: "kids-shoe", parentId: shoeCategory.id } }),
    prisma.category.upsert({ where: { slug: "handbag" }, update: {}, create: { name: "کیف دستی", slug: "handbag", parentId: bagCategory.id } }),
    prisma.category.upsert({ where: { slug: "shoulder-bag" }, update: {}, create: { name: "کیف کتف", slug: "shoulder-bag", parentId: bagCategory.id } }),
    prisma.category.upsert({ where: { slug: "backpack" }, update: {}, create: { name: "بک‌پک", slug: "backpack", parentId: bagCategory.id } }),
    prisma.category.upsert({ where: { slug: "belt" }, update: {}, create: { name: "کمربند", slug: "belt", parentId: accessoryCategory.id } }),
    prisma.category.upsert({ where: { slug: "watch" }, update: {}, create: { name: "ساعت", slug: "watch", parentId: accessoryCategory.id } }),
  ])
  console.log("✅ Subcategories created")

  const collections = await Promise.all([
    prisma.collection.upsert({ where: { slug: "fall-1405" }, update: {}, create: { name: "پاییز ۱۴۰۵", slug: "fall-1405", description: "کالکشن پاییز ۱۴۰۵", type: "NEW_ARRIVAL", isActive: true, sortOrder: 1 } }),
    prisma.collection.upsert({ where: { slug: "natural-leather" }, update: {}, create: { name: "چرم طبیعی", slug: "natural-leather", description: "مجموعه چرم طبیعی", type: "LEATHER", isActive: true, sortOrder: 2 } }),
    prisma.collection.upsert({ where: { slug: "sport" }, update: {}, create: { name: "اسپرت", slug: "sport", description: "کفش و کیف‌های ورزشی", type: "CASUAL", isActive: true, sortOrder: 3 } }),
    prisma.collection.upsert({ where: { slug: "formal" }, update: {}, create: { name: "رسمی", slug: "formal", description: "کفش و کیف‌های رسمی", type: "LUXURY", isActive: true, sortOrder: 4 } }),
    prisma.collection.upsert({ where: { slug: "women" }, update: {}, create: { name: "زنانه", slug: "women", description: "مجموعه زنانه", type: "WOMEN", isActive: true, sortOrder: 5 } }),
    prisma.collection.upsert({ where: { slug: "men" }, update: {}, create: { name: "مردانه", slug: "men", description: "مجموعه مردانه", type: "MEN", isActive: true, sortOrder: 6 } }),
  ])
  console.log("✅ Collections created:", collections.length)

  const fallCollection = collections.find(c => c.slug === "fall-1405")
  const sportCollection = collections.find(c => c.slug === "sport")
  const formalCollection = collections.find(c => c.slug === "formal")
  const womenCollection = collections.find(c => c.slug === "women")
  const menCollection = collections.find(c => c.slug === "men")

  const products = [
    { name: "کفش چرم مردانه کلاسیک نوا", slug: "mens-classic-leather-shoe-nova", description: "کفش کلاسیک مردانه از چرم گوسفند طبیعی.", price: 3200000, discount: 15, images: "/products/shoe-1.jpg", categoryId: shoeCategory.id, collectionId: formalCollection.id, colors: "قهوه‌ای تیره,قهوه‌ای روشن,سیاه", sizes: "40,41,42,43,44", isFeatured: true, isNew: true, stock: 25, sku: "SH-MC-001" },
    { name: "کفش اسپرت چرم نئوپرن", slug: "sport-leather-neoprene", description: "کفش اسپرت سبک با نئوپرن.", price: 2800000, discount: 20, images: "/products/shoe-2.jpg", categoryId: shoeCategory.id, collectionId: sportCollection.id, colors: "سیاه,سفید,آبی نیلی", sizes: "40,41,42,43,44,45", isFeatured: false, isNew: true, stock: 45, sku: "SH-SP-002" },
    { name: "بوت چرم مردانه چلسی", slug: "mens-chelsea-boots", description: "بوت چلسی کلاسیک از چرم گاوی.", price: 4200000, discount: 12, images: "/products/shoe-4.jpg", categoryId: shoeCategory.id, collectionId: fallCollection.id, colors: "قهوه‌ای,سیاه", sizes: "40,41,42,43,44", isFeatured: true, isNew: false, stock: 18, sku: "SH-MB-003" },
    { name: "کیف دستی زنانه چرم طباعی", slug: "womens-handbag-patterned", description: "کیف دستی زنانه با طراحی طباعی.", price: 4500000, discount: 0, images: "/products/bag-1.jpg", categoryId: bagCategory.id, collectionId: womenCollection.id, colors: "قهوه‌ای,سیاه,بژ", sizes: "One Size", isFeatured: true, isNew: false, stock: 12, sku: "BG-WH-001" },
    { name: "کیف کتف مردانه مسنجر", slug: "mens-messenger-bag", description: "کیف مسنجر مردانه برای لپ‌تاپ.", price: 3800000, discount: 10, images: "/products/bag-2.jpg", categoryId: bagCategory.id, collectionId: menCollection.id, colors: "قهوه‌ای تیره,سیاه", sizes: "One Size", isFeatured: false, isNew: false, stock: 8, sku: "BG-MM-002" },
    { name: "کیف لپ‌تاپ چرم Executive", slug: "leather-laptop-bag-executive", description: "کیف لپ‌تاپ مدیریتی از چرم گاوی.", price: 5200000, discount: 5, images: "/products/bag-3.jpg", categoryId: bagCategory.id, collectionId: formalCollection.id, colors: "سیاه,قهوه‌ای", sizes: "One Size", isFeatured: true, isNew: false, stock: 15, sku: "BG-LT-003" },
    { name: "کیف کروس‌بادی زنانه مینی", slug: "womens-mini-crossbody", description: "کیف مینی کروس‌بادی، سبک و شیک.", price: 3100000, discount: 18, images: "/products/bag-4.jpg", categoryId: bagCategory.id, collectionId: womenCollection.id, colors: "قرمز,سیاه,بژ,کرم", sizes: "One Size", isFeatured: false, isNew: true, stock: 22, sku: "BG-WC-004" },
    { name: "کمربند چرم طبیعی مردانه", slug: "mens-leather-belt", description: "کمربند چرم گاوی طبیعی با کفی فلزی.", price: 890000, discount: 22, images: "/products/accessory-1.jpg", categoryId: accessoryCategory.id, collectionId: menCollection.id, colors: "قهوه‌ای,سیاه", sizes: "90,95,100,105,110", isFeatured: false, isNew: true, stock: 40, sku: "AC-MB-001" },
    { name: "ساعت مچی چرم زنانه", slug: "womens-leather-watch", description: "ساعت مچی با کمره چرم طبیعی.", price: 1850000, discount: 12, images: "/products/accessory-2.jpg", categoryId: accessoryCategory.id, collectionId: womenCollection.id, colors: "طلایی/سفید,نقره‌ای/سیاه", sizes: "One Size", isFeatured: true, isNew: false, stock: 18, sku: "AC-WW-002" },
    { name: "کیف پول مردانه چرم", slug: "mens-leather-wallet", description: "کیف پول چرم با جیب سکه.", price: 650000, discount: 15, images: "/products/accessory-1.jpg", categoryId: accessoryCategory.id, collectionId: menCollection.id, colors: "قهوه‌ای,سیاه", sizes: "One Size", isFeatured: false, isNew: false, stock: 35, sku: "AC-MW-003" },
    { name: "عینک آفتابی پولارایز", slug: "polarized-sunglasses", description: "عینک آفتابی با لنز پولارایز UV400.", price: 1200000, discount: 25, images: "/products/accessory-2.jpg", categoryId: accessoryCategory.id, collectionId: accessoryCategory.id, colors: "سیاه,قهوه‌ای,طلایی", sizes: "One Size", isFeatured: false, isNew: true, stock: 25, sku: "AC-PS-004" },
  ]

  for (const product of products) {
    await prisma.product.upsert({ where: { sku: product.sku }, update: {}, create: product })
  }
  console.log("✅ Products created:", products.length)

  console.log("🎉 Database seeding completed successfully!")
}

main()
  .catch((e) => { console.error("❌ Seed error:", e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })