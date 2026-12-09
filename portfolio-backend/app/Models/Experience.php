<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Experience extends Model
{
    //use HasFactory;
    protected $fillable = [
        'title_role',
        'title_role_en',
        'company_organization',
        'start_date',
        'end_date',
        'description',
        'description_en',
        'type',
        'experience_type_id',
    ];

    public function experienceType(): BelongsTo
    {
        return $this->belongsTo(ExperienceType::class);
    }
}
