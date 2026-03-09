import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {
    const isAdminRoute = request.nextUrl.pathname.startsWith('/admin');
    const isApiAdminRoute = request.nextUrl.pathname.startsWith('/api/admin');
    const isLoginPage = request.nextUrl.pathname === '/admin/login';

    // Allow access to the login page itself
    if (isLoginPage) {
        return NextResponse.next();
    }

    const token = request.cookies.get('mudryka_admin_token');

    if (!token || token.value !== 'authenticated') {
        if (isApiAdminRoute) {
            return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
        }
        if (isAdminRoute) {
            return NextResponse.redirect(new URL('/admin/login', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*', '/api/admin/:path*'],
};
