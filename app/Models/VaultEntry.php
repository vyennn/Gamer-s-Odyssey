<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class VaultEntry extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'game_id',
        'game_title',
        'game_thumbnail',
        'status',
        'personal_rating',
        'hours_played',
        'personal_notes',
        'tags',
        'is_public'
    ];

    protected $casts = [
        'tags' => 'array',
        'is_public' => 'boolean',
        'game_id' => 'integer',
        'personal_rating' => 'integer',
        'hours_played' => 'integer',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}