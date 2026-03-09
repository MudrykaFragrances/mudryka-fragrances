import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, subject, message } = body;

        const contactMessage = await prisma.contactMessage.create({
            data: {
                name,
                email,
                subject,
                message,
            },
        });

        return NextResponse.json(contactMessage, { status: 201 });
    } catch (error) {
        console.error('Error creating contact message:', error);
        return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
    }
}
