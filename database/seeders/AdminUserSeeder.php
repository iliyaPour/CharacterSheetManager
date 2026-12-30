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
                'password' => Hash::make('123456'),
                'is_admin' => true,
                'is_banned' => false,
            ]
        );
    }
}
