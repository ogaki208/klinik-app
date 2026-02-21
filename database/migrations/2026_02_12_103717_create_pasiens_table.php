<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pasiens', function (Blueprint $table) {
            $table->id();
            $table->string('nomor_pasien')->nullable();
            $table->string('nama_lengkap');
            $table->text('alamat')->nullable();
            $table->string('nomor_telepon')->nullable();
            $table->string('jenis_kelamin')->nullable(); // ✅ Hapus array, gunakan string biasa
            $table->date('tanggal_lahir')->nullable();
            $table->string('golongan_darah', 5)->nullable(); // ✅ Tambah length 5
            $table->string('pekerjaan')->nullable();
            $table->string('nomor_ktp', 16)->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pasiens');
    }
};