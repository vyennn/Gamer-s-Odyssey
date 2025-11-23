<?php

namespace App\Http\Controllers;

use App\Services\FreeToGameService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class GameController extends Controller
{
    public function __construct(
        private FreeToGameService $gameService
    ) {}

    public function index(Request $request)
    {
        $platform = $request->query('platform', 'pc');
        $category = $request->query('category');
        
        $games = $this->gameService->getAllGames($platform, $category);
        $categories = $this->gameService->getCategories();
        
        return Inertia::render('Games/Index', [
            'games' => $games,
            'categories' => $categories,
            'currentPlatform' => $platform,
            'currentCategory' => $category,
        ]);
    }

    public function show(int $id)
    {
        $game = $this->gameService->getGameById($id);
        
        if (!$game) {
            abort(404, 'Game not found');
        }
        
        // Check if user has this in vault
        $vaultEntry = null;
        if (auth()->check()) {
            $vaultEntry = auth()->user()->vaultEntries()
                ->where('game_id', $id)
                ->first();
        }
        
        return Inertia::render('Games/Show', [
            'game' => $game,
            'vaultEntry' => $vaultEntry,
        ]);
    }
}