import { PrismaClient, Role, RoomStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@coworking.local';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin12345';
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      passwordHash,
      role: Role.ADMIN,
      name: 'Administrador'
    },
    create: {
      email: adminEmail,
      name: 'Administrador',
      passwordHash,
      role: Role.ADMIN
    }
  });

  const roomCount = await prisma.room.count();

  if (roomCount === 0) {
    await prisma.room.createMany({
      data: [
        {
          name: 'Sala Andrómeda',
          location: 'Piso 1',
          description: 'Sala mediana ideal para reuniones de equipo.',
          capacity: 6,
          hourlyRate: 18000,
          amenities: ['TV', 'WiFi', 'Pizarra'],
          status: RoomStatus.AVAILABLE,
          isActive: true
        },
        {
          name: 'Sala Boreal',
          location: 'Piso 2',
          description: 'Sala para presentaciones y clientes.',
          capacity: 10,
          hourlyRate: 25000,
          amenities: ['TV', 'WiFi', 'Aire acondicionado'],
          status: RoomStatus.AVAILABLE,
          isActive: true
        }
      ]
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
