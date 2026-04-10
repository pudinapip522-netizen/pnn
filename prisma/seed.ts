import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

process.env.DATABASE_URL = 'file:./dev.db';
const prisma = new PrismaClient();

async function main() {
  const adminEmail = 'admin@pnn.com';
  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  const hashedPassword = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      password: hashedPassword,
      role: 'admin',
      name: 'Administrator',
    },
    create: {
      name: 'Administrator',
      email: adminEmail,
      password: hashedPassword,
      role: 'admin',
    },
  });
  console.log('Admin user ensured: admin@pnn.com / admin123');

  // Create some initial categories
  const categories = ['Nasional', 'Internasional', 'Ekonomi', 'Olahraga', 'Hiburan', 'Teknologi', 'Gaya Hidup'];
  for (const cat of categories) {
    await prisma.category.upsert({
      where: { name: cat },
      update: {},
      create: { 
        name: cat,
        slug: cat.toLowerCase().replace(/ /g, '-')
      },
    });
  }
  console.log('Initial categories created');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
