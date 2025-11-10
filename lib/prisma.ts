// lib/prisma.ts
import { PrismaClient } from './generated/prisma/client'

const globalForPrisma = global as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma =
  globalForPrisma.prisma ??
  (process.env.NODE_ENV === 'production'
    ? new PrismaClient()
    : new PrismaClient({ log: ['query'] }))

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}
