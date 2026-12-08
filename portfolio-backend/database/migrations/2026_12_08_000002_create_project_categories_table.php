<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('project_categories', function (Blueprint $table) {
            $table->id();
            $table->string('name')->unique();
            $table->timestamps();
        });

        $now = now();
        $defaults = [
            'Web Development',
            'Cybersecurity',
            'UI/UX Design',
            'Networking',
        ];

        foreach ($defaults as $name) {
            DB::table('project_categories')->insert([
                'name' => $name,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }

        // Preserve any custom category values already stored in projects
        $existingCategories = DB::table('projects')
            ->select('category')
            ->distinct()
            ->pluck('category')
            ->filter();

        foreach ($existingCategories as $categoryName) {
            if (! in_array($categoryName, $defaults, true)) {
                DB::table('project_categories')->insert([
                    'name' => $categoryName,
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);
            }
        }

        Schema::table('projects', function (Blueprint $table) {
            $table->foreignId('project_category_id')
                ->nullable()
                ->after('category')
                ->constrained('project_categories')
                ->nullOnDelete();
            $table->string('category')->nullable()->change();
        });

        $categoryMap = DB::table('project_categories')->pluck('id', 'name');
        foreach ($categoryMap as $name => $id) {
            DB::table('projects')
                ->where('category', $name)
                ->update(['project_category_id' => $id]);
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->dropConstrainedForeignId('project_category_id');
        });

        Schema::dropIfExists('project_categories');
    }
};
