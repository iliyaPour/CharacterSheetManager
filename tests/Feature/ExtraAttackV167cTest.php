<?php

namespace Tests\Feature;

use App\Models\Campaign;
use App\Models\CampaignCombatant;
use App\Models\CharacterSheet;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class ExtraAttackV167cTest extends TestCase
{
    use RefreshDatabase;

    public function test_level_5_paladin_can_chain_two_weapon_attacks_and_both_apply_on_end_turn(): void
    {
        $dm = User::factory()->create();
        $paladin = User::factory()->create();

        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Extra Attack Arena',
            'combat_settings' => [
                'enabled' => true,
                'monster_hp_visibility' => 'exact',
                'player_hp_visibility' => 'exact',
                'initiative_mode' => 'manual',
                'resolution_mode' => 'semi_auto',
                'show_monster_ac' => false,
            ],
        ]);
        $campaign->players()->attach([$paladin->id]);

        $sheet = CharacterSheet::create([
            'user_id' => $paladin->id,
            'campaign_id' => $campaign->id,
            'name' => 'Ser Aldric',
            'class' => 'Paladin',
            'level' => 5,
            'data' => [
                'hp' => ['current' => 44, 'max' => 44],
                'ac' => 18,
                'stats' => ['str' => 16, 'dex' => 10],
                'classes' => [
                    ['classId' => 'paladin', 'level' => 5, 'subclassId' => 'devotion'],
                ],
            ],
        ]);

        Sanctum::actingAs($dm);
        $started = $this->postJson("/api/campaigns/{$campaign->id}/combat/start", [
            'auto_roll' => false,
            'player_initiatives' => [$sheet->id => 20],
            'monsters' => [
                ['name' => 'Ogre', 'hp_max' => 50, 'ac' => 11, 'initiative' => 5, 'count' => 1],
            ],
        ])->assertCreated()->json();

        $paladinUnit = collect($started['combatants'])->firstWhere('character_sheet_id', $sheet->id);
        $ogreUnit = collect($started['combatants'])->firstWhere('name', 'Ogre');

        $this->assertSame(2, $started['combat']['attacks_max_this_turn']);
        $this->assertSame(0, $started['combat']['attacks_used_this_turn']);

        // Attack #1 (1/2) -> action_used stays false!
        Sanctum::actingAs($paladin);
        $after1 = $this->postJson("/api/campaigns/{$campaign->id}/combat/draft-action", [
            'actor_name' => 'Ser Aldric',
            'target_id' => $ogreUnit['id'],
            'action_name' => 'Longsword',
            'action_type' => 'action',
            'roll_type' => 'attack',
            'is_weapon_attack' => true,
            'attack_natural_d20' => 14,
            'attack_bonus' => 6,
            'attack_total' => 20,
            'damage_total' => 9,
            'damage_type' => 'slashing',
        ])->assertOk()->json();

        $this->assertSame(1, $after1['combat']['pending_action']['attacks_used_this_turn']);
        $this->assertSame(2, $after1['combat']['pending_action']['attacks_max_this_turn']);
        $this->assertFalse(CampaignCombatant::find($paladinUnit['id'])->action_used);
        $this->assertSame(50, CampaignCombatant::find($ogreUnit['id'])->hp_current);

        // Attack #2 (2/2) -> allowed! action_used now flips to true
        $after2 = $this->postJson("/api/campaigns/{$campaign->id}/combat/draft-action", [
            'actor_name' => 'Ser Aldric',
            'target_id' => $ogreUnit['id'],
            'action_name' => 'Longsword',
            'action_type' => 'action',
            'roll_type' => 'attack',
            'is_weapon_attack' => true,
            'attack_natural_d20' => 12,
            'attack_bonus' => 6,
            'attack_total' => 18,
            'damage_total' => 11,
            'damage_type' => 'slashing',
        ])->assertOk()->json();

        $this->assertSame(2, $after2['combat']['pending_action']['attacks_used_this_turn']);
        $this->assertCount(2, $after2['combat']['pending_action']['attack_log']);
        $this->assertTrue(CampaignCombatant::find($paladinUnit['id'])->action_used);

        // Unauthorized 3rd attack is blocked with 403
        $this->postJson("/api/campaigns/{$campaign->id}/combat/draft-action", [
            'actor_name' => 'Ser Aldric',
            'target_id' => $ogreUnit['id'],
            'action_name' => 'Longsword',
            'action_type' => 'action',
            'roll_type' => 'attack',
            'is_weapon_attack' => true,
            'attack_total' => 19,
            'damage_total' => 8,
        ])->assertForbidden();

        // End Turn commits BOTH attacks cumulatively (50 - 9 - 11 = 30 HP)
        $ended = $this->postJson("/api/campaigns/{$campaign->id}/combat/end-turn")
            ->assertOk()
            ->json();

        $this->assertSame(30, CampaignCombatant::find($ogreUnit['id'])->hp_current);
        $this->assertNull($ended['combat']['pending_action']);
    }

    public function test_action_spell_locks_immediately_and_fighter_11_gets_three_attacks(): void
    {
        $dm = User::factory()->create();
        $fighter = User::factory()->create();
        $warlock = User::factory()->create();

        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'High Tier Test',
            'combat_settings' => [
                'enabled' => true,
                'monster_hp_visibility' => 'exact',
                'initiative_mode' => 'manual',
                'resolution_mode' => 'semi_auto',
            ],
        ]);
        $campaign->players()->attach([$fighter->id, $warlock->id]);

        $fighterSheet = CharacterSheet::create([
            'user_id' => $fighter->id,
            'campaign_id' => $campaign->id,
            'name' => 'Kael',
            'class' => 'Fighter',
            'level' => 11,
            'data' => [
                'hp' => ['current' => 95, 'max' => 95],
                'ac' => 19,
                'classes' => [['classId' => 'fighter', 'level' => 11, 'subclassId' => 'champion']],
            ],
        ]);

        $warlockSheet = CharacterSheet::create([
            'user_id' => $warlock->id,
            'campaign_id' => $campaign->id,
            'name' => 'Vex',
            'class' => 'Warlock',
            'level' => 5,
            'data' => [
                'hp' => ['current' => 35, 'max' => 35],
                'ac' => 14,
                'classes' => [['classId' => 'warlock', 'level' => 5, 'subclassId' => 'fiend']],
                'invocations' => [['id' => 'thirsting-blade', 'name' => 'Thirsting Blade']],
            ],
        ]);

        Sanctum::actingAs($dm);
        $started = $this->postJson("/api/campaigns/{$campaign->id}/combat/start", [
            'auto_roll' => false,
            'player_initiatives' => [
                $fighterSheet->id => 20,
                $warlockSheet->id => 15,
            ],
            'monsters' => [
                ['name' => 'Troll', 'hp_max' => 84, 'ac' => 15, 'initiative' => 5, 'count' => 1],
            ],
        ])->assertCreated()->json();

        $troll = collect($started['combatants'])->firstWhere('name', 'Troll');
        $this->assertSame(3, $started['combat']['attacks_max_this_turn']);

        // Fighter 11 can make 3 attacks
        Sanctum::actingAs($fighter);
        for ($i = 1; $i <= 3; $i++) {
            $resp = $this->postJson("/api/campaigns/{$campaign->id}/combat/draft-action", [
                'actor_name' => 'Kael',
                'target_id' => $troll['id'],
                'action_name' => 'Greatsword',
                'action_type' => 'action',
                'roll_type' => 'attack',
                'is_weapon_attack' => true,
                'attack_natural_d20' => 15,
                'attack_bonus' => 9,
                'attack_total' => 24,
                'damage_total' => 10,
            ])->assertOk()->json();
            $this->assertSame($i, $resp['combat']['pending_action']['attacks_used_this_turn']);
        }
        $this->postJson("/api/campaigns/{$campaign->id}/combat/end-turn")->assertOk();
        $this->assertSame(54, CampaignCombatant::find($troll['id'])->hp_current);

        // Warlock with Thirsting Blade gets max 2 attacks, BUT casting a 1-Action Spell locks immediately!
        $next = $this->getJson("/api/campaigns/{$campaign->id}/combat")->assertOk()->json();
        $this->assertSame(2, $next['combat']['attacks_max_this_turn']);

        Sanctum::actingAs($warlock);
        $this->postJson("/api/campaigns/{$campaign->id}/combat/draft-action", [
            'actor_name' => 'Vex',
            'target_id' => $troll['id'],
            'action_name' => 'Eldritch Blast',
            'action_type' => 'action',
            'roll_type' => 'attack',
            'is_weapon_attack' => false,
            'attack_natural_d20' => 15,
            'attack_bonus' => 7,
            'attack_total' => 22,
            'damage_total' => 8,
        ])->assertOk();

        $warlockUnit = collect($next['combatants'])->firstWhere('character_sheet_id', $warlockSheet->id);
        $this->assertTrue(CampaignCombatant::find($warlockUnit['id'])->action_used);

        // 2nd attack after a spell is blocked
        $this->postJson("/api/campaigns/{$campaign->id}/combat/draft-action", [
            'actor_name' => 'Vex',
            'target_id' => $troll['id'],
            'action_name' => 'Pact Blade',
            'action_type' => 'action',
            'roll_type' => 'attack',
            'is_weapon_attack' => true,
            'attack_total' => 20,
            'damage_total' => 7,
        ])->assertForbidden();
    }
}
