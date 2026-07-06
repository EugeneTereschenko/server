// prisma/seed.js – run with: npm run db:seed
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Clear existing rows so re-running the seed is idempotent
  await prisma.task.deleteMany();

  await prisma.task.createMany({
    data: [
      { title: 'Master React Context', completed: true },
      { title: 'Connect Full Stack App', completed: false },
    ],
  });

  console.log('Database seeded successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
