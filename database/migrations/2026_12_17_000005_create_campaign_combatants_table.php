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
        Schema::create('campaign_combatants', function (Blueprint $table) {
            $table->id();
            $table->foreignId('combat_id')->constrained('campaign_combats')->cascadeOnDelete();
            $table->foreignId('character_sheet_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('monster_id')->nullable()->constrained('campaign_monsters')->nullOnDelete();
            $table->string('name');
            $table->boolean('is_monster')->default(false);
            $table->boolean('is_boss')->default(false);
            $table->integer('initiative')->default(0);
            $table->integer('hp_current')->default(0);
            $table->integer('hp_max')->default(10);
            $table->integer('ac')->default(10);
            $table->json('actions')->nullable();
            $table->boolean('is_hidden')->default(false);
            $table->timestamps();

            $table->index(['combat_id', 'initiative']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('campaign_combatants');
    }
};
