import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { 
    Library, Star, Clock, TrendingUp, Gamepad2, 
    PlayCircle, CheckCircle, BookmarkPlus, Zap,
    Trophy, Calendar, Target, ArrowRight, Sparkles
} from 'lucide-react';

export default function Dashboard({ auth, stats, recentGames, achievements }) {
    // Mock data for demonstration
    const mockStats = stats || {
        total_games: 0,
        playing: 0,
        completed: 0,
        wishlist: 0,
        total_hours: 0,
        average_rating: 0,
        games_this_month: 0,
        completion_rate: 0
    };

    const mockRecentGames = recentGames || [];
    
    const mockAchievements = achievements || [
        { id: 1, name: "First Steps", description: "Add your first game", unlocked: mockStats.total_games > 0, icon: Gamepad2 },
        { id: 2, name: "Collector", description: "Add 10 games to vault", unlocked: mockStats.total_games >= 10, icon: Library },
        { id: 3, name: "Critic", description: "Rate 5 games", unlocked: false, icon: Star },
        { id: 4, name: "Completionist", description: "Complete 5 games", unlocked: mockStats.completed >= 5, icon: Trophy },
    ];

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return "Good Morning";
        if (hour < 18) return "Good Afternoon";
        return "Good Evening";
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Dashboard" />

            <div className="min-h-screen bg-gradient-to-br from-gaming-dark via-slate-900 to-gaming-dark text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Welcome Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h1 className="text-4xl font-bold mb-2">
                                    {getGreeting()}, <span className="bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">{auth.user.name}!</span>
                                </h1>
                                <p className="text-gray-400 flex items-center space-x-2">
                                    <Calendar className="w-4 h-4" />
                                    <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                </p>
                            </div>
                            
                            <motion.div
                                animate={{ rotate: [0, 10, -10, 0] }}
                                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                            >
                                <Sparkles className="w-12 h-12 text-primary-500" />
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Quick Actions */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
                    >
                        <QuickActionCard
                            icon={Gamepad2}
                            title="Browse Games"
                            description="Discover new games"
                            href="/games"
                            color="primary"
                            delay={0.1}
                        />
                        <QuickActionCard
                            icon={Library}
                            title="My Vault"
                            description={`${mockStats.total_games} games collected`}
                            href="/vault"
                            color="secondary"
                            delay={0.2}
                        />
                        <QuickActionCard
                            icon={TrendingUp}
                            title="Trending"
                            description="Popular this week"
                            href="/games?sort=trending"
                            color="green"
                            delay={0.3}
                        />
                    </motion.div>

                    {/* Stats Grid */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="mb-8"
                    >
                        <h2 className="text-2xl font-bold mb-4 flex items-center space-x-2">
                            <Target className="w-6 h-6 text-primary-500" />
                            <span>Your Gaming Stats</span>
                        </h2>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <StatsCard
                                icon={Library}
                                label="Total Games"
                                value={mockStats.total_games}
                                change="+3 this week"
                                color="primary"
                                delay={0.3}
                            />
                            <StatsCard
                                icon={PlayCircle}
                                label="Currently Playing"
                                value={mockStats.playing}
                                color="green"
                                delay={0.4}
                            />
                            <StatsCard
                                icon={CheckCircle}
                                label="Completed"
                                value={mockStats.completed}
                                percentage={mockStats.completion_rate}
                                color="purple"
                                delay={0.5}
                            />
                            <StatsCard
                                icon={Clock}
                                label="Total Hours"
                                value={`${mockStats.total_hours}h`}
                                color="blue"
                                delay={0.6}
                            />
                        </div>
                    </motion.div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Left Column - Recent Activity & Achievements */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* Recent Games */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 }}
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <h2 className="text-2xl font-bold flex items-center space-x-2">
                                        <Zap className="w-6 h-6 text-yellow-500" />
                                        <span>Recent Activity</span>
                                    </h2>
                                    <Link
                                        href="/vault"
                                        className="text-primary-400 hover:text-primary-300 transition flex items-center space-x-1 text-sm"
                                    >
                                        <span>View all</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>

                                {mockRecentGames.length === 0 ? (
                                    <div className="bg-gaming-card/50 border border-white/10 rounded-xl p-8 text-center">
                                        <Library className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                                        <p className="text-gray-400 mb-4">No games in your vault yet</p>
                                        <Link
                                            href="/games"
                                            className="inline-flex items-center space-x-2 px-6 py-3 bg-primary-500 hover:bg-primary-600 rounded-xl transition"
                                        >
                                            <span>Start Exploring</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {mockRecentGames.slice(0, 5).map((game, index) => (
                                            <RecentGameCard key={game.id} game={game} index={index} />
                                        ))}
                                    </div>
                                )}
                            </motion.div>

                            {/* Achievements */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 }}
                            >
                                <h2 className="text-2xl font-bold mb-4 flex items-center space-x-2">
                                    <Trophy className="w-6 h-6 text-yellow-500" />
                                    <span>Achievements</span>
                                </h2>

                                <div className="grid md:grid-cols-2 gap-4">
                                    {mockAchievements.map((achievement, index) => (
                                        <AchievementCard
                                            key={achievement.id}
                                            achievement={achievement}
                                            index={index}
                                        />
                                    ))}
                                </div>
                            </motion.div>
                        </div>

                        {/* Right Column - Progress & Goals */}
                        <div className="space-y-8">
                            {/* Monthly Progress */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 }}
                                className="bg-gradient-to-br from-primary-500/20 to-secondary-500/20 border border-primary-500/30 rounded-xl p-6"
                            >
                                <h3 className="text-xl font-bold mb-4 flex items-center space-x-2">
                                    <Calendar className="w-5 h-5 text-primary-500" />
                                    <span>This Month</span>
                                </h3>

                                <div className="space-y-4">
                                    <div>
                                        <div className="flex justify-between text-sm mb-2">
                                            <span className="text-gray-300">Games Added</span>
                                            <span className="font-bold">{mockStats.games_this_month}/10</span>
                                        </div>
                                        <div className="h-2 bg-gaming-dark rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${(mockStats.games_this_month / 10) * 100}%` }}
                                                transition={{ duration: 1, delay: 0.5 }}
                                                className="h-full bg-gradient-to-r from-primary-500 to-secondary-500"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <div className="flex justify-between text-sm mb-2">
                                            <span className="text-gray-300">Completion Rate</span>
                                            <span className="font-bold">{mockStats.completion_rate}%</span>
                                        </div>
                                        <div className="h-2 bg-gaming-dark rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${mockStats.completion_rate}%` }}
                                                transition={{ duration: 1, delay: 0.7 }}
                                                className="h-full bg-gradient-to-r from-green-500 to-gaming-green"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Gaming Goals */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 }}
                                className="bg-gaming-card/50 border border-white/10 rounded-xl p-6"
                            >
                                <h3 className="text-xl font-bold mb-4 flex items-center space-x-2">
                                    <Target className="w-5 h-5 text-secondary-500" />
                                    <span>Quick Goals</span>
                                </h3>

                                <div className="space-y-3">
                                    <GoalItem
                                        text="Add 5 more games"
                                        completed={mockStats.total_games >= 5}
                                    />
                                    <GoalItem
                                        text="Complete a game"
                                        completed={mockStats.completed > 0}
                                    />
                                    <GoalItem
                                        text="Rate 3 games"
                                        completed={false}
                                    />
                                    <GoalItem
                                        text="Explore new genres"
                                        completed={false}
                                    />
                                </div>
                            </motion.div>

                            {/* Fun Fact */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.5 }}
                                className="bg-gradient-to-br from-gaming-green/20 to-primary-500/20 border border-gaming-green/30 rounded-xl p-6"
                            >
                                <div className="flex items-center space-x-2 mb-3">
                                    <Sparkles className="w-5 h-5 text-gaming-green" />
                                    <h3 className="font-bold">Did You Know?</h3>
                                </div>
                                <p className="text-sm text-gray-300">
                                    You've spent {mockStats.total_hours} hours gaming this month. That's like watching {Math.floor(mockStats.total_hours / 2)} movies! 🎮
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

