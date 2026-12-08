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
        Schema::create('experience_types', function (Blueprint $table) {
            $table->id();
            $table->string('name')->unique();
            $table->string('color')->default('blue');
            $table->timestamps();
        });

        $now = now();
        $defaults = [
            'Pekerjaan' => 'emerald',
            'Asisten Lab' => 'purple',
            'Organisasi' => 'blue',
        ];

        foreach ($defaults as $name => $color) {
            DB::table('experience_types')->insert([
                'name' => $name,
                'color' => $color,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }

        // Preserve any custom type values already stored in experiences
        $existingTypes = DB::table('experiences')
            ->select('type')
            ->distinct()
            ->pluck('type')
            ->filter();

        foreach ($existingTypes as $typeName) {
            if (! array_key_exists($typeName, $defaults)) {
                DB::table('experience_types')->insert([
                    'name' => $typeName,
                    'color' => 'blue',
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);
            }
        }

        Schema::table('experiences', function (Blueprint $table) {
            $table->foreignId('experience_type_id')
                ->nullable()
                ->after('type')
                ->constrained('experience_types')
                ->nullOnDelete();
            $table->string('type')->nullable()->change();
        });

        $typeMap = DB::table('experience_types')->pluck('id', 'name');
        foreach ($typeMap as $name => $id) {
            DB::table('experiences')
                ->where('type', $name)
                ->update(['experience_type_id' => $id]);
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('experiences', function (Blueprint $table) {
            $table->dropConstrainedForeignId('experience_type_id');
        });

        Schema::dropIfExists('experience_types');
    }
};
