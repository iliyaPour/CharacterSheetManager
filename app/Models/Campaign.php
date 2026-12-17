<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Campaign extends Model
{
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
        'total_play_minutes',
    ];

    protected $attributes = [
        'theme_color' => 'amber',
        'players_can_view_sheets' => true,
        'is_locked' => false,
        'lock_sheet_stats' => false,
        'min_level' => 1,
        'max_level' => 20,
        'total_play_minutes' => 0,
    ];

    protected $casts = [
        'players_can_view_sheets' => 'boolean',
        'is_locked' => 'boolean',
        'lock_sheet_stats' => 'boolean',
        'min_level' => 'integer',
        'max_level' => 'integer',
        'total_play_minutes' => 'integer',
    ];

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
     * Check whether the given user is either the DM or a joined player in this campaign.
     */
    public function isMember(User $user): bool
    {
        return $this->dm_id === $user->id
            || $this->players()->where('users.id', $user->id)->exists();
    }
}
