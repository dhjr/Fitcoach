import { PrismaClient } from '@prisma/client'
import { createClient } from '@libsql/client'
import { PrismaLibSQL } from '@prisma/adapter-libsql'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

const isTurso = process.env.TURSO_DATABASE_URL && process.env.TURSO_AUTH_TOKEN

let prismaInstance: PrismaClient

if (isTurso) {
  const libSQLClient = createClient({
    url: process.env.TURSO_DATABASE_URL!,
    authToken: process.env.TURSO_AUTH_TOKEN!,
  })
  const adapter = new PrismaLibSQL(libSQLClient)
  prismaInstance = new PrismaClient({ adapter })
} else {
  prismaInstance = 
    globalForPrisma.prisma ??
    new PrismaClient({
      log: ['query'],
    })
}

export const prisma = prismaInstance

if (process.env.NODE_ENV !== 'production' && !isTurso) globalForPrisma.prisma = prisma
