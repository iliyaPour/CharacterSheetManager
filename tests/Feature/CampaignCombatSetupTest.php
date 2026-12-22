<?php

namespace Tests\Feature;

use App\Models\Campaign;
use App\Models\CampaignCombat;
use App\Models\CampaignCombatant;
use App\Models\CampaignMonster;
use App\Models\CampaignRoll;
use App\Models\CharacterSheet;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class CampaignCombatSetupTest extends TestCase
{
    use RefreshDatabase;

    public function test_combat_settings_defaults_and_partial_dm_updates(): void
    {
        $dm = User::factory()->create();
        $player = User::factory()->create();

        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Avernus',
        ]);
        $campaign->players()->attach($player->id);

        // Simulate legacy row with NULL combat_settings in DB
        DB::table('campaigns')->where('id', $campaign->id)->update(['combat_settings' => null]);

        $this->assertSame(
            [
                'enabled' => true,
                'monster_hp_visibility' => 'status',
                'player_hp_visibility' => 'exact',
                'initiative_mode' => 'manual',
                'resolution_mode' => 'semi_auto',
                'show_monster_ac' => false,
            ],
            $campaign->fresh()->combat_settings
        );

        // Player cannot update combat_settings
        Sanctum::actingAs($player);
        $this->patchJson("/api/campaigns/{$campaign->id}/settings", [
            'combat_settings' => ['enabled' => false],
        ])->assertForbidden();

        // DM partial update merges cleanly and validates enum values
        Sanctum::actingAs($dm);
        $this->patchJson("/api/campaigns/{$campaign->id}/settings", [
            'combat_settings' => ['monster_hp_visibility' => 'invalid_mode'],
        ])->assertStatus(422);

        $this->patchJson("/api/campaigns/{$campaign->id}/settings", [
            'combat_settings' => [
                'monster_hp_visibility' => 'exact',
                'initiative_mode' => 'auto',
            ],
        ])
            ->assertOk()
            ->assertJsonPath('combat_settings.enabled', true)
            ->assertJsonPath('combat_settings.monster_hp_visibility', 'exact')
            ->assertJsonPath('combat_settings.initiative_mode', 'auto');
    }

    public function test_campaign_bestiary_crud_and_authorization(): void
    {
        $dm = User::factory()->create();
        $player = User::factory()->create();
        $outsider = User::factory()->create();

        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Dragon Mountain',
        ]);
        $otherCampaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Other Realm',
        ]);
        $campaign->players()->attach($player->id);

        $otherMonster = CampaignMonster::create([
            'campaign_id' => $otherCampaign->id,
            'name' => 'Mimic',
            'hp_max' => 58,
            'ac' => 12,
        ]);

        // Outsider blocked from reading
        Sanctum::actingAs($outsider);
        $this->getJson("/api/campaigns/{$campaign->id}/monsters")->assertForbidden();

        // Player cannot create monsters
        Sanctum::actingAs($player);
        $this->postJson("/api/campaigns/{$campaign->id}/monsters", [
            'name' => 'Goblin',
            'hp_max' => 7,
            'ac' => 15,
        ])->assertForbidden();

        // DM creates a Boss monster with actions
        Sanctum::actingAs($dm);
        $created = $this->postJson("/api/campaigns/{$campaign->id}/monsters", [
            'name' => 'Adult Red Dragon',
            'name_fa' => 'اژدهای سرخ بالغ',
            'hp_max' => 256,
            'ac' => 19,
            'initiative_bonus' => 2,
            'is_boss' => true,
            'actions' => [
                [
                    'name' => 'Bite',
                    'name_fa' => 'گاز گرفتن',
                    'type' => 'action',
                    'hit_bonus' => 14,
                    'damage_dice' => '2d10+8',
                    'damage_type' => 'piercing',
                    'description' => 'Plus 2d6 fire damage.',
                ],
                [
                    'name' => 'Wing Attack',
                    'type' => 'reaction',
                    'damage_dice' => '2d6+8',
                    'damage_type' => 'bludgeoning',
                ],
            ],
            'notes' => 'Immune to fire.',
        ])
            ->assertCreated()
            ->assertJsonPath('is_boss', true)
            ->assertJsonPath('actions.0.hit_bonus', 14)
            ->json();

        // Player can read list, cannot mutate
        Sanctum::actingAs($player);
        $this->getJson("/api/campaigns/{$campaign->id}/monsters")
            ->assertOk()
            ->assertJsonCount(1);
        $this->putJson("/api/campaigns/{$campaign->id}/monsters/{$created['id']}", [
            'name' => 'Nerd Dragon',
            'hp_max' => 1,
            'ac' => 5,
        ])->assertForbidden();
        $this->deleteJson("/api/campaigns/{$campaign->id}/monsters/{$created['id']}")->assertForbidden();

        // Player campaign show does not expose monsters spoiler list
        $playerShow = $this->getJson("/api/campaigns/{$campaign->id}")->assertOk()->json('campaign');
        $this->assertArrayNotHasKey('monsters', $playerShow);

        // DM campaign show eager-loads monsters
        Sanctum::actingAs($dm);
        $this->getJson("/api/campaigns/{$campaign->id}")
            ->assertOk()
            ->assertJsonCount(1, 'campaign.monsters');

        // Cross-campaign monster mutation returns 404
        $this->putJson("/api/campaigns/{$campaign->id}/monsters/{$otherMonster->id}", [
            'name' => 'Wrong Table',
            'hp_max' => 10,
            'ac' => 10,
        ])->assertNotFound();

        // DM updates and deletes monster cleanly
        $this->putJson("/api/campaigns/{$campaign->id}/monsters/{$created['id']}", [
            'name' => 'Ancient Red Dragon',
            'hp_max' => 546,
            'ac' => 22,
            'initiative_bonus' => 3,
            'is_boss' => true,
            'actions' => [],
        ])
            ->assertOk()
            ->assertJsonPath('name', 'Ancient Red Dragon')
            ->assertJsonPath('hp_max', 546);

        $this->deleteJson("/api/campaigns/{$campaign->id}/monsters/{$created['id']}")->assertOk();
        $this->assertSame(0, CampaignMonster::where('campaign_id', $campaign->id)->count());
    }

    public function test_combat_lifecycle_visibility_turn_queue_and_apply_damage(): void
    {
        $dm = User::factory()->create();
        $player = User::factory()->create();

        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Barovia Ambush',
            'combat_settings' => [
                'enabled' => false,
                'monster_hp_visibility' => 'status',
                'initiative_mode' => 'auto',
            ],
        ]);
        $campaign->players()->attach($player->id);

        $heroSheet = CharacterSheet::create([
            'user_id' => $player->id,
            'campaign_id' => $campaign->id,
            'name' => 'Aldric',
            'race' => 'Human',
            'class' => 'Paladin',
            'level' => 5,
            'data' => [
                'stats' => ['str' => 16, 'dex' => 14, 'con' => 14, 'int' => 10, 'wis' => 12, 'cha' => 16],
                'hp' => ['current' => 42, 'max' => 42],
                'ac' => 18,
            ],
        ]);

        $goblin = CampaignMonster::create([
            'campaign_id' => $campaign->id,
            'name' => 'Goblin',
            'hp_max' => 12,
            'ac' => 15,
            'initiative_bonus' => 2,
            'is_boss' => false,
            'actions' => [
                ['name' => 'Scimitar', 'type' => 'action', 'hit_bonus' => 4, 'damage_dice' => '1d6+2', 'damage_type' => 'slashing'],
            ],
        ]);

        $boss = CampaignMonster::create([
            'campaign_id' => $campaign->id,
            'name' => 'Strahd Shadow',
            'hp_max' => 120,
            'ac' => 17,
            'initiative_bonus' => 4,
            'is_boss' => true,
            'actions' => [],
        ]);

        // Disabled combat rejects start
        Sanctum::actingAs($dm);
        $this->postJson("/api/campaigns/{$campaign->id}/combat/start", [])->assertStatus(422);

        // Enable combat with monster_hp_visibility = 'status'
        $campaign->update([
            'combat_settings' => [
                'enabled' => true,
                'monster_hp_visibility' => 'status',
                'initiative_mode' => 'auto',
            ],
        ]);

        // Non-DM cannot start combat
        Sanctum::actingAs($player);
        $this->postJson("/api/campaigns/{$campaign->id}/combat/start", [])->assertForbidden();

        // DM starts fight with 2 Goblins + 1 Hidden Boss + Auto-roll
        Sanctum::actingAs($dm);
        $started = $this->postJson("/api/campaigns/{$campaign->id}/combat/start", [
            'auto_roll' => true,
            'monsters' => [
                ['monster_id' => $goblin->id, 'count' => 2, 'is_hidden' => false],
                ['monster_id' => $boss->id, 'count' => 1, 'is_hidden' => true],
            ],
        ])
            ->assertCreated()
            ->assertJsonPath('combat.round', 1)
            ->assertJsonCount(4, 'combatants')
            ->json();

        $combatId = $started['combat']['id'];

        // Verify descending initiative sort
        $inits = array_column($started['combatants'], 'initiative');
        $sorted = $inits;
        rsort($sorted);
        $this->assertSame($sorted, $inits);

        // Player sees 3 non-hidden combatants, monsters have masked hp_current/ac/actions
        Sanctum::actingAs($player);
        $playerView = $this->getJson("/api/campaigns/{$campaign->id}/combat")
            ->assertOk()
            ->assertJsonCount(3, 'combatants')
            ->json();

        $monsterInPlayerView = collect($playerView['combatants'])->firstWhere('is_monster', true);
        $this->assertNull($monsterInPlayerView['hp_current']);
        $this->assertNull($monsterInPlayerView['ac']);
        $this->assertSame('healthy', $monsterInPlayerView['health_status']);
        $this->assertSame([], $monsterInPlayerView['actions']);

        // Player cannot advance, damage, or end combat
        $this->postJson("/api/campaigns/{$campaign->id}/combat/next-turn")->assertForbidden();
        $this->postJson("/api/campaigns/{$campaign->id}/combat/end")->assertForbidden();

        // DM advances turns across all 4 combatants to wrap into Round 2
        Sanctum::actingAs($dm);
        CampaignCombat::where('id', $combatId)->update([
            'pending_action' => ['note' => 'draft'],
            'reroll_allowed' => true,
        ]);
        $this->postJson("/api/campaigns/{$campaign->id}/combat/next-turn")
            ->assertOk()
            ->assertJsonPath('combat.current_turn_index', 1)
            ->assertJsonPath('combat.reroll_allowed', false)
            ->assertJsonPath('combat.pending_action', null);

        $this->postJson("/api/campaigns/{$campaign->id}/combat/next-turn")->assertOk();
        $this->postJson("/api/campaigns/{$campaign->id}/combat/next-turn")->assertOk();
        $this->postJson("/api/campaigns/{$campaign->id}/combat/next-turn")
            ->assertOk()
            ->assertJsonPath('combat.current_turn_index', 0)
            ->assertJsonPath('combat.round', 2);

        // DM applies 14 damage to Aldric -> syncs combatant HP and linked CharacterSheet HP
        $heroCombatant = collect($started['combatants'])->firstWhere('character_sheet_id', $heroSheet->id);
        $this->postJson("/api/campaigns/{$campaign->id}/combat/apply-damage", [
            'target_combatant_id' => $heroCombatant['id'],
            'damage' => 14,
            'attack_name' => 'Scimitar',
        ])->assertOk();

        $this->assertSame(28, CampaignCombatant::find($heroCombatant['id'])->hp_current);
        $this->assertSame(28, $heroSheet->fresh()->data['hp']['current']);

        // DM ends combat -> removes combatants and sets status to ended
        $this->postJson("/api/campaigns/{$campaign->id}/combat/end")->assertOk();
        $this->assertSame(0, CampaignCombatant::where('combat_id', $combatId)->count());
        $this->assertSame('ended', CampaignCombat::find($combatId)->status);
    }

    public function test_player_turn_loop_draft_anti_cheat_reroll_end_and_skip(): void
    {
        $dm = User::factory()->create();
        $player = User::factory()->create();
        $otherPlayer = User::factory()->create();

        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Crypt of Echoes',
            'combat_settings' => [
                'enabled' => true,
                'monster_hp_visibility' => 'exact',
                'initiative_mode' => 'manual',
            ],
        ]);
        $campaign->players()->attach([$player->id, $otherPlayer->id]);

        $heroSheet = CharacterSheet::create([
            'user_id' => $player->id,
            'campaign_id' => $campaign->id,
            'name' => 'Lyra',
            'race' => 'Elf',
            'class' => 'Paladin',
            'level' => 5,
            'data' => [
                'stats' => ['str' => 16, 'dex' => 14, 'con' => 14, 'int' => 10, 'wis' => 12, 'cha' => 16],
                'hp' => ['current' => 40, 'max' => 40],
                'ac' => 18,
            ],
        ]);

        $combat = CampaignCombat::create([
            'campaign_id' => $campaign->id,
            'status' => 'active',
            'round' => 1,
            'current_turn_index' => 0,
        ]);

        $heroUnit = CampaignCombatant::create([
            'combat_id' => $combat->id,
            'character_sheet_id' => $heroSheet->id,
            'name' => 'Lyra',
            'is_monster' => false,
            'initiative' => 20,
            'hp_current' => 40,
            'hp_max' => 40,
            'ac' => 18,
        ]);

        $bossUnit = CampaignCombatant::create([
            'combat_id' => $combat->id,
            'name' => 'Goblin Boss',
            'is_monster' => true,
            'is_boss' => true,
            'initiative' => 12,
            'hp_current' => 30,
            'hp_max' => 30,
            'ac' => 16,
        ]);

        // Another player cannot draft action during Lyra's turn
        Sanctum::actingAs($otherPlayer);
        $this->postJson("/api/campaigns/{$campaign->id}/combat/draft-action", [
            'target_id' => $bossUnit->id,
            'action_name' => 'Dagger',
            'roll_type' => 'attack',
            'attack_total' => 15,
            'damage_total' => 6,
        ])->assertForbidden();

        // Lyra drafts Longsword Attack -> pending_action set, enemy HP untouched
        Sanctum::actingAs($player);
        $this->postJson("/api/campaigns/{$campaign->id}/combat/draft-action", [
            'actor_name' => 'Lyra',
            'target_id' => $bossUnit->id,
            'action_name' => 'Longsword',
            'roll_type' => 'attack',
            'attack_total' => 19,
            'damage_total' => 12,
            'damage_type' => 'slashing',
            'formula' => '1d20 [14] + 5 | 1d8 [8] + 4',
        ])
            ->assertOk()
            ->assertJsonPath('combat.pending_action.action_name', 'Longsword')
            ->assertJsonPath('combat.pending_action.damage_total', 12)
            ->assertJsonPath('combat.pending_action.status', 'draft');

        $this->assertSame(30, $bossUnit->fresh()->hp_current);

        // Unauthorized overwrite is blocked and flagged in campaign_rolls
        $this->postJson("/api/campaigns/{$campaign->id}/combat/draft-action", [
            'actor_name' => 'Lyra',
            'target_id' => $bossUnit->id,
            'action_name' => 'Longsword',
            'roll_type' => 'attack',
            'attack_total' => 24,
            'damage_total' => 15,
        ])->assertForbidden();

        $this->assertDatabaseHas('campaign_rolls', [
            'campaign_id' => $campaign->id,
            'user_id' => $player->id,
            'roll_label' => '[Flagged] Unauthorized reroll attempt: Longsword',
        ]);

        // Player requests reroll -> DM approves -> Player gets one allowed reroll
        $this->postJson("/api/campaigns/{$campaign->id}/combat/draft-action", [
            'status' => 'reroll_requested',
        ])
            ->assertOk()
            ->assertJsonPath('combat.pending_action.status', 'reroll_requested');

        // Player cannot self-approve reroll
        $this->postJson("/api/campaigns/{$campaign->id}/combat/allow-reroll")->assertForbidden();

        Sanctum::actingAs($dm);
        $this->postJson("/api/campaigns/{$campaign->id}/combat/allow-reroll")
            ->assertOk()
            ->assertJsonPath('combat.reroll_allowed', true);

        Sanctum::actingAs($player);
        $this->postJson("/api/campaigns/{$campaign->id}/combat/draft-action", [
            'actor_name' => 'Lyra',
            'target_id' => $bossUnit->id,
            'action_name' => 'Longsword',
            'roll_type' => 'attack',
            'attack_total' => 22,
            'damage_total' => 14,
            'damage_type' => 'slashing',
            'formula' => '1d20 [17] + 5 | 1d8 [10] + 4',
        ])
            ->assertOk()
            ->assertJsonPath('combat.reroll_allowed', false)
            ->assertJsonPath('combat.pending_action.damage_total', 14);

        // Player ends turn -> deducts 14 HP from Goblin Boss, clears pending_action, advances turn to index 1
        $this->postJson("/api/campaigns/{$campaign->id}/combat/end-turn")
            ->assertOk()
            ->assertJsonPath('combat.pending_action', null)
            ->assertJsonPath('combat.current_turn_index', 1)
            ->assertJsonPath('combat.round', 1);

        $this->assertSame(16, $bossUnit->fresh()->hp_current);
        $this->assertGreaterThanOrEqual(
            1,
            CampaignRoll::where('campaign_id', $campaign->id)
                ->where('user_id', $player->id)
                ->where('total', 14)
                ->count()
        );

        // On Boss turn, DM drafts an action then skips turn -> HP remains unchanged and Round wraps to 2
        Sanctum::actingAs($dm);
        $this->postJson("/api/campaigns/{$campaign->id}/combat/draft-action", [
            'actor_name' => 'Goblin Boss',
            'target_id' => $heroUnit->id,
            'action_name' => 'Multiattack',
            'roll_type' => 'attack',
            'attack_total' => 16,
            'damage_total' => 9,
        ])->assertOk();

        $this->postJson("/api/campaigns/{$campaign->id}/combat/skip-turn")
            ->assertOk()
            ->assertJsonPath('combat.pending_action', null)
            ->assertJsonPath('combat.current_turn_index', 0)
            ->assertJsonPath('combat.round', 2);

        $this->assertSame(40, $heroUnit->fresh()->hp_current);
    }

    public function test_sheet_hp_sync_ally_healing_dm_live_edit_and_player_hp_visibility(): void
    {
        $dm = User::factory()->create();
        $alice = User::factory()->create();
        $bob = User::factory()->create();

        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Crypt of Echoes',
            'players_can_view_sheets' => true,
            'combat_settings' => [
                'enabled' => true,
                'monster_hp_visibility' => 'status',
                'player_hp_visibility' => 'status',
                'initiative_mode' => 'manual',
            ],
        ]);
        $campaign->players()->attach([$alice->id, $bob->id]);

        $aliceSheet = CharacterSheet::create([
            'user_id' => $alice->id,
            'campaign_id' => $campaign->id,
            'name' => 'Alice',
            'class' => 'Cleric',
            'level' => 3,
            'data' => [
                'stats' => ['str' => 12, 'dex' => 12, 'con' => 14, 'int' => 10, 'wis' => 16, 'cha' => 12],
                'hp' => ['current' => 15, 'max' => 30],
                'ac' => 16,
            ],
        ]);

        $bobSheet = CharacterSheet::create([
            'user_id' => $bob->id,
            'campaign_id' => $campaign->id,
            'name' => 'Bob',
            'class' => 'Fighter',
            'level' => 3,
            'data' => [
                'stats' => ['str' => 16, 'dex' => 12, 'con' => 14, 'int' => 10, 'wis' => 10, 'cha' => 10],
                'hp' => ['current' => 10, 'max' => 32],
                'ac' => 18,
            ],
        ]);

        $orc = CampaignMonster::create([
            'campaign_id' => $campaign->id,
            'name' => 'Orc Warlord',
            'hp_max' => 45,
            'ac' => 15,
            'initiative_bonus' => 1,
            'is_boss' => true,
            'notes' => 'Aggressive trait',
            'actions' => [
                ['name' => 'Greataxe', 'type' => 'action', 'hit_bonus' => 6, 'damage_dice' => '1d12+4'],
            ],
        ]);

        // Start combat (Alice init 20, Orc init 12, Bob init 8)
        Sanctum::actingAs($dm);
        $started = $this->postJson("/api/campaigns/{$campaign->id}/combat/start", [
            'auto_roll' => false,
            'player_initiatives' => [
                $aliceSheet->id => 20,
                $bobSheet->id => 8,
            ],
            'monsters' => [
                ['monster_id' => $orc->id, 'count' => 1, 'initiative' => 12],
            ],
        ])->assertCreated()->json();

        $aliceUnit = collect($started['combatants'])->firstWhere('character_sheet_id', $aliceSheet->id);
        $bobUnit = collect($started['combatants'])->firstWhere('character_sheet_id', $bobSheet->id);
        $orcUnit = collect($started['combatants'])->firstWhere('is_monster', true);

        $this->assertSame('Aggressive trait', $orcUnit['notes']);
        $this->assertSame($aliceUnit['id'], $started['active_combatant_id']);

        // 1. Audit #4: Player updates sheet HP/AC -> syncs immediately to active campaign_combatants
        Sanctum::actingAs($alice);
        $this->putJson("/api/sheets/{$aliceSheet->id}", [
            'data' => [
                'stats' => ['str' => 12, 'dex' => 12, 'con' => 14, 'int' => 10, 'wis' => 16, 'cha' => 12],
                'hp' => ['current' => 22, 'max' => 30],
                'ac' => 17,
            ],
        ])->assertOk();

        $this->assertSame(22, CampaignCombatant::find($aliceUnit['id'])->hp_current);
        $this->assertSame(17, CampaignCombatant::find($aliceUnit['id'])->ac);

        // 2. Audit #7: Player-to-player HP visibility ('status' vs 'hidden' vs 'exact')
        $aliceView = $this->getJson("/api/campaigns/{$campaign->id}/combat")->assertOk()->json('combatants');
        $aliceSeesSelf = collect($aliceView)->firstWhere('id', $aliceUnit['id']);
        $aliceSeesBob = collect($aliceView)->firstWhere('id', $bobUnit['id']);
        $this->assertSame(22, $aliceSeesSelf['hp_current']);
        $this->assertNull($aliceSeesBob['hp_current']);
        $this->assertSame('bloodied', $aliceSeesBob['health_status']); // 10/32 = 31.25% -> bloodied
        $this->assertSame(18, $aliceSeesBob['ac']); // players_can_view_sheets is true
        $this->assertNull(collect($aliceView)->firstWhere('id', $orcUnit['id'])['notes']);

        // Test 'hidden' player_hp_visibility with players_can_view_sheets = false
        Sanctum::actingAs($dm);
        $this->patchJson("/api/campaigns/{$campaign->id}/settings", [
            'players_can_view_sheets' => false,
            'combat_settings' => ['player_hp_visibility' => 'hidden'],
        ])->assertOk();

        Sanctum::actingAs($alice);
        $hiddenBob = collect($this->getJson("/api/campaigns/{$campaign->id}/combat")->assertOk()->json('combatants'))
            ->firstWhere('id', $bobUnit['id']);
        $this->assertNull($hiddenBob['hp_current']);
        $this->assertSame('hidden', $hiddenBob['health_status']);
        $this->assertNull($hiddenBob['ac']);

        // 3. Audit #5: Alice heals Bob via draft-action + end-turn (syncs back to Bob's CharacterSheet)
        $this->postJson("/api/campaigns/{$campaign->id}/combat/draft-action", [
            'actor_name' => 'Alice',
            'target_id' => $bobUnit['id'],
            'action_name' => 'Cure Wounds',
            'roll_type' => 'heal',
            'damage_total' => 12,
            'damage_type' => 'Healing',
        ])->assertOk();

        $this->postJson("/api/campaigns/{$campaign->id}/combat/end-turn")->assertOk();
        $this->assertSame(22, CampaignCombatant::find($bobUnit['id'])->hp_current);
        $this->assertSame(22, data_get($bobSheet->fresh()->data, 'hp.current'));

        // 4. Audit #1 & #6: Player cannot edit combatants; DM can adjust HP (+/-), edit monster live, preserve active turn on init change, add & remove reinforcement
        Sanctum::actingAs($alice);
        $this->patchJson("/api/campaigns/{$campaign->id}/combat/combatants/{$orcUnit['id']}", [
            'hp_current' => 1,
        ])->assertForbidden();

        Sanctum::actingAs($dm);
        // DM delta damage on Bob syncs back to Bob's sheet
        $this->patchJson("/api/campaigns/{$campaign->id}/combat/combatants/{$bobUnit['id']}", [
            'hp_delta' => -5,
        ])->assertOk();
        $this->assertSame(17, CampaignCombatant::find($bobUnit['id'])->hp_current);
        $this->assertSame(17, data_get($bobSheet->fresh()->data, 'hp.current'));

        // Active combatant is Orc Warlord (turn index 1); lowering Orc's initiative keeps Orc active!
        $patched = $this->patchJson("/api/campaigns/{$campaign->id}/combat/combatants/{$orcUnit['id']}", [
            'name' => 'Enraged Orc',
            'notes' => 'Phase 2',
            'ac' => 17,
            'hp_max' => 60,
            'hp_current' => 50,
            'initiative' => 2,
            'is_hidden' => false,
        ])->assertOk()->json();

        $this->assertSame($orcUnit['id'], $patched['active_combatant_id']);
        $updatedOrc = collect($patched['combatants'])->firstWhere('id', $orcUnit['id']);
        $this->assertSame('Enraged Orc', $updatedOrc['name']);
        $this->assertSame('Phase 2', $updatedOrc['notes']);
        $this->assertSame(50, $updatedOrc['hp_current']);
        $this->assertSame(60, $updatedOrc['hp_max']);

        // Add inline reinforcement mid-fight, then remove it without deleting underlying records
        $withReinforcement = $this->postJson("/api/campaigns/{$campaign->id}/combat/combatants", [
            'name' => 'Goblin Scout',
            'hp_max' => 10,
            'ac' => 13,
            'initiative' => 15,
            'count' => 1,
        ])->assertCreated()->json();

        $this->assertSame($orcUnit['id'], $withReinforcement['active_combatant_id']);
        $scout = collect($withReinforcement['combatants'])->firstWhere('name', 'Goblin Scout');
        $this->assertNotNull($scout);

        $afterRemove = $this->deleteJson("/api/campaigns/{$campaign->id}/combat/combatants/{$scout['id']}")
            ->assertOk()
            ->json();
        $this->assertSame($orcUnit['id'], $afterRemove['active_combatant_id']);
        $this->assertNotNull(CampaignMonster::find($orc->id));
        $this->assertNotNull(CharacterSheet::find($bobSheet->id));
    }
}
