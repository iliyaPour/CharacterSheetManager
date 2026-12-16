<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CampaignMedia extends Model
{
    protected $table = 'campaign_media';

    protected $fillable = [
        'campaign_id',
        'media_type',
        'title',
        'file_path',
        'external_url',
        'expires_at',
    ];

    protected $casts = [
        'expires_at' => 'datetime',
    ];

    protected $appends = ['url'];

    public function campaign()
    {
        return $this->belongsTo(Campaign::class);
    }

    public function getUrlAttribute(): ?string
    {
        if (! empty($this->external_url)) {
            return $this->external_url;
        }

        if (! empty($this->file_path)) {
            return '/storage/' . ltrim($this->file_path, '/');
        }

        return null;
    }
}
