<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Cache;
use Exception;

class FreeToGameService
{
    private string $baseUrl = 'https://www.freetogame.com/api';
    private int $cacheTime = 3600; // 1 hour

    public function getAllGames(?string $platform = null, ?string $category = null)
    {
        $cacheKey = "games_{$platform}_{$category}";
        
        return Cache::remember($cacheKey, $this->cacheTime, function () use ($platform, $category) {
            try {
                $url = $this->baseUrl . '/games';
                $params = [];
                
                if ($platform) $params['platform'] = $platform;
                if ($category) $params['category'] = $category;
                
                $response = Http::timeout(10)->get($url, $params);
                
                if ($response->successful()) {
                    return $response->json();
                }
                
                return [];
            } catch (Exception $e) {
                \Log::error('FreeToGame API Error: ' . $e->getMessage());
                return [];
            }
        });
    }

    public function getGameById(int $id)
    {
        $cacheKey = "game_{$id}";
        
        return Cache::remember($cacheKey, $this->cacheTime, function () use ($id) {
            try {
                $response = Http::timeout(10)->get($this->baseUrl . '/game', [
                    'id' => $id
                ]);
                
                if ($response->successful()) {
                    return $response->json();
                }
                
                return null;
            } catch (Exception $e) {
                \Log::error('FreeToGame API Error: ' . $e->getMessage());
                return null;
            }
        });
    }

    public function getCategories()
    {
        return [
            'mmorpg', 'shooter', 'strategy', 'moba', 'racing', 
            'sports', 'social', 'sandbox', 'open-world', 'survival',
            'pvp', 'pve', 'pixel', 'voxel', 'zombie', 'turn-based',
            'first-person', 'third-person', 'top-down', 'tank',
            'space', 'sailing', 'side-scroller', 'superhero',
            'permadeath', 'card', 'battle-royale', 'mmo', 'mmofps',
            'mmotps', '3d', '2d', 'anime', 'fantasy', 'sci-fi',
            'fighting', 'action-rpg', 'action', 'military',
            'martial-arts', 'flight', 'low-spec', 'tower-defense', 'horror'
        ];
    }
}