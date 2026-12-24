<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CampaignCombatant extends Model
{
    protected $fillable = [
        'combat_id',
        'character_sheet_id',
        'monster_id',
        'role',
        'owner_sheet_id',
        'name',
        'is_monster',
        'is_boss',
        'initiative',
        'hp_current',
        'hp_max',
        'ac',
        'actions',
        'resistances',
        'immunities',
        'vulnerabilities',
        'condition_immunities',
        'notes',
        'avatar_url',
        'is_hidden',
        'follow_owner_turn',
        'skip_turn',
        'action_used',
        'bonus_used',
        'reaction_used',
        'movement_used',
        'active_cover',
    ];

    protected $attributes = [
        'is_monster' => false,
        'is_boss' => false,
        'initiative' => 0,
        'hp_current' => 10,
        'hp_max' => 10,
        'ac' => 10,
        'is_hidden' => false,
        'follow_owner_turn' => false,
        'skip_turn' => false,
        'action_used' => false,
        'bonus_used' => false,
        'reaction_used' => false,
        'movement_used' => false,
        'active_cover' => 'none',
    ];

    protected $casts = [
        'is_monster' => 'boolean',
        'is_boss' => 'boolean',
        'initiative' => 'integer',
        'hp_current' => 'integer',
        'hp_max' => 'integer',
        'ac' => 'integer',
        'actions' => 'array',
        'resistances' => 'array',
        'immunities' => 'array',
        'vulnerabilities' => 'array',
        'condition_immunities' => 'array',
        'is_hidden' => 'boolean',
        'follow_owner_turn' => 'boolean',
        'skip_turn' => 'boolean',
        'action_used' => 'boolean',
        'bonus_used' => 'boolean',
        'reaction_used' => 'boolean',
        'movement_used' => 'boolean',
    ];

    public function combat()
    {
        return $this->belongsTo(CampaignCombat::class, 'combat_id');
    }

    public function characterSheet()
    {
        return $this->belongsTo(CharacterSheet::class);
    }

    public function monster()
    {
        return $this->belongsTo(CampaignMonster::class, 'monster_id');
    }

    public function ownerSheet()
    {
        return $this->belongsTo(CharacterSheet::class, 'owner_sheet_id');
    }
}
