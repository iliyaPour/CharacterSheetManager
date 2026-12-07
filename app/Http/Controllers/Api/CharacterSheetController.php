<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CharacterSheet;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class CharacterSheetController extends Controller
{
    public function index(Request $request)
    {
        $sheets = $request->user()
            ->characterSheets()
            ->with('campaign:id,name,invite_code')
            ->latest()
            ->get();

        return response()->json($sheets);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'race' => ['nullable', 'string', 'max:100'],
            'class' => ['nullable', 'string', 'max:100'],
            'level' => ['nullable', 'integer', 'min:1', 'max:20'],
            'campaign_id' => ['nullable', 'exists:campaigns,id'],
            'data' => ['required', 'array'],
        ]);

        if (! empty($validated['campaign_id'])) {
            $user = $request->user();
            $isMember = $user->hostedCampaigns()->where('id', $validated['campaign_id'])->exists()
                || $user->joinedCampaigns()->where('campaigns.id', $validated['campaign_id'])->exists();

            if (! $isMember) {
                return response()->json(['message' => 'You are not part of this campaign.'], 403);
            }
        }

        $sheet = $request->user()->characterSheets()->create($validated);

        return response()->json($sheet->load('campaign:id,name'), 201);
    }

    public function show(Request $request, CharacterSheet $characterSheet)
    {
        Gate::authorize('view', $characterSheet);

        $characterSheet->load(['user:id,name', 'campaign:id,name,dm_id']);

        return response()->json([
            'sheet' => $characterSheet,
            'can_edit' => $characterSheet->user_id === $request->user()->id,
        ]);
    }

    public function update(Request $request, CharacterSheet $characterSheet)
    {
        Gate::authorize('update', $characterSheet);

        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'race' => ['nullable', 'string', 'max:100'],
            'class' => ['nullable', 'string', 'max:100'],
            'level' => ['nullable', 'integer', 'min:1', 'max:20'],
            'campaign_id' => ['nullable', 'exists:campaigns,id'],
            'data' => ['sometimes', 'required', 'array'],
        ]);

        if (! empty($validated['campaign_id'])) {
            $user = $request->user();
            $isMember = $user->hostedCampaigns()->where('id', $validated['campaign_id'])->exists()
                || $user->joinedCampaigns()->where('campaigns.id', $validated['campaign_id'])->exists();

            if (! $isMember) {
                return response()->json(['message' => 'You are not part of this campaign.'], 403);
            }
        }

        $characterSheet->update($validated);

        return response()->json($characterSheet->load('campaign:id,name'));
    }

    public function destroy(CharacterSheet $characterSheet)
    {
        Gate::authorize('delete', $characterSheet);

        $characterSheet->delete();

        return response()->json(['message' => 'Character sheet deleted.']);
    }
}