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
        Schema::create('campaign_rolls', function (Blueprint $table) {
            $table->id();
            $table->foreignId('campaign_id')->constrained()->cascadeOnDelete();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('character_name')->nullable();
            $table->string('roll_label');
            $table->string('formula');
            $table->integer('total');
            $table->boolean('is_crit')->default(false);
            $table->boolean('is_fumble')->default(false);
            $table->boolean('is_private')->default(false);
            $table->timestamps();

            $table->index(['campaign_id', 'id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('campaign_rolls');
    }
};
