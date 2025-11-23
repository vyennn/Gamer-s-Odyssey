import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Search, Filter, Grid, List, Star, ExternalLink, Plus } from 'lucide-react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import GuestLayout from '@/Layouts/GuestLayout';

export default function GamesIndex({ auth, games, categories, currentPlatform, currentCategory }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
    const [selectedPlatform, setSelectedPlatform] = useState(currentPlatform || 'all');
    const [selectedCategory, setSelectedCategory] = useState(currentCategory || 'all');

    // Filter games based on search query
    const filteredGames = games.filter(game => 
        game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        game.short_description?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleFilterChange = (platform, category) => {
        const params = {};
        if (platform && platform !== 'all') params.platform = platform;
        if (category && category !== 'all') params.category = category;
        
        router.get('/games', params, { preserveState: true });
    };

    const Layout = auth.user ? AuthenticatedLayout : GuestLayout;

    return (
        <Layout>
            <Head title="Browse Games" />

            <div className="min-h-screen bg-gradient-to-br from-gaming-dark via-slate-900 to-gaming-dark text-white">
                {/* Header Section */}
                <div className="border-b border-white/10 bg-gaming-card/50 backdrop-blur-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <h1 className="text-4xl font-bold mb-2">
                                Discover Free Games
                            </h1>
                            <p className="text-gray-400">
                                Browse through {games.length} amazing free-to-play games
                            </p>
                        </motion.div>

                        {/* Search Bar */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="mt-6"
                        >
                            <div className="relative">
                                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search games..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-gaming-card border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 transition"
                                />
                            </div>
                        </motion.div>

                        {/* Filters */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="mt-6 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between"
                        >
                            <div className="flex flex-wrap gap-4">
                                {/* Platform Filter */}
                                <div className="flex items-center space-x-2">
                                    <Filter className="w-5 h-5 text-gray-400" />
                                    <select
                                        value={selectedPlatform}
                                        onChange={(e) => {
                                            setSelectedPlatform(e.target.value);
                                            handleFilterChange(e.target.value, selectedCategory);
                                        }}
                                        className="bg-gaming-card border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-500 transition"
                                    >
                                        <option value="all">All Platforms</option>
                                        <option value="pc">PC (Windows)</option>
                                        <option value="browser">Web Browser</option>
                                    </select>
                                </div>

                                {/* Category Filter */}
                                <select
                                    value={selectedCategory}
                                    onChange={(e) => {
                                        setSelectedCategory(e.target.value);
                                        handleFilterChange(selectedPlatform, e.target.value);
                                    }}
                                    className="bg-gaming-card border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-500 transition"
                                >
                                    <option value="all">All Genres</option>
                                    {categories.slice(0, 20).map(cat => (
                                        <option key={cat} value={cat}>
                                            {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* View Mode Toggle */}
                            <div className="flex items-center space-x-2 bg-gaming-card border border-white/10 rounded-lg p-1">
                                <button
                                    onClick={() => setViewMode('grid')}
                                    className={`p-2 rounded ${viewMode === 'grid' ? 'bg-primary-500' : 'hover:bg-white/5'} transition`}
                                >
                                    <Grid className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={() => setViewMode('list')}
                                    className={`p-2 rounded ${viewMode === 'list' ? 'bg-primary-500' : 'hover:bg-white/5'} transition`}
                                >
                                    <List className="w-5 h-5" />
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Games Grid/List */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {filteredGames.length === 0 ? (
                        <div className="text-center py-20">
                            <p className="text-gray-400 text-xl">No games found matching your search.</p>
                        </div>
                    ) : (
                        <div className={viewMode === 'grid' 
                            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" 
                            : "space-y-4"
                        }>
                            {filteredGames.map((game, index) => (
                                <GameCard 
                                    key={game.id} 
                                    game={game} 
                                    index={index}
                                    viewMode={viewMode}
                                    isAuthenticated={!!auth.user}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
}

function GameCard({ game, index, viewMode, isAuthenticated }) {
    if (viewMode === 'list') {
        return (
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.02 }}
                whileHover={{ scale: 1.02 }}
                className="bg-gaming-card border border-white/10 rounded-xl p-4 hover:border-primary-500/50 transition"
            >
                <div className="flex gap-4">
                    <img
                        src={game.thumbnail}
                        alt={game.title}
                        className="w-32 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                        <h3 className="text-lg font-bold mb-1">{game.title}</h3>
                        <p className="text-sm text-gray-400 mb-2 line-clamp-2">
                            {game.short_description}
                        </p>
                        <div className="flex items-center gap-2">
                            <span className="px-2 py-1 bg-primary-500/20 text-primary-400 text-xs rounded">
                                {game.genre}
                            </span>
                            <span className="px-2 py-1 bg-white/5 text-gray-400 text-xs rounded">
                                {game.platform}
                            </span>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <Link
                            href={`/games/${game.id}`}
                            className="px-4 py-2 bg-primary-500 hover:bg-primary-600 rounded-lg transition text-sm font-semibold whitespace-nowrap"
                        >
                            View Details
                        </Link>
                    </div>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -8 }}
            className="group bg-gaming-card border border-white/10 rounded-xl overflow-hidden hover:border-primary-500/50 transition"
        >
            <Link href={`/games/${game.id}`}>
                <div className="relative aspect-video overflow-hidden">
                    <img
                        src={game.thumbnail}
                        alt={game.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gaming-card via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
                    <div className="absolute top-3 right-3">
                        <span className="px-3 py-1 bg-primary-500 text-white text-xs font-semibold rounded-full">
                            Free
                        </span>
                    </div>
                </div>

                <div className="p-4">
                    <h3 className="text-lg font-bold mb-2 group-hover:text-primary-500 transition line-clamp-1">
                        {game.title}
                    </h3>
                    
                    <p className="text-sm text-gray-400 mb-3 line-clamp-2">
                        {game.short_description}
                    </p>

                    <div className="flex items-center justify-between">
                        <div className="flex gap-2">
                            <span className="px-2 py-1 bg-primary-500/20 text-primary-400 text-xs rounded">
                                {game.genre}
                            </span>
                            <span className="px-2 py-1 bg-white/5 text-gray-400 text-xs rounded">
                                {game.platform}
                            </span>
                        </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/10">
                        <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500">
                                by {game.publisher}
                            </span>
                            <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-primary-500 transition" />
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}