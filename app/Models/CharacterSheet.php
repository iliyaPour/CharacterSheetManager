<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CharacterSheet extends Model
{
    protected $fillable = [
        'user_id',
        'campaign_id',
        'name',
        'race',
        'class',
        'level',
        'avatar_path',
        'data',
    ];

    protected $casts = [
        'data' => 'array',
        'level' => 'integer',
    ];

    protected $appends = ['avatar_url'];

    public function getAvatarUrlAttribute(): ?string
    {
        if (! empty($this->avatar_path)) {
            return '/storage/' . ltrim($this->avatar_path, '/');
        }

        return null;
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function campaign()
    {
        return $this->belongsTo(Campaign::class);
    }
}
