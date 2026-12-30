<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        User::firstOrCreate(
            ['email' => 'admin@rollforge.local'],
            [
                'name' => 'Admin',
                // ⚠️ TODO PRODUCTION: CHANGE THIS DEFAULT ADMIN PASSWORD ('1234') IMMEDIATELY BEFORE GOING LIVE!
                'password' => Hash::make('1234'),
                'is_admin' => true,
                'is_banned' => false,
            ]
        );
    }
}
