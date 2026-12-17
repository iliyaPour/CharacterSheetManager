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
            $table->boolean('lock_sheet_stats')->default(false)->after('is_locked');
            $table->unsignedTinyInteger('min_level')->default(1)->after('lock_sheet_stats');
            $table->unsignedTinyInteger('max_level')->default(20)->after('min_level');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('campaigns', function (Blueprint $table) {
            $table->dropColumn(['lock_sheet_stats', 'min_level', 'max_level']);
        });
    }
};
