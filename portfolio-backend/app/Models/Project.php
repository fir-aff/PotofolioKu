<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Project extends Model
{
    // use HasFactory;
    protected $fillable = [
        'title',
        'title_en',
        'slug',
        'category',
        'project_category_id',
        'short_description',
        'short_description_en',
        'content',
        'content_en',
        'image_url',
        'github_url',
        'live_url',
        'is_featured',
    ];

    public function projectCategory(): BelongsTo
    {
        return $this->belongsTo(ProjectCategory::class);
    }
}
