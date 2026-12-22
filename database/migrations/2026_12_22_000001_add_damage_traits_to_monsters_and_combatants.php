<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('campaign_monsters', function (Blueprint $table) {
            $table->json('resistances')->nullable()->after('actions');
            $table->json('immunities')->nullable()->after('resistances');
            $table->json('vulnerabilities')->nullable()->after('immunities');
            $table->json('condition_immunities')->nullable()->after('vulnerabilities');
        });

        Schema::table('campaign_combatants', function (Blueprint $table) {
            $table->json('resistances')->nullable()->after('actions');
            $table->json('immunities')->nullable()->after('resistances');
            $table->json('vulnerabilities')->nullable()->after('immunities');
            $table->json('condition_immunities')->nullable()->after('vulnerabilities');
        });
    }

    public function down(): void
    {
        Schema::table('campaign_monsters', function (Blueprint $table) {
            $table->dropColumn(['resistances', 'immunities', 'vulnerabilities', 'condition_immunities']);
        });

        Schema::table('campaign_combatants', function (Blueprint $table) {
            $table->dropColumn(['resistances', 'immunities', 'vulnerabilities', 'condition_immunities']);
        });
    }
};
