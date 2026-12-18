<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CampaignCombat extends Model
{
    protected $fillable = [
        'campaign_id',
        'status',
        'round',
        'current_turn_index',
        'pending_action',
        'reroll_allowed',
    ];

    protected $attributes = [
        'status' => 'active',
        'round' => 1,
        'current_turn_index' => 0,
        'reroll_allowed' => false,
    ];

    protected $casts = [
        'round' => 'integer',
        'current_turn_index' => 'integer',
        'pending_action' => 'array',
        'reroll_allowed' => 'boolean',
    ];

    public function campaign()
    {
        return $this->belongsTo(Campaign::class);
    }

    public function combatants()
    {
        return $this->hasMany(CampaignCombatant::class, 'combat_id');
    }
}
