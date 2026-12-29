<?php

namespace Tests\Feature;

use App\Models\Campaign;
use App\Models\CampaignCombatant;
use App\Models\CharacterSheet;
use App\Models\User;
use App\Services\DamageTraitService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class RageAndKiV167dTest extends TestCase
{
    use RefreshDatabase;

    public function test_barbarian_rage_active_grants_bps_resistance_and_syncs_in_active_combat(): void
    {
        $dm = User::factory()->create();
        $player = User::factory()->create();

        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Rage Sync Test',
            'combat_settings' => [
                'enabled' => true,
                'monster_hp_visibility' => 'exact',
                'player_hp_visibility' => 'exact',
                'initiative_mode' => 'manual',
                'resolution_mode' => 'semi_auto',
            ],
        ]);
        $campaign->players()->attach([$player->id]);

        $sheet = CharacterSheet::create([
            'user_id' => $player->id,
            'campaign_id' => $campaign->id,
            'name' => 'Grog',
            'class' => 'Barbarian',
            'level' => 3,
            'data' => [
                'hp' => ['current' => 35, 'max' => 35],
                'ac' => 14,
                'stats' => ['str' => 16, 'dex' => 14, 'con' => 16],
                'classes' => [['classId' => 'barbarian', 'level' => 3]],
                'rage_active' => false,
            ],
        ]);

        // Off -> no BPS resistance
        $offTraits = DamageTraitService::extractSheetTraits($sheet);
        $this->assertNotContains('bludgeoning', $offTraits['resistances']);
        $this->assertNotContains('piercing', $offTraits['resistances']);
        $this->assertNotContains('slashing', $offTraits['resistances']);

        Sanctum::actingAs($dm);
        $started = $this->postJson("/api/campaigns/{$campaign->id}/combat/start", [
            'auto_roll' => false,
            'player_initiatives' => [$sheet->id => 15],
            'monsters' => [
                ['name' => 'Bandit', 'hp_max' => 15, 'ac' => 12, 'initiative' => 10, 'count' => 1],
            ],
        ])->assertCreated()->json();

        $grogUnit = collect($started['combatants'])->firstWhere('character_sheet_id', $sheet->id);

        // Toggle Rage ON via sheet update -> combatant syncs BPS resistances immediately!
        Sanctum::actingAs($player);
        $updatedData = $sheet->data;
        $updatedData['rage_active'] = true;

        $this->putJson("/api/sheets/{$sheet->id}", [
            'name' => 'Grog',
            'class' => 'Barbarian',
            'level' => 3,
            'data' => $updatedData,
        ])->assertOk();

        $freshGrog = CampaignCombatant::find($grogUnit['id']);
        $this->assertContains('bludgeoning', $freshGrog->resistances);
        $this->assertContains('piercing', $freshGrog->resistances);
        $this->assertContains('slashing', $freshGrog->resistances);

        // Toggle Rage OFF -> resistances removed
        $updatedData['rage_active'] = false;
        $this->putJson("/api/sheets/{$sheet->id}", [
            'name' => 'Grog',
            'class' => 'Barbarian',
            'level' => 3,
            'data' => $updatedData,
        ])->assertOk();

        $afterOff = CampaignCombatant::find($grogUnit['id']);
        $this->assertNotContains('slashing', $afterOff->resistances);
    }
}
