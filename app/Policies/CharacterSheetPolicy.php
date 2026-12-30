<?php

namespace App\Policies;

use App\Models\CharacterSheet;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class CharacterSheetPolicy
{
    /**
     * Super Admin God-Mode bypass across all sheet policies.
     */
    public function before(User $user, string $ability): ?bool
    {
        return $user->is_admin ? true : null;
    }

    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return false;
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, CharacterSheet $sheet): bool
    {
        if ($sheet->user_id === $user->id) {
            return true;
        }

        if (! $sheet->campaign_id) {
            return false;
        }

        $campaign = $sheet->campaign;
        if (! $campaign) {
            return false;
        }

        if ($campaign->dm_id === $user->id) {
            return true;
        }

        return $campaign->players_can_view_sheets === true
            && $campaign->players()->where('users.id', $user->id)->exists();
    }

    public function update(User $user, CharacterSheet $sheet): bool
    {
        return $sheet->user_id === $user->id;
    }

    public function delete(User $user, CharacterSheet $sheet): bool
    {
        return $user->id === $sheet->user_id
            || ($sheet->campaign_id !== null && $sheet->campaign && $sheet->campaign->dm_id === $user->id);
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return false;
    }
    
    /**
     * Determine whether the user can restore the model.
     */
    public function restore(User $user, CharacterSheet $characterSheet): bool
    {
        return false;
    }

    /**
     * Determine whether the user can permanently delete the model.
     */
    public function forceDelete(User $user, CharacterSheet $characterSheet): bool
    {
        return false;
    }
}
