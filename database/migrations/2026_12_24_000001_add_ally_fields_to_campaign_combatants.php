<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('campaign_combatants', function (Blueprint $table) {
            $table->string('role', 16)->default('monster')->after('monster_id');
            $table->foreignId('owner_sheet_id')
                ->nullable()
                ->after('role')
                ->constrained('character_sheets')
                ->nullOnDelete();
            $table->boolean('follow_owner_turn')->default(false)->after('is_hidden');
            $table->boolean('skip_turn')->default(false)->after('follow_owner_turn');
        });

        // Cleanly backfill existing combatant rows from is_monster
        DB::table('campaign_combatants')
            ->where('is_monster', false)
            ->update(['role' => 'player']);
        DB::table('campaign_combatants')
            ->where('is_monster', true)
            ->update(['role' => 'monster']);
    }

    public function down(): void
    {
        Schema::table('campaign_combatants', function (Blueprint $table) {
            $table->dropConstrainedForeignId('owner_sheet_id');
            $table->dropColumn(['role', 'follow_owner_turn', 'skip_turn']);
        });
    }
};
