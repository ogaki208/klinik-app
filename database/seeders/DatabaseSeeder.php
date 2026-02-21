<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Pasien; // Tambahkan import model Pasien
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash; // Tambahkan import Hash

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();
        
        User::create([ // Gunakan User (huruf kapital) dan array []
            'name' => env('USER_NAME', 'dokterkanade'),
            'email' => env('USER_EMAIL', 'kanade@dokter.com'),
            'password' => Hash::make(env('USER_PASSWORD', 'kanade12')),
        ]);
        
        Pasien::factory()->count(50)->create(); // Gunakan Pasien (huruf kapital)
    }
}