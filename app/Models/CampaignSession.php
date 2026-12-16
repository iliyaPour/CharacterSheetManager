<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CampaignSession extends Model
{
    protected $fillable = [
        'campaign_id',
        'title',
        'scheduled_at',
        'status',
        'started_at',
        'ended_at',
        'last_heartbeat_at',
        'duration_minutes',
    ];

    protected $casts = [
        'scheduled_at' => 'datetime',
        'started_at' => 'datetime',
        'ended_at' => 'datetime',
        'last_heartbeat_at' => 'datetime',
        'duration_minutes' => 'integer',
    ];

    protected $appends = ['requires_force_close'];

    public function campaign()
    {
        return $this->belongsTo(Campaign::class);
    }

    public function getRequiresForceCloseAttribute(): bool
    {
        return $this->status === 'active'
            && $this->started_at !== null
            && $this->started_at->lte(now()->subHours(5));
    }
}
