<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProfileSetting extends Model
{
    protected $fillable = [
        'full_name',
        'brand_name',
        'role_title',
        'role_title_en',
        'hero_headline',
        'hero_headline_en',
        'hero_description',
        'hero_description_en',
        'is_open_to_work',
        'open_to_work_text',
        'open_to_work_text_en',
        'specializations',
        'avatar_url',
        'cv_url',
        'github_url',
        'linkedin_url',
        'email',
    ];

    protected $casts = [
        'is_open_to_work' => 'boolean',
        'specializations' => 'array',
    ];
}
