import { useState } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { 
    ArrowLeft, ExternalLink, Calendar, Monitor, Tag, 
    Star, Plus, Edit, Trash2, Check, BookmarkPlus 
} from 'lucide-react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import GuestLayout from '@/Layouts/GuestLayout';

export default function GameShow({ auth, game, vaultEntry }) {
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);

    const Layout = auth.user ? AuthenticatedLayout : GuestLayout;

    return (
        <Layout>
            <Head title={game.title} />

            <div className="min-h-screen bg-gradient-to-br from-gaming-dark via-slate-900 to-gaming-dark text-white">
                {/* Hero Section */}
                <div className="relative h-[60vh] overflow-hidden">
                    {/* Background Image */}
                    <div className="absolute inset-0">
                        <img
                            src={game.thumbnail}
                            alt={game.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gaming-dark via-gaming-dark/80 to-transparent" />
                    </div>

                    {/* Content */}
                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-end pb-12">
                        <Link
                            href="/games"
                            className="inline-flex items-center space-x-2 text-gray-300 hover:text-white transition mb-8"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            <span>Back to Games</span>
                        </Link>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className="flex items-start gap-2 mb-4">
                                <span className="px-3 py-1 bg-gaming-green text-white text-sm font-semibold rounded-full">
                                    Free to Play
                                </span>
                                <span className="px-3 py-1 bg-primary-500/20 text-primary-400 text-sm font-semibold rounded-full">
                                    {game.genre}
                                </span>
                            </div>

                            <h1 className="text-5xl md:text-6xl font-bold mb-4">
                                {game.title}
                            </h1>

                            <p className="text-xl text-gray-300 max-w-3xl mb-6">
                                {game.short_description}
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <a
                                    href={game.game_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center space-x-2 px-6 py-3 bg-primary-500 hover:bg-primary-600 rounded-xl transition font-semibold"
                                >
                                    <span>Play Now</span>
                                    <ExternalLink className="w-5 h-5" />
                                </a>

                                {auth.user && !vaultEntry && (
                                    <button
                                        onClick={() => setShowAddModal(true)}
                                        className="inline-flex items-center space-x-2 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl transition font-semibold"
                                    >
                                        <Plus className="w-5 h-5" />
                                        <span>Add to Vault</span>
                                    </button>
                                )}

                                {auth.user && vaultEntry && (
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => setShowEditModal(true)}
                                            className="inline-flex items-center space-x-2 px-6 py-3 bg-secondary-500 hover:bg-secondary-600 rounded-xl transition font-semibold"
                                        >
                                            <Edit className="w-5 h-5" />
                                            <span>Edit Vault Entry</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Left Column - Main Info */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* About */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="bg-gaming-card border border-white/10 rounded-xl p-6"
                            >
                                <h2 className="text-2xl font-bold mb-4">About This Game</h2>
                                <p className="text-gray-300 leading-relaxed">
                                    {game.description}
                                </p>
                            </motion.div>

                            {/* Screenshots */}
                            {game.screenshots && game.screenshots.length > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="bg-gaming-card border border-white/10 rounded-xl p-6"
                                >
                                    <h2 className="text-2xl font-bold mb-4">Screenshots</h2>
                                    <div className="grid grid-cols-2 gap-4">
                                        {game.screenshots.map((screenshot, index) => (
                                            <img
                                                key={index}
                                                src={screenshot.image}
                                                alt={`Screenshot ${index + 1}`}
                                                className="w-full rounded-lg hover:scale-105 transition cursor-pointer"
                                            />
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {/* System Requirements */}
                            {game.minimum_system_requirements && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="bg-gaming-card border border-white/10 rounded-xl p-6"
                                >
                                    <h2 className="text-2xl font-bold mb-4">System Requirements</h2>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        {Object.entries(game.minimum_system_requirements).map(([key, value]) => (
                                            <div key={key} className="flex flex-col">
                                                <span className="text-sm text-gray-400 mb-1">
                                                    {key.replace(/_/g, ' ').toUpperCase()}
                                                </span>
                                                <span className="text-white">{value}</span>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </div>

                        {/* Right Column - Sidebar */}
                        <div className="space-y-6">
                            {/* Game Info Card */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 }}
                                className="bg-gaming-card border border-white/10 rounded-xl p-6"
                            >
                                <h3 className="text-xl font-bold mb-4">Game Information</h3>
                                <div className="space-y-4">
                                    <div className="flex items-start space-x-3">
                                        <Tag className="w-5 h-5 text-primary-500 mt-0.5" />
                                        <div>
                                            <p className="text-sm text-gray-400">Genre</p>
                                            <p className="font-semibold">{game.genre}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-3">
                                        <Monitor className="w-5 h-5 text-primary-500 mt-0.5" />
                                        <div>
                                            <p className="text-sm text-gray-400">Platform</p>
                                            <p className="font-semibold">{game.platform}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-3">
                                        <Calendar className="w-5 h-5 text-primary-500 mt-0.5" />
                                        <div>
                                            <p className="text-sm text-gray-400">Release Date</p>
                                            <p className="font-semibold">{game.release_date}</p>
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t border-white/10">
                                        <p className="text-sm text-gray-400 mb-1">Developer</p>
                                        <p className="font-semibold">{game.developer}</p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-400 mb-1">Publisher</p>
                                        <p className="font-semibold">{game.publisher}</p>
                                    </div>
                                </div>
                            </motion.div>

                            {/* User's Vault Entry (if exists) */}
                            {vaultEntry && (
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="bg-gradient-to-br from-primary-500/20 to-secondary-500/20 border border-primary-500/30 rounded-xl p-6"
                                >
                                    <div className="flex items-center space-x-2 mb-4">
                                        <BookmarkPlus className="w-5 h-5 text-primary-500" />
                                        <h3 className="text-xl font-bold">In Your Vault</h3>
                                    </div>
                                    
                                    <div className="space-y-3">
                                        <div>
                                            <p className="text-sm text-gray-400">Status</p>
                                            <p className="font-semibold capitalize">{vaultEntry.status}</p>
                                        </div>

                                        {vaultEntry.personal_rating && (
                                            <div>
                                                <p className="text-sm text-gray-400">Your Rating</p>
                                                <div className="flex items-center space-x-1">
                                                    {[...Array(10)].map((_, i) => (
                                                        <Star
                                                            key={i}
                                                            className={`w-4 h-4 ${
                                                                i < vaultEntry.personal_rating
                                                                    ? 'text-yellow-500 fill-current'
                                                                    : 'text-gray-600'
                                                            }`}
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {vaultEntry.hours_played !== null && (
                                            <div>
                                                <p className="text-sm text-gray-400">Hours Played</p>
                                                <p className="font-semibold">{vaultEntry.hours_played}h</p>
                                            </div>
                                        )}

                                        {vaultEntry.personal_notes && (
                                            <div>
                                                <p className="text-sm text-gray-400">Your Notes</p>
                                                <p className="text-gray-300 text-sm mt-1">{vaultEntry.personal_notes}</p>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Add to Vault Modal */}
            {showAddModal && (
                <AddToVaultModal
                    game={game}
                    onClose={() => setShowAddModal(false)}
                />
            )}

            {/* Edit Vault Entry Modal */}
            {showEditModal && vaultEntry && (
                <EditVaultModal
                    vaultEntry={vaultEntry}
                    onClose={() => setShowEditModal(false)}
                />
            )}
        </Layout>
    );
}

function AddToVaultModal({ game, onClose }) {
    const { data, setData, post, processing } = useForm({
        game_id: game.id,
        game_title: game.title,
        game_thumbnail: game.thumbnail,
        status: 'wishlist',
        personal_rating: null,
        hours_played: null,
        personal_notes: '',
        is_public: false,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/vault', {
            onSuccess: () => onClose(),
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gaming-card border border-white/10 rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto"
            >
                <h2 className="text-2xl font-bold mb-4">Add to Vault</h2>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Status</label>
                        <select
                            value={data.status}
                            onChange={e => setData('status', e.target.value)}
                            className="w-full bg-gaming-dark border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-500"
                        >
                            <option value="wishlist">Wishlist</option>
                            <option value="playing">Playing</option>
                            <option value="completed">Completed</option>
                            <option value="abandoned">Abandoned</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Rating (1-10)</label>
                        <input
                            type="number"
                            min="1"
                            max="10"
                            value={data.personal_rating || ''}
                            onChange={e => setData('personal_rating', e.target.value ? parseInt(e.target.value) : null)}
                            className="w-full bg-gaming-dark border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-500"
                            placeholder="Optional"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Hours Played</label>
                        <input
                            type="number"
                            min="0"
                            value={data.hours_played || ''}
                            onChange={e => setData('hours_played', e.target.value ? parseInt(e.target.value) : null)}
                            className="w-full bg-gaming-dark border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-500"
                            placeholder="Optional"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Personal Notes</label>
                        <textarea
                            value={data.personal_notes}
                            onChange={e => setData('personal_notes', e.target.value)}
                            rows="3"
                            className="w-full bg-gaming-dark border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-500"
                            placeholder="Your thoughts about this game..."
                        />
                    </div>

                    <div className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            id="is_public"
                            checked={data.is_public}
                            onChange={e => setData('is_public', e.target.checked)}
                            className="rounded"
                        />
                        <label htmlFor="is_public" className="text-sm">Make this public</label>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button
                            type="submit"
                            disabled={processing}
                            className="flex-1 px-4 py-2 bg-primary-500 hover:bg-primary-600 rounded-lg transition font-semibold disabled:opacity-50"
                        >
                            Add to Vault
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition font-semibold"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
}

function EditVaultModal({ vaultEntry, onClose }) {
    const { data, setData, patch, processing, delete: destroy } = useForm({
        status: vaultEntry.status,
        personal_rating: vaultEntry.personal_rating,
        hours_played: vaultEntry.hours_played,
        personal_notes: vaultEntry.personal_notes || '',
        is_public: vaultEntry.is_public,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        patch(`/vault/${vaultEntry.id}`, {
            onSuccess: () => onClose(),
        });
    };

    const handleDelete = () => {
        if (confirm('Are you sure you want to remove this from your vault?')) {
            destroy(`/vault/${vaultEntry.id}`, {
                onSuccess: () => onClose(),
            });
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gaming-card border border-white/10 rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto"
            >
                <h2 className="text-2xl font-bold mb-4">Edit Vault Entry</h2>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Status</label>
                        <select
                            value={data.status}
                            onChange={e => setData('status', e.target.value)}
                            className="w-full bg-gaming-dark border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-500"
                        >
                            <option value="wishlist">Wishlist</option>
                            <option value="playing">Playing</option>
                            <option value="completed">Completed</option>
                            <option value="abandoned">Abandoned</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Rating (1-10)</label>
                        <input
                            type="number"
                            min="1"
                            max="10"
                            value={data.personal_rating || ''}
                            onChange={e => setData('personal_rating', e.target.value ? parseInt(e.target.value) : null)}
                            className="w-full bg-gaming-dark border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Hours Played</label>
                        <input
                            type="number"
                            min="0"
                            value={data.hours_played || ''}
                            onChange={e => setData('hours_played', e.target.value ? parseInt(e.target.value) : null)}
                            className="w-full bg-gaming-dark border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Personal Notes</label>
                        <textarea
                            value={data.personal_notes}
                            onChange={e => setData('personal_notes', e.target.value)}
                            rows="3"
                            className="w-full bg-gaming-dark border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-500"
                        />
                    </div>

                    <div className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            id="is_public"
                            checked={data.is_public}
                            onChange={e => setData('is_public', e.target.checked)}
                            className="rounded"
                        />
                        <label htmlFor="is_public" className="text-sm">Make this public</label>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button
                            type="submit"
                            disabled={processing}
                            className="flex-1 px-4 py-2 bg-primary-500 hover:bg-primary-600 rounded-lg transition font-semibold"
                        >
                            Save Changes
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition font-semibold"
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            onClick={handleDelete}
                            className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg transition"
                        >
                            <Trash2 className="w-5 h-5" />
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
}