<?php

namespace App\Http\Controllers;

use App\Models\VaultEntry;
use Illuminate\Http\Request;
use Inertia\Inertia;

class VaultController extends Controller
{
    public function index()
    {
        $entries = auth()->user()->vaultEntries()
            ->latest()
            ->get();
        
        // Calculate statistics
        $stats = [
            'total_games' => $entries->count(),
            'completed' => $entries->where('status', 'completed')->count(),
            'playing' => $entries->where('status', 'playing')->count(),
            'wishlist' => $entries->where('status', 'wishlist')->count(),
            'total_hours' => $entries->sum('hours_played'),
            'average_rating' => $entries->avg('personal_rating'),
        ];
        
        return Inertia::render('Vault/Index', [
            'entries' => $entries,
            'stats' => $stats,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'game_id' => 'required|integer',
            'game_title' => 'required|string|max:255',
            'game_thumbnail' => 'nullable|string',
            'status' => 'required|in:wishlist,playing,completed,abandoned',
            'personal_rating' => 'nullable|integer|min:1|max:10',
            'hours_played' => 'nullable|integer|min:0',
            'personal_notes' => 'nullable|string',
            'tags' => 'nullable|array',
            'is_public' => 'boolean',
        ]);

        $entry = auth()->user()->vaultEntries()->create($validated);

        return redirect()->back()->with('success', 'Game added to your vault!');
    }

    public function update(Request $request, VaultEntry $vaultEntry)
    {
        // Ensure user owns this entry
        if ($vaultEntry->user_id !== auth()->id()) {
            abort(403);
        }

        $validated = $request->validate([
            'status' => 'sometimes|in:wishlist,playing,completed,abandoned',
            'personal_rating' => 'nullable|integer|min:1|max:10',
            'hours_played' => 'nullable|integer|min:0',
            'personal_notes' => 'nullable|string',
            'tags' => 'nullable|array',
            'is_public' => 'boolean',
        ]);

        $vaultEntry->update($validated);

        return redirect()->back()->with('success', 'Vault entry updated!');
    }

    public function destroy(VaultEntry $vaultEntry)
    {
        // Ensure user owns this entry
        if ($vaultEntry->user_id !== auth()->id()) {
            abort(403);
        }

        $vaultEntry->delete();

        return redirect()->back()->with('success', 'Game removed from vault!');
    }
}