import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
    try {
        const orders = await prisma.order.findMany({
            include: {
                items: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });

        const messages = await prisma.contactMessage.findMany({
            orderBy: {
                createdAt: 'desc',
            },
        });

        const rawProducts = await prisma.product.findMany({
            orderBy: {
                name: 'asc',
            },
        });

        const products = rawProducts.map(p => ({
            ...p,
            notes: JSON.parse(p.notes),
            volume: JSON.parse(p.volume)
        }));

        return NextResponse.json({ orders, messages, products });
    } catch (error) {
        console.error('Admin Fetch Error:', error);
        return NextResponse.json({ error: 'Failed to fetch admin data' }, { status: 500 });
    }
}
