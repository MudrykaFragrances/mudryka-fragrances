import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'mudryka_secret_key');

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const {
            firstName,
            lastName,
            email,
            address,
            zipCode,
            city,
            paymentMethod,
            items,
            totalPrice
        } = body;

        let userId = null;
        const cookieHeader = request.headers.get('cookie') || '';
        const match = cookieHeader.match(/mudryka_user_token=([^;]+)/);

        if (match) {
            try {
                const token = match[1];
                const { payload } = await jwtVerify(token, JWT_SECRET);
                userId = payload.userId as string;
            } catch (err) {
                console.error('Invalid token during checkout', err);
            }
        }

        const order = await prisma.order.create({
            data: {
                firstName,
                lastName,
                email,
                address,
                zipCode,
                city,
                paymentMethod,
                total: totalPrice,
                userId: userId, // Link to user if logged in
                items: {
                    create: items.map((item: any) => ({
                        productId: item.id,
                        name: item.name,
                        volume: item.volume,
                        quantity: item.quantity,
                        price: item.price,
                    })),
                },
            },
            include: {
                items: true,
            },
        });

        return NextResponse.json(order, { status: 201 });
    } catch (error) {
        console.error('Error creating order:', error);
        return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
    }
}
