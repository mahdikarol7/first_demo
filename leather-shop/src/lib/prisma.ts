import { PrismaClient } from "../generated/prisma/client"
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3"
import path from "path"
import fs from "fs"
import Database from "better-sqlite3"

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

function getDbPath() {
  const candidates = [
    path.join(process.cwd(), "dev.db"),
    path.join(process.cwd(), "prisma", "dev.db"),
  ]
  for (const p of candidates) {
    if (fs.existsSync(/*turbopackIgnore: true*/ p) && fs.statSync(/*turbopackIgnore: true*/ p).size > 0) return p
  }
  return candidates[0]
}

function createPrisma() {
  const dbPath = getDbPath()
  const adapter = new PrismaBetterSqlite3({ url: `file:${dbPath}` })
  return new PrismaClient({ adapter })
}

export const prisma = globalForPrisma.prisma ?? createPrisma()

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma

export default prisma
