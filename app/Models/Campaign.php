<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Campaign extends Model
{
    protected $fillable = ['dm_id', 'name', 'description', 'invite_code'];

    protected static function booted(): void
    {
        static::creating(function (Campaign $campaign) {
            if (empty($campaign->invite_code)) {
                do {
                    $code = strtoupper(Str::random(6));
                } while (self::where('invite_code', $code)->exists());

                $campaign->invite_code = $code;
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
}
