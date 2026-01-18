import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    const email = 'admin@samarth.com';
    const password = 'admin'; // Change this in production
    const passwordHash = await bcrypt.hash(password, 10);

    const existingAdmin = await prisma.adminUser.findUnique({
        where: { email },
    });

    if (!existingAdmin) {
        await prisma.adminUser.create({
            data: {
                email,
                passwordHash,
                role: 'ADMIN',
            },
        });
        console.log(`Created admin user: ${email}`);
    } else {
        console.log('Admin user already exists');
    }
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
