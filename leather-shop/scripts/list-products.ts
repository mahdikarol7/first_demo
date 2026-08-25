import { prisma } from "../src/lib/prisma"

async function main() {
  const products = await prisma.product.findMany({
    take: 30,
    orderBy: { createdAt: "desc" },
    include: { category: true, collection: true },
  })
  console.log("TOTAL:", products.length)
  for (const p of products) {
    console.log(
      `id=${p.id} | slug=${p.slug} | ${p.name} | cat=${p.category?.slug} | price=${p.price} | d=${p.discount} | featured=${p.isFeatured} | new=${p.isNew}`
    )
  }
}

main()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })