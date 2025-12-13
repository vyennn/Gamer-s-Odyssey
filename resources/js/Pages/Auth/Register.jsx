import { useEffect } from 'react';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { UserPlus, Gamepad2, Zap, Shield, Users, Rocket } from 'lucide-react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <GuestLayout>
            <Head title="Register" />

            <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <motion.div
                        animate={{
                            scale: [1, 1.3, 1],
                            rotate: [0, 180, 360],
                        }}
                        transition={{
                            duration: 25,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-3xl"
                    />
                    <motion.div
                        animate={{
                            scale: [1.3, 1, 1.3],
                            rotate: [360, 180, 0],
                        }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-secondary-500/10 rounded-full blur-3xl"
                    />

                    {/* Particle Effects */}
                    {[...Array(10)].map((_, i) => (
                        <motion.div
                            key={i}
                            animate={{
                                y: [0, -40, 0],
                                x: [0, Math.random() * 30 - 15, 0],
                                opacity: [0.2, 0.5, 0.2],
                            }}
                            transition={{
                                duration: 4 + i,
                                repeat: Infinity,
                                delay: i * 0.3,
                            }}
                            className="absolute"
                            style={{
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`,
                            }}
                        >
                            <div className="w-2 h-2 bg-primary-500 rounded-full" />
                        </motion.div>
                    ))}
                </div>

                <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center relative z-10">
                    {/* Left Side - Benefits */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="hidden lg:block"
                    >
                        <motion.div
                            animate={{ 
                                rotate: [0, 360],
                                scale: [1, 1.1, 1]
                            }}
                            transition={{ duration: 8, repeat: Infinity }}
                        >
                            <Rocket className="w-20 h-20 text-primary-500 mb-6" />
                        </motion.div>
                        
                        <h1 className="text-5xl font-bold mb-6 leading-tight">
                            Start Your
                            <span className="block bg-gradient-to-r from-primary-500 via-secondary-500 to-gaming-green bg-clip-text text-transparent">
                                Gaming Journey
                            </span>
                            Today!
                        </h1>
                        
                        <p className="text-xl text-gray-400 mb-8">
                            Join thousands of gamers. Build your collection, track your progress, and discover new adventures.
                        </p>

                        {/* Benefits List */}
                        <div className="space-y-6">
                            {[
                                { 
                                    icon: Gamepad2, 
                                    title: "1000+ Free Games",
                                    desc: "Access to thousands of free-to-play games" 
                                },
                                { 
                                    icon: Shield, 
                                    title: "Personal Vault",
                                    desc: "Organize and track your gaming collection" 
                                },
                                { 
                                    icon: Users, 
                                    title: "Join Community",
                                    desc: "Share reviews and connect with gamers" 
                                },
                                { 
                                    icon: Zap, 
                                    title: "Unlock Achievements",
                                    desc: "Earn badges as you explore more games" 
                                },
                            ].map((benefit, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + index * 0.1 }}
                                    whileHover={{ x: 10 }}
                                    className="flex items-start space-x-4 group"
                                >
                                    <motion.div
                                        whileHover={{ rotate: 360 }}
                                        transition={{ duration: 0.5 }}
                                        className="w-12 h-12 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-xl flex items-center justify-center group-hover:from-primary-500/30 group-hover:to-secondary-500/30 transition"
                                    >
                                        <benefit.icon className="w-6 h-6 text-primary-500" />
                                    </motion.div>
                                    <div>
                                        <h3 className="font-bold text-white mb-1">{benefit.title}</h3>
                                        <p className="text-sm text-gray-400">{benefit.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Side - Register Form */}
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
                                    initial={{ scale: 0, rotate: -180 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    transition={{ type: "spring", delay: 0.3 }}
                                    className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mb-4"
                                >
                                    <UserPlus className="w-8 h-8 text-white" />
                                </motion.div>
                                
                                <h2 className="text-3xl font-bold mb-2">Create Account</h2>
                                <p className="text-gray-400">Fill in your details to get started</p>
                            </div>

                            <form onSubmit={submit} className="space-y-5">
                                {/* Name Field */}
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 }}
                                >
                                    <InputLabel htmlFor="name" value="Full Name" className="text-gray-300 mb-2" />
                                    <TextInput
                                        id="name"
                                        name="name"
                                        value={data.name}
                                        className="mt-1 block w-full bg-gaming-dark border-white/10 text-white placeholder-gray-500 focus:border-primary-500 focus:ring-primary-500 rounded-xl py-3"
                                        autoComplete="name"
                                        isFocused={true}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="John Doe"
                                        required
                                    />
                                    <InputError message={errors.name} className="mt-2" />
                                </motion.div>

                                {/* Email Field */}
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.5 }}
                                >
                                    <InputLabel htmlFor="email" value="Email Address" className="text-gray-300 mb-2" />
                                    <TextInput
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={data.email}
                                        className="mt-1 block w-full bg-gaming-dark border-white/10 text-white placeholder-gray-500 focus:border-primary-500 focus:ring-primary-500 rounded-xl py-3"
                                        autoComplete="username"
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="john@example.com"
                                        required
                                    />
                                    <InputError message={errors.email} className="mt-2" />
                                </motion.div>

                                {/* Password Field */}
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.6 }}
                                >
                                    <InputLabel htmlFor="password" value="Password" className="text-gray-300 mb-2" />
                                    <TextInput
                                        id="password"
                                        type="password"
                                        name="password"
                                        value={data.password}
                                        className="mt-1 block w-full bg-gaming-dark border-white/10 text-white placeholder-gray-500 focus:border-primary-500 focus:ring-primary-500 rounded-xl py-3"
                                        autoComplete="new-password"
                                        onChange={(e) => setData('password', e.target.value)}
                                        placeholder="••••••••"
                                        required
                                    />
                                    <InputError message={errors.password} className="mt-2" />
                                </motion.div>

                                {/* Confirm Password Field */}
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.7 }}
                                >
                                    <InputLabel htmlFor="password_confirmation" value="Confirm Password" className="text-gray-300 mb-2" />
                                    <TextInput
                                        id="password_confirmation"
                                        type="password"
                                        name="password_confirmation"
                                        value={data.password_confirmation}
                                        className="mt-1 block w-full bg-gaming-dark border-white/10 text-white placeholder-gray-500 focus:border-primary-500 focus:ring-primary-500 rounded-xl py-3"
                                        autoComplete="new-password"
                                        onChange={(e) => setData('password_confirmation', e.target.value)}
                                        placeholder="••••••••"
                                        required
                                    />
                                    <InputError message={errors.password_confirmation} className="mt-2" />
                                </motion.div>

                                {/* Submit Button */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.8 }}
                                    className="pt-2"
                                >
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        type="submit"
                                        disabled={processing}
                                        className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 hover:opacity-90 text-white font-bold py-3 px-4 rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 relative overflow-hidden group"
                                    >
                                        <motion.div
                                            className="absolute inset-0 bg-white"
                                            initial={{ x: '-100%' }}
                                            whileHover={{ x: '100%' }}
                                            transition={{ duration: 0.5 }}
                                            style={{ opacity: 0.1 }}
                                        />
                                        <span className="relative z-10">{processing ? 'Creating account...' : 'Create Account'}</span>
                                        {!processing && <UserPlus className="w-5 h-5 relative z-10" />}
                                    </motion.button>
                                </motion.div>

                                {/* Sign In Link */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.9 }}
                                    className="text-center pt-4 border-t border-white/10"
                                >
                                    <p className="text-gray-400">
                                        Already have an account?{' '}
                                        <Link
                                            href={route('login')}
                                            className="text-primary-400 hover:text-primary-300 font-semibold transition"
                                        >
                                            Sign in here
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