import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'mudryka_secret_key');

export async function GET(request: Request) {
    try {
        const cookieHeader = request.headers.get('cookie') || '';
        const match = cookieHeader.match(/mudryka_user_token=([^;]+)/);

        if (!match) {
            return NextResponse.json({ error: 'Non authentifié' }, { status: 401 });
        }

        const token = match[1];

        const { payload } = await jwtVerify(token, JWT_SECRET);
        const userId = payload.userId as string;

        const user = await prisma.user.findUnique({
            where: { id: userId },
            include: {
                orders: {
                    include: { items: true },
                    orderBy: { createdAt: 'desc' }
                }
            }
        });

        if (!user) {
            return NextResponse.json({ error: 'Utilisateur introuvable' }, { status: 404 });
        }

        return NextResponse.json({
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                orders: user.orders
            }
        });
    } catch (error) {
        console.error('Fetch profile error:', error);
        return NextResponse.json({ error: 'Erreur serveur ou token invalide' }, { status: 401 });
    }
}
