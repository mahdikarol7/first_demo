import { PrismaClient } from "../src/generated/prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import bcrypt from "bcryptjs"

const connectionString = process.env.DATABASE_URL
if (!connectionString) throw new Error("DATABASE_URL is not set")

const adapter = new PrismaPg({ connectionString })
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log("🌱 Starting database seed...")

  // Create admin user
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

  // Create demo customer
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

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "shoe" },
      update: {},
      create: { name: "کفش", slug: "shoe", description: "انواع کفش مردانه، زنانه و بچه‌گانه" },
    }),
    prisma.category.upsert({
      where: { slug: "bag" },
      update: {},
      create: { name: "کیف", slug: "bag", description: "کیف دستی، کتف، باک‌پک و..." },
    }),
    prisma.category.upsert({
      where: { slug: "accessory" },
      update: {},
      create: { name: "اکسسوری", slug: "accessory", description: "کمربند، ساعت، عینک، کلاه و..." },
    }),
  ])
  console.log("✅ Categories created:", categories.length)

  const shoeCategory = categories.find(c => c.slug === "shoe")!
  const bagCategory = categories.find(c => c.slug === "bag")!
  const accessoryCategory = categories.find(c => c.slug === "accessory")!

  // Create subcategories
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

  // Create collections
  const collections = await Promise.all([
    prisma.collection.upsert({
      where: { slug: "fall-1405" },
      update: {},
      create: {
        name: "پاییز ۱۴۰۵",
        slug: "fall-1405",
        description: "کالکشن پاییز ۱۴۰۵ با الهام از رنگ‌های طبیعت",
        type: "NEW_ARRIVAL",
        isActive: true,
        sortOrder: 1,
      },
    }),
    prisma.collection.upsert({
      where: { slug: "natural-leather" },
      update: {},
      create: {
        name: "چرم طبیعی",
        slug: "natural-leather",
        description: "مجموعه چرم طبیعی با بهترین کیفیت",
        type: "LEATHER",
        isActive: true,
        sortOrder: 2,
      },
    }),
    prisma.collection.upsert({
      where: { slug: "sport" },
      update: {},
      create: {
        name: "اسپرت",
        slug: "sport",
        description: "کفش و کیف‌های ورزشی و اسپرت",
        type: "CASUAL",
        isActive: true,
        sortOrder: 3,
      },
    }),
    prisma.collection.upsert({
      where: { slug: "formal" },
      update: {},
      create: {
        name: "رسمی",
        slug: "formal",
        description: "کفش و کیف‌های رسمی و کلاسیک",
        type: "LUXURY",
        isActive: true,
        sortOrder: 4,
      },
    }),
    prisma.collection.upsert({
      where: { slug: "women" },
      update: {},
      create: {
        name: "زنانه",
        slug: "women",
        description: "مجموعه کامل زنانه",
        type: "WOMEN",
        isActive: true,
        sortOrder: 5,
      },
    }),
    prisma.collection.upsert({
      where: { slug: "men" },
      update: {},
      create: {
        name: "مردانه",
        slug: "men",
        description: "مجموعه کامل مردانه",
        type: "MEN",
        isActive: true,
        sortOrder: 6,
      },
    }),
  ])
  console.log("✅ Collections created:", collections.length)

  const fallCollection = collections.find(c => c.slug === "fall-1405")!
  const leatherCollection = collections.find(c => c.slug === "natural-leather")!
  const sportCollection = collections.find(c => c.slug === "sport")!
  const formalCollection = collections.find(c => c.slug === "formal")!
  const womenCollection = collections.find(c => c.slug === "women")!
  const menCollection = collections.find(c => c.slug === "men")!

  // Create products
  const products = [
    // Shoes - Men
    { name: "کفش چرم مردانه کلاسیک نوا", slug: "mens-classic-leather-shoe-nova", description: "کفش کلاسیک مردانه از چرم گوسفند طبیعی، پاشنه چوبی و کف راحت. مناسب محیط کار و مناسبت‌های رسمی.", price: 3200000, discount: 15, images: "/products/shoe-1.jpg", categoryId: shoeCategory.id, collectionId: formalCollection.id, colors: "قهوه‌ای تیره,قهوه‌ای روشن,سیاه", sizes: "40,41,42,43,44", isFeatured: true, isNew: true, stock: 25, sku: "SH-MC-001" },
    { name: "کفش اسپرت چرم نئوپرن", slug: "sport-leather-neoprene", description: "کفش اسپرت سبک با تکنولوژی نئوپرن، تنفس‌پذیر و ضد ضربه. مناسب پیاده‌روی و استفاده روزانه.", price: 2800000, discount: 20, images: "/products/shoe-2.jpg", categoryId: shoeCategory.id, collectionId: sportCollection.id, colors: "سیاه,سفید,آبی نیلی", sizes: "40,41,42,43,44,45", isFeatured: false, isNew: true, stock: 45, sku: "SH-SP-002" },
    { name: "بوت چرم مردانه چلسی", slug: "mens-chelsea-boots", description: "بوت چلسی کلاسیک از چرم گاوی با لاستیک جانبی. دوام بالا و استایل بی‌نهایت.", price: 4200000, discount: 12, images: "/products/shoe-4.jpg", categoryId: shoeCategory.id, collectionId: fallCollection.id, colors: "قهوه‌ای,سیاه", sizes: "40,41,42,43,44", isFeatured: true, isNew: false, stock: 18, sku: "SH-MB-003" },
    { name: "کفش رسمی مردانه پرینس", slug: "mens-prince-formal", description: "کفش پرینس مردانه با طراحی مینیمال، چرم لیموزین و کف پتو. شیک‌ترین گزینه برای محیط رسمی.", price: 3650000, discount: 8, images: "/products/shoe-1.jpg", categoryId: shoeCategory.id, collectionId: formalCollection.id, colors: "سیاه,قهوه‌ای تیره", sizes: "40,41,42,43", isFeatured: false, isNew: true, stock: 22, sku: "SH-MP-004" },

    // Shoes - Women
    { name: "کفش کتانی زنانه پاشنه پایین", slug: "womens-low-heel-linen", description: "کفش راحت زنانه با پاشنه ۳ سانتی، مناسب استفاده طولانی‌مدت. طراحی مدرن و رنگ‌های متنوع.", price: 2500000, discount: 10, images: "/products/shoe-3.jpg", categoryId: shoeCategory.id, collectionId: womenCollection.id, colors: "بژ,کرم,سفید,قهوه‌ای", sizes: "36,37,38,39,40", isFeatured: false, isNew: true, stock: 30, sku: "SH-WL-005" },
    { name: "بوت زنانه چرم پاشنه بلوک", slug: "womens-block-heel-boots", description: "بوت پاشنه بلوک ۵ سانتی، راحت و شیک. چرم نرم طبیعی با بطانہ پشم.", price: 3800000, discount: 15, images: "/products/shoe-4.jpg", categoryId: shoeCategory.id, collectionId: fallCollection.id, colors: "سیاه,قهوه‌ای,کرم", sizes: "36,37,38,39,40", isFeatured: true, isNew: false, stock: 15, sku: "SH-WB-006" },

    // Bags
    { name: "کیف دستی زنانه چرم طباعی", slug: "womens-handbag-patterned", description: "کیف دستی زنانه با طراحی طباعی منحصر به فرد، چرم گوسفند با کیفیت بالا، جیب‌های متعدد.", price: 4500000, discount: 0, images: "/products/bag-1.jpg", categoryId: bagCategory.id, collectionId: womenCollection.id, colors: "قهوه‌ای,سیاه,بژ", sizes: "One Size", isFeatured: true, isNew: false, stock: 12, sku: "BG-WH-001" },
    { name: "کیف کتف مردانه مسنجر", slug: "mens-messenger-bag", description: "کیف مسنجر مردانه برای لپ‌تاپ ۱۵ اینچ، چرم طبیعی با کمر بند تنظیم‌پذیر.", price: 3800000, discount: 10, images: "/products/bag-2.jpg", categoryId: bagCategory.id, collectionId: menCollection.id, colors: "قهوه‌ای تیره,سیاه", sizes: "One Size", isFeatured: false, isNew: false, stock: 8, sku: "BG-MM-002" },
    { name: "کیف لپ‌تاپ چرم Executive", slug: "leather-laptop-bag-executive", description: "کیف لپ‌تاپ مدیریتی، فایل‌ها و لوازم تحریر. چرم گاوی نازک و دوام‌دار.", price: 5200000, discount: 5, images: "/products/bag-3.jpg", categoryId: bagCategory.id, collectionId: formalCollection.id, colors: "سیاه,قهوه‌ای", sizes: "One Size", isFeatured: true, isNew: false, stock: 15, sku: "BG-LT-003" },
    { name: "کیف کروس‌بادی زنانه مینی", slug: "womens-mini-crossbody", description: "کیف مینی کروس‌بادی، سبک و شیک. مناسب مهمانی و استفاده روزانه.", price: 3100000, discount: 18, images: "/products/bag-4.jpg", categoryId: bagCategory.id, collectionId: womenCollection.id, colors: "قرمز,سیاه,بژ,کرم", sizes: "One Size", isFeatured: false, isNew: true, stock: 22, sku: "BG-WC-004" },
    { name: "بک‌پک چرم ضد آب", slug: "leather-waterproof-backpack", description: "بک‌پک چرم ضد آب برای لپ‌تاپ ۱۵.۶ اینچ، طراحی ارگونومیک و جیب‌های هوشمند.", price: 4200000, discount: 28, images: "/products/bag-2.jpg", categoryId: bagCategory.id, collectionId: sportCollection.id, colors: "سیاه,قهوه‌ای,سبز زیتونی", sizes: "One Size", isFeatured: false, isNew: true, stock: 10, sku: "BG-BP-005" },

    // Accessories
    { name: "کمربند چرم طبیعی مردانه", slug: "mens-leather-belt", description: "کمربند چرم گاوی طبیعی با کفی فلزی مطلی. عرض ۳.۵ سانتی، مناسب کفش‌های رسمی.", price: 890000, discount: 22, images: "/products/accessory-1.jpg", categoryId: accessoryCategory.id, collectionId: menCollection.id, colors: "قهوه‌ای,سیاه", sizes: "90,95,100,105,110", isFeatured: false, isNew: true, stock: 40, sku: "AC-MB-001" },
    { name: "ساعت مچی چرم زنانه", slug: "womens-leather-watch", description: "ساعت مچی با کمره چرم طبیعی، ماشین‌کاری کوارتز ژاپنی، ضد آب ۳۰ متری.", price: 1850000, discount: 12, images: "/products/accessory-2.jpg", categoryId: accessoryCategory.id, collectionId: womenCollection.id, colors: "طلایی/سفید,نقره‌ای/سیاه,رز/بژ", sizes: "One Size", isFeatured: true, isNew: false, stock: 18, sku: "AC-WW-002" },
    { name: "کیف پول مردانه چرم", slug: "mens-leather-wallet", description: "کیف پول چرم با جیب سکه، ۸ کارت‌خوان و دو جیب نقد. طراحی باریک وractical.", price: 650000, discount: 15, images: "/products/accessory-1.jpg", categoryId: accessoryCategory.id, collectionId: menCollection.id, colors: "قهوه‌ای,سیاه", sizes: "One Size", isFeatured: false, isNew: false, stock: 35, sku: "AC-MW-003" },
    { name: "عینک آفتابی پولارایز", slug: "polarized-sunglasses", description: "عینک آفتابی با لنز پولارایز UV400، فریم چرمی/معدنی، قاب پرتابل.", price: 1200000, discount: 25, images: "/products/accessory-2.jpg", categoryId: accessoryCategory.id, collectionId: menCollection.id, colors: "سیاه,قهوه‌ای,طلایی", sizes: "One Size", isFeatured: false, isNew: true, stock: 25, sku: "AC-PS-004" },
  ]

  for (const product of products) {
    await prisma.product.upsert({
      where: { sku: product.sku },
      update: {},
      create: product,
    })
  }
  console.log("✅ Products created:", products.length)

  // Create stock items for products with sizes
  const stockItems = [
    // Mens Classic Leather Shoe
    { productId: (await prisma.product.findUnique({ where: { sku: "SH-MC-001" } }))!.id, size: "40", color: "قهوه‌ای تیره", quantity: 5 },
    { productId: (await prisma.product.findUnique({ where: { sku: "SH-MC-001" } }))!.id, size: "41", color: "قهوه‌ای تیره", quantity: 8 },
    { productId: (await prisma.product.findUnique({ where: { sku: "SH-MC-001" } }))!.id, size: "42", color: "قهوه‌ای تیره", quantity: 6 },
    { productId: (await prisma.product.findUnique({ where: { sku: "SH-MC-001" } }))!.id, size: "43", color: "قهوه‌ای تیره", quantity: 4 },
    { productId: (await prisma.product.findUnique({ where: { sku: "SH-MC-001" } }))!.id, size: "44", color: "قهوه‌ای تیره", quantity: 2 },

    // Sport Leather Neoprene
    { productId: (await prisma.product.findUnique({ where: { sku: "SH-SP-002" } }))!.id, size: "40", color: "سیاه", quantity: 10 },
    { productId: (await prisma.product.findUnique({ where: { sku: "SH-SP-002" } }))!.id, size: "41", color: "سیاه", quantity: 12 },
    { productId: (await prisma.product.findUnique({ where: { sku: "SH-SP-002" } }))!.id, size: "42", color: "سیاه", quantity: 8 },
    { productId: (await prisma.product.findUnique({ where: { sku: "SH-SP-002" } }))!.id, size: "43", color: "سیاه", quantity: 6 },
    { productId: (await prisma.product.findUnique({ where: { sku: "SH-SP-002" } }))!.id, size: "44", color: "سیاه", quantity: 5 },
    { productId: (await prisma.product.findUnique({ where: { sku: "SH-SP-002" } }))!.id, size: "45", color: "سیاه", quantity: 4 },

    // Mens Belt
    { productId: (await prisma.product.findUnique({ where: { sku: "AC-MB-001" } }))!.id, size: "90", color: "قهوه‌ای", quantity: 8 },
    { productId: (await prisma.product.findUnique({ where: { sku: "AC-MB-001" } }))!.id, size: "95", color: "قهوه‌ای", quantity: 12 },
    { productId: (await prisma.product.findUnique({ where: { sku: "AC-MB-001" } }))!.id, size: "100", color: "قهوه‌ای", quantity: 10 },
    { productId: (await prisma.product.findUnique({ where: { sku: "AC-MB-001" } }))!.id, size: "105", color: "قهوه‌ای", quantity: 6 },
    { productId: (await prisma.product.findUnique({ where: { sku: "AC-MB-001" } }))!.id, size: "110", color: "قهوه‌ای", quantity: 4 },
  ]

  for (const item of stockItems) {
    await prisma.stockItem.upsert({
      where: { productId_size_color: { productId: item.productId, size: item.size, color: item.color } },
      update: { quantity: item.quantity },
      create: item,
    })
  }
  console.log("✅ Stock items created:", stockItems.length)

  // Create banners
  const banners = [
    { title: "کالکشن پاییز ۱۴۰۵", subtitle: "تا ۵۰٪ تخفیف روی کفش و کیف", image: "/hero/banner1.jpg", link: "/collections/fall-1405", position: 1, isActive: true },
    { title: "کیف‌های چرم طبیعی", subtitle: "ضمانت اصالت و کیفیت", image: "/hero/banner2.jpg", link: "/category/bag", position: 2, isActive: true },
    { title: "کفش‌های رسمی مردانه", subtitle: "شیک، راحت و دوام‌دار", image: "/hero/banner3.jpg", link: "/category/shoe?gender=men", position: 3, isActive: true },
  ]

  for (const banner of banners) {
    await prisma.banner.upsert({
      where: { id: `banner-${banner.position}` },
      update: {},
      create: { id: `banner-${banner.position}`, ...banner },
    })
  }
  console.log("✅ Banners created:", banners.length)

  // Create site settings
  const settings = [
    { key: "site_name", value: "NOVA Leather" },
    { key: "site_description", value: "فروشگاه آنلاین کیف و کفش چرم طبیعی" },
    { key: "free_shipping_threshold", value: "2000000" },
    { key: "support_phone", value: "۰۲۱-۱۲۳۴۵۶۷۸" },
    { key: "support_email", value: "support@nova.ir" },
    { key: "address", value: "تهران، خیابان ولیعصر، پلاک ۱۲۳" },
  ]

  for (const setting of settings) {
    await prisma.siteSetting.upsert({
      where: { key: setting.key },
      update: {},
      create: setting,
    })
  }
  console.log("✅ Site settings created:", settings.length)

  console.log("🎉 Database seeding completed successfully!")
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })