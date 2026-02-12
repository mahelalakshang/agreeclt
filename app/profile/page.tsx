'use client';

import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ProfilePage() {
    const { data: session, status } = useSession();
    const router = useRouter();

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login');
        }
    }, [status, router]);

    if (status === 'loading') {
        return <p>Loading...</p>;
    }

    if (!session) {
        return null;
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-100">
            <h1 className="text-4xl font-bold mb-8 text-blue-600">Profile</h1>
            <div className="bg-white p-8 rounded-lg shadow-lg text-black w-full max-w-md">
                <div className="mb-4">
                    <p className="text-lg"><strong>Username:</strong> {session.user?.name}</p>
                    <p className="text-sm text-gray-500"><strong>ID:</strong> {(session.user as any).id}</p>
                </div>
                <div className="p-4 bg-green-100 border border-green-300 rounded text-green-700 mb-6">
                    You are logged in!
                </div>
                <button
                    onClick={() => signOut({ callbackUrl: '/login' })}
                    className="w-full p-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                >
                    Logout
                </button>
            </div>
        </div>
    );
}
