import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const { username, password } = await request.json();

        const validUsername = process.env.ADMIN_USERNAME || 'admin';
        const validPassword = process.env.ADMIN_PASSWORD || 'mudryka2024';

        if (username === validUsername && password === validPassword) {
            // Set an HTTP-Only cookie for authentication
            const response = NextResponse.json({ success: true }, { status: 200 });

            // In a real app, use a strong JWT signature here. We're using a simple flag for this demonstration.
            response.cookies.set('mudryka_admin_token', 'authenticated', {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                maxAge: 60 * 60 * 24, // 1 day expiration
                path: '/',
            });

            return response;
        }

        return NextResponse.json({ error: 'Identifiants incorrects' }, { status: 401 });
    } catch (error) {
        return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
    }
}
