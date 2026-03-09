import { PrismaClient } from '@prisma/client';
import { products } from '../app/data/products';

const prisma = new PrismaClient();

async function main() {
    console.log('Seeding products...');

    for (const product of products) {
        await prisma.product.upsert({
            where: { id: product.id },
            update: {
                name: product.name,
                subtitle: product.subtitle,
                price: product.price,
                category: product.category,
                description: product.description,
                notes: JSON.stringify(product.notes),
                volume: JSON.stringify(product.volume),
                featured: product.featured,
                mood: product.mood,
                gradient: product.gradient,
            },
            create: {
                id: product.id,
                name: product.name,
                subtitle: product.subtitle,
                price: product.price,
                category: product.category,
                description: product.description,
                notes: JSON.stringify(product.notes),
                volume: JSON.stringify(product.volume),
                featured: product.featured,
                mood: product.mood,
                gradient: product.gradient,
            },
        });
    }

    console.log('Seeding completed!');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
