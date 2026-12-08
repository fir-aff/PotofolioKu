<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ExperienceType extends Model
{
    protected $guarded = [];

    public const COLOR_OPTIONS = [
        'emerald' => 'Hijau (Emerald)',
        'purple' => 'Ungu (Purple)',
        'blue' => 'Biru (Blue)',
        'amber' => 'Kuning / Oranye (Amber)',
        'rose' => 'Merah (Rose)',
        'indigo' => 'Indigo',
        'zinc' => 'Abu-abu (Zinc)',
    ];

    public function experiences(): HasMany
    {
        return $this->hasMany(Experience::class);
    }
}
