<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Campaign;
use Illuminate\Http\Request;

class CampaignController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        return response()->json([
            'hosted' => $user->hostedCampaigns()->withCount('players')->latest()->get(),
            'joined' => $user->joinedCampaigns()->with('dm:id,name')->withCount('players')->latest()->get(),
        ]);

        return response()->json($campaigns);
    }

    public function store(Request $request, Campaign $campaign)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:1000'],
        ]);

        $campaign = $request->user()->hostedCampaigns()->create($validated);
        return response()->json($campaign, 201);
    }

    public function join(Request $request)
    {
        $validated = $request->validate([
            'invite_code' => ['required', 'string'],
        ]);

        $code = strtoupper(trim($validated['invite_code']));
        $campaign = Campaign::where('invite_cpde', $code)->first();

        if (! $campaign) {
            return response()->json(['message' => 'Invalid invite code.'], 404);
        }

        $user = $request->user();
        if ($campaign->dm_id === $user->id) {
            return response()->json([
                'message' => 'You are dm of this campaign',
                'campaign' => $campaign,
                ]);
        }

    $campaign->players()->syncWithoutDetaching([$user->id]); 
    
    return response()->json([
        'message' => 'Successfully joined the campaign.',
        'campaign' => $campaign,
    ]);
    }

   public function show(Request $request, Campaign $campaign)
    {
        $user = $request->user();

        $isMember = $campaign->dm_id === $user->id
            || $campaign->players()->where('user_id', $user->id)->exists();

        if (! $isMember) {
            return response()->json(['message' => 'you are not a member of this campaign.'], 403);
        }

        $campaign->load([
            'dm:id,name',
            'players:id,name',
            'characterSheets.user:id,name',
        ]);

        return response()->json([
            'campaign' => $campaign,
            'is_dm' => $campaign->dm_id === $user->id,
        ]);
    }

    public function destroy(Request $request, Campaign $campaign){
        if($campaign->dm_id !== $request->use()->id){
            return response()->json(['message' => 'Only DM can delete the campaign.'], 403);
        }
        $campaign->delete();
    
        return response()->json(['message' => 'Campaign deleted successfully.']);
    }
}
