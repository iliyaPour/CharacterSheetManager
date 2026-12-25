// Complete D&D 5e Spell Compendium (361 Spells) — v1.5.1 Bilingual EN+FA Update
// Indexed from Yadollah's Guide to D&D Chapter 11 (pp. 365-511) with PDF errata corrected,
// English summaries (`description`), Persian display subtitles (`name_fa`),
// concise Persian functional summaries (`description_fa`),
// and special mechanics metadata (`fixed_heal`, `dart_count`, `upcast_darts`, `max_hp_bonus`).
// Drop directly into: resources/js/data/yadollahSpells.js

export const SPELL_SCHOOLS = [
  {
    "id": "Abjuration",
    "name": "Abjuration",
    "name_fa": "محافظت"
  },
  {
    "id": "Conjuration",
    "name": "Conjuration",
    "name_fa": "احضار"
  },
  {
    "id": "Divination",
    "name": "Divination",
    "name_fa": "پیشگویی"
  },
  {
    "id": "Enchantment",
    "name": "Enchantment",
    "name_fa": "افسون‌گری"
  },
  {
    "id": "Evocation",
    "name": "Evocation",
    "name_fa": "تخریب"
  },
  {
    "id": "Illusion",
    "name": "Illusion",
    "name_fa": "توهم"
  },
  {
    "id": "Necromancy",
    "name": "Necromancy",
    "name_fa": "نکرومنسی"
  },
  {
    "id": "Transmutation",
    "name": "Transmutation",
    "name_fa": "دگرگونی"
  }
];

