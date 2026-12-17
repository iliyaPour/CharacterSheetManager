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
        'notes',
    ];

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
    ];

    public function campaign()
    {
        return $this->belongsTo(Campaign::class);
    }
}
