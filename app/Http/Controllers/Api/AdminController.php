<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Campaign;
use App\Models\CampaignCombat;
use App\Models\CampaignMedia;
use App\Models\CharacterSheet;
use App\Models\User;
use App\Services\SessionLifecycleService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

class AdminController extends Controller
{
    public function overview()
    {
        $disk = Storage::disk('public');
        $mediaRows = CampaignMedia::whereNotNull('file_path')->get(['id', 'file_path', 'expires_at']);

        $totalBytes = 0;
        foreach ($mediaRows as $media) {
            if (! empty($media->file_path) && $disk->exists($media->file_path)) {
                $totalBytes += (int) $disk->size($media->file_path);
            }
        }

        $expiredMediaCount = CampaignMedia::where('expires_at', '<=', now())->count();

        return response()->json([
            'users' => User::count(),
            'dms' => Campaign::distinct('dm_id')->count('dm_id'),
            'campaigns' => Campaign::count(),
            'sheets' => CharacterSheet::count(),
            'active_combats' => CampaignCombat::where('status', 'active')->count(),
            'media_files' => $mediaRows->count(),
            'media_size_mb' => round($totalBytes / 1048576, 2),
            'expired_media_count' => $expiredMediaCount,
        ]);
    }

    public function users(Request $request)
    {
        $search = trim((string) $request->query('search', ''));
        $role = strtolower(trim((string) $request->query('role', '')));

        $query = User::query()
            ->withCount([
                'hostedCampaigns as campaigns_owned_count',
                'joinedCampaigns as campaigns_joined_count',
                'characterSheets as sheets_count',
            ])
            ->with(['characterSheets:id,user_id,data']);

        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
            });
        }

        if ($role === 'admin') {
            $query->where('is_admin', true);
        } elseif ($role === 'banned') {
            $query->where('is_banned', true);
        } elseif ($role === 'dm') {
            $query->has('hostedCampaigns');
        } elseif ($role === 'player') {
            $query->where('is_admin', false)->doesntHave('hostedCampaigns');
        }

        $users = $query->latest()->get()->map(function (User $u) {
            $totalItemsCount = 0;
            foreach ($u->characterSheets as $sheet) {
                $data = is_array($sheet->data) ? $sheet->data : [];
                $items = $data['equipment_items'] ?? [];
                if (is_array($items)) {
                    $totalItemsCount += count($items);
                }
            }

            return [
                'id' => $u->id,
                'name' => $u->name,
                'email' => $u->email,
                'is_admin' => (bool) $u->is_admin,
                'is_banned' => (bool) $u->is_banned,
                'campaigns_owned_count' => (int) $u->campaigns_owned_count,
                'campaigns_joined_count' => (int) $u->campaigns_joined_count,
                'sheets_count' => (int) $u->sheets_count,
                'total_items_count' => $totalItemsCount,
                'created_at' => $u->created_at,
            ];
        })->values();

        return response()->json(['users' => $users]);
    }

    public function storeUser(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:4'],
            'is_admin' => ['sometimes', 'boolean'],
            'is_banned' => ['sometimes', 'boolean'],
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => $validated['password'],
            'is_admin' => (bool) ($validated['is_admin'] ?? false),
            'is_banned' => (bool) ($validated['is_banned'] ?? false),
        ])->fresh();

        return response()->json([
            'user' => $user,
            'message' => 'User created.',
        ], 201);
    }

    public function updateUser(Request $request, User $user)
    {
        $actor = $request->user();

        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'email' => ['sometimes', 'required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
            'is_admin' => ['sometimes', 'boolean'],
            'is_banned' => ['sometimes', 'boolean'],
            'password' => ['sometimes', 'nullable', 'string', 'min:4'],
        ]);

        if ($user->id === $actor->id) {
            if (array_key_exists('is_banned', $validated) && $validated['is_banned']) {
                return response()->json(['message' => 'You cannot ban your own admin account.'], 422);
            }
            if (array_key_exists('is_admin', $validated) && ! $validated['is_admin']) {
                return response()->json(['message' => 'You cannot remove admin privileges from your own account.'], 422);
            }
        }

        $updates = [];
        foreach (['name', 'email', 'is_admin', 'is_banned'] as $field) {
            if (array_key_exists($field, $validated)) {
                $updates[$field] = $validated[$field];
            }
        }

        $passwordReset = false;
        if (! empty($validated['password'])) {
            $updates['password'] = $validated['password'];
            $passwordReset = true;
        }

        if (! empty($updates)) {
            $user->update($updates);
        }

        // Immediately revoke all Sanctum tokens when banned
        if (array_key_exists('is_banned', $validated) && $validated['is_banned']) {
            $user->tokens()->delete();
        } elseif ($passwordReset) {
            // Invalidate old tokens after a forced password reset (keep actor's current token if self-reset)
            if ($user->id === $actor->id && $actor->currentAccessToken()) {
                $user->tokens()->where('id', '!=', $actor->currentAccessToken()->id)->delete();
            } else {
                $user->tokens()->delete();
            }
        }

        return response()->json([
            'user' => $user->fresh(),
            'message' => 'User updated.',
        ]);
    }

    public function destroyUser(Request $request, User $user, SessionLifecycleService $lifecycle)
    {
        if ($user->id === $request->user()->id) {
            return response()->json(['message' => 'You cannot delete your own admin account.'], 422);
        }

        // Clean up owned character sheet avatar files
        $sheets = $user->characterSheets()->whereNotNull('avatar_path')->get();
        foreach ($sheets as $sheet) {
            if (! empty($sheet->avatar_path)) {
                Storage::disk('public')->delete($sheet->avatar_path);
            }
        }

        // Clean up hosted campaign media & monster image directories and unlink party sheets
        $hostedCampaigns = $user->hostedCampaigns()->get();
        foreach ($hostedCampaigns as $campaign) {
            $lifecycle->purgeCampaignMedia($campaign->id);
            Storage::disk('public')->deleteDirectory("session-media/{$campaign->id}");
            Storage::disk('public')->deleteDirectory("monsters/{$campaign->id}");
            $campaign->characterSheets()->update(['campaign_id' => null]);
        }

        $user->tokens()->delete();
        $user->delete();

        return response()->json(['message' => 'User deleted.']);
    }

    public function campaigns(Request $request)
    {
        $search = trim((string) $request->query('search', ''));

        $query = Campaign::query()
            ->with(['dm:id,name,email', 'combats' => fn ($q) => $q->where('status', 'active')->latest('id')])
            ->withCount([
                'players as members_count',
                'characterSheets as sheets_count',
            ]);

        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%")
                    ->orWhere('invite_code', 'like', "%{$search}%")
                    ->orWhereHas('dm', function ($dmQ) use ($search) {
                        $dmQ->where('name', 'like', "%{$search}%")
                            ->orWhere('email', 'like', "%{$search}%");
                    });
            });
        }

        $campaigns = $query->latest()->get()->map(function (Campaign $c) {
            $activeCombat = $c->combats->first();

            return [
                'id' => $c->id,
                'name' => $c->name,
                'description' => $c->description,
                'invite_code' => $c->invite_code,
                'is_locked' => (bool) $c->is_locked,
                'players_can_view_sheets' => (bool) $c->players_can_view_sheets,
                'lock_sheet_stats' => (bool) $c->lock_sheet_stats,
                'dm_id' => $c->dm_id,
                'dm' => $c->dm,
                'members_count' => (int) $c->members_count,
                'sheets_count' => (int) $c->sheets_count,
                'active_combat' => $activeCombat ? [
                    'id' => $activeCombat->id,
                    'round' => (int) $activeCombat->round,
                    'status' => $activeCombat->status,
                ] : null,
                'created_at' => $c->created_at,
            ];
        })->values();

        return response()->json(['campaigns' => $campaigns]);
    }

    public function updateCampaign(Request $request, Campaign $campaign)
    {
        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'description' => ['sometimes', 'nullable', 'string', 'max:1000'],
            'is_locked' => ['sometimes', 'boolean'],
            'players_can_view_sheets' => ['sometimes', 'boolean'],
            'lock_sheet_stats' => ['sometimes', 'boolean'],
            'dm_id' => ['sometimes', 'required', 'integer', 'exists:users,id'],
        ]);

        if (isset($validated['dm_id']) && (int) $validated['dm_id'] !== (int) $campaign->dm_id) {
            $newDmId = (int) $validated['dm_id'];
            $oldDmId = (int) $campaign->dm_id;

            // Keep campaign, sheets, and members intact; move previous DM to joined players so they don't lose access
            $campaign->players()->detach($newDmId);
            $campaign->players()->syncWithoutDetaching([$oldDmId]);
        }

        $campaign->update($validated);
        $campaign->load('dm:id,name,email');

        return response()->json([
            'campaign' => $campaign,
            'message' => 'Campaign updated.',
        ]);
    }

    public function destroyCampaign(Campaign $campaign, SessionLifecycleService $lifecycle)
    {
        $lifecycle->purgeCampaignMedia($campaign->id);
        Storage::disk('public')->deleteDirectory("session-media/{$campaign->id}");
        Storage::disk('public')->deleteDirectory("monsters/{$campaign->id}");

        $campaign->characterSheets()->update(['campaign_id' => null]);
        $campaign->delete();

        return response()->json(['message' => 'Campaign deleted.']);
    }

    public function sheets(Request $request)
    {
        $search = trim((string) $request->query('search', ''));

        $query = CharacterSheet::query()
            ->with(['user:id,name,email', 'campaign:id,name']);

        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('class', 'like', "%{$search}%")
                    ->orWhere('race', 'like', "%{$search}%")
                    ->orWhereHas('user', function ($uQ) use ($search) {
                        $uQ->where('name', 'like', "%{$search}%")
                            ->orWhere('email', 'like', "%{$search}%");
                    })
                    ->orWhereHas('campaign', function ($cQ) use ($search) {
                        $cQ->where('name', 'like', "%{$search}%");
                    });
            });
        }

        $sheets = $query->latest()->get()->map(function (CharacterSheet $s) {
            $data = is_array($s->data) ? $s->data : [];
            $items = is_array($data['equipment_items'] ?? null) ? $data['equipment_items'] : [];
            $spells = is_array(data_get($data, 'spellbook.prepared_spells')) ? data_get($data, 'spellbook.prepared_spells') : [];

            return [
                'id' => $s->id,
                'name' => $s->name,
                'race' => $s->race,
                'class' => $s->class,
                'level' => (int) ($s->level ?? 1),
                'user_id' => $s->user_id,
                'owner_name' => $s->user?->name,
                'owner_email' => $s->user?->email,
                'campaign_id' => $s->campaign_id,
                'campaign_title' => $s->campaign?->name,
                'items_count' => count($items),
                'spells_count' => count($spells),
                'avatar_url' => $s->avatar_url,
                'created_at' => $s->created_at,
                'updated_at' => $s->updated_at,
            ];
        })->values();

        return response()->json(['sheets' => $sheets]);
    }

    public function destroySheet(CharacterSheet $sheet)
    {
        if (! empty($sheet->avatar_path)) {
            Storage::disk('public')->delete($sheet->avatar_path);
        }

        $sheet->delete();

        return response()->json(['message' => 'Character sheet deleted.']);
    }

    public function purgeMedia()
    {
        $disk = Storage::disk('public');
        $expired = CampaignMedia::where('expires_at', '<=', now())->get();

        $purgedCount = $expired->count();
        $freedBytes = 0;

        foreach ($expired as $item) {
            if (! empty($item->file_path)) {
                if ($disk->exists($item->file_path)) {
                    $freedBytes += (int) $disk->size($item->file_path);
                    $disk->delete($item->file_path);
                }
            }
        }

        if ($purgedCount > 0) {
            CampaignMedia::whereIn('id', $expired->pluck('id'))->delete();
        }

        return response()->json([
            'purged_count' => $purgedCount,
            'freed_bytes' => $freedBytes,
            'freed_mb' => round($freedBytes / 1048576, 2),
            'remaining_media_count' => CampaignMedia::count(),
        ]);
    }
}
