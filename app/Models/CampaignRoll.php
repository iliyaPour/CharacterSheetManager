<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CampaignRoll extends Model
{
    protected $fillable = [
        'campaign_id',
        'user_id',
        'character_name',
        'roll_label',
        'formula',
        'total',
        'is_crit',
        'is_fumble',
        'is_private',
    ];

    protected $casts = [
        'total' => 'integer',
        'is_crit' => 'boolean',
        'is_fumble' => 'boolean',
        'is_private' => 'boolean',
    ];

    public function campaign()
    {
        return $this->belongsTo(Campaign::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
