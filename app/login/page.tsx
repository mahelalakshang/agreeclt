'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Leaf, Lock, User, Sprout } from 'lucide-react'; // Suggested icons

export default function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        const result = await signIn('credentials', {
            username,
            password,
            redirect: false,
        });

        if (result?.error) {
            setError('Invalid username or password');
        } else {
            router.push('/profile');
        }
    };

    return (
        <div className="flex min-h-screen bg-white">
            {/* Left Side: Visual/Branding (Hidden on mobile) */}
            <div className="hidden lg:flex w-1/2 bg-emerald-900 relative overflow-hidden items-center justify-center">
                <div className="absolute inset-0 opacity-20">
                    {/* Abstract Grid Pattern to mimic the Greenhouse/Tech vibe */}
                    <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
                </div>
                <div className="relative z-10 p-12 text-white">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="bg-emerald-500 p-3 rounded-2xl">
                            <Sprout size={40} className="text-white" />
                        </div>
                        <h2 className="text-4xl font-bold tracking-tight">RootLogiTech</h2>
                    </div>
                    <h3 className="text-3xl font-light mb-6 leading-tight">
                        Cultivating the <span className="font-semibold text-emerald-400">Future of Farming</span>
                    </h3>
                    {/* <div className="mt-12 space-y-6">
                        <div className="flex items-center gap-4 text-emerald-200/80">
                            <div className="h-1 w-12 bg-emerald-500 rounded-full"></div>
                            <span>AI-Driven Yield Forecasting</span>
                        </div>
                        <div className="flex items-center gap-4 text-emerald-200/80">
                            <div className="h-1 w-12 bg-emerald-500 rounded-full"></div>
                            <span>Autonomous Drone Monitoring</span>
                        </div>
                    </div> */}
                </div>
                {/* Bottom decorative gradient */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-emerald-950/50 to-transparent"></div>
            </div>

            {/* Right Side: Login Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50/50">
                <div className="w-full max-w-md">
                    {/* Mobile Logo */}
                    <div className="lg:hidden flex justify-center mb-8">
                        <div className="bg-emerald-600 p-3 rounded-xl">
                            <Sprout size={32} className="text-white" />
                        </div>
                    </div>

                    <div className="bg-white p-10 rounded-3xl shadow-xl shadow-emerald-900/5 border border-gray-100">
                        <div className="mb-10">
                            <h1 className="text-3xl font-bold text-gray-900">Welcome Back</h1>
                            <p className="text-gray-500 mt-2">Enter your credentials to access your farm dashboard.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Username</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <input
                                        type="text"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-black"
                                        placeholder="Enter your username"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-black"
                                        placeholder="••••••••"
                                        required
                                    />
                                </div>
                            </div>

                            {error && (
                                <div className="p-3 rounded-lg bg-red-50 border border-red-100 flex items-center gap-2">
                                    <div className="h-1.5 w-1.5 rounded-full bg-red-500"></div>
                                    <p className="text-red-600 text-sm font-medium">{error}</p>
                                </div>
                            )}

                            <button
                                type="submit"
                                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-lg shadow-emerald-200 transition-all font-bold text-lg active:scale-[0.98]"
                            >
                                Sign In
                            </button>

                            <div className="text-center pt-4">
                                <p className="text-gray-600 text-sm">
                                    New to the platform?{' '}
                                    <Link href="/signup" className="text-emerald-600 font-bold hover:text-emerald-700 underline-offset-4 hover:underline">
                                        Create an account
                                    </Link>
                                </p>
                            </div>
                        </form>
                    </div>

                    {/* Footer note */}
                    <p className="text-center mt-8 text-xs text-gray-400 uppercase tracking-widest font-medium">
                        © 2026 AgriSmart Systems Inc.
                    </p>
                </div>
            </div>
        </div>
    );
}