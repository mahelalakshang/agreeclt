'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { signIn } from 'next-auth/react';
import { Sprout, User, Lock, ChevronRight, Leaf } from 'lucide-react';

export default function SignupPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        try {
            const res = await fetch('/api/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });

            if (res.ok) {
                const result = await signIn('credentials', {
                    username,
                    password,
                    redirect: false,
                });
                if (!result?.error) {
                    router.push('/profile');
                } else {
                    router.push('/login');
                }
            } else {
                const data = await res.json();
                setError(data.message || 'Signup failed');
            }
        } catch (err) {
            setError('An error occurred during signup');
        }
    };

    return (
        <div className="flex min-h-screen bg-white">
            {/* Left Side: Brand Heritage (Hidden on mobile) */}
            <div className="hidden lg:flex w-1/2 bg-emerald-900 relative overflow-hidden items-center justify-center">
                {/* Decorative Background Elements */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
                </div>

                <div className="relative z-10 p-12 text-white">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="bg-emerald-500 p-3 rounded-2xl shadow-lg shadow-emerald-500/20">
                            <Sprout size={40} className="text-white" />
                        </div>
                        <h2 className="text-4xl font-extrabold tracking-tight">AgriSmart AI</h2>
                    </div>

                    <h3 className="text-3xl font-light mb-6 leading-tight">
                        Cultivating the <span className="font-semibold text-emerald-400">Future of Farming</span>
                    </h3>

                    <div className="space-y-6 max-w-sm">
                        <div className="flex gap-4 items-start">
                            <div className="mt-1 bg-emerald-800 p-1 rounded-full">
                                <Leaf size={16} className="text-emerald-400" />
                            </div>
                            <p className="text-emerald-100/80">Real-time soil and crop health monitoring across all zones.</p>
                        </div>
                        <div className="flex gap-4 items-start">
                            <div className="mt-1 bg-emerald-800 p-1 rounded-full">
                                <Leaf size={16} className="text-emerald-400" />
                            </div>
                            <p className="text-emerald-100/80">Automated pest detection and autonomous drone integration.</p>
                        </div>
                    </div>
                </div>

                {/* Bottom Graphic */}
                <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-800/30 rounded-full blur-3xl"></div>
            </div>

            {/* Right Side: Signup Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-gray-50/30">
                <div className="w-full max-w-md">
                    {/* Mobile Header */}
                    <div className="lg:hidden flex flex-col items-center mb-10">
                        <div className="bg-emerald-600 p-3 rounded-xl mb-4">
                            <Sprout size={32} className="text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900">AgriSmart AI</h1>
                    </div>

                    <div className="bg-white p-8 sm:p-10 rounded-[2.5rem] shadow-xl shadow-emerald-900/5 border border-gray-100">
                        <div className="mb-8">
                            <h2 className="text-3xl font-bold text-gray-900">Create Account</h2>
                            <p className="text-gray-500 mt-2 font-medium">Start optimizing your yield today.</p>
                        </div>

                        <form onSubmit={handleSignup} className="space-y-5">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Username</label>
                                <div className="relative group">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-emerald-500 transition-colors" size={20} />
                                    <input
                                        type="text"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all text-black font-medium"
                                        placeholder="Choose a username"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Password</label>
                                <div className="relative group">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-emerald-500 transition-colors" size={20} />
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all text-black font-medium"
                                        placeholder="••••••••"
                                        required
                                    />
                                </div>
                            </div>

                            {error && (
                                <div className="p-4 rounded-2xl bg-red-50 border border-red-100 flex items-center gap-3 animate-shake">
                                    <div className="h-2 w-2 rounded-full bg-red-500"></div>
                                    <p className="text-red-600 text-sm font-semibold">{error}</p>
                                </div>
                            )}

                            <button
                                type="submit"
                                className="w-full flex items-center justify-center gap-2 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl shadow-lg shadow-emerald-200 transition-all font-bold text-lg active:scale-[0.98] mt-4"
                            >
                                Create Account
                                <ChevronRight size={20} />
                            </button>

                            <div className="text-center pt-6">
                                <p className="text-gray-500 font-medium">
                                    Already using AgriSmart?{' '}
                                    <Link href="/login" className="text-emerald-600 font-bold hover:text-emerald-700 decoration-2 underline-offset-4 hover:underline">
                                        Log in
                                    </Link>
                                </p>
                            </div>
                        </form>
                    </div>

                    <p className="text-center mt-10 text-[10px] text-gray-400 uppercase tracking-[0.2em] font-bold">
                        Secure Agricultural Data Protocol v4.0
                    </p>
                </div>
            </div>
        </div>
    );
}