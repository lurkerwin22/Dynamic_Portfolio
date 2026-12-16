<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('skills', function (Blueprint $table) {
            $table->string('level')->default('beginner')->after('name');
        });

        Schema::create('certificates', function (Blueprint $table) {
            $table->id();
            $table->string('title', 180);
            $table->string('issuer', 150);
            $table->date('issued_at')->nullable();
            $table->string('credential_url')->nullable();
            $table->string('image_path')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('certificates');
        Schema::table('skills', function (Blueprint $table) {
            $table->dropColumn('level');
        });
    }
};
