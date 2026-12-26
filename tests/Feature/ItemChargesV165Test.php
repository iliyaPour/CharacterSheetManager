<?php

namespace Tests\Feature;

use App\Models\Campaign;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class ItemChargesV165Test extends TestCase
{
    use RefreshDatabase;

    public function test_dm_can_create_and_update_campaign_item_with_charges_and_null_legacy(): void
    {
        $dm = User::factory()->create();
        $campaign = Campaign::create([
            'dm_id' => $dm->id,
            'name' => 'Armory Charges Table',
            'invite_code' => 'CHG165',
        ]);

        Sanctum::actingAs($dm);

        $created = $this->postJson("/api/campaigns/{$campaign->id}/items", [
            'name' => 'Staff of Fire',
            'name_fa' => 'عصای آتش',
            'type' => 'wondrous',
            'attack_stat' => 'none',
            'charges' => [
                'max' => 10,
                'current' => 15, // should clamp down to 10
                'recharge_rule' => 'dawn',
                'recharge_dice' => '1d6+1',
            ],
        ])->assertCreated()->json();

        $this->assertSame(10, $created['charges']['max']);
        $this->assertSame(10, $created['charges']['current']);
        $this->assertSame('dawn', $created['charges']['recharge_rule']);
        $this->assertSame('1d6+1', $created['charges']['recharge_dice']);

        // Updating without charges resets to null cleanly (backward compatible)
        $updated = $this->putJson("/api/campaigns/{$campaign->id}/items/{$created['id']}", [
            'name' => 'Staff of Fire',
            'type' => 'wondrous',
            'attack_stat' => 'none',
            'charges' => null,
        ])->assertOk()->json();

        $this->assertNull($updated['charges']);
    }
}
