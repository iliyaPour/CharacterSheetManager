// Complete D&D 5e Classes, Subclasses, XP Progression & Multiclassing Engine
// Extracted directly from Yadollah's Guide to D&D:
//   - Chapter 1: XP & Leveling (p. 36)
//   - Chapter 3: All 13 Classes & 82 Subclasses (pp. 66-260)
//   - Chapter 6: Multiclassing Prerequisites, Proficiencies & Spell Slots (pp. 302-305)
// Drop directly into: resources/js/data/yadollahClasses.js

export const XP_PROGRESSION = [
  {
    "level": 1,
    "xp": 0,
    "proficiency_bonus": 2,
    "tier": 1,
    "tier_fa": "رده ۱ (کارآموز)"
  },
  {
    "level": 2,
    "xp": 300,
    "proficiency_bonus": 2,
    "tier": 1,
    "tier_fa": "رده ۱ (کارآموز)"
  },
  {
    "level": 3,
    "xp": 900,
    "proficiency_bonus": 2,
    "tier": 1,
    "tier_fa": "رده ۱ (کارآموز)"
  },
  {
    "level": 4,
    "xp": 2700,
    "proficiency_bonus": 2,
    "tier": 1,
    "tier_fa": "رده ۱ (کارآموز)"
  },
  {
    "level": 5,
    "xp": 6500,
    "proficiency_bonus": 3,
    "tier": 2,
    "tier_fa": "رده ۲ (قهرمانان قلمرو)"
  },
  {
    "level": 6,
    "xp": 14000,
    "proficiency_bonus": 3,
    "tier": 2,
    "tier_fa": "رده ۲ (قهرمانان قلمرو)"
  },
  {
    "level": 7,
    "xp": 23000,
    "proficiency_bonus": 3,
    "tier": 2,
    "tier_fa": "رده ۲ (قهرمانان قلمرو)"
  },
  {
    "level": 8,
    "xp": 34000,
    "proficiency_bonus": 3,
    "tier": 2,
    "tier_fa": "رده ۲ (قهرمانان قلمرو)"
  },
  {
    "level": 9,
    "xp": 48000,
    "proficiency_bonus": 4,
    "tier": 2,
    "tier_fa": "رده ۲ (قهرمانان قلمرو)"
  },
  {
    "level": 10,
    "xp": 64000,
    "proficiency_bonus": 4,
    "tier": 2,
    "tier_fa": "رده ۲ (قهرمانان قلمرو)"
  },
  {
    "level": 11,
    "xp": 85000,
    "proficiency_bonus": 4,
    "tier": 3,
    "tier_fa": "رده ۳ (اساتید قلمرو)"
  },
  {
    "level": 12,
    "xp": 100000,
    "proficiency_bonus": 4,
    "tier": 3,
    "tier_fa": "رده ۳ (اساتید قلمرو)"
  },
  {
    "level": 13,
    "xp": 120000,
    "proficiency_bonus": 5,
    "tier": 3,
    "tier_fa": "رده ۳ (اساتید قلمرو)"
  },
  {
    "level": 14,
    "xp": 140000,
    "proficiency_bonus": 5,
    "tier": 3,
    "tier_fa": "رده ۳ (اساتید قلمرو)"
  },
  {
    "level": 15,
    "xp": 165000,
    "proficiency_bonus": 5,
    "tier": 3,
    "tier_fa": "رده ۳ (اساتید قلمرو)"
  },
  {
    "level": 16,
    "xp": 195000,
    "proficiency_bonus": 5,
    "tier": 3,
    "tier_fa": "رده ۳ (اساتید قلمرو)"
  },
  {
    "level": 17,
    "xp": 225000,
    "proficiency_bonus": 6,
    "tier": 4,
    "tier_fa": "رده ۴ (قهرمانان افسانه‌ای)"
  },
  {
    "level": 18,
    "xp": 265000,
    "proficiency_bonus": 6,
    "tier": 4,
    "tier_fa": "رده ۴ (قهرمانان افسانه‌ای)"
  },
  {
    "level": 19,
    "xp": 305000,
    "proficiency_bonus": 6,
    "tier": 4,
    "tier_fa": "رده ۴ (قهرمانان افسانه‌ای)"
  },
  {
    "level": 20,
    "xp": 355000,
    "proficiency_bonus": 6,
    "tier": 4,
    "tier_fa": "رده ۴ (قهرمانان افسانه‌ای)"
  }
];

