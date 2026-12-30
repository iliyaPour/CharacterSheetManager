<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Campaign extends Model
{
    public const DEFAULT_COMBAT_SETTINGS = [
        'enabled' => true,
        'monster_hp_visibility' => 'status',
        'player_hp_visibility' => 'exact',
        'initiative_mode' => 'manual',
        'resolution_mode' => 'semi_auto',
        'show_monster_ac' => false,
    ];

    protected $fillable = [
        'dm_id',
        'name',
        'description',
        'table_rules',
        'theme_color',
        'invite_code',
        'players_can_view_sheets',
        'is_locked',
        'lock_sheet_stats',
        'min_level',
        'max_level',
        'combat_settings',
        'total_play_minutes',
    ];

    protected $attributes = [
        'theme_color' => 'amber',
        'players_can_view_sheets' => true,
        'is_locked' => false,
        'lock_sheet_stats' => false,
        'min_level' => 1,
        'max_level' => 20,
        'combat_settings' => '{"enabled":true,"monster_hp_visibility":"status","player_hp_visibility":"exact","initiative_mode":"manual","resolution_mode":"semi_auto","show_monster_ac":false}',
        'total_play_minutes' => 0,
    ];

    protected $casts = [
        'players_can_view_sheets' => 'boolean',
        'is_locked' => 'boolean',
        'lock_sheet_stats' => 'boolean',
        'min_level' => 'integer',
        'max_level' => 'integer',
        'combat_settings' => 'array',
        'total_play_minutes' => 'integer',
    ];

    public function getCombatSettingsAttribute($value): array
    {
        $decoded = is_string($value)
            ? json_decode($value, true)
            : (is_array($value) ? $value : []);

        return array_merge(
            self::DEFAULT_COMBAT_SETTINGS,
            is_array($decoded) ? $decoded : []
        );
    }

    public function setCombatSettingsAttribute($value): void
    {
        $merged = array_merge(
            self::DEFAULT_COMBAT_SETTINGS,
            is_array($value) ? $value : []
        );

        $this->attributes['combat_settings'] = json_encode($merged);
    }

    public static function generateUniqueInviteCode(): string
    {
        do {
            $code = strtoupper(Str::random(6));
        } while (self::where('invite_code', $code)->exists());

        return $code;
    }

    protected static function booted(): void
    {
        static::creating(function (Campaign $campaign) {
            if (empty($campaign->invite_code)) {
                $campaign->invite_code = self::generateUniqueInviteCode();
            }
        });
    }

    public function dm()
    {
        return $this->belongsTo(User::class, 'dm_id');
    }

    public function players()
    {
        return $this->belongsToMany(User::class)->withTimestamps();
    }

    public function characterSheets()
    {
        return $this->hasMany(CharacterSheet::class);
    }

    public function items()
    {
        return $this->hasMany(CampaignItem::class);
    }

    public function monsters()
    {
        return $this->hasMany(CampaignMonster::class);
    }

    public function combats()
    {
        return $this->hasMany(CampaignCombat::class);
    }

    public function rolls()
    {
        return $this->hasMany(CampaignRoll::class);
    }

    public function sessions()
    {
        return $this->hasMany(CampaignSession::class);
    }

    public function media()
    {
        return $this->hasMany(CampaignMedia::class);
    }

    /**
     * Check whether the given user is the DM, a joined player, or a Super Admin.
     */
    public function isMember(User $user): bool
    {
        return (bool) $user->is_admin
            || $this->dm_id === $user->id
            || $this->players()->where('users.id', $user->id)->exists();
    }

    /**
     * Check whether the given user is the campaign DM or a Super Admin.
     */
    public function isDmOrAdmin(User $user): bool
    {
        return (bool) $user->is_admin || $this->dm_id === $user->id;
    }
}
