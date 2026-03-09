import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
    try {
        const products = await prisma.product.findMany();

        // Parse JSON strings back to objects
        const parsedProducts = products.map(p => ({
            ...p,
            notes: JSON.parse(p.notes),
            volume: JSON.parse(p.volume)
        }));

        return NextResponse.json(parsedProducts);
    } catch (error) {
        console.error('Error fetching products:', error);
        return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { id, name, subtitle, price, category, description, notes, volume, featured, mood, gradient } = body;

        const product = await prisma.product.create({
            data: {
                id,
                name,
                subtitle,
                price: parseFloat(price),
                category,
                description,
                notes: JSON.stringify(notes),
                volume: JSON.stringify(volume),
                featured: featured || false,
                mood,
                gradient,
            },
        });

        return NextResponse.json(product);
    } catch (error) {
        console.error('Error creating product:', error);
        return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
    }
}
