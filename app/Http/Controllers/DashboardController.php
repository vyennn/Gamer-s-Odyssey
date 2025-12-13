<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();
        
        // Get all vault entries for the user
        $vaultEntries = $user->vaultEntries()->get();
        
        // Calculate stats
        $stats = [
            'total_games' => $vaultEntries->count(),
            'playing' => $vaultEntries->where('status', 'playing')->count(),
            'completed' => $vaultEntries->where('status', 'completed')->count(),
            'wishlist' => $vaultEntries->where('status', 'wishlist')->count(),
            'total_hours' => $vaultEntries->sum('hours_played'),
            'average_rating' => $vaultEntries->avg('personal_rating') ?? 0,
            'games_this_month' => $vaultEntries->where('created_at', '>=', Carbon::now()->startOfMonth())->count(),
            'completion_rate' => $vaultEntries->count() > 0 
                ? round(($vaultEntries->where('status', 'completed')->count() / $vaultEntries->count()) * 100) 
                : 0,
        ];
        
        // Get recent games (last 5 added)
        $recentGames = $vaultEntries->sortByDesc('created_at')->take(5)->map(function ($entry) {
            return [
                'id' => $entry->id,
                'game_id' => $entry->game_id,
                'title' => $entry->game_title,
                'thumbnail' => $entry->game_thumbnail,
                'status' => $entry->status,
                'created_at' => $entry->created_at,
            ];
        })->values();
        
        // Check achievements
        $achievements = [
            [
                'id' => 1,
                'name' => 'First Steps',
                'description' => 'Add your first game',
                'unlocked' => $stats['total_games'] > 0,
                'icon' => 'Gamepad2',
            ],
            [
                'id' => 2,
                'name' => 'Collector',
                'description' => 'Add 10 games to vault',
                'unlocked' => $stats['total_games'] >= 10,
                'icon' => 'Library',
            ],
            [
                'id' => 3,
                'name' => 'Critic',
                'description' => 'Rate 5 games',
                'unlocked' => $vaultEntries->whereNotNull('personal_rating')->count() >= 5,
                'icon' => 'Star',
            ],
            [
                'id' => 4,
                'name' => 'Completionist',
                'description' => 'Complete 5 games',
                'unlocked' => $stats['completed'] >= 5,
                'icon' => 'Trophy',
            ],
            [
                'id' => 5,
                'name' => 'Time Traveler',
                'description' => 'Log 100 hours of playtime',
                'unlocked' => $stats['total_hours'] >= 100,
                'icon' => 'Clock',
            ],
            [
                'id' => 6,
                'name' => 'Social Butterfly',
                'description' => 'Make 3 reviews public',
                'unlocked' => $vaultEntries->where('is_public', true)->count() >= 3,
                'icon' => 'Users',
            ],
        ];
        
        return Inertia::render('Dashboard', [
            'stats' => $stats,
            'recentGames' => $recentGames,
            'achievements' => $achievements,
        ]);
    }
}