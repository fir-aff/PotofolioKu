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
        Schema::table('profile_settings', function (Blueprint $table) {
            $table->string('role_title_en')->nullable()->after('role_title');
            $table->string('hero_headline_en')->nullable()->after('hero_headline');
            $table->text('hero_description_en')->nullable()->after('hero_description');
            $table->string('open_to_work_text_en')->nullable()->after('open_to_work_text');
        });

        Schema::table('projects', function (Blueprint $table) {
            $table->string('title_en')->nullable()->after('title');
            $table->text('short_description_en')->nullable()->after('short_description');
            $table->longText('content_en')->nullable()->after('content');
        });

        Schema::table('experiences', function (Blueprint $table) {
            $table->string('title_role_en')->nullable()->after('title_role');
            $table->text('description_en')->nullable()->after('description');
        });

        Schema::table('achievements', function (Blueprint $table) {
            $table->string('title_en')->nullable()->after('title');
            $table->string('issuer_en')->nullable()->after('issuer');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('profile_settings', function (Blueprint $table) {
            $table->dropColumn([
                'role_title_en',
                'hero_headline_en',
                'hero_description_en',
                'open_to_work_text_en',
            ]);
        });

        Schema::table('projects', function (Blueprint $table) {
            $table->dropColumn([
                'title_en',
                'short_description_en',
                'content_en',
            ]);
        });

        Schema::table('experiences', function (Blueprint $table) {
            $table->dropColumn([
                'title_role_en',
                'description_en',
            ]);
        });

        Schema::table('achievements', function (Blueprint $table) {
            $table->dropColumn([
                'title_en',
                'issuer_en',
            ]);
        });
    }
};
