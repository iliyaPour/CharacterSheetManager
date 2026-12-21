<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Campaign;
use App\Models\CampaignMedia;
use App\Services\SessionLifecycleService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class CampaignMediaController extends Controller
{
    public function index(Request $request, Campaign $campaign, SessionLifecycleService $lifecycle)
    {
        if (! $campaign->isMember($request->user())) {
            return response()->json(['message' => 'You are not a member of this campaign.'], 403);
        }

        $lifecycle->purgeExpiredMedia($campaign->id);

        return response()->json($campaign->media()->latest()->get());
    }

    public function store(Request $request, Campaign $campaign, SessionLifecycleService $lifecycle)
    {
        if ($campaign->dm_id !== $request->user()->id) {
            return response()->json(['message' => 'Only the DM can upload session media.'], 403);
        }

        $lifecycle->purgeExpiredMedia($campaign->id);

        $validated = $request->validate([
            'media_type' => ['required', Rule::in(['image', 'audio'])],
            'title' => ['nullable', 'string', 'max:255'],
        ]);

        $mediaType = $validated['media_type'];
        $filePath = null;
        $externalUrl = null;

        if ($request->hasFile('file')) {
            if ($mediaType === 'image') {
                $request->validate([
                    'file' => ['required', 'file', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
                ]);
            } else {
                $request->validate([
                    'file' => ['required', 'file', 'mimes:mp3,ogg,wav', 'max:8192'],
                ]);
            }

            $filePath = $request->file('file')->store("session-media/{$campaign->id}", 'public');
        } elseif ($mediaType === 'audio' && $request->filled('external_url')) {
            $urlValidated = $request->validate([
                'external_url' => ['required', 'url:http,https', 'max:1000'],
            ]);
            $externalUrl = $urlValidated['external_url'];
        } else {
            return response()->json([
                'message' => 'Please provide a valid file or audio URL.',
            ], 422);
        }

        $media = $campaign->media()->create([
            'media_type' => $mediaType,
            'title' => trim((string) ($validated['title'] ?? '')) ?: null,
            'file_path' => $filePath,
            'external_url' => $externalUrl,
            'expires_at' => now()->addHours(24),
        ]);

        return response()->json($media, 201);
    }

    public function download(Request $request, Campaign $campaign, CampaignMedia $media)
    {
        if (! $campaign->isMember($request->user())) {
            return response()->json(['message' => 'You are not a member of this campaign.'], 403);
        }

        abort_unless($media->campaign_id === $campaign->id, 404);

        if (empty($media->file_path) || ! Storage::disk('public')->exists($media->file_path)) {
            return response()->json(['message' => 'Media file not found.'], 404);
        }

        $ext = pathinfo($media->file_path, PATHINFO_EXTENSION);
        $base = $media->title ? Str::slug($media->title) : '';
        if ($base === '') {
            $base = $media->media_type === 'audio' ? "ambience-{$media->id}" : "handout-{$media->id}";
        }
        $safeName = $ext ? "{$base}.{$ext}" : $base;

        return Storage::disk('public')->download($media->file_path, $safeName);
    }

    public function destroy(Request $request, Campaign $campaign, CampaignMedia $media)
    {
        if ($campaign->dm_id !== $request->user()->id) {
            return response()->json(['message' => 'Only the DM can delete session media.'], 403);
        }

        abort_unless($media->campaign_id === $campaign->id, 404);

        if (! empty($media->file_path)) {
            Storage::disk('public')->delete($media->file_path);
        }

        $media->delete();

        return response()->json(['message' => 'Session media deleted.']);
    }

    public function clear(Request $request, Campaign $campaign, SessionLifecycleService $lifecycle)
    {
        if ($campaign->dm_id !== $request->user()->id) {
            return response()->json(['message' => 'Only the DM can delete session media.'], 403);
        }

        $lifecycle->purgeCampaignMedia($campaign->id);

        return response()->json(['message' => 'All session media cleared.']);
    }
}
