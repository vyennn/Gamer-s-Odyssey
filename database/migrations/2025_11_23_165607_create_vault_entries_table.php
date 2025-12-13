<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('vault_entries', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('user_id');
            $table->integer('game_id');
            $table->string('game_title', 255);
            $table->string('game_thumbnail', 500)->nullable();
            $table->string('status', 50)->default('wishlist');
            $table->integer('personal_rating')->nullable();
            $table->integer('hours_played')->nullable();
            $table->text('personal_notes')->nullable();
            $table->text('tags')->nullable();
            $table->boolean('is_public')->default(0);
            $table->timestamps();
            
            // Foreign key
            $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade');
            
            // Unique constraint
            $table->unique(['user_id', 'game_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vault_entries');
    }
};