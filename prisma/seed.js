const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function main() {
  const existing = await prisma.user.findFirst();
  if (!existing) {
    await prisma.user.create({ data: { email: 'admin@example.com', name: 'Admin', role: 'ADMIN' } });
  }
}
main().finally(async () => { await prisma.$disconnect(); });