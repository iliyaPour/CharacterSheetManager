<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use App\Models\CharacterSheet;
use App\Policies\CharacterSheetPolicy;
use Illuminate\Support\Facades\Gate;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Gate::policy(CharacterSheet::class, CharacterSheetPolicy::class);
    }
}
