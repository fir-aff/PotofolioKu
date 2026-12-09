<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Achievement extends Model
{
    protected $fillable = [
        'title',
        'title_en',
        'issuer',
        'issuer_en',
        'date_received',
        'certificate_file',
        'credential_url',
    ];
}
