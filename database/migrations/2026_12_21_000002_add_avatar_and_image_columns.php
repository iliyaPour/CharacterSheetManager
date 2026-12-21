<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('character_sheets', function (Blueprint $table) {
            $table->string('avatar_path')->nullable()->after('level');
        });

        Schema::table('campaign_monsters', function (Blueprint $table) {
            $table->string('image_path')->nullable()->after('notes');
        });

        Schema::table('campaign_combatants', function (Blueprint $table) {
            $table->string('avatar_url')->nullable()->after('notes');
        });
    }

    public function down(): void
    {
        Schema::table('character_sheets', function (Blueprint $table) {
            $table->dropColumn('avatar_path');
        });

        Schema::table('campaign_monsters', function (Blueprint $table) {
            $table->dropColumn('image_path');
        });

        Schema::table('campaign_combatants', function (Blueprint $table) {
            $table->dropColumn('avatar_url');
        });
    }
};