function QuickActionCard({ icon: Icon, title, description, href, color, delay }) {
    const colorClasses = {
        primary: 'from-primary-500/20 to-primary-600/20 border-primary-500/30 hover:border-primary-500/50',
        secondary: 'from-secondary-500/20 to-secondary-600/20 border-secondary-500/30 hover:border-secondary-500/50',
        green: 'from-green-500/20 to-gaming-green/20 border-green-500/30 hover:border-green-500/50',
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
        >
            <Link
                href={href}
                className={`block bg-gradient-to-br ${colorClasses[color]} border rounded-xl p-6 transition group`}
            >
                <Icon className="w-8 h-8 text-white mb-3 group-hover:scale-110 transition" />
                <h3 className="font-bold text-lg mb-1">{title}</h3>
                <p className="text-sm text-gray-400">{description}</p>
            </Link>
        </motion.div>
    );
}

function StatsCard({ icon: Icon, label, value, change, percentage, color, delay }) {
    const colorClasses = {
        primary: 'text-primary-500 bg-primary-500/10',
        green: 'text-green-500 bg-green-500/10',
        purple: 'text-purple-500 bg-purple-500/10',
        blue: 'text-blue-500 bg-blue-500/10',
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay }}
            whileHover={{ scale: 1.05 }}
            className="bg-gaming-card border border-white/10 rounded-xl p-4 hover:border-primary-500/30 transition"
        >
            <div className={`w-10 h-10 ${colorClasses[color]} rounded-lg flex items-center justify-center mb-3`}>
                <Icon className={`w-5 h-5 ${colorClasses[color].split(' ')[0]}`} />
            </div>
            <div className="text-2xl font-bold mb-1">{value}</div>
            <div className="text-sm text-gray-400 mb-1">{label}</div>
            {change && <div className="text-xs text-green-500">{change}</div>}
            {percentage !== undefined && <div className="text-xs text-purple-400">{percentage}% rate</div>}
        </motion.div>
    );
}

