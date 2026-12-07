<?php

namespace App\Policies;

use App\Models\CharacterSheet;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class CharacterSheetPolicy
{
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

        return $campaign->dm_id === $user->id
            || $campaign->players()->where('user_id', $user->id)->exists();
    }

    public function update(User $user, CharacterSheet $sheet): bool
    {
        return $sheet->user_id === $user->id;
    }

    public function delete(User $user, CharacterSheet $sheet): bool
    {
        return $sheet->user_id === $user->id;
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
