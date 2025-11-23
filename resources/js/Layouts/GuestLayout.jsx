import { Link } from '@inertiajs/react';
import { Gamepad2 } from 'lucide-react';

export default function GuestLayout({ children }) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gaming-dark via-slate-900 to-gaming-dark">
            {/* Navigation */}
            <nav className="fixed w-full z-50 bg-gaming-dark/80 backdrop-blur-lg border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <Link href="/" className="flex items-center space-x-2">
                            <Gamepad2 className="w-8 h-8 text-primary-500" />
                            <span className="text-xl font-bold bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
                                Gamer's Odyssey
                            </span>
                        </Link>

                        <div className="flex items-center space-x-4">
                            <Link
                                href="/games"
                                className="text-gray-300 hover:text-white transition"
                            >
                                Browse Games
                            </Link>
                            <Link
                                href="/login"
                                className="text-gray-300 hover:text-white transition"
                            >
                                Log in
                            </Link>
                            <Link
                                href="/register"
                                className="px-4 py-2 bg-gradient-to-r from-primary-500 to-secondary-500 hover:opacity-90 rounded-lg transition text-white font-semibold"
                            >
                                Get Started
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="pt-16">
                {children}
            </main>
        </div>
    );
}