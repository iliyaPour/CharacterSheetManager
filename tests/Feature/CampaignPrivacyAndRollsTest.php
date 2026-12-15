<?php

namespace Tests\Feature;

use App\Models\Campaign;
use App\Models\CampaignRoll;
use App\Models\CharacterSheet;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class CampaignPrivacyAndRollsTest extends TestCase
{
    use RefreshDatabase;

    private function createCampaignWithPlayers(): array
    {
        $dm = User::factory()->create();
        $playerA = User::factory()->create();
        $playerB = User::factory()->create();
        $outsider = User::factory()->create();

        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Curse of Strahd',
            'description' => 'Barovia table',
        ]);
        $campaign->players()->attach([$playerA->id, $playerB->id]);

        $sheetA = CharacterSheet::create([
            'user_id' => $playerA->id,
            'campaign_id' => $campaign->id,
            'name' => 'Alden',
            'race' => 'Human',
            'class' => 'Paladin',
            'level' => 5,
            'data' => [
                'stats' => ['str' => 16, 'dex' => 12, 'con' => 14, 'int' => 10, 'wis' => 12, 'cha' => 16],
                'ac' => 18,
                'speed' => 30,
                'hp' => ['current' => 18, 'max' => 45], // 40% -> bloodied
                'skills' => [],
            ],
        ]);

        $sheetB = CharacterSheet::create([
            'user_id' => $playerB->id,
            'campaign_id' => $campaign->id,
            'name' => 'Lyra',
            'race' => 'Elf',
            'class' => 'Wizard',
            'level' => 5,
            'data' => [
                'stats' => ['str' => 8, 'dex' => 14, 'con' => 12, 'int' => 18, 'wis' => 12, 'cha' => 10],
                'ac' => 15,
                'speed' => 30,
                'hp' => ['current' => 28, 'max' => 30], // 93% -> healthy
                'skills' => [],
            ],
        ]);

        return compact('dm', 'playerA', 'playerB', 'outsider', 'campaign', 'sheetA', 'sheetB');
    }

    public function test_dm_can_toggle_sheet_privacy_and_policy_enforces_visibility(): void
    {
        ['dm' => $dm, 'playerA' => $playerA, 'playerB' => $playerB, 'campaign' => $campaign, 'sheetA' => $sheetA, 'sheetB' => $sheetB] =
            $this->createCampaignWithPlayers();

        // Default true allows playerB to view playerA's sheet
        Sanctum::actingAs($playerB);
        $this->getJson("/api/sheets/{$sheetA->id}")->assertOk();

        // Non-DM cannot update settings
        $this->patchJson("/api/campaigns/{$campaign->id}/settings", [
            'players_can_view_sheets' => false,
        ])->assertForbidden();

        // DM hides teammate sheets
        Sanctum::actingAs($dm);
        $this->patchJson("/api/campaigns/{$campaign->id}/settings", [
            'players_can_view_sheets' => false,
        ])
            ->assertOk()
            ->assertJsonPath('players_can_view_sheets', false);

        // PlayerB can no longer open PlayerA's sheet, but can open own sheet
        Sanctum::actingAs($playerB);
        $this->getJson("/api/sheets/{$sheetA->id}")->assertForbidden();
        $this->getJson("/api/sheets/{$sheetB->id}")->assertOk();

        // Campaign Hub redacts locked sheet data and includes generalized health_status
        $hubRes = $this->getJson("/api/campaigns/{$campaign->id}")->assertOk();
        $sheets = collect($hubRes->json('campaign.character_sheets'));
        $lockedA = $sheets->firstWhere('id', $sheetA->id);
        $ownB = $sheets->firstWhere('id', $sheetB->id);

        $this->assertFalse($lockedA['can_view']);
        $this->assertNull($lockedA['data']);
        $this->assertSame('bloodied', $lockedA['health_status']);

        $this->assertTrue($ownB['can_view']);
        $this->assertNotNull($ownB['data']);
        $this->assertSame('healthy', $ownB['health_status']);

        // DM retains full view access even when hidden from players
        Sanctum::actingAs($dm);
        $this->getJson("/api/sheets/{$sheetA->id}")->assertOk();
        $dmHubRes = $this->getJson("/api/campaigns/{$campaign->id}")->assertOk();
        $dmViewA = collect($dmHubRes->json('campaign.character_sheets'))->firstWhere('id', $sheetA->id);
        $this->assertTrue($dmViewA['can_view']);
        $this->assertNotNull($dmViewA['data']);
    }

    public function test_campaign_rolls_visibility_and_auto_pruning(): void
    {
        ['dm' => $dm, 'playerA' => $playerA, 'playerB' => $playerB, 'outsider' => $outsider, 'campaign' => $campaign] =
            $this->createCampaignWithPlayers();

        // Outsider rejected
        Sanctum::actingAs($outsider);
        $this->getJson("/api/campaigns/{$campaign->id}/rolls")->assertForbidden();
        $this->postJson("/api/campaigns/{$campaign->id}/rolls", [
            'roll_label' => '1d20',
            'formula' => '1d20 (15)',
            'total' => 15,
        ])->assertForbidden();

        // Public roll by Player A
        Sanctum::actingAs($playerA);
        $this->postJson("/api/campaigns/{$campaign->id}/rolls", [
            'character_name' => 'Alden',
            'roll_label' => 'Longsword Attack',
            'formula' => '1d20 (18) + 7',
            'total' => 25,
            'is_crit' => false,
            'is_fumble' => false,
            'is_private' => false,
        ])->assertCreated();

        // Private roll by Player A (visible to Player A + DM, hidden from Player B)
        $this->postJson("/api/campaigns/{$campaign->id}/rolls", [
            'character_name' => 'Alden',
            'roll_label' => 'Stealth Check',
            'formula' => '1d20 (20) + 2',
            'total' => 22,
            'is_crit' => true,
            'is_private' => true,
        ])->assertCreated();

        // Secret DM roll (visible only to DM)
        Sanctum::actingAs($dm);
        $this->postJson("/api/campaigns/{$campaign->id}/rolls", [
            'character_name' => '',
            'roll_label' => 'Perception Check',
            'formula' => '1d20 (12) + 4',
            'total' => 16,
            'is_private' => true,
        ])
            ->assertCreated()
            ->assertJsonPath('character_name', 'DM');

        // Player B sees ONLY Player A's public roll (1 roll)
        Sanctum::actingAs($playerB);
        $bRolls = $this->getJson("/api/campaigns/{$campaign->id}/rolls")->assertOk()->json();
        $this->assertCount(1, $bRolls);
        $this->assertSame('Longsword Attack', $bRolls[0]['roll_label']);

        // Player A sees own public + private roll, NOT DM secret roll (2 rolls)
        Sanctum::actingAs($playerA);
        $aRolls = $this->getJson("/api/campaigns/{$campaign->id}/rolls")->assertOk()->json();
        $this->assertCount(2, $aRolls);

        // DM sees all 3 rolls
        Sanctum::actingAs($dm);
        $dmRolls = $this->getJson("/api/campaigns/{$campaign->id}/rolls")->assertOk()->json();
        $this->assertCount(3, $dmRolls);

        // Prune test: post 54 more rolls (57 total created -> max 50 retained in DB, 40 returned)
        for ($i = 1; $i <= 54; $i++) {
            $this->postJson("/api/campaigns/{$campaign->id}/rolls", [
                'character_name' => 'DM',
                'roll_label' => "Roll #{$i}",
                'formula' => '1d20 (10)',
                'total' => 10,
                'is_private' => false,
            ])->assertCreated();
        }

        $this->assertSame(50, CampaignRoll::where('campaign_id', $campaign->id)->count());
        $latestRolls = $this->getJson("/api/campaigns/{$campaign->id}/rolls")->assertOk()->json();
        $this->assertCount(40, $latestRolls);
        $this->assertSame('Roll #54', $latestRolls[0]['roll_label']);
    }
}