export const YADOLLAH_SPELLS = [
  {
    "id": "acid-splash",
    "name": "Acid Splash",
    "description": "Hurl a bubble of acid at 1 creature (or 2 within 5 ft. of each other) in range; DEX save or 1d6 Acid damage (2d6/3d6/4d6 at levels 5/11/17).",
    "name_fa": "پاشش اسید",
    "description_fa": "حبابی اسیدی به سمت یک موجود (یا دو موجود در ۵ فوتی هم) در بُرد پرتاب می‌کند؛ DEX Save یا 1d6 آسیب Acid (در لول ۵/۱۱/۱۷ به 2d6/3d6/4d6 می‌رسد).",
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
    "upcast_dice": null,
    "yadollah_page": 365,
    "cantrip_scaling": {
      "mode": "dice",
      "tiers": {
        "1": "1d6",
        "5": "2d6",
        "11": "3d6",
        "17": "4d6"
      }
    }
  },
  {
    "id": "aid",
    "name": "Aid",
    "description": "Up to 3 creatures in range gain +5 to current and max HP for 8 hours. Higher levels: +5 HP per slot level above 2nd.",
    "name_fa": "یاری",
    "description_fa": "حداکثر ۳ موجود در بُرد برای ۸ ساعت +5 به حداکثر جان و جان فعلی می‌گیرند. با اسلات بالاتر از ۲، +5 اضافه به ازای هر سطح.",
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
    "yadollah_page": 366,
    "fixed_heal": 5,
    "upcast_fixed_heal": 5,
    "max_hp_bonus": 5
  },
  {
    "id": "alarm",
    "name": "Alarm",
    "description": "Ward a door, window, or 20-ft. cube for 8 hours; Tiny or larger intruders trigger a mental (1 mile) or audible (60 ft.) alert.",
    "name_fa": "هشدار",
    "description_fa": "مکعب ۲۰ فوتی (یا در/پنجره) را برای ۸ ساعت محافظت می‌کند؛ ورود یا لمس موجودات Tiny یا بزرگ‌تر هشدار ذهنی (تا ۱ مایل) یا صوتی (تا ۶۰ فوت) می‌دهد.",
    "level": 1,
    "school": "Abjuration",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "yadollah_page": 366,
    "aoe": {
      "shape": "cube",
      "size_ft": 20
    }
  },
  {
    "id": "alter-self",
    "name": "Alter Self",
    "description": "Adapt your body with an Action switch: aquatic (breathe underwater + swim speed), change appearance, or natural weapons (+1 atk/dmg, 1d6 B/P/S).",
    "name_fa": "دگرگونی خویش",
    "description_fa": "ظاهر خود را عوض می‌کند، سازگاری آبی (تنفس و سرعت شنا) می‌دهد، یا سلاح طبیعی (+1 حمله/دمیج، 1d6 Bludgeoning/Piercing/Slashing) می‌سازد. با اکشن قابل تعویض است.",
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
    "description": "Target Beast (INT < 4) makes a WIS save or is Charmed for 24 hours (ends if harmed). Higher levels: +1 Beast per slot level above 1st.",
    "name_fa": "دوستی با جانوران",
    "description_fa": "یک جانور با هوش زیر ۴ باید WIS Save بریزد یا ۲۴ ساعت شیفته (Charmed) شود؛ با آسیب دیدن باطل می‌شود. با اسلات بالاتر، +1 هدف به ازای هر سطح.",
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
    "yadollah_page": 367,
    "upcast_effect": "+1 target / slot level",
    "upcast_effect_fa": "+۱ هدف به‌ازای هر سطح بالاتر"
  },
  {
    "id": "animal-messenger",
    "name": "Animal Messenger",
    "description": "A Tiny Beast delivers a 25-word message to a known place (50 miles/day flying, 25 walking). Higher levels: +48 hours per slot level above 2nd.",
    "name_fa": "پیک جانوری",
    "description_fa": "یک جانور Tiny را برای بردن پیام حداکثر ۲۵ کلمه‌ای به مقصدی شناخته‌شده می‌فرستد (روزانه ۵۰ مایل پرنده، ۲۵ مایل زمینی). با اسلات بالاتر از ۲، +48 ساعت مدت به ازای هر سطح.",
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
    "yadollah_page": 367,
    "upcast_effect": "Longer duration at higher slots",
    "upcast_effect_fa": "افزایش مدت زمان در اسلات بالاتر"
  },
  {
    "id": "animal-shapes",
    "name": "Animal Shapes",
    "description": "Transform willing creatures in range into Large or smaller Beasts (CR 4 max); shift forms again with an Action.",
    "name_fa": "اشکال جانوری",
    "description_fa": "تعداد دلخواه موجود راضی در بُرد را به جانوران Large یا کوچک‌تر (حداکثر CR 4) تبدیل می‌کند؛ در نوبت‌های بعد با اکشن می‌توان شکل را عوض کرد.",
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
    "description": "Raise a pile of bones as a Skeleton or corpse as a Zombie (Bonus Action commands, 24h control; recast reasserts up to 4). Higher levels: +2 undead per slot above 3rd.",
    "name_fa": "زنده‌کردن مردگان",
    "description_fa": "از استخوان Skeleton یا از جسد Zombie می‌سازد که ۲۴ ساعت با بونس اکشن فرمان می‌برد؛ اجرای مجدد کنترل تا ۴ مرده را تمدید می‌کند. با اسلات بالاتر از ۳، +2 هدف به ازای هر سطح.",
    "level": 3,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "yadollah_page": 368,
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "animate-objects",
    "name": "Animate Objects",
    "description": "Animate up to 10 nonmagical objects (Medium=2, Large=4, Huge=8) as Constructs commanded via Bonus Action. Higher levels: +2 objects per slot above 5th.",
    "name_fa": "جان‌بخشی به اشیاء",
    "description_fa": "تا ۱۰ شیء غیرجادویی (غیرپوشیده/غیرحمل‌شده) را تا ۱ دقیقه به Construct تحت کنترل با بونس اکشن تبدیل می‌کند (Medium=۲، Large=۴، Huge=۸ واحد). با اسلات بالاتر از ۵، +2 شیء به ازای هر سطح.",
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
    "yadollah_page": 369,
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "antilife-shell",
    "name": "Antilife Shell",
    "description": "10-ft. radius mobile barrier blocks all living creatures except Undead and Constructs from entering.",
    "name_fa": "پوسته ضدحیات",
    "description_fa": "مانع نامرئی به شعاع ۱۰ فوت دور شما که جلوی عبور همه موجودات زنده به‌جز Undead و Construct را می‌گیرد.",
    "level": 5,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (10-ft.)",
    "range_fa": "خود (۱۰ فوت)",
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
    "yadollah_page": 369,
    "aoe": {
      "shape": "sphere",
      "size_ft": 10
    }
  },
  {
    "id": "antimagic-field",
    "name": "Antimagic Field",
    "description": "10-ft. radius sphere suppresses all spells, magic items, summons, and teleportation while inside.",
    "name_fa": "میدان ضدجادو",
    "description_fa": "کره‌ای به شعاع ۱۰ فوت دور شما که تمام جادوها، اسپل‌ها، اشیاء جادویی، احضارها و تلپورت را تا زمان حضور درون آن خنثی می‌کند.",
    "level": 8,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (10-ft.)",
    "range_fa": "خود (۱۰ فوت)",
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
    "yadollah_page": 370,
    "aoe": {
      "shape": "sphere",
      "size_ft": 10
    }
  },
  {
    "id": "antipathy-sympathy",
    "name": "Antipathy/Sympathy",
    "description": "Ward a Huge or smaller object/creature or 200-ft. cube to repel or attract one creature type; WIS save or Frightened / drawn toward target.",
    "name_fa": "نفرت/همدردی",
    "description_fa": "روی شیء/موجود Huge یا کوچک‌تر (یا مکعب ۲۰۰ فوتی) هاله دفع یا جذب برای یک نوع موجود هوشمند می‌گذارد؛ WIS Save یا Frightened / کشیده‌شدن به سمت هدف.",
    "level": 8,
    "school": "Enchantment",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 hour",
    "casting_time_fa": "۱ ساعت",
    "action_type": "long",
    "range": "60 ft.",
    "range_fa": "۶۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "10 days",
    "duration_fa": "۱۰ روز",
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
    "yadollah_page": 371,
    "aoe": {
      "shape": "cube",
      "size_ft": 200
    }
  },
  {
    "id": "arcane-eye",
    "name": "Arcane Eye",
    "description": "Create an invisible eye with 30-ft. darkvision that moves 30 ft. per Action and fits through 1-inch openings.",
    "name_fa": "چشم آرکان",
    "description_fa": "چشم نامرئی با دید معمولی و Darkvision ۳۰ فوتی می‌سازد که با اکشن در هر نوبت تا ۳۰ فوت حرکت می‌کند و از شکاف‌های ۱ اینچی رد می‌شود.",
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
    "description": "Link two 10-ft. circular portals (one within 10 ft., one up to 500 ft.); rotate facing with a Bonus Action.",
    "name_fa": "دروازه آرکان",
    "description_fa": "دو پورتال حلقه‌ای ۱۰ فوتی مرتبط بین ۱۰ فوتی و ۵۰۰ فوتی می‌سازد؛ جهت فعال با بونس اکشن قابل چرخش است.",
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
    "description": "Magically lock a door, window, or container (+10 DC to break/pick); suppress 1 min with password or 10 min with Knock.",
    "name_fa": "قفل آرکان",
    "description_fa": "در، پنجره یا صندوق را جادویی قفل می‌کند (DC شکستن/بازکردن +10)؛ با رمز عبور ۱ دقیقه غیرفعال و با Knock به مدت ۱۰ دقیقه خاموش می‌شود.",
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
    "duration_fa": "تا زمان باطل شدن",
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
    "yadollah_page": 372,
    "material_cost_gp": 25,
    "material_consumed": true
  },
  {
    "id": "armor-of-agathys",
    "name": "Armor of Agathys",
    "description": "Gain 5 Temp HP for 1 hour; while active, melee attackers take 5 Cold damage. Higher levels: +5 Temp HP and Cold damage per slot above 1st.",
    "name_fa": "زره آگاتیس",
    "description_fa": "۵ جان موقت (Temp HP) می‌دهد؛ تا وقتی این جان باقی است، هر حمله نزدیک علیه شما 5 آسیب Cold به مهاجم می‌زند. با اسلات بالاتر، +5 جان موقت و آسیب به ازای هر سطح.",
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
    "yadollah_page": 373,
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "arms-of-hadar",
    "name": "Arms of Hadar",
    "description": "Dark tendrils erupt in a 10-ft. radius around you; STR save or 2d6 Necrotic damage and no Reactions until next turn (half on save). Higher levels: +1d6 per slot above 1st.",
    "name_fa": "بازوهای هادار",
    "description_fa": "پیچک‌های تاریک در شعاع ۱۰ فوتی شما فوران می‌کنند؛ STR Save یا 2d6 آسیب Necrotic و ممنوعیت Reaction تا نوبت بعدی (در موفقیت نصف آسیب). با اسلات بالاتر، +1d6 به ازای هر سطح.",
    "level": 1,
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
    "yadollah_page": 373,
    "aoe": {
      "shape": "sphere",
      "size_ft": 10
    }
  },
  {
    "id": "astral-projection",
    "name": "Astral Projection",
    "description": "Send you and up to 8 willing creatures as astral bodies into the Astral Plane, leaving physical bodies suspended and tethered by silver cords.",
    "name_fa": "فرافکنی اختری",
    "description_fa": "شما و تا ۸ موجود راضی را به‌صورت کالبد اختری به Astral Plane می‌فرستد؛ بدن مادی در حالت بیهوش و معلق با طناب نقره‌ای متصل می‌ماند.",
    "level": 9,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 hour",
    "casting_time_fa": "۱ ساعت",
    "action_type": "long",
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
    "yadollah_page": 373,
    "material_cost_gp": 1100,
    "material_consumed": true
  },
  {
    "id": "augury",
    "name": "Augury",
    "description": "Learn whether an action in the next 30 minutes brings weal, woe, both, or nothing (25% cumulative fail chance per repeat before Long Rest).",
    "name_fa": "فال‌بینی",
    "description_fa": "نتیجه یک عمل در ۳۰ دقیقه آینده را از نیروی فراطبیعی می‌پرسد (خوب، بد، هر دو، یا هیچ‌کدام)؛ استفاده مجدد قبل از استراحت بلند ۲۵٪ احتمال خطای تجمعی دارد.",
    "level": 2,
    "school": "Divination",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "yadollah_page": 374,
    "material_cost_gp": 25,
    "material_consumed": false
  },
  {
    "id": "aura-of-life",
    "name": "Aura of Life",
    "description": "30-ft. aura grants allies Necrotic resistance and prevents max HP reduction; allies starting turn at 0 HP regain 1 HP.",
    "name_fa": "هاله حیات",
    "description_fa": "هاله ۳۰ فوتی دور شما که به یاران مقاومت Necrotic و ایمنی در برابر کاهش Max HP می‌دهد؛ یاری که نوبتش را با ۰ HP شروع کند ۱ HP می‌گیرد.",
    "level": 4,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (30-ft.)",
    "range_fa": "خود (۳۰ فوت)",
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
    "description": "30-ft. aura grants allies disease immunity, Poison resistance, and Advantage on saves vs Blinded, Charmed, Deafened, Frightened, Paralyzed, Poisoned, and Stunned.",
    "name_fa": "هاله پاکی",
    "description_fa": "هاله ۳۰ فوتی که یاران را در برابر بیماری مصون، به Poison مقاوم و در Save مقابل Blinded/Charmed/Deafened/Frightened/Paralyzed/Poisoned/Stunned دارای Advantage می‌کند.",
    "level": 4,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (30-ft.)",
    "range_fa": "خود (۳۰ فوت)",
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
    "description": "30-ft. aura; use a Bonus Action each turn to heal one creature within the aura for 2d6 HP.",
    "name_fa": "هاله سرزندگی",
    "description_fa": "هاله ۳۰ فوتی دور شما؛ در هر نوبت می‌توانید با بونس اکشن یک موجود درون هاله را 2d6 HP درمان کنید.",
    "level": 4,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (30-ft.)",
    "range_fa": "خود (۳۰ فوت)",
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
    "description": "Grant a Huge or smaller Beast or Plant (INT <= 3) INT 10 and speech; Charmed for 30 days unless harmed.",
    "name_fa": "بیدارکردن",
    "description_fa": "به یک جانور یا گیاه (Huge یا کوچک‌تر، هوش حداکثر ۳) هوش ۱۰ و یک زبان می‌دهد؛ ۳۰ روز شیفته شما می‌ماند مگر اینکه آسیب ببیند.",
    "level": 5,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "8 hours",
    "casting_time_fa": "۸ ساعت",
    "action_type": "long",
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
    "yadollah_page": 376,
    "material_cost_gp": 1000,
    "material_consumed": true
  },
  {
    "id": "bane",
    "name": "Bane",
    "description": "Up to 3 creatures make a CHA save or subtract 1d4 from all attack rolls and saving throws. Higher levels: +1 target per slot above 1st.",
    "name_fa": "نفرین تزلزل",
    "description_fa": "تا ۳ موجود در بُرد باید CHA Save بریزند یا تا پایان اسپل از تمام Attack Rollها و Saving Throwهایشان 1d4 کم شود. با اسلات بالاتر، +1 هدف به ازای هر سطح.",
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
    "yadollah_page": 376,
    "upcast_effect": "+1 target / slot level",
    "upcast_effect_fa": "+۱ هدف به‌ازای هر سطح بالاتر"
  },
  {
    "id": "banishing-smite",
    "name": "Banishing Smite",
    "description": "Next weapon hit deals +5d10 Force damage; if target drops to 50 HP or fewer, it is banished to its home plane or a harmless demiplane (no save).",
    "name_fa": "ضربه تبعیدکننده",
    "description_fa": "حمله بعدی با سلاح +5d10 آسیب Force می‌زند؛ اگر جان هدف به ۵۰ یا کمتر برسد، بدون Save به سطح اصلی‌اش یا یک Demiplane بی‌خطر تبعید می‌شود.",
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
    "roll_type": "damage",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "5d10",
    "damage_type": "Force",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 376
  },
  {
    "id": "banishment",
    "name": "Banishment",
    "description": "Target makes a CHA save or is banished (natives to a harmless demiplane, outsiders to their home plane; permanent after 1 min). Higher levels: +1 target per slot above 4th.",
    "name_fa": "تبعید",
    "description_fa": "یک موجود باید CHA Save بریزد یا تبعید شود؛ بومیان سطح فعلی به Demiplane بی‌خطر (ناتوان) و غیربومیان به سطح اصلی خود می‌روند (اگر ۱ دقیقه کامل بماند دائمی می‌شود). با اسلات بالاتر از ۴، +1 هدف.",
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
    "yadollah_page": 377,
    "upcast_effect": "+1 target / slot level",
    "upcast_effect_fa": "+۱ هدف به‌ازای هر سطح بالاتر"
  },
  {
    "id": "barkskin",
    "name": "Barkskin",
    "description": "Touch a willing creature; its AC cannot be less than 16 regardless of armor while the spell lasts.",
    "name_fa": "پوست درخت",
    "description_fa": "یک موجود راضی لمس می‌شود و تا پایان اسپل AC آن بدون توجه به زره کمتر از ۱۶ نمی‌شود.",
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
    "description": "Allies in range have Advantage on WIS and death saving throws and regain maximum possible HP from any healing.",
    "name_fa": "مشعل امید",
    "description_fa": "تعداد دلخواه موجود در ۳۰ فوتی در WIS Save و Death Save دارای Advantage می‌شوند و حداکثر درمان ممکن را از هر نوع Healing می‌گیرند.",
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
    "description": "Touch a willing Beast; use your Action to see and hear through its senses (Blinded/Deafened to your own).",
    "name_fa": "حس جانور",
    "description_fa": "یک جانور راضی لمس می‌شود؛ تا ۱ ساعت می‌توانید با اکشن از چشم و گوش او ببینید و بشنوید (در این حالت به اطراف خود نابینا و ناشنوا هستید).",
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
    "description": "Touch target makes a WIS save or suffers 1 of 4 curses (Disadv on 1 ability, Disadv attacking you, WIS save or lose Action, or +1d8 Necrotic from you). 5th+ needs no Concentration.",
    "name_fa": "نفرین",
    "description_fa": "موجود لمس‌شده باید WIS Save بریزد یا دچار یکی از ۴ نفرین (Disadv یک توانایی، Disadv حمله به شما، از دست دادن اکشن با WIS Save، یا +1d8 Necrotic از شما) شود. با اسلات ۵+ بدون تمرکز.",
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
    "damage_dice": "1d8",
    "damage_type": "Necrotic",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 378
  },
  {
    "id": "bigbys-hand",
    "name": "Bigby's Hand",
    "description": "Summon a Large force hand (AC 20, HP = your max); Bonus Action moves 60 ft. to strike (4d8 Force), shove, grapple (2d6+mod), or grant Half Cover. Higher levels: +2d8 strike / +2d6 crush.",
    "name_fa": "دست بیگبی",
    "description_fa": "دست نیرویی بزرگ (AC 20، HP برابر Max HP شما) احضار می‌کند؛ با بونس اکشن ۶۰ فوت حرکت کرده و ضربه (4d8 Force)، هل‌دادن، گلاویز (2d6+Mod) یا Half Cover می‌دهد. با اسلات بالاتر از ۵، +2d8 ضربه / +2d6 گلاویز.",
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
    "description": "Wall of whirling blades (100 ft. long or 60-ft. ring, 20 ft. high; 3/4 Cover, difficult terrain); entry/start of turn: DEX save or 6d10 Slashing (half on save).",
    "name_fa": "سد تیغه‌ها",
    "description_fa": "دیوار تیغه‌های چرخان (طول ۱۰۰ یا حلقه قطر ۶۰ فوت، ارتفاع ۲۰، Three-Quarters Cover و زمین دشوار)؛ ورود یا شروع نوبت: DEX Save یا 6d10 Slashing (نصف در موفقیت).",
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
    "description": "Until the end of your next turn, gain Resistance to Bludgeoning, Piercing, and Slashing damage from weapon attacks.",
    "name_fa": "سپر تیغه",
    "description_fa": "تا پایان نوبت بعدی، در برابر آسیب‌های Bludgeoning، Piercing و Slashing ناشی از حملات سلاح مقاومت (Resistance) دارید.",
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
    "description": "Up to 3 creatures in range add 1d4 to all attack rolls and saving throws. Higher levels: +1 target per slot above 1st.",
    "name_fa": "برکت",
    "description_fa": "تا ۳ موجود در ۳۰ فوتی می‌توانند به تمام Attack Rollها و Saving Throwهایشان 1d4 اضافه کنند. با اسلات بالاتر، +1 هدف به ازای هر سطح.",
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
    "yadollah_page": 380,
    "upcast_effect": "+1 target / slot level",
    "upcast_effect_fa": "+۱ هدف به‌ازای هر سطح بالاتر"
  },
  {
    "id": "blight",
    "name": "Blight",
    "description": "CON save or 8d8 Necrotic damage (half on save; no effect on Undead/Constructs). Plant creatures have Disadv and take max damage. Higher levels: +1d8 per slot above 4th.",
    "name_fa": "پژمردگی",
    "description_fa": "CON Save یا 8d8 آسیب Necrotic (نصف در موفقیت؛ بر Undead و Construct بی‌اثر است). گیاهان Disadv دارند و حداکثر آسیب می‌خورند. با اسلات بالاتر از ۴، +1d8.",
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
    "description": "Next melee weapon hit deals +3d8 Radiant damage; CON save or Blinded (repeat save at end of each turn).",
    "name_fa": "ضربه کورکننده",
    "description_fa": "حمله نزدیک بعدی با سلاح +3d8 آسیب Radiant می‌زند؛ هدف باید CON Save بریزد یا تا پایان اسپل نابینا (Blinded) شود (تکرار Save در پایان هر نوبت).",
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
    "description": "CON save or target is Blinded or Deafened (repeat save at end of each turn). Higher levels: +1 target per slot above 2nd.",
    "name_fa": "کوری/کری",
    "description_fa": "یک موجود در بُرد باید CON Save بریزد یا به انتخاب شما نابینا (Blinded) یا ناشنوا (Deafened) شود (تکرار Save در پایان هر نوبت). با اسلات بالاتر از ۲، +1 هدف.",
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
    "yadollah_page": 381,
    "upcast_effect": "+1 target / slot level",
    "upcast_effect_fa": "+۱ هدف به‌ازای هر سطح بالاتر"
  },
  {
    "id": "blink",
    "name": "Blink",
    "description": "Roll a d20 at the end of each turn; on 11+, vanish to the Ethereal Plane until your next turn, returning within 10 ft.",
    "name_fa": "چشمک",
    "description_fa": "پایان هر نوبت خود d20 بریزید؛ روی ۱۱ یا بالاتر تا شروع نوبت بعدی به Ethereal Plane می‌روید و سپس در ۱۰ فوتی محل قبلی بازمی‌گردید.",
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
    "description": "Your body blurs; attack rolls against you have Disadvantage unless the attacker relies on non-sight senses or Truesight.",
    "name_fa": "تاری",
    "description_fa": "بدنتان تار می‌شود و تمام حملات علیه شما Disadvantage دارند (مگر برای موجوداتی که به بینایی تکیه ندارند یا Truesight دارند).",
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
    "description": "Next weapon hit deals +2d6 Radiant damage; invisible targets become visible, shed 5-ft. dim light, and cannot turn invisible. Higher levels: +1d6 per slot above 2nd.",
    "name_fa": "ضربه داغ‌نشان",
    "description_fa": "حمله بعدی با سلاح +2d6 آسیب Radiant می‌زند؛ هدف نامرئی نمایان می‌شود، ۵ فوت نور کم می‌تاباند و تا پایان اسپل نمی‌تواند نامرئی شود. با اسلات بالاتر از ۲، +1d6.",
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
    "description": "15-ft. cone of flame; DEX save or 3d6 Fire damage (half on save), igniting unattended flammables. Higher levels: +1d6 per slot above 1st.",
    "name_fa": "دستان سوزان",
    "description_fa": "مخروط ۱۵ فوتی آتش از نوک انگشتان؛ DEX Save یا 3d6 آسیب Fire (نصف در موفقیت) و اشتعال اشیاء قابل‌سوختن. با اسلات بالاتر، +1d6 به ازای هر سطح.",
    "level": 1,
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
    "yadollah_page": 383,
    "aoe": {
      "shape": "cone",
      "size_ft": 15
    }
  },
  {
    "id": "call-lightning",
    "name": "Call Lightning",
    "description": "Summon a storm cloud; on cast and each Action call a bolt (5-ft. radius): DEX save or 3d10 Lightning (half on save; +1d10 outdoors in a storm). Higher levels: +1d10 per slot above 3rd.",
    "name_fa": "فراخوانی صاعقه",
    "description_fa": "ابر طوفانی می‌سازد؛ در اجرا و با اکشن هر نوبت صاعقه‌ای در ۵ فوتی یک نقطه زیر ابر می‌زند (DEX Save یا 3d10 Lightning، نصف در موفقیت). در طوفان طبیعی +1d10. با اسلات بالاتر از ۳، +1d10.",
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
    "yadollah_page": 383,
    "aoe": {
      "shape": "sphere",
      "size_ft": 5
    }
  },
  {
    "id": "calm-emotions",
    "name": "Calm Emotions",
    "description": "Humanoids in a 20-ft. radius make a CHA save (or willingly fail) to suppress Charmed/Frightened effects or become indifferent to chosen foes.",
    "name_fa": "آرام‌کردن احساسات",
    "description_fa": "شبهانسان‌ها در کره ۲۰ فوتی باید CHA Save بریزند (یا داوطلبانه شکست بخورند) تا اثر Charmed/Frightened معلق شود یا نسبت به دشمنان بی‌تفاوت شوند.",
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
    "yadollah_page": 384,
    "aoe": {
      "shape": "sphere",
      "size_ft": 20
    }
  },
  {
    "id": "chain-lightning",
    "name": "Chain Lightning",
    "description": "Primary target plus up to 3 others within 30 ft. make a DEX save or take 10d8 Lightning damage (half on save). Higher levels: +1 secondary target per slot above 6th.",
    "name_fa": "صاعقه زنجیره‌ای",
    "description_fa": "یک هدف در بُرد و تا ۳ هدف دیگر در ۳۰ فوتی آن باید DEX Save بریزند یا 10d8 آسیب Lightning بخورند (نصف در موفقیت). با اسلات بالاتر از ۶، +1 هدف فرعی.",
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
    "yadollah_page": 384,
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "charm-person",
    "name": "Charm Person",
    "description": "Target Humanoid makes a WIS save (Adv if fighting you) or is Charmed for 1 hour; knows it was charmed when spell ends. Higher levels: +1 target per slot above 1st.",
    "name_fa": "افسون انسان",
    "description_fa": "یک Humanoid در بُرد باید WIS Save بریزد (در مبارزه Adv دارد) یا ۱ ساعت شیفته شما شود و پس از اتمام متوجه افسون می‌شود. با اسلات بالاتر، +1 هدف.",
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
    "yadollah_page": 384,
    "upcast_effect": "+1 target / slot level",
    "upcast_effect_fa": "+۱ هدف به‌ازای هر سطح بالاتر"
  },
  {
    "id": "chill-touch",
    "name": "Chill Touch",
    "description": "Ranged spell attack for 1d8 Necrotic damage; target cannot regain HP until your next turn (Undead have Disadv attacking you). 2d8/3d8/4d8 at levels 5/11/17.",
    "name_fa": "لمس یخ‌زده",
    "description_fa": "Ranged Spell Attack برای 1d8 آسیب Necrotic؛ هدف تا نوبت بعدی شما نمی‌تواند HP بازیابی کند (Undead علیه شما Disadv دارد). در لول ۵/۱۱/۱۷: 2d8/3d8/4d8.",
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
    "upcast_dice": null,
    "yadollah_page": 385,
    "cantrip_scaling": {
      "mode": "dice",
      "tiers": {
        "1": "1d8",
        "5": "2d8",
        "11": "3d8",
        "17": "4d8"
      }
    }
  },
  {
    "id": "chromatic-orb",
    "name": "Chromatic Orb",
    "description": "Choose Acid, Cold, Fire, Lightning, Poison, or Thunder; ranged spell attack for 3d8 damage (50 gp diamond component). Higher levels: +1d8 per slot above 1st.",
    "name_fa": "گوی رنگی",
    "description_fa": "نوع آسیب (Acid/Cold/Fire/Lightning/Poison/Thunder) را انتخاب کرده و Ranged Spell Attack بزنید؛ در اصابت 3d8 آسیب. نیاز به الماس ۵۰ gp. با اسلات بالاتر، +1d8.",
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
    "yadollah_page": 385,
    "material_cost_gp": 50,
    "material_consumed": false
  },
  {
    "id": "circle-of-death",
    "name": "Circle of Death",
    "description": "60-ft. radius sphere of negative energy; CON save or 8d6 Necrotic damage (half on save). Higher levels: +2d6 per slot above 6th.",
    "name_fa": "دایره مرگ",
    "description_fa": "کره ۶۰ فوتی انرژی منفی؛ CON Save یا 8d6 آسیب Necrotic (نصف در موفقیت). با اسلات بالاتر از ۶، +2d6 به ازای هر سطح.",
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
    "yadollah_page": 385,
    "material_cost_gp": 500,
    "material_consumed": false,
    "aoe": {
      "shape": "sphere",
      "size_ft": 60
    }
  },
  {
    "id": "circle-of-power",
    "name": "Circle of Power",
    "description": "30-ft. mobile aura grants allies Advantage on saves vs magic; successful saves for half damage deal 0 damage instead.",
    "name_fa": "دایره قدرت",
    "description_fa": "هاله ۳۰ فوتی دور شما که به یاران در Save مقابل جادو Advantage می‌دهد؛ اگر Save آن‌ها آسیب را نصف کند، هیچ آسیبی نمی‌بینند.",
    "level": 5,
    "school": "Abjuration",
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
    "description": "Create an invisible visual or auditory sensor up to 1 mile away in a familiar or obvious spot (switch senses with an Action).",
    "name_fa": "نهان‌بینی",
    "description_fa": "حسگر نامرئی دیداری یا شنیداری تا فاصله ۱ مایل در مکانی آشنا یا واضح ایجاد می‌کند (با اکشن قابل تعویض بین دیدن و شنیدن).",
    "level": 3,
    "school": "Divination",
    "ritual": false,
    "concentration": true,
    "casting_time": "10 minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "long",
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
    "yadollah_page": 386,
    "material_cost_gp": 100,
    "material_consumed": false
  },
  {
    "id": "clone",
    "name": "Clone",
    "description": "Grow an inert duplicate of a Medium creature (120 days to mature); if the original dies, its willing soul transfers into the clone.",
    "name_fa": "همزاد",
    "description_fa": "نسخه بی‌جان همزاد موجودی Medium می‌سازد که طی ۱۲۰ روز بالغ می‌شود؛ پس از مرگ نسخه اصلی، روح آزادش به همزاد منتقل می‌شود.",
    "level": 8,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 hour",
    "casting_time_fa": "۱ ساعت",
    "action_type": "long",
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
    "yadollah_page": 386,
    "material_cost_gp": 3000,
    "material_consumed": true
  },
  {
    "id": "cloud-of-daggers",
    "name": "Cloud of Daggers",
    "description": "5-ft. cube of spinning daggers; entering or starting a turn inside deals 4d4 Slashing damage (no save). Higher levels: +2d4 per slot above 2nd.",
    "name_fa": "ابر خنجرها",
    "description_fa": "مکعب ۵ فوتی از خنجرهای چرخان؛ ورود به ناحیه یا شروع نوبت در آن 4d4 آسیب Slashing (بدون Save) وارد می‌کند. با اسلات بالاتر از ۲، +2d4.",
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
    "yadollah_page": 387,
    "aoe": {
      "shape": "cube",
      "size_ft": 5
    }
  },
  {
    "id": "cloudkill",
    "name": "Cloudkill",
    "description": "20-ft. radius toxic fog (heavily obscured, moves 10 ft. away each turn); entry/start of turn: CON save or 5d8 Poison (half on save). Higher levels: +1d8 per slot above 5th.",
    "name_fa": "ابر کشنده",
    "description_fa": "کره ۲۰ فوتی مه سمی (Heavily Obscured) که در هر نوبت ۱۰ فوت از شما دور می‌شود؛ ورود یا شروع نوبت: CON Save یا 5d8 Poison (نصف در موفقیت). با اسلات بالاتر از ۵، +1d8.",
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
    "yadollah_page": 387,
    "aoe": {
      "shape": "sphere",
      "size_ft": 20
    }
  },
  {
    "id": "color-spray",
    "name": "Color Spray",
    "description": "Roll 6d10; creatures in a 15-ft. cone are Blinded until your next turn in ascending current HP order until pool runs out. Higher levels: +2d10 per slot above 1st.",
    "name_fa": "افشانه رنگ",
    "description_fa": "6d10 بریزید؛ موجودات در مخروط ۱۵ فوتی به ترتیب کمترین HP تا سقف عدد تاس تا پایان نوبت بعدی نابینا (Blinded) می‌شوند. با اسلات بالاتر، +2d10.",
    "level": 1,
    "school": "Illusion",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (15-ft.)",
    "range_fa": "خود (۱۵ فوت)",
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
    "damage_dice": "6d10",
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": "2d10",
    "yadollah_page": 388,
    "aoe": {
      "shape": "cone",
      "size_ft": 15
    }
  },
  {
    "id": "command",
    "name": "Command",
    "description": "Speak a 1-word order (Approach, Drop, Flee, Grovel, Halt, etc.); WIS save or obey next turn (no effect on Undead or directly harmful orders). Higher levels: +1 target per slot above 1st.",
    "name_fa": "فرمان",
    "description_fa": "یک دستور یک‌کلمه‌ای (بیا، بینداز، فرار، بیفت، ایست و...) به موجودی می‌دهید؛ WIS Save یا اطاعت در نوبت بعدی (روی Undead یا دستور مستقیم آسیب‌زا بی‌اثر است). با اسلات بالاتر، +1 هدف.",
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
    "yadollah_page": 388,
    "upcast_effect": "+1 target / slot level",
    "upcast_effect_fa": "+۱ هدف به‌ازای هر سطح بالاتر"
  },
  {
    "id": "commune",
    "name": "Commune",
    "description": "Ask your deity up to 3 yes/no questions before the spell ends (25% cumulative fail chance per repeat before Long Rest).",
    "name_fa": "مناجات",
    "description_fa": "تماس با خدا و پرسیدن تا ۳ سوال بله/خیر قبل از پایان اسپل؛ استفاده مجدد قبل از استراحت بلند ۲۵٪ احتمال خطای تجمعی دارد.",
    "level": 5,
    "school": "Divination",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "description": "Learn up to 3 facts about terrain, water, plants/creatures, powerful outsiders, or buildings within 3 miles (300 ft. underground).",
    "name_fa": "همدلی با طبیعت",
    "description_fa": "آگاهی از تا ۳ ویژگی منطقه در شعاع ۳ مایل (فضای باز) یا ۳۰۰ فوت (زیرزمین) مثل منابع آب، موجودات فراطبیعی یا سازه‌ها.",
    "level": 5,
    "school": "Divination",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "description": "WIS save or target has Disadv attacking anyone other than you and must pass a WIS save to move more than 30 ft. away.",
    "name_fa": "دوئل اجباری",
    "description_fa": "یک موجود باید WIS Save بریزد یا در حمله به دیگران Disadv بگیرد و برای دور شدن بیش از ۳۰ فوت از شما دوباره WIS Save بریزد.",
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
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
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
    "description": "Understand any spoken language and any written text you touch (~1 min/page; does not decode ciphers or secret glyphs).",
    "name_fa": "درک زبان‌ها",
    "description_fa": "تمام زبان‌های گفتاری را می‌فهمید و با لمس سطح، متن‌های نوشته‌شده را درک می‌کنید (حدود ۱ دقیقه به ازای هر صفحه؛ رمزها را باز نمی‌کند).",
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
    "description": "Chosen creatures in 30 ft. make a WIS save; on fail, use your Bonus Action each turn to compel their movement direction.",
    "name_fa": "اجبار",
    "description_fa": "موجودات انتخابی در ۳۰ فوتی که شما را می‌بینند و می‌شنوند WIS Save می‌ریزند؛ در شکست هر نوبت با بونس اکشن جهت حرکتشان را مشخص می‌کنید.",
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
    "description": "60-ft. cone of freezing air; CON save or 8d8 Cold damage (half on save; slain foes become frozen statues). Higher levels: +1d8 per slot above 5th.",
    "name_fa": "مخروط سرما",
    "description_fa": "مخروط ۶۰ فوتی یخبندان؛ CON Save یا 8d8 آسیب Cold (نصف در موفقیت)؛ کشته‌شدگان تا آب‌شدن مجسمه یخی می‌شوند. با اسلات بالاتر از ۵، +1d8.",
    "level": 5,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (60-ft.)",
    "range_fa": "خود (۶۰ فوت)",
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
    "yadollah_page": 391,
    "aoe": {
      "shape": "cone",
      "size_ft": 60
    }
  },
  {
    "id": "confusion",
    "name": "Confusion",
    "description": "10-ft. radius sphere; WIS save or lose Reactions and roll 1d10 each turn for erratic behavior (repeat save at end of turn). Higher levels: +5 ft. radius per slot above 4th.",
    "name_fa": "سردرگمی",
    "description_fa": "کره ۱۰ فوتی؛ WIS Save یا از دست دادن Reaction و اجرای رفتار تصادفی با 1d10 هر نوبت (تکرار Save پایان هر نوبت). با اسلات بالاتر از ۴، +5 فوت شعاع.",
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
    "yadollah_page": 391,
    "aoe": {
      "shape": "sphere",
      "size_ft": 10
    },
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "conjure-animals",
    "name": "Conjure Animals",
    "description": "Summon Fey spirits as Beasts: 1x CR 2, 2x CR 1, 4x CR 1/2, or 8x CR 1/4. Higher levels: x2/x3/x4 count at slots 5/7/9.",
    "name_fa": "احضار حیوانات",
    "description_fa": "ارواح Fey به شکل جانوران احضار می‌شوند: ۱×CR2، ۲×CR1، ۴×CR½ یا ۸×CR¼. با اسلات ۵/۷/۹ تعداد دو/سه/چهار برابر می‌شود.",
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
    "yadollah_page": 392,
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "conjure-barrage",
    "name": "Conjure Barrage",
    "description": "Fire a nonmagical weapon or ammo to conjure a 60-ft. cone; DEX save or 3d8 damage of the weapon's type (half on save).",
    "name_fa": "رگبار سلاح",
    "description_fa": "شلیک مخروط ۶۰ فوتی از کپی‌های یک سلاح یا تیر غیرجادویی؛ DEX Save یا 3d8 آسیب از نوع همان سلاح (نصف در موفقیت).",
    "level": 3,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (60-ft.)",
    "range_fa": "خود (۶۰ فوت)",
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
    "damage_dice": "3d8",
    "damage_type": "Piercing",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 392,
    "aoe": {
      "shape": "cone",
      "size_ft": 60
    }
  },
  {
    "id": "conjure-celestial",
    "name": "Conjure Celestial",
    "description": "Summon a friendly Celestial of CR 4 or lower (CR 5 at 9th level) for up to 1 hour.",
    "name_fa": "احضار آسمانی",
    "description_fa": "یک Celestial با حداکثر CR 4 (یا CR 5 با اسلات ۹) به مدت ۱ ساعت احضار و با گروه دوست می‌شود.",
    "level": 7,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "description": "Summon a friendly Elemental of CR 5 or lower; if Concentration breaks it turns hostile instead of vanishing. Higher levels: +1 max CR per slot above 5th.",
    "name_fa": "احضار عنصری",
    "description_fa": "یک Elemental با حداکثر CR 5 از عنصر محیط احضار می‌کند؛ اگر تمرکز بشکند ناپدید نمی‌شود و دشمن می‌شود! با اسلات بالاتر از ۵، +1 حداکثر CR.",
    "level": 5,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "yadollah_page": 393,
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "conjure-fey",
    "name": "Conjure Fey",
    "description": "Summon a friendly Fey (or Fey beast) of CR 6 or lower; turns hostile if Concentration breaks. Higher levels: +1 max CR per slot above 6th.",
    "name_fa": "احضار پری",
    "description_fa": "یک Fey یا جانور Fey با حداکثر CR 6 احضار می‌کند؛ با شکستن تمرکز دشمن می‌شود. با اسلات بالاتر از ۶، +1 حداکثر CR.",
    "level": 6,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "yadollah_page": 393,
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "conjure-minor-elementals",
    "name": "Conjure Minor Elementals",
    "description": "Summon Elementals: 1x CR 2, 2x CR 1, 4x CR 1/2, or 8x CR 1/4. Higher levels: x2/x3 count at slots 6/8.",
    "name_fa": "احضار عناصر کوچک",
    "description_fa": "۱×CR2، ۲×CR1، ۴×CR½ یا ۸×CR¼ Elemental احضار می‌شوند. با اسلات ۶/۸ تعداد دو/سه برابر می‌شود.",
    "level": 4,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "yadollah_page": 394,
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "conjure-volley",
    "name": "Conjure Volley",
    "description": "Fire a weapon or ammo to rain duplicates in a 40-ft. radius, 20-ft. high cylinder; DEX save or 8d8 damage of its type (half on save).",
    "name_fa": "باران تیر",
    "description_fa": "استوانه ۴۰ فوتی شعاع (ارتفاع ۲۰ فوت) پر از کپی‌های سلاح یا تیر؛ DEX Save یا 8d8 آسیب از نوع همان سلاح (نصف در موفقیت).",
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
    "damage_dice": "8d8",
    "damage_type": "Piercing",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 394,
    "aoe": {
      "shape": "sphere",
      "size_ft": 40
    }
  },
  {
    "id": "conjure-woodland-beings",
    "name": "Conjure Woodland Beings",
    "description": "Summon Fey: 1x CR 2, 2x CR 1, 4x CR 1/2, or 8x CR 1/4. Higher levels: x2/x3 count at slots 6/8.",
    "name_fa": "احضار موجودات جنگل",
    "description_fa": "۱×CR2، ۲×CR1، ۴×CR½ یا ۸×CR¼ Fey احضار می‌شوند. با اسلات ۶/۸ تعداد دو/سه برابر می‌شود.",
    "level": 4,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "yadollah_page": 394,
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "contact-other-plane",
    "name": "Contact Other Plane",
    "description": "INT save DC 15; fail: 6d6 Psychic damage and insanity until Long Rest. Success: ask up to 5 one-word questions.",
    "name_fa": "تماس با سطح دیگر",
    "description_fa": "INT Save با DC 15؛ شکست: 6d6 Psychic و جنون تا استراحت بلند. موفقیت: پرسیدن تا ۵ سوال یک‌کلمه‌ای از موجودی فرازمینی.",
    "level": 5,
    "school": "Divination",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "description": "Melee spell attack; on hit target is Poisoned and repeats CON saves at end of turn until 3 fails (inflicts severe disease) or 3 saves (ends).",
    "name_fa": "سرایت بیماری",
    "description_fa": "Melee Spell Attack؛ در اصابت هدف Poisoned می‌شود و تا ۳ موفقیت یا ۳ شکست در CON Save (پایان هر نوبت) پیش می‌رود تا به یکی از ۶ بیماری شدید مبتلا شود.",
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
    "description": "Cast a 5th-level or lower 1-action self-targeting spell alongside this one to trigger automatically under a chosen condition.",
    "name_fa": "مشروط",
    "description_fa": "یک اسپل لول ۵ یا پایین‌تر (۱ اکشنی، قابل‌هدف روی خودتان) را همراه این اسپل می‌زنید تا با تحقق یک شرط تعریف‌شده به‌طور خودکار اجرا شود.",
    "level": 6,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "10 minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "long",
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
    "yadollah_page": 396,
    "material_cost_gp": 1500,
    "material_consumed": false
  },
  {
    "id": "continual-flame",
    "name": "Continual Flame",
    "description": "Create a permanent torch-bright flame without heat or oxygen consumption on a touched object (can be covered, never snuffed).",
    "name_fa": "شعله جاودان",
    "description_fa": "نور دائمی هم‌اندازه مشعل بدون گرما و بدون مصرف اکسیژن روی شیء لمس‌شده ایجاد می‌کند (قابل پوشاندن ولی خاموش نمی‌شود).",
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
    "duration_fa": "تا زمان باطل شدن",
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
    "yadollah_page": 397,
    "material_cost_gp": 50,
    "material_consumed": true
  },
  {
    "id": "control-water",
    "name": "Control Water",
    "description": "Control standing/flowing water in a 100-ft. cube: Flood/wave, Part Water, Redirect Flow, or Whirlpool (2d8 Bludgeoning). Switch effect with an Action.",
    "name_fa": "کنترل آب",
    "description_fa": "در مکعب ۱۰۰ فوتی آب، یکی از ۴ اثر سیل/موج، شکافتن آب، تغییر مسیر جریان یا گرداب (2d8 Bludgeoning) را تا ۱۰ دقیقه ایجاد و با اکشن تغییر می‌دهد.",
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
    "yadollah_page": 397,
    "aoe": {
      "shape": "cube",
      "size_ft": 100
    }
  },
  {
    "id": "control-weather",
    "name": "Control Weather",
    "description": "Outdoors within 5 miles, shift precipitation, temperature, and wind by 1 stage (takes 1d4 x 10 minutes).",
    "name_fa": "کنترل آب‌وهوا",
    "description_fa": "در فضای باز تا شعاع ۵ مایل، بارش، دما و باد را یک پله تغییر می‌دهد (اعمال طی 1d4×10 دقیقه).",
    "level": 8,
    "school": "Transmutation",
    "ritual": false,
    "concentration": true,
    "casting_time": "10 minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "long",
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
    "description": "Plant 4 arrows/bolts; enemies within 30 ft. make a DEX save or take 1d6 Piercing damage (consumes arrow). Higher levels: +2 pieces per slot above 2nd.",
    "name_fa": "حفاظ تیرها",
    "description_fa": "۴ تیر در زمین کاشته می‌شوند؛ دشمنانی که وارد ۳۰ فوتی شوند DEX Save می‌ریزند یا 1d6 Piercing می‌خورند. با اسلات بالاتر از ۲، +2 تیر.",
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
    "yadollah_page": 398,
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "counterspell",
    "name": "Counterspell",
    "description": "Reaction to interrupt a spell in 60 ft.: auto-counters 3rd level or lower; 4th+ requires ability check (DC 10 + spell level). Higher levels: auto-counters up to slot level.",
    "name_fa": "ضدجادو",
    "description_fa": "با Reaction جلوی اجرای اسپل لول ۳ یا پایین‌تر را در ۶۰ فوتی می‌گیرد؛ برای لول ۴+ باید چک توانایی (DC = 10 + لول اسپل) بریزید. با اسلات بالاتر، خنثی‌سازی خودکار تا همان سطح.",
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
    "yadollah_page": 399,
    "upcast_effect": "Auto-succeeds up to slot level",
    "upcast_effect_fa": "موفقیت خودکار تا سطح اسلات مصرفی"
  },
  {
    "id": "create-food-and-water",
    "name": "Create Food and Water",
    "description": "Create 45 lb. of food and 30 gallons of clean water (sustains 15 humanoids or 5 steeds for 24 hours).",
    "name_fa": "آفرینش آب و غذا",
    "description_fa": "۴۵ پوند غذا و ۳۰ گالن آب تمیز تولید می‌کند که برای ۱۵ Humanoid یا ۵ اسب تا ۲۴ ساعت کافی است.",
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
    "description": "Create or destroy 10 gallons of water, or make rain / dispel fog in a 30-ft. cube. Higher levels: +10 gallons or +5 ft. cube per slot above 1st.",
    "name_fa": "آفرینش یا نابودی آب",
    "description_fa": "۱۰ گالن آب می‌سازد/نابود می‌کند یا در مکعب ۳۰ فوتی باران می‌باراند / مه را از بین می‌برد. با اسلات بالاتر، +10 گالن یا +5 فوت مکعب.",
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
    "yadollah_page": 399,
    "aoe": {
      "shape": "cube",
      "size_ft": 30
    },
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "create-undead",
    "name": "Create Undead",
    "description": "Night only: raise up to 3 corpses as Ghouls (Bonus Action commands, 24h control). Slots 7/8/9 raise more or stronger undead (Ghasts, Wights, Mummies).",
    "name_fa": "خلق مردگان متحرک",
    "description_fa": "فقط در شب؛ تا ۳ جسد را تبدیل به Ghoul تحت کنترل با بونس اکشن می‌کند. با اسلات ۷/۸/۹ به ترتیب ۴ Ghoul / ۵ Ghoul یا ۲ Ghast یا Wight / ۶ Ghoul یا ۳ Ghast یا ۲ Mummy.",
    "level": 6,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "yadollah_page": 400,
    "material_cost_gp": 150,
    "material_consumed": false,
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "creation",
    "name": "Creation",
    "description": "Pull shadow material to create a nonliving vegetable or mineral object up to a 5-ft. cube (duration varies by material). Higher levels: +5 ft. per slot above 5th.",
    "name_fa": "خلقت",
    "description_fa": "از مواد سایه‌ای شیء غیرزنده تا مکعب ۵ فوتی (گیاهی یا معدنی) می‌سازد که مدت ماندگاری آن بسته به جنس ماده است. با اسلات بالاتر از ۵، +5 فوت مکعب.",
    "level": 5,
    "school": "Illusion",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "yadollah_page": 400,
    "aoe": {
      "shape": "cube",
      "size_ft": 5
    },
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "crown-of-madness",
    "name": "Crown of Madness",
    "description": "Humanoid makes a WIS save or is Charmed and must melee-attack a chosen target before moving (maintain with Action each turn).",
    "name_fa": "تاج جنون",
    "description_fa": "یک Humanoid باید WIS Save بریزد یا Charmed شود و قبل از حرکت به هدف انتخابی شما نزدیک‌زن حمله کند (حفظ کنترل با اکشن هر نوبت).",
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
    "id": "crusaders-mantle",
    "name": "Crusader’s Mantle",
    "description": "30-ft. mobile aura; friendly weapon attacks inside deal +1d4 extra Radiant damage.",
    "name_fa": "ردای صلیبی",
    "description_fa": "هاله ۳۰ فوتی دور شما؛ حملات سلاح یاران درون هاله +1d4 آسیب Radiant اضافه وارد می‌کنند.",
    "level": 3,
    "school": "Evocation",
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
      "Paladin"
    ],
    "subclasses": [
      "War Cleric"
    ],
    "roll_type": "utility",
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
    "description": "Touch a living creature (no Undead/Constructs) to restore 1d8 + spellcasting modifier HP. Higher levels: +1d8 per slot above 1st.",
    "name_fa": "درمان زخم‌ها",
    "description_fa": "موجود لمس‌شده (غیر از Undead/Construct) مقدار 1d8 + مادیفایر جادوگری HP بازیابی می‌کند. با اسلات بالاتر، +1d8 به ازای هر سطح.",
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
    "description": "Create up to 4 torch-sized glowing lights (10-ft. dim light each); move up to 60 ft. with a Bonus Action.",
    "name_fa": "نورهای رقصان",
    "description_fa": "تا ۴ نور کوچک (شعاع ۱۰ فوت نور کم) می‌سازد که با بونس اکشن تا ۶۰ فوت جابه‌جا می‌شوند.",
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
    "duration": "Concentration, up to 1 minute",
    "duration_fa": "تمرکز، تا ۱ دقیقه",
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
    "description": "15-ft. radius sphere of magical darkness that blocks Darkvision and dispels magical light of 2nd level or lower.",
    "name_fa": "تاریکی",
    "description_fa": "کره ۱۵ فوتی تاریکی جادویی که Darkvision معمولی در آن کار نمی‌کند و نور جادویی اسپل‌های لول ۲ و پایین‌تر را خاموش می‌کند.",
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
    "yadollah_page": 402,
    "aoe": {
      "shape": "sphere",
      "size_ft": 15
    }
  },
  {
    "id": "darkvision",
    "name": "Darkvision",
    "description": "Touch a willing creature to grant 60-ft. Darkvision for 8 hours.",
    "name_fa": "دید در تاریکی",
    "description_fa": "موجود راضی لمس‌شده برای ۸ ساعت Darkvision ۶۰ فوتی دریافت می‌کند.",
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
    "description": "60-ft. radius sphere of bright light (+60-ft. dim) that dispels magical darkness of 3rd level or lower.",
    "name_fa": "روشنایی روز",
    "description_fa": "کره ۶۰ فوتی نور شدید (+۶۰ فوت نور کم) می‌تاباند و تاریکی جادویی اسپل‌های لول ۳ و پایین‌تر را باطل می‌کند.",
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
    "yadollah_page": 403,
    "aoe": {
      "shape": "sphere",
      "size_ft": 60
    }
  },
  {
    "id": "death-ward",
    "name": "Death Ward",
    "description": "For 8 hours, the first time the target drops to 0 HP it drops to 1 HP instead (or negates one instant-death effect), then the spell ends.",
    "name_fa": "محافظ مرگ",
    "description_fa": "برای ۸ ساعت، اولین باری که هدف به ۰ HP می‌رسد روی ۱ HP می‌ماند (یا یک اثر مرگ فوری را خنثی می‌کند) و اسپل پایان می‌یابد.",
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
    "description": "Glowing bead detonates in a 20-ft. radius sphere; DEX save or 12d6 Fire damage (half on save), +1d6 per unspent turn. Higher levels: +1d6 base per slot above 7th.",
    "name_fa": "گوی آتشین تأخیری",
    "description_fa": "مهره درخشان منفجرشونده در کره ۲۰ فوتی؛ DEX Save یا 12d6 Fire (نصف در موفقیت). هر نوبت منفجرنشده +1d6 اضافه می‌شود. با اسلات بالاتر از ۷، +1d6.",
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
    "damage_dice": "12d6",
    "damage_type": "Fire",
    "add_spell_mod": false,
    "upcast_dice": "1d6",
    "yadollah_page": 403,
    "aoe": {
      "shape": "sphere",
      "size_ft": 20
    }
  },
  {
    "id": "demiplane",
    "name": "Demiplane",
    "description": "Create a shadowy door leading to an empty 30-ft. cube room in a separate demiplane for 1 hour.",
    "name_fa": "نیم‌سطح",
    "description_fa": "دری سایه‌ای روی سطح صاف می‌سازد که به اتاق خالی ۳۰×۳۰×۳۰ فوت در نیم‌سطحی مجزا باز می‌شود.",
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
    "yadollah_page": 404,
    "aoe": {
      "shape": "cube",
      "size_ft": 30
    }
  },
  {
    "id": "destructive-wave",
    "name": "Destructive Wave",
    "description": "Chosen creatures in a 30-ft. radius make a CON save or take 5d6 Thunder + 5d6 Radiant/Necrotic damage and fall Prone (half on save, no Prone).",
    "name_fa": "موج ویرانگر",
    "description_fa": "دشمنان انتخابی در شعاع ۳۰ فوتی باید CON Save بریزند یا 5d6 Thunder + 5d6 Radiant/Necrotic بخورند و Prone شوند (نصف آسیب در موفقیت، بدون Prone).",
    "level": 5,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (30-ft.)",
    "range_fa": "خود (۳۰ فوت)",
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
    "damage_dice": "5d6+5d6",
    "damage_type": "Thunder/Radiant",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 404,
    "aoe": {
      "shape": "sphere",
      "size_ft": 30
    }
  },
  {
    "id": "detect-evil-and-good",
    "name": "Detect Evil and Good",
    "description": "Sense Aberrations, Celestials, Elementals, Fey, Fiends, Undead, and consecrated/desecrated places within 30 ft.",
    "name_fa": "تشخیص خیر و شر",
    "description_fa": "حضور و مکان Aberration، Celestial، Elemental، Fey، Fiend، Undead و مکان‌های مقدس/آلوده را تا ۳۰ فوت حس می‌کنید.",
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
    "description": "Sense magic within 30 ft. and use an Action to see faint auras and schools around visible magical creatures/objects.",
    "name_fa": "تشخیص جادو",
    "description_fa": "حضور جادو را تا ۳۰ فوت حس می‌کنید و با اکشن هاله و مکتب جادوی اشیاء و موجودات قابل‌رؤیت را می‌بینید.",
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
    "description": "Sense the presence, location, and type of poisons, poisonous creatures, and diseases within 30 ft.",
    "name_fa": "تشخیص سم و بیماری",
    "description_fa": "وجود، مکان و نوع سموم، موجودات سمی و بیماری‌ها را تا ۳۰ فوت تشخیص می‌دهید.",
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
    "description": "Read surface thoughts of creatures (INT > 3) within 30 ft.; probing deeper requires a WIS save and alerts the target.",
    "name_fa": "خواندن افکار",
    "description_fa": "افکار سطحی موجودات هوشمند در ۳۰ فوتی را می‌خوانید؛ کاوش عمیق‌تر نیازمند WIS Save هدف است و حضور او را آگاه می‌کند.",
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
    "description": "Teleport yourself (and 1 willing creature within 5 ft.) up to 500 ft. to a seen, visualized, or described spot (occupied destination: 4d6 Force & fail).",
    "name_fa": "دروازه بُعدی",
    "description_fa": "شما (و یک همراه راضی تا ۵ فوتی) فوراً تا ۵۰۰ فوت به مقصدی قابل‌رؤیت، تصورشده یا توصیف‌شده تلپورت می‌کنید (مقصد اشغال‌شده: 4d6 Force و شکست).",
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
      "Fey Wanderer Ranger",
      "Trickery Cleric",
      "Vengeance Paladin"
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
    "id": "disguise-self",
    "name": "Disguise Self",
    "description": "Illusorily alter your appearance and gear for 1 hour (physical inspection or Investigation vs Save DC exposes it).",
    "name_fa": "تغییر چهره",
    "description_fa": "ظاهر خود و لباس‌هایتان را به‌صورت توهمی تا ۱ ساعت تغییر می‌دهید (تشخیص از طریق لمس یا Investigation در برابر Save DC).",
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
    "description": "Green ray hits a creature or object; DEX save or 10d6+40 Force damage (0 HP turns creature to dust; destroys Wall of Force). Higher levels: +3d6 per slot above 6th.",
    "name_fa": "متلاشی‌سازی",
    "description_fa": "پرتوی سبز به موجود یا شیء؛ DEX Save یا 10d6+40 آسیب Force. رسیدن جان به ۰ هدف را به خاکستر تبدیل می‌کند (نابودی خودکار دیوارهای نیرویی مثل Wall of Force). با اسلات بالاتر از ۶، +3d6.",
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
    "description": "Celestials, Elementals, Fey, Fiends, and Undead have Disadv attacking you; end early via Action to break charm/possession or strike to banish (CHA save).",
    "name_fa": "دفع خیر و شر",
    "description_fa": "حملات Celestial/Elemental/Fey/Fiend/Undead علیه شما Disadv دارند؛ با اکشن و پایان اسپل می‌توان افسون را شکست یا با Melee Spell Attack و CHA Save موجود را به سطح خودش تبعید کرد.",
    "level": 5,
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
      "Cleric",
      "Paladin"
    ],
    "subclasses": [
      "Divine Soul Sorcerer"
    ],
    "roll_type": "save",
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
    "description": "Auto-end spells of 3rd level or lower on target; 4th+ requires spellcasting check (DC 10 + spell level). Higher levels: auto-end up to slot level.",
    "name_fa": "باطل‌کردن جادو",
    "description_fa": "اسپل‌های لول ۳ یا پایین‌تر روی هدف فوراً تمام می‌شوند؛ برای لول ۴+ چک توانایی (DC = 10 + لول اسپل). با اسلات بالاتر، ابطال خودکار تا همان سطح.",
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
      "Trickery Cleric"
    ],
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 408,
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "dissonant-whispers",
    "name": "Dissonant Whispers",
    "description": "Target that can hear makes a WIS save or takes 3d6 Psychic damage and must use its Reaction to flee at full speed (half on save). Higher levels: +1d6 per slot above 1st.",
    "name_fa": "نجواهای ناهنجار",
    "description_fa": "یک موجود شنوا باید WIS Save بریزد یا 3d6 Psychic بخورد و با Reaction خود فوراً تا حداکثر سرعت از شما دور شود (نصف آسیب در موفقیت). با اسلات بالاتر، +1d6.",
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
    "description": "Ask a deity 1 question about an event in the next 7 days (25% cumulative fail chance per repeat before Long Rest).",
    "name_fa": "پیشگویی",
    "description_fa": "پرسیدن ۱ سوال درباره رویدادی در ۷ روز آینده؛ استفاده مجدد قبل از استراحت بلند ۲۵٪ احتمال خطای تجمعی دارد.",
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
    "yadollah_page": 408,
    "material_cost_gp": 25,
    "material_consumed": true
  },
  {
    "id": "divine-favor",
    "name": "Divine Favor",
    "description": "Until the spell ends, your weapon attacks deal +1d4 extra Radiant damage on hit.",
    "name_fa": "لطف الهی",
    "description_fa": "تا پایان اسپل، تمام حملات سلاح شما +1d4 آسیب Radiant اضافه وارد می‌کنند.",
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
    "roll_type": "utility",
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
    "description": "Chosen creatures in 30 ft. that hear you make a CHA save or suffer effects by HP: <=50 Deaf, <=40 +Blind, <=30 +Stun, <=20 instant kill (outsiders banished 24h).",
    "name_fa": "کلام الهی",
    "description_fa": "موجودات انتخابی در ۳۰ فوتی که شما را می‌شنوند CHA Save می‌ریزند؛ در شکست بر اساس HP: ≤50 ناشنوا، ≤40 نابینا+ناشنوا، ≤30 شوکه+نابینا+ناشنوا، ≤20 مرگ آنی (تبعید ۲۴ ساعته غیربومی‌ها).",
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
    "description": "Target Beast makes a WIS save (Adv if fighting) or is Charmed and telepathically controlled (repeat save on damage). Slots 5/6/7+ extend duration.",
    "name_fa": "سلطه بر جانور",
    "description_fa": "یک جانور باید WIS Save بریزد یا Charmed و از راه دور با تلپاتی تحت فرمان شما باشد (تکرار Save هنگام دمیج). با اسلات ۵/۶/۷+ مدت ۱۰ دقیقه/۱ ساعت/۸ ساعت.",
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
    "yadollah_page": 409,
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "dominate-monster",
    "name": "Dominate Monster",
    "description": "Any creature makes a WIS save (Adv if fighting) or is Charmed and telepathically controlled for 1 hour (repeat save on damage). Slot 9: 8 hours.",
    "name_fa": "سلطه بر هیولا",
    "description_fa": "هر موجودی باید WIS Save بریزد یا ۱ ساعت Charmed و از راه دور تحت فرمان شما باشد (تکرار Save هنگام دمیج). با اسلات ۹ مدت ۸ ساعت.",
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
    "yadollah_page": 410,
    "upcast_effect": "Longer duration at higher slots",
    "upcast_effect_fa": "افزایش مدت زمان در اسلات بالاتر"
  },
  {
    "id": "dominate-person",
    "name": "Dominate Person",
    "description": "Target Humanoid makes a WIS save (Adv if fighting) or is Charmed and telepathically controlled (repeat save on damage). Slots 6/7/8+ extend duration.",
    "name_fa": "سلطه بر انسان",
    "description_fa": "یک Humanoid باید WIS Save بریزد یا ۱ دقیقه Charmed و تحت فرمان شما باشد (تکرار Save هنگام دمیج). با اسلات ۶/۷/۸+ مدت ۱۰ دقیقه/۱ ساعت/۸ ساعت.",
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
    "yadollah_page": 410,
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "drawmijs-instant-summons",
    "name": "Drawmij’s Instant Summons",
    "description": "Mark an object (<=10 lb.) with a 1,000 gp sapphire; crush it as an Action to summon the item to hand (or learn who holds it).",
    "name_fa": "احضار فوری دراومیج",
    "description_fa": "شیء حداکثر ۱۰ پوندی را با یاقوت ۱۰۰۰ gp نشانه‌گذاری می‌کند؛ با خردکردن یاقوت (اکشن)، شیء فوراً در دستتان ظاهر می‌شود (اگر دست کسی باشد، مکانش لو می‌رود).",
    "level": 6,
    "school": "Conjuration",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Until dispelled",
    "duration_fa": "تا زمان باطل شدن",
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
    "yadollah_page": 411,
    "material_cost_gp": 1000,
    "material_consumed": false
  },
  {
    "id": "dream",
    "name": "Dream",
    "description": "Enter a sleeping creature's dream to converse or shape a nightmare (WIS save or no rest benefit + 3d6 Psychic damage).",
    "name_fa": "رؤیا",
    "description_fa": "ورود به رؤیای یک موجود در حال خواب برای گفتگو یا شکل‌دادن کابوس (WIS Save یا عدم بهره‌مندی از استراحت + 3d6 Psychic).",
    "level": 5,
    "school": "Illusion",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "description": "Minor nature effect: predict 24h weather, bloom a flower, create a harmless sensory cue, or light/snuff a small flame.",
    "name_fa": "جادوی دروئید",
    "description_fa": "ایجاد جلوه طبیعی بی‌ضرر: پیش‌بینی آب‌وهوای ۲۴ ساعته، شکفتن گل، بو/صدای کوتاه، یا روشن/خاموش کردن شعله کوچک.",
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
    "description": "100-ft. radius intense tremor (difficult terrain, Concentration saves, DEX save or Prone each turn), fissures, and 50 Bludgeoning/turn to structures.",
    "name_fa": "زمین‌لرزه",
    "description_fa": "شعاع ۱۰۰ فوت لرزش شدید (زمین دشوار، CON Save برای تمرکز، DEX Save یا Prone هر نوبت)، ایجاد شکاف و 50 Bludgeoning به سازه‌ها در هر نوبت.",
    "level": 8,
    "school": "Evocation",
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
    "save_ability": "DEX",
    "damage_dice": "5d6",
    "damage_type": "Bludgeoning",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 412,
    "aoe": {
      "shape": "sphere",
      "size_ft": 100
    }
  },
  {
    "id": "eldritch-blast",
    "name": "Eldritch Blast",
    "description": "Ranged spell attack for 1d10 Force damage. Fires 2/3/4 separate beams at levels 5/11/17.",
    "name_fa": "انفجار الدریچ",
    "description_fa": "Ranged Spell Attack برای 1d10 آسیب Force. تعداد پرتوها در لول ۵/۱۱/۱۷ به ۲/۳/۴ پرتو (هر کدام حمله جداگانه) می‌رسد.",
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
    "yadollah_page": 413,
    "cantrip_scaling": {
      "mode": "beams",
      "per_beam": "1d10",
      "tiers": {
        "1": 1,
        "5": 2,
        "11": 3,
        "17": 4
      }
    }
  },
  {
    "id": "elemental-weapon",
    "name": "Elemental Weapon",
    "description": "Turn a nonmagical weapon magical: +1 to hit and +1d4 chosen elemental damage (Acid/Cold/Fire/Lightning/Thunder). Slots 5-6 (+2/+2d4), 7+ (+3/+3d4).",
    "name_fa": "سلاح عنصری",
    "description_fa": "یک سلاح غیرجادویی را جادویی می‌کند: +1 به حمله و +1d4 آسیب عنصری انتخابی (Acid/Cold/Fire/Lightning/Thunder). با اسلات ۵–۶ (+2/+2d4)، با ۷+ (+3/+3d4).",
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
    "upcast_dice": null,
    "yadollah_page": 413,
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "enhance-ability",
    "name": "Enhance Ability",
    "description": "Touch grants 1 hour Advantage on checks with 1 chosen ability plus a bonus (e.g., 2d6 Temp HP for CON, 2x carrying for STR). Higher levels: +1 target per slot above 2nd.",
    "name_fa": "تقویت توانایی",
    "description_fa": "برای ۱ ساعت Advantage روی چک‌های یک توانایی انتخابی (همراه مزیت جانبی مثل +2d6 Temp HP برای CON یا ۲× حمل برای STR). با اسلات بالاتر از ۲، +1 هدف.",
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
    "yadollah_page": 414,
    "upcast_effect": "+1 target / slot level",
    "upcast_effect_fa": "+۱ هدف به‌ازای هر سطح بالاتر"
  },
  {
    "id": "enlarge-reduce",
    "name": "Enlarge/Reduce",
    "description": "Target creature/object (CON save if unwilling): double size/8x weight/STR Adv/+1d4 weapon dmg OR halve size/1/8 weight/STR Disadv/-1d4 dmg.",
    "name_fa": "بزرگ/کوچک‌سازی",
    "description_fa": "موجود یا شیء (مقاومت با CON Save): اندازه دو برابر/نصف، وزن ۸× یا ⅛، Advantage/Disadv در STR و ±1d4 آسیب سلاح.",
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
    "description": "Next weapon hit summons thorny vines; STR save (Large+ Adv) or Restrained and 1d6 Piercing/turn. Higher levels: +1d6 per slot above 1st.",
    "name_fa": "ضربه پیچک‌دار",
    "description_fa": "حمله سلاح بعدی پیچک خاردار می‌رویاند؛ STR Save (Large+ Adv دارد) یا Restrained و 1d6 Piercing شروع هر نوبت. با اسلات بالاتر، +1d6.",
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
    "description": "20-ft. square of grasping weeds (difficult terrain); creatures inside make a STR save or are Restrained (escape via Action STR check).",
    "name_fa": "درهم‌پیچیدن",
    "description_fa": "مربع ۲۰ فوتی گیاهان پیچنده (Difficult Terrain)؛ موجودات هنگام اجرا STR Save می‌ریزند یا Restrained می‌شوند (رهایی با اکشن STR Check).",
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
    "description": "Creatures in 60 ft. that hear you make a WIS save or have Disadv on Perception checks to notice anyone other than you.",
    "name_fa": "مسحورکردن",
    "description_fa": "موجودات شنوا در ۶۰ فوتی WIS Save می‌ریزند یا روی Perception برای دیدن غیر از شما Disadvantage می‌گیرند.",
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
    "description": "Step into the Border Ethereal for up to 8 hours, moving through solid objects and hidden from normal sight (60-ft. grey vision). Slots 8+: +3 allies per slot.",
    "name_fa": "اثیری‌شدن",
    "description_fa": "وارد مرز Ethereal Plane می‌شوید تا از اجسام مادی بگذرید و از دید عادی پنهان بمانید (تا ۶۰ فوت دید خاکستری). با اسلات ۸+ می‌توان تا ۳ همراه اضافه (به ازای هر سطح) برد.",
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
    "yadollah_page": 416,
    "upcast_effect": "Longer duration at higher slots",
    "upcast_effect_fa": "افزایش مدت زمان در اسلات بالاتر"
  },
  {
    "id": "evards-black-tentacles",
    "name": "Evard's Black Tentacles",
    "description": "20-ft. square of writhing tentacles (difficult terrain); entry/start of turn: DEX save or 3d6 Bludgeoning and Restrained (3d6/turn while held; Action STR/DEX check escapes).",
    "name_fa": "شاخک‌های سیاه ایوارد",
    "description_fa": "مربع ۲۰ فوتی شاخک‌های سیاه (زمین دشوار)؛ ورود یا شروع نوبت: DEX Save یا 3d6 Bludgeoning و Restrained (تکرار آسیب هر نوبت مهاربودن؛ رهایی با اکشن STR/DEX Check).",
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
    "description": "For up to 10 minutes, you can take the Dash action as a Bonus Action on each of your turns.",
    "name_fa": "عقب‌نشینی سریع",
    "description_fa": "تا ۱۰ دقیقه می‌توانید در هر نوبت از اکشن Dash به‌عنوان Bonus Action استفاده کنید.",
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
    "description": "Void-black eyes; target 1 creature within 60 ft. per Action (WIS save): Asleep (Unconscious), Panicked (Frightened, forced Dash flee), or Sickened (Disadv on attacks/checks).",
    "name_fa": "نگاه مرگ",
    "description_fa": "چشم‌هایتان تیره می‌شوند؛ در هر نوبت با اکشن یک موجود تا ۶۰ فوت را هدف بگیرید (WIS Save): خواب (Unconscious)، وحشت (Frightened و فرار با Dash)، یا بیماری (Disadv حمله/چک).",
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
    "description": "Convert raw materials into finished goods of the same material (up to 10-ft. cube, or 5-ft. for metal/stone; fine crafts require tool proficiency).",
    "name_fa": "ساخت‌وساز",
    "description_fa": "تبدیل مواد خام به شیء ساخته‌شده هم‌جنس (تا مکعب ۱۰ فوتی چوب/سنگ نرم یا ۵ فوتی فلز/سنگ؛ سلاح/زره/جواهر نیازمند مهارت ابزار مربوطه است).",
    "level": 4,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "10 minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "long",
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
    "yadollah_page": 418,
    "aoe": {
      "shape": "cube",
      "size_ft": 10
    }
  },
  {
    "id": "faerie-fire",
    "name": "Faerie Fire",
    "description": "20-ft. cube of glowing light; DEX save or outlined (10-ft. dim light), granting Advantage on attacks against targets and preventing invisibility.",
    "name_fa": "آتش پریان",
    "description_fa": "مکعب ۲۰ فوتی نورانی؛ DEX Save یا روشن‌شدن (نور کم ۱۰ فوتی)، Advantage حملات علیه اهداف و جلوگیری از نامرئی‌شدن.",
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
    "yadollah_page": 418,
    "aoe": {
      "shape": "cube",
      "size_ft": 20
    }
  },
  {
    "id": "false-life",
    "name": "False Life",
    "description": "Gain 1d4+4 Temp HP for 1 hour. Higher levels: +5 Temp HP per slot level above 1st.",
    "name_fa": "حیات دروغین",
    "description_fa": "1d4+4 جان موقت (Temp HP) برای ۱ ساعت می‌گیرید. با اسلات بالاتر، +5 جان موقت به ازای هر سطح.",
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
    "damage_type": "Temp HP",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 419,
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "fear",
    "name": "Fear",
    "description": "30-ft. cone; WIS save or drop held items and become Frightened, forced to Dash away (repeat save only when out of line of sight).",
    "name_fa": "وحشت",
    "description_fa": "مخروط ۳۰ فوتی؛ WIS Save یا رها کردن اشیاء دست و Frightened (فرار اجباری با Dash؛ تکرار Save در صورت نداشتن دید به شما).",
    "level": 3,
    "school": "Illusion",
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
    "yadollah_page": 419,
    "aoe": {
      "shape": "cone",
      "size_ft": 30
    }
  },
  {
    "id": "feather-fall",
    "name": "Feather Fall",
    "description": "Reaction when up to 5 falling creatures within 60 ft. drop: slow descent to 60 ft./round and prevent falling damage.",
    "name_fa": "سقوط پر",
    "description_fa": "با Reaction هنگام سقوط تا ۵ موجود در ۶۰ فوتی، سرعت سقوط را به ۶۰ فوت/دور می‌رساند و از آسیب سقوط جلوگیری می‌کند.",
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
    "description": "4d6 Psychic damage plus INT save; on fail, INT and CHA drop to 1 (no spells, magic items, speech, or language; repeat save every 30 days).",
    "name_fa": "خردکردن ذهن",
    "description_fa": "یک موجود باید 4d6 Psychic بخورد و INT Save بریزد؛ در شکست، INT و CHA برابر ۱ شده و امکان جادو، تکلم و استفاده از اشیاء جادویی قطع می‌شود (تکرار Save هر ۳۰ روز).",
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
    "description": "Touch a willing creature; for 1 hour it appears dead, is Blinded/Incapacitated/speed 0, and resists all damage except Psychic.",
    "name_fa": "تظاهر به مرگ",
    "description_fa": "موجود راضی لمس‌شده برای ۱ ساعت مرده به نظر می‌رسد، Blinded/Incapacitated/سرعت ۰ می‌شود و به تمام آسیب‌ها جز Psychic مقاومت دارد.",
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
    "description": "Summon a spirit (Celestial/Fey/Fiend) as a small animal familiar; telepathy within 100 ft., shared senses, deliver touch spells (cannot attack).",
    "name_fa": "احضار همدم",
    "description_fa": "روح خدمتکاری (Celestial/Fey/Fiend) به شکل حیوانی کوچک احضار می‌کند؛ ارتباط ذهنی تا ۱۰۰ فوت، اشتراک حواس و تحویل اسپل‌های لمسی (نمی‌تواند حمله کند).",
    "level": 1,
    "school": "Conjuration",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 hour",
    "casting_time_fa": "۱ ساعت",
    "action_type": "long",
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
    "yadollah_page": 420,
    "material_cost_gp": 10,
    "material_consumed": true
  },
  {
    "id": "find-steed",
    "name": "Find Steed",
    "description": "Summon a loyal Celestial/Fey/Fiend steed (min INT 6, 1-mile telepathy); self-only spells you cast while mounted also affect your steed.",
    "name_fa": "احضار مرکب",
    "description_fa": "مرکب وفاداری (Celestial/Fey/Fiend با هوش حداقل ۶ و ارتباط تله‌پاتی تا ۱ مایل) احضار می‌کند؛ اسپل‌های تک‌هدف روی خودتان روی مرکب هم اعمال می‌شوند.",
    "level": 2,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "10 minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "long",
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
    "description": "Know the shortest, most direct physical route to a specific fixed destination on the same plane for up to 1 day.",
    "name_fa": "یافتن مسیر",
    "description_fa": "کوتاه‌ترین و مستقیم‌ترین مسیر فیزیکی به یک مکان ثابت و شناخته‌شده در همان سطح هستی را تا ۱ روز نشان می‌دهد.",
    "level": 6,
    "school": "Divination",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 day",
    "duration_fa": "تمرکز، تا ۱ روز",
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
    "description": "Sense the presence and general nature of any trap within 120 ft. and line of sight (does not reveal exact locations).",
    "name_fa": "کشف تله",
    "description_fa": "حضور و ماهیت کلی هر تله در میدان دید تا ۱۲۰ فوت را حس می‌کند (مکان دقیق هر تله را مشخص نمی‌کند).",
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
    "description": "CON save or 7d8+30 Necrotic damage (half on save); slain Humanoids rise permanently as Zombies under your control.",
    "name_fa": "انگشت مرگ",
    "description_fa": "CON Save یا 7d8+30 آسیب Necrotic (نصف در موفقیت)؛ Humanoid کشته‌شده با این اسپل به عنوان Zombie تحت کنترل دائمی شما بلند می‌شود.",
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
    "description": "Ranged spell attack for 1d10 Fire damage, igniting unattended flammables. 2d10/3d10/4d10 at levels 5/11/17.",
    "name_fa": "آذرخش آتش",
    "description_fa": "Ranged Spell Attack برای 1d10 آسیب Fire و اشتعال اشیاء قابل‌سوختن بدون صاحب. در لول ۵/۱۱/۱۷: 2d10/3d10/4d10.",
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
    "upcast_dice": null,
    "yadollah_page": 423,
    "cantrip_scaling": {
      "mode": "dice",
      "tiers": {
        "1": "1d10",
        "5": "2d10",
        "11": "3d10",
        "17": "4d10"
      }
    }
  },
  {
    "id": "fire-shield",
    "name": "Fire Shield",
    "description": "10 min of Cold resistance (Warm Shield) or Fire resistance (Chill Shield); melee attackers within 5 ft. take 2d8 Fire or Cold damage.",
    "name_fa": "سپر آتش",
    "description_fa": "۱۰ دقیقه مقاومت Cold (سپر گرم) یا مقاومت Fire (سپر سرد)؛ حملات نزدیک در ۵ فوتی به مهاجم 2d8 Fire یا 2d8 Cold می‌زنند.",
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
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "2d8",
    "damage_type": "Fire/Cold",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 423
  },
  {
    "id": "fire-storm",
    "name": "Fire Storm",
    "description": "Arrange up to ten connected 10-ft. cubes; DEX save or 7d10 Fire damage (half on save), igniting objects (may spare plants).",
    "name_fa": "طوفان آتش",
    "description_fa": "تا ۱۰ مکعب ۱۰ فوتی متصل به هم؛ DEX Save یا 7d10 آسیب Fire (نصف در موفقیت) و اشتعال اشیاء (امکان مصون‌کردن گیاهان).",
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
    "yadollah_page": 423,
    "aoe": {
      "shape": "cube",
      "size_ft": 10
    }
  },
  {
    "id": "fireball",
    "name": "Fireball",
    "description": "20-ft. radius sphere explosion; DEX save or 8d6 Fire damage (half on save), igniting unattended flammables. Higher levels: +1d6 per slot above 3rd.",
    "name_fa": "گوی آتشین",
    "description_fa": "انفجار کره ۲۰ فوتی؛ DEX Save یا 8d6 آسیب Fire (نصف در موفقیت) و اشتعال اشیاء. با اسلات بالاتر از ۳، +1d6 به ازای هر سطح.",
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
    "yadollah_page": 424,
    "aoe": {
      "shape": "sphere",
      "size_ft": 20
    }
  },
  {
    "id": "flame-blade",
    "name": "Flame Blade",
    "description": "Evoke a fiery scimitar; Action makes a melee spell attack for 3d6 Fire damage (10-ft. bright/10-ft. dim light). +1d6 per 2 slot levels above 2nd.",
    "name_fa": "تیغ شعله",
    "description_fa": "شمشیری آتشی در دست می‌سازد؛ با اکشن Melee Spell Attack برای 3d6 آسیب Fire (نور شدید ۱۰ / کم ۱۰ فوت). با اسلات ۴/۶/۸، +1d6 به ازای هر ۲ سطح.",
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
    "description": "10-ft. radius, 40-ft. high vertical column; DEX save or 4d6 Fire + 4d6 Radiant damage (half on save). Higher levels: +1d6 Fire or Radiant per slot above 5th.",
    "name_fa": "ضربه شعله",
    "description_fa": "استوانه ۱۰ فوتی شعاع (ارتفاع ۴۰ فوت)؛ DEX Save یا 4d6 Fire + 4d6 Radiant (نصف در موفقیت). با اسلات بالاتر از ۵، +1d6 به یکی از دو نوع.",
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
    "damage_dice": "4d6+4d6",
    "damage_type": "Fire/Radiant",
    "add_spell_mod": false,
    "upcast_dice": "1d6",
    "yadollah_page": 424,
    "aoe": {
      "shape": "sphere",
      "size_ft": 10
    }
  },
  {
    "id": "flaming-sphere",
    "name": "Flaming Sphere",
    "description": "5-ft. sphere of fire; ending a turn within 5 ft. triggers a DEX save or 2d6 Fire damage (half on save). Bonus Action moves 30 ft./rams. Higher levels: +1d6 per slot above 2nd.",
    "name_fa": "گوی شعله‌ور",
    "description_fa": "کره ۵ فوتی آتش؛ پایان نوبت در ۵ فوتی: DEX Save یا 2d6 Fire (نصف در موفقیت). با بونس اکشن ۳۰ فوت حرکت کرده و کوبیده می‌شود. با اسلات بالاتر از ۲، +1d6.",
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
    "yadollah_page": 425,
    "aoe": {
      "shape": "sphere",
      "size_ft": 5
    }
  },
  {
    "id": "flesh-to-stone",
    "name": "Flesh to Stone",
    "description": "CON save or Restrained as flesh hardens; repeat each turn until 3 fails (Petrified; permanent after full minute) or 3 saves (ends).",
    "name_fa": "گوشت به سنگ",
    "description_fa": "موجود گوشتی باید CON Save بریزد؛ شکست: Restrained. با ۳ شکست Petrified (در ۱ دقیقه دائمی) و با ۳ موفقیت آزاد می‌شود.",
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
    "description": "Touch a willing creature to grant a 60-ft. flying speed for up to 10 minutes. Higher levels: +1 target per slot above 3rd.",
    "name_fa": "پرواز",
    "description_fa": "موجود راضی لمس‌شده برای ۱۰ دقیقه سرعت پرواز ۶۰ فوت می‌گیرد. با اسلات بالاتر از ۳، +1 هدف به ازای هر سطح.",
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
    "yadollah_page": 426,
    "upcast_effect": "+1 target / slot level",
    "upcast_effect_fa": "+۱ هدف به‌ازای هر سطح بالاتر"
  },
  {
    "id": "fog-cloud",
    "name": "Fog Cloud",
    "description": "20-ft. radius sphere of heavily obscured fog for up to 1 hour (or strong wind). Higher levels: +20 ft. radius per slot above 1st.",
    "name_fa": "ابر مه",
    "description_fa": "کره ۲۰ فوتی مه غلیظ (Heavily Obscured) تا ۱ ساعت (یا باد ۱۰ مایل/ساعت). با اسلات بالاتر، +20 فوت شعاع به ازای هر سطح.",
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
    "yadollah_page": 426,
    "aoe": {
      "shape": "sphere",
      "size_ft": 20
    },
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "forbiddance",
    "name": "Forbiddance",
    "description": "Ward up to 40,000 sq. ft. (30 ft. high) against teleport/planar travel; deals 5d10 Radiant or Necrotic damage to chosen outsider/undead types.",
    "name_fa": "تحریم",
    "description_fa": "فضای ۴۰ هزار فوت مربع تا ارتفاع ۳۰ فوت را در برابر تلپورت و سفر بُعدی می‌بندد و به انواع انتخابی (Celestial/Elemental/Fey/Fiend/Undead) در ورود/شروع نوبت 5d10 Radiant یا Necrotic می‌زند.",
    "level": 6,
    "school": "Abjuration",
    "ritual": true,
    "concentration": false,
    "casting_time": "10 minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "long",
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
    "damage_type": "Radiant/Necrotic",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 426,
    "material_cost_gp": 1000,
    "material_consumed": false
  },
  {
    "id": "forcecage",
    "name": "Forcecage",
    "description": "Create an immobile invisible cage (20-ft.) or solid box (10-ft.) blocking travel and magic (teleport escape requires CHA save; immune to Dispel Magic).",
    "name_fa": "قفس نیرو",
    "description_fa": "قفس میله‌ای ۲۰ فوتی یا جعبه بسته ۱۰ فوتی نامرئی که عبور فیزیکی/جادویی را می‌بندد (خروج با تلپورت نیازمند CHA Save است؛ با Dispel Magic از بین نمی‌رود).",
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
    "yadollah_page": 427,
    "material_cost_gp": 1500,
    "material_consumed": false
  },
  {
    "id": "foresight",
    "name": "Foresight",
    "description": "For 8 hours, target cannot be surprised, has Advantage on attacks, checks, and saves, and attacks against it have Disadvantage.",
    "name_fa": "آینده‌نگری",
    "description_fa": "برای ۸ ساعت هدف غافلگیر نمی‌شود، در Attack/Ability/Save دارای Advantage و حملات علیه او Disadvantage دارند.",
    "level": 9,
    "school": "Divination",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "description": "For 1 hour, difficult terrain, speed reduction, Paralyzed, Restrained, and underwater penalties are ignored; spend 5 ft. to escape nonmagical grapples/restraints.",
    "name_fa": "آزادی حرکت",
    "description_fa": "برای ۱ ساعت زمین دشوار، کاهش سرعت، Paralyzed، Restrained و پنالتی زیر آب بی‌اثرند؛ فرار از گلاویز/زنجیر غیرجادویی با ۵ فوت حرکت.",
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
    "description": "Gain Advantage on Charisma checks against one non-hostile creature for 1 minute; afterward it realizes magic was used and turns hostile.",
    "name_fa": "دوستان",
    "description_fa": "تا ۱ دقیقه در چک‌های Charisma علیه یک موجود غیرمتخاصم Advantage دارید؛ پس از پایان، هدف متوجه جادو شده و دشمن می‌شود.",
    "level": 0,
    "school": "Enchantment",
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
    "description": "Turn willing target into mist: 10-ft. fly speed, slip through cracks, nonmagical resistance, and Adv on STR/DEX/CON saves (no attacks/spells).",
    "name_fa": "شکل گازی",
    "description_fa": "هدف تبدیل به ابر مه می‌شود: پرواز ۱۰ فوتی، عبور از شکاف‌های ریز، مقاومت آسیب‌های غیرجادویی و Adv در STR/DEX/CON Save (بدون حمله یا اسپل).",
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
    "description": "Open a 5-to-20-ft. portal linking to another plane; naming a specific creature on that plane pulls it straight through.",
    "name_fa": "دروازه",
    "description_fa": "پورتال دایره‌ای ۵ تا ۲۰ فوت به سطح دیگر هستی می‌سازد و با بردن نام یک موجود در سطح دیگر می‌توان او را مستقیم به این سمت کشید.",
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
    "yadollah_page": 429,
    "material_cost_gp": 5000,
    "material_consumed": false
  },
  {
    "id": "geas",
    "name": "Geas",
    "description": "Target hears and understands you; WIS save or Charmed for 30 days, taking 5d10 Psychic (max 1/day) when disobeying. Slots 7-8 (1 yr), 9 (permanent).",
    "name_fa": "سوگند اجباری",
    "description_fa": "یک موجود شنوا و فهمنده WIS Save می‌ریزد یا ۳۰ روز Charmed شده و هر بار سرپیچی از دستور (حداکثر ۱ بار در روز) 5d10 Psychic می‌خورد. با اسلات ۷–۸ (۱ سال) و ۹ (تا باطل‌شدن).",
    "level": 5,
    "school": "Enchantment",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "yadollah_page": 429,
    "upcast_effect": "Longer duration at higher slots",
    "upcast_effect_fa": "افزایش مدت زمان در اسلات بالاتر"
  },
  {
    "id": "gentle-repose",
    "name": "Gentle Repose",
    "description": "Touched corpse resists decay, cannot become Undead, and doesn't count against raise-spell time limits for 10 days.",
    "name_fa": "آرامش ابدی",
    "description_fa": "جسد لمس‌شده ۱۰ روز نمی‌پوسد، به Undead تبدیل نمی‌شود و این روزها در مهلت زمانی اسپل‌های احیا (مثل Raise Dead) حساب نمی‌شوند.",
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
    "description": "Transform up to 10 centipedes, 5 wasps, 3 spiders, or 1 scorpion into obedient giant versions for up to 10 minutes.",
    "name_fa": "حشره غول‌پیکر",
    "description_fa": "تا ۱۰ هزارپا، ۵ زنبور، ۳ عنکبوت یا ۱ عقرب را تا ۱۰ دقیقه به نسخه Giant تحت فرمانتان تبدیل می‌کند.",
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
    "description": "For 1 hour, replace any Charisma check roll with 15, and truth-detecting magic indicates your words are truthful.",
    "name_fa": "چرب‌زبانی",
    "description_fa": "برای ۱ ساعت می‌توانید هر تاس Charisma Check را حداقل ۱۵ حساب کنید و جادوهای دروغ‌سنج شما را راستگو نشان می‌دهند.",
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
    "description": "10-ft. immobile barrier blocks spells of 5th level or lower cast from outside (even if upcast). Higher levels: blocks +1 spell level per slot above 6th.",
    "name_fa": "گوی آسیب‌ناپذیری",
    "description_fa": "سد ۱۰ فوتی دور شما که تمام اسپل‌های لول ۵ و پایین‌تر (حتی با Upcast) از بیرون را روی داخل خنثی می‌کند. با اسلات بالاتر از ۶، +1 سطح اسپل مسدودشده.",
    "level": 6,
    "school": "Abjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Self (10-ft.)",
    "range_fa": "خود (۱۰ فوت)",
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
    "yadollah_page": 431,
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "glyph-of-warding",
    "name": "Glyph of Warding",
    "description": "Inscribe a hidden trigger glyph: Explosive Runes (20-ft. sphere, DEX save or 5d8 elemental; +1d8/slot) or Spell Glyph storing a 3rd-level or lower spell.",
    "name_fa": "نشان نگهبان",
    "description_fa": "علامتی مخفی روی سطح/شیء حک می‌کند که با شرط دلخواه یکی از دو اثر را می‌زند: Explosive Runes (کره ۲۰ فوتی، DEX Save یا 5d8 عنصری؛ +1d8 با اسلات بالاتر) یا ذخیره یک اسپل لول ۳ و پایین‌تر.",
    "level": 3,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 hour",
    "casting_time_fa": "۱ ساعت",
    "action_type": "long",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Until dispelled",
    "duration_fa": "تا زمان باطل شدن",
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
    "damage_dice": "5d8",
    "damage_type": "Acid/Cold/Fire/Lightning/Thunder",
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 431,
    "material_cost_gp": 200,
    "material_consumed": true,
    "aoe": {
      "shape": "sphere",
      "size_ft": 20
    }
  },
  {
    "id": "goodberry",
    "name": "Goodberry",
    "description": "Conjure up to 10 berries (24h potency); Action eats 1 berry to restore 1 HP and provide a full day's nourishment.",
    "name_fa": "توت‌های جادویی",
    "description_fa": "تا ۱۰ توت تولید می‌کند (ماندگاری ۲۴ ساعت)؛ خوردن هر کدام (با اکشن) ۱ HP شفا می‌دهد و غذای یک روز را تأمین می‌کند.",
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
    "roll_type": "heal",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": "Healing",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 432,
    "fixed_heal": 1,
    "goodberry_count": 10
  },
  {
    "id": "grasping-vine",
    "name": "Grasping Vine",
    "description": "Conjure a vine; on cast and as a Bonus Action each turn, pull a target within 30 ft. 20 ft. closer (DEX save negates).",
    "name_fa": "تاک چنگ‌زن",
    "description_fa": "تاکی از زمین می‌رویاند؛ در اجرا و با بونس اکشن هر نوبت، هدفی در ۳۰ فوتی آن DEX Save می‌ریزد یا ۲۰ فوت به سمت تاک کشیده می‌شود.",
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
    "description": "10-ft. square of slick grease (difficult terrain); on cast, entry, or end of turn: DEX save or fall Prone.",
    "name_fa": "چربی",
    "description_fa": "مربع ۱۰ فوتی لیز (زمین دشوار)؛ ورود یا پایان نوبت: DEX Save یا افتادن به حالت Prone.",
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
    "description": "Target turns Invisible for up to 1 minute without breaking when attacking or casting spells.",
    "name_fa": "نامرئی‌شدن برتر",
    "description_fa": "تا ۱ دقیقه هدف نامرئی می‌شود و برخلاف Invisibility معمولی، با حمله کردن یا اسپل زدن باطل نمی‌شود.",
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
    "description": "End 1 level of Exhaustion, or remove Charmed, Petrified, a curse (including attunement), an ability score reduction, or max HP reduction.",
    "name_fa": "احیای برتر",
    "description_fa": "یک سطح Exhaustion یا یکی از اثرات Charmed، Petrified، نفرین (شامل Attunement)، کاهش توانایی یا کاهش Max HP را رفع می‌کند.",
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
    "yadollah_page": 433,
    "material_cost_gp": 100,
    "material_consumed": true
  },
  {
    "id": "guardian-of-faith",
    "name": "Guardian of Faith",
    "description": "Large spectral guardian lasts 8 hours; enemies entering within 10 ft. make a DEX save or take 20 Radiant (half on save). Vanishes after dealing 60 damage.",
    "name_fa": "نگهبان ایمان",
    "description_fa": "نگهبان شبح‌وار Large به مدت ۸ ساعت؛ دشمنانی که وارد ۱۰ فوتی آن شوند DEX Save می‌ریزند یا 20 Radiant می‌خورند (نصف در موفقیت). پس از ۶۰ آسیب ناپدید می‌شود.",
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
    "damage_dice": "20",
    "damage_type": "Radiant",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 433
  },
  {
    "id": "guards-and-wards",
    "name": "Guards and Wards",
    "description": "Protect up to 2,500 sq. ft. for 24 hours with hallway fog, arcane-locked doors, webbed stairs, and one additional magical trap/effect.",
    "name_fa": "نگهبانان و طلسم‌ها",
    "description_fa": "دژ/فضای تا ۲۵۰۰ فوت مربع را برای ۲۴ ساعت با مه، درهای قفل‌شده جادویی، تار عنکبوت پله‌ها و یک اثر جادویی انتخابی محافظت می‌کند.",
    "level": 6,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "10 minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "long",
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
    "yadollah_page": 434,
    "material_cost_gp": 10,
    "material_consumed": false
  },
  {
    "id": "guidance",
    "name": "Guidance",
    "description": "Touch a willing creature; once before spell ends, add 1d4 to one ability check of its choice.",
    "name_fa": "راهنمایی",
    "description_fa": "یک موجود راضی لمس‌شده قبل از پایان اسپل می‌تواند 1d4 به یک Ability Check انتخابی خود اضافه کند.",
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
    "description": "Ranged spell attack for 4d6 Radiant damage; next attack against the target before your next turn has Advantage. Higher levels: +1d6 per slot above 1st.",
    "name_fa": "تیر راهنما",
    "description_fa": "Ranged Spell Attack برای 4d6 آسیب Radiant؛ حمله بعدی علیه هدف تا پایان نوبت بعدی شما Advantage دارد. با اسلات بالاتر، +1d6.",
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
    "description": "60-by-10-ft. line of strong wind; start of turn: STR save or pushed 15 ft.; moving toward you costs double. Redirect with Bonus Action.",
    "name_fa": "وزش باد",
    "description_fa": "خط ۶۰×۱۰ فوتی باد شدید؛ شروع نوبت: STR Save یا ۱۵ فوت عقب‌راندن. حرکت مخالف جهت دو برابر هزینه دارد. جهت با بونس اکشن عوض می‌شود.",
    "level": 2,
    "school": "Evocation",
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
    "yadollah_page": 435,
    "aoe": {
      "shape": "line",
      "size_ft": 10
    }
  },
  {
    "id": "hail-of-thorns",
    "name": "Hail of Thorns",
    "description": "Next ranged weapon hit bursts thorns in a 5-ft. radius; DEX save or 1d10 Piercing damage (half on save). Higher levels: +1d10 (max 6d10).",
    "name_fa": "تگرگ خار",
    "description_fa": "حمله دوربرد بعدی با سلاح در شعاع ۵ فوتی هدف خار منفجر می‌کند؛ DEX Save یا 1d10 Piercing (نصف در موفقیت). با اسلات بالاتر، +1d10 (تا سقف 6d10).",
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
    "yadollah_page": 435,
    "aoe": {
      "shape": "sphere",
      "size_ft": 5
    }
  },
  {
    "id": "hallow",
    "name": "Hallow",
    "description": "Ward a 60-ft. radius against chosen outsider/undead types and attach a lasting effect (courage, darkness, silence, energy resistance/vulnerability, etc.).",
    "name_fa": "تقدیس",
    "description_fa": "شعاع ۶۰ فوتی را در برابر Celestial/Elemental/Fey/Fiend/Undead می‌بندد و یک اثر دائمی (مثل شجاعت، تاریکی، سکوت یا مقاومت/آسیب‌پذیری انرژی) اعمال می‌کند.",
    "level": 5,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "24 hours",
    "casting_time_fa": "۲۴ ساعت",
    "action_type": "long",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Until dispelled",
    "duration_fa": "تا زمان باطل شدن",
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
    "yadollah_page": 436,
    "material_cost_gp": 1000,
    "material_consumed": true,
    "aoe": {
      "shape": "sphere",
      "size_ft": 60
    }
  },
  {
    "id": "hallucinatory-terrain",
    "name": "Hallucinatory Terrain",
    "description": "Make natural terrain in a 150-ft. cube look, sound, and smell like another natural terrain for 24 hours (touch/Investigation vs Save DC).",
    "name_fa": "زمین توهمی",
    "description_fa": "مکعب ۱۵۰ فوتی زمین طبیعی را از نظر ظاهر، صدا و بو شبیه نوع دیگری از طبیعت می‌کند (بررسی لمسی یا Investigation در برابر Save DC).",
    "level": 4,
    "school": "Illusion",
    "ritual": false,
    "concentration": false,
    "casting_time": "10 minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "long",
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
    "yadollah_page": 437,
    "aoe": {
      "shape": "cube",
      "size_ft": 150
    }
  },
  {
    "id": "harm",
    "name": "Harm",
    "description": "CON save or 14d6 Necrotic damage (half on save; cannot drop HP below 1). On fail, max HP drops by damage taken for 1 hour.",
    "name_fa": "آسیب",
    "description_fa": "CON Save یا 14d6 آسیب Necrotic (نصف در موفقیت؛ جان هدف زیر ۱ نمی‌آید). در شکست، Max HP برای ۱ ساعت به اندازه آسیب کم می‌شود.",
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
    "description": "Double target's speed, +2 AC, Adv on DEX saves, and 1 extra Action (single Attack, Dash, Disengage, Hide, or Use Object). Lethargic 1 turn when it ends.",
    "name_fa": "شتاب",
    "description_fa": "برای ۱ دقیقه سرعت هدف دو برابر، +2 AC، Advantage در DEX Save و یک اکشن اضافه (تک‌حمله/Dash/Disengage/Hide/Use Object) می‌گیرد. پس از پایان ۱ نوبت بی‌حرکت می‌شود.",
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
    "roll_type": "utility",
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
    "description": "Non-Undead/Construct target regains 70 HP and ends Blinded, Deafened, and diseases. Higher levels: +10 HP per slot level above 6th.",
    "name_fa": "شفای کامل",
    "description_fa": "موجودی غیر از Undead/Construct فوراً 70 HP بازیابی می‌کند و Blinded، Deafened و بیماری‌هایش پایان می‌یابند. با اسلات بالاتر از ۶، +10 HP به ازای هر سطح.",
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
    "yadollah_page": 438,
    "fixed_heal": 70,
    "upcast_fixed_heal": 10
  },
  {
    "id": "healing-word",
    "name": "Healing Word",
    "description": "Bonus Action: visible creature within 60 ft. (no Undead/Constructs) regains 1d4 + spellcasting modifier HP. Higher levels: +1d4 per slot above 1st.",
    "name_fa": "کلمه شفا",
    "description_fa": "با بونس اکشن، موجود قابل‌رؤیت در ۶۰ فوتی (غیر از Undead/Construct) مقدار 1d4 + مادیفایر جادوگری HP بازیابی می‌کند. با اسلات بالاتر، +1d4.",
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
    "description": "Heat a metal object red-hot; contact deals 2d8 Fire damage (repeat with Bonus Action) and forces CON save to drop or suffer Disadv. Higher levels: +1d8 per slot above 2nd.",
    "name_fa": "داغ‌کردن فلز",
    "description_fa": "شیء فلزی (سلاح/زره) را سرخ می‌کند؛ تماس: 2d8 Fire (تکرار با بونس اکشن) و CON Save یا انداختن شیء / Disadv حمله و چک. با اسلات بالاتر از ۲، +1d8.",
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
    "description": "Reaction when damaged by a visible creature within 60 ft.: DEX save or 2d10 Fire damage (half on save). Higher levels: +1d10 per slot above 1st.",
    "name_fa": "انتقام جهنمی",
    "description_fa": "با Reaction پس از آسیب دیدن از موجود قابل‌رؤیت در ۶۰ فوتی: DEX Save یا 2d10 Fire (نصف در موفقیت). با اسلات بالاتر، +1d10.",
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
    "name": "Heroes’ Feast",
    "description": "Feast for up to 12 creatures (24h): cures disease/poison, immunity to Poison & Frightened, Adv on WIS saves, and +2d10 max & current HP.",
    "name_fa": "ضیافت قهرمانان",
    "description_fa": "غذا برای تا ۱۲ نفر؛ ۲۴ ساعت درمان بیماری و سم، مصونیت Poison و Frightened، Adv در WIS Save، و +2d10 به Max و Current HP.",
    "level": 6,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "10 minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "long",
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
    "damage_dice": "2d10",
    "damage_type": "Max HP",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 439,
    "material_cost_gp": 1000,
    "material_consumed": true
  },
  {
    "id": "heroism",
    "name": "Heroism",
    "description": "Touched willing creature is immune to Frightened and gains Temp HP equal to your spellcasting modifier each turn. Higher levels: +1 target per slot above 1st.",
    "name_fa": "قهرمانی",
    "description_fa": "موجود لمس‌شده در برابر Frightened مصون است و شروع هر نوبت Temp HP برابر مادیفایر جادوگری شما می‌گیرد. با اسلات بالاتر، +1 هدف.",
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
    "yadollah_page": 439,
    "upcast_effect": "+1 target / slot level",
    "upcast_effect_fa": "+۱ هدف به‌ازای هر سطح بالاتر"
  },
  {
    "id": "hex",
    "name": "Hex",
    "description": "Curse a target: your attacks deal +1d6 Necrotic and target has Disadv on checks with 1 chosen ability (transfer via Bonus Action at 0 HP). Slots 3-4 (8h), 5+ (24h).",
    "name_fa": "نفرین هگز",
    "description_fa": "موجودی نفرین می‌شود؛ حملات شما +1d6 Necrotic می‌زنند و هدف در Ability Checkهای یک توانایی انتخابی Disadv دارد (انتقال با بونس اکشن پس از مرگ هدف). با اسلات ۳–۴ (۸ ساعت) و ۵+ (۲۴ ساعت).",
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
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": "1d6",
    "damage_type": "Necrotic",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 440,
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "hold-monster",
    "name": "Hold Monster",
    "description": "Any creature (except Undead) makes a WIS save or is Paralyzed (repeat save at end of each turn). Higher levels: +1 target per slot above 5th.",
    "name_fa": "نگه‌داشتن هیولا",
    "description_fa": "هر موجودی (جز Undead) باید WIS Save بریزد یا Paralyzed شود (تکرار Save پایان هر نوبت). با اسلات بالاتر از ۵، +1 هدف.",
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
    "yadollah_page": 440,
    "upcast_effect": "+1 target / slot level",
    "upcast_effect_fa": "+۱ هدف به‌ازای هر سطح بالاتر"
  },
  {
    "id": "hold-person",
    "name": "Hold Person",
    "description": "Target Humanoid makes a WIS save or is Paralyzed (repeat save at end of each turn). Higher levels: +1 target per slot above 2nd.",
    "name_fa": "نگه‌داشتن انسان",
    "description_fa": "یک Humanoid باید WIS Save بریزد یا Paralyzed شود (تکرار Save پایان هر نوبت). با اسلات بالاتر از ۲، +1 هدف.",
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
    "yadollah_page": 440,
    "upcast_effect": "+1 target / slot level",
    "upcast_effect_fa": "+۱ هدف به‌ازای هر سطح بالاتر"
  },
  {
    "id": "holy-aura",
    "name": "Holy Aura",
    "description": "30-ft. aura for chosen allies: Adv on all saves, Disadv on attacks against them, and Fiends/Undead hitting in melee must pass CON save or be Blinded.",
    "name_fa": "هاله مقدس",
    "description_fa": "هاله ۳۰ فوتی برای یاران انتخابی: Adv روی تمام Saveها، Disadv حملات دشمن، و کورشدن Fiend/Undead در صورت برخورد نزدیک (CON Save).",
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
    "yadollah_page": 441,
    "material_cost_gp": 1000,
    "material_consumed": false
  },
  {
    "id": "hunger-of-hadar",
    "name": "Hunger of Hadar",
    "description": "20-ft. radius sphere of freezing void (blinded inside, difficult terrain); start of turn: 2d6 Cold; end of turn: DEX save or 2d6 Acid.",
    "name_fa": "گرسنگی هادار",
    "description_fa": "کره ۲۰ فوتی تاریکی سرد مطلق (نابینایی کامل، زمین دشوار)؛ شروع نوبت: 2d6 Cold؛ پایان نوبت: DEX Save یا 2d6 Acid.",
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
    "damage_type": "Cold/Acid",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 441,
    "aoe": {
      "shape": "sphere",
      "size_ft": 20
    }
  },
  {
    "id": "hunters-mark",
    "name": "Hunter’s Mark",
    "description": "Mark quarry: your weapon attacks deal +1d6 extra damage and Adv on Perception/Survival to track (transfer via Bonus Action). Slots 3-4 (8h), 5+ (24h).",
    "name_fa": "نشان شکارچی",
    "description_fa": "شکاری را علامت می‌زنید؛ حملات سلاح شما +1d6 آسیب اضافه می‌زنند و Adv روی Perception/Survival برای ردگیری دارید (انتقال با بونس اکشن). با اسلات ۳–۴ (۸ ساعت) و ۵+ (۲۴ ساعت).",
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
    "damage_dice": "1d6",
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 441,
    "upcast_effect": "Scales targets/power at higher slots",
    "upcast_effect_fa": "افزایش تعداد یا قدرت در اسلات بالاتر"
  },
  {
    "id": "hypnotic-pattern",
    "name": "Hypnotic Pattern",
    "description": "30-ft. cube; creatures seeing the pattern make a WIS save or become Charmed, Incapacitated, and speed 0 (ends on damage or shaking).",
    "name_fa": "الگوی هیپنوتیزم",
    "description_fa": "مکعب ۳۰ فوتی؛ موجوداتی که الگو را می‌بینند WIS Save می‌ریزند یا Charmed، Incapacitated و سرعت ۰ می‌شوند (با آسیب یا تکان‌دادن باطل می‌شود).",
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
    "yadollah_page": 442,
    "aoe": {
      "shape": "cube",
      "size_ft": 30
    }
  },
  {
    "id": "ice-storm",
    "name": "Ice Storm",
    "description": "20-ft. radius, 40-ft. high cylinder; DEX save or 2d8 Bludgeoning + 4d6 Cold (half on save); difficult terrain until next turn. Higher levels: +1d8 Bludgeoning per slot above 4th.",
    "name_fa": "طوفان یخ",
    "description_fa": "استوانه ۲۰ فوتی شعاع (ارتفاع ۴۰ فوت)؛ DEX Save یا 2d8 Bludgeoning + 4d6 Cold (نصف در موفقیت) و زمین دشوار تا پایان نوبت بعدی. با اسلات بالاتر از ۴، +1d8 Bludgeoning.",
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
    "damage_dice": "2d8+4d6",
    "damage_type": "Bludgeoning/Cold",
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 442,
    "aoe": {
      "shape": "sphere",
      "size_ft": 20
    }
  },
  {
    "id": "identify",
    "name": "Identify",
    "description": "Learn a magic item's properties, attunement requirement, charges, and affecting spells (or active spells on a touched creature).",
    "name_fa": "شناسایی",
    "description_fa": "خواص، نیاز به Attunement، شارژها و اسپل‌های مؤثر روی یک شیء جادویی (یا اسپل‌های فعال روی یک موجود) را مشخص می‌کند.",
    "level": 1,
    "school": "Divination",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "yadollah_page": 442,
    "material_cost_gp": 100,
    "material_consumed": false
  },
  {
    "id": "illusory-script",
    "name": "Illusory Script",
    "description": "Write text readable only to designated creatures for 10 days; others see gibberish or a cover message.",
    "name_fa": "نوشته توهمی",
    "description_fa": "متنی روی کاغذ/پوست را به مدت ۱۰ روز فقط برای افراد مجاز خوانا و برای دیگران نامفهوم یا دارای پیام جایگزین می‌کند.",
    "level": 1,
    "school": "Illusion",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "yadollah_page": 443,
    "material_cost_gp": 10,
    "material_consumed": true
  },
  {
    "id": "imprisonment",
    "name": "Imprisonment",
    "description": "WIS save or trap target via Burial, Chaining, Hedged Prison, Minimus Containment, or Slumber until dispelled by 9th-level Dispel Magic.",
    "name_fa": "حبس ابدی",
    "description_fa": "یک موجود باید WIS Save بریزد یا با یکی از ۵ روش (دفن، زنجیر، پرچین، تنگنا، خواب) تا زمان ابطال با Dispel Magic لول ۹ زندانی شود.",
    "level": 9,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Until dispelled",
    "duration_fa": "تا زمان باطل شدن",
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
    "yadollah_page": 443,
    "material_cost_gp": 500,
    "material_consumed": false
  },
  {
    "id": "incendiary-cloud",
    "name": "Incendiary Cloud",
    "description": "20-ft. radius heavily obscured cloud of smoke and embers (moves 10 ft./turn); DEX save or 10d8 Fire damage (half on save).",
    "name_fa": "ابر آتشین",
    "description_fa": "کره ۲۰ فوتی دود و آتش (Heavily Obscured) که در هر نوبت ۱۰ فوت حرکت می‌کند؛ DEX Save یا 10d8 Fire (نصف در موفقیت).",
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
    "yadollah_page": 444,
    "aoe": {
      "shape": "sphere",
      "size_ft": 20
    }
  },
  {
    "id": "inflict-wounds",
    "name": "Inflict Wounds",
    "description": "Melee spell attack for 3d10 Necrotic damage. Higher levels: +1d10 per slot level above 1st.",
    "name_fa": "واردکردن زخم",
    "description_fa": "Melee Spell Attack برای 3d10 آسیب Necrotic. با اسلات بالاتر، +1d10 به ازای هر سطح.",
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
    "description": "20-ft. radius locust swarm (lightly obscured, difficult terrain); cast/entry/end of turn: CON save or 4d10 Piercing (half on save). Higher levels: +1d10 per slot above 5th.",
    "name_fa": "طاعون حشرات",
    "description_fa": "کره ۲۰ فوتی ملخ‌های گزنده (Lightly Obscured و زمین دشوار)؛ ورود یا پایان نوبت: CON Save یا 4d10 Piercing (نصف در موفقیت). با اسلات بالاتر از ۵، +1d10.",
    "level": 5,
    "school": "Conjuration",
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
    "yadollah_page": 445,
    "aoe": {
      "shape": "sphere",
      "size_ft": 20
    }
  },
  {
    "id": "invisibility",
    "name": "Invisibility",
    "description": "Touch target turns Invisible until it attacks or casts a spell (up to 1 hour). Higher levels: +1 target per slot above 2nd.",
    "name_fa": "نامرئی‌شدن",
    "description_fa": "موجود لمس‌شده نامرئی می‌شود؛ با حمله کردن یا اسپل زدن پایان می‌یابد. با اسلات بالاتر از ۲، +1 هدف به ازای هر سطح.",
    "level": 2,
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
      "S",
      "M"
    ],
    "duration": "Concentration, up to 1 hour",
    "duration_fa": "تمرکز، تا ۱ ساعت",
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
    "yadollah_page": 445,
    "upcast_effect": "+1 target / slot level",
    "upcast_effect_fa": "+۱ هدف به‌ازای هر سطح بالاتر"
  },
  {
    "id": "jump",
    "name": "Jump",
    "description": "Touched creature's jump distance is tripled for 1 minute.",
    "name_fa": "پرش",
    "description_fa": "فاصله پرش موجود لمس‌شده به مدت ۱ دقیقه سه برابر می‌شود.",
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
    "description": "Unlock 1 mundane lock or suppress Arcane Lock for 10 minutes; creates a loud knock audible up to 300 ft.",
    "name_fa": "بازکردن قفل",
    "description_fa": "یک قفل معمولی را باز یا Arcane Lock را ۱۰ دقیقه خاموش می‌کند؛ صدای کوبیدن بلندی تا ۳۰۰ فوت پخش می‌شود.",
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
    "description": "Recall important legends and lore about a storied person, place, or object.",
    "name_fa": "دانش افسانه‌ها",
    "description_fa": "روایت‌ها و افسانه‌های مهم درباره یک شخص، مکان یا شیء افسانه‌ای را به ذهن می‌آورد.",
    "level": 5,
    "school": "Divination",
    "ritual": false,
    "concentration": false,
    "casting_time": "10 minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "long",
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
    "yadollah_page": 446,
    "material_cost_gp": 450,
    "material_consumed": true
  },
  {
    "id": "leomunds-secret-chest",
    "name": "Leomund’s Secret Chest",
    "description": "Hide a masterwork chest (3x2x2 ft.) and contents on the Ethereal Plane; summon or stow via its miniature replica.",
    "name_fa": "صندوق مخفی لئوموند",
    "description_fa": "صندوقی نفیس (۳×۲×۲ فوت) را با ماکت کوچکش در Ethereal Plane پنهان و با اکشن احضار یا ارسال می‌کند.",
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
    "yadollah_page": 447,
    "material_cost_gp": 5050,
    "material_consumed": false
  },
  {
    "id": "leomunds-tiny-hut",
    "name": "Leomund’s Tiny Hut",
    "description": "10-ft. radius immobile dome (opaque outside/transparent inside, comfortable climate, blocks foes & spells) for you and up to 9 creatures for 8 hours.",
    "name_fa": "کلبه کوچک لئوموند",
    "description_fa": "گنبد نیرویی ۱۰ فوتی (غیرقابل‌نفوذ از بیرون، مات از بیرون/شفاف از داخل، دمای مطبوع) برای شما و تا ۹ موجود دیگر به مدت ۸ ساعت.",
    "level": 3,
    "school": "Evocation",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
    "range": "Self (10-ft.)",
    "range_fa": "خود (۱۰ فوت)",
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
    "yadollah_page": 447,
    "aoe": {
      "shape": "sphere",
      "size_ft": 10
    }
  },
  {
    "id": "lesser-restoration",
    "name": "Lesser Restoration",
    "description": "Touch a creature to end 1 disease or condition: Blinded, Deafened, Paralyzed, or Poisoned.",
    "name_fa": "احیای کوچک",
    "description_fa": "یک بیماری یا یکی از شرایط Blinded، Deafened، Paralyzed یا Poisoned را از موجود لمس‌شده رفع می‌کند.",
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
    "description": "Lift a creature or object up to 500 lb. (CON save if unwilling) up to 20 ft. and suspend it; move vertically up to 20 ft. per Action.",
    "name_fa": "شناوری",
    "description_fa": "موجود یا شیء تا ۵۰۰ پوند (مقاومت با CON Save) تا ۲۰ فوت بالا رفته و معلق می‌ماند؛ حرکت عمودی تا ۲۰ فوت با اکشن.",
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
    "description": "Touch an object (<=10 ft.) to shed 20-ft. bright and 20-ft. dim light for 1 hour (hostile-held item gets a DEX save).",
    "name_fa": "نور",
    "description_fa": "شیء لمس‌شده (حداکثر ۱۰ فوت) تا ۱ ساعت ۲۰ فوت نور شدید + ۲۰ فوت نور کم می‌تاباند (روی شیء دشمن: DEX Save).",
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
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 448
  },
  {
    "id": "lightning-arrow",
    "name": "Lightning Arrow",
    "description": "Next ranged weapon attack becomes lightning: 4d8 Lightning to target (half on miss), plus creatures within 10 ft. DEX save or 2d8 (half on save). Higher levels: +1d8.",
    "name_fa": "تیر صاعقه",
    "description_fa": "حمله دوربرد بعدی با سلاح تبدیل به صاعقه می‌شود: 4d8 Lightning به هدف (نصف در خطا) و DEX Save برای اطرافیان ۱۰ فوتی یا 2d8 Lightning (نصف در موفقیت). با اسلات بالاتر از ۳، +1d8.",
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
    "description": "100-by-5-ft. line of lightning; DEX save or 8d6 Lightning damage (half on save), igniting unattended flammables. Higher levels: +1d6 per slot above 3rd.",
    "name_fa": "آذرخش",
    "description_fa": "خط ۱۰۰×۵ فوتی صاعقه؛ DEX Save یا 8d6 Lightning (نصف در موفقیت) و اشتعال اشیاء. با اسلات بالاتر از ۳، +1d6.",
    "level": 3,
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
    "yadollah_page": 449,
    "aoe": {
      "shape": "line",
      "size_ft": 5
    }
  },
  {
    "id": "locate-animals-or-plants",
    "name": "Locate Animals or Plants",
    "description": "Sense the direction and distance to the closest specified Beast or Plant kind within 5 miles.",
    "name_fa": "یافتن حیوان یا گیاه",
    "description_fa": "جهت و فاصله نزدیک‌ترین نمونه یک نوع جانور یا گیاه در شعاع ۵ مایل را مشخص می‌کند.",
    "level": 2,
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
    "description": "Sense direction and movement of a known creature (or nearest of its kind seen within 30 ft.) up to 1,000 ft. (blocked by 10-ft. running water).",
    "name_fa": "یافتن موجود",
    "description_fa": "جهت حرکت و مکان موجودی شناخته‌شده (یا نزدیک‌ترین هم‌نوع در ۳۰ فوتی دیده شده) تا ۱۰۰۰ فوت را نشان می‌دهد (سد آب جاری ۱۰ فوتی مانع است).",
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
    "description": "Sense direction and location of a familiar object or nearest of a type within 1,000 ft. (blocked by lead).",
    "name_fa": "یافتن شیء",
    "description_fa": "جهت و مکان شیء آشنا یا نزدیک‌ترین نمونه یک دسته شیء را تا ۱۰۰۰ فوت مشخص می‌کند (سد سربی مانع است).",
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
    "description": "Increase a touched creature's speed by +10 ft. for 1 hour. Higher levels: +1 target per slot above 1st.",
    "name_fa": "گام بلند",
    "description_fa": "سرعت موجود لمس‌شده برای ۱ ساعت +10 فوت افزایش می‌یابد. با اسلات بالاتر، +1 هدف.",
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
    "yadollah_page": 450,
    "upcast_effect": "+1 target / slot level",
    "upcast_effect_fa": "+۱ هدف به‌ازای هر سطح بالاتر"
  },
  {
    "id": "mage-armor",
    "name": "Mage Armor",
    "description": "Touch an unarmored willing creature; its base AC becomes 13 + DEX modifier for 8 hours.",
    "name_fa": "زره جادوگر",
    "description_fa": "برای موجود بدون زره لمس‌شده، AC پایه به مدت ۸ ساعت برابر 13 + DEX Modifier می‌شود.",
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
    "description": "Spectral floating hand in 30 ft. manipulates objects up to 10 lb., opens doors, or retrieves items (cannot attack or activate magic items).",
    "name_fa": "دست جادوگر",
    "description_fa": "دست نامرئی/روحی در ۳۰ فوتی برای جابه‌جایی اشیاء تا ۱۰ پوند، بازکردن درها و ظرف‌ها (بدون حمله یا فعال‌کردن شیء جادویی).",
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
    "description": "10-ft. radius, 20-ft. tall cylinder wards against chosen Celestials, Elementals, Fey, Fiends, or Undead (can reverse to trap inside). Higher levels: +1 hour per slot above 3rd.",
    "name_fa": "دایره جادویی",
    "description_fa": "استوانه ۱۰ فوتی شعاع (ارتفاع ۲۰ فوت) علیه نوع انتخابی (Celestial/Elemental/Fey/Fiend/Undead): منع ورود/خروج، Disadv حمله و مصونیت از Charmed/Frightened/Possessed. با اسلات بالاتر از ۳، +1 ساعت.",
    "level": 3,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "yadollah_page": 451,
    "aoe": {
      "shape": "sphere",
      "size_ft": 10
    },
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "magic-jar",
    "name": "Magic Jar",
    "description": "Transfer your soul into a 500 gp vessel to attempt possessing Humanoids within 100 ft. (CHA save).",
    "name_fa": "کوزه جادو",
    "description_fa": "روحتان را در ظرفی ۵۰۰ gp نگه می‌دارید تا بدن شبه‌انسان‌ها را در ۱۰۰ فوتی تصرف کنید (CHA Save).",
    "level": 6,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
    "range": "Self",
    "range_fa": "خود",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Until dispelled",
    "duration_fa": "تا زمان باطل شدن",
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
    "yadollah_page": 452,
    "material_cost_gp": 500,
    "material_consumed": false
  },
  {
    "id": "magic-missile",
    "name": "Magic Missile",
    "description": "Create 3 glowing darts that automatically hit chosen targets within 120 ft. for 1d4+1 Force damage each (no AC/save). Higher levels: +1 dart per slot above 1st.",
    "name_fa": "تیر جادویی",
    "description_fa": "۳ دارت درخشان ایجاد می‌کند که خودکار به هدف‌های انتخابی در ۱۲۰ فوتی می‌خورند؛ هر دارت 1d4+1 آسیب Force می‌زند (بدون AC یا Save). با اسلات بالاتر، +1 دارت به ازای هر سطح.",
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
    "yadollah_page": 452,
    "dart_count": 3,
    "upcast_darts": 1
  },
  {
    "id": "magic-mouth",
    "name": "Magic Mouth",
    "description": "Implant a 25-word message in an object triggered by a visual/audible condition within 30 ft., spoken in your voice.",
    "name_fa": "دهان جادویی",
    "description_fa": "روی شیء یک پیام ۲۵ کلمه‌ای قرار می‌دهد تا با یک شرط دیداری/شنیداری در ۳۰ فوتی با صدای شما پخش شود.",
    "level": 2,
    "school": "Illusion",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
    "range": "30 ft.",
    "range_fa": "۳۰ فوت",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Until dispelled",
    "duration_fa": "تا زمان باطل شدن",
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
    "yadollah_page": 453,
    "material_cost_gp": 10,
    "material_consumed": true
  },
  {
    "id": "magic-weapon",
    "name": "Magic Weapon",
    "description": "Turn a nonmagical weapon magical for up to 1 hour (+1 atk/dmg; +2 at slots 4-5, +3 at slots 6+).",
    "name_fa": "سلاح جادویی",
    "description_fa": "سلاح غیرجادویی لمس‌شده را تا ۱ ساعت به سلاح جادویی +1 (+2 با اسلات ۴–۵، +3 با اسلات ۶+) تبدیل می‌کند.",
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
    "yadollah_page": 453,
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "major-image",
    "name": "Major Image",
    "description": "Create a 20-ft. cube illusion with sound, smell, and temperature (Investigation vs Save DC). Slot 6+: permanent without Concentration.",
    "name_fa": "تصویر بزرگ",
    "description_fa": "توهم سه‌بعدی با صدا، بو و دما تا مکعب ۲۰ فوتی (تشخیص با Investigation در برابر Save DC). با اسلات ۶+ دائمی و بدون نیاز به تمرکز.",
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
    "yadollah_page": 453,
    "aoe": {
      "shape": "cube",
      "size_ft": 20
    },
    "upcast_effect": "Longer duration at higher slots",
    "upcast_effect_fa": "افزایش مدت زمان در اسلات بالاتر"
  },
  {
    "id": "mass-cure-wounds",
    "name": "Mass Cure Wounds",
    "description": "Up to 6 creatures in a 30-ft. sphere regain 3d8 + spellcasting modifier HP. Higher levels: +1d8 per slot above 5th.",
    "name_fa": "درمان گروهی زخم‌ها",
    "description_fa": "تا ۶ موجود در کره ۳۰ فوتی مقدار 3d8 + مادیفایر جادوگری HP بازیابی می‌کنند. با اسلات بالاتر از ۵، +1d8.",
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
    "add_spell_mod": true,
    "upcast_dice": "1d8",
    "yadollah_page": 454,
    "aoe": {
      "shape": "sphere",
      "size_ft": 30
    }
  },
  {
    "id": "mass-heal",
    "name": "Mass Heal",
    "description": "Distribute up to 700 HP among visible creatures within 60 ft. (no Undead/Constructs); also cures diseases, Blinded, and Deafened.",
    "name_fa": "شفای عظیم",
    "description_fa": "تا ۷۰۰ HP را به دلخواه بین موجودات قابل‌رؤیت در ۶۰ فوتی (جز Undead/Construct) تقسیم کرده و بیماری، Blinded و Deafened را درمان می‌کند.",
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
    "yadollah_page": 454,
    "fixed_heal": 700
  },
  {
    "id": "mass-healing-word",
    "name": "Mass Healing Word",
    "description": "Bonus Action: up to 6 visible creatures within 60 ft. (no Undead/Constructs) regain 1d4 + spellcasting modifier HP. Higher levels: +1d4 per slot above 3rd.",
    "name_fa": "کلمه شفای گروهی",
    "description_fa": "با بونس اکشن، تا ۶ موجود در ۶۰ فوتی (جز Undead/Construct) مقدار 1d4 + مادیفایر جادوگری HP بازیابی می‌کنند. با اسلات بالاتر از ۳، +1d4.",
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
    "add_spell_mod": true,
    "upcast_dice": "1d4",
    "yadollah_page": 455
  },
  {
    "id": "mass-suggestion",
    "name": "Mass Suggestion",
    "description": "Up to 12 creatures that hear/understand make a WIS save or follow a reasonable course of action for 24 hours. Slots 7/8/9 extend duration to 10d/30d/1y+1d.",
    "name_fa": "پیشنهاد گروهی",
    "description_fa": "تا ۱۲ موجود شنوا WIS Save می‌ریزند یا تا ۲۴ ساعت یک پیشنهاد منطقی را دنبال می‌کنند. با اسلات ۷/۸/۹ مدت ۱۰ روز / ۳۰ روز / ۱ سال و ۱ روز.",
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
    "yadollah_page": 455,
    "upcast_effect": "Longer duration at higher slots",
    "upcast_effect_fa": "افزایش مدت زمان در اسلات بالاتر"
  },
  {
    "id": "maze",
    "name": "Maze",
    "description": "Banish one visible creature to a labyrinthine demiplane (no save); escape requires an Action and DC 20 INT check.",
    "name_fa": "هزارتو",
    "description_fa": "یک موجود بدون Save به نیم‌سطح هزارتو تبعید می‌شود؛ فرار نیازمند اکشن و چک INT با DC 20 است.",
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
    "description": "Step into a large stone and merge with it for up to 8 hours (hidden outside, Disadv hearing; destroying stone deals 6d6 Bludgeoning).",
    "name_fa": "ادغام در سنگ",
    "description_fa": "با یک سنگ بزرگ ادغام می‌شوید و تا ۸ ساعت از بیرون نامرئی هستید (ادراک صدا با Disadv؛ نابودی سنگ 6d6 Bludgeoning می‌زند).",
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
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 456
  },
  {
    "id": "melfs-acid-arrow",
    "name": "Melf’s Acid Arrow",
    "description": "Ranged spell attack: 4d4 Acid on hit + 2d4 Acid at end of target's next turn (miss deals half initial damage only). Higher levels: +1d4 to both per slot above 2nd.",
    "name_fa": "تیر اسیدی ملف",
    "description_fa": "Ranged Spell Attack: در اصابت 4d4 Acid + پایان نوبت بعدی هدف 2d4 Acid (در خطا نصف 4d4 اول). با اسلات بالاتر از ۲، +1d4 به هر دو.",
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
    "description": "Repair a single break or tear up to 1 ft. long in an object instantaneously.",
    "name_fa": "ترمیم",
    "description_fa": "یک شکستگی یا پارگی کوچک (حداکثر ۱ فوت) در یک شیء را بی‌درنگ ترمیم می‌کند.",
    "level": 0,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "description": "Whisper a message to a target within 120 ft. (even around corners, blocked by stone/lead); the target can whisper a reply back.",
    "name_fa": "پیام",
    "description_fa": "زمزمه پیامی تا ۱۲۰ فوت برای یک موجود؛ هدف می‌تواند با زمزمه پاسخ دهد (از موانع عادی عبور می‌کند، از سنگ/سرب نه).",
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
    "description": "Four 40-ft. radius sphere explosions within 1 mile; DEX save or 20d6 Fire + 20d6 Bludgeoning damage (half on save).",
    "name_fa": "باران شهاب‌سنگ",
    "description_fa": "۴ انفجار کره ۴۰ فوتی تا فاصله ۱ مایل؛ DEX Save یا 20d6 Fire + 20d6 Bludgeoning (نصف در موفقیت).",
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
    "damage_dice": "20d6+20d6",
    "damage_type": "Fire/Bludgeoning",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 457,
    "aoe": {
      "shape": "sphere",
      "size_ft": 40
    }
  },
  {
    "id": "mind-blank",
    "name": "Mind Blank",
    "description": "For 24 hours, target is immune to Psychic damage, mind-reading, Divination detection, and the Charmed condition.",
    "name_fa": "ذهن تهی",
    "description_fa": "برای ۲۴ ساعت هدف به Psychic Damage، خواندن فکر، شناسایی Divination و حالت Charmed مصون است.",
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
    "description": "Create a sound or static image (max 5-ft. cube) for 1 minute (Investigation vs Save DC reveals it).",
    "name_fa": "توهم کوچک",
    "description_fa": "ایجاد یک صدا یا تصویر بی‌حرکت (مکعب ۵ فوتی) تا ۱ دقیقه (تشخیص با Investigation در برابر Save DC).",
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
    "yadollah_page": 458,
    "aoe": {
      "shape": "cube",
      "size_ft": 5
    }
  },
  {
    "id": "mirage-arcane",
    "name": "Mirage Arcane",
    "description": "For 10 days, make a 1-mile-square area look, sound, smell, and feel like entirely different terrain and structures.",
    "name_fa": "سراب آرکان",
    "description_fa": "تا ۱۰ روز منظره‌ای به ابعاد ۱ مایل مربع را حتی به‌صورت لمسی و ساختمانی به شکل دلخواه توهمی بازآفرینی می‌کند.",
    "level": 7,
    "school": "Illusion",
    "ritual": false,
    "concentration": false,
    "casting_time": "10 minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "long",
    "range": "Sight",
    "range_fa": "در محدوده دید",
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
    "description": "Create 3 illusory duplicates that intercept attacks against you on a d20 roll (duplicate AC = 10 + DEX).",
    "name_fa": "تصویر آینه‌ای",
    "description_fa": "۳ نسخه توهمی از شما ایجاد می‌شود که با d20 حملات علیه خود را به نسخه‌ها منحرف می‌کنند (AC نسخه‌ها = 10 + DEX).",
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
    "description": "Turn Invisible while creating an illusory double you move with an Action and perceive through its senses.",
    "name_fa": "گمراه‌سازی",
    "description_fa": "نامرئی می‌شوید و همزمان یک کپی توهمی از شما ظاهر می‌شود که با اکشن حرکت کرده و از چشم و گوشش می‌بینید و می‌شنوید.",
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
    "description": "Bonus Action: teleport up to 30 ft. to an unoccupied space you can see.",
    "name_fa": "گام مه‌آلود",
    "description_fa": "با بونس اکشن فوراً تا ۳۰ فوت به فضای خالی قابل‌رؤیت تلپورت می‌کنید.",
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
    "description": "Target makes a WIS save (Adv if fighting) to become Charmed/Incapacitated while you alter up to 10 minutes of memory from the last 24h. Slots 6+ reach further back.",
    "name_fa": "دستکاری حافظه",
    "description_fa": "یک موجود باید WIS Save بریزد (در مبارزه Adv) و Charmed/Incapacitated شود تا تا ۱۰ دقیقه از خاطره ۲۴ ساعت اخیرش تغییر کند. با اسلات ۶/۷/۸/۹ بازه زمانی بیشتر می‌شود.",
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
    "yadollah_page": 460,
    "upcast_effect": "Enhanced effect at higher slot levels",
    "upcast_effect_fa": "تقویت اثر در اسلات‌های بالاتر"
  },
  {
    "id": "moonbeam",
    "name": "Moonbeam",
    "description": "5-ft. radius, 40-ft. high beam; entry/start of turn: CON save or 2d10 Radiant (half on save; shapechangers Disadv). Move 60 ft. per Action. Higher levels: +1d10 per slot above 2nd.",
    "name_fa": "پرتوی ماه",
    "description_fa": "استوانه ۵ فوتی شعاع (ارتفاع ۴۰ فوت)؛ ورود/شروع نوبت: CON Save یا 2d10 Radiant (نصف در موفقیت؛ تغییرشکل‌دهندگان Disadv دارند). جابه‌جایی ۶۰ فوت با اکشن. با اسلات بالاتر از ۲، +1d10.",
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
    "yadollah_page": 461,
    "aoe": {
      "shape": "sphere",
      "size_ft": 5
    }
  },
  {
    "id": "mordenkainens-faithful-hound",
    "name": "Mordenkainen’s Faithful Hound",
    "description": "Invisible 8-hour watchdog barks at intruders and bites within 5 ft. using your attack bonus for 4d8 Piercing damage.",
    "name_fa": "سگ وفادار موردنکاینن",
    "description_fa": "سگ نگهبان نامرئی ۸ ساعته؛ با نزدیکی دشمنان پارس می‌کند و در ۵ فوتی با +Attack شما 4d8 Piercing می‌زند.",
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
    "roll_type": "attack",
    "attack_type": "melee",
    "save_ability": null,
    "damage_dice": "4d8",
    "damage_type": "Piercing",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 461
  },
  {
    "id": "mordenkainens-magnificent-mansion",
    "name": "Mordenkainen’s Magnificent Mansion",
    "description": "Invisible doorway opens to a luxurious extradimensional mansion with 100 servants and feast for 12 for 24 hours.",
    "name_fa": "عمارت باشکوه موردنکاینن",
    "description_fa": "دروازه نامرئی به عمارتی فوق‌بُعدی با ۱۰۰ خدمتکار، غذا برای ۱۲ نفر و اتاق‌های امن تا ۲۴ ساعت.",
    "level": 7,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "yadollah_page": 461,
    "material_cost_gp": 15,
    "material_consumed": false
  },
  {
    "id": "mordenkainens-private-sanctum",
    "name": "Mordenkainen’s Private Sanctum",
    "description": "Secure a 5-to-100-ft. cube for 24 hours against sound, sight, Divination sensors, teleportation, and planar travel. Higher levels: +100 ft. per slot above 4th.",
    "name_fa": "حریم خصوصی موردنکاینن",
    "description_fa": "مکعب ۵ تا ۱۰۰ فوتی را برای ۲۴ ساعت در برابر صدا، دید، سنسورهای Divination، تلپورت و سفر بُعدی محافظت می‌کند. با اسلات بالاتر، +100 فوت.",
    "level": 4,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "10 minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "long",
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
    "yadollah_page": 462,
    "aoe": {
      "shape": "cube",
      "size_ft": 100
    },
    "upcast_effect": "Longer duration at higher slots",
    "upcast_effect_fa": "افزایش مدت زمان در اسلات بالاتر"
  },
  {
    "id": "mordenkainens-sword",
    "name": "Mordenkainen’s Sword",
    "description": "Summon a floating force sword; on cast and as a Bonus Action move 20 ft. and make a melee spell attack for 3d10 Force damage.",
    "name_fa": "شمشیر موردنکاینن",
    "description_fa": "شمشیر نیرویی معلق؛ در اجرا و با بونس اکشن ۲۰ فوت حرکت کرده و Melee Spell Attack برای 3d10 Force می‌زند.",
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
    "yadollah_page": 463,
    "material_cost_gp": 250,
    "material_consumed": false
  },
  {
    "id": "move-earth",
    "name": "Move Earth",
    "description": "Reshape dirt, sand, or clay in areas up to 40 ft. square every 10 minutes (does not affect solid stone).",
    "name_fa": "جابه‌جایی خاک",
    "description_fa": "سطح زمین خاکی/شنی/رس تا مکعب ۴۰ فوتی را هر ۱۰ دقیقه تغییر شکل می‌دهد (بدون آسیب مستقیم به سنگ جامد).",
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
    "description": "Hide a touched creature, object, or place (<=10 ft.) from all Divination magic and sensors for 8 hours.",
    "name_fa": "پنهان‌سازی از پیشگویی",
    "description_fa": "هدف لمس‌شده (موجود یا مکان/شیء تا ۱۰ فوت) برای ۸ ساعت از تمام اسپل‌ها و سنسورهای Divination پنهان می‌ماند.",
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
    "yadollah_page": 463,
    "material_cost_gp": 25,
    "material_consumed": true
  },
  {
    "id": "nystuls-magic-aura",
    "name": "Nystul’s Magic Aura",
    "description": "Mask or falsify a target's magical aura or creature type against detection spells like Detect Magic or Identify for 24 hours.",
    "name_fa": "هاله جادویی نیستول",
    "description_fa": "برای ۲۴ ساعت هاله جادویی یا نوع موجود یک شیء/هدف را در برابر اسپل‌های شناسایی (مثل Detect Magic/Identify) تغییر یا پنهان می‌کند.",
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
    "id": "otilukes-freezing-sphere",
    "name": "Otiluke’s Freezing Sphere",
    "description": "60-ft. radius frigid explosion; CON save or 10d6 Cold damage (half on save); freezes water 30 ft. wide, 6 in. deep. Higher levels: +1d6 per slot above 6th.",
    "name_fa": "گوی منجمد اوتیلک",
    "description_fa": "کره ۶۰ فوتی یخ منفجرشونده؛ CON Save یا 10d6 Cold (نصف در موفقیت). سطح آب تا ۳۰ فوت مربع و عمق ۶ اینچ منجمد می‌شود. با اسلات بالاتر از ۶، +1d6.",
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
    "yadollah_page": 464,
    "aoe": {
      "shape": "sphere",
      "size_ft": 60
    }
  },
  {
    "id": "otilukes-resilient-sphere",
    "name": "Otiluke’s Resilient Sphere",
    "description": "Enclose a Large or smaller creature/object (DEX save) inside an impervious shimmering sphere blocking all damage and effects.",
    "name_fa": "گوی مقاوم اوتیلک",
    "description_fa": "موجود یا شیء Large یا کوچک‌تر (DEX Save) در کره مقاوم نیرویی حبس می‌شود؛ هیچ آسیب یا اثری از بیرون/داخل عبور نمی‌کند.",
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
    "id": "ottos-irresistible-dance",
    "name": "Otto’s Irresistible Dance",
    "description": "Force a target to dance in place (speed 0, Disadv on DEX saves & attacks, Adv attacking it); escape via Action and WIS save.",
    "name_fa": "رقص مقاومت‌ناپذیر اوتو",
    "description_fa": "هدف مجبور به رقص می‌شود (سرعت ۰، Disadv در DEX Save و حمله، Adv حملات علیه او)؛ خروج از اثر نیازمند اکشن و WIS Save است.",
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
    "description": "30-ft. aura of shadow grants you and allies +10 Stealth checks and leaves no nonmagical tracks.",
    "name_fa": "عبور بی‌ردپا",
    "description_fa": "هاله ۳۰ فوتی سایه و سکوت دور شما؛ شما و یاران درون هاله +10 به چک Stealth می‌گیرید و ردیابی غیرجادویی غیرممکن است.",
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
    "description": "Open a 5x8 ft. passage up to 20 ft. deep through wooden, plaster, or stone walls for 1 hour.",
    "name_fa": "عبور از دیوار",
    "description_fa": "گذرگاهی ۵×۸ فوت به عمق حداکثر ۲۰ فوت درون دیوار چوبی، گچی یا سنگی برای ۱ ساعت باز می‌کند.",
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
    "description": "Craft a convincing illusion inside 1 creature's mind (INT save) that can deal up to 1d6 Psychic damage per turn.",
    "name_fa": "نیروی خیالی",
    "description_fa": "توهمی ذهنی در ذهن یک موجود (INT Save) می‌سازد که برای او واقعی است و در نوبت‌هایش می‌تواند تا 1d6 Psychic آسیب بزند.",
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
    "description": "WIS save or Frightened; repeat WIS save at end of each turn or take 4d10 Psychic damage. Higher levels: +1d10 per slot above 4th.",
    "name_fa": "قاتل خیالی",
    "description_fa": "هدف باید WIS Save بریزد یا Frightened شود و پایان هر نوبت پس از شکست دوباره در WIS Save مقدار 4d10 Psychic بخورد. با اسلات بالاتر از ۴، +1d10.",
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
    "description": "Summon a spectral horse (speed 100 ft.; 10/13 mph travel) for 1 hour (vanishes if damaged).",
    "name_fa": "اسب شبح‌وار",
    "description_fa": "مرکب شبح‌وار با سرعت ۱۰۰ فوت (۱۰ مایل/ساعت معمولی، ۱۳ مایل/ساعت سریع) برای ۱ ساعت ظاهر می‌شود (با آسیب‌دیدن ناپدید می‌شود).",
    "level": 3,
    "school": "Illusion",
    "ritual": true,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "description": "Beseech a Celestial, Elemental, or Fiend to perform a service in exchange for appropriate payment.",
    "name_fa": "هم‌پیمان فرازمینی",
    "description_fa": "موجود Celestial/Elemental/Fiend را برای انجام یک خدمت (در ازای پرداخت مناسب) احضار می‌کند.",
    "level": 6,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "10 minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "long",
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
    "description": "Bind a Celestial, Elemental, Fey, or Fiend (CHA save) into service for 24 hours. Slots 6/7/8/9 extend duration to 10d/30d/180d/1y+1d.",
    "name_fa": "بند فرازمینی",
    "description_fa": "یک Celestial/Elemental/Fey/Fiend باید CHA Save بریزد یا ۲۴ ساعت به خدمت شما درآید. با اسلات ۶/۷/۸/۹ مدت ۱۰ روز / ۳۰ روز / ۱۸۰ روز / ۱ سال و ۱ روز.",
    "level": 5,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 hour",
    "casting_time_fa": "۱ ساعت",
    "action_type": "long",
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
    "yadollah_page": 468,
    "material_cost_gp": 1000,
    "material_consumed": true,
    "upcast_effect": "Longer duration at higher slots",
    "upcast_effect_fa": "افزایش مدت زمان در اسلات بالاتر"
  },
  {
    "id": "plane-shift",
    "name": "Plane Shift",
    "description": "Transport yourself and up to 8 willing allies to another plane (or banish an enemy via melee spell attack + CHA save).",
    "name_fa": "جابه‌جایی سطح",
    "description_fa": "شما و تا ۸ همراه راضی را به سطحی دیگر منتقل می‌کند (یا با Melee Spell Attack و CHA Save دشمنی را به سطح دیگر تبعید می‌کند).",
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
    "yadollah_page": 469,
    "material_cost_gp": 250,
    "material_consumed": false
  },
  {
    "id": "plant-growth",
    "name": "Plant Growth",
    "description": "1 Action: overgrow 100-ft. radius (4 ft. movement per 1 ft.). 8 hours: enrich land within 1/2 mile for double harvests for 1 year.",
    "name_fa": "رشد گیاهان",
    "description_fa": "۱ اکشن: رشد انبوه شعاع ۱۰۰ فوت (۴ فوت حرکت به ازای هر ۱ فوت). ۸ ساعت: دو برابر شدن محصول کشاورزی تا شعاع نیم مایل به مدت ۱ سال.",
    "level": 3,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 Action or 8 Hours",
    "casting_time_fa": "۱ اکشن یا ۸ ساعت",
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
    "yadollah_page": 469,
    "aoe": {
      "shape": "sphere",
      "size_ft": 100
    }
  },
  {
    "id": "poison-spray",
    "name": "Poison Spray",
    "description": "CON save or 1d12 Poison damage within 10 ft. (2d12/3d12/4d12 at levels 5/11/17).",
    "name_fa": "افشانه سم",
    "description_fa": "CON Save یا 1d12 آسیب Poison در ۱۰ فوتی. در لول ۵/۱۱/۱۷ به 2d12/3d12/4d12 می‌رسد.",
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
    "upcast_dice": null,
    "yadollah_page": 469,
    "cantrip_scaling": {
      "mode": "dice",
      "tiers": {
        "1": "1d12",
        "5": "2d12",
        "11": "3d12",
        "17": "4d12"
      }
    }
  },
  {
    "id": "polymorph",
    "name": "Polymorph",
    "description": "Transform a creature (WIS save if unwilling) into a Beast of CR <= target's CR/level (replacing mental stats too) for up to 1 hour.",
    "name_fa": "دگرشکلی",
    "description_fa": "یک موجود (مقاومت با WIS Save) تا ۱ ساعت به شکل جانوری با CR حداکثر برابر CR یا لول هدف تبدیل می‌شود (آمار ذهنی هم جایگزین می‌شود).",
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
    "description": "Touched creature (no Undead/Constructs) regains all HP and ends Charmed, Frightened, Paralyzed, and Stunned (may stand from Prone via Reaction).",
    "name_fa": "کلمه قدرت: شفا",
    "description_fa": "موجود لمس‌شده (جز Undead/Construct) تمام HP خود را بازیابی می‌کند و Charmed، Frightened، Paralyzed و Stunned رفع می‌شوند (Prone با Reaction بلند می‌شود).",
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
    "yadollah_page": 470,
    "fixed_heal": "full"
  },
  {
    "id": "power-word-kill",
    "name": "Power Word Kill",
    "description": "A visible creature within 60 ft. with 100 HP or fewer dies instantly (no save; otherwise no effect).",
    "name_fa": "کلمه قدرت: مرگ",
    "description_fa": "اگر HP هدف قابل‌رؤیت در ۶۰ فوتی ۱۰۰ یا کمتر باشد، فوراً و بدون Save می‌میرد (در غیر این صورت بی‌اثر است).",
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
    "description": "A visible creature within 60 ft. with 150 HP or fewer is Stunned (repeat CON save at end of each turn).",
    "name_fa": "کلمه قدرت: شوک",
    "description_fa": "اگر HP هدف قابل‌رؤیت در ۶۰ فوتی ۱۵۰ یا کمتر باشد، Stunned می‌شود (تکرار CON Save پایان هر نوبت).",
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
    "description": "After 10 minutes of prayer, up to 6 creatures in 30 ft. (no Undead/Constructs) regain 2d8 + spellcasting modifier HP. Higher levels: +1d8 per slot above 2nd.",
    "name_fa": "دعای شفا",
    "description_fa": "پس از ۱۰ دقیقه دعا، تا ۶ موجود در ۳۰ فوتی (جز Undead/Construct) مقدار 2d8 + مادیفایر جادوگری HP بازیابی می‌کنند. با اسلات بالاتر از ۲، +1d8.",
    "level": 2,
    "school": "Evocation",
    "ritual": false,
    "concentration": false,
    "casting_time": "10 minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "long",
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
    "add_spell_mod": true,
    "upcast_dice": "1d8",
    "yadollah_page": 471
  },
  {
    "id": "prestidigitation",
    "name": "Prestidigitation",
    "description": "Minor magical trick: harmless sensory cue, light/snuff candle, clean/soil, chill/warm/flavor, mark, or conjure a tiny trinket.",
    "name_fa": "تردستی جادویی",
    "description_fa": "اجرای حقه حسی کوچک: جرقه/بو/صدا، روشن/خاموش‌کردن شمع، تمیز/کثیف‌کردن، گرم/سرد/مزه‌دار کردن، نشان یا وسیله کوچک موقت.",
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
    "description": "60-ft. cone; DEX save against random d8 ray: Fire/Acid/Lightning/Poison/Cold (10d6), Restrained/Petrified, or planar banishment (8 = two rays).",
    "name_fa": "افشانه منشوری",
    "description_fa": "مخروط ۶۰ فوتی؛ DEX Save در برابر ۸ پرتو تصادفی (1d8): آتش/اسید/صاعقه/سم/سرما (10d6)، مهار و سنگ‌شدن (Restrained/Petrified)، یا تبعید بُعدی (روی ۸ دو پرتو).",
    "level": 7,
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
    "damage_type": "Fire/Acid/Lightning/Poison/Cold",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 472,
    "aoe": {
      "shape": "cone",
      "size_ft": 60
    }
  },
  {
    "id": "prismatic-wall",
    "name": "Prismatic Wall",
    "description": "90x30 ft. wall (or 30-ft. sphere) of 7 rainbow layers; each inflicts damage/effects and requires a specific counter to remove.",
    "name_fa": "دیوار منشوری",
    "description_fa": "دیوار ۷ لایه رنگین‌کمانی (۹۰×۳۰ فوت یا کره قطر ۳۰ فوت)؛ عبور/لمس هر لایه آسیب و اثر ویژه دارد و هر لایه فقط با اسپل/روش خاص خنثی می‌شود.",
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
    "save_ability": "DEX",
    "damage_dice": "10d6",
    "damage_type": "Fire/Acid/Lightning/Poison/Cold",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 472,
    "aoe": {
      "shape": "sphere",
      "size_ft": 30
    }
  },
  {
    "id": "produce-flame",
    "name": "Produce Flame",
    "description": "Hold a flame (10-ft. bright/10-ft. dim light); hurl up to 30 ft. as a ranged spell attack for 1d8 Fire damage (2d8/3d8/4d8 at levels 5/11/17).",
    "name_fa": "تولید شعله",
    "description_fa": "شعله‌ای در دست می‌سازد (۱۰ فوت نور شدید + ۱۰ فوت نور کم) که با اکشن می‌توان تا ۳۰ فوت پرتاب کرد (Ranged Spell Attack، 1d8 Fire؛ لول ۵/۱۱/۱۷: 2d8/3d8/4d8).",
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
    "upcast_dice": null,
    "yadollah_page": 473,
    "cantrip_scaling": {
      "mode": "dice",
      "tiers": {
        "1": "1d8",
        "5": "2d8",
        "11": "3d8",
        "17": "4d8"
      }
    }
  },
  {
    "id": "programmed-illusion",
    "name": "Programmed Illusion",
    "description": "Create a 30-ft. cube illusion with sound that plays for up to 5 minutes when a chosen trigger occurs (Investigation exposes it).",
    "name_fa": "توهم برنامه‌ریزی‌شده",
    "description_fa": "تصویر و صدای توهمی تا مکعب ۳۰ فوتی می‌سازد که با تحقق شرطی تعریف‌شده تا ۵ دقیقه فعال می‌شود (تشخیص با Investigation).",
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
    "duration_fa": "تا زمان باطل شدن",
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
    "yadollah_page": 474,
    "material_cost_gp": 25,
    "material_consumed": false,
    "aoe": {
      "shape": "cube",
      "size_ft": 30
    }
  },
  {
    "id": "project-image",
    "name": "Project Image",
    "description": "Project an illusory double up to 500 miles away, perceiving and speaking through it (vanishes if damaged).",
    "name_fa": "فرافکنی تصویر",
    "description_fa": "نسخه توهمی هم‌اندازه خودتان تا ۵۰۰ مایل ایجاد می‌کند تا از طریق حواس آن ببینید، بشنوید و صحبت کنید (با آسیب‌دیدن ناپدید می‌شود).",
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
    "description": "Touched willing creature gains Resistance to chosen Acid, Cold, Fire, Lightning, or Thunder damage for up to 1 hour.",
    "name_fa": "محافظت در برابر انرژی",
    "description_fa": "موجود لمس‌شده برای ۱ ساعت به یکی از آسیب‌های Acid، Cold، Fire، Lightning یا Thunder مقاومت (Resistance) می‌گیرد.",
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
    "description": "Aberrations, Celestials, Elementals, Fey, Fiends, and Undead have Disadv attacking target and cannot charm, frighten, or possess it.",
    "name_fa": "محافظت در برابر خیر و شر",
    "description_fa": "حملات Aberration/Celestial/Elemental/Fey/Fiend/Undead علیه هدف Disadv دارند و هدف نمی‌تواند توسط آن‌ها Charmed/Frightened/Possessed شود.",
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
    "description": "Neutralize 1 active poison; grant Poison resistance and Advantage on saves vs Poisoned for 1 hour.",
    "name_fa": "محافظت در برابر سم",
    "description_fa": "یک سم فعال را خنثی می‌کند؛ تا ۱ ساعت هدف به Poison Resistance و در Save مقابل Poisoned Advantage دارد.",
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
    "description": "Purify all nonmagical food and drink in a 5-ft. radius sphere of poison and disease.",
    "name_fa": "پاک‌سازی آب و غذا",
    "description_fa": "تمام غذاها و نوشیدنی‌های غیرجادویی در کره ۵ فوتی را از سم و بیماری پاک می‌کند.",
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
    "yadollah_page": 476,
    "aoe": {
      "shape": "sphere",
      "size_ft": 5
    }
  },
  {
    "id": "raise-dead",
    "name": "Raise Dead",
    "description": "Return a dead creature (<=10 days dead) to life with 1 HP (500 gp diamond; temporary -4 penalty to d20 rolls, easing over 4 Long Rests).",
    "name_fa": "زنده‌کردن مرده",
    "description_fa": "جسد موجودی که حداکثر ۱۰ روز از مرگش گذشته را با ۱ HP زنده می‌کند (نیاز به الماس ۵۰۰ gp؛ پنالتی موقت -4 روی d20ها تا ۴ استراحت بلند).",
    "level": 5,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 hour",
    "casting_time_fa": "۱ ساعت",
    "action_type": "long",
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
    "yadollah_page": 476,
    "material_cost_gp": 500,
    "material_consumed": true
  },
  {
    "id": "rarys-telepathic-bond",
    "name": "Rary’s Telepathic Bond",
    "description": "Link up to 8 willing creatures within 30 ft. in plane-wide telepathic communication for 1 hour.",
    "name_fa": "پیوند تله‌پاتیک راری",
    "description_fa": "تا ۸ موجود راضی در ۳۰ فوتی را برای ۱ ساعت به‌طور ذهنی در کل یک سطح هستی متصل می‌کند.",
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
    "description": "Ranged spell attack; hit deals half damage with STR-based weapon attacks (repeat CON save at end of each turn).",
    "name_fa": "پرتوی ضعف",
    "description_fa": "Ranged Spell Attack؛ در اصابت، هدف با حملات STR خود نصف آسیب می‌زند (تکرار CON Save پایان هر نوبت برای رهایی).",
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
    "description": "Ranged spell attack for 1d8 Cold damage and -10 ft. speed until your next turn (2d8/3d8/4d8 at levels 5/11/17).",
    "name_fa": "پرتوی یخ",
    "description_fa": "Ranged Spell Attack برای 1d8 آسیب Cold و کاهش ۱۰ فوت سرعت هدف تا نوبت بعدی. در لول ۵/۱۱/۱۷: 2d8/3d8/4d8.",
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
    "upcast_dice": null,
    "yadollah_page": 477,
    "cantrip_scaling": {
      "mode": "dice",
      "tiers": {
        "1": "1d8",
        "5": "2d8",
        "11": "3d8",
        "17": "4d8"
      }
    }
  },
  {
    "id": "ray-of-sickness",
    "name": "Ray of Sickness",
    "description": "Ranged spell attack for 2d8 Poison damage; on hit, CON save or Poisoned until end of your next turn. Higher levels: +1d8 per slot above 1st.",
    "name_fa": "پرتوی بیماری",
    "description_fa": "Ranged Spell Attack برای 2d8 آسیب Poison؛ در اصابت هدف باید CON Save بریزد یا تا پایان نوبت بعدی Poisoned شود. با اسلات بالاتر، +1d8.",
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
    "description": "Target regains 4d8+15 HP, heals 1 HP at start of each turn for 1 hour, and regrows severed limbs after 2 minutes.",
    "name_fa": "بازسازی",
    "description_fa": "موجود لمس‌شده 4d8+15 HP بازیابی می‌کند، به مدت ۱ ساعت شروع هر نوبت ۱ HP می‌گیرد و اندام قطع‌شده طی ۲ دقیقه دوباره رشد می‌کند.",
    "level": 7,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "description": "Restore a dead humanoid's soul (<=10 days dead) in a new adult body of a random race (d100; 1,000 gp oils/unguents).",
    "name_fa": "تناسخ",
    "description_fa": "روح موجودی که حداکثر ۱۰ روز پیش مرده را به بدنی بالغ از نژادی تصادفی (d100) بازمی‌گرداند (نیاز به روغن و گیاه ۱۰۰۰ gp).",
    "level": 5,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 hour",
    "casting_time_fa": "۱ ساعت",
    "action_type": "long",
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
    "yadollah_page": 478,
    "material_cost_gp": 1000,
    "material_consumed": true
  },
  {
    "id": "remove-curse",
    "name": "Remove Curse",
    "description": "End all curses affecting a touched creature or object (including breaking attunement to a cursed magic item).",
    "name_fa": "رفع نفرین",
    "description_fa": "تمام نفرین‌های روی موجود یا شیء لمس‌شده (شامل پیوند Attunement شیء نفرین‌شده) را فوراً پایان می‌دهد.",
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
    "description": "Touch a willing creature; once before spell ends, add 1d4 to one saving throw of its choice.",
    "name_fa": "مقاومت",
    "description_fa": "موجود راضی لمس‌شده قبل از پایان اسپل می‌تواند 1d4 به یک Saving Throw انتخابی خود اضافه کند.",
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
    "description": "Return a creature dead <=100 years to life with full HP and restored limbs (1,000 gp diamond; temporary -4 d20 penalty).",
    "name_fa": "رستاخیز",
    "description_fa": "موجودی که حداکثر ۱۰۰ سال پیش مرده را با HP کامل و اندام‌های سالم زنده می‌کند (نیاز به الماس ۱۰۰۰ gp؛ پنالتی موقت -4 روی d20ها).",
    "level": 7,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 hour",
    "casting_time_fa": "۱ ساعت",
    "action_type": "long",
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
    "yadollah_page": 479,
    "material_cost_gp": 1000,
    "material_consumed": true
  },
  {
    "id": "reverse-gravity",
    "name": "Reverse Gravity",
    "description": "50-ft. radius, 100-ft. tall cylinder reverses gravity, causing unanchored objects and creatures to fall upward (DEX save to grab fixed objects).",
    "name_fa": "وارونگی گرانش",
    "description_fa": "استوانه ۵۰ فوتی شعاع (ارتفاع ۱۰۰ فوت)؛ گرانش برعکس می‌شود و موجودات/اشیاء آزاد به بالا سقوط می‌کنند (DEX Save برای چنگ‌زدن به سطوح ثابت).",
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
    "yadollah_page": 479,
    "aoe": {
      "shape": "sphere",
      "size_ft": 50
    }
  },
  {
    "id": "revivify",
    "name": "Revivify",
    "description": "Return a creature that died within the last minute to life with 1 HP (300 gp diamond; doesn't restore missing body parts).",
    "name_fa": "احیای فوری",
    "description_fa": "موجودی که در ۱ دقیقه گذشته مرده را با ۱ HP زنده می‌کند (نیاز به الماس ۳۰۰ gp؛ اندام‌های قطع‌شده را برنمی‌گرداند).",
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
    "yadollah_page": 480,
    "material_cost_gp": 300,
    "material_consumed": true
  },
  {
    "id": "rope-trick",
    "name": "Rope Trick",
    "description": "Raise a rope up to 60 ft. into an extradimensional pocket holding up to 8 Medium creatures for 1 hour.",
    "name_fa": "ترفند طناب",
    "description_fa": "طنابی تا ۶۰ فوت بالا می‌رود و دریچه‌ای به فضایی فوق‌بُعدی برای تا ۸ موجود Medium به مدت ۱ ساعت باز می‌کند.",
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
    "duration": "1 hour",
    "duration_fa": "۱ ساعت",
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
    "description": "Target makes a DEX save (ignoring Cover) or takes 1d8 Radiant damage (2d8/3d8/4d8 at levels 5/11/17).",
    "name_fa": "شعله مقدس",
    "description_fa": "DEX Save (با نادیده گرفتن Cover!) یا 1d8 آسیب Radiant. در لول ۵/۱۱/۱۷ به 2d8/3d8/4d8 می‌رسد.",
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
    "upcast_dice": null,
    "yadollah_page": 480,
    "cantrip_scaling": {
      "mode": "dice",
      "tiers": {
        "1": "1d8",
        "5": "2d8",
        "11": "3d8",
        "17": "4d8"
      }
    }
  },
  {
    "id": "sanctuary",
    "name": "Sanctuary",
    "description": "Bonus Action wards target; attackers must pass a WIS save before attacking or casting harmful spells on it (ends if warded creature attacks/casts harmfully).",
    "name_fa": "پناهگاه",
    "description_fa": "با بونس اکشن از هدف محافظت می‌کند؛ مهاجمان قبل از حمله/اسپل زیان‌بار علیه او باید WIS Save بریزند (با حمله یا اسپل زیان‌بار هدف باطل می‌شود).",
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
    "description": "Hurl 3 rays of fire (120 ft.); separate ranged spell attack per ray for 2d6 Fire damage. Higher levels: +1 ray per slot above 2nd.",
    "name_fa": "پرتوی سوزان",
    "description_fa": "۳ پرتوی آتشین در ۱۲۰ فوتی؛ هر کدام Ranged Spell Attack جداگانه برای 2d6 آسیب Fire. با اسلات بالاتر از ۲، +1 پرتو به ازای هر سطح.",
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
    "yadollah_page": 481,
    "dart_count": 3,
    "upcast_darts": 1
  },
  {
    "id": "scrying",
    "name": "Scrying",
    "description": "WIS save (modified by familiarity); observe and hear target via an invisible sensor for up to 10 minutes.",
    "name_fa": "غیب‌نگری",
    "description_fa": "پس از WIS Save هدف (تعدیل‌شده با میزان آشنایی)، تا ۱۰ دقیقه از طریق حسگری نامرئی او را می‌بینید و می‌شنوید.",
    "level": 5,
    "school": "Divination",
    "ritual": false,
    "concentration": true,
    "casting_time": "10 minutes",
    "casting_time_fa": "۱۰ دقیقه",
    "action_type": "long",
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
    "yadollah_page": 481,
    "material_cost_gp": 1000,
    "material_consumed": false
  },
  {
    "id": "searing-smite",
    "name": "Searing Smite",
    "description": "Next melee weapon hit deals +1d6 Fire damage and ignites target (CON save start of turn or 1d6 Fire). Higher levels: +1d6 initial per slot above 1st.",
    "name_fa": "ضربه سوزان",
    "description_fa": "حمله نزدیک بعدی با سلاح +1d6 Fire می‌زند و هدف آتش می‌گیرد (CON Save شروع هر نوبت یا 1d6 Fire دیگر). با اسلات بالاتر، +1d6 اولیه.",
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
    "roll_type": "save",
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
    "description": "For 1 hour, see invisible creatures and objects as visible and perceive into the Ethereal Plane.",
    "name_fa": "دیدن نامرئی‌ها",
    "description_fa": "برای ۱ ساعت موجودات و اشیاء نامرئی را به‌صورت شفاف می‌بینید و به Ethereal Plane نیز دید دارید.",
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
    "description": "Illusorily alter the appearance of any number of creatures in 30 ft. for 8 hours (CHA save for unwilling targets).",
    "name_fa": "ظاهرسازی",
    "description_fa": "ظاهر تعداد دلخواه موجود در ۳۰ فوتی را برای ۸ ساعت توهمی تغییر می‌دهد (مقاومت هدف ناراضی با CHA Save).",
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
    "description": "Send a 25-word message to a familiar creature (5% fail across planes); recipient can reply immediately.",
    "name_fa": "ارسال پیام",
    "description_fa": "پیامی حداکثر ۲۵ کلمه‌ای به موجودی آشنا (حتی در سطح دیگر هستی با ۵٪ خطا) می‌فرستد و هدف می‌تواند فوراً پاسخ دهد.",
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
    "description": "Render a willing creature or object invisible and hidden from Divination (creature enters suspended animation).",
    "name_fa": "مخفی‌سازی",
    "description_fa": "موجود راضی یا شیء لمس‌شده را نامرئی و در برابر Divination مصون می‌کند (موجود در خواب معلق بی‌زمان می‌ماند).",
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
    "duration_fa": "تا زمان باطل شدن",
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
    "yadollah_page": 483,
    "material_cost_gp": 5000,
    "material_consumed": true
  },
  {
    "id": "shapechange",
    "name": "Shapechange",
    "description": "Transform into any non-Construct/Undead creature with CR <= your level for up to 1 hour, keeping class/race features (switch forms with an Action).",
    "name_fa": "تغییر شکل",
    "description_fa": "تا ۱ ساعت به موجودی غیر از Construct/Undead با حداکثر CR برابر لول خود تبدیل می‌شوید (ویژگی‌های کلاس/نژاد حفظ می‌شوند و با اکشن می‌توان شکل را عوض کرد).",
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
    "yadollah_page": 484,
    "material_cost_gp": 1500,
    "material_consumed": false
  },
  {
    "id": "shatter",
    "name": "Shatter",
    "description": "10-ft. radius thunderclap; CON save or 3d8 Thunder damage (half on save; Disadv for inorganic stone/metal creatures). Higher levels: +1d8 per slot above 2nd.",
    "name_fa": "درهم‌شکستن",
    "description_fa": "کره ۱۰ فوتی انفجار صوتی؛ CON Save یا 3d8 Thunder (نصف در موفقیت؛ موجودات سنگی/فلزی Disadv دارند). با اسلات بالاتر از ۲، +1d8.",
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
    "yadollah_page": 484,
    "aoe": {
      "shape": "sphere",
      "size_ft": 10
    }
  },
  {
    "id": "shield",
    "name": "Shield",
    "description": "Reaction when hit or targeted by Magic Missile: +5 AC and complete immunity to Magic Missile until the start of your next turn.",
    "name_fa": "سپر جادویی",
    "description_fa": "با Reaction هنگام خوردن ضربه یا هدف شدن با Magic Missile: تا شروع نوبت بعدی +5 به AC و مصونیت کامل از Magic Missile.",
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
    "description": "Bonus Action: grant a visible creature within 60 ft. +2 AC for up to 10 minutes.",
    "name_fa": "سپر ایمان",
    "description_fa": "با بونس اکشن، موجود قابل‌رؤیت در ۶۰ فوتی تا ۱۰ دقیقه +2 به AC می‌گیرد.",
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
    "description": "Bonus Action imbues a Club or Quarterstaff for 1 minute: magical, uses spellcasting ability, deals 1d8 Bludgeoning damage.",
    "name_fa": "چوب‌دستی جادویی",
    "description_fa": "چوب‌دستی/گُرز (Club/Quarterstaff) شما تا ۱ دقیقه جادویی شده، با Spellcasting Ability می‌زند و دمیجش 1d8 Bludgeoning می‌شود.",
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
    "id": "shocking-grasp",
    "name": "Shocking Grasp",
    "description": "Melee spell attack (Adv vs metal armor) for 1d8 Lightning damage; target loses Reactions until next turn (2d8/3d8/4d8 at levels 5/11/17).",
    "name_fa": "چنگال برق‌آسا",
    "description_fa": "Melee Spell Attack (Adv مقابل زره فلزی)؛ 1d8 Lightning و حذف Reaction هدف تا نوبت بعدی. در لول ۵/۱۱/۱۷: 2d8/3d8/4d8.",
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
    "upcast_dice": null,
    "yadollah_page": 486,
    "cantrip_scaling": {
      "mode": "dice",
      "tiers": {
        "1": "1d8",
        "5": "2d8",
        "11": "3d8",
        "17": "4d8"
      }
    }
  },
  {
    "id": "silence",
    "name": "Silence",
    "description": "20-ft. radius sphere of total silence (Thunder immunity, Deafened inside, blocks Verbal-component spells).",
    "name_fa": "سکوت",
    "description_fa": "کره ۲۰ فوتی کاملاً بی‌صدا (ایمنی Thunder، Deafened درون آن و ممنوعیت اجرای اسپل‌های دارای جزء کلامی V).",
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
    "yadollah_page": 486,
    "aoe": {
      "shape": "sphere",
      "size_ft": 20
    }
  },
  {
    "id": "silent-image",
    "name": "Silent Image",
    "description": "Create a movable silent illusion up to a 15-ft. cube (move with Action; Investigation vs Save DC exposes it).",
    "name_fa": "تصویر بی‌صدا",
    "description_fa": "تصویر توهمی متحرک بدون صدا تا مکعب ۱۵ فوتی ایجاد و با اکشن جابه‌جا می‌کند (تشخیص با Investigation).",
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
    "yadollah_page": 486,
    "aoe": {
      "shape": "cube",
      "size_ft": 15
    }
  },
  {
    "id": "simulacrum",
    "name": "Simulacrum",
    "description": "Sculpt a snow/ice duplicate of a Beast or Humanoid with half max HP and no ability to regain spell slots.",
    "name_fa": "شبیه‌ساز",
    "description_fa": "نسخه یخی/برفی همزاد یک Humanoid/Beast می‌سازد با نصف Max HP و بدون امکان بازیابی Spell Slot.",
    "level": 7,
    "school": "Illusion",
    "ritual": false,
    "concentration": false,
    "casting_time": "12 hours",
    "casting_time_fa": "۱۲ ساعت",
    "action_type": "long",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Until dispelled",
    "duration_fa": "تا زمان باطل شدن",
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
    "yadollah_page": 487,
    "material_cost_gp": 1500,
    "material_consumed": true
  },
  {
    "id": "sleep",
    "name": "Sleep",
    "description": "Roll 5d8; creatures in a 20-ft. radius fall Unconscious for 1 minute in ascending current HP order until pool runs out. Higher levels: +2d8 per slot above 1st.",
    "name_fa": "خواب",
    "description_fa": "5d8 بریزید؛ موجودات در کره ۲۰ فوتی به ترتیب کمترین HP تا سقف عدد تاس برای ۱ دقیقه به خواب (Unconscious) می‌روند. با اسلات بالاتر، +2d8.",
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
    "damage_dice": "5d8",
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": "2d8",
    "yadollah_page": 487,
    "aoe": {
      "shape": "sphere",
      "size_ft": 20
    }
  },
  {
    "id": "sleet-storm",
    "name": "Sleet Storm",
    "description": "40-ft. radius heavily obscured difficult terrain; DEX save or Prone, plus Concentration check vs your Save DC.",
    "name_fa": "طوفان بوران",
    "description_fa": "استوانه ۴۰ فوتی شعاع (Heavily Obscured و زمین دشوار)؛ DEX Save یا Prone، و Check تمرکز در برابر Save DC.",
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
    "yadollah_page": 488,
    "aoe": {
      "shape": "sphere",
      "size_ft": 40
    }
  },
  {
    "id": "slow",
    "name": "Slow",
    "description": "Up to 6 creatures in a 40-ft. cube make a WIS save or have half speed, -2 AC/DEX saves, no Reactions, 1 Action or Bonus Action, max 1 attack, and delayed casting.",
    "name_fa": "کُندی",
    "description_fa": "تا ۶ موجود در مکعب ۴۰ فوتی WIS Save می‌ریزند یا سرعت نصف، -2 به AC و DEX Save، بدون Reaction، فقط ۱ اکشن یا بونس اکشن، حداکثر ۱ حمله و اختلال در جادوگری.",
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
    "yadollah_page": 488,
    "aoe": {
      "shape": "cube",
      "size_ft": 40
    }
  },
  {
    "id": "spare-the-dying",
    "name": "Spare the Dying",
    "description": "Touch a living creature at 0 HP to stabilize it instantly (no effect on Undead/Constructs).",
    "name_fa": "رهایی از مرگ",
    "description_fa": "موجود زنده لمس‌شده با ۰ HP فوراً پایدار (Stable) می‌شود (بدون تأثیر بر Undead/Construct).",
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
    "description": "Gain the ability to comprehend and verbally communicate with Beasts for 10 minutes.",
    "name_fa": "سخن‌گفتن با حیوانات",
    "description_fa": "برای ۱۰ دقیقه می‌توانید به‌صورت کلامی با جانوران گفتگو کرده و اطلاعاتی درباره اطراف بگیرید.",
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
    "description": "Ask a corpse with a mouth up to 5 questions; returns an animating spirit (brief/cryptic answers, not true resurrection).",
    "name_fa": "سخن‌گفتن با مردگان",
    "description_fa": "از جسد دارای دهان تا ۵ سؤال می‌پرسید؛ روح احضار نمی‌شود و پاسخ‌ها اغلب کوتاه یا رمزآلود هستند.",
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
    "description": "Imbue plants within 30 ft. with limited sentience for 10 minutes to answer questions or create/clear difficult terrain.",
    "name_fa": "سخن‌گفتن با گیاهان",
    "description_fa": "به گیاهان در ۳۰ فوتی جان و درک محدود می‌دهد تا ۱۰ دقیقه اطلاعات بگیرند یا زمین دشوار بسازند/باز کنند.",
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
    "description": "Touch a willing creature to grant climbing on walls and ceilings (hands free) at walking speed for up to 1 hour.",
    "name_fa": "بالارفتن عنکبوتی",
    "description_fa": "موجود راضی لمس‌شده برای ۱ ساعت با سرعت راه رفتن از دیوار و سقف (با دست‌های آزاد) بالا می‌رود.",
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
    "description": "20-ft. radius camouflaged difficult terrain; moving through deals 2d4 Piercing damage per 5 ft. traveled.",
    "name_fa": "رشد خارها",
    "description_fa": "شعاع ۲۰ فوتی استتارشده (زمین دشوار)؛ هر ۵ فوت حرکت درون آن 2d4 آسیب Piercing وارد می‌کند.",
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
    "roll_type": "damage",
    "attack_type": null,
    "save_ability": "WIS",
    "damage_dice": "2d4",
    "damage_type": "Piercing",
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 490,
    "aoe": {
      "shape": "sphere",
      "size_ft": 20
    }
  },
  {
    "id": "spirit-guardians",
    "name": "Spirit Guardians",
    "description": "15-ft. aura halves enemy speed; entry/start of turn: WIS save or 3d8 Radiant/Necrotic damage (half on save). Higher levels: +1d8 per slot above 3rd.",
    "name_fa": "ارواح نگهبان",
    "description_fa": "هاله ۱۵ فوتی دور شما؛ سرعت دشمنان نصف، ورود/شروع نوبت: WIS Save یا 3d8 Radiant/Necrotic (نصف در موفقیت). با اسلات بالاتر از ۳، +1d8.",
    "level": 3,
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
    "damage_type": "Radiant/Necrotic",
    "add_spell_mod": false,
    "upcast_dice": "1d8",
    "yadollah_page": 490
  },
  {
    "id": "spiritual-weapon",
    "name": "Spiritual Weapon",
    "description": "Bonus Action summons a floating weapon (60 ft.) making a melee spell attack for 1d8 + spellcasting mod Force (move 20 ft./strike via Bonus Action). +1d8 per 2 levels above 2nd.",
    "name_fa": "سلاح روحانی",
    "description_fa": "با بونس اکشن سلاحی شناور در ۶۰ فوتی احضار کرده و Melee Spell Attack برای 1d8 + مادیفایر جادوگری Force می‌زند (تکرار حمله و حرکت ۲۰ فوتی با بونس اکشن). با اسلات ۴/۶/۸، +1d8 هر ۲ سطح.",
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
    "description": "Next weapon hit deals +4d6 Psychic damage; WIS save or Disadv on attacks/checks and no Reactions until end of next turn.",
    "name_fa": "ضربه گیج‌کننده",
    "description_fa": "حمله بعدی با سلاح +4d6 Psychic می‌زند؛ WIS Save یا Disadv روی حمله و Ability Check و ممنوعیت Reaction تا پایان نوبت بعدی.",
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
    "description": "20-ft. radius heavily obscured nauseating gas; start of turn: CON save or spend Action retching (creatures that don't breathe are unaffected).",
    "name_fa": "ابر متعفن",
    "description_fa": "کره ۲۰ فوتی گاز تهوع‌آور (Heavily Obscured)؛ شروع نوبت: CON Save یا از دست دادن اکشن برای تهوع (موجودات غیرتنفس‌کننده مصونند).",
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
    "yadollah_page": 491,
    "aoe": {
      "shape": "sphere",
      "size_ft": 20
    }
  },
  {
    "id": "stone-shape",
    "name": "Stone Shape",
    "description": "Reshape a Medium or smaller stone object (or 5-ft. cube of stone wall) into any shape such as a door or coffer.",
    "name_fa": "شکل‌دادن سنگ",
    "description_fa": "شیء سنگی Medium یا کوچک‌تر (یا بخشی تا ۵ فوت از دیوار سنگی) را به شکل دلخواه (مثل در یا صندوق) تغییر می‌دهد.",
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
    "yadollah_page": 492,
    "aoe": {
      "shape": "cube",
      "size_ft": 5
    }
  },
  {
    "id": "stoneskin",
    "name": "Stoneskin",
    "description": "Touch a willing creature to grant Resistance to nonmagical Bludgeoning, Piercing, and Slashing damage for up to 1 hour (100 gp diamond dust).",
    "name_fa": "پوست سنگی",
    "description_fa": "موجود راضی لمس‌شده برای ۱ ساعت به آسیب‌های Bludgeoning، Piercing و Slashing غیرجادویی Resistance می‌گیرد (نیاز به گرد الماس ۱۰۰ gp).",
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
      "Land (Mountain) Druid",
      "Land Druid",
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
    "yadollah_page": 492,
    "material_cost_gp": 100,
    "material_consumed": true
  },
  {
    "id": "storm-of-vengeance",
    "name": "Storm of Vengeance",
    "description": "360-ft. radius storm deals escalating hazards over 10 rounds: R1 2d6 Thunder/Deaf, R2 1d6 Acid, R3 10d6 Lightning bolts, R4 2d6 Bludgeoning hail, then freezing gale.",
    "name_fa": "طوفان انتقام",
    "description_fa": "ابر طوفانی شعاع ۳۶۰ فوتی که تا ۱۰ دور هر نوبت اثر مرگباری می‌زند: دور ۱ (2d6 Thunder/Deaf)، دور ۲ (1d6 Acid)، دور ۳ (صاعقه 10d6 Lightning)، دور ۴ (2d6 Bludgeoning) و ادامه بوران.",
    "level": 9,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 Action",
    "casting_time_fa": "۱ اکشن",
    "action_type": "action",
    "range": "Sight",
    "range_fa": "در محدوده دید",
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
    "yadollah_page": 492,
    "aoe": {
      "shape": "sphere",
      "size_ft": 360
    }
  },
  {
    "id": "suggestion",
    "name": "Suggestion",
    "description": "One creature that hears/understands makes a WIS save or pursues a reasonable 1-to-2-sentence course of action for up to 8 hours.",
    "name_fa": "پیشنهاد",
    "description_fa": "یک موجود شنوا و فهمنده WIS Save می‌ریزد یا تا ۸ ساعت یک فعالیت منطقی یک یا دو جمله‌ای را انجام می‌دهد.",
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
    "description": "60-by-5-ft. line of sunlight; CON save or 6d8 Radiant damage and Blinded 1 turn (half on save). Repeat via Action each turn up to 1 minute.",
    "name_fa": "پرتوی خورشید",
    "description_fa": "خط ۶۰×۵ فوتی نور خورشید؛ CON Save یا 6d8 Radiant و نابینایی ۱ نوبته (نصف آسیب در موفقیت). تکرار با اکشن هر نوبت تا ۱ دقیقه.",
    "level": 6,
    "school": "Evocation",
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
    "yadollah_page": 493,
    "aoe": {
      "shape": "line",
      "size_ft": 5
    }
  },
  {
    "id": "sunburst",
    "name": "Sunburst",
    "description": "60-ft. radius burst of sunlight; CON save or 12d6 Radiant damage and Blinded up to 1 min (half on save; dispels magical darkness).",
    "name_fa": "انفجار خورشید",
    "description_fa": "کره ۶۰ فوتی درخشش خورشیدی؛ CON Save یا 12d6 Radiant و نابینایی تا ۱ دقیقه (نصف آسیب در موفقیت؛ تاریکی جادویی را باطل می‌کند).",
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
    "yadollah_page": 494,
    "aoe": {
      "shape": "sphere",
      "size_ft": 60
    }
  },
  {
    "id": "swift-quiver",
    "name": "Swift Quiver",
    "description": "Enchant your quiver with endless ammo and make 2 extra ranged weapon attacks as a Bonus Action each turn.",
    "name_fa": "ترکش سریع",
    "description_fa": "ترکش خودتان بی‌نهایت تیر جادویی می‌سازد و در هر نوبت می‌توانید با بونس اکشن ۲ حمله دوربرد اضافه بزنید.",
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
    "description": "Inscribe a hidden trigger glyph (60-ft. radius, 1,000 gp): choose Death (10d10 Necrotic), Discord, Fear, Hopelessness, Insanity, Pain, Sleep, or Stunning.",
    "name_fa": "نماد مرگبار",
    "description_fa": "علامتی مخفی با ماشه دلخواه حک می‌کند (شعاع ۶۰ فوت، نیاز به ۱۰۰۰ gp): یکی از ۸ اثر مرگ (10d10 Necrotic)، ناهماهنگی، ترس، ناامیدی، جنون، درد، خواب یا شوک.",
    "level": 7,
    "school": "Abjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
    "range": "Touch",
    "range_fa": "لمس",
    "components": [
      "V",
      "S",
      "M"
    ],
    "duration": "Until dispelled",
    "duration_fa": "تا زمان باطل شدن",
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
    "yadollah_page": 494,
    "material_cost_gp": 1000,
    "material_consumed": true,
    "aoe": {
      "shape": "sphere",
      "size_ft": 60
    }
  },
  {
    "id": "tashas-hideous-laughter",
    "name": "Tasha’s Hideous Laughter",
    "description": "Target (INT > 4) makes a WIS save or falls Prone and Incapacitated (repeat save end of turn, and with Adv on taking damage).",
    "name_fa": "خنده وحشتناک تاشا",
    "description_fa": "یک موجود (هوش بالای ۴) باید WIS Save بریزد یا Prone و Incapacitated شود (تکرار Save پایان هر نوبت و هنگام دمیج با Adv).",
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
    "description": "Use your Action each turn to move or restrain a creature (ability check vs STR) or object up to 1,000 lb. up to 30 ft.",
    "name_fa": "تله‌کینزی",
    "description_fa": "با اکشن هر نوبت یک موجود (چک توانایی در برابر STR) یا شیء تا ۱۰۰۰ پوند را تا ۳۰ فوت جابه‌جا یا مهار (Restrained) می‌کنید.",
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
    "description": "Establish a 24-hour mental link with a familiar creature on the same plane to share words, images, and senses.",
    "name_fa": "تله‌پاتی",
    "description_fa": "پیوند ذهنی ۲۴ ساعته با یک موجود آشنا در همان سطح هستی برای تبادل پیام، تصویر و حس.",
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
    "description": "Transport yourself and up to 8 willing allies to a destination on the same plane; d100 familiarity table determines accuracy.",
    "name_fa": "تلپورت",
    "description_fa": "شما و تا ۸ همراه راضی را به مقصدی در همان سطح هستی منتقل می‌کند؛ درصد موفقیت بر اساس میزان آشنایی با مقصد (d100).",
    "level": 7,
    "school": "Conjuration",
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
    "roll_type": "utility",
    "attack_type": null,
    "save_ability": null,
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 497
  },
  {
    "id": "teleportation-circle",
    "name": "Teleportation Circle",
    "description": "Open a 10-ft. portal to a known permanent teleportation circle sigil (casting daily for 1 year makes it permanent).",
    "name_fa": "دایره تلپورت",
    "description_fa": "دایره ۱۰ فوتی به نشانی یک دایره تلپورت دائمی شناخته‌شده باز می‌کند (اجرای هرروزه به مدت ۱ سال دائمی می‌شود).",
    "level": 5,
    "school": "Conjuration",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "yadollah_page": 498,
    "material_cost_gp": 50,
    "material_consumed": true
  },
  {
    "id": "tensers-floating-disk",
    "name": "Tenser’s Floating Disk",
    "description": "Create a 3-ft. diameter force disk (500 lb. capacity) that follows 20 ft. behind you for 1 hour.",
    "name_fa": "صفحه شناور تنسر",
    "description_fa": "صفحه‌ای نیرویی (قطر ۳ فوت، ظرفیت ۵۰۰ پوند) می‌سازد که ۱ ساعت با فاصله ۲۰ فوتی دنبالتان می‌آید.",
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
    "description": "Minor supernatural sign: triple voice volume, tremors, flicker/recolor flames, open/shut unlocked door, or alter eye appearance.",
    "name_fa": "شگفتی‌سازی",
    "description_fa": "جلوه جزئی فراطبیعی: سه‌برابر شدن صدا، لرزش زمین، تغییر رنگ/سوسوی شعله، باز/بسته‌شدن در یا تغییر رنگ چشم.",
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
    "description": "30-ft. melee spell attack for 1d6 Piercing damage; pulls Large or smaller target 10 ft. closer (2d6/3d6/4d6 at levels 5/11/17).",
    "name_fa": "شلاق خاردار",
    "description_fa": "Melee Spell Attack تا ۳۰ فوت برای 1d6 آسیب Piercing؛ هدف Large یا کوچک‌تر ۱۰ فوت به سمتتان کشیده می‌شود. در لول ۵/۱۱/۱۷: 2d6/3d6/4d6.",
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
    "upcast_dice": null,
    "yadollah_page": 499,
    "cantrip_scaling": {
      "mode": "dice",
      "tiers": {
        "1": "1d6",
        "5": "2d6",
        "11": "3d6",
        "17": "4d6"
      }
    }
  },
  {
    "id": "thunderous-smite",
    "name": "Thunderous Smite",
    "description": "Next melee weapon hit deals +2d6 Thunder damage; STR save or pushed 10 ft. away and knocked Prone.",
    "name_fa": "ضربه رعدآسا",
    "description_fa": "حمله بعدی با سلاح +2d6 Thunder می‌زند؛ STR Save یا ۱۰ فوت عقب‌راندن و افتادن به حالت Prone.",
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
    "description": "15-ft. cube wave from you; CON save or 2d8 Thunder damage and pushed 10 ft. (half on save, no push). Higher levels: +1d8 per slot above 1st.",
    "name_fa": "موج رعد",
    "description_fa": "مکعب ۱۵ فوتی از شما؛ CON Save یا 2d8 Thunder و ۱۰ فوت عقب‌راندن (نصف آسیب در موفقیت، بدون پرتاب). با اسلات بالاتر، +1d8.",
    "level": 1,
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
    "yadollah_page": 500,
    "aoe": {
      "shape": "cube",
      "size_ft": 15
    }
  },
  {
    "id": "time-stop",
    "name": "Time Stop",
    "description": "Gain 1d4+1 extra turns in a row (ends early if you affect another creature or an object held/worn by one).",
    "name_fa": "توقف زمان",
    "description_fa": "1d4+1 نوبت پشت‌سرهم رایگان می‌گیرید (تا وقتی به موجود دیگری اثر نگذارید یا جسم دست او را لمس نکنید).",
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
    "description": "For 1 hour, understand any spoken language and be understood by any creature that knows at least one language.",
    "name_fa": "زبان‌ها",
    "description_fa": "برای ۱ ساعت هدف هر زبانی را می‌فهمد و هنگام سخن‌گفتن هر موجودی که حداقل یک زبان می‌داند حرفش را درک می‌کند.",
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
    "description": "Link two Large or larger plants on the same plane as a magical portal for 1 round.",
    "name_fa": "انتقال از طریق گیاهان",
    "description_fa": "درگاه جادویی بین دو گیاه Large یا بزرگ‌تر در همان سطح هستی به مدت ۱ دور باز می‌کند.",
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
    "description": "Spend 5 ft. of movement to enter a tree your size or larger and exit a same-kind tree up to 500 ft. away.",
    "name_fa": "گام درختی",
    "description_fa": "با ۵ فوت حرکت وارد یک درخت هم‌اندازه یا بزرگ‌تر شده و از درختی هم‌نوع تا ۵۰۰ فوت دورتر خارج می‌شوید.",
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
    "description": "Transform a creature or object (WIS save if unwilling) into another creature/object; full 1-hour Concentration makes it permanent.",
    "name_fa": "دگرشکلی حقیقی",
    "description_fa": "موجود یا شیء (WIS Save برای ناراضی) را به موجود/شیء دیگر تبدیل می‌کند؛ حفظ تمرکز تا ۱ ساعت تغییر را دائمی می‌سازد.",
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
    "description": "Return a creature dead up to 200 years to life with full HP, even without a body (25,000 gp diamonds).",
    "name_fa": "رستاخیز حقیقی",
    "description_fa": "موجودی که حداکثر ۲۰۰ سال پیش مرده را با HP کامل و حتی بدون نیاز به جسد زنده می‌کند (نیاز به الماس ۲۵ هزار gp).",
    "level": 9,
    "school": "Necromancy",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 hour",
    "casting_time_fa": "۱ ساعت",
    "action_type": "long",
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
    "yadollah_page": 502,
    "material_cost_gp": 25000,
    "material_consumed": true
  },
  {
    "id": "true-seeing",
    "name": "True Seeing",
    "description": "Touch a willing creature to grant 120-ft. Truesight (sees invisible, illusions, shapechangers, magical darkness, Ethereal Plane) for 1 hour.",
    "name_fa": "دید حقیقی",
    "description_fa": "موجود لمس‌شده برای ۱ ساعت تا ۱۲۰ فوت Truesight (دیدن نامرئی، توهم، تغییرشکل، تاریکی جادویی و Ethereal Plane) می‌گیرد.",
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
    "yadollah_page": 502,
    "material_cost_gp": 25,
    "material_consumed": true
  },
  {
    "id": "true-strike",
    "name": "True Strike",
    "description": "Gain Advantage on your first attack roll against a chosen target within 30 ft. on your next turn.",
    "name_fa": "ضربه دقیق",
    "description_fa": "روی یک هدف تا ۳۰ فوت تمرکز می‌کنید تا اولین حمله بعدی‌تان در نوبت بعدی علیه او Advantage داشته باشد.",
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
    "description": "300x300x50 ft. wall of water sweeps 50 ft./round; STR save or 6d10 Bludgeoning initially (damage decreases by 1d10 each round).",
    "name_fa": "سونامی",
    "description_fa": "دیوار آبی ۳۰۰×۳۰۰×۵۰ فوتی که هر دور ۵۰ فوت پیش می‌رود؛ STR Save یا 6d10 Bludgeoning در شروع (هر دور 1d10 کمتر می‌شود).",
    "level": 8,
    "school": "Conjuration",
    "ritual": false,
    "concentration": true,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
    "range": "Sight",
    "range_fa": "در محدوده دید",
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
    "description": "Summon an invisible force servant (AC 10, HP 1, STR 2) for 1 hour to perform simple noncombat tasks.",
    "name_fa": "خدمتکار نامرئی",
    "description_fa": "خدمتکار نیرویی نامرئی (AC 10، HP 1، STR 2) به مدت ۱ ساعت برای کارهای ساده غیرمبارزاتی احضار می‌کند.",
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
    "description": "Action makes a melee spell attack for 3d6 Necrotic damage and heals you for half the damage dealt. Higher levels: +1d6 per slot above 3rd.",
    "name_fa": "لمس خون‌آشام",
    "description_fa": "هر نوبت با اکشن Melee Spell Attack برای 3d6 Necrotic و بازیابی HP برابر نصف آسیب واردشده. با اسلات بالاتر از ۳، +1d6.",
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
    "description": "Target that can hear makes a WIS save or takes 1d4 Psychic damage and has Disadv on its next attack (2d4/3d4/4d4 at levels 5/11/17).",
    "name_fa": "تمسخر گزنده",
    "description_fa": "یک موجود شنوا WIS Save می‌ریزد یا 1d4 Psychic خورده و روی اولین حمله بعدی‌اش Disadv می‌گیرد. در لول ۵/۱۱/۱۷: 2d4/3d4/4d4.",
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
    "upcast_dice": null,
    "yadollah_page": 504,
    "cantrip_scaling": {
      "mode": "dice",
      "tiers": {
        "1": "1d4",
        "5": "2d4",
        "11": "3d4",
        "17": "4d4"
      }
    }
  },
  {
    "id": "wall-of-fire",
    "name": "Wall of Fire",
    "description": "60x20 ft. wall or 20-ft. ring; DEX save on cast for 5d8 Fire (half on save), also deals 5d8 within 10 ft. of chosen side. Higher levels: +1d8 per slot above 4th.",
    "name_fa": "دیوار آتش",
    "description_fa": "دیوار ۶۰×۲۰ یا حلقه قطر ۲۰ فوت؛ هنگام ایجاد DEX Save یا 5d8 Fire (نصف در موفقیت)، همچنین ۱۰ فوتی یک سمت انتخابی آسیب می‌زند. با اسلات بالاتر از ۴، +1d8.",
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
    "description": "Invisible, immune-to-damage wall or dome blocks travel and spells (immune to Dispel Magic; destroyed only by Disintegrate).",
    "name_fa": "دیوار نیرو",
    "description_fa": "دیوار یا گنبد نامرئی غیرقابل‌عبور و آسیب‌ناپذیر (حتی در برابر Dispel Magic؛ فقط با Disintegrate نابود می‌شود).",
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
    "description": "Ice wall or dome (AC 12, HP 30 per 10-ft. section); DEX save on cast for 10d6 Cold (passing through breach: CON save or 5d6 Cold). Higher levels: +2d6 per slot above 6th.",
    "name_fa": "دیوار یخ",
    "description_fa": "دیوار/گنبد یخی (AC 12، HP 30 به ازای هر بخش ۱۰ فوتی)؛ هنگام ایجاد DEX Save یا 10d6 Cold (عبور از شکاف: CON Save یا 5d6 Cold). با اسلات بالاتر از ۶، +2d6.",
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
    "description": "Create up to ten 10x10x6-in. stone panels (full 10-min Concentration makes permanent; DEX save avoids being trapped).",
    "name_fa": "دیوار سنگ",
    "description_fa": "تا ۱۰ پنل سنگی ضخیم می‌سازد (حفظ تمرکز تا پایان ۱۰ دقیقه دیوار را دائمی می‌کند؛ DEX Save برای جلوگیری از محبوس‌شدن).",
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
    "description": "Dense thorny wall (4 ft. movement per 1 ft.); cast DEX save or 7d8 Piercing, moving through CON save or 7d8 Slashing. Higher levels: +1d8 per slot above 6th.",
    "name_fa": "دیوار خار",
    "description_fa": "دیوار خاردار ضخیم (هر ۴ فوت حرکت = ۱ فوت پیشرفت)؛ هنگام ایجاد DEX Save یا 7d8 Piercing، عبور CON Save یا 7d8 Slashing. با اسلات بالاتر از ۶، +1d8.",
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
    "description": "Touch willing ally (1 hour, within 60 ft.): +1 AC, +1 to saves, and Resistance to all damage, but you take the same damage they take.",
    "name_fa": "پیوند محافظ",
    "description_fa": "به موجود لمس‌شده تا ۱ ساعت (تا فاصله ۶۰ فوتی) +1 AC، +1 به Saveها و مقاومت همه‌جانبه می‌دهد، اما شما نیز نصف آسیب او را می‌خورید.",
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
    "yadollah_page": 507,
    "material_cost_gp": 100,
    "material_consumed": false
  },
  {
    "id": "water-breathing",
    "name": "Water Breathing",
    "description": "Up to 10 willing creatures within 30 ft. can breathe underwater for 24 hours.",
    "name_fa": "تنفس زیر آب",
    "description_fa": "تا ۱۰ موجود در ۳۰ فوتی به مدت ۲۴ ساعت توانایی تنفس زیر آب می‌گیرند.",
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
    "description": "Up to 10 willing creatures within 30 ft. can walk across liquids (water, acid, snow, lava still burns) as solid ground for 1 hour.",
    "name_fa": "راه‌رفتن روی آب",
    "description_fa": "تا ۱۰ موجود در ۳۰ فوتی برای ۱ ساعت روی مایعات (آب، اسید، برف، گدازه با حفظ آسیب گرما) مانند زمین جامد حرکت می‌کنند.",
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
    "description": "20-ft. cube of sticky webs (difficult terrain, lightly obscured); DEX save or Restrained (Action STR check escapes; igniting deals 2d4 Fire).",
    "name_fa": "تار عنکبوت",
    "description_fa": "مکعب ۲۰ فوتی تار چسبنده (زمین دشوار، Lightly Obscured)؛ DEX Save یا Restrained (رهایی با STR Check؛ آتش‌زدن 2d4 Fire می‌زند).",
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
    "damage_dice": null,
    "damage_type": null,
    "add_spell_mod": false,
    "upcast_dice": null,
    "yadollah_page": 508,
    "aoe": {
      "shape": "cube",
      "size_ft": 20
    }
  },
  {
    "id": "weird",
    "name": "Weird",
    "description": "30-ft. radius sphere of terror; WIS save or Frightened, repeating WIS save at end of each turn or taking 4d10 Psychic damage.",
    "name_fa": "وحشت هولناک",
    "description_fa": "هر موجود در کره ۳۰ فوتی WIS Save می‌ریزد یا Frightened شده و پایان هر نوبت پس از شکست دوباره 4d10 Psychic می‌خورد.",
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
    "yadollah_page": 508,
    "aoe": {
      "shape": "sphere",
      "size_ft": 30
    }
  },
  {
    "id": "wind-walk",
    "name": "Wind Walk",
    "description": "You and up to 10 willing allies become mist clouds (300-ft. fly speed, nonmagical damage resistance) for 8 hours.",
    "name_fa": "بادپیمایی",
    "description_fa": "شما و تا ۱۰ همراه برای ۸ ساعت به ابر مهی با سرعت پرواز ۳۰۰ فوت و مقاومت آسیب‌های غیرجادویی تبدیل می‌شوید.",
    "level": 6,
    "school": "Transmutation",
    "ritual": false,
    "concentration": false,
    "casting_time": "1 minute",
    "casting_time_fa": "۱ دقیقه",
    "action_type": "long",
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
    "description": "50x15x1 ft. wall of strong wind; STR save or 3d8 Bludgeoning (half on save); deflects ordinary arrows, bolts, and gases.",
    "name_fa": "دیوار باد",
    "description_fa": "دیوار ۵۰×۱۵×۱ فوتی باد شدید؛ STR Save یا 3d8 Bludgeoning (نصف در موفقیت) و انحراف تیرهای معمولی و گازها.",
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
    "description": "Duplicate any 8th-level or lower spell with no components/requirements, or bend reality (non-duplication risks 1-in-3 permanent loss of Wish).",
    "name_fa": "آرزو",
    "description_fa": "هر اسپل لول ۸ یا پایین‌تر را بدون جزء و پیش‌نیاز کپی می‌کند، یا اثری عظیم می‌آفریند (استفاده غیرکپی ریسک ۱/۳ از دست دادن همیشگی Wish دارد).",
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
    "id": "witch-bolt",
    "name": "Witch Bolt",
    "description": "Ranged spell attack for 1d12 Lightning damage; maintain with Action each turn within 30 ft. for auto 1d12 Lightning. Higher levels: +1d12 initial per slot above 1st.",
    "name_fa": "آذرخش جادوگر",
    "description_fa": "Ranged Spell Attack برای 1d12 Lightning؛ تا پایان تمرکز در ۳۰ فوتی با اکشن هر نوبت 1d12 خودکار ادامه می‌یابد. با اسلات بالاتر، +1d12 اولیه.",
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
    "description": "Instantly teleport yourself and up to 5 willing allies to a previously designated sanctuary on the same plane.",
    "name_fa": "کلام بازگشت",
    "description_fa": "شما و تا ۵ همراه راضی فوراً به پناهگاه مقدس ازپیش‌تعیین‌شده (با همان سطح هستی) تلپورت می‌کنید.",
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
    "description": "Next melee weapon hit deals +1d6 Psychic damage; WIS save or Frightened until spell ends (Action WIS check ends).",
    "name_fa": "ضربه خشمگین",
    "description_fa": "حمله بعدی با سلاح +1d6 Psychic می‌زند؛ WIS Save یا Frightened تا پایان اسپل (رهایی با اکشن و WIS Check).",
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
    "description": "15-ft. radius sphere; entry/start of turn CHA save or unable to speak a deliberate lie for 10 minutes (caster knows save outcomes).",
    "name_fa": "منطقه حقیقت",
    "description_fa": "کره ۱۵ فوتی؛ ورود/شروع نوبت CHA Save یا ناتوانی از دروغ‌گویی عمدی به مدت ۱۰ دقیقه (آگاهی جادوگر از نتیجه Save).",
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
    "yadollah_page": 511,
    "aoe": {
      "shape": "sphere",
      "size_ft": 15
    }
  }
];

