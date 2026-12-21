<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('campaign_combatants', function (Blueprint $table) {
            $table->boolean('action_used')->default(false)->after('is_hidden');
            $table->boolean('bonus_used')->default(false)->after('action_used');
            $table->boolean('reaction_used')->default(false)->after('bonus_used');
            $table->boolean('movement_used')->default(false)->after('reaction_used');
        });
    }

    public function down(): void
    {
        Schema::table('campaign_combatants', function (Blueprint $table) {
            $table->dropColumn(['action_used', 'bonus_used', 'reaction_used', 'movement_used']);
        });
    }
};
