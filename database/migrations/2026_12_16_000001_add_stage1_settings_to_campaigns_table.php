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
        Schema::table('campaigns', function (Blueprint $table) {
            $table->text('table_rules')->nullable()->after('description');
            $table->string('theme_color', 20)->default('amber')->after('table_rules');
            $table->boolean('is_locked')->default(false)->after('players_can_view_sheets');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('campaigns', function (Blueprint $table) {
            $table->dropColumn(['table_rules', 'theme_color', 'is_locked']);
        });
    }
};