/**
 * Find a spell by slug id or case-insensitive EN / FA name.
 */
export function findSpellByIdOrName(query) {
  if (!query) return null;
  const q = String(query).trim().toLowerCase();
  return (
    YADOLLAH_SPELLS.find(
      (s) =>
        s.id === q ||
        s.name.toLowerCase() === q ||
        (s.name_fa && s.name_fa.toLowerCase() === q)
    ) || null
  );
}

/**
 * Filter spells available to a class (optionally including subclass bonus spells).
 */
export function getSpellsForClass(className, subclassName = null) {
  const cNorm = String(className || '').trim().toLowerCase();
  const sNorm = subclassName ? String(subclassName).trim().toLowerCase() : null;
  return YADOLLAH_SPELLS.filter((sp) => {
    const matchClass = sp.classes.some((c) => c.toLowerCase() === cNorm);
    const matchSub = sNorm
      ? sp.subclasses.some((sc) => sc.toLowerCase().includes(sNorm))
      : false;
    return matchClass || matchSub;
  });
}

/**
 * Bilingual search across EN name, FA name, school, EN description, and FA summary.
 */
export function searchSpells(query, list = YADOLLAH_SPELLS) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return list;
  return list.filter(
    (sp) =>
      sp.name.toLowerCase().includes(q) ||
      (sp.name_fa && sp.name_fa.toLowerCase().includes(q)) ||
      (sp.description && sp.description.toLowerCase().includes(q)) ||
      (sp.description_fa && sp.description_fa.toLowerCase().includes(q)) ||
      sp.school.toLowerCase().includes(q)
  );
}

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

export default {
  SPELL_CLASSES,
  SPELL_SCHOOLS,
  YADOLLAH_SPELLS,
  findSpellByIdOrName,
  getSpellsForClass,
  searchSpells,
};
