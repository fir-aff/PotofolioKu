<?php

namespace Database\Seeders;

use App\Models\ProfileSetting;
use Illuminate\Database\Seeder;

class ProfileSettingSeeder extends Seeder
{
    /**
     * Seed the default profile setting without modifying other tables.
     */
    public function run(): void
    {
        if (ProfileSetting::query()->exists()) {
            return;
        }

        ProfileSetting::create([
            'full_name' => 'Fizi',
            'brand_name' => 'Portfolio.CMS',
            'role_title' => 'Senior Fullstack Developer',
            'hero_headline' => 'Merancang Produk Digital Cepat, Aman & Modern',
            'hero_description' => 'Membangun aplikasi web performa tinggi yang skalabel, aman, dan indah secara visual dengan arsitektur modern Headless CMS, API yang terstruktur, serta pengalaman antarmuka yang responsif.',
            'is_open_to_work' => true,
            'open_to_work_text' => 'Open to Work',
            'specializations' => [
                'Web Development',
                'Cybersecurity',
                'UI/UX Design',
                'Networking',
            ],
            'avatar_url' => null,
            'cv_url' => null,
            'github_url' => 'https://github.com',
            'linkedin_url' => 'https://linkedin.com',
            'email' => 'hello@portfolio.com',
        ]);
    }
}
