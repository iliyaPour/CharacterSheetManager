<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CampaignCombatant extends Model
{
    protected $fillable = [
        'combat_id',
        'character_sheet_id',
        'monster_id',
        'name',
        'is_monster',
        'is_boss',
        'initiative',
        'hp_current',
        'hp_max',
        'ac',
        'actions',
        'notes',
        'avatar_url',
        'is_hidden',
    ];

    protected $attributes = [
        'is_monster' => false,
        'is_boss' => false,
        'initiative' => 0,
        'hp_current' => 10,
        'hp_max' => 10,
        'ac' => 10,
        'is_hidden' => false,
    ];

    protected $casts = [
        'is_monster' => 'boolean',
        'is_boss' => 'boolean',
        'initiative' => 'integer',
        'hp_current' => 'integer',
        'hp_max' => 'integer',
        'ac' => 'integer',
        'actions' => 'array',
        'is_hidden' => 'boolean',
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
}
