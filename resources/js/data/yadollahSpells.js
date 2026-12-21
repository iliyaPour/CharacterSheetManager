// Complete D&D 5e Spell Compendium (361 Spells)
// Extracted directly from Yadollah's Guide to D&D (Chapter 11, pp. 354-511)
// Drop directly into: resources/js/data/yadollahSpells.js

export const SPELL_CLASSES = [
  'Artificer',
  'Bard',
  'Cleric',
  'Druid',
  'Paladin',
  'Ranger',
  'Sorcerer',
  'Warlock',
  'Wizard',
];

export const SPELL_SCHOOLS = [
  'Abjuration',
  'Conjuration',
  'Divination',
  'Enchantment',
  'Evocation',
  'Illusion',
  'Necromancy',
  'Transmutation',
];

export const YADOLLAH_SPELLS = [
  {
    "id": "acid-splash",
    "name": "Acid Splash",
    "level": 0,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Artificer",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "1d6",
    "damage_type": "Acid",
    "add_spell_mod": false,
    "upcast_dice": "1d6",
    "yadollah_page": 365
  },
  {
    "id": "aid",
    "name": "Aid",
    "level": 2,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "8 hours",
    "duration_fa": "۸ ساعت",
    "classes": [
      "Artificer",
      "Cleric",
      "Paladin"
    ],
    "subclasses": [
      "Clockwork Soul Sorcerer",
      "Divine Soul Sorcerer",
      "Peace Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 366
  },
  {
    "id": "alarm",
    "name": "Alarm",
    "level": 1,
    "school": "Abjuration",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "8 hours",
    "duration_fa": "۸ ساعت",
    "classes": [
      "Artificer",
      "Ranger",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Watchers Paladin"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 366
  },
  {
    "id": "alter-self",
    "name": "Alter Self",
    "level": 2,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Artificer",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Alchemist Artificer",
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Moon Druid"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 366
  },
  {
    "id": "animal-friendship",
    "name": "Animal Friendship",
    "level": 1,
    "school": "Enchantment",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "24 hours",
    "duration_fa": "۲۴ ساعت",
    "classes": [
      "Bard",
      "Druid",
      "Ranger"
    ],
    "subclasses": [
      "Nature Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 367
  },
  {
    "id": "animal-messenger",
    "name": "Animal Messenger",
    "level": 2,
    "school": "Enchantment",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "24 hours",
    "duration_fa": "۲۴ ساعت",
    "classes": [
      "Bard",
      "Druid",
      "Ranger"
    ],
    "subclasses": [],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 367
  },
  {
    "id": "animal-shapes",
    "name": "Animal Shapes",
    "level": 8,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 24 hours",
    "duration_fa": "تمرکز، تا ۲۴ ساعت",
    "classes": [
      "Druid"
    ],
    "subclasses": [],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 368
  },
  {
    "id": "animate-dead",
    "name": "Animate Dead",
    "level": 3,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "10 ft.",
    "range_fa": "۱۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Cleric",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Death Cleric",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Oathbreaker Paladin",
      "Spores Druid"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 368
  },
  {
    "id": "animate-objects",
    "name": "Animate Objects",
    "level": 5,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Artificer",
      "Bard",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Forge Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 369
  },
  {
    "id": "antilife-shell",
    "name": "Antilife Shell",
    "level": 5,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (10-ft. radius)",
    "range_fa": "خود (شعاع ۱۰ فوتی)",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Druid"
    ],
    "subclasses": [
      "Death Cleric",
      "Grave Cleric",
      "Undead Warlock"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 369
  },
  {
    "id": "antimagic-field",
    "name": "Antimagic Field",
    "level": 8,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (10-ft. radius)",
    "range_fa": "خود (شعاع ۱۰ فوتی)",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Cleric",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 370
  },
  {
    "id": "antipathy-sympathy",
    "name": "Antipathy/Sympathy",
    "level": 8,
    "school": "Enchantment",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Hour",
    "casting_time_fa": "۱ ساعت",
    "action_type": "other",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Druid",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 371
  },
  {
    "id": "arcane-eye",
    "name": "Arcane Eye",
    "level": 4,
    "school": "Divination",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Artificer",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Knowledge Cleric",
      "Swarmkeeper Ranger"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 371
  },
  {
    "id": "arcane-gate",
    "name": "Arcane Gate",
    "level": 6,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "500 ft.",
    "range_fa": "۵۰۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 372
  },
  {
    "id": "arcane-lock",
    "name": "Arcane Lock",
    "level": 2,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Until dispelled",
    "duration_fa": "تا باطل شدن",
    "classes": [
      "Artificer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 372
  },
  {
    "id": "armor-of-agathys",
    "name": "Armor of Agathys",
    "level": 1,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Warlock"
    ],
    "subclasses": [
      "Clockwork Soul Sorcerer",
      "Conquest Paladin"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 373
  },
  {
    "id": "arms-of-hadar",
    "name": "Arms of Hadar",
    "level": 1,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (10-ft. radius)",
    "range_fa": "خود (شعاع ۱۰ فوتی)",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Warlock"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "STR",
    "damage_dice": "2d6",
    "damage_type": "Necrotic",
    "add_spell_mod": false,
    "upcast_dice": "1d6",
    "yadollah_page": 373
  },
  {
    "id": "astral-projection",
    "name": "Astral Projection",
    "level": 9,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Hour",
    "casting_time_fa": "۱ ساعت",
    "action_type": "other",
    "range": "10 ft.",
    "range_fa": "۱۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Special",
    "duration_fa": "ویژه",
    "classes": [
      "Cleric",
      "Monk",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 373
  },
  {
    "id": "augury",
    "name": "Augury",
    "level": 2,
    "school": "Divination",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Ancestral Guardian Barbarian",
      "Divine Soul Sorcerer",
      "Knowledge Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 374
  },
  {
    "id": "aura-of-life",
    "name": "Aura of Life",
    "level": 4,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (30-ft. radius)",
    "range_fa": "خود (شعاع ۳۰ فوتی)",
    "components": [
      "V"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Paladin"
    ],
    "subclasses": [
      "Twilight Cleric",
      "Undying Warlock",
      "Wildfire Druid"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 375
  },
  {
    "id": "aura-of-purity",
    "name": "Aura of Purity",
    "level": 4,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (30-ft. radius)",
    "range_fa": "خود (شعاع ۳۰ فوتی)",
    "components": [
      "V"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Paladin"
    ],
    "subclasses": [
      "Battle Smith Artificer",
      "Peace Cleric",
      "Watchers Paladin"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 375
  },
  {
    "id": "aura-of-vitality",
    "name": "Aura of Vitality",
    "level": 4,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (30-ft. radius)",
    "range_fa": "خود (شعاع ۳۰ فوتی)",
    "components": [
      "V"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Paladin"
    ],
    "subclasses": [
      "Battle Smith Artificer",
      "Crown Paladin",
      "Twilight Cleric"
    ],
    "roll_type": "heal",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "2d6",
    "damage_type": "Healing",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 375
  },
  {
    "id": "awaken",
    "name": "Awaken",
    "level": 5,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "8 Hours",
    "casting_time_fa": "۸ ساعت",
    "action_type": "other",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Bard",
      "Druid"
    ],
    "subclasses": [],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 376
  },
  {
    "id": "bane",
    "name": "Bane",
    "level": 1,
    "school": "Enchantment",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Bard",
      "Cleric"
    ],
    "subclasses": [
      "Divine Soul Sorcerer",
      "Grave Cleric",
      "Undead Warlock",
      "Vengeance Paladin"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CHA",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 376
  },
  {
    "id": "banishing-smite",
    "name": "Banishing Smite",
    "level": 5,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Paladin"
    ],
    "subclasses": [
      "Battle Smith Artificer",
      "Hexblade Warlock"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 376
  },
  {
    "id": "banishment",
    "name": "Banishment",
    "level": 4,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Cleric",
      "Paladin",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Crown Paladin",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Horizon Walker Ranger",
      "Monster Slayer Ranger",
      "Vengeance Paladin",
      "Watchers Paladin"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CHA",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 377
  },
  {
    "id": "barkskin",
    "name": "Barkskin",
    "level": 2,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Druid",
      "Ranger"
    ],
    "subclasses": [
      "Land (Forest) Druid",
      "Land Druid",
      "Nature Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 377
  },
  {
    "id": "beacon-of-hope",
    "name": "Beacon of Hope",
    "level": 3,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Devotion Paladin",
      "Divine Soul Sorcerer",
      "Life Cleric",
      "Peace Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 377
  },
  {
    "id": "beast-sense",
    "name": "Beast Sense",
    "level": 2,
    "school": "Divination",
    "ritual": true,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "S"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Druid",
      "Ranger"
    ],
    "subclasses": [
      "Totem Warrior Barbarian"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 378
  },
  {
    "id": "bestow-curse",
    "name": "Bestow Curse",
    "level": 3,
    "school": "Necromancy",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Bard",
      "Cleric",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Conquest Paladin",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Oathbreaker Paladin"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 378
  },
  {
    "id": "bigby-s-hand",
    "name": "Bigby's Hand",
    "level": 5,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Artificer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Fathomless Warlock"
    ],
    "roll_type": "attack",
    "attack_type": "melee",
    "save_ability": null,
    "damage_dice": "4d8",
    "damage_type": "Force",
    "add_spell_mod": false,
    "upcast_dice": "2d8",
    "yadollah_page": 379
  },
  {
    "id": "blade-barrier",
    "name": "Blade Barrier",
    "level": 6,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "90 ft.",
    "range_fa": "۹۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "6d10",
    "damage_type": "Slashing",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 379
  },
  {
    "id": "blade-ward",
    "name": "Blade Ward",
    "level": 0,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S"
    ],
    "duration": "1 round",
    "duration_fa": "۱ دور",
    "classes": [
      "Bard",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 380
  },
  {
    "id": "bless",
    "name": "Bless",
    "level": 1,
    "school": "Enchantment",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Cleric",
      "Paladin"
    ],
    "subclasses": [
      "Divine Soul Sorcerer",
      "Life Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 380
  },
  {
    "id": "blight",
    "name": "Blight",
    "level": 4,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Druid",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Alchemist Artificer",
      "Arcane Trickster Rogue",
      "Death Cleric",
      "Eldritch Knight Fighter",
      "Grave Cleric",
      "Land (Desert) Druid",
      "Land Druid",
      "Oathbreaker Paladin",
      "Spores Druid"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": "8d8",
    "damage_type": "Necrotic",
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 380
  },
  {
    "id": "blinding-smite",
    "name": "Blinding Smite",
    "level": 3,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Paladin"
    ],
    "subclasses": [],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": "3d8",
    "damage_type": "Radiant",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 381
  },
  {
    "id": "blindness-deafness",
    "name": "Blindness/Deafness",
    "level": 2,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V"
    ],
    "duration": "1 minute",
    "duration_fa": "۱ دقیقه",
    "classes": [
      "Bard",
      "Cleric",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Death Cleric",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Fiend Warlock",
      "Spores Druid",
      "Undead Warlock",
      "Undying Warlock"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 381
  },
  {
    "id": "blink",
    "name": "Blink",
    "level": 3,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S"
    ],
    "duration": "1 minute",
    "duration_fa": "۱ دقیقه",
    "classes": [
      "Artificer",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Archfey Warlock",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Hexblade Warlock",
      "Trickery Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 381
  },
  {
    "id": "blur",
    "name": "Blur",
    "level": 2,
    "school": "Illusion",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Artificer",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Genie (Marid) Warlock",
      "Hexblade Warlock",
      "Land (Desert) Druid",
      "Land Druid"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 382
  },
  {
    "id": "branding-smite",
    "name": "Branding Smite",
    "level": 2,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Paladin"
    ],
    "subclasses": [
      "Battle Smith Artificer",
      "Hexblade Warlock"
    ],
    "roll_type": "damage",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "2d6",
    "damage_type": "Radiant",
    "add_spell_mod": false,
    "upcast_dice": "1d6",
    "yadollah_page": 382
  },
  {
    "id": "burning-hands",
    "name": "Burning Hands",
    "level": 1,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (15-ft. cone)",
    "range_fa": "خود (مخروط ۱۵ فوتی)",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Fiend Warlock",
      "Four Elements Monk",
      "Genie (Efreeti) Warlock",
      "Light Cleric",
      "Sun Soul Monk",
      "Wildfire Druid"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "3d6",
    "damage_type": "Fire",
    "add_spell_mod": false,
    "upcast_dice": "1d6",
    "yadollah_page": 383
  },
  {
    "id": "call-lightning",
    "name": "Call Lightning",
    "level": 3,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Druid"
    ],
    "subclasses": [
      "Land (Forest) Druid",
      "Land Druid",
      "Tempest Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "3d10",
    "damage_type": "Lightning",
    "add_spell_mod": false,
    "upcast_dice": "1d10",
    "yadollah_page": 383
  },
  {
    "id": "calm-emotions",
    "name": "Calm Emotions",
    "level": 2,
    "school": "Enchantment",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Bard",
      "Cleric"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Archfey Warlock",
      "Divine Soul Sorcerer",
      "Redemption Paladin"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CHA",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 384
  },
  {
    "id": "chain-lightning",
    "name": "Chain Lightning",
    "level": 6,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "150 ft.",
    "range_fa": "۱۵۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "10d8",
    "damage_type": "Lightning",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 384
  },
  {
    "id": "charm-person",
    "name": "Charm Person",
    "level": 1,
    "school": "Enchantment",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Bard",
      "Druid",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Fey Wanderer Ranger",
      "Trickery Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 384
  },
  {
    "id": "chill-touch",
    "name": "Chill Touch",
    "level": 0,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "1 round",
    "duration_fa": "۱ دور",
    "classes": [
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Death Cleric",
      "Eldritch Knight Fighter",
      "Spores Druid"
    ],
    "roll_type": "attack",
    "attack_type": "ranged",
    "save_ability": null,
    "damage_dice": "1d8",
    "damage_type": "Necrotic",
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 385
  },
  {
    "id": "chromatic-orb",
    "name": "Chromatic Orb",
    "level": 1,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "90 ft.",
    "range_fa": "۹۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "attack",
    "attack_type": "ranged",
    "save_ability": null,
    "damage_dice": "3d8",
    "damage_type": "Acid/Cold/Fire/Lightning/Poison/Thunder",
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 385
  },
  {
    "id": "circle-of-death",
    "name": "Circle of Death",
    "level": 6,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "150 ft.",
    "range_fa": "۱۵۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": "8d6",
    "damage_type": "Necrotic",
    "add_spell_mod": false,
    "upcast_dice": "2d6",
    "yadollah_page": 385
  },
  {
    "id": "circle-of-power",
    "name": "Circle of Power",
    "level": 5,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (30-ft. radius)",
    "range_fa": "خود (شعاع ۳۰ فوتی)",
    "components": [
      "V"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Paladin"
    ],
    "subclasses": [
      "Crown Paladin",
      "Twilight Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 386
  },
  {
    "id": "clairvoyance",
    "name": "Clairvoyance",
    "level": 3,
    "school": "Divination",
    "ritual": false,
    "concentration": true,
    "casting_time": "10 Minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "other",
    "range": "1 mile",
    "range_fa": "۱ مایل",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Bard",
      "Cleric",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Ancestral Guardian Barbarian",
      "Arcane Trickster Rogue",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Great Old One Warlock"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 386
  },
  {
    "id": "clone",
    "name": "Clone",
    "level": 8,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Hour",
    "casting_time_fa": "۱ ساعت",
    "action_type": "other",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 386
  },
  {
    "id": "cloud-of-daggers",
    "name": "Cloud of Daggers",
    "level": 2,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Bard",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "damage",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "4d4",
    "damage_type": "Slashing",
    "add_spell_mod": false,
    "upcast_dice": "2d4",
    "yadollah_page": 387
  },
  {
    "id": "cloudkill",
    "name": "Cloudkill",
    "level": 5,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Alchemist Artificer",
      "Arcane Trickster Rogue",
      "Conquest Paladin",
      "Death Cleric",
      "Eldritch Knight Fighter",
      "Land (Underdark) Druid",
      "Land Druid",
      "Spores Druid",
      "Undead Warlock"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": "5d8",
    "damage_type": "Poison",
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 387
  },
  {
    "id": "color-spray",
    "name": "Color Spray",
    "level": 1,
    "school": "Illusion",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (15-ft. cone)",
    "range_fa": "خود (مخروط ۱۵ فوتی)",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 round",
    "duration_fa": "۱ دور",
    "classes": [
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": "2d10",
    "yadollah_page": 388
  },
  {
    "id": "command",
    "name": "Command",
    "level": 1,
    "school": "Enchantment",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V"
    ],
    "duration": "1 round",
    "duration_fa": "۱ دور",
    "classes": [
      "Cleric",
      "Paladin"
    ],
    "subclasses": [
      "Conquest Paladin",
      "Crown Paladin",
      "Divine Soul Sorcerer",
      "Fiend Warlock",
      "Glamour Bard",
      "Knowledge Cleric",
      "Order Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 388
  },
  {
    "id": "commune",
    "name": "Commune",
    "level": 5,
    "school": "Divination",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 minute",
    "duration_fa": "۱ دقیقه",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Devotion Paladin",
      "Divine Soul Sorcerer",
      "Glory Paladin",
      "Order Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 389
  },
  {
    "id": "commune-with-nature",
    "name": "Commune With Nature",
    "level": 5,
    "school": "Divination",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Druid",
      "Ranger"
    ],
    "subclasses": [
      "Ancients Paladin",
      "Land (Arctic) Druid",
      "Land (Forest) Druid",
      "Land Druid",
      "Totem Warrior Barbarian"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 389
  },
  {
    "id": "compelled-duel",
    "name": "Compelled Duel",
    "level": 1,
    "school": "Enchantment",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V"
    ],
    "duration": "Concentration, up to 3 minutes",
    "duration_fa": "تمرکز، تا ۳ دقیقه",
    "classes": [
      "Paladin"
    ],
    "subclasses": [
      "Crown Paladin"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 389
  },
  {
    "id": "comprehend-languages",
    "name": "Comprehend Languages",
    "level": 1,
    "school": "Divination",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Bard",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 390
  },
  {
    "id": "compulsion",
    "name": "Compulsion",
    "level": 4,
    "school": "Enchantment",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Bard"
    ],
    "subclasses": [
      "Glory Paladin",
      "Order Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 390
  },
  {
    "id": "cone-of-cold",
    "name": "Cone of Cold",
    "level": 5,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (60-ft. radius)",
    "range_fa": "خود (شعاع ۶۰ فوتی)",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Artillerist Artificer",
      "Eldritch Knight Fighter",
      "Fathomless Warlock",
      "Four Elements Monk",
      "Genie (Marid) Warlock",
      "Hexblade Warlock",
      "Land (Arctic) Druid",
      "Land Druid"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": "8d8",
    "damage_type": "Cold",
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 391
  },
  {
    "id": "confusion",
    "name": "Confusion",
    "level": 4,
    "school": "Enchantment",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "90 ft.",
    "range_fa": "۹۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Bard",
      "Druid",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Knowledge Cleric",
      "Oathbreaker Paladin",
      "Spores Druid"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 391
  },
  {
    "id": "conjure-animals",
    "name": "Conjure Animals",
    "level": 3,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Druid",
      "Ranger"
    ],
    "subclasses": [],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 392
  },
  {
    "id": "conjure-barrage",
    "name": "Conjure Barrage",
    "level": 3,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (60-ft. radius)",
    "range_fa": "خود (شعاع ۶۰ فوتی)",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Ranger"
    ],
    "subclasses": [
      "Battle Smith Artificer"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 392
  },
  {
    "id": "conjure-celestial",
    "name": "Conjure Celestial",
    "level": 7,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "90 ft.",
    "range_fa": "۹۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 392
  },
  {
    "id": "conjure-elemental",
    "name": "Conjure Elemental",
    "level": 5,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "90 ft.",
    "range_fa": "۹۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Druid",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Land (Coast) Druid",
      "Land Druid"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 393
  },
  {
    "id": "conjure-fey",
    "name": "Conjure Fey",
    "level": 6,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "90 ft.",
    "range_fa": "۹۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Druid",
      "Warlock"
    ],
    "subclasses": [],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 393
  },
  {
    "id": "conjure-minor-elementals",
    "name": "Conjure Minor Elementals",
    "level": 4,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "90 ft.",
    "range_fa": "۹۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Druid",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 394
  },
  {
    "id": "conjure-volley",
    "name": "Conjure Volley",
    "level": 5,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "150 ft.",
    "range_fa": "۱۵۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Ranger"
    ],
    "subclasses": [],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 394
  },
  {
    "id": "conjure-woodland-beings",
    "name": "Conjure Woodland Beings",
    "level": 4,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Druid",
      "Ranger"
    ],
    "subclasses": [],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 394
  },
  {
    "id": "contact-other-plane",
    "name": "Contact Other Plane",
    "level": 5,
    "school": "Divination",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V"
    ],
    "duration": "1 minute",
    "duration_fa": "۱ دقیقه",
    "classes": [
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "INT",
    "damage_dice": "6d6",
    "damage_type": "Psychic",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 395
  },
  {
    "id": "contagion",
    "name": "Contagion",
    "level": 5,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S"
    ],
    "duration": "7 days",
    "duration_fa": "۷ روز",
    "classes": [
      "Cleric",
      "Druid"
    ],
    "subclasses": [
      "Divine Soul Sorcerer",
      "Oathbreaker Paladin",
      "Spores Druid",
      "Undying Warlock"
    ],
    "roll_type": "attack",
    "attack_type": "melee",
    "save_ability": "CON",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 395
  },
  {
    "id": "contingency",
    "name": "Contingency",
    "level": 6,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "10 Minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "other",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "10 days",
    "duration_fa": "۱۰ روز",
    "classes": [
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 396
  },
  {
    "id": "continual-flame",
    "name": "Continual Flame",
    "level": 2,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Until dispelled",
    "duration_fa": "تا باطل شدن",
    "classes": [
      "Artificer",
      "Cleric",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 397
  },
  {
    "id": "control-water",
    "name": "Control Water",
    "level": 4,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "300 ft.",
    "range_fa": "۳۰۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Cleric",
      "Druid",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Fathomless Warlock",
      "Genie (Marid) Warlock",
      "Land (Coast) Druid",
      "Land Druid",
      "Tempest Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "STR",
    "damage_dice": "2d8",
    "damage_type": "Bludgeoning",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 397
  },
  {
    "id": "control-weather",
    "name": "Control Weather",
    "level": 8,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "10 Minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "other",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 8 hours",
    "duration_fa": "تمرکز، تا ۸ ساعت",
    "classes": [
      "Cleric",
      "Druid",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 398
  },
  {
    "id": "cordon-of-arrows",
    "name": "Cordon of Arrows",
    "level": 2,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "5 ft.",
    "range_fa": "۵ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "8 hours",
    "duration_fa": "۸ ساعت",
    "classes": [
      "Ranger"
    ],
    "subclasses": [],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "1d6",
    "damage_type": "Piercing",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 398
  },
  {
    "id": "counterspell",
    "name": "Counterspell",
    "level": 3,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Reaction",
    "casting_time_fa": "۱ ری‌اکشن",
    "action_type": "reaction",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Redemption Paladin",
      "Watchers Paladin"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 399
  },
  {
    "id": "create-food-and-water",
    "name": "Create Food and Water",
    "level": 3,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Artificer",
      "Cleric",
      "Paladin"
    ],
    "subclasses": [
      "Divine Soul Sorcerer",
      "Genie Warlock",
      "Land (Desert) Druid",
      "Land Druid"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 399
  },
  {
    "id": "create-or-destroy-water",
    "name": "Create or Destroy Water",
    "level": 1,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Cleric",
      "Druid"
    ],
    "subclasses": [
      "Divine Soul Sorcerer",
      "Fathomless Warlock"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 399
  },
  {
    "id": "create-undead",
    "name": "Create Undead",
    "level": 6,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "10 ft.",
    "range_fa": "۱۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Cleric",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 400
  },
  {
    "id": "creation",
    "name": "Creation",
    "level": 5,
    "school": "Illusion",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Special",
    "duration_fa": "ویژه",
    "classes": [
      "Artificer",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Forge Cleric",
      "Genie Warlock"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 400
  },
  {
    "id": "crown-of-madness",
    "name": "Crown of Madness",
    "level": 2,
    "school": "Enchantment",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Bard",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Oathbreaker Paladin"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 401
  },
  {
    "id": "crusader-s-mantle",
    "name": "Crusader's Mantle",
    "level": 3,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (30-ft. radius)",
    "range_fa": "خود (شعاع ۳۰ فوتی)",
    "components": [
      "V"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Paladin"
    ],
    "subclasses": [
      "War Cleric"
    ],
    "roll_type": "damage",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "1d4",
    "damage_type": "Radiant",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 401
  },
  {
    "id": "cure-wounds",
    "name": "Cure Wounds",
    "level": 1,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Artificer",
      "Bard",
      "Cleric",
      "Druid",
      "Paladin",
      "Ranger"
    ],
    "subclasses": [
      "Celestial Warlock",
      "Divine Soul Sorcerer",
      "Life Cleric",
      "Wildfire Druid"
    ],
    "roll_type": "heal",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "1d8",
    "damage_type": "Healing",
    "add_spell_mod": true,
    "upcast_dice": "1d8",
    "yadollah_page": 401
  },
  {
    "id": "dancing-lights",
    "name": "Dancing Lights",
    "level": 0,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Artificer",
      "Bard",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 402
  },
  {
    "id": "darkness",
    "name": "Darkness",
    "level": 2,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Land (Swamp) Druid",
      "Land Druid",
      "Oathbreaker Paladin",
      "Shadow Monk",
      "Shadow Sorcerer"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 402
  },
  {
    "id": "darkvision",
    "name": "Darkvision",
    "level": 2,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "8 hours",
    "duration_fa": "۸ ساعت",
    "classes": [
      "Artificer",
      "Druid",
      "Ranger",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Shadow Monk"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 402
  },
  {
    "id": "daylight",
    "name": "Daylight",
    "level": 3,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Cleric",
      "Druid",
      "Paladin",
      "Ranger",
      "Sorcerer"
    ],
    "subclasses": [
      "Celestial Warlock",
      "Divine Soul Sorcerer",
      "Land (Grassland) Druid",
      "Land Druid",
      "Light Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 403
  },
  {
    "id": "death-ward",
    "name": "Death Ward",
    "level": 4,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S"
    ],
    "duration": "8 hours",
    "duration_fa": "۸ ساعت",
    "classes": [
      "Cleric",
      "Paladin"
    ],
    "subclasses": [
      "Alchemist Artificer",
      "Death Cleric",
      "Divine Soul Sorcerer",
      "Grave Cleric",
      "Life Cleric",
      "Undead Warlock",
      "Undying Warlock"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 403
  },
  {
    "id": "delayed-blast-fireball",
    "name": "Delayed Blast Fireball",
    "level": 7,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "150 ft.",
    "range_fa": "۱۵۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": "1d6",
    "yadollah_page": 403
  },
  {
    "id": "demiplane",
    "name": "Demiplane",
    "level": 8,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "S"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 404
  },
  {
    "id": "destructive-wave",
    "name": "Destructive Wave",
    "level": 5,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (30-ft. radius)",
    "range_fa": "خود (شعاع ۳۰ فوتی)",
    "components": [
      "V"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Paladin"
    ],
    "subclasses": [
      "Tempest Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": "5d6",
    "damage_type": "Thunder",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 404
  },
  {
    "id": "detect-evil-and-good",
    "name": "Detect Evil and Good",
    "level": 1,
    "school": "Divination",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Cleric",
      "Paladin"
    ],
    "subclasses": [
      "Divine Soul Sorcerer",
      "Genie Warlock"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 404
  },
  {
    "id": "detect-magic",
    "name": "Detect Magic",
    "level": 1,
    "school": "Divination",
    "ritual": true,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Artificer",
      "Bard",
      "Cleric",
      "Druid",
      "Paladin",
      "Ranger",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Watchers Paladin"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 405
  },
  {
    "id": "detect-poison-and-disease",
    "name": "Detect Poison and Disease",
    "level": 1,
    "school": "Divination",
    "ritual": true,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Cleric",
      "Druid",
      "Paladin",
      "Ranger"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 405
  },
  {
    "id": "detect-thoughts",
    "name": "Detect Thoughts",
    "level": 2,
    "school": "Divination",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Bard",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Great Old One Warlock"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 405
  },
  {
    "id": "dimension-door",
    "name": "Dimension Door",
    "level": 4,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "500 ft.",
    "range_fa": "۵۰۰ فوت",
    "components": [
      "V"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Bard",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Fey Wanderer Range",
      "Trickery Cleric",
      "Vengeance Paladin"
    ],
    "roll_type": "damage",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "4d6",
    "damage_type": "Force",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 406
  },
  {
    "id": "disguise-self",
    "name": "Disguise Self",
    "level": 1,
    "school": "Illusion",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Artificer",
      "Bard",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Gloom Stalker Ranger",
      "Trickery Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 406
  },
  {
    "id": "disintegrate",
    "name": "Disintegrate",
    "level": 6,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "10d6+40",
    "damage_type": "Force",
    "add_spell_mod": false,
    "upcast_dice": "3d6",
    "yadollah_page": 407
  },
  {
    "id": "dispel-evil-and-good",
    "name": "Dispel Evil and Good",
    "level": 5,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Cleric",
      "Paladin"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "attack",
    "attack_type": "melee",
    "save_ability": "CHA",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 407
  },
  {
    "id": "dispel-magic",
    "name": "Dispel Magic",
    "level": 3,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Artificer",
      "Bard",
      "Cleric",
      "Druid",
      "Paladin",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Devotion Paladin",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Fey Wanderer Ranger",
      "Fey Wanderer",
      "Trickery Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 408
  },
  {
    "id": "dissonant-whispers",
    "name": "Dissonant Whispers",
    "level": 1,
    "school": "Enchantment",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Bard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Great Old One Warlock"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": "3d6",
    "damage_type": "Psychic",
    "add_spell_mod": false,
    "upcast_dice": "1d6",
    "yadollah_page": 408
  },
  {
    "id": "divination",
    "name": "Divination",
    "level": 4,
    "school": "Divination",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Divine Soul Sorcerer",
      "Land (Forest) Druid",
      "Land (Grassland) Druid",
      "Land Druid"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 408
  },
  {
    "id": "divine-favor",
    "name": "Divine Favor",
    "level": 1,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Paladin"
    ],
    "subclasses": [
      "War Cleric"
    ],
    "roll_type": "damage",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "1d4",
    "damage_type": "Radiant",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 409
  },
  {
    "id": "divine-word",
    "name": "Divine Word",
    "level": 7,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CHA",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 409
  },
  {
    "id": "dominate-beast",
    "name": "Dominate Beast",
    "level": 4,
    "school": "Enchantment",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Druid",
      "Sorcerer"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Archfey Warlock",
      "Conquest Paladin",
      "Great Old One Warlock",
      "Nature Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 409
  },
  {
    "id": "dominate-monster",
    "name": "Dominate Monster",
    "level": 8,
    "school": "Enchantment",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Bard",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 410
  },
  {
    "id": "dominate-person",
    "name": "Dominate Person",
    "level": 5,
    "school": "Enchantment",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Bard",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Archfey Warlock",
      "Conquest Paladin",
      "Eldritch Knight Fighter",
      "Great Old One Warlock",
      "Oathbreaker Paladin",
      "Order Cleric",
      "Trickery Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 410
  },
  {
    "id": "drawmij-s-instant-summons",
    "name": "Drawmij's Instant Summons",
    "level": 6,
    "school": "Conjuration",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Until dispelled",
    "duration_fa": "تا باطل شدن",
    "classes": [
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 411
  },
  {
    "id": "dream",
    "name": "Dream",
    "level": 5,
    "school": "Illusion",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "Special",
    "range_fa": "ویژه",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "8 hours",
    "duration_fa": "۸ ساعت",
    "classes": [
      "Bard",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Land (Grassland) Druid",
      "Land Druid"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": "3d6",
    "damage_type": "Psychic",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 411
  },
  {
    "id": "druidcraft",
    "name": "Druidcraft",
    "level": 0,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Druid"
    ],
    "subclasses": [
      "Arcane Archer Fighter",
      "Nature Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 412
  },
  {
    "id": "earthquake",
    "name": "Earthquake",
    "level": 8,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "500 ft.",
    "range_fa": "۵۰۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Cleric",
      "Druid",
      "Sorcerer"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": "5d6",
    "damage_type": "Bludgeoning",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 412
  },
  {
    "id": "eldritch-blast",
    "name": "Eldritch Blast",
    "level": 0,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Warlock"
    ],
    "subclasses": [],
    "roll_type": "attack",
    "attack_type": "ranged",
    "save_ability": null,
    "damage_dice": "1d10",
    "damage_type": "Force",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 413
  },
  {
    "id": "elemental-weapon",
    "name": "Elemental Weapon",
    "level": 3,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Artificer",
      "Paladin"
    ],
    "subclasses": [
      "Forge Cleric",
      "Hexblade Warlock"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": "2d4",
    "yadollah_page": 413
  },
  {
    "id": "enhance-ability",
    "name": "Enhance Ability",
    "level": 2,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Artificer",
      "Bard",
      "Cleric",
      "Druid",
      "Sorcerer"
    ],
    "subclasses": [
      "Clockwork Soul Sorcerer",
      "Divine Soul Sorcerer",
      "Glory Paladin"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 414
  },
  {
    "id": "enlarge-reduce",
    "name": "Enlarge/Reduce",
    "level": 2,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Artificer",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 414
  },
  {
    "id": "ensnaring-strike",
    "name": "Ensnaring Strike",
    "level": 1,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Ranger"
    ],
    "subclasses": [
      "Ancients Paladin"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "STR",
    "damage_dice": "1d6",
    "damage_type": "Piercing",
    "add_spell_mod": false,
    "upcast_dice": "1d6",
    "yadollah_page": 415
  },
  {
    "id": "entangle",
    "name": "Entangle",
    "level": 1,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "90 ft.",
    "range_fa": "۹۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Druid"
    ],
    "subclasses": [],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "STR",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 415
  },
  {
    "id": "enthrall",
    "name": "Enthrall",
    "level": 2,
    "school": "Enchantment",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "1 minute",
    "duration_fa": "۱ دقیقه",
    "classes": [
      "Bard",
      "Warlock"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 416
  },
  {
    "id": "etherealness",
    "name": "Etherealness",
    "level": 7,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S"
    ],
    "duration": "8 hours",
    "duration_fa": "۸ ساعت",
    "classes": [
      "Bard",
      "Cleric",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 416
  },
  {
    "id": "evard-s-black-tentacles",
    "name": "Evard's Black Tentacles",
    "level": 4,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "90 ft.",
    "range_fa": "۹۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Fathomless Warlock",
      "Great Old One Warlock"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "3d6",
    "damage_type": "Bludgeoning",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 417
  },
  {
    "id": "expeditious-retreat",
    "name": "Expeditious Retreat",
    "level": 1,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 01 minutes",
    "duration_fa": "تمرکز، تا ۰۱ دقیقه",
    "classes": [
      "Artificer",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 417
  },
  {
    "id": "eyebite",
    "name": "Eyebite",
    "level": 6,
    "school": "Necromancy",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Bard",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 417
  },
  {
    "id": "fabricate",
    "name": "Fabricate",
    "level": 4,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "10 Minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "other",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Artificer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Forge Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 418
  },
  {
    "id": "faerie-fire",
    "name": "Faerie Fire",
    "level": 1,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Artificer",
      "Bard",
      "Druid"
    ],
    "subclasses": [
      "Archfey Warlock",
      "Light Cleric",
      "Swarmkeeper Ranger",
      "Twilight Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 418
  },
  {
    "id": "false-life",
    "name": "False Life",
    "level": 1,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Artificer",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Death Cleric",
      "Eldritch Knight Fighter",
      "Grave Cleric",
      "Undead Warlock",
      "Undying Warlock"
    ],
    "roll_type": "heal",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "1d4+4",
    "damage_type": "Healing",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 419
  },
  {
    "id": "fear",
    "name": "Fear",
    "level": 3,
    "school": "Illusion",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (30-ft. cone)",
    "range_fa": "خود (مخروط ۳۰ فوتی)",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Bard",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Conquest Paladin",
      "Eldritch Knight Fighter",
      "Gloom Stalker Ranger"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 419
  },
  {
    "id": "feather-fall",
    "name": "Feather Fall",
    "level": 1,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Reaction",
    "casting_time_fa": "۱ ری‌اکشن",
    "action_type": "reaction",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 minute",
    "duration_fa": "۱ دقیقه",
    "classes": [
      "Artificer",
      "Bard",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 419
  },
  {
    "id": "feeblemind",
    "name": "Feeblemind",
    "level": 8,
    "school": "Enchantment",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "150 ft.",
    "range_fa": "۱۵۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Bard",
      "Druid",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "INT",
    "damage_dice": "4d6",
    "damage_type": "Psychic",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 420
  },
  {
    "id": "feign-death",
    "name": "Feign Death",
    "level": 3,
    "school": "Necromancy",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Bard",
      "Cleric",
      "Druid",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Undying Warlock"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 420
  },
  {
    "id": "find-familiar",
    "name": "Find Familiar",
    "level": 1,
    "school": "Conjuration",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Hour",
    "casting_time_fa": "۱ ساعت",
    "action_type": "other",
    "range": "10 ft.",
    "range_fa": "۱۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 420
  },
  {
    "id": "find-steed",
    "name": "Find Steed",
    "level": 2,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "10 Minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "other",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Paladin"
    ],
    "subclasses": [],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 421
  },
  {
    "id": "find-the-path",
    "name": "Find the Path",
    "level": 6,
    "school": "Divination",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Bard",
      "Cleric",
      "Druid"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 422
  },
  {
    "id": "find-traps",
    "name": "Find Traps",
    "level": 2,
    "school": "Divination",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Cleric",
      "Druid",
      "Ranger"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 422
  },
  {
    "id": "finger-of-death",
    "name": "Finger of Death",
    "level": 7,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": "7d8+30",
    "damage_type": "Necrotic",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 422
  },
  {
    "id": "fire-bolt",
    "name": "Fire Bolt",
    "level": 0,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Artificer",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "attack",
    "attack_type": "ranged",
    "save_ability": null,
    "damage_dice": "1d10",
    "damage_type": "Fire",
    "add_spell_mod": false,
    "upcast_dice": "1d10",
    "yadollah_page": 423
  },
  {
    "id": "fire-shield",
    "name": "Fire Shield",
    "level": 4,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "10 minutes",
    "duration_fa": "۱۰ دقیقه",
    "classes": [
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Armorer Artificer",
      "Battle Smith Artificer",
      "Eldritch Knight Fighter",
      "Fiend Warlock",
      "Genie (Efreeti) Warlock",
      "Wildfire Druid"
    ],
    "roll_type": "damage",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "2d8",
    "damage_type": "Fire",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 423
  },
  {
    "id": "fire-storm",
    "name": "Fire Storm",
    "level": 7,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "150 ft.",
    "range_fa": "۱۵۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Cleric",
      "Druid",
      "Sorcerer"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "7d10",
    "damage_type": "Fire",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 423
  },
  {
    "id": "fireball",
    "name": "Fireball",
    "level": 3,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "150 ft.",
    "range_fa": "۱۵۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Artillerist Artificer",
      "Eldritch Knight Fighter",
      "Fiend Warlock",
      "Four Elements Monk",
      "Genie (Efreeti) Warlock",
      "Light Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "8d6",
    "damage_type": "Fire",
    "add_spell_mod": false,
    "upcast_dice": "1d6",
    "yadollah_page": 424
  },
  {
    "id": "flame-blade",
    "name": "Flame Blade",
    "level": 2,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Druid"
    ],
    "subclasses": [],
    "roll_type": "attack",
    "attack_type": "melee",
    "save_ability": null,
    "damage_dice": "3d6",
    "damage_type": "Fire",
    "add_spell_mod": false,
    "upcast_dice": "1d6",
    "yadollah_page": 424
  },
  {
    "id": "flame-strike",
    "name": "Flame Strike",
    "level": 5,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Celestial Warlock",
      "Devotion Paladin",
      "Divine Soul Sorcerer",
      "Fiend Warlock",
      "Genie (Efreeti) Warlock",
      "Glory Paladin",
      "Light Cleric",
      "War Cleric",
      "Wildfire Druid"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "4d6",
    "damage_type": "Fire",
    "add_spell_mod": false,
    "upcast_dice": "1d6",
    "yadollah_page": 424
  },
  {
    "id": "flaming-sphere",
    "name": "Flaming Sphere",
    "level": 2,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Druid",
      "Wizard"
    ],
    "subclasses": [
      "Alchemist Artificer",
      "Arcane Trickster Rogue",
      "Celestial Warlock",
      "Eldritch Knight Fighter",
      "Light Cleric",
      "Wildfire Druid"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "2d6",
    "damage_type": "Fire",
    "add_spell_mod": false,
    "upcast_dice": "1d6",
    "yadollah_page": 425
  },
  {
    "id": "flesh-to-stone",
    "name": "Flesh to Stone",
    "level": 6,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 425
  },
  {
    "id": "fly",
    "name": "Fly",
    "level": 3,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Artificer",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Four Elements Monk"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 426
  },
  {
    "id": "fog-cloud",
    "name": "Fog Cloud",
    "level": 1,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Druid",
      "Ranger",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Genie (Marid) Warlock",
      "Tempest Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 426
  },
  {
    "id": "forbiddance",
    "name": "Forbiddance",
    "level": 6,
    "school": "Abjuration",
    "ritual": true,
    "concentration": false,
    "casting_time": "10 Minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "other",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 day",
    "duration_fa": "۱ روز",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "damage",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "5d10",
    "damage_type": "Radiant",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 426
  },
  {
    "id": "forcecage",
    "name": "Forcecage",
    "level": 7,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "100 ft.",
    "range_fa": "۱۰۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Bard",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CHA",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 427
  },
  {
    "id": "foresight",
    "name": "Foresight",
    "level": 9,
    "school": "Divination",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "8 hours",
    "duration_fa": "۸ ساعت",
    "classes": [
      "Bard",
      "Druid",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 427
  },
  {
    "id": "freedom-of-movement",
    "name": "Freedom of Movement",
    "level": 4,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Artificer",
      "Bard",
      "Cleric",
      "Druid",
      "Ranger"
    ],
    "subclasses": [
      "Clockwork Soul Sorcerer",
      "Devotion Paladin",
      "Divine Soul Sorcerer",
      "Glory Paladin",
      "Land (Arctic) Druid",
      "Land (Coast) Druid",
      "Land (Forest) Druid",
      "Land (Grassland) Druid",
      "Land (Swamp) Druid",
      "Land Druid",
      "War Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 428
  },
  {
    "id": "friends",
    "name": "Friends",
    "level": 0,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Bard",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 428
  },
  {
    "id": "gaseous-form",
    "name": "Gaseous Form",
    "level": 3,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Alchemist Artificer",
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Four Elements Monk",
      "Land (Underdark) Druid",
      "Land Druid",
      "Spores Druid",
      "Swarmkeeper Ranger"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 428
  },
  {
    "id": "gate",
    "name": "Gate",
    "level": 9,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Cleric",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 429
  },
  {
    "id": "geas",
    "name": "Geas",
    "level": 5,
    "school": "Enchantment",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V"
    ],
    "duration": "30 days",
    "duration_fa": "۳۰ روز",
    "classes": [
      "Bard",
      "Cleric",
      "Druid",
      "Paladin",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Crown Paladin",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": "5d10",
    "damage_type": "Psychic",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 429
  },
  {
    "id": "gentle-repose",
    "name": "Gentle Repose",
    "level": 2,
    "school": "Necromancy",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "10 days",
    "duration_fa": "۱۰ روز",
    "classes": [
      "Cleric",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Grave Cleric",
      "Spores Druid"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 430
  },
  {
    "id": "giant-insect",
    "name": "Giant Insect",
    "level": 4,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Druid"
    ],
    "subclasses": [],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 430
  },
  {
    "id": "glibness",
    "name": "Glibness",
    "level": 8,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Bard",
      "Warlock"
    ],
    "subclasses": [],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 430
  },
  {
    "id": "globe-of-invulnerability",
    "name": "Globe of Invulnerability",
    "level": 6,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (10-ft. radius)",
    "range_fa": "خود (شعاع ۱۰ فوتی)",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 431
  },
  {
    "id": "glyph-of-warding",
    "name": "Glyph of Warding",
    "level": 3,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Hour",
    "casting_time_fa": "۱ ساعت",
    "action_type": "other",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Until dispelled or triggered",
    "duration_fa": "تا باطل یا فعال شدن",
    "classes": [
      "Artificer",
      "Bard",
      "Cleric",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 431
  },
  {
    "id": "goodberry",
    "name": "Goodberry",
    "level": 1,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Druid",
      "Ranger"
    ],
    "subclasses": [],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 432
  },
  {
    "id": "grasping-vine",
    "name": "Grasping Vine",
    "level": 4,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Druid",
      "Ranger"
    ],
    "subclasses": [
      "Nature Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 432
  },
  {
    "id": "grease",
    "name": "Grease",
    "level": 1,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 minute",
    "duration_fa": "۱ دقیقه",
    "classes": [
      "Artificer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 432
  },
  {
    "id": "greater-invisibility",
    "name": "Greater Invisibility",
    "level": 4,
    "school": "Illusion",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Bard",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Archfey Warlock",
      "Armorer Artificer",
      "Eldritch Knight Fighter",
      "Genie (Djinni) Warlock",
      "Gloom Stalker Ranger",
      "Land (Underdark) Druid",
      "Land Druid",
      "Twilight Cleric",
      "Undead Warlock"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 433
  },
  {
    "id": "greater-restoration",
    "name": "Greater Restoration",
    "level": 5,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Artificer",
      "Bard",
      "Cleric",
      "Druid"
    ],
    "subclasses": [
      "Celestial Warlock",
      "Clockwork Soul Sorcerer",
      "Divine Soul Sorcerer",
      "Peace Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 433
  },
  {
    "id": "guardian-of-faith",
    "name": "Guardian of Faith",
    "level": 4,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V"
    ],
    "duration": "8 hours",
    "duration_fa": "۸ ساعت",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Celestial Warlock",
      "Crown Paladin",
      "Devotion Paladin",
      "Divine Soul Sorcerer",
      "Life Cleric",
      "Light Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 433
  },
  {
    "id": "guards-and-wards",
    "name": "Guards and Wards",
    "level": 6,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "10 Minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "other",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "24 hours",
    "duration_fa": "۲۴ ساعت",
    "classes": [
      "Bard",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 434
  },
  {
    "id": "guidance",
    "name": "Guidance",
    "level": 0,
    "school": "Divination",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Artificer",
      "Cleric",
      "Druid"
    ],
    "subclasses": [
      "Divine Soul Sorcerer",
      "Nature Cleric",
      "Spirits Bard",
      "Stars Druid"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 434
  },
  {
    "id": "guiding-bolt",
    "name": "Guiding Bolt",
    "level": 1,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "1 round",
    "duration_fa": "۱ دور",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Celestial Warlock",
      "Divine Soul Sorcerer",
      "Glory Paladin",
      "Stars Druid"
    ],
    "roll_type": "attack",
    "attack_type": "ranged",
    "save_ability": null,
    "damage_dice": "4d6",
    "damage_type": "Radiant",
    "add_spell_mod": false,
    "upcast_dice": "1d6",
    "yadollah_page": 435
  },
  {
    "id": "gust-of-wind",
    "name": "Gust of Wind",
    "level": 2,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (60-ft. line)",
    "range_fa": "خود (خط ۶۰ فوتی)",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Druid",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Fathomless Warlock",
      "Four Elements Monk",
      "Genie (Djinni) Warlock",
      "Tempest Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "STR",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 435
  },
  {
    "id": "hail-of-thorns",
    "name": "Hail of Thorns",
    "level": 1,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Ranger"
    ],
    "subclasses": [],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "1d10",
    "damage_type": "Piercing",
    "add_spell_mod": false,
    "upcast_dice": "1d10",
    "yadollah_page": 435
  },
  {
    "id": "hallow",
    "name": "Hallow",
    "level": 5,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "24 Hours",
    "casting_time_fa": "۲۴ ساعت",
    "action_type": "other",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Until dispelled",
    "duration_fa": "تا باطل شدن",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Divine Soul Sorcerer",
      "Fiend Warlock"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CHA",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 436
  },
  {
    "id": "hallucinatory-terrain",
    "name": "Hallucinatory Terrain",
    "level": 4,
    "school": "Illusion",
    "ritual": false,
    "concentration": false,
    "casting_time": "10 Minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "other",
    "range": "300 ft.",
    "range_fa": "۳۰۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "24 hours",
    "duration_fa": "۲۴ ساعت",
    "classes": [
      "Bard",
      "Druid",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Land (Desert) Druid",
      "Land Druid"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 437
  },
  {
    "id": "harm",
    "name": "Harm",
    "level": 6,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": "14d6",
    "damage_type": "Necrotic",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 437
  },
  {
    "id": "haste",
    "name": "Haste",
    "level": 3,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Artificer",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Glory Paladin",
      "Horizon Walker Ranger",
      "Land (Grassland) Druid",
      "Land Druid",
      "Vengeance Paladin"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 437
  },
  {
    "id": "heal",
    "name": "Heal",
    "level": 6,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Cleric",
      "Druid"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "heal",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": "Healing",
    "add_spell_mod": false,
    "upcast_dice": null,
    "fixed_heal": 70,
    "fixed_heal_upcast": 10,
    "yadollah_page": 438
  },
  {
    "id": "healing-word",
    "name": "Healing Word",
    "level": 1,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Bard",
      "Cleric",
      "Druid"
    ],
    "subclasses": [
      "Alchemist Artificer",
      "Divine Soul Sorcerer"
    ],
    "roll_type": "heal",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "1d4",
    "damage_type": "Healing",
    "add_spell_mod": true,
    "upcast_dice": "1d4",
    "yadollah_page": 438
  },
  {
    "id": "heat-metal",
    "name": "Heat Metal",
    "level": 2,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Artificer",
      "Bard",
      "Druid"
    ],
    "subclasses": [
      "Forge Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": "2d8",
    "damage_type": "Fire",
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 438
  },
  {
    "id": "hellish-rebuke",
    "name": "Hellish Rebuke",
    "level": 1,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Reaction",
    "casting_time_fa": "۱ ری‌اکشن",
    "action_type": "reaction",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Warlock"
    ],
    "subclasses": [
      "Oathbreaker Paladin"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "2d10",
    "damage_type": "Fire",
    "add_spell_mod": false,
    "upcast_dice": "1d10",
    "yadollah_page": 439
  },
  {
    "id": "heroes-feast",
    "name": "Heroes' Feast",
    "level": 6,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "10 Minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "other",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Cleric",
      "Druid"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 439
  },
  {
    "id": "heroism",
    "name": "Heroism",
    "level": 1,
    "school": "Enchantment",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Bard",
      "Paladin"
    ],
    "subclasses": [
      "Battle Smith Artificer",
      "Glory Paladin",
      "Order Cleric",
      "Peace Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 439
  },
  {
    "id": "hex",
    "name": "Hex",
    "level": 1,
    "school": "Enchantment",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "90 ft.",
    "range_fa": "۹۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Warlock"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer"
    ],
    "roll_type": "damage",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "1d6",
    "damage_type": "Necrotic",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 440
  },
  {
    "id": "hold-monster",
    "name": "Hold Monster",
    "level": 5,
    "school": "Enchantment",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "90 ft.",
    "range_fa": "۹۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Bard",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Monster Slayer Ranger",
      "Redemption Paladin",
      "Vengeance Paladin",
      "War Cleric",
      "Watchers Paladin"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 440
  },
  {
    "id": "hold-person",
    "name": "Hold Person",
    "level": 2,
    "school": "Enchantment",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Bard",
      "Cleric",
      "Druid",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Conquest Paladin",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Four Elements Monk",
      "Land (Arctic) Druid",
      "Land Druid",
      "Order Cleric",
      "Redemption Paladin",
      "Vengeance Paladin"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 440
  },
  {
    "id": "holy-aura",
    "name": "Holy Aura",
    "level": 8,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 441
  },
  {
    "id": "hunger-of-hadar",
    "name": "Hunger of Hadar",
    "level": 3,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "150 ft.",
    "range_fa": "۱۵۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Warlock"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "2d6",
    "damage_type": "Cold",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 441
  },
  {
    "id": "hunter-s-mark",
    "name": "Hunter's Mark",
    "level": 1,
    "school": "Divination",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "90 ft.",
    "range_fa": "۹۰ فوت",
    "components": [
      "V"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Ranger"
    ],
    "subclasses": [
      "Vengeance Paladin"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 441
  },
  {
    "id": "hypnotic-pattern",
    "name": "Hypnotic Pattern",
    "level": 3,
    "school": "Illusion",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Bard",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Armorer Artificer",
      "Eldritch Knight Fighter",
      "Redemption Paladin"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 442
  },
  {
    "id": "ice-storm",
    "name": "Ice Storm",
    "level": 4,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "300 ft.",
    "range_fa": "۳۰۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Druid",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Ancients Paladin",
      "Arcane Trickster Rogue",
      "Artillerist Artificer",
      "Eldritch Knight Fighter",
      "Land (Arctic) Druid",
      "Land Druid",
      "Tempest Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "2d8",
    "damage_type": "Bludgeoning",
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 442
  },
  {
    "id": "identify",
    "name": "Identify",
    "level": 1,
    "school": "Divination",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Artificer",
      "Bard",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Forge Cleric",
      "Knowledge Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 442
  },
  {
    "id": "illusory-script",
    "name": "Illusory Script",
    "level": 1,
    "school": "Illusion",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "10 days",
    "duration_fa": "۱۰ روز",
    "classes": [
      "Bard",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 443
  },
  {
    "id": "imprisonment",
    "name": "Imprisonment",
    "level": 9,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Until dispelled",
    "duration_fa": "تا باطل شدن",
    "classes": [
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 443
  },
  {
    "id": "incendiary-cloud",
    "name": "Incendiary Cloud",
    "level": 8,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "150 ft.",
    "range_fa": "۱۵۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "10d8",
    "damage_type": "Fire",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 444
  },
  {
    "id": "inflict-wounds",
    "name": "Inflict Wounds",
    "level": 1,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Divine Soul Sorcerer",
      "Oathbreaker Paladin"
    ],
    "roll_type": "attack",
    "attack_type": "melee",
    "save_ability": null,
    "damage_dice": "3d10",
    "damage_type": "Necrotic",
    "add_spell_mod": false,
    "upcast_dice": "1d10",
    "yadollah_page": 444
  },
  {
    "id": "insect-plague",
    "name": "Insect Plague",
    "level": 5,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "300 ft.",
    "range_fa": "۳۰۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Cleric",
      "Druid",
      "Sorcerer"
    ],
    "subclasses": [
      "Divine Soul Sorcerer",
      "Land (Desert) Druid",
      "Land (Forest) Druid",
      "Land (Grassland) Druid",
      "Land (Swamp) Druid",
      "Land (Underdark) Druid",
      "Nature Cleric",
      "Swarmkeeper Ranger",
      "Tempest Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": "4d10",
    "damage_type": "Piercing",
    "add_spell_mod": false,
    "upcast_dice": "1d10",
    "yadollah_page": 445
  },
  {
    "id": "invisibility",
    "name": "Invisibility",
    "level": 2,
    "school": "Illusion",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Artificer",
      "Bard",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Land (Grassland) Druid",
      "Land Druid"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 445
  },
  {
    "id": "jump",
    "name": "Jump",
    "level": 1,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 minute",
    "duration_fa": "۱ دقیقه",
    "classes": [
      "Artificer",
      "Druid",
      "Ranger",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 445
  },
  {
    "id": "knock",
    "name": "Knock",
    "level": 2,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Bard",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 446
  },
  {
    "id": "legend-lore",
    "name": "Legend Lore",
    "level": 5,
    "school": "Divination",
    "ritual": false,
    "concentration": false,
    "casting_time": "10 Minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "other",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Bard",
      "Cleric",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Knowledge Cleric",
      "Undying Warlock"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 446
  },
  {
    "id": "leomund-s-secret-chest",
    "name": "Leomund's Secret Chest",
    "level": 4,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Artificer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 447
  },
  {
    "id": "leomund-s-tiny-hut",
    "name": "Leomund's Tiny Hut",
    "level": 3,
    "school": "Evocation",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "Self (10-ft. sphere)",
    "range_fa": "خود (کره ۱۰ فوتی)",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "8 hours",
    "duration_fa": "۸ ساعت",
    "classes": [
      "Bard",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Twilight Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 447
  },
  {
    "id": "lesser-restoration",
    "name": "Lesser Restoration",
    "level": 2,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Artificer",
      "Bard",
      "Cleric",
      "Druid",
      "Paladin",
      "Ranger"
    ],
    "subclasses": [
      "Celestial Warlock",
      "Clockwork Soul Sorcerer",
      "Devotion Paladin",
      "Divine Soul Sorcerer",
      "Life Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 447
  },
  {
    "id": "levitate",
    "name": "Levitate",
    "level": 2,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Artificer",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 448
  },
  {
    "id": "light",
    "name": "Light",
    "level": 0,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "M"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Artificer",
      "Bard",
      "Cleric",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Celestial Warlock",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Light Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 448
  },
  {
    "id": "lightning-arrow",
    "name": "Lightning Arrow",
    "level": 3,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Ranger"
    ],
    "subclasses": [],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "4d8",
    "damage_type": "Lightning",
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 448
  },
  {
    "id": "lightning-bolt",
    "name": "Lightning Bolt",
    "level": 3,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (100-ft. line)",
    "range_fa": "خود (خط ۱۰۰ فوتی)",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Armorer Artificer",
      "Eldritch Knight Fighter",
      "Fathomless Warlock",
      "Land (Mountain) Druid",
      "Land Druid"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "8d6",
    "damage_type": "Lightning",
    "add_spell_mod": false,
    "upcast_dice": "1d6",
    "yadollah_page": 449
  },
  {
    "id": "locate-animals-or-plants",
    "name": "Locate Animals or Plants",
    "level": 2,
    "school": "Divination",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Bard",
      "Druid",
      "Ranger"
    ],
    "subclasses": [],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 449
  },
  {
    "id": "locate-creature",
    "name": "Locate Creature",
    "level": 4,
    "school": "Divination",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Bard",
      "Cleric",
      "Druid",
      "Paladin",
      "Ranger",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Land (Swamp) Druid",
      "Land Druid",
      "Order Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 449
  },
  {
    "id": "locate-object",
    "name": "Locate Object",
    "level": 2,
    "school": "Divination",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Bard",
      "Cleric",
      "Druid",
      "Paladin",
      "Ranger",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 450
  },
  {
    "id": "longstrider",
    "name": "Longstrider",
    "level": 1,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Artificer",
      "Bard",
      "Druid",
      "Ranger",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 450
  },
  {
    "id": "mage-armor",
    "name": "Mage Armor",
    "level": 1,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "8 hours",
    "duration_fa": "۸ ساعت",
    "classes": [
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 450
  },
  {
    "id": "mage-hand",
    "name": "Mage Hand",
    "level": 0,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "1 minute",
    "duration_fa": "۱ دقیقه",
    "classes": [
      "Artificer",
      "Bard",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Swarmkeeper Ranger"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 451
  },
  {
    "id": "magic-circle",
    "name": "Magic Circle",
    "level": 3,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "10 ft.",
    "range_fa": "۱۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Cleric",
      "Paladin",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Monster Slayer Ranger"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CHA",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 451
  },
  {
    "id": "magic-jar",
    "name": "Magic Jar",
    "level": 6,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Until dispelled",
    "duration_fa": "تا باطل شدن",
    "classes": [
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CHA",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 452
  },
  {
    "id": "magic-missile",
    "name": "Magic Missile",
    "level": 1,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Armorer Artificer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "damage",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "1d4+1",
    "damage_type": "Force",
    "add_spell_mod": false,
    "upcast_dice": null,
    "base_darts": 3,
    "upcast_darts": 1,
    "yadollah_page": 452
  },
  {
    "id": "magic-mouth",
    "name": "Magic Mouth",
    "level": 2,
    "school": "Illusion",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Until dispelled",
    "duration_fa": "تا باطل شدن",
    "classes": [
      "Artificer",
      "Bard",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 453
  },
  {
    "id": "magic-weapon",
    "name": "Magic Weapon",
    "level": 2,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Artificer",
      "Paladin",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Forge Cleric",
      "Glory Paladin",
      "War Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 453
  },
  {
    "id": "major-image",
    "name": "Major Image",
    "level": 3,
    "school": "Illusion",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Bard",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 453
  },
  {
    "id": "mass-cure-wounds",
    "name": "Mass Cure Wounds",
    "level": 5,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Bard",
      "Cleric",
      "Druid"
    ],
    "subclasses": [
      "Battle Smith Artificer",
      "Divine Soul Sorcerer",
      "Life Cleric",
      "Wildfire Druid"
    ],
    "roll_type": "heal",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "3d8",
    "damage_type": "Healing",
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 454
  },
  {
    "id": "mass-heal",
    "name": "Mass Heal",
    "level": 9,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "heal",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": "Healing",
    "add_spell_mod": false,
    "upcast_dice": null,
    "fixed_heal": 700,
    "fixed_heal_pool": true,
    "yadollah_page": 454
  },
  {
    "id": "mass-healing-word",
    "name": "Mass Healing Word",
    "level": 3,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Alchemist Artificer",
      "Divine Soul Sorcerer",
      "Order Cleric"
    ],
    "roll_type": "heal",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "1d4",
    "damage_type": "Healing",
    "add_spell_mod": false,
    "upcast_dice": "1d4",
    "yadollah_page": 455
  },
  {
    "id": "mass-suggestion",
    "name": "Mass Suggestion",
    "level": 6,
    "school": "Enchantment",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "M"
    ],
    "duration": "24 hours",
    "duration_fa": "۲۴ ساعت",
    "classes": [
      "Bard",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 455
  },
  {
    "id": "maze",
    "name": "Maze",
    "level": 8,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 455
  },
  {
    "id": "meld-into-stone",
    "name": "Meld Into Stone",
    "level": 3,
    "school": "Transmutation",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S"
    ],
    "duration": "8 hours",
    "duration_fa": "۸ ساعت",
    "classes": [
      "Cleric",
      "Druid"
    ],
    "subclasses": [
      "Divine Soul Sorcerer",
      "Genie (Dao) Warlock",
      "Land (Mountain) Druid",
      "Land Druid"
    ],
    "roll_type": "damage",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "6d6",
    "damage_type": "Bludgeoning",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 456
  },
  {
    "id": "melf-s-acid-arrow",
    "name": "Melf's Acid Arrow",
    "level": 2,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "90 ft.",
    "range_fa": "۹۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Wizard"
    ],
    "subclasses": [
      "Alchemist Artificer",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Land (Swamp) Druid",
      "Land Druid"
    ],
    "roll_type": "attack",
    "attack_type": "ranged",
    "save_ability": null,
    "damage_dice": "4d4",
    "damage_type": "Acid",
    "add_spell_mod": false,
    "upcast_dice": "1d4",
    "yadollah_page": 456
  },
  {
    "id": "mending",
    "name": "Mending",
    "level": 0,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Artificer",
      "Bard",
      "Cleric",
      "Druid",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Nature Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 457
  },
  {
    "id": "message",
    "name": "Message",
    "level": 0,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 round",
    "duration_fa": "۱ دور",
    "classes": [
      "Artificer",
      "Bard",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 457
  },
  {
    "id": "meteor-swarm",
    "name": "Meteor Swarm",
    "level": 9,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "1 mile",
    "range_fa": "۱ مایل",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "20d6",
    "damage_type": "Fire",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 457
  },
  {
    "id": "mind-blank",
    "name": "Mind Blank",
    "level": 8,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S"
    ],
    "duration": "24 hours",
    "duration_fa": "۲۴ ساعت",
    "classes": [
      "Bard",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 458
  },
  {
    "id": "minor-illusion",
    "name": "Minor Illusion",
    "level": 0,
    "school": "Illusion",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "S",
      "M"
    ],
    "duration": "1 minute",
    "duration_fa": "۱ دقیقه",
    "classes": [
      "Bard",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Illusion Wizard",
      "Shadow Monk"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 458
  },
  {
    "id": "mirage-arcane",
    "name": "Mirage Arcane",
    "level": 7,
    "school": "Illusion",
    "ritual": false,
    "concentration": false,
    "casting_time": "10 Minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "other",
    "range": "Sight",
    "range_fa": "میدان دید",
    "components": [
      "V",
      "S"
    ],
    "duration": "10 days",
    "duration_fa": "۱۰ روز",
    "classes": [
      "Bard",
      "Druid",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 458
  },
  {
    "id": "mirror-image",
    "name": "Mirror Image",
    "level": 2,
    "school": "Illusion",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S"
    ],
    "duration": "1 minute",
    "duration_fa": "۱ دقیقه",
    "classes": [
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Armorer Artificer",
      "Eldritch Knight Fighter",
      "Land (Coast) Druid",
      "Land Druid",
      "Trickery Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 459
  },
  {
    "id": "mislead",
    "name": "Mislead",
    "level": 5,
    "school": "Illusion",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "S"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Bard",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Fey Wanderer Ranger",
      "Twilight Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 459
  },
  {
    "id": "misty-step",
    "name": "Misty Step",
    "level": 2,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Ancients Paladin",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Fey Wanderer Ranger",
      "Horizon Walker Ranger",
      "Land (Coast) Druid",
      "Land Druid",
      "Vengeance Paladin"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 460
  },
  {
    "id": "modify-memory",
    "name": "Modify Memory",
    "level": 5,
    "school": "Enchantment",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Bard",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Trickery Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 460
  },
  {
    "id": "moonbeam",
    "name": "Moonbeam",
    "level": 2,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Druid"
    ],
    "subclasses": [
      "Ancients Paladin",
      "Twilight Cleric",
      "Watchers Paladin"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": "2d10",
    "damage_type": "Radiant",
    "add_spell_mod": false,
    "upcast_dice": "1d10",
    "yadollah_page": 461
  },
  {
    "id": "mordenkainen-s-faithful-hound",
    "name": "Mordenkainen's Faithful Hound",
    "level": 4,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "8 hours",
    "duration_fa": "۸ ساعت",
    "classes": [
      "Artificer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "damage",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "4d8",
    "damage_type": "Piercing",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 461
  },
  {
    "id": "mordenkainen-s-magnificent-mansion",
    "name": "Mordenkainen's Magnificent Mansion",
    "level": 7,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "300 ft.",
    "range_fa": "۳۰۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "24 hours",
    "duration_fa": "۲۴ ساعت",
    "classes": [
      "Bard",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 461
  },
  {
    "id": "mordenkainen-s-private-sanctum",
    "name": "Mordenkainen's Private Sanctum",
    "level": 4,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "10 Minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "other",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "24 hours",
    "duration_fa": "۲۴ ساعت",
    "classes": [
      "Artificer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 462
  },
  {
    "id": "mordenkainen-s-sword",
    "name": "Mordenkainen's Sword",
    "level": 7,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Bard",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "attack",
    "attack_type": "melee",
    "save_ability": null,
    "damage_dice": "3d10",
    "damage_type": "Force",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 463
  },
  {
    "id": "move-earth",
    "name": "Move Earth",
    "level": 6,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 2 hours",
    "duration_fa": "تمرکز، تا ۲ ساعت",
    "classes": [
      "Druid",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 463
  },
  {
    "id": "nondetection",
    "name": "Nondetection",
    "level": 3,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "8 hours",
    "duration_fa": "۸ ساعت",
    "classes": [
      "Bard",
      "Ranger",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Knowledge Cleric",
      "Watchers Paladin"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 463
  },
  {
    "id": "nystul-s-magic-aura",
    "name": "Nystul's Magic Aura",
    "level": 2,
    "school": "Illusion",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "24 hours",
    "duration_fa": "۲۴ ساعت",
    "classes": [
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 464
  },
  {
    "id": "otiluke-s-freezing-sphere",
    "name": "Otiluke's Freezing Sphere",
    "level": 6,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "300 ft.",
    "range_fa": "۳۰۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": "10d6",
    "damage_type": "Cold",
    "add_spell_mod": false,
    "upcast_dice": "1d6",
    "yadollah_page": 464
  },
  {
    "id": "otiluke-s-resilient-sphere",
    "name": "Otiluke's Resilient Sphere",
    "level": 4,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Artificer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Peace Cleric",
      "Redemption Paladin"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 465
  },
  {
    "id": "otto-s-irresistible-dance",
    "name": "Otto's Irresistible Dance",
    "level": 6,
    "school": "Enchantment",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Bard",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 465
  },
  {
    "id": "pass-without-trace",
    "name": "Pass Without Trace",
    "level": 2,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Druid",
      "Ranger"
    ],
    "subclasses": [
      "Land (Grassland) Druid",
      "Land Druid",
      "Shadow Monk",
      "Trickery Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 465
  },
  {
    "id": "passwall",
    "name": "Passwall",
    "level": 5,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Armorer Artificer",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Land (Mountain) Druid",
      "Land Druid"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 466
  },
  {
    "id": "phantasmal-force",
    "name": "Phantasmal Force",
    "level": 2,
    "school": "Illusion",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Bard",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Archfey Warlock",
      "Eldritch Knight Fighter",
      "Genie Warlock",
      "Great Old One Warlock",
      "Undead Warlock"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "INT",
    "damage_dice": "1d6",
    "damage_type": "Psychic",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 466
  },
  {
    "id": "phantasmal-killer",
    "name": "Phantasmal Killer",
    "level": 4,
    "school": "Illusion",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Genie Warlock",
      "Hexblade Warlock"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": "4d10",
    "damage_type": "Psychic",
    "add_spell_mod": false,
    "upcast_dice": "1d10",
    "yadollah_page": 467
  },
  {
    "id": "phantom-steed",
    "name": "Phantom Steed",
    "level": 3,
    "school": "Illusion",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Undead Warlock"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 467
  },
  {
    "id": "planar-ally",
    "name": "Planar Ally",
    "level": 6,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "10 Minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "other",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 467
  },
  {
    "id": "planar-binding",
    "name": "Planar Binding",
    "level": 5,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Hour",
    "casting_time_fa": "۱ ساعت",
    "action_type": "other",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "24 hours",
    "duration_fa": "۲۴ ساعت",
    "classes": [
      "Bard",
      "Cleric",
      "Druid",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Monster Slayer Ranger"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CHA",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 468
  },
  {
    "id": "plane-shift",
    "name": "Plane Shift",
    "level": 7,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Cleric",
      "Druid",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "attack",
    "attack_type": "melee",
    "save_ability": "CHA",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 469
  },
  {
    "id": "plant-growth",
    "name": "Plant Growth",
    "level": 3,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "150 ft.",
    "range_fa": "۱۵۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Bard",
      "Druid",
      "Ranger"
    ],
    "subclasses": [
      "Ancients Paladin",
      "Archfey Warlock",
      "Land (Forest) Druid",
      "Land Druid",
      "Nature Cleric",
      "Wildfire Druid"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 469
  },
  {
    "id": "poison-spray",
    "name": "Poison Spray",
    "level": 0,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "10 ft.",
    "range_fa": "۱۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Artificer",
      "Druid",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Nature Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": "1d12",
    "damage_type": "Poison",
    "add_spell_mod": false,
    "upcast_dice": "1d12",
    "yadollah_page": 469
  },
  {
    "id": "polymorph",
    "name": "Polymorph",
    "level": 4,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Bard",
      "Druid",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Trickery Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 470
  },
  {
    "id": "power-word-heal",
    "name": "Power Word Heal",
    "level": 9,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Bard"
    ],
    "subclasses": [],
    "roll_type": "heal",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": "Healing",
    "add_spell_mod": false,
    "upcast_dice": null,
    "fixed_heal_full": true,
    "yadollah_page": 470
  },
  {
    "id": "power-word-kill",
    "name": "Power Word Kill",
    "level": 9,
    "school": "Enchantment",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Bard",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 470
  },
  {
    "id": "power-word-stun",
    "name": "Power Word Stun",
    "level": 8,
    "school": "Enchantment",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Bard",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 471
  },
  {
    "id": "prayer-of-healing",
    "name": "Prayer of Healing",
    "level": 2,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "10 Minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "other",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "heal",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "2d8",
    "damage_type": "Healing",
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 471
  },
  {
    "id": "prestidigitation",
    "name": "Prestidigitation",
    "level": 0,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "10 ft.",
    "range_fa": "۱۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Artificer",
      "Bard",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Archer Fighter",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 471
  },
  {
    "id": "prismatic-spray",
    "name": "Prismatic Spray",
    "level": 7,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (60-ft. cone)",
    "range_fa": "خود (مخروط ۶۰ فوتی)",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "10d6",
    "damage_type": "Fire",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 472
  },
  {
    "id": "prismatic-wall",
    "name": "Prismatic Wall",
    "level": 9,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "10 minutes",
    "duration_fa": "۱۰ دقیقه",
    "classes": [
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": "10d6",
    "damage_type": "Fire",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 472
  },
  {
    "id": "produce-flame",
    "name": "Produce Flame",
    "level": 0,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S"
    ],
    "duration": "10 minutes",
    "duration_fa": "۱۰ دقیقه",
    "classes": [
      "Druid"
    ],
    "subclasses": [
      "Nature Cleric"
    ],
    "roll_type": "attack",
    "attack_type": "ranged",
    "save_ability": null,
    "damage_dice": "1d8",
    "damage_type": "Fire",
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 473
  },
  {
    "id": "programmed-illusion",
    "name": "Programmed Illusion",
    "level": 6,
    "school": "Illusion",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Until dispelled",
    "duration_fa": "تا باطل شدن",
    "classes": [
      "Bard",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 474
  },
  {
    "id": "project-image",
    "name": "Project Image",
    "level": 7,
    "school": "Illusion",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "500 ft.",
    "range_fa": "۵۰۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 day",
    "duration_fa": "تمرکز، تا ۱ روز",
    "classes": [
      "Bard",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 474
  },
  {
    "id": "protection-from-energy",
    "name": "Protection From Energy",
    "level": 3,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Artificer",
      "Cleric",
      "Druid",
      "Ranger",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Ancients Paladin",
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Forge Cleric",
      "Glory Paladin",
      "Land (Desert) Druid",
      "Land Druid",
      "Vengeance Paladin"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 475
  },
  {
    "id": "protection-from-evil-and-good",
    "name": "Protection From Evil and Good",
    "level": 1,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Cleric",
      "Paladin",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Devotion Paladin",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Horizon Walker Ranger",
      "Horizon Walker Ranger (Revised)",
      "Monster Slayer Ranger"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 475
  },
  {
    "id": "protection-from-poison",
    "name": "Protection From Poison",
    "level": 2,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Artificer",
      "Cleric",
      "Druid",
      "Paladin",
      "Ranger"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 475
  },
  {
    "id": "purify-food-and-drink",
    "name": "Purify Food and Drink",
    "level": 1,
    "school": "Transmutation",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "10 ft.",
    "range_fa": "۱۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Artificer",
      "Cleric",
      "Druid",
      "Paladin"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 476
  },
  {
    "id": "raise-dead",
    "name": "Raise Dead",
    "level": 5,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Hour",
    "casting_time_fa": "۱ ساعت",
    "action_type": "other",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Bard",
      "Cleric",
      "Paladin"
    ],
    "subclasses": [
      "Alchemist Artificer",
      "Divine Soul Sorcerer",
      "Grave Cleric",
      "Life Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 476
  },
  {
    "id": "rary-s-telepathic-bond",
    "name": "Rary's Telepathic Bond",
    "level": 5,
    "school": "Divination",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Peace Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 476
  },
  {
    "id": "ray-of-enfeeblement",
    "name": "Ray of Enfeeblement",
    "level": 2,
    "school": "Necromancy",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Death Cleric",
      "Eldritch Knight Fighter",
      "Grave Cleric"
    ],
    "roll_type": "attack",
    "attack_type": "ranged",
    "save_ability": "CON",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 477
  },
  {
    "id": "ray-of-frost",
    "name": "Ray of Frost",
    "level": 0,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Artificer",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "attack",
    "attack_type": "ranged",
    "save_ability": null,
    "damage_dice": "1d8",
    "damage_type": "Cold",
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 477
  },
  {
    "id": "ray-of-sickness",
    "name": "Ray of Sickness",
    "level": 1,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Alchemist Artificer",
      "Arcane Trickster Rogue",
      "Death Cleric",
      "Eldritch Knight Fighter",
      "Undying Warlock"
    ],
    "roll_type": "attack",
    "attack_type": "ranged",
    "save_ability": "CON",
    "damage_dice": "2d8",
    "damage_type": "Poison",
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 477
  },
  {
    "id": "regenerate",
    "name": "Regenerate",
    "level": 7,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Bard",
      "Cleric",
      "Druid"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "heal",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "4d8+15",
    "damage_type": "Healing",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 478
  },
  {
    "id": "reincarnate",
    "name": "Reincarnate",
    "level": 5,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Hour",
    "casting_time_fa": "۱ ساعت",
    "action_type": "other",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Druid"
    ],
    "subclasses": [],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 478
  },
  {
    "id": "remove-curse",
    "name": "Remove Curse",
    "level": 3,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Cleric",
      "Paladin",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 478
  },
  {
    "id": "resistance",
    "name": "Resistance",
    "level": 0,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Artificer",
      "Cleric",
      "Druid"
    ],
    "subclasses": [
      "Divine Soul Sorcerer",
      "Nature Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 479
  },
  {
    "id": "resurrection",
    "name": "Resurrection",
    "level": 7,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Hour",
    "casting_time_fa": "۱ ساعت",
    "action_type": "other",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Bard",
      "Cleric"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 479
  },
  {
    "id": "reverse-gravity",
    "name": "Reverse Gravity",
    "level": 7,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "100 ft.",
    "range_fa": "۱۰۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Druid",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 479
  },
  {
    "id": "revivify",
    "name": "Revivify",
    "level": 3,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Artificer",
      "Cleric",
      "Paladin"
    ],
    "subclasses": [
      "Celestial Warlock",
      "Divine Soul Sorcerer",
      "Grave Cleric",
      "Life Cleric",
      "Wildfire Druid"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 480
  },
  {
    "id": "rope-trick",
    "name": "Rope Trick",
    "level": 2,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Artificer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Gloom Stalker Ranger"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 480
  },
  {
    "id": "sacred-flame",
    "name": "Sacred Flame",
    "level": 0,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Celestial Warlock",
      "Divine Soul Sorcerer"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "1d8",
    "damage_type": "Radiant",
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 480
  },
  {
    "id": "sanctuary",
    "name": "Sanctuary",
    "level": 1,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 minute",
    "duration_fa": "۱ دقیقه",
    "classes": [
      "Artificer",
      "Cleric"
    ],
    "subclasses": [
      "Devotion Paladin",
      "Divine Soul Sorcerer",
      "Genie (Dao) Warlock",
      "Open Hand Monk",
      "Peace Cleric",
      "Redemption Paladin"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 481
  },
  {
    "id": "scorching-ray",
    "name": "Scorching Ray",
    "level": 2,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Artillerist Artificer",
      "Eldritch Knight Fighter",
      "Fiend Warlock",
      "Genie (Efreeti) Warlock",
      "Light Cleric",
      "Wildfire Druid"
    ],
    "roll_type": "attack",
    "attack_type": "ranged",
    "save_ability": null,
    "damage_dice": "2d6",
    "damage_type": "Fire",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 481
  },
  {
    "id": "scrying",
    "name": "Scrying",
    "level": 5,
    "school": "Divination",
    "ritual": false,
    "concentration": true,
    "casting_time": "10 Minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "other",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Bard",
      "Cleric",
      "Druid",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Knowledge Cleric",
      "Land (Coast) Druid",
      "Land (Swamp) Druid",
      "Land Druid",
      "Light Cleric",
      "Vengeance Paladin",
      "Watchers Paladin"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 481
  },
  {
    "id": "searing-smite",
    "name": "Searing Smite",
    "level": 1,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Paladin"
    ],
    "subclasses": [
      "Forge Cleric"
    ],
    "roll_type": "attack",
    "attack_type": "melee",
    "save_ability": "CON",
    "damage_dice": "1d6",
    "damage_type": "Fire",
    "add_spell_mod": false,
    "upcast_dice": "1d6",
    "yadollah_page": 482
  },
  {
    "id": "see-invisibility",
    "name": "See Invisibility",
    "level": 2,
    "school": "Divination",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Artificer",
      "Bard",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Twilight Cleric",
      "Watchers Paladin"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 482
  },
  {
    "id": "seeming",
    "name": "Seeming",
    "level": 5,
    "school": "Illusion",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "8 hours",
    "duration_fa": "۸ ساعت",
    "classes": [
      "Bard",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Archfey Warlock",
      "Eldritch Knight Fighter",
      "Genie (Djinni) Warlock",
      "Gloom Stalker Ranger"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CHA",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 482
  },
  {
    "id": "sending",
    "name": "Sending",
    "level": 3,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Unlimited",
    "range_fa": "نامحدود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 round",
    "duration_fa": "۱ دور",
    "classes": [
      "Bard",
      "Cleric",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Great Old One Warlock",
      "Peace Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 483
  },
  {
    "id": "sequester",
    "name": "Sequester",
    "level": 7,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Until dispelled",
    "duration_fa": "تا باطل شدن",
    "classes": [
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 483
  },
  {
    "id": "shapechange",
    "name": "Shapechange",
    "level": 9,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Druid",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 484
  },
  {
    "id": "shatter",
    "name": "Shatter",
    "level": 2,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Bard",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Armorer Artificer",
      "Artillerist Artificer",
      "Eldritch Knight Fighter",
      "Four Elements Monk",
      "Tempest Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": "3d8",
    "damage_type": "Thunder",
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 484
  },
  {
    "id": "shield",
    "name": "Shield",
    "level": 1,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Reaction",
    "casting_time_fa": "۱ ری‌اکشن",
    "action_type": "reaction",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S"
    ],
    "duration": "1 round",
    "duration_fa": "۱ دور",
    "classes": [
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Artillerist Artificer",
      "Battle Smith Artificer",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Hexblade Warlock"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 485
  },
  {
    "id": "shield-of-faith",
    "name": "Shield of Faith",
    "level": 1,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Cleric",
      "Paladin"
    ],
    "subclasses": [
      "Divine Soul Sorcerer",
      "War Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 485
  },
  {
    "id": "shillelagh",
    "name": "Shillelagh",
    "level": 0,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 minute",
    "duration_fa": "۱ دقیقه",
    "classes": [
      "Druid"
    ],
    "subclasses": [
      "Nature Cleric"
    ],
    "roll_type": "damage",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "1d8",
    "damage_type": "Bludgeoning",
    "add_spell_mod": true,
    "upcast_dice": null,
    "yadollah_page": 485
  },
  {
    "id": "shocking-grasp",
    "name": "Shocking Grasp",
    "level": 0,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Artificer",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "attack",
    "attack_type": "melee",
    "save_ability": null,
    "damage_dice": "1d8",
    "damage_type": "Lightning",
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 486
  },
  {
    "id": "silence",
    "name": "Silence",
    "level": 2,
    "school": "Illusion",
    "ritual": true,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Bard",
      "Cleric",
      "Ranger"
    ],
    "subclasses": [
      "Divine Soul Sorcerer",
      "Fathomless Warlock",
      "Land (Desert) Druid",
      "Land Druid",
      "Shadow Monk",
      "Undying Warlock"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 486
  },
  {
    "id": "silent-image",
    "name": "Silent Image",
    "level": 1,
    "school": "Illusion",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Bard",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 486
  },
  {
    "id": "simulacrum",
    "name": "Simulacrum",
    "level": 7,
    "school": "Illusion",
    "ritual": false,
    "concentration": false,
    "casting_time": "12 Hours",
    "casting_time_fa": "۱۲ ساعت",
    "action_type": "other",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Until dispelled",
    "duration_fa": "تا باطل شدن",
    "classes": [
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 487
  },
  {
    "id": "sleep",
    "name": "Sleep",
    "level": 1,
    "school": "Enchantment",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "90 ft.",
    "range_fa": "۹۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 minute",
    "duration_fa": "۱ دقیقه",
    "classes": [
      "Bard",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Archfey Warlock",
      "Eldritch Knight Fighter",
      "Redemption Paladin",
      "Twilight Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": "2d8",
    "yadollah_page": 487
  },
  {
    "id": "sleet-storm",
    "name": "Sleet Storm",
    "level": 3,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "150 ft.",
    "range_fa": "۱۵۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Druid",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Fathomless Warlock",
      "Genie (Marid) Warlock",
      "Land (Arctic) Druid",
      "Land Druid",
      "Tempest Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 488
  },
  {
    "id": "slow",
    "name": "Slow",
    "level": 3,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Land (Arctic) Druid",
      "Land Druid",
      "Order Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 488
  },
  {
    "id": "spare-the-dying",
    "name": "Spare the Dying",
    "level": 0,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Artificer",
      "Cleric"
    ],
    "subclasses": [
      "Death Cleric",
      "Divine Soul Sorcerer",
      "Grave Cleric",
      "Undying Warlock"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 488
  },
  {
    "id": "speak-with-animals",
    "name": "Speak With Animals",
    "level": 1,
    "school": "Divination",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S"
    ],
    "duration": "10 minutes",
    "duration_fa": "۱۰ دقیقه",
    "classes": [
      "Bard",
      "Druid",
      "Ranger"
    ],
    "subclasses": [
      "Ancients Paladin",
      "Nature Cleric",
      "Totem Warrior Barbarian"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 489
  },
  {
    "id": "speak-with-dead",
    "name": "Speak With Dead",
    "level": 3,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "10 ft.",
    "range_fa": "۱۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "10 minutes",
    "duration_fa": "۱۰ دقیقه",
    "classes": [
      "Bard",
      "Cleric"
    ],
    "subclasses": [
      "Divine Soul Sorcerer",
      "Knowledge Cleric",
      "Undead Warlock",
      "Undying Warlock"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 489
  },
  {
    "id": "speak-with-plants",
    "name": "Speak With Plants",
    "level": 3,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (30-ft. radius)",
    "range_fa": "خود (شعاع ۳۰ فوتی)",
    "components": [
      "V",
      "S"
    ],
    "duration": "10 minutes",
    "duration_fa": "۱۰ دقیقه",
    "classes": [
      "Bard",
      "Druid",
      "Ranger"
    ],
    "subclasses": [],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 489
  },
  {
    "id": "spider-climb",
    "name": "Spider Climb",
    "level": 2,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Artificer",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Land (Forest) Druid",
      "Land (Mountain) Druid",
      "Land (Underdark) Druid",
      "Land Druid"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 490
  },
  {
    "id": "spike-growth",
    "name": "Spike Growth",
    "level": 2,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "150 ft.",
    "range_fa": "۱۵۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Druid",
      "Ranger"
    ],
    "subclasses": [
      "Genie (Dao) Warlock",
      "Land (Arctic) Druid",
      "Land (Mountain) Druid",
      "Land Druid",
      "Nature Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": "2d4",
    "damage_type": "Piercing",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 490
  },
  {
    "id": "spirit-guardians",
    "name": "Spirit Guardians",
    "level": 3,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (15-ft. radius)",
    "range_fa": "خود (شعاع ۱۵ فوتی)",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Crown Paladin",
      "Divine Soul Sorcerer",
      "War Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": "3d8",
    "damage_type": "Radiant",
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 490
  },
  {
    "id": "spiritual-weapon",
    "name": "Spiritual Weapon",
    "level": 2,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "1 minute",
    "duration_fa": "۱ دقیقه",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Conquest Paladin",
      "Divine Soul Sorcerer",
      "Life Cleric",
      "War Cleric"
    ],
    "roll_type": "attack",
    "attack_type": "melee",
    "save_ability": null,
    "damage_dice": "1d8",
    "damage_type": "Force",
    "add_spell_mod": true,
    "upcast_dice": "1d8",
    "yadollah_page": 491
  },
  {
    "id": "staggering-smite",
    "name": "Staggering Smite",
    "level": 4,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Paladin"
    ],
    "subclasses": [
      "Hexblade Warlock"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": "4d6",
    "damage_type": "Psychic",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 491
  },
  {
    "id": "stinking-cloud",
    "name": "Stinking Cloud",
    "level": 3,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "90 ft.",
    "range_fa": "۹۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Bard",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Fiend Warlock",
      "Land (Swamp) Druid",
      "Land (Underdark) Druid",
      "Land Druid"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 491
  },
  {
    "id": "stone-shape",
    "name": "Stone Shape",
    "level": 4,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Artificer",
      "Cleric",
      "Druid",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Genie (Dao) Warlock",
      "Land (Mountain) Druid",
      "Land (Underdark) Druid",
      "Land Druid"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 492
  },
  {
    "id": "stoneskin",
    "name": "Stoneskin",
    "level": 4,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Artificer",
      "Druid",
      "Ranger",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Ancients Paladin",
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Conquest Paladin",
      "Eldritch Knight Fighter",
      "Four Elements Monk",
      "Land Druid",
      "Land (Mountain) Druid",
      "Redemption Paladin",
      "War Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 492
  },
  {
    "id": "storm-of-vengeance",
    "name": "Storm of Vengeance",
    "level": 9,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Sight",
    "range_fa": "میدان دید",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Druid"
    ],
    "subclasses": [],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": "2d6",
    "damage_type": "Thunder",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 492
  },
  {
    "id": "suggestion",
    "name": "Suggestion",
    "level": 2,
    "school": "Enchantment",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "M"
    ],
    "duration": "Concentration, up to 8 hours",
    "duration_fa": "تمرکز، تا ۸ ساعت",
    "classes": [
      "Bard",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Knowledge Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 493
  },
  {
    "id": "sunbeam",
    "name": "Sunbeam",
    "level": 6,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (60-ft. line)",
    "range_fa": "خود (خط ۶۰ فوتی)",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Druid",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": "6d8",
    "damage_type": "Radiant",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 493
  },
  {
    "id": "sunburst",
    "name": "Sunburst",
    "level": 8,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "150 ft.",
    "range_fa": "۱۵۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Druid",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": "12d6",
    "damage_type": "Radiant",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 494
  },
  {
    "id": "swift-quiver",
    "name": "Swift Quiver",
    "level": 5,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Ranger"
    ],
    "subclasses": [],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 494
  },
  {
    "id": "symbol",
    "name": "Symbol",
    "level": 7,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Until dispelled or triggered",
    "duration_fa": "تا باطل یا فعال شدن",
    "classes": [
      "Bard",
      "Cleric",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": "10d10",
    "damage_type": "Necrotic",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 494
  },
  {
    "id": "tasha-s-hideous-laughter",
    "name": "Tasha's Hideous Laughter",
    "level": 1,
    "school": "Enchantment",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Bard",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Great Old One Warlock"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 495
  },
  {
    "id": "telekinesis",
    "name": "Telekinesis",
    "level": 5,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Great Old One Warlock"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 496
  },
  {
    "id": "telepathy",
    "name": "Telepathy",
    "level": 8,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Unlimited",
    "range_fa": "نامحدود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "24 hours",
    "duration_fa": "۲۴ ساعت",
    "classes": [
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 496
  },
  {
    "id": "teleport",
    "name": "Teleport",
    "level": 7,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "10 ft.",
    "range_fa": "۱۰ فوت",
    "components": [
      "V"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Bard",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "damage",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "3d10",
    "damage_type": "Force",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 497
  },
  {
    "id": "teleportation-circle",
    "name": "Teleportation Circle",
    "level": 5,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "10 ft.",
    "range_fa": "۱۰ فوت",
    "components": [
      "V",
      "M"
    ],
    "duration": "1 round",
    "duration_fa": "۱ دور",
    "classes": [
      "Bard",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Horizon Walker Ranger"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 498
  },
  {
    "id": "tenser-s-floating-disk",
    "name": "Tenser's Floating Disk",
    "level": 1,
    "school": "Conjuration",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 498
  },
  {
    "id": "thaumaturgy",
    "name": "Thaumaturgy",
    "level": 0,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V"
    ],
    "duration": "1 minute",
    "duration_fa": "۱ دقیقه",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 499
  },
  {
    "id": "thorn-whip",
    "name": "Thorn Whip",
    "level": 0,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Artificer",
      "Druid"
    ],
    "subclasses": [
      "Nature Cleric"
    ],
    "roll_type": "attack",
    "attack_type": "melee",
    "save_ability": null,
    "damage_dice": "1d6",
    "damage_type": "Piercing",
    "add_spell_mod": false,
    "upcast_dice": "1d6",
    "yadollah_page": 499
  },
  {
    "id": "thunderous-smite",
    "name": "Thunderous Smite",
    "level": 1,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Paladin"
    ],
    "subclasses": [],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "STR",
    "damage_dice": "2d6",
    "damage_type": "Thunder",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 499
  },
  {
    "id": "thunderwave",
    "name": "Thunderwave",
    "level": 1,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (15-ft. cube)",
    "range_fa": "خود (مکعب ۱۵ فوتی)",
    "components": [
      "V",
      "S"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Bard",
      "Druid",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Armorer Artificer",
      "Artillerist Artificer",
      "Eldritch Knight Fighter",
      "Fathomless Warlock",
      "Four Elements Monk",
      "Genie (Djinni) Warlock",
      "Tempest Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CON",
    "damage_dice": "2d8",
    "damage_type": "Thunder",
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 500
  },
  {
    "id": "time-stop",
    "name": "Time Stop",
    "level": 9,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 500
  },
  {
    "id": "tongues",
    "name": "Tongues",
    "level": 3,
    "school": "Divination",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "M"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Bard",
      "Cleric",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcane Trickster Rogue",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 500
  },
  {
    "id": "transport-via-plants",
    "name": "Transport via Plants",
    "level": 6,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "10 ft.",
    "range_fa": "۱۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "1 round",
    "duration_fa": "۱ دور",
    "classes": [
      "Druid"
    ],
    "subclasses": [],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 501
  },
  {
    "id": "tree-stride",
    "name": "Tree Stride",
    "level": 5,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Druid",
      "Ranger"
    ],
    "subclasses": [
      "Ancients Paladin",
      "Land Druid",
      "Nature Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 501
  },
  {
    "id": "true-polymorph",
    "name": "True Polymorph",
    "level": 9,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Bard",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 501
  },
  {
    "id": "true-resurrection",
    "name": "True Resurrection",
    "level": 9,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Hour",
    "casting_time_fa": "۱ ساعت",
    "action_type": "other",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Cleric",
      "Druid"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 502
  },
  {
    "id": "true-seeing",
    "name": "True Seeing",
    "level": 6,
    "school": "Divination",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Bard",
      "Cleric",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Divine Soul Sorcerer",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 502
  },
  {
    "id": "true-strike",
    "name": "True Strike",
    "level": 0,
    "school": "Divination",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "S"
    ],
    "duration": "Concentration, up to 1 round",
    "duration_fa": "تمرکز، تا ۱ دور",
    "classes": [
      "Bard",
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Aberrant Mind Sorcerer",
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 503
  },
  {
    "id": "tsunami",
    "name": "Tsunami",
    "level": 8,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "Sight",
    "range_fa": "میدان دید",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 6 rounds",
    "duration_fa": "تمرکز، تا ۶ دور",
    "classes": [
      "Druid"
    ],
    "subclasses": [],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "STR",
    "damage_dice": "6d10",
    "damage_type": "Bludgeoning",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 503
  },
  {
    "id": "unseen-servant",
    "name": "Unseen Servant",
    "level": 1,
    "school": "Conjuration",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Bard",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 503
  },
  {
    "id": "vampiric-touch",
    "name": "Vampiric Touch",
    "level": 3,
    "school": "Necromancy",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Death Cleric",
      "Eldritch Knight Fighter",
      "Grave Cleric"
    ],
    "roll_type": "attack",
    "attack_type": "melee",
    "save_ability": null,
    "damage_dice": "3d6",
    "damage_type": "Necrotic",
    "add_spell_mod": false,
    "upcast_dice": "1d6",
    "yadollah_page": 504
  },
  {
    "id": "vicious-mockery",
    "name": "Vicious Mockery",
    "level": 0,
    "school": "Enchantment",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Bard"
    ],
    "subclasses": [],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": "1d4",
    "damage_type": "Psychic",
    "add_spell_mod": false,
    "upcast_dice": "1d4",
    "yadollah_page": 504
  },
  {
    "id": "wall-of-fire",
    "name": "Wall of Fire",
    "level": 4,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Druid",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Artillerist Artificer",
      "Celestial Warlock",
      "Eldritch Knight Fighter",
      "Fiend Warlock",
      "Forge Cleric",
      "Four Elements Monk",
      "Light Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "5d8",
    "damage_type": "Fire",
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 504
  },
  {
    "id": "wall-of-force",
    "name": "Wall of Force",
    "level": 5,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Armorer Artificer",
      "Artillerist Artificer",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Redemption Paladin"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 505
  },
  {
    "id": "wall-of-ice",
    "name": "Wall of Ice",
    "level": 6,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "10d6",
    "damage_type": "Cold",
    "add_spell_mod": false,
    "upcast_dice": "2d6",
    "yadollah_page": 505
  },
  {
    "id": "wall-of-stone",
    "name": "Wall of Stone",
    "level": 5,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Artificer",
      "Druid",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Four Elements Monk",
      "Genie (Dao) Warlock",
      "Land (Desert) Druid",
      "Land (Mountain) Druid",
      "Land Druid"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 506
  },
  {
    "id": "wall-of-thorns",
    "name": "Wall of Thorns",
    "level": 6,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 10 minutes",
    "duration_fa": "تمرکز، تا ۱۰ دقیقه",
    "classes": [
      "Druid"
    ],
    "subclasses": [],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "7d8",
    "damage_type": "Piercing",
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 506
  },
  {
    "id": "warding-bond",
    "name": "Warding Bond",
    "level": 2,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Battle Smith Artificer",
      "Crown Paladin",
      "Divine Soul Sorcerer",
      "Peace Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 507
  },
  {
    "id": "water-breathing",
    "name": "Water Breathing",
    "level": 3,
    "school": "Transmutation",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "24 hours",
    "duration_fa": "۲۴ ساعت",
    "classes": [
      "Artificer",
      "Druid",
      "Ranger",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Clockwork Soul Sorcerer",
      "Eldritch Knight Fighter",
      "Land (Coast) Druid",
      "Land Druid"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 507
  },
  {
    "id": "water-walk",
    "name": "Water Walk",
    "level": 3,
    "school": "Transmutation",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
    "classes": [
      "Artificer",
      "Cleric",
      "Druid",
      "Ranger",
      "Sorcerer"
    ],
    "subclasses": [
      "Clockwork Soul Sorcerer",
      "Divine Soul Sorcerer",
      "Land (Coast) Druid",
      "Land (Swamp) Druid",
      "Land Druid"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 507
  },
  {
    "id": "web",
    "name": "Web",
    "level": 2,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
    "classes": [
      "Artificer",
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Land (Underdark) Druid",
      "Land Druid",
      "Swarmkeeper Ranger"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "DEX",
    "damage_dice": "2d4",
    "damage_type": "Fire",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 508
  },
  {
    "id": "weird",
    "name": "Weird",
    "level": 9,
    "school": "Illusion",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": "4d10",
    "damage_type": "Psychic",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 508
  },
  {
    "id": "wind-walk",
    "name": "Wind Walk",
    "level": 6,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "other",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "8 hours",
    "duration_fa": "۸ ساعت",
    "classes": [
      "Druid"
    ],
    "subclasses": [],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 509
  },
  {
    "id": "wind-wall",
    "name": "Wind Wall",
    "level": 3,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "120 ft.",
    "range_fa": "۱۲۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Druid",
      "Ranger"
    ],
    "subclasses": [
      "Artillerist Artificer",
      "Genie (Djinni) Warlock",
      "Nature Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "STR",
    "damage_dice": "3d8",
    "damage_type": "Bludgeoning",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 509
  },
  {
    "id": "wish",
    "name": "Wish",
    "level": 9,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Sorcerer",
      "Wizard"
    ],
    "subclasses": [
      "Arcana Cleric",
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter",
      "Genie Warlock"
    ],
    "roll_type": "damage",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "1d10",
    "damage_type": "Necrotic",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 509
  },
  {
    "id": "witch-bolt",
    "name": "Witch Bolt",
    "level": 1,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Sorcerer",
      "Warlock",
      "Wizard"
    ],
    "subclasses": [
      "Arcane Trickster Rogue",
      "Eldritch Knight Fighter"
    ],
    "roll_type": "attack",
    "attack_type": "ranged",
    "save_ability": null,
    "damage_dice": "1d12",
    "damage_type": "Lightning",
    "add_spell_mod": false,
    "upcast_dice": "1d12",
    "yadollah_page": 510
  },
  {
    "id": "word-of-recall",
    "name": "Word of Recall",
    "level": 6,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "5 ft.",
    "range_fa": "۵ فوت",
    "components": [
      "V"
    ],
    "duration": "Instantaneous",
    "duration_fa": "آنی",
    "classes": [
      "Cleric"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 511
  },
  {
    "id": "wrathful-smite",
    "name": "Wrathful Smite",
    "level": 1,
    "school": "Evocation",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Bonus Action",
    "casting_time_fa": "۱ بونس اکشن",
    "action_type": "bonus",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V"
    ],
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
    "classes": [
      "Paladin"
    ],
    "subclasses": [
      "Hexblade Warlock"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": "1d6",
    "damage_type": "Psychic",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 511
  },
  {
    "id": "zone-of-truth",
    "name": "Zone of Truth",
    "level": 2,
    "school": "Enchantment",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S"
    ],
    "duration": "10 minutes",
    "duration_fa": "۱۰ دقیقه",
    "classes": [
      "Bard",
      "Cleric",
      "Paladin"
    ],
    "subclasses": [
      "Crown Paladin",
      "Devotion Paladin",
      "Divine Soul Sorcerer",
      "Monster Slayer Ranger",
      "Order Cleric"
    ],
    "roll_type": "save",
    "attack_type": null,
    "save_ability": "CHA",
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 511
  }
];

export default YADOLLAH_SPELLS;
