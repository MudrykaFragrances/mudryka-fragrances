import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    try {
        console.log('Attempting to connect to database...');
        const orders = await prisma.order.findMany();
        console.log('Connection successful!');
        console.log('Orders found:', orders.length);
    } catch (e) {
        console.error('Database connection failed:');
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
