import { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { 
    Library, Star, Clock, Trophy, Filter, Edit, Trash2,
    CheckCircle, PlayCircle, BookmarkPlus, XCircle, TrendingUp
} from 'lucide-react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function VaultIndex({ auth, entries, stats }) {
    const [filterStatus, setFilterStatus] = useState('all');
    const [sortBy, setSortBy] = useState('recent');

    // Filter entries
    let filteredEntries = entries;
    if (filterStatus !== 'all') {
        filteredEntries = entries.filter(entry => entry.status === filterStatus);
    }

    // Sort entries
    filteredEntries = [...filteredEntries].sort((a, b) => {
        switch (sortBy) {
            case 'rating':
                return (b.personal_rating || 0) - (a.personal_rating || 0);
            case 'hours':
                return (b.hours_played || 0) - (a.hours_played || 0);
            case 'title':
                return a.game_title.localeCompare(b.game_title);
            case 'recent':
            default:
                return new Date(b.created_at) - new Date(a.created_at);
        }
    });

    const statusIcons = {
        wishlist: BookmarkPlus,
        playing: PlayCircle,
        completed: CheckCircle,
        abandoned: XCircle,
    };

    const statusColors = {
        wishlist: 'text-blue-500 bg-blue-500/10',
        playing: 'text-green-500 bg-green-500/10',
        completed: 'text-purple-500 bg-purple-500/10',
        abandoned: 'text-red-500 bg-red-500/10',
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="My Gaming Vault" />

            <div className="min-h-screen bg-gradient-to-br from-gaming-dark via-slate-900 to-gaming-dark text-white">
                {/* Header */}
                <div className="border-b border-white/10 bg-gaming-card/50 backdrop-blur-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className="flex items-center space-x-3 mb-2">
                                <Library className="w-8 h-8 text-primary-500" />
                                <h1 className="text-4xl font-bold">My Gaming Vault</h1>
                            </div>
                            <p className="text-gray-400">
                                Your personal collection of {entries.length} games
                            </p>
                        </motion.div>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
                        <StatCard
                            icon={Library}
                            label="Total Games"
                            value={stats.total_games}
                            color="primary"
                        />
                        <StatCard
                            icon={PlayCircle}
                            label="Playing"
                            value={stats.playing}
                            color="green"
                        />
                        <StatCard
                            icon={CheckCircle}
                            label="Completed"
                            value={stats.completed}
                            color="purple"
                        />
                        <StatCard
                            icon={BookmarkPlus}
                            label="Wishlist"
                            value={stats.wishlist}
                            color="blue"
                        />
                        <StatCard
                            icon={Clock}
                            label="Total Hours"
                            value={`${stats.total_hours}h`}
                            color="primary"
                        />
                        <StatCard
                            icon={Star}
                            label="Avg Rating"
                            value={stats.average_rating ? stats.average_rating.toFixed(1) : 'N/A'}
                            color="yellow"
                        />
                    </div>

                    {/* Filters & Sort */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col md:flex-row gap-4 mb-6"
                    >
                        {/* Status Filter */}
                        <div className="flex items-center space-x-2">
                            <Filter className="w-5 h-5 text-gray-400" />
                            <div className="flex flex-wrap gap-2">
                                <FilterButton
                                    active={filterStatus === 'all'}
                                    onClick={() => setFilterStatus('all')}
                                >
                                    All
                                </FilterButton>
                                <FilterButton
                                    active={filterStatus === 'wishlist'}
                                    onClick={() => setFilterStatus('wishlist')}
                                >
                                    Wishlist
                                </FilterButton>
                                <FilterButton
                                    active={filterStatus === 'playing'}
                                    onClick={() => setFilterStatus('playing')}
                                >
                                    Playing
                                </FilterButton>
                                <FilterButton
                                    active={filterStatus === 'completed'}
                                    onClick={() => setFilterStatus('completed')}
                                >
                                    Completed
                                </FilterButton>
                                <FilterButton
                                    active={filterStatus === 'abandoned'}
                                    onClick={() => setFilterStatus('abandoned')}
                                >
                                    Abandoned
                                </FilterButton>
                            </div>
                        </div>

                        {/* Sort */}
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="bg-gaming-card border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-500"
                        >
                            <option value="recent">Recently Added</option>
                            <option value="rating">Highest Rated</option>
                            <option value="hours">Most Played</option>
                            <option value="title">Title (A-Z)</option>
                        </select>
                    </motion.div>

                    {/* Empty State */}
                    {filteredEntries.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center py-20"
                        >
                            <Library className="w-20 h-20 text-gray-600 mx-auto mb-4" />
                            <h3 className="text-2xl font-bold mb-2">
                                {filterStatus === 'all' 
                                    ? 'Your vault is empty' 
                                    : `No ${filterStatus} games`
                                }
                            </h3>
                            <p className="text-gray-400 mb-6">
                                {filterStatus === 'all'
                                    ? 'Start building your collection by browsing games'
                                    : `Try a different filter to see your games`
                                }
                            </p>
                            {filterStatus === 'all' && (
                                <Link
                                    href="/games"
                                    className="inline-flex items-center space-x-2 px-6 py-3 bg-primary-500 hover:bg-primary-600 rounded-xl transition font-semibold"
                                >
                                    <span>Browse Games</span>
                                </Link>
                            )}
                        </motion.div>
                    ) : (
                        /* Games Grid */
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredEntries.map((entry, index) => (
                                <VaultEntryCard
                                    key={entry.id}
                                    entry={entry}
                                    index={index}
                                    statusIcons={statusIcons}
                                    statusColors={statusColors}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

function StatCard({ icon: Icon, label, value, color }) {
    const colorClasses = {
        primary: 'text-primary-500 bg-primary-500/10',
        green: 'text-green-500 bg-green-500/10',
        purple: 'text-purple-500 bg-purple-500/10',
        blue: 'text-blue-500 bg-blue-500/10',
        yellow: 'text-yellow-500 bg-yellow-500/10',
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            className="bg-gaming-card border border-white/10 rounded-xl p-4 hover:border-primary-500/30 transition"
        >
            <div className={`w-10 h-10 ${colorClasses[color]} rounded-lg flex items-center justify-center mb-3`}>
                <Icon className={`w-5 h-5 ${colorClasses[color].split(' ')[0]}`} />
            </div>
            <div className="text-2xl font-bold mb-1">{value}</div>
            <div className="text-sm text-gray-400">{label}</div>
        </motion.div>
    );
}

function FilterButton({ active, onClick, children }) {
    return (
        <button
            onClick={onClick}
            className={`px-4 py-2 rounded-lg transition font-medium ${
                active
                    ? 'bg-primary-500 text-white'
                    : 'bg-gaming-card border border-white/10 text-gray-400 hover:text-white hover:border-primary-500/30'
            }`}
        >
            {children}
        </button>
    );
}

function VaultEntryCard({ entry, index, statusIcons, statusColors }) {
    const StatusIcon = statusIcons[entry.status];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -8 }}
            className="group bg-gaming-card border border-white/10 rounded-xl overflow-hidden hover:border-primary-500/50 transition"
        >
            <Link href={`/games/${entry.game_id}`} className="block">
                {/* Thumbnail */}
                <div className="relative aspect-video overflow-hidden">
                    <img
                        src={entry.game_thumbnail}
                        alt={entry.game_title}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gaming-card via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
                    
                    {/* Status Badge */}
                    <div className="absolute top-3 right-3">
                        <div className={`flex items-center space-x-1 px-3 py-1 rounded-full ${statusColors[entry.status]}`}>
                            <StatusIcon className="w-4 h-4" />
                            <span className="text-xs font-semibold capitalize">{entry.status}</span>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="p-4">
                    <h3 className="text-lg font-bold mb-3 group-hover:text-primary-500 transition line-clamp-1">
                        {entry.game_title}
                    </h3>

                    {/* Stats */}
                    <div className="space-y-2 mb-4">
                        {entry.personal_rating && (
                            <div className="flex items-center space-x-2">
                                <Star className="w-4 h-4 text-yellow-500" />
                                <span className="text-sm text-gray-400">Rating:</span>
                                <span className="text-sm font-semibold">{entry.personal_rating}/10</span>
                            </div>
                        )}

                        {entry.hours_played !== null && entry.hours_played > 0 && (
                            <div className="flex items-center space-x-2">
                                <Clock className="w-4 h-4 text-blue-500" />
                                <span className="text-sm text-gray-400">Played:</span>
                                <span className="text-sm font-semibold">{entry.hours_played}h</span>
                            </div>
                        )}
                    </div>

                    {/* Notes Preview */}
                    {entry.personal_notes && (
                        <p className="text-sm text-gray-400 line-clamp-2 mb-4 border-t border-white/10 pt-3">
                            {entry.personal_notes}
                        </p>
                    )}

                    {/* Date Added */}
                    <div className="text-xs text-gray-500 pt-2 border-t border-white/10">
                        Added {new Date(entry.created_at).toLocaleDateString()}
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}