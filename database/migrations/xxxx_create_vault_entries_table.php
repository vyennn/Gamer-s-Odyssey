<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('vault_entries', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->integer('game_id'); // From API
            $table->string('game_title');
            $table->string('game_thumbnail')->nullable();
            $table->enum('status', ['wishlist', 'playing', 'completed', 'abandoned'])->default('wishlist');
            $table->integer('personal_rating')->nullable(); // 1-10
            $table->integer('hours_played')->nullable();
            $table->text('personal_notes')->nullable();
            $table->json('tags')->nullable();
            $table->boolean('is_public')->default(false);
            $table->timestamps();
            
            // Prevent duplicate entries for same user+game
            $table->unique(['user_id', 'game_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('vault_entries');
    }
};