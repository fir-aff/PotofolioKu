<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Experience extends Model
{
    //use HasFactory;
    protected $guarded = [];

    public function experienceType(): BelongsTo
    {
        return $this->belongsTo(ExperienceType::class);
    }
}