function RecentGameCard({ game, index }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            className="bg-gaming-card/50 border border-white/10 rounded-xl p-4 hover:border-primary-500/30 transition group"
        >
            <div className="flex items-center space-x-4">
                <img
                    src={game.thumbnail}
                    alt={game.title}
                    className="w-16 h-16 rounded-lg object-cover group-hover:scale-110 transition"
                />
                <div className="flex-1">
                    <h4 className="font-bold group-hover:text-primary-500 transition">{game.title}</h4>
                    <p className="text-sm text-gray-400 capitalize">{game.status}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-primary-500 group-hover:translate-x-1 transition" />
            </div>
        </motion.div>
    );
}

function AchievementCard({ achievement, index }) {
    const Icon = achievement.icon;
    
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className={`border rounded-xl p-4 transition ${
                achievement.unlocked
                    ? 'bg-gradient-to-br from-yellow-500/20 to-gaming-green/20 border-yellow-500/30'
                    : 'bg-gaming-card/30 border-white/10 opacity-50'
            }`}
        >
            <div className="flex items-start space-x-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    achievement.unlocked ? 'bg-yellow-500/20' : 'bg-white/5'
                }`}>
                    <Icon className={`w-5 h-5 ${achievement.unlocked ? 'text-yellow-500' : 'text-gray-600'}`} />
                </div>
                <div>
                    <h4 className="font-bold mb-1">{achievement.name}</h4>
                    <p className="text-xs text-gray-400">{achievement.description}</p>
                </div>
            </div>
        </motion.div>
    );
}

function GoalItem({ text, completed }) {
    return (
        <div className="flex items-center space-x-3">
            <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                completed ? 'bg-green-500 border-green-500' : 'border-white/20'
            }`}>
                {completed && <CheckCircle className="w-4 h-4 text-white" />}
            </div>
            <span className={completed ? 'line-through text-gray-500' : 'text-gray-300'}>
                {text}
            </span>
        </div>
    );
}