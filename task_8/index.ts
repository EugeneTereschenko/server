import 'dotenv/config';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🚀 Starting CRUD operations...');

  // 1. CREATE
  const newUser = await prisma.user.create({
    data: {
      email: `test_${Date.now()}@example.com`,
      name: 'Node Learner',
    },
  });
  console.log('✅ Created:', newUser);

  // 2. READ
  const allUsers = await prisma.user.findMany();
  console.log('📖 Total Users:', allUsers.length);

  // 3. UPDATE
  const updatedUser = await prisma.user.update({
    where: { id: newUser.id },
    data: { name: 'Prisma Master' },
  });
  console.log('📝 Updated:', updatedUser.name);

  // 4. DELETE
  const deletedUser = await prisma.user.delete({
    where: { id: newUser.id },
  });
  console.log('🗑️ Deleted user with ID:', deletedUser.id);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });