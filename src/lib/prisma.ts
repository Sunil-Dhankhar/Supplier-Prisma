// src/lib/prisma.ts
// src/lib/prisma.ts
import { PrismaClient } from '../generated/prisma';  // yeh sahi relative path hoga

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}