export const MULTICLASS_SPELL_SLOTS = {
  "1": [
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "2": [
    3,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "3": [
    4,
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "4": [
    4,
    3,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "5": [
    4,
    3,
    2,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "6": [
    4,
    3,
    3,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "7": [
    4,
    3,
    3,
    1,
    0,
    0,
    0,
    0,
    0
  ],
  "8": [
    4,
    3,
    3,
    2,
    0,
    0,
    0,
    0,
    0
  ],
  "9": [
    4,
    3,
    3,
    3,
    1,
    0,
    0,
    0,
    0
  ],
  "10": [
    4,
    3,
    3,
    3,
    2,
    0,
    0,
    0,
    0
  ],
  "11": [
    4,
    3,
    3,
    3,
    2,
    1,
    0,
    0,
    0
  ],
  "12": [
    4,
    3,
    3,
    3,
    2,
    1,
    0,
    0,
    0
  ],
  "13": [
    4,
    3,
    3,
    3,
    2,
    1,
    1,
    0,
    0
  ],
  "14": [
    4,
    3,
    3,
    3,
    2,
    1,
    1,
    0,
    0
  ],
  "15": [
    4,
    3,
    3,
    3,
    2,
    1,
    1,
    1,
    0
  ],
  "16": [
    4,
    3,
    3,
    3,
    2,
    1,
    1,
    1,
    0
  ],
  "17": [
    4,
    3,
    3,
    3,
    2,
    1,
    1,
    1,
    1
  ],
  "18": [
    4,
    3,
    3,
    3,
    3,
    1,
    1,
    1,
    1
  ],
  "19": [
    4,
    3,
    3,
    3,
    3,
    2,
    1,
    1,
    1
  ],
  "20": [
    4,
    3,
    3,
    3,
    3,
    2,
    2,
    1,
    1
  ]
};

export const HALF_CASTER_SPELL_SLOTS = {
  "1": [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "2": [
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "3": [
    3,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "4": [
    3,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "5": [
    4,
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "6": [
    4,
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "7": [
    4,
    3,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "8": [
    4,
    3,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "9": [
    4,
    3,
    2,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "10": [
    4,
    3,
    2,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "11": [
    4,
    3,
    3,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "12": [
    4,
    3,
    3,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "13": [
    4,
    3,
    3,
    1,
    0,
    0,
    0,
    0,
    0
  ],
  "14": [
    4,
    3,
    3,
    1,
    0,
    0,
    0,
    0,
    0
  ],
  "15": [
    4,
    3,
    3,
    2,
    0,
    0,
    0,
    0,
    0
  ],
  "16": [
    4,
    3,
    3,
    2,
    0,
    0,
    0,
    0,
    0
  ],
  "17": [
    4,
    3,
    3,
    3,
    1,
    0,
    0,
    0,
    0
  ],
  "18": [
    4,
    3,
    3,
    3,
    1,
    0,
    0,
    0,
    0
  ],
  "19": [
    4,
    3,
    3,
    3,
    2,
    0,
    0,
    0,
    0
  ],
  "20": [
    4,
    3,
    3,
    3,
    2,
    0,
    0,
    0,
    0
  ]
};

export const ARTIFICER_SPELL_SLOTS = {
  "1": [
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "2": [
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "3": [
    3,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "4": [
    3,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "5": [
    4,
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "6": [
    4,
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "7": [
    4,
    3,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "8": [
    4,
    3,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "9": [
    4,
    3,
    2,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "10": [
    4,
    3,
    2,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "11": [
    4,
    3,
    3,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "12": [
    4,
    3,
    3,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "13": [
    4,
    3,
    3,
    1,
    0,
    0,
    0,
    0,
    0
  ],
  "14": [
    4,
    3,
    3,
    1,
    0,
    0,
    0,
    0,
    0
  ],
  "15": [
    4,
    3,
    3,
    2,
    0,
    0,
    0,
    0,
    0
  ],
  "16": [
    4,
    3,
    3,
    2,
    0,
    0,
    0,
    0,
    0
  ],
  "17": [
    4,
    3,
    3,
    3,
    1,
    0,
    0,
    0,
    0
  ],
  "18": [
    4,
    3,
    3,
    3,
    1,
    0,
    0,
    0,
    0
  ],
  "19": [
    4,
    3,
    3,
    3,
    2,
    0,
    0,
    0,
    0
  ],
  "20": [
    4,
    3,
    3,
    3,
    2,
    0,
    0,
    0,
    0
  ]
};

export const THIRD_CASTER_SPELL_SLOTS = {
  "1": [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "2": [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "3": [
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "4": [
    3,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "5": [
    3,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "6": [
    3,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "7": [
    4,
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "8": [
    4,
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "9": [
    4,
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "10": [
    4,
    3,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "11": [
    4,
    3,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "12": [
    4,
    3,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "13": [
    4,
    3,
    2,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "14": [
    4,
    3,
    2,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "15": [
    4,
    3,
    2,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "16": [
    4,
    3,
    3,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "17": [
    4,
    3,
    3,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "18": [
    4,
    3,
    3,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "19": [
    4,
    3,
    3,
    1,
    0,
    0,
    0,
    0,
    0
  ],
  "20": [
    4,
    3,
    3,
    1,
    0,
    0,
    0,
    0,
    0
  ]
};

export const WARLOCK_PACT_MAGIC = {
  "1": {
    "slots": 1,
    "slot_level": 1,
    "cantrips": 2,
    "spells_known": 2,
    "invocations": 0
  },
  "2": {
    "slots": 2,
    "slot_level": 1,
    "cantrips": 2,
    "spells_known": 3,
    "invocations": 2
  },
  "3": {
    "slots": 2,
    "slot_level": 2,
    "cantrips": 2,
    "spells_known": 4,
    "invocations": 2
  },
  "4": {
    "slots": 2,
    "slot_level": 2,
    "cantrips": 3,
    "spells_known": 5,
    "invocations": 2
  },
  "5": {
    "slots": 2,
    "slot_level": 3,
    "cantrips": 3,
    "spells_known": 6,
    "invocations": 3
  },
  "6": {
    "slots": 2,
    "slot_level": 3,
    "cantrips": 3,
    "spells_known": 7,
    "invocations": 3
  },
  "7": {
    "slots": 2,
    "slot_level": 4,
    "cantrips": 3,
    "spells_known": 8,
    "invocations": 4
  },
  "8": {
    "slots": 2,
    "slot_level": 4,
    "cantrips": 3,
    "spells_known": 9,
    "invocations": 4
  },
  "9": {
    "slots": 2,
    "slot_level": 5,
    "cantrips": 3,
    "spells_known": 10,
    "invocations": 5
  },
  "10": {
    "slots": 2,
    "slot_level": 5,
    "cantrips": 4,
    "spells_known": 10,
    "invocations": 5
  },
  "11": {
    "slots": 3,
    "slot_level": 5,
    "cantrips": 4,
    "spells_known": 11,
    "invocations": 5
  },
  "12": {
    "slots": 3,
    "slot_level": 5,
    "cantrips": 4,
    "spells_known": 11,
    "invocations": 6
  },
  "13": {
    "slots": 3,
    "slot_level": 5,
    "cantrips": 4,
    "spells_known": 12,
    "invocations": 6
  },
  "14": {
    "slots": 3,
    "slot_level": 5,
    "cantrips": 4,
    "spells_known": 12,
    "invocations": 6
  },
  "15": {
    "slots": 3,
    "slot_level": 5,
    "cantrips": 4,
    "spells_known": 13,
    "invocations": 7
  },
  "16": {
    "slots": 3,
    "slot_level": 5,
    "cantrips": 4,
    "spells_known": 13,
    "invocations": 7
  },
  "17": {
    "slots": 4,
    "slot_level": 5,
    "cantrips": 4,
    "spells_known": 14,
    "invocations": 7
  },
  "18": {
    "slots": 4,
    "slot_level": 5,
    "cantrips": 4,
    "spells_known": 14,
    "invocations": 8
  },
  "19": {
    "slots": 4,
    "slot_level": 5,
    "cantrips": 4,
    "spells_known": 15,
    "invocations": 8
  },
  "20": {
    "slots": 4,
    "slot_level": 5,
    "cantrips": 4,
    "spells_known": 15,
    "invocations": 8
  }
};

export const YADOLLAH_CLASSES = [
  {
    "id": "artificer",
    "name": "Artificer",
    "name_fa": "آرتیفیسر (Artificer)",
    "yadollah_page": 68,
    "description": "Masters of invention who use ingenuity and magic to unlock extraordinary capabilities in objects.",
    "description_fa": "اساتید اختراع؛ از نبوغ و جادو برای ساخت اشیاء خارق‌العاده استفاده می‌کنند.",
    "hit_die": 8,
    "hp_level_1": 8,
    "hp_avg_per_level": 5,
    "primary_abilities": [
      "INT"
    ],
    "saving_throws": [
      "CON",
      "INT"
    ],
    "armor_proficiencies": [
      "Light Armor",
      "Medium Armor",
      "Shields"
    ],
    "weapon_proficiencies": [
      "Simple Weapons"
    ],
    "tool_proficiencies": [
      "Thieves' Tools",
      "Tinker's Tools",
      "One Artisan's Tools"
    ],
    "skill_choices_count": 2,
    "skill_choices": [
      "Arcana",
      "History",
      "Investigation",
      "Medicine",
      "Nature",
      "Perception",
      "Sleight of Hand"
    ],
    "starting_gold_dice": "5d4*10",
    "starting_equipment_fa": "۲ سلاح ساده، Light Crossbow با ۲۰ تیر، Studded Leather یا Scale Mail، Thieves' Tools و Dungeoneer's Pack",
    "spellcasting": {
      "type": "artificer",
      "ability": "INT",
      "starts_at_level": 1,
      "preparation": "prepared",
      "ritual_casting": true,
      "cantrips_by_level": [
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        3,
        3,
        3,
        3,
        4,
        4,
        4,
        4,
        4,
        4,
        4
      ]
    },
    "subclass_level": 3,
    "subclass_title": "Artificer Specialist",
    "subclass_title_fa": "تخصص آرتیفیسر (Artificer Specialist)",
    "subclasses": [
      {
        "id": "alchemist",
        "name": "Alchemist",
        "name_fa": "کیمیاگر (Alchemist)",
        "yadollah_page": 74
      },
      {
        "id": "armorer",
        "name": "Armorer",
        "name_fa": "زره‌ساز (Armorer)",
        "yadollah_page": 76
      },
      {
        "id": "artillerist",
        "name": "Artillerist",
        "name_fa": "توپچی جادویی (Artillerist)",
        "yadollah_page": 78
      },
      {
        "id": "battle-smith",
        "name": "Battle Smith",
        "name_fa": "آهنگر نبرد (Battle Smith)",
        "yadollah_page": 80
      }
    ],
    "asi_levels": [
      4,
      8,
      12,
      16,
      19
    ],
    "features_by_level": {
      "1": [
        "Magical Tinkering",
        "Spellcasting",
        "Optional: Firearm Proficiency"
      ],
      "2": [
        "Infuse Item"
      ],
      "3": [
        "Artificer Specialist",
        "The Right Tool for the Job"
      ],
      "4": [
        "Ability Score Improvement"
      ],
      "5": [
        "Artificer Specialist Feature"
      ],
      "6": [
        "Tool Expertise"
      ],
      "7": [
        "Flash of Genius"
      ],
      "8": [
        "Ability Score Improvement"
      ],
      "9": [
        "Artificer Specialist Feature"
      ],
      "10": [
        "Magic Item Adept"
      ],
      "11": [
        "Spell-Storing Item"
      ],
      "12": [
        "Ability Score Improvement"
      ],
      "13": [],
      "14": [
        "Magic Item Savant"
      ],
      "15": [
        "Artificer Specialist Feature"
      ],
      "16": [
        "Ability Score Improvement"
      ],
      "17": [],
      "18": [
        "Magic Item Master"
      ],
      "19": [
        "Ability Score Improvement"
      ],
      "20": [
        "Soul of Artifice"
      ]
    },
    "class_resources": {
      "infusions_known": [
        0,
        4,
        4,
        4,
        4,
        6,
        6,
        6,
        6,
        8,
        8,
        8,
        8,
        10,
        10,
        10,
        10,
        12,
        12,
        12
      ],
      "infused_items": [
        0,
        2,
        2,
        2,
        2,
        3,
        3,
        3,
        3,
        4,
        4,
        4,
        4,
        5,
        5,
        5,
        5,
        6,
        6,
        6
      ]
    },
    "multiclass": {
      "prerequisites": [
        {
          "ability": "INT",
          "min": 13
        }
      ],
      "prerequisite_logic": "AND",
      "proficiencies_gained": [
        "Light Armor",
        "Medium Armor",
        "Shields",
        "Thieves' Tools",
        "Tinker's Tools"
      ],
      "proficiencies_gained_fa": "زره سبک، زره متوسط، سپر، Thieves' Tools و Tinker's Tools"
    }
  },
  {
    "id": "barbarian",
    "name": "Barbarian",
    "name_fa": "باربارین (Barbarian)",
    "yadollah_page": 88,
    "description": "A fierce warrior of primitive background who can enter a battle rage.",
    "description_fa": "جنگجویی بدوی و خشن که با استفاده از خشم (Rage) قدرت جنگیدن خود را افزایش می‌دهد.",
    "hit_die": 12,
    "hp_level_1": 12,
    "hp_avg_per_level": 7,
    "primary_abilities": [
      "STR"
    ],
    "saving_throws": [
      "STR",
      "CON"
    ],
    "armor_proficiencies": [
      "Light Armor",
      "Medium Armor",
      "Shields"
    ],
    "weapon_proficiencies": [
      "Simple Weapons",
      "Martial Weapons"
    ],
    "tool_proficiencies": [],
    "skill_choices_count": 2,
    "skill_choices": [
      "Animal Handling",
      "Athletics",
      "Intimidation",
      "Nature",
      "Perception",
      "Survival"
    ],
    "starting_gold_dice": "2d4*10",
    "starting_equipment_fa": "Greataxe (یا یک سلاح نظامی)، دو Handaxe (یا یک سلاح ساده)، Explorer's Pack و ۴ عدد Javelin",
    "spellcasting": {
      "type": "none",
      "ability": null,
      "starts_at_level": null,
      "preparation": null,
      "ritual_casting": false
    },
    "subclass_level": 3,
    "subclass_title": "Primal Path",
    "subclass_title_fa": "مسیر اولیه (Primal Path)",
    "subclasses": [
      {
        "id": "ancestral-guardian",
        "name": "Path of the Ancestral Guardian",
        "name_fa": "مسیر نگهبان اجداد (Ancestral Guardian)",
        "yadollah_page": 93
      },
      {
        "id": "battlerager",
        "name": "Path of the Battlerager",
        "name_fa": "مسیر خشم‌رزم (Battlerager)",
        "yadollah_page": 93
      },
      {
        "id": "berserker",
        "name": "Path of the Berserker",
        "name_fa": "مسیر دیوانه نبرد (Berserker)",
        "yadollah_page": 94
      },
      {
        "id": "storm-herald",
        "name": "Path of the Storm Herald",
        "name_fa": "مسیر پیام‌آور طوفان (Storm Herald)",
        "yadollah_page": 95
      },
      {
        "id": "totem-warrior",
        "name": "Path of the Totem Warrior",
        "name_fa": "مسیر جنگجوی توتم (Totem Warrior)",
        "yadollah_page": 96
      },
      {
        "id": "zealot",
        "name": "Path of the Zealot",
        "name_fa": "مسیر متعصب الهی (Zealot)",
        "yadollah_page": 98
      }
    ],
    "asi_levels": [
      4,
      8,
      12,
      16,
      19
    ],
    "features_by_level": {
      "1": [
        "Rage",
        "Unarmored Defense"
      ],
      "2": [
        "Danger Sense",
        "Reckless Attack"
      ],
      "3": [
        "Primal Path"
      ],
      "4": [
        "Ability Score Improvement"
      ],
      "5": [
        "Extra Attack",
        "Fast Movement"
      ],
      "6": [
        "Path Feature"
      ],
      "7": [
        "Feral Instinct"
      ],
      "8": [
        "Ability Score Improvement"
      ],
      "9": [
        "Brutal Critical (1 Die)"
      ],
      "10": [
        "Path Feature"
      ],
      "11": [
        "Relentless Rage"
      ],
      "12": [
        "Ability Score Improvement"
      ],
      "13": [
        "Brutal Critical (2 Dice)"
      ],
      "14": [
        "Path Feature"
      ],
      "15": [
        "Persistent Rage"
      ],
      "16": [
        "Ability Score Improvement"
      ],
      "17": [
        "Brutal Critical (3 Dice)"
      ],
      "18": [
        "Indomitable Might"
      ],
      "19": [
        "Ability Score Improvement"
      ],
      "20": [
        "Primal Champion"
      ]
    },
    "class_resources": {
      "rages": [
        2,
        2,
        3,
        3,
        3,
        4,
        4,
        4,
        4,
        4,
        4,
        5,
        5,
        5,
        5,
        5,
        6,
        6,
        6,
        "Unlimited"
      ],
      "rage_damage": [
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        3,
        3,
        3,
        3,
        3,
        3,
        3,
        4,
        4,
        4,
        4,
        4
      ]
    },
    "multiclass": {
      "prerequisites": [
        {
          "ability": "STR",
          "min": 13
        }
      ],
      "prerequisite_logic": "AND",
      "proficiencies_gained": [
        "Shields",
        "Simple Weapons",
        "Martial Weapons"
      ],
      "proficiencies_gained_fa": "سپر، سلاح‌های ساده و سلاح‌های نظامی"
    }
  },
  {
    "id": "bard",
    "name": "Bard",
    "name_fa": "بارد (Bard)",
    "yadollah_page": 99,
    "description": "An inspiring magician whose power echoes the music of creation.",
    "description_fa": "جادوگری الهام‌بخش که از نیروی هنر و موسیقی برای کمک به یاران و شکست دشمنان استفاده می‌کند.",
    "hit_die": 8,
    "hp_level_1": 8,
    "hp_avg_per_level": 5,
    "primary_abilities": [
      "CHA"
    ],
    "saving_throws": [
      "DEX",
      "CHA"
    ],
    "armor_proficiencies": [
      "Light Armor"
    ],
    "weapon_proficiencies": [
      "Simple Weapons",
      "Hand Crossbow",
      "Longsword",
      "Rapier",
      "Shortsword"
    ],
    "tool_proficiencies": [
      "Three Musical Instruments"
    ],
    "skill_choices_count": 3,
    "skill_choices": [
      "Acrobatics",
      "Animal Handling",
      "Arcana",
      "Athletics",
      "Deception",
      "History",
      "Insight",
      "Intimidation",
      "Investigation",
      "Medicine",
      "Nature",
      "Perception",
      "Performance",
      "Persuasion",
      "Religion",
      "Sleight of Hand",
      "Stealth",
      "Survival"
    ],
    "starting_gold_dice": "5d4*10",
    "starting_equipment_fa": "Rapier یا Longsword (یا سلاح ساده)، Diplomat's یا Entertainer's Pack، یک ساز، Light Armor و Dagger",
    "spellcasting": {
      "type": "full",
      "ability": "CHA",
      "starts_at_level": 1,
      "preparation": "known",
      "ritual_casting": true,
      "cantrips_by_level": [
        2,
        2,
        2,
        3,
        3,
        3,
        3,
        3,
        3,
        4,
        4,
        4,
        4,
        4,
        4,
        4,
        4,
        4,
        4,
        4
      ],
      "spells_known_by_level": [
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12,
        14,
        15,
        15,
        16,
        18,
        19,
        19,
        20,
        22,
        22,
        22
      ]
    },
    "subclass_level": 3,
    "subclass_title": "Bard College",
    "subclass_title_fa": "کالج بارد (Bard College)",
    "subclasses": [
      {
        "id": "eloquence",
        "name": "College of Eloquence",
        "name_fa": "کالج سخنوری (Eloquence)",
        "yadollah_page": 105
      },
      {
        "id": "glamour",
        "name": "College of Glamour",
        "name_fa": "کالج افسون پریان (Glamour)",
        "yadollah_page": 106
      },
      {
        "id": "lore",
        "name": "College of Lore",
        "name_fa": "کالج دانش (Lore)",
        "yadollah_page": 107
      },
      {
        "id": "swords",
        "name": "College of Swords",
        "name_fa": "کالج شمشیرها (Swords)",
        "yadollah_page": 107
      },
      {
        "id": "valor",
        "name": "College of Valor",
        "name_fa": "کالج شجاعت (Valor)",
        "yadollah_page": 108
      },
      {
        "id": "whispers",
        "name": "College of Whispers",
        "name_fa": "کالج نجواها (Whispers)",
        "yadollah_page": 109
      }
    ],
    "asi_levels": [
      4,
      8,
      12,
      16,
      19
    ],
    "features_by_level": {
      "1": [
        "Bardic Inspiration (d6)",
        "Spellcasting"
      ],
      "2": [
        "Jack of All Trades",
        "Song of Rest (d6)"
      ],
      "3": [
        "Bard College",
        "Expertise"
      ],
      "4": [
        "Ability Score Improvement"
      ],
      "5": [
        "Bardic Inspiration (d8)",
        "Font of Inspiration"
      ],
      "6": [
        "Countercharm",
        "Bard College Feature"
      ],
      "7": [],
      "8": [
        "Ability Score Improvement"
      ],
      "9": [
        "Song of Rest (d8)"
      ],
      "10": [
        "Bardic Inspiration (d10)",
        "Expertise",
        "Magical Secrets"
      ],
      "11": [],
      "12": [
        "Ability Score Improvement"
      ],
      "13": [
        "Song of Rest (d10)"
      ],
      "14": [
        "Magical Secrets",
        "Bard College Feature"
      ],
      "15": [
        "Bardic Inspiration (d12)"
      ],
      "16": [
        "Ability Score Improvement"
      ],
      "17": [
        "Song of Rest (d12)"
      ],
      "18": [
        "Magical Secrets"
      ],
      "19": [
        "Ability Score Improvement"
      ],
      "20": [
        "Superior Inspiration"
      ]
    },
    "class_resources": {
      "bardic_inspiration_die": [
        "1d6",
        "1d6",
        "1d6",
        "1d6",
        "1d8",
        "1d8",
        "1d8",
        "1d8",
        "1d8",
        "1d10",
        "1d10",
        "1d10",
        "1d10",
        "1d10",
        "1d12",
        "1d12",
        "1d12",
        "1d12",
        "1d12",
        "1d12"
      ],
      "song_of_rest_die": [
        null,
        "1d6",
        "1d6",
        "1d6",
        "1d6",
        "1d6",
        "1d6",
        "1d6",
        "1d8",
        "1d8",
        "1d8",
        "1d8",
        "1d10",
        "1d10",
        "1d10",
        "1d10",
        "1d12",
        "1d12",
        "1d12",
        "1d12"
      ]
    },
    "multiclass": {
      "prerequisites": [
        {
          "ability": "CHA",
          "min": 13
        }
      ],
      "prerequisite_logic": "AND",
      "proficiencies_gained": [
        "Light Armor",
        "One Skill",
        "One Musical Instrument"
      ],
      "proficiencies_gained_fa": "زره سبک، یک مهارت به انتخاب خود، یک ساز موسیقی"
    }
  },
  {
    "id": "cleric",
    "name": "Cleric",
    "name_fa": "کلریک (Cleric)",
    "yadollah_page": 111,
    "description": "A priestly champion who wields divine magic in service of a higher power.",
    "description_fa": "کشیشی قهرمان که جادوی الهی را در خدمت قدرتی والا به کار می‌گیرد.",
    "hit_die": 8,
    "hp_level_1": 8,
    "hp_avg_per_level": 5,
    "primary_abilities": [
      "WIS"
    ],
    "saving_throws": [
      "WIS",
      "CHA"
    ],
    "armor_proficiencies": [
      "Light Armor",
      "Medium Armor",
      "Shields"
    ],
    "weapon_proficiencies": [
      "Simple Weapons"
    ],
    "tool_proficiencies": [],
    "skill_choices_count": 2,
    "skill_choices": [
      "History",
      "Insight",
      "Medicine",
      "Persuasion",
      "Religion"
    ],
    "starting_gold_dice": "5d4*10",
    "starting_equipment_fa": "Mace یا Warhammer، Scale Mail یا Leather یا Chain Mail، Light Crossbow (۲۰ تیر) یا سلاح ساده، Priest's یا Explorer's Pack، Shield و Holy Symbol",
    "spellcasting": {
      "type": "full",
      "ability": "WIS",
      "starts_at_level": 1,
      "preparation": "prepared",
      "ritual_casting": true,
      "cantrips_by_level": [
        3,
        3,
        3,
        4,
        4,
        4,
        4,
        4,
        4,
        5,
        5,
        5,
        5,
        5,
        5,
        5,
        5,
        5,
        5,
        5
      ]
    },
    "subclass_level": 1,
    "subclass_title": "Divine Domain",
    "subclass_title_fa": "قلمرو الهی (Divine Domain)",
    "subclasses": [
      {
        "id": "arcana",
        "name": "Arcana Domain",
        "name_fa": "قلمرو آرکانا (Arcana)",
        "yadollah_page": 117
      },
      {
        "id": "death",
        "name": "Death Domain",
        "name_fa": "قلمرو مرگ (Death)",
        "yadollah_page": 118
      },
      {
        "id": "forge",
        "name": "Forge Domain",
        "name_fa": "قلمرو آهنگری (Forge)",
        "yadollah_page": 119
      },
      {
        "id": "grave",
        "name": "Grave Domain",
        "name_fa": "قلمرو گور (Grave)",
        "yadollah_page": 120
      },
      {
        "id": "knowledge",
        "name": "Knowledge Domain",
        "name_fa": "قلمرو دانش (Knowledge)",
        "yadollah_page": 121
      },
      {
        "id": "life",
        "name": "Life Domain",
        "name_fa": "قلمرو حیات (Life)",
        "yadollah_page": 122
      },
      {
        "id": "light",
        "name": "Light Domain",
        "name_fa": "قلمرو نور (Light)",
        "yadollah_page": 123
      },
      {
        "id": "nature",
        "name": "Nature Domain",
        "name_fa": "قلمرو طبیعت (Nature)",
        "yadollah_page": 124
      },
      {
        "id": "order",
        "name": "Order Domain",
        "name_fa": "قلمرو نظم (Order)",
        "yadollah_page": 125
      },
      {
        "id": "tempest",
        "name": "Tempest Domain",
        "name_fa": "قلمرو طوفان (Tempest)",
        "yadollah_page": 126
      },
      {
        "id": "trickery",
        "name": "Trickery Domain",
        "name_fa": "قلمرو فریب (Trickery)",
        "yadollah_page": 127
      },
      {
        "id": "war",
        "name": "War Domain",
        "name_fa": "قلمرو جنگ (War)",
        "yadollah_page": 129
      }
    ],
    "asi_levels": [
      4,
      8,
      12,
      16,
      19
    ],
    "features_by_level": {
      "1": [
        "Spellcasting",
        "Divine Domain"
      ],
      "2": [
        "Channel Divinity (1/rest)",
        "Divine Domain Feature"
      ],
      "3": [],
      "4": [
        "Ability Score Improvement"
      ],
      "5": [
        "Destroy Undead (CR 1/2)"
      ],
      "6": [
        "Channel Divinity (2/rest)",
        "Divine Domain Feature"
      ],
      "7": [],
      "8": [
        "Ability Score Improvement",
        "Destroy Undead (CR 1)",
        "Divine Domain Feature"
      ],
      "9": [],
      "10": [
        "Divine Intervention"
      ],
      "11": [
        "Destroy Undead (CR 2)"
      ],
      "12": [
        "Ability Score Improvement"
      ],
      "13": [],
      "14": [
        "Destroy Undead (CR 3)"
      ],
      "15": [],
      "16": [
        "Ability Score Improvement"
      ],
      "17": [
        "Destroy Undead (CR 4)",
        "Divine Domain Feature"
      ],
      "18": [
        "Channel Divinity (3/rest)"
      ],
      "19": [
        "Ability Score Improvement"
      ],
      "20": [
        "Divine Intervention Improvement"
      ]
    },
    "class_resources": {
      "channel_divinity": [
        0,
        1,
        1,
        1,
        1,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        3,
        3,
        3
      ]
    },
    "multiclass": {
      "prerequisites": [
        {
          "ability": "WIS",
          "min": 13
        }
      ],
      "prerequisite_logic": "AND",
      "proficiencies_gained": [
        "Light Armor",
        "Medium Armor",
        "Shields"
      ],
      "proficiencies_gained_fa": "زره سبک، زره متوسط و سپر"
    }
  },
  {
    "id": "druid",
    "name": "Druid",
    "name_fa": "دروئید (Druid)",
    "yadollah_page": 130,
    "description": "A priest of the Old Faith, wielding the powers of nature and adopting animal forms.",
    "description_fa": "کاهنی از ادیان باستانی که قدرت جادویی خود را از طبیعت می‌گیرد و می‌تواند به حیوانات تبدیل شود.",
    "hit_die": 8,
    "hp_level_1": 8,
    "hp_avg_per_level": 5,
    "primary_abilities": [
      "WIS"
    ],
    "saving_throws": [
      "INT",
      "WIS"
    ],
    "armor_proficiencies": [
      "Light Armor (nonmetal)",
      "Medium Armor (nonmetal)",
      "Shields (nonmetal)"
    ],
    "weapon_proficiencies": [
      "Club",
      "Dagger",
      "Dart",
      "Javelin",
      "Mace",
      "Quarterstaff",
      "Scimitar",
      "Sickle",
      "Sling",
      "Spear"
    ],
    "tool_proficiencies": [
      "Herbalism Kit"
    ],
    "skill_choices_count": 2,
    "skill_choices": [
      "Arcana",
      "Animal Handling",
      "Insight",
      "Medicine",
      "Nature",
      "Perception",
      "Religion",
      "Survival"
    ],
    "starting_gold_dice": "2d4*10",
    "starting_equipment_fa": "سپر چوبی یا سلاح ساده، Scimitar یا سلاح ساده نزدیک‌زن، Leather Armor، Explorer's Pack و Druidic Focus",
    "spellcasting": {
      "type": "full",
      "ability": "WIS",
      "starts_at_level": 1,
      "preparation": "prepared",
      "ritual_casting": true,
      "cantrips_by_level": [
        2,
        2,
        2,
        3,
        3,
        3,
        3,
        3,
        3,
        4,
        4,
        4,
        4,
        4,
        4,
        4,
        4,
        4,
        4,
        4
      ]
    },
    "subclass_level": 2,
    "subclass_title": "Druid Circle",
    "subclass_title_fa": "حلقه دروئید (Druid Circle)",
    "subclasses": [
      {
        "id": "land",
        "name": "Circle of the Land",
        "name_fa": "حلقه سرزمین (Land)",
        "yadollah_page": 136
      },
      {
        "id": "moon",
        "name": "Circle of the Moon",
        "name_fa": "حلقه ماه (Moon)",
        "yadollah_page": 137
      },
      {
        "id": "dreams",
        "name": "Circle of the Dreams",
        "name_fa": "حلقه رؤیاها (Dreams)",
        "yadollah_page": 138
      },
      {
        "id": "shepherd",
        "name": "Circle of the Shepherd",
        "name_fa": "حلقه شبان (Shepherd)",
        "yadollah_page": 138
      }
    ],
    "asi_levels": [
      4,
      8,
      12,
      16,
      19
    ],
    "features_by_level": {
      "1": [
        "Druidic",
        "Spellcasting"
      ],
      "2": [
        "Wild Shape",
        "Druid Circle"
      ],
      "3": [],
      "4": [
        "Wild Shape Improvement",
        "Ability Score Improvement"
      ],
      "5": [],
      "6": [
        "Druid Circle Feature"
      ],
      "7": [],
      "8": [
        "Wild Shape Improvement",
        "Ability Score Improvement"
      ],
      "9": [],
      "10": [
        "Druid Circle Feature"
      ],
      "11": [],
      "12": [
        "Ability Score Improvement"
      ],
      "13": [],
      "14": [
        "Druid Circle Feature"
      ],
      "15": [],
      "16": [
        "Ability Score Improvement"
      ],
      "17": [],
      "18": [
        "Timeless Body",
        "Beast Spells"
      ],
      "19": [
        "Ability Score Improvement"
      ],
      "20": [
        "Archdruid"
      ]
    },
    "class_resources": {
      "wild_shape_uses": [
        0,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        2,
        "Unlimited"
      ]
    },
    "multiclass": {
      "prerequisites": [
        {
          "ability": "WIS",
          "min": 13
        }
      ],
      "prerequisite_logic": "AND",
      "proficiencies_gained": [
        "Light Armor",
        "Medium Armor",
        "Shields (nonmetal)"
      ],
      "proficiencies_gained_fa": "زره سبک، زره متوسط و سپر (غیرفلزی)"
    }
  },
  {
    "id": "fighter",
    "name": "Fighter",
    "name_fa": "فایتر (Fighter)",
    "yadollah_page": 140,
    "description": "A master of martial combat, skilled with a variety of weapons and armor.",
    "description_fa": "استاد جنگیدن و تاکتیک‌های جنگی؛ در همه سلاح‌ها و زره‌ها حرفه‌ای است.",
    "hit_die": 10,
    "hp_level_1": 10,
    "hp_avg_per_level": 6,
    "primary_abilities": [
      "STR",
      "DEX"
    ],
    "saving_throws": [
      "STR",
      "CON"
    ],
    "armor_proficiencies": [
      "Light Armor",
      "Medium Armor",
      "Heavy Armor",
      "Shields"
    ],
    "weapon_proficiencies": [
      "Simple Weapons",
      "Martial Weapons"
    ],
    "tool_proficiencies": [],
    "skill_choices_count": 2,
    "skill_choices": [
      "Acrobatics",
      "Animal Handling",
      "Athletics",
      "History",
      "Insight",
      "Intimidation",
      "Perception",
      "Survival"
    ],
    "starting_gold_dice": "5d4*10",
    "starting_equipment_fa": "Chain Mail یا Leather Armor + Longbow (۲۰ تیر)، سلاح نظامی و Shield (یا ۲ سلاح نظامی)، Light Crossbow یا ۲ Handaxe، Dungeoneer's یا Explorer's Pack",
    "spellcasting": {
      "type": "none",
      "ability": null,
      "starts_at_level": null,
      "preparation": null,
      "ritual_casting": false
    },
    "subclass_level": 3,
    "subclass_title": "Martial Archetype",
    "subclass_title_fa": "کهن‌الگوی رزمی (Martial Archetype)",
    "subclasses": [
      {
        "id": "arcane-archer",
        "name": "Arcane Archer",
        "name_fa": "کماندار آرکان (Arcane Archer)",
        "yadollah_page": 145
      },
      {
        "id": "battle-master",
        "name": "Battle Master",
        "name_fa": "استاد نبرد (Battle Master)",
        "yadollah_page": 147
      },
      {
        "id": "cavalier",
        "name": "Cavalier",
        "name_fa": "سوارکار (Cavalier)",
        "yadollah_page": 150
      },
      {
        "id": "champion",
        "name": "Champion",
        "name_fa": "قهرمان (Champion)",
        "yadollah_page": 151
      },
      {
        "id": "eldritch-knight",
        "name": "Eldritch Knight",
        "name_fa": "شوالیه الدریچ (Eldritch Knight)",
        "yadollah_page": 152,
        "caster_type": "third",
        "spellcasting_ability": "INT"
      },
      {
        "id": "purple-dragon-knight",
        "name": "Purple Dragon Knight (Banneret)",
        "name_fa": "شوالیه اژدهای بنفش (Banneret)",
        "yadollah_page": 153
      },
      {
        "id": "samurai",
        "name": "Samurai",
        "name_fa": "سامورایی (Samurai)",
        "yadollah_page": 154
      }
    ],
    "asi_levels": [
      4,
      6,
      8,
      12,
      14,
      16,
      19
    ],
    "features_by_level": {
      "1": [
        "Fighting Style",
        "Second Wind"
      ],
      "2": [
        "Action Surge (1/rest)"
      ],
      "3": [
        "Martial Archetype"
      ],
      "4": [
        "Ability Score Improvement"
      ],
      "5": [
        "Extra Attack"
      ],
      "6": [
        "Ability Score Improvement"
      ],
      "7": [
        "Martial Archetype Feature"
      ],
      "8": [
        "Ability Score Improvement"
      ],
      "9": [
        "Indomitable (1/rest)"
      ],
      "10": [
        "Martial Archetype Feature"
      ],
      "11": [
        "Extra Attack (2)"
      ],
      "12": [
        "Ability Score Improvement"
      ],
      "13": [
        "Indomitable (2/rest)"
      ],
      "14": [
        "Ability Score Improvement"
      ],
      "15": [
        "Martial Archetype Feature"
      ],
      "16": [
        "Ability Score Improvement"
      ],
      "17": [
        "Action Surge (2/rest)",
        "Indomitable (3/rest)"
      ],
      "18": [
        "Martial Archetype Feature"
      ],
      "19": [
        "Ability Score Improvement"
      ],
      "20": [
        "Extra Attack (3)"
      ]
    },
    "class_resources": {
      "action_surge": [
        0,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        2,
        2,
        2,
        2
      ],
      "indomitable": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        1,
        1,
        1,
        2,
        2,
        2,
        2,
        3,
        3,
        3,
        3
      ]
    },
    "multiclass": {
      "prerequisites": [
        {
          "ability": "STR",
          "min": 13
        },
        {
          "ability": "DEX",
          "min": 13
        }
      ],
      "prerequisite_logic": "OR",
      "proficiencies_gained": [
        "Light Armor",
        "Medium Armor",
        "Shields",
        "Simple Weapons",
        "Martial Weapons"
      ],
      "proficiencies_gained_fa": "زره سبک، زره متوسط، سپر، سلاح‌های ساده و نظامی"
    }
  },
  {
    "id": "monk",
    "name": "Monk",
    "name_fa": "مانک (Monk)",
    "yadollah_page": 155,
    "description": "A master of martial arts, harnessing the power of the body in pursuit of physical and spiritual perfection.",
    "description_fa": "استاد هنرهای رزمی که از قدرت جسم و روح (Ki) برای رسیدن به کمال استفاده می‌کند.",
    "hit_die": 8,
    "hp_level_1": 8,
    "hp_avg_per_level": 5,
    "primary_abilities": [
      "DEX",
      "WIS"
    ],
    "saving_throws": [
      "STR",
      "DEX"
    ],
    "armor_proficiencies": [],
    "weapon_proficiencies": [
      "Simple Weapons",
      "Shortswords"
    ],
    "tool_proficiencies": [
      "One Artisan's Tools or One Musical Instrument"
    ],
    "skill_choices_count": 2,
    "skill_choices": [
      "Acrobatics",
      "Athletics",
      "History",
      "Insight",
      "Religion",
      "Stealth"
    ],
    "starting_gold_dice": "5d4",
    "starting_equipment_fa": "Shortsword یا سلاح ساده، Dungeoneer's یا Explorer's Pack و ۱۰ عدد Dart",
    "spellcasting": {
      "type": "none",
      "ability": null,
      "starts_at_level": null,
      "preparation": null,
      "ritual_casting": false
    },
    "subclass_level": 3,
    "subclass_title": "Monastic Tradition",
    "subclass_title_fa": "سنت صومعه (Monastic Tradition)",
    "subclasses": [
      {
        "id": "drunken-master",
        "name": "Way of the Drunken Master",
        "name_fa": "طریقت استاد سرمست (Drunken Master)",
        "yadollah_page": 161
      },
      {
        "id": "four-elements",
        "name": "Way of the Four Elements",
        "name_fa": "طریقت چهار عنصر (Four Elements)",
        "yadollah_page": 161
      },
      {
        "id": "kensei",
        "name": "Way of the Kensei",
        "name_fa": "طریقت کنسی (Kensei)",
        "yadollah_page": 164
      },
      {
        "id": "long-death",
        "name": "Way of the Long Death",
        "name_fa": "طریقت مرگ طولانی (Long Death)",
        "yadollah_page": 165
      },
      {
        "id": "open-hand",
        "name": "Way of the Open Hand",
        "name_fa": "طریقت دست باز (Open Hand)",
        "yadollah_page": 166
      },
      {
        "id": "shadow",
        "name": "Way of the Shadow",
        "name_fa": "طریقت سایه (Shadow)",
        "yadollah_page": 166
      },
      {
        "id": "sun-soul",
        "name": "Way of the Sun Soul",
        "name_fa": "طریقت روح خورشید (Sun Soul)",
        "yadollah_page": 167
      }
    ],
    "asi_levels": [
      4,
      8,
      12,
      16,
      19
    ],
    "features_by_level": {
      "1": [
        "Unarmored Defense",
        "Martial Arts"
      ],
      "2": [
        "Ki",
        "Unarmored Movement"
      ],
      "3": [
        "Deflect Missiles",
        "Monastic Tradition"
      ],
      "4": [
        "Ability Score Improvement",
        "Slow Fall"
      ],
      "5": [
        "Extra Attack",
        "Stunning Strike"
      ],
      "6": [
        "Ki-Empowered Strikes",
        "Monastic Tradition Feature"
      ],
      "7": [
        "Evasion",
        "Stillness of Mind"
      ],
      "8": [
        "Ability Score Improvement"
      ],
      "9": [
        "Unarmored Movement Improvement"
      ],
      "10": [
        "Purity of Body"
      ],
      "11": [
        "Monastic Tradition Feature"
      ],
      "12": [
        "Ability Score Improvement"
      ],
      "13": [
        "Tongue of the Sun and Moon"
      ],
      "14": [
        "Diamond Soul"
      ],
      "15": [
        "Timeless Body"
      ],
      "16": [
        "Ability Score Improvement"
      ],
      "17": [
        "Monastic Tradition Feature"
      ],
      "18": [
        "Empty Body"
      ],
      "19": [
        "Ability Score Improvement"
      ],
      "20": [
        "Perfect Self"
      ]
    },
    "class_resources": {
      "ki_points": [
        0,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12,
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        20
      ],
      "martial_arts_die": [
        "1d4",
        "1d4",
        "1d4",
        "1d4",
        "1d6",
        "1d6",
        "1d6",
        "1d6",
        "1d6",
        "1d6",
        "1d8",
        "1d8",
        "1d8",
        "1d8",
        "1d8",
        "1d8",
        "1d10",
        "1d10",
        "1d10",
        "1d10"
      ],
      "unarmored_movement": [
        0,
        10,
        10,
        10,
        10,
        15,
        15,
        15,
        15,
        20,
        20,
        20,
        20,
        25,
        25,
        25,
        25,
        30,
        30,
        30
      ]
    },
    "multiclass": {
      "prerequisites": [
        {
          "ability": "DEX",
          "min": 13
        },
        {
          "ability": "WIS",
          "min": 13
        }
      ],
      "prerequisite_logic": "AND",
      "proficiencies_gained": [
        "Simple Weapons",
        "Shortswords"
      ],
      "proficiencies_gained_fa": "سلاح‌های ساده و Shortsword"
    }
  },
  {
    "id": "paladin",
    "name": "Paladin",
    "name_fa": "پالادین (Paladin)",
    "yadollah_page": 169,
    "description": "A holy warrior bound to a sacred oath.",
    "description_fa": "شوالیه‌ای الهی که مقید به یک سوگند مقدس است.",
    "hit_die": 10,
    "hp_level_1": 10,
    "hp_avg_per_level": 6,
    "primary_abilities": [
      "STR",
      "CHA"
    ],
    "saving_throws": [
      "WIS",
      "CHA"
    ],
    "armor_proficiencies": [
      "Light Armor",
      "Medium Armor",
      "Heavy Armor",
      "Shields"
    ],
    "weapon_proficiencies": [
      "Simple Weapons",
      "Martial Weapons"
    ],
    "tool_proficiencies": [],
    "skill_choices_count": 2,
    "skill_choices": [
      "Athletics",
      "Insight",
      "Intimidation",
      "Medicine",
      "Persuasion",
      "Religion"
    ],
    "starting_gold_dice": "5d4*10",
    "starting_equipment_fa": "سلاح نظامی و Shield (یا ۲ سلاح نظامی)، ۵ Javelin یا سلاح ساده، Priest's یا Explorer's Pack، Chain Mail و Holy Symbol",
    "spellcasting": {
      "type": "half",
      "ability": "CHA",
      "starts_at_level": 2,
      "preparation": "prepared",
      "ritual_casting": false
    },
    "subclass_level": 3,
    "subclass_title": "Sacred Oath",
    "subclass_title_fa": "سوگند مقدس (Sacred Oath)",
    "subclasses": [
      {
        "id": "ancients",
        "name": "Oath of the Ancients",
        "name_fa": "سوگند باستانیان (Ancients)",
        "yadollah_page": 175
      },
      {
        "id": "conquest",
        "name": "Oath of Conquest",
        "name_fa": "سوگند فتح (Conquest)",
        "yadollah_page": 177
      },
      {
        "id": "crown",
        "name": "Oath of the Crown",
        "name_fa": "سوگند تاج (Crown)",
        "yadollah_page": 178
      },
      {
        "id": "devotion",
        "name": "Oath of Devotion",
        "name_fa": "سوگند اخلاص (Devotion)",
        "yadollah_page": 180
      },
      {
        "id": "glory",
        "name": "Oath of Glory",
        "name_fa": "سوگند شکوه (Glory)",
        "yadollah_page": 181
      },
      {
        "id": "redemption",
        "name": "Oath of Redemption",
        "name_fa": "سوگند رستگاری (Redemption)",
        "yadollah_page": 183
      },
      {
        "id": "vengeance",
        "name": "Oath of Vengeance",
        "name_fa": "سوگند انتقام (Vengeance)",
        "yadollah_page": 184
      },
      {
        "id": "oathbreaker",
        "name": "Oathbreaker",
        "name_fa": "پیمان‌شکن (Oathbreaker)",
        "yadollah_page": 186
      }
    ],
    "asi_levels": [
      4,
      8,
      12,
      16,
      19
    ],
    "features_by_level": {
      "1": [
        "Divine Sense",
        "Lay on Hands"
      ],
      "2": [
        "Divine Smite",
        "Fighting Style",
        "Spellcasting"
      ],
      "3": [
        "Divine Health",
        "Sacred Oath"
      ],
      "4": [
        "Ability Score Improvement"
      ],
      "5": [
        "Extra Attack"
      ],
      "6": [
        "Aura of Protection"
      ],
      "7": [
        "Sacred Oath Feature"
      ],
      "8": [
        "Ability Score Improvement"
      ],
      "9": [],
      "10": [
        "Aura of Courage"
      ],
      "11": [
        "Improved Divine Smite"
      ],
      "12": [
        "Ability Score Improvement"
      ],
      "13": [],
      "14": [
        "Cleansing Touch"
      ],
      "15": [
        "Sacred Oath Feature"
      ],
      "16": [
        "Ability Score Improvement"
      ],
      "17": [],
      "18": [
        "Aura Improvements"
      ],
      "19": [
        "Ability Score Improvement"
      ],
      "20": [
        "Sacred Oath Feature"
      ]
    },
    "class_resources": {
      "lay_on_hands_pool": [
        5,
        10,
        15,
        20,
        25,
        30,
        35,
        40,
        45,
        50,
        55,
        60,
        65,
        70,
        75,
        80,
        85,
        90,
        95,
        100
      ],
      "channel_divinity": [
        0,
        0,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1
      ]
    },
    "multiclass": {
      "prerequisites": [
        {
          "ability": "STR",
          "min": 13
        },
        {
          "ability": "CHA",
          "min": 13
        }
      ],
      "prerequisite_logic": "AND",
      "proficiencies_gained": [
        "Light Armor",
        "Medium Armor",
        "Shields",
        "Simple Weapons",
        "Martial Weapons"
      ],
      "proficiencies_gained_fa": "زره سبک، زره متوسط، سپر، سلاح‌های ساده و نظامی"
    }
  },
  {
    "id": "ranger",
    "name": "Ranger",
    "name_fa": "رنجر (Ranger)",
    "yadollah_page": 188,
    "description": "A warrior who uses martial prowess and nature magic to combat threats on the edges of civilization.",
    "description_fa": "جنگجویی که از مهارت‌های جنگی و جادوی طبیعت در فراسوی مرزهای تمدن استفاده می‌کند.",
    "hit_die": 10,
    "hp_level_1": 10,
    "hp_avg_per_level": 6,
    "primary_abilities": [
      "DEX",
      "WIS"
    ],
    "saving_throws": [
      "STR",
      "DEX"
    ],
    "armor_proficiencies": [
      "Light Armor",
      "Medium Armor",
      "Shields"
    ],
    "weapon_proficiencies": [
      "Simple Weapons",
      "Martial Weapons"
    ],
    "tool_proficiencies": [],
    "skill_choices_count": 3,
    "skill_choices": [
      "Animal Handling",
      "Athletics",
      "Insight",
      "Investigation",
      "Nature",
      "Perception",
      "Stealth",
      "Survival"
    ],
    "starting_gold_dice": "5d4*10",
    "starting_equipment_fa": "Scale Mail یا Leather Armor، دو Shortsword (یا ۲ سلاح ساده نزدیک‌زن)، Dungeoneer's یا Explorer's Pack، Longbow با ۲۰ تیر",
    "spellcasting": {
      "type": "half",
      "ability": "WIS",
      "starts_at_level": 2,
      "preparation": "known",
      "ritual_casting": false,
      "spells_known_by_level": [
        0,
        2,
        3,
        3,
        4,
        4,
        5,
        5,
        6,
        6,
        7,
        7,
        8,
        8,
        9,
        9,
        10,
        10,
        11,
        11
      ]
    },
    "subclass_level": 3,
    "subclass_title": "Ranger Archetype",
    "subclass_title_fa": "کهن‌الگوی رنجر (Ranger Archetype)",
    "subclasses": [
      {
        "id": "beast-master",
        "name": "Beast Master",
        "name_fa": "ارباب جانوران (Beast Master)",
        "yadollah_page": 194
      },
      {
        "id": "gloom-stalker",
        "name": "Gloom Stalker",
        "name_fa": "شکارچی تاریکی (Gloom Stalker)",
        "yadollah_page": 195
      },
      {
        "id": "horizon-walker",
        "name": "Horizon Walker",
        "name_fa": "ره‌پیمای افق (Horizon Walker)",
        "yadollah_page": 196
      },
      {
        "id": "hunter",
        "name": "Hunter",
        "name_fa": "شکارچی (Hunter)",
        "yadollah_page": 197
      },
      {
        "id": "monster-slayer",
        "name": "Monster Slayer",
        "name_fa": "هیولاکش (Monster Slayer)",
        "yadollah_page": 198
      }
    ],
    "asi_levels": [
      4,
      8,
      12,
      16,
      19
    ],
    "features_by_level": {
      "1": [
        "Favored Enemy",
        "Natural Explorer"
      ],
      "2": [
        "Fighting Style",
        "Spellcasting"
      ],
      "3": [
        "Ranger Archetype",
        "Primeval Awareness"
      ],
      "4": [
        "Ability Score Improvement"
      ],
      "5": [
        "Extra Attack"
      ],
      "6": [
        "Favored Enemy and Natural Explorer Improvements"
      ],
      "7": [
        "Ranger Archetype Feature"
      ],
      "8": [
        "Ability Score Improvement",
        "Land's Stride"
      ],
      "9": [],
      "10": [
        "Hide in Plain Sight",
        "Natural Explorer Improvement"
      ],
      "11": [
        "Ranger Archetype Feature"
      ],
      "12": [
        "Ability Score Improvement"
      ],
      "13": [],
      "14": [
        "Vanish",
        "Favored Enemy Improvement"
      ],
      "15": [
        "Ranger Archetype Feature"
      ],
      "16": [
        "Ability Score Improvement"
      ],
      "17": [],
      "18": [
        "Feral Senses"
      ],
      "19": [
        "Ability Score Improvement"
      ],
      "20": [
        "Foe Slayer"
      ]
    },
    "class_resources": {},
    "multiclass": {
      "prerequisites": [
        {
          "ability": "DEX",
          "min": 13
        },
        {
          "ability": "WIS",
          "min": 13
        }
      ],
      "prerequisite_logic": "AND",
      "proficiencies_gained": [
        "Light Armor",
        "Medium Armor",
        "Shields",
        "Simple Weapons",
        "Martial Weapons",
        "One Ranger Skill"
      ],
      "proficiencies_gained_fa": "زره سبک، زره متوسط، سپر، سلاح‌های ساده و نظامی، یک مهارت از لیست رنجر"
    }
  },
  {
    "id": "rogue",
    "name": "Rogue",
    "name_fa": "روگ (Rogue)",
    "yadollah_page": 200,
    "description": "A scoundrel who uses stealth and trickery to overcome obstacles and enemies.",
    "description_fa": "شخصی موذی و چابک که از مخفی‌کاری و حیله‌گری برای گذشتن از موانع و دشمنان استفاده می‌کند.",
    "hit_die": 8,
    "hp_level_1": 8,
    "hp_avg_per_level": 5,
    "primary_abilities": [
      "DEX"
    ],
    "saving_throws": [
      "DEX",
      "INT"
    ],
    "armor_proficiencies": [
      "Light Armor"
    ],
    "weapon_proficiencies": [
      "Simple Weapons",
      "Hand Crossbow",
      "Longsword",
      "Rapier",
      "Shortsword"
    ],
    "tool_proficiencies": [
      "Thieves' Tools"
    ],
    "skill_choices_count": 4,
    "skill_choices": [
      "Acrobatics",
      "Athletics",
      "Deception",
      "Insight",
      "Intimidation",
      "Investigation",
      "Perception",
      "Performance",
      "Persuasion",
      "Sleight of Hand",
      "Stealth"
    ],
    "starting_gold_dice": "4d4*10",
    "starting_equipment_fa": "Rapier یا Shortsword، Shortbow (۲۰ تیر) یا Shortsword، Burglar's یا Dungeoneer's یا Explorer's Pack، Leather Armor، ۲ Dagger و Thieves' Tools",
    "spellcasting": {
      "type": "none",
      "ability": null,
      "starts_at_level": null,
      "preparation": null,
      "ritual_casting": false
    },
    "subclass_level": 3,
    "subclass_title": "Roguish Archetype",
    "subclass_title_fa": "کهن‌الگوی روگ (Roguish Archetype)",
    "subclasses": [
      {
        "id": "arcane-trickster",
        "name": "Arcane Trickster",
        "name_fa": "حیله‌گر آرکان (Arcane Trickster)",
        "yadollah_page": 205,
        "caster_type": "third",
        "spellcasting_ability": "INT"
      },
      {
        "id": "assassin",
        "name": "Assassin",
        "name_fa": "آدمکش (Assassin)",
        "yadollah_page": 206
      },
      {
        "id": "inquisitive",
        "name": "Inquisitive",
        "name_fa": "بازجو / کارآگاه (Inquisitive)",
        "yadollah_page": 207
      },
      {
        "id": "mastermind",
        "name": "Mastermind",
        "name_fa": "مغز متفکر (Mastermind)",
        "yadollah_page": 208
      },
      {
        "id": "scout",
        "name": "Scout",
        "name_fa": "دیده‌بان (Scout)",
        "yadollah_page": 209
      },
      {
        "id": "swashbuckler",
        "name": "Swashbuckler",
        "name_fa": "شمشیرباز ماجراجو (Swashbuckler)",
        "yadollah_page": 210
      },
      {
        "id": "thief",
        "name": "Thief",
        "name_fa": "دزد (Thief)",
        "yadollah_page": 211
      }
    ],
    "asi_levels": [
      4,
      8,
      10,
      12,
      16,
      19
    ],
    "features_by_level": {
      "1": [
        "Expertise",
        "Sneak Attack",
        "Thieves' Cant"
      ],
      "2": [
        "Cunning Action"
      ],
      "3": [
        "Roguish Archetype"
      ],
      "4": [
        "Ability Score Improvement"
      ],
      "5": [
        "Uncanny Dodge"
      ],
      "6": [
        "Expertise"
      ],
      "7": [
        "Evasion"
      ],
      "8": [
        "Ability Score Improvement"
      ],
      "9": [
        "Roguish Archetype Feature"
      ],
      "10": [
        "Ability Score Improvement"
      ],
      "11": [
        "Reliable Talent"
      ],
      "12": [
        "Ability Score Improvement"
      ],
      "13": [
        "Roguish Archetype Feature"
      ],
      "14": [
        "Blindsense"
      ],
      "15": [
        "Slippery Mind"
      ],
      "16": [
        "Ability Score Improvement"
      ],
      "17": [
        "Roguish Archetype Feature"
      ],
      "18": [
        "Elusive"
      ],
      "19": [
        "Ability Score Improvement"
      ],
      "20": [
        "Stroke of Luck"
      ]
    },
    "class_resources": {
      "sneak_attack_dice": [
        "1d6",
        "1d6",
        "2d6",
        "2d6",
        "3d6",
        "3d6",
        "4d6",
        "4d6",
        "5d6",
        "5d6",
        "6d6",
        "6d6",
        "7d6",
        "7d6",
        "8d6",
        "8d6",
        "9d6",
        "9d6",
        "10d6",
        "10d6"
      ]
    },
    "multiclass": {
      "prerequisites": [
        {
          "ability": "DEX",
          "min": 13
        }
      ],
      "prerequisite_logic": "AND",
      "proficiencies_gained": [
        "Light Armor",
        "One Rogue Skill",
        "Thieves' Tools"
      ],
      "proficiencies_gained_fa": "زره سبک، یک مهارت از لیست روگ و Thieves' Tools"
    }
  },
  {
    "id": "sorcerer",
    "name": "Sorcerer",
    "name_fa": "سورسرر (Sorcerer)",
    "yadollah_page": 212,
    "description": "A spellcaster who draws on inherent magic from a gift or bloodline.",
    "description_fa": "ساحری که جادوی ذاتی‌اش را از یک هدیه یا از خون و خاندانش می‌گیرد.",
    "hit_die": 6,
    "hp_level_1": 6,
    "hp_avg_per_level": 4,
    "primary_abilities": [
      "CHA"
    ],
    "saving_throws": [
      "CON",
      "CHA"
    ],
    "armor_proficiencies": [],
    "weapon_proficiencies": [
      "Dagger",
      "Dart",
      "Sling",
      "Quarterstaff",
      "Light Crossbow"
    ],
    "tool_proficiencies": [],
    "skill_choices_count": 2,
    "skill_choices": [
      "Arcana",
      "Deception",
      "Insight",
      "Intimidation",
      "Persuasion",
      "Religion"
    ],
    "starting_gold_dice": "3d4*10",
    "starting_equipment_fa": "Light Crossbow (۲۰ تیر) یا سلاح ساده، Component Pouch یا Arcane Focus، Dungeoneer's یا Explorer's Pack و ۲ Dagger",
    "spellcasting": {
      "type": "full",
      "ability": "CHA",
      "starts_at_level": 1,
      "preparation": "known",
      "ritual_casting": false,
      "cantrips_by_level": [
        4,
        4,
        4,
        5,
        5,
        5,
        5,
        5,
        5,
        6,
        6,
        6,
        6,
        6,
        6,
        6,
        6,
        6,
        6,
        6
      ],
      "spells_known_by_level": [
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12,
        12,
        13,
        13,
        14,
        14,
        15,
        15,
        15,
        15
      ]
    },
    "subclass_level": 1,
    "subclass_title": "Sorcerous Origin",
    "subclass_title_fa": "خاستگاه جادویی (Sorcerous Origin)",
    "subclasses": [
      {
        "id": "divine-soul",
        "name": "Divine Soul",
        "name_fa": "روح الهی (Divine Soul)",
        "yadollah_page": 218
      },
      {
        "id": "draconic-bloodline",
        "name": "Draconic Bloodline",
        "name_fa": "تبار اژدهایی (Draconic Bloodline)",
        "yadollah_page": 219
      },
      {
        "id": "shadow-magic",
        "name": "Shadow Magic",
        "name_fa": "جادوی سایه (Shadow Magic)",
        "yadollah_page": 220
      },
      {
        "id": "storm-sorcery",
        "name": "Storm Sorcery",
        "name_fa": "جادوی طوفان (Storm Sorcery)",
        "yadollah_page": 221
      },
      {
        "id": "wild-magic",
        "name": "Wild Magic",
        "name_fa": "جادوی وحشی (Wild Magic)",
        "yadollah_page": 222
      }
    ],
    "asi_levels": [
      4,
      8,
      12,
      16,
      19
    ],
    "features_by_level": {
      "1": [
        "Spellcasting",
        "Sorcerous Origin"
      ],
      "2": [
        "Font of Magic"
      ],
      "3": [
        "Metamagic"
      ],
      "4": [
        "Ability Score Improvement"
      ],
      "5": [],
      "6": [
        "Sorcerous Origin Feature"
      ],
      "7": [],
      "8": [
        "Ability Score Improvement"
      ],
      "9": [],
      "10": [
        "Metamagic"
      ],
      "11": [],
      "12": [
        "Ability Score Improvement"
      ],
      "13": [],
      "14": [
        "Sorcerous Origin Feature"
      ],
      "15": [],
      "16": [
        "Ability Score Improvement"
      ],
      "17": [
        "Metamagic"
      ],
      "18": [
        "Sorcerous Origin Feature"
      ],
      "19": [
        "Ability Score Improvement"
      ],
      "20": [
        "Sorcerous Restoration"
      ]
    },
    "class_resources": {
      "sorcery_points": [
        0,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12,
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        20
      ]
    },
    "multiclass": {
      "prerequisites": [
        {
          "ability": "CHA",
          "min": 13
        }
      ],
      "prerequisite_logic": "AND",
      "proficiencies_gained": [],
      "proficiencies_gained_fa": "— (مهارت جدیدی اضافه نمی‌شود)"
    }
  },
  {
    "id": "warlock",
    "name": "Warlock",
    "name_fa": "وارلاک (Warlock)",
    "yadollah_page": 225,
    "description": "A wielder of magic that is derived from a bargain with an extraplanar entity.",
    "description_fa": "جادوگری که قدرتش را از طریق معامله و پیمان با یک موجود فراطبیعی به دست آورده است.",
    "hit_die": 8,
    "hp_level_1": 8,
    "hp_avg_per_level": 5,
    "primary_abilities": [
      "CHA"
    ],
    "saving_throws": [
      "WIS",
      "CHA"
    ],
    "armor_proficiencies": [
      "Light Armor"
    ],
    "weapon_proficiencies": [
      "Simple Weapons"
    ],
    "tool_proficiencies": [],
    "skill_choices_count": 2,
    "skill_choices": [
      "Arcana",
      "Deception",
      "History",
      "Intimidation",
      "Investigation",
      "Nature",
      "Religion"
    ],
    "starting_gold_dice": "4d4*10",
    "starting_equipment_fa": "Light Crossbow (۲۰ تیر) یا سلاح ساده، Component Pouch یا Arcane Focus، Scholar's یا Dungeoneer's Pack، Leather Armor، سلاح ساده و ۲ Dagger",
    "spellcasting": {
      "type": "pact",
      "ability": "CHA",
      "starts_at_level": 1,
      "preparation": "known",
      "ritual_casting": false,
      "cantrips_by_level": [
        2,
        2,
        2,
        3,
        3,
        3,
        3,
        3,
        3,
        4,
        4,
        4,
        4,
        4,
        4,
        4,
        4,
        4,
        4,
        4
      ],
      "spells_known_by_level": [
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        10,
        11,
        11,
        12,
        12,
        13,
        13,
        14,
        14,
        15,
        15
      ]
    },
    "subclass_level": 1,
    "subclass_title": "Otherworldly Patron",
    "subclass_title_fa": "حامی فرازمینی (Otherworldly Patron)",
    "subclasses": [
      {
        "id": "archfey",
        "name": "The Archfey",
        "name_fa": "آرک‌فی / ارباب پریان (The Archfey)",
        "yadollah_page": 230
      },
      {
        "id": "celestial",
        "name": "The Celestial",
        "name_fa": "موجود آسمانی (The Celestial)",
        "yadollah_page": 231
      },
      {
        "id": "fiend",
        "name": "The Fiend",
        "name_fa": "شیطان (The Fiend)",
        "yadollah_page": 232
      },
      {
        "id": "great-old-one",
        "name": "The Great Old One",
        "name_fa": "کهن‌بزرگ (The Great Old One)",
        "yadollah_page": 233
      },
      {
        "id": "hexblade",
        "name": "The Hexblade",
        "name_fa": "تیغ افسون (The Hexblade)",
        "yadollah_page": 234
      },
      {
        "id": "undying",
        "name": "The Undying",
        "name_fa": "نامیرا (The Undying)",
        "yadollah_page": 236
      }
    ],
    "asi_levels": [
      4,
      8,
      12,
      16,
      19
    ],
    "features_by_level": {
      "1": [
        "Otherworldly Patron",
        "Pact Magic"
      ],
      "2": [
        "Eldritch Invocations"
      ],
      "3": [
        "Pact Boon"
      ],
      "4": [
        "Ability Score Improvement"
      ],
      "5": [],
      "6": [
        "Otherworldly Patron Feature"
      ],
      "7": [],
      "8": [
        "Ability Score Improvement"
      ],
      "9": [],
      "10": [
        "Otherworldly Patron Feature"
      ],
      "11": [
        "Mystic Arcanum (6th Level)"
      ],
      "12": [
        "Ability Score Improvement"
      ],
      "13": [
        "Mystic Arcanum (7th Level)"
      ],
      "14": [
        "Otherworldly Patron Feature"
      ],
      "15": [
        "Mystic Arcanum (8th Level)"
      ],
      "16": [
        "Ability Score Improvement"
      ],
      "17": [
        "Mystic Arcanum (9th Level)"
      ],
      "18": [],
      "19": [
        "Ability Score Improvement"
      ],
      "20": [
        "Eldritch Master"
      ]
    },
    "class_resources": {
      "invocations_known": [
        0,
        2,
        2,
        2,
        3,
        3,
        4,
        4,
        5,
        5,
        5,
        6,
        6,
        6,
        7,
        7,
        7,
        8,
        8,
        8
      ]
    },
    "multiclass": {
      "prerequisites": [
        {
          "ability": "CHA",
          "min": 13
        }
      ],
      "prerequisite_logic": "AND",
      "proficiencies_gained": [
        "Light Armor",
        "Simple Weapons"
      ],
      "proficiencies_gained_fa": "زره سبک و سلاح‌های ساده"
    }
  },
  {
    "id": "wizard",
    "name": "Wizard",
    "name_fa": "ویزارد (Wizard)",
    "yadollah_page": 242,
    "description": "A scholarly magic-user capable of manipulating the structures of reality.",
    "description_fa": "جادوگری عالم که با مطالعه و دانش قادر به دستکاری چهارچوب هستی است.",
    "hit_die": 6,
    "hp_level_1": 6,
    "hp_avg_per_level": 4,
    "primary_abilities": [
      "INT"
    ],
    "saving_throws": [
      "INT",
      "WIS"
    ],
    "armor_proficiencies": [],
    "weapon_proficiencies": [
      "Dagger",
      "Dart",
      "Sling",
      "Quarterstaff",
      "Light Crossbow"
    ],
    "tool_proficiencies": [],
    "skill_choices_count": 2,
    "skill_choices": [
      "Arcana",
      "History",
      "Insight",
      "Investigation",
      "Medicine",
      "Religion"
    ],
    "starting_gold_dice": "4d4*10",
    "starting_equipment_fa": "Quarterstaff یا Dagger، Component Pouch یا Arcane Focus، Scholar's یا Explorer's Pack و Spellbook",
    "spellcasting": {
      "type": "full",
      "ability": "INT",
      "starts_at_level": 1,
      "preparation": "spellbook",
      "ritual_casting": true,
      "cantrips_by_level": [
        3,
        3,
        3,
        4,
        4,
        4,
        4,
        4,
        4,
        5,
        5,
        5,
        5,
        5,
        5,
        5,
        5,
        5,
        5,
        5
      ]
    },
    "subclass_level": 2,
    "subclass_title": "Arcane Tradition",
    "subclass_title_fa": "سنت جادویی (Arcane Tradition)",
    "subclasses": [
      {
        "id": "abjuration",
        "name": "School of Abjuration",
        "name_fa": "مکتب محافظت (Abjuration)",
        "yadollah_page": 247
      },
      {
        "id": "bladesinging",
        "name": "Bladesinging",
        "name_fa": "آواز تیغ (Bladesinging)",
        "yadollah_page": 248
      },
      {
        "id": "chronurgy",
        "name": "Chronurgy Magic",
        "name_fa": "جادوی زمان (Chronurgy)",
        "yadollah_page": 249
      },
      {
        "id": "conjuration",
        "name": "School of Conjuration",
        "name_fa": "مکتب احضار (Conjuration)",
        "yadollah_page": 250
      },
      {
        "id": "divination",
        "name": "School of Divination",
        "name_fa": "مکتب پیشگویی (Divination)",
        "yadollah_page": 250
      },
      {
        "id": "enchantment",
        "name": "School of Enchantment",
        "name_fa": "مکتب افسون‌گری (Enchantment)",
        "yadollah_page": 251
      },
      {
        "id": "evocation",
        "name": "School of Evocation",
        "name_fa": "مکتب تخریب (Evocation)",
        "yadollah_page": 252
      },
      {
        "id": "graviturgy",
        "name": "Graviturgy Magic",
        "name_fa": "جادوی گرانش (Graviturgy)",
        "yadollah_page": 253
      },
      {
        "id": "illusion",
        "name": "School of Illusion",
        "name_fa": "مکتب توهم (Illusion)",
        "yadollah_page": 254
      },
      {
        "id": "necromancy",
        "name": "School of Necromancy",
        "name_fa": "مکتب نکرومنسی (Necromancy)",
        "yadollah_page": 255
      },
      {
        "id": "scribes",
        "name": "Order of Scribes",
        "name_fa": "محفل کاتبان (Scribes)",
        "yadollah_page": 256
      },
      {
        "id": "transmutation",
        "name": "School of Transmutation",
        "name_fa": "مکتب دگرگونی (Transmutation)",
        "yadollah_page": 258
      },
      {
        "id": "war-magic",
        "name": "War Magic",
        "name_fa": "جادوی جنگ (War)",
        "yadollah_page": 259
      }
    ],
    "asi_levels": [
      4,
      8,
      12,
      16,
      19
    ],
    "features_by_level": {
      "1": [
        "Spellcasting",
        "Arcane Recovery"
      ],
      "2": [
        "Arcane Tradition"
      ],
      "3": [],
      "4": [
        "Ability Score Improvement"
      ],
      "5": [],
      "6": [
        "Arcane Tradition Feature"
      ],
      "7": [],
      "8": [
        "Ability Score Improvement"
      ],
      "9": [],
      "10": [
        "Arcane Tradition Feature"
      ],
      "11": [],
      "12": [
        "Ability Score Improvement"
      ],
      "13": [],
      "14": [
        "Arcane Tradition Feature"
      ],
      "15": [],
      "16": [
        "Ability Score Improvement"
      ],
      "17": [],
      "18": [
        "Spell Mastery"
      ],
      "19": [
        "Ability Score Improvement"
      ],
      "20": [
        "Signature Spells"
      ]
    },
    "class_resources": {},
    "multiclass": {
      "prerequisites": [
        {
          "ability": "INT",
          "min": 13
        }
      ],
      "prerequisite_logic": "AND",
      "proficiencies_gained": [],
      "proficiencies_gained_fa": "— (مهارت جدیدی اضافه نمی‌شود)"
    }
  }
];

/**
 * Find class definition by id or case-insensitive name.
 */
export function findClassByIdOrName(query) {
  if (!query) return null;
  const q = String(query).trim().toLowerCase();
  return YADOLLAH_CLASSES.find(
    (c) => c.id === q || c.name.toLowerCase() === q
  ) || null;
}

/**
 * Proficiency bonus for total character level (1-20) per Yadollah p. 36.
 */
export function getProficiencyBonus(totalLevel) {
  const lvl = Math.max(1, Math.min(20, Number(totalLevel) || 1));
  return Math.ceil(lvl / 4) + 1;
}

/**
 * Determine character level & progress toward next level from XP (Yadollah p. 36).
 */
export function getLevelFromXp(xp) {
  const safeXp = Math.max(0, Number(xp) || 0);
  let current = XP_PROGRESSION[0];
  for (const row of XP_PROGRESSION) {
    if (safeXp >= row.xp) current = row;
    else break;
  }
  const nextRow = XP_PROGRESSION.find((r) => r.level === current.level + 1) || null;
  const progressPercent = nextRow
    ? Math.min(100, Math.floor(((safeXp - current.xp) / (nextRow.xp - current.xp)) * 100))
    : 100;

  return {
    level: current.level,
    currentXp: safeXp,
    currentLevelXp: current.xp,
    nextLevelXp: nextRow ? nextRow.xp : null,
    xpToNextLevel: nextRow ? Math.max(0, nextRow.xp - safeXp) : 0,
    progressPercent,
    proficiencyBonus: current.proficiency_bonus,
    tier: current.tier,
    tier_fa: current.tier_fa,
  };
}

/**
 * Check Multiclassing Ability Score Prerequisites (Yadollah p. 302).
 * Rule: To multiclass into a new class, you must meet the prerequisites of BOTH
 * your current class(es) and the new class.
 */
export function checkMulticlassEligibility(stats = {}, targetClassId, currentClassIds = []) {
  const normalize = (ab) => Number(stats[ab.toLowerCase()] ?? stats[ab.toUpperCase()] ?? 10);
  const checkSingleClass = (clsId) => {
    const cls = findClassByIdOrName(clsId);
    if (!cls) return { ok: true, missing: [] };
    const reqs = cls.multiclass.prerequisites;
    if (cls.multiclass.prerequisite_logic === 'OR') {
      const anyMet = reqs.some((r) => normalize(r.ability) >= r.min);
      return anyMet
        ? { ok: true, missing: [] }
        : {
            ok: false,
            missing: [
              {
                classId: cls.id,
                className: cls.name,
                requirement: reqs.map((r) => `${r.ability} ${r.min}`).join(' or '),
              },
            ],
          };
    }
    const missing = reqs
      .filter((r) => normalize(r.ability) < r.min)
      .map((r) => ({
        classId: cls.id,
        className: cls.name,
        requirement: `${r.ability} ${r.min} (current: ${normalize(r.ability)})`,
      }));
    return { ok: missing.length === 0, missing };
  };

  const allToCheck = Array.from(new Set([...currentClassIds, targetClassId].filter(Boolean)));
  const missing = [];
  for (const cid of allToCheck) {
    const res = checkSingleClass(cid);
    if (!res.ok) missing.push(...res.missing);
  }
  return {
    eligible: missing.length === 0,
    missing,
  };
}

/**
 * Automated Spell Slot Calculator for both Single-Class and Multiclass characters
 * strictly following Yadollah's Guide Chapter 3 & Chapter 6 (pp. 304-305).
 *
 * @param {Array<{classId: string, level: number, subclassId?: string}>} classEntries
 */
export function calculateSpellSlots(classEntries = []) {
  const normalized = classEntries
    .map((e) => ({
      cls: findClassByIdOrName(e.classId || e.class),
      level: Math.max(0, Math.min(20, Number(e.level) || 0)),
      subclassId: e.subclassId ? String(e.subclassId).toLowerCase() : null,
    }))
    .filter((e) => e.cls && e.level > 0);

  let pactMagic = null;
  const standardCasters = [];

  for (const entry of normalized) {
    const { cls, level, subclassId } = entry;
    if (cls.spellcasting.type === 'pact') {
      const pm = WARLOCK_PACT_MAGIC[Math.min(20, level)];
      pactMagic = {
        slots: pm.slots,
        slotLevel: pm.slot_level,
        invocationsKnown: pm.invocations,
        recoversOn: 'short_rest',
      };
      continue;
    }

    let casterKind = cls.spellcasting.type;
    if (casterKind === 'none' && subclassId) {
      const sub = cls.subclasses.find((s) => s.id === subclassId);
      if (sub && sub.caster_type === 'third') {
        casterKind = 'third';
      }
    }

    if (casterKind !== 'none') {
      standardCasters.push({ ...entry, casterKind });
    }
  }

  const emptySlots = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
  const arrToObj = (arr) =>
    arr.reduce((acc, val, idx) => {
      acc[idx + 1] = val;
      return acc;
    }, {});

  if (standardCasters.length === 0) {
    return {
      isMulticlassCaster: false,
      effectiveCasterLevel: 0,
      slots: emptySlots,
      pactMagic,
    };
  }

  // Single Spellcasting Class: use exact class table
  if (standardCasters.length === 1) {
    const { level, casterKind } = standardCasters[0];
    let row = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    if (casterKind === 'full') row = MULTICLASS_SPELL_SLOTS[level];
    else if (casterKind === 'artificer') row = ARTIFICER_SPELL_SLOTS[level];
    else if (casterKind === 'half') row = HALF_CASTER_SPELL_SLOTS[level];
    else if (casterKind === 'third') row = THIRD_CASTER_SPELL_SLOTS[level];

    return {
      isMulticlassCaster: false,
      effectiveCasterLevel: level,
      slots: arrToObj(row),
      pactMagic,
    };
  }

  // Multiclass Spellcasting (Yadollah p. 304):
  // Full casters (Bard, Cleric, Druid, Sorcerer, Wizard) = 1x level
  // Half casters (Artificer, Paladin, Ranger) = floor(level / 2)
  // Third casters (Eldritch Knight, Arcane Trickster) = floor(level / 3)
  let effectiveLevel = 0;
  for (const { level, casterKind } of standardCasters) {
    if (casterKind === 'full') effectiveLevel += level;
    else if (casterKind === 'half' || casterKind === 'artificer') effectiveLevel += Math.floor(level / 2);
    else if (casterKind === 'third') effectiveLevel += Math.floor(level / 3);
  }
  effectiveLevel = Math.min(20, effectiveLevel);

  const row = effectiveLevel > 0 ? MULTICLASS_SPELL_SLOTS[effectiveLevel] : [0, 0, 0, 0, 0, 0, 0, 0, 0];
  return {
    isMulticlassCaster: true,
    effectiveCasterLevel: effectiveLevel,
    slots: arrToObj(row),
    pactMagic,
  };
}

/**
 * Aggregate Hit Dice across single or multiclass levels (Yadollah p. 303)
 * and compute average Max HP baseline.
 */
export function calculateHitDiceAndHp(classEntries = [], conScore = 10) {
  const conMod = Math.floor((Number(conScore ?? 10) - 10) / 2);
  const diceCounts = {};
  let totalLevel = 0;
  let averageMaxHp = 0;
  let isFirstClassApplied = false;

  for (const e of classEntries) {
    const cls = findClassByIdOrName(e.classId || e.class);
    const lvl = Math.max(0, Math.min(20, Number(e.level) || 0));
    if (!cls || lvl === 0) continue;

    diceCounts[cls.hit_die] = (diceCounts[cls.hit_die] || 0) + lvl;
    totalLevel += lvl;

    if (!isFirstClassApplied) {
      // Level 1 gets max Hit Die + CON mod; subsequent levels get avg + CON mod (min 1 per level)
      averageMaxHp += Math.max(1, cls.hp_level_1 + conMod);
      if (lvl > 1) {
        averageMaxHp += (lvl - 1) * Math.max(1, cls.hp_avg_per_level + conMod);
      }
      isFirstClassApplied = true;
    } else {
      averageMaxHp += lvl * Math.max(1, cls.hp_avg_per_level + conMod);
    }
  }

  const hitDiceDisplay = Object.entries(diceCounts)
    .sort((a, b) => Number(b[0]) - Number(a[0]))
    .map(([die, count]) => `${count}d${die}`)
    .join(' + ');

  return {
    totalLevel,
    hitDiceByType: diceCounts,
    hitDiceDisplay: hitDiceDisplay || '1d8',
    averageMaxHp,
  };
}

/**
 * Level-Up Assistant Summary for advancing a class to `newClassLevel`.
 */
export function getLevelUpSummary(classId, newClassLevel, newTotalLevel, subclassId = null) {
  const cls = findClassByIdOrName(classId);
  if (!cls) return null;
  const lvl = Math.max(1, Math.min(20, Number(newClassLevel) || 1));
  const totalLvl = Math.max(lvl, Math.min(20, Number(newTotalLevel) || lvl));

  const features = cls.features_by_level[lvl] || [];
  const unlocksSubclass = lvl === cls.subclass_level;
  const isAsiLevel = cls.asi_levels.includes(lvl);
  const pbBefore = totalLvl > 1 ? getProficiencyBonus(totalLvl - 1) : 2;
  const pbAfter = getProficiencyBonus(totalLvl);

  return {
    classId: cls.id,
    className: cls.name,
    className_fa: cls.name_fa,
    newClassLevel: lvl,
    newTotalLevel: totalLvl,
    hitDie: `1d${cls.hit_die}`,
    hpAverageGain: cls.hp_avg_per_level,
    featuresUnlocked: features,
    unlocksSubclass,
    subclassTitle: cls.subclass_title,
    subclassTitle_fa: cls.subclass_title_fa,
    isAsiLevel,
    proficiencyBonusIncreased: pbAfter > pbBefore,
    newProficiencyBonus: pbAfter,
    yadollah_page: cls.yadollah_page,
  };
}

export default {
  XP_PROGRESSION,
  MULTICLASS_SPELL_SLOTS,
  HALF_CASTER_SPELL_SLOTS,
  ARTIFICER_SPELL_SLOTS,
  THIRD_CASTER_SPELL_SLOTS,
  WARLOCK_PACT_MAGIC,
  YADOLLAH_CLASSES,
  findClassByIdOrName,
  getProficiencyBonus,
  getLevelFromXp,
  checkMulticlassEligibility,
  calculateSpellSlots,
  calculateHitDiceAndHp,
  getLevelUpSummary,
};
