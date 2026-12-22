<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CampaignMonster extends Model
{
    protected $fillable = [
        'campaign_id',
        'name',
        'name_fa',
        'hp_max',
        'ac',
        'initiative_bonus',
        'is_boss',
        'actions',
        'resistances',
        'immunities',
        'vulnerabilities',
        'condition_immunities',
        'notes',
        'image_path',
    ];

    protected $appends = ['image_url'];

    public function getImageUrlAttribute(): ?string
    {
        if (! empty($this->image_path)) {
            return '/storage/' . ltrim($this->image_path, '/');
        }

        return null;
    }

    protected $attributes = [
        'hp_max' => 10,
        'ac' => 10,
        'initiative_bonus' => 0,
        'is_boss' => false,
    ];

    protected $casts = [
        'hp_max' => 'integer',
        'ac' => 'integer',
        'initiative_bonus' => 'integer',
        'is_boss' => 'boolean',
        'actions' => 'array',
        'resistances' => 'array',
        'immunities' => 'array',
        'vulnerabilities' => 'array',
        'condition_immunities' => 'array',
    ];

    public function campaign()
    {
        return $this->belongsTo(Campaign::class);
    }
}
