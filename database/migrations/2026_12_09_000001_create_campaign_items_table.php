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
        Schema::create('campaign_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('campaign_id')->constrained()->cascadeOnDelete();
            $table->string('name');
            $table->string('name_fa')->nullable();
            $table->string('type')->default('weapon');
            $table->string('damage_dice')->nullable();
            $table->string('damage_type')->nullable();
            $table->string('attack_stat')->default('str');
            $table->integer('magic_bonus')->default(0);
            $table->integer('ac_bonus')->default(0);
            $table->json('properties')->nullable();
            $table->text('description')->nullable();
            $table->text('description_fa')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('campaign_items');
    }
};
