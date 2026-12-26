<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CampaignItem extends Model
{
    protected $fillable = [
        'campaign_id',
        'name',
        'name_fa',
        'type',
        'damage_dice',
        'damage_type',
        'attack_stat',
        'magic_bonus',
        'ac_bonus',
        'properties',
        'charges',
        'description',
        'description_fa',
    ];

    protected $casts = [
        'properties' => 'array',
        'charges' => 'array',
        'magic_bonus' => 'integer',
        'ac_bonus' => 'integer',
    ];

    public function campaign()
    {
        return $this->belongsTo(Campaign::class);
    }
}
