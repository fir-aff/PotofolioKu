<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProfileSetting extends Model
{
    protected $guarded = [];

    protected $casts = [
        'is_open_to_work' => 'boolean',
        'specializations' => 'array',
    ];
}
