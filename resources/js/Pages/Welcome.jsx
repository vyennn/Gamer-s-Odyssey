import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Gamepad2, Library, Users, Sparkles, ArrowRight, Star, Trophy, Clock } from 'lucide-react';

export default function Welcome({ auth }) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gaming-dark via-slate-900 to-gaming-dark text-white overflow-hidden">
            {/* Navigation */}
            <nav className="fixed w-full z-50 bg-gaming-dark/80 backdrop-blur-lg border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center space-x-2"
                        >
                            <Gamepad2 className="w-8 h-8 text-primary-500" />
                            <span className="text-xl font-bold bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
                                Gamer's Odyssey
                            </span>
                        </motion.div>

                        <div className="flex items-center space-x-4">
                            {auth.user ? (
                                <>
                                    <Link
                                        href="/dashboard"
                                        className="text-gray-300 hover:text-white transition"
                                    >
                                        Dashboard
                                    </Link>
                                    <Link
                                        href="/games"
                                        className="px-4 py-2 bg-primary-500 hover:bg-primary-600 rounded-lg transition"
                                    >
                                        Browse Games
                                    </Link>
                                </>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        className="text-gray-300 hover:text-white transition"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="px-4 py-2 bg-gradient-to-r from-primary-500 to-secondary-500 hover:opacity-90 rounded-lg transition"
                                    >
                                        Get Started
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Animated Background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl animate-float"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-gaming-green/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
            </div>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left Content */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2 }}
                                className="inline-flex items-center space-x-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-2 mb-6"
                            >
                                <Sparkles className="w-4 h-4 text-primary-500" />
                                <span className="text-sm text-primary-400">Discover Free Games</span>
                            </motion.div>

                            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                                Your Epic
                                <span className="block bg-gradient-to-r from-primary-500 via-secondary-500 to-gaming-green bg-clip-text text-transparent">
                                    Gaming Journey
                                </span>
                                Starts Here
                            </h1>

                            <p className="text-xl text-gray-400 mb-8 max-w-xl">
                                Explore thousands of free-to-play games. Build your personal vault. 
                                Track your adventures. Join a community of gamers.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link
                                    href={auth.user ? "/games" : "/register"}
                                    className="group inline-flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-primary-500 to-secondary-500 hover:opacity-90 rounded-xl transition text-lg font-semibold"
                                >
                                    <span>Start Your Odyssey</span>
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
                                </Link>

                                <Link
                                    href="/games"
                                    className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition text-lg font-semibold"
                                >
                                    <span>Browse Games</span>
                                </Link>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-6 mt-12">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                >
                                    <div className="text-3xl font-bold text-primary-500">1000+</div>
                                    <div className="text-sm text-gray-400">Free Games</div>
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 }}
                                >
                                    <div className="text-3xl font-bold text-secondary-500">50+</div>
                                    <div className="text-sm text-gray-400">Categories</div>
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6 }}
                                >
                                    <div className="text-3xl font-bold text-gaming-green">100%</div>
                                    <div className="text-sm text-gray-400">Free to Play</div>
                                </motion.div>
                            </div>
                        </motion.div>

                        {/* Right Content - Hero Image/Graphic */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="relative"
                        >
                            <div className="relative bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-3xl p-8 backdrop-blur-sm border border-white/10">
                                <div className="grid grid-cols-2 gap-4">
                                    {/* Mock Game Cards */}
                                    {[1, 2, 3, 4].map((i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.5 + i * 0.1 }}
                                            className="bg-gaming-card rounded-xl p-4 hover:scale-105 transition cursor-pointer"
                                        >
                                            <div className="aspect-video bg-gradient-to-br from-primary-500/30 to-secondary-500/30 rounded-lg mb-3"></div>
                                            <div className="h-3 bg-white/10 rounded w-3/4 mb-2"></div>
                                            <div className="h-2 bg-white/5 rounded w-1/2"></div>
                                        </motion.div>
                                    ))}
                                </div>
                                
                                {/* Floating Badge */}
                                <motion.div
                                    animate={{ y: [0, -10, 0] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    className="absolute -top-4 -right-4 bg-gaming-green text-white px-6 py-3 rounded-full font-bold shadow-xl"
                                >
                                    100% Free!
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="relative py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            Everything You Need for Your
                            <span className="block bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
                                Gaming Adventure
                            </span>
                        </h2>
                        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                            Discover, collect, and track your favorite free-to-play games all in one place
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                icon: Library,
                                title: "Personal Vault",
                                description: "Build your collection of favorite games with custom ratings and notes",
                                color: "primary"
                            },
                            {
                                icon: Star,
                                title: "Rate & Review",
                                description: "Share your thoughts and help others discover great games",
                                color: "secondary"
                            },
                            {
                                icon: Clock,
                                title: "Track Progress",
                                description: "Log your playtime and mark games as completed or in progress",
                                color: "gaming-green"
                            },
                            {
                                icon: Trophy,
                                title: "Achievements",
                                description: "Unlock badges as you explore more games and build your collection",
                                color: "primary"
                            }
                        ].map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -10 }}
                                className="relative group"
                            >
                                <div className="bg-gaming-card border border-white/10 rounded-2xl p-6 h-full hover:border-primary-500/50 transition">
                                    <div className={`w-14 h-14 bg-${feature.color}-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition`}>
                                        <feature.icon className={`w-7 h-7 text-${feature.color}-500`} />
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                                    <p className="text-gray-400">{feature.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="relative py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-primary-500/20 to-secondary-500/20 backdrop-blur-sm border border-white/10 rounded-3xl p-12 text-center"
                    >
                        <Users className="w-16 h-16 text-primary-500 mx-auto mb-6" />
                        <h2 className="text-4xl font-bold mb-4">
                            Join the Gaming Community
                        </h2>
                        <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                            Create your free account and start building your gaming vault today. 
                            Discover hidden gems and share your favorites with the community.
                        </p>
                        {!auth.user && (
                            <Link
                                href="/register"
                                className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-primary-500 to-secondary-500 hover:opacity-90 rounded-xl transition text-lg font-semibold"
                            >
                                <span>Create Free Account</span>
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                        )}
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer className="relative border-t border-white/10 py-8 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="flex items-center space-x-2 mb-4 md:mb-0">
                            <Gamepad2 className="w-6 h-6 text-primary-500" />
                            <span className="font-bold">Gamer's Odyssey</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                            © 2024 Gamer's Odyssey. Powered by FreeToGame API.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}