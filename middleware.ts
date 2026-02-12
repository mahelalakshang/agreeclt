import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

export default withAuth(
    async function middleware(req) {
        // Check if it's an API route that needs JWT protection
        if (req.nextUrl.pathname.startsWith('/api/') &&
            !req.nextUrl.pathname.startsWith('/api/auth') &&
            !req.nextUrl.pathname.startsWith('/api/login') &&
            !req.nextUrl.pathname.startsWith('/api/signup')) {

            const authHeader = req.headers.get('authorization');

            if (!authHeader || !authHeader.startsWith('Bearer ')) {
                return NextResponse.json(
                    { message: 'Missing or invalid Authorization header' },
                    { status: 401 }
                );
            }

            const token = authHeader.split(' ')[1];

            try {
                const secret = new TextEncoder().encode(
                    process.env.JWT_SECRET || 'your-secret-key'
                );
                await jwtVerify(token, secret);
            } catch (err) {
                return NextResponse.json(
                    { message: 'Invalid or expired token' },
                    { status: 401 }
                );
            }
        }
    },
    {
        callbacks: {
            authorized: ({ token, req }) => {
                // If it's an API route, we handle auth in the middleware function above or here.
                // But `withAuth` wrapper expects `authorized` to return true/false.

                // For /profile, we rely on NextAuth token
                if (req.nextUrl.pathname.startsWith('/profile')) {
                    return !!token;
                }

                // For API routes, we allow them to pass through `withAuth` 
                // because we manually verify headers in the middleware function.
                if (req.nextUrl.pathname.startsWith('/api/')) {
                    return true;
                }

                return true;
            },
        },
        pages: {
            signIn: '/login',
        },
    }
);

export const config = {
    matcher: ['/profile/:path*', '/api/:path*'],
};
