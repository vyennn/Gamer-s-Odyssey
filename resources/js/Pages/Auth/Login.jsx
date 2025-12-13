import { useEffect } from 'react';
import Checkbox from '@/Components/Checkbox';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { LogIn, Gamepad2, Sparkles, Star, Trophy } from 'lucide-react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <GuestLayout>
            <Head title="Log in" />

            <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
                {/* Animated Background Elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            rotate: [0, 90, 0],
                        }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        className="absolute top-20 -left-20 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"
                    />
                    <motion.div
                        animate={{
                            scale: [1.2, 1, 1.2],
                            rotate: [0, -90, 0],
                        }}
                        transition={{
                            duration: 15,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        className="absolute bottom-20 -right-20 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl"
                    />
                    
                    {/* Floating Icons */}
                    {[...Array(6)].map((_, i) => (
                        <motion.div
                            key={i}
                            animate={{
                                y: [0, -30, 0],
                                x: [0, Math.random() * 20 - 10, 0],
                                rotate: [0, 360],
                            }}
                            transition={{
                                duration: 5 + i,
                                repeat: Infinity,
                                delay: i * 0.5,
                            }}
                            className="absolute"
                            style={{
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`,
                            }}
                        >
                            <Gamepad2 className="w-8 h-8 text-primary-500/20" />
                        </motion.div>
                    ))}
                </div>

                <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center relative z-10">
                    {/* Left Side - Promotional Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="hidden lg:block"
                    >
                        <motion.div
                            animate={{ rotate: [0, 5, 0, -5, 0] }}
                            transition={{ duration: 5, repeat: Infinity }}
                        >
                            <Gamepad2 className="w-20 h-20 text-primary-500 mb-6" />
                        </motion.div>
                        
                        <h1 className="text-5xl font-bold mb-6 leading-tight">
                            Welcome Back,
                            <span className="block bg-gradient-to-r from-primary-500 via-secondary-500 to-gaming-green bg-clip-text text-transparent">
                                Gamer!
                            </span>
                        </h1>
                        
                        <p className="text-xl text-gray-400 mb-8">
                            Continue your gaming odyssey. Your vault awaits with your collection of favorite games.
                        </p>

                        {/* Feature List */}
                        <div className="space-y-4">
                            {[
                                { icon: Star, text: "Track your favorite games" },
                                { icon: Trophy, text: "Unlock achievements" },
                                { icon: Sparkles, text: "Join the community" },
                            ].map((feature, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + index * 0.1 }}
                                    className="flex items-center space-x-3"
                                >
                                    <div className="w-10 h-10 bg-primary-500/10 rounded-lg flex items-center justify-center">
                                        <feature.icon className="w-5 h-5 text-primary-500" />
                                    </div>
                                    <span className="text-gray-300">{feature.text}</span>
                                </motion.div>
                            ))}
                        </div>

                        {/* Decorative Stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            className="mt-12 grid grid-cols-3 gap-4"
                        >
                            {[
                                { value: "1000+", label: "Games" },
                                { value: "10K+", label: "Players" },
                                { value: "50+", label: "Categories" },
                            ].map((stat, index) => (
                                <div key={index} className="text-center">
                                    <div className="text-2xl font-bold text-primary-500">{stat.value}</div>
                                    <div className="text-sm text-gray-400">{stat.label}</div>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Right Side - Login Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        {/* Glow Effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-3xl blur-3xl -z-10" />
                        
                        <div className="bg-gaming-card/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                            <div className="mb-8">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring", delay: 0.3 }}
                                    className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mb-4"
                                >
                                    <LogIn className="w-8 h-8 text-white" />
                                </motion.div>
                                
                                <h2 className="text-3xl font-bold mb-2">Sign In</h2>
                                <p className="text-gray-400">Enter your credentials to continue</p>
                            </div>

                            {status && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mb-4 font-medium text-sm text-green-400 bg-green-400/10 border border-green-400/20 rounded-lg p-3"
                                >
                                    {status}
                                </motion.div>
                            )}

                            <form onSubmit={submit} className="space-y-6">
                                {/* Email Field */}
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 }}
                                >
                                    <InputLabel htmlFor="email" value="Email Address" className="text-gray-300 mb-2" />
                                    <TextInput
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={data.email}
                                        className="mt-1 block w-full bg-gaming-dark border-white/10 text-white placeholder-gray-500 focus:border-primary-500 focus:ring-primary-500 rounded-xl py-3"
                                        autoComplete="username"
                                        isFocused={true}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="your.email@example.com"
                                    />
                                    <InputError message={errors.email} className="mt-2" />
                                </motion.div>

                                {/* Password Field */}
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.5 }}
                                >
                                    <InputLabel htmlFor="password" value="Password" className="text-gray-300 mb-2" />
                                    <TextInput
                                        id="password"
                                        type="password"
                                        name="password"
                                        value={data.password}
                                        className="mt-1 block w-full bg-gaming-dark border-white/10 text-white placeholder-gray-500 focus:border-primary-500 focus:ring-primary-500 rounded-xl py-3"
                                        autoComplete="current-password"
                                        onChange={(e) => setData('password', e.target.value)}
                                        placeholder="••••••••"
                                    />
                                    <InputError message={errors.password} className="mt-2" />
                                </motion.div>

                                {/* Remember Me & Forgot Password */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.6 }}
                                    className="flex items-center justify-between"
                                >
                                    <label className="flex items-center">
                                        <Checkbox
                                            name="remember"
                                            checked={data.remember}
                                            onChange={(e) => setData('remember', e.target.checked)}
                                            className="rounded border-white/10 bg-gaming-dark text-primary-500 focus:ring-primary-500"
                                        />
                                        <span className="ml-2 text-sm text-gray-400">Remember me</span>
                                    </label>

                                    {canResetPassword && (
                                        <Link
                                            href={route('password.request')}
                                            className="text-sm text-primary-400 hover:text-primary-300 transition"
                                        >
                                            Forgot password?
                                        </Link>
                                    )}
                                </motion.div>

                                {/* Submit Button */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.7 }}
                                >
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        type="submit"
                                        disabled={processing}
                                        className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 hover:opacity-90 text-white font-bold py-3 px-4 rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                                    >
                                        <span>{processing ? 'Signing in...' : 'Sign In'}</span>
                                        {!processing && <LogIn className="w-5 h-5" />}
                                    </motion.button>
                                </motion.div>

                                {/* Sign Up Link */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.8 }}
                                    className="text-center pt-4 border-t border-white/10"
                                >
                                    <p className="text-gray-400">
                                        Don't have an account?{' '}
                                        <Link
                                            href={route('register')}
                                            className="text-primary-400 hover:text-primary-300 font-semibold transition"
                                        >
                                            Create one now
                                        </Link>
                                    </p>
                                </motion.div>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </GuestLayout>
    );
}