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
        Schema::create('profile_settings', function (Blueprint $table) {
            $table->id();
            $table->string('full_name');
            $table->string('brand_name')->nullable();
            $table->string('role_title');
            $table->string('hero_headline');
            $table->text('hero_description');
            $table->boolean('is_open_to_work')->default(true);
            $table->string('open_to_work_text')->default('Open to Work');
            $table->json('specializations')->nullable();
            $table->string('avatar_url')->nullable();
            $table->string('cv_url')->nullable();
            $table->string('github_url')->nullable();
            $table->string('linkedin_url')->nullable();
            $table->string('email')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('profile_settings');
    }
};
