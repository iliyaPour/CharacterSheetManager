// Selectable Class & Feat Sub-Options — v1.6.2
// Extracted directly from Yadollah's Guide to D&D:
//   - Battle Master Maneuvers (16, pp. 148-149) — Fighter Battle Master & Martial Adept feat
//   - Way of the Four Elements Disciplines (17, pp. 162-164) — Monk Four Elements
//   - Sorcerer Metamagic Options (8, pp. 216-217) — Sorcerer & Metamagic Adept feat
// Drop directly into: resources/js/data/yadollahClassOptions.js

export const BATTLE_MASTER_MANEUVERS = [
  {
    "id": "commanders-strike",
    "name": "Commander's Strike",
    "name_fa": "ضربه فرمانده",
    "yadollah_page": 148,
    "action_type": "bonus",
    "uses_save": false,
    "save_ability": null,
    "adds_die_to": "ally_damage",
    "summary": "Forgo 1 attack during Attack action + Bonus Action + 1 die: an ally who sees/hears you uses Reaction to make 1 weapon attack adding the Superiority Die to damage.",
    "summary_fa": "چشم‌پوشی از ۱ حمله + بونس اکشن + ۱ تاس: یار شما با Reaction یک حمله سلاح زده و تاس برتری را به دمیج آن اضافه می‌کند.",
    "roll_config": {
      "kind": "damage",
      "dice": "superiority_die",
      "label": "Commander's Strike",
      "resource_key": "superiority_dice",
      "resource_cost": 1
    }
  },
  {
    "id": "disarming-attack",
    "name": "Disarming Attack",
    "name_fa": "حمله خلع سلاح",
    "yadollah_page": 148,
    "action_type": "special",
    "uses_save": true,
    "save_ability": "STR",
    "adds_die_to": "damage",
    "summary": "On weapon hit, add Superiority Die to damage; target makes STR save or drops 1 chosen held item at its feet.",
    "summary_fa": "در اصابت سلاح، تاس برتری به دمیج اضافه می‌شود؛ هدف باید STR Save بریزد یا یک شیء انتخابی دستش را زمین بیندازد.",
    "roll_config": {
      "kind": "damage",
      "dice": "superiority_die",
      "save_ability": "STR",
      "dc": "maneuver_dc",
      "label": "Disarming Attack",
      "resource_key": "superiority_dice",
      "resource_cost": 1
    }
  },
  {
    "id": "distracting-strike",
    "name": "Distracting Strike",
    "name_fa": "ضربه حواس‌پرت‌کن",
    "yadollah_page": 148,
    "action_type": "special",
    "uses_save": false,
    "save_ability": null,
    "adds_die_to": "damage",
    "summary": "On weapon hit, add Superiority Die to damage; the next attack roll against the target by another creature before your next turn has Advantage.",
    "summary_fa": "در اصابت سلاح، تاس برتری به دمیج اضافه می‌شود و حمله بعدی یار شما علیه هدف تا قبل از نوبت بعدی‌تان Advantage می‌گیرد.",
    "roll_config": {
      "kind": "damage",
      "dice": "superiority_die",
      "label": "Distracting Strike",
      "resource_key": "superiority_dice",
      "resource_cost": 1
    }
  },
  {
    "id": "evasive-footwork",
    "name": "Evasive Footwork",
    "name_fa": "پایکوبی گریزپا",
    "yadollah_page": 148,
    "action_type": "special",
    "uses_save": false,
    "save_ability": null,
    "adds_die_to": "ac",
    "summary": "When moving, roll 1 Superiority Die and add the result to your AC until you stop moving.",
    "summary_fa": "هنگام حرکت، ۱ تاس برتری بریزید و تا پایان حرکت خود آن را به AC اضافه کنید.",
    "roll_config": {
      "kind": "utility",
      "dice": "superiority_die",
      "label": "Evasive Footwork (+AC)",
      "resource_key": "superiority_dice",
      "resource_cost": 1
    }
  },
  {
    "id": "feinting-attack",
    "name": "Feinting Attack",
    "name_fa": "حمله فریبنده",
    "yadollah_page": 148,
    "action_type": "bonus",
    "uses_save": false,
    "save_ability": null,
    "adds_die_to": "damage",
    "summary": "Bonus Action + 1 die on target within 5 ft.: gain Advantage on your next attack roll against it this turn and add the Superiority Die to damage on hit.",
    "summary_fa": "بونس اکشن + ۱ تاس روی دشمن ۵ فوتی: حمله بعدی این نوبت علیه او Advantage می‌گیرد و در اصابت تاس برتری به دمیج اضافه می‌شود.",
    "roll_config": {
      "kind": "damage",
      "dice": "superiority_die",
      "label": "Feinting Attack",
      "resource_key": "superiority_dice",
      "resource_cost": 1
    }
  },
  {
    "id": "goading-attack",
    "name": "Goading Attack",
    "name_fa": "حمله تحریک‌کننده",
    "yadollah_page": 148,
    "action_type": "special",
    "uses_save": true,
    "save_ability": "WIS",
    "adds_die_to": "damage",
    "summary": "On weapon hit, add Superiority Die to damage; target makes WIS save or has Disadvantage on attacks against anyone other than you until end of your next turn.",
    "summary_fa": "در اصابت سلاح، تاس برتری به دمیج اضافه می‌شود؛ هدف باید WIS Save بریزد یا در حمله به دیگران تا پایان نوبت بعدی Disadv بگیرد.",
    "roll_config": {
      "kind": "damage",
      "dice": "superiority_die",
      "save_ability": "WIS",
      "dc": "maneuver_dc",
      "label": "Goading Attack",
      "resource_key": "superiority_dice",
      "resource_cost": 1
    }
  },
  {
    "id": "lunging-attack",
    "name": "Lunging Attack",
    "name_fa": "حمله کشیده",
    "yadollah_page": 148,
    "action_type": "special",
    "uses_save": false,
    "save_ability": null,
    "adds_die_to": "damage",
    "summary": "Increase your melee weapon attack reach by +5 ft. for that attack; on hit, add the Superiority Die to damage.",
    "summary_fa": "بُرد حمله نزدیک خود را برای آن ضربه ۵ فوت بیشتر کنید و در اصابت تاس برتری را به دمیج اضافه کنید.",
    "roll_config": {
      "kind": "damage",
      "dice": "superiority_die",
      "label": "Lunging Attack",
      "resource_key": "superiority_dice",
      "resource_cost": 1
    }
  },
  {
    "id": "maneuvering-attack",
    "name": "Maneuvering Attack",
    "name_fa": "حمله مانوری",
    "yadollah_page": 148,
    "action_type": "special",
    "uses_save": false,
    "save_ability": null,
    "adds_die_to": "damage",
    "summary": "On weapon hit, add Superiority Die to damage; 1 ally who sees/hears you uses Reaction to move up to half its speed without provoking AoO from the target.",
    "summary_fa": "در اصابت سلاح، تاس برتری به دمیج اضافه می‌شود و یک یار با Reaction تا نصف سرعتش بدون AoO از هدف حرکت می‌کند.",
    "roll_config": {
      "kind": "damage",
      "dice": "superiority_die",
      "label": "Maneuvering Attack",
      "resource_key": "superiority_dice",
      "resource_cost": 1
    }
  },
  {
    "id": "menacing-attack",
    "name": "Menacing Attack",
    "name_fa": "حمله هراس‌انگیز",
    "yadollah_page": 149,
    "action_type": "special",
    "uses_save": true,
    "save_ability": "WIS",
    "adds_die_to": "damage",
    "summary": "On weapon hit, add Superiority Die to damage; target makes WIS save or is Frightened of you until end of your next turn.",
    "summary_fa": "در اصابت سلاح، تاس برتری به دمیج اضافه می‌شود؛ هدف باید WIS Save بریزد یا تا پایان نوبت بعدی Frightened شود.",
    "roll_config": {
      "kind": "damage",
      "dice": "superiority_die",
      "save_ability": "WIS",
      "dc": "maneuver_dc",
      "label": "Menacing Attack",
      "resource_key": "superiority_dice",
      "resource_cost": 1
    }
  },
  {
    "id": "parry",
    "name": "Parry",
    "name_fa": "دفع ضربه",
    "yadollah_page": 149,
    "action_type": "reaction",
    "uses_save": false,
    "save_ability": null,
    "adds_die_to": "reduction",
    "summary": "Reaction when damaged by a melee attack: reduce incoming damage by Superiority Die + DEX modifier.",
    "summary_fa": "ری‌اکشن هنگام خوردن ضربه نزدیک: کاهش آسیب به اندازه تاس برتری + مادیفایر DEX.",
    "roll_config": {
      "kind": "reduction",
      "dice": "superiority_die",
      "mod_formula": "dex_mod",
      "label": "Parry",
      "resource_key": "superiority_dice",
      "resource_cost": 1
    }
  },
  {
    "id": "precision-attack",
    "name": "Precision Attack",
    "name_fa": "حمله دقیق",
    "yadollah_page": 149,
    "action_type": "special",
    "uses_save": false,
    "save_ability": null,
    "adds_die_to": "attack",
    "summary": "Add 1 Superiority Die to a weapon attack roll (usable after seeing the roll, before DM declares hit/miss).",
    "summary_fa": "افزودن ۱ تاس برتری به Attack Roll سلاح (حتی پس از دیدن تاس، پیش از اعلام نتیجه توسط DM).",
    "roll_config": {
      "kind": "check",
      "dice": "superiority_die",
      "label": "Precision Attack (+Hit)",
      "resource_key": "superiority_dice",
      "resource_cost": 1
    }
  },
  {
    "id": "pushing-attack",
    "name": "Pushing Attack",
    "name_fa": "حمله هل‌دهنده",
    "yadollah_page": 149,
    "action_type": "special",
    "uses_save": true,
    "save_ability": "STR",
    "adds_die_to": "damage",
    "summary": "On weapon hit, add Superiority Die to damage; Large or smaller target makes STR save or is pushed up to 15 ft. away.",
    "summary_fa": "در اصابت سلاح، تاس برتری به دمیج اضافه می‌شود؛ هدف Large یا کوچک‌تر باید STR Save بریزد یا تا ۱۵ فوت عقب پرت شود.",
    "roll_config": {
      "kind": "damage",
      "dice": "superiority_die",
      "save_ability": "STR",
      "dc": "maneuver_dc",
      "label": "Pushing Attack",
      "resource_key": "superiority_dice",
      "resource_cost": 1
    }
  },
  {
    "id": "rally",
    "name": "Rally",
    "name_fa": "روحیه‌بخشی",
    "yadollah_page": 149,
    "action_type": "bonus",
    "uses_save": false,
    "save_ability": null,
    "adds_die_to": "temp_hp",
    "summary": "Bonus Action + 1 die: 1 ally who sees/hears you gains Temp HP equal to Superiority Die + CHA modifier.",
    "summary_fa": "بونس اکشن + ۱ تاس: به یک یار جان موقت (Temp HP) برابر تاس برتری + مادیفایر CHA بدهید.",
    "roll_config": {
      "kind": "heal",
      "dice": "superiority_die",
      "mod_formula": "cha_mod",
      "label": "Rally (Temp HP)",
      "resource_key": "superiority_dice",
      "resource_cost": 1
    }
  },
  {
    "id": "riposte",
    "name": "Riposte",
    "name_fa": "ضدحمله",
    "yadollah_page": 149,
    "action_type": "reaction",
    "uses_save": false,
    "save_ability": null,
    "adds_die_to": "damage",
    "summary": "Reaction when a creature misses you with a melee attack: make 1 melee weapon attack against it, adding the Superiority Die to damage on hit.",
    "summary_fa": "ری‌اکشن هنگام خطا رفتن حمله نزدیک دشمن: ۱ حمله نزدیک بزنید و در اصابت تاس برتری را به دمیج اضافه کنید.",
    "roll_config": {
      "kind": "damage",
      "dice": "superiority_die",
      "label": "Riposte",
      "resource_key": "superiority_dice",
      "resource_cost": 1
    }
  },
  {
    "id": "sweeping-attack",
    "name": "Sweeping Attack",
    "name_fa": "حمله جاروبی",
    "yadollah_page": 149,
    "action_type": "special",
    "uses_save": false,
    "save_ability": null,
    "adds_die_to": "damage",
    "summary": "On melee weapon hit, if your original attack roll also beats the AC of another creature within 5 ft., deal Superiority Die damage (same type) to that second creature.",
    "summary_fa": "در اصابت نزدیک، اگر عدد حمله شما از AC دشمن دیگری در ۵ فوتی هم بیشتر باشد، به او به اندازه تاس برتری آسیب بزنید.",
    "roll_config": {
      "kind": "damage",
      "dice": "superiority_die",
      "label": "Sweeping Attack",
      "resource_key": "superiority_dice",
      "resource_cost": 1
    }
  },
  {
    "id": "trip-attack",
    "name": "Trip Attack",
    "name_fa": "حمله زمین‌گیر",
    "yadollah_page": 149,
    "action_type": "special",
    "uses_save": true,
    "save_ability": "STR",
    "adds_die_to": "damage",
    "summary": "On weapon hit, add Superiority Die to damage; Large or smaller target makes STR save or is knocked Prone.",
    "summary_fa": "در اصابت سلاح، تاس برتری به دمیج اضافه می‌شود؛ هدف Large یا کوچک‌تر باید STR Save بریزد یا Prone شود.",
    "roll_config": {
      "kind": "damage",
      "dice": "superiority_die",
      "save_ability": "STR",
      "dc": "maneuver_dc",
      "label": "Trip Attack",
      "resource_key": "superiority_dice",
      "resource_cost": 1
    }
  }
];

export const ELEMENTAL_DISCIPLINES = [
  {
    "id": "elemental-attunement",
    "name": "Elemental Attunement",
    "name_fa": "همسویی با عناصر",
    "yadollah_page": 162,
    "min_level": 3,
    "ki_cost": 0,
    "action_type": "action",
    "grants_spell": null,
    "save_ability": null,
    "summary": "Minor elemental control within 30 ft.: harmless sensory cue, light/snuff small flame, chill/warm 1 lb. material, or shape 1-ft. cube of earth/fire/water/mist for 1 min.",
    "summary_fa": "کنترل جزئی عناصر در ۳۰ فوتی (رایگان و همیشه شناخته‌شده): اثر حسی، روشن/خاموش‌کردن شعله کوچک، گرم/سرد کردن یا شکل‌دادن مکعب ۱ فوتی."
  },
  {
    "id": "fangs-of-the-fire-snake",
    "name": "Fangs of the Fire Snake",
    "name_fa": "نیش مار آتشین",
    "yadollah_page": 163,
    "min_level": 3,
    "ki_cost": 1,
    "action_type": "special",
    "grants_spell": null,
    "save_ability": null,
    "summary": "Spend 1 Ki on Attack action: unarmed reach +10 ft. and Fire damage this turn; spend +1 Ki on hit for +1d10 Fire damage.",
    "summary_fa": "خرج ۱ Ki هنگام Attack: افزایش بُرد ضربات بی‌سلاح +۱۰ فوت و دمیج Fire در این نوبت؛ خرج +۱ Ki در اصابت برای +1d10 Fire.",
    "roll_config": {
      "kind": "damage",
      "dice": "1d10",
      "damage_type": "Fire",
      "label": "Fangs of the Fire Snake",
      "resource_key": "ki",
      "resource_cost": 1
    }
  },
  {
    "id": "fist-of-four-thunders",
    "name": "Fist of Four Thunders",
    "name_fa": "مشت چهار رعد",
    "yadollah_page": 163,
    "min_level": 3,
    "ki_cost": 2,
    "action_type": "action",
    "grants_spell": "Thunderwave",
    "save_ability": "CON",
    "summary": "Spend 2 Ki to cast Thunderwave (+1 Ki per upcast level up to Monk Ki cap).",
    "summary_fa": "خرج ۲ Ki برای اجرای اسپل Thunderwave (+۱ Ki برای هر سطح Upcast).",
    "roll_config": {
      "kind": "save",
      "dice": "2d8",
      "damage_type": "Thunder",
      "save_ability": "CON",
      "dc": "ki_dc",
      "label": "Fist of Four Thunders",
      "resource_key": "ki",
      "resource_cost": 2
    }
  },
  {
    "id": "fist-of-unbroken-air",
    "name": "Fist of Unbroken Air",
    "name_fa": "مشت هوای فشرده",
    "yadollah_page": 163,
    "min_level": 3,
    "ki_cost": 2,
    "action_type": "action",
    "grants_spell": null,
    "save_ability": "STR",
    "summary": "Spend 2 Ki (30 ft.): STR save or 3d10 Bludgeoning (+1d10 per extra Ki), pushed 20 ft., and knocked Prone (half dmg on save). (PDF p.163 prints 'Unbroken Air'.)",
    "summary_fa": "خرج ۲ Ki در ۳۰ فوتی: STR Save یا 3d10 Bludgeoning (+1d10 به‌ازای هر Ki اضافه)، پرتاب ۲۰ فوت و Prone (نصف آسیب در موفقیت).",
    "roll_config": {
      "kind": "save",
      "dice": "3d10",
      "damage_type": "Bludgeoning",
      "save_ability": "STR",
      "dc": "ki_dc",
      "label": "Fist of Unbroken Air",
      "resource_key": "ki",
      "resource_cost": 2
    }
  },
  {
    "id": "rush-of-the-gale-spirits",
    "name": "Rush of the Gale Spirits",
    "name_fa": "یورش ارواح تندباد",
    "yadollah_page": 163,
    "min_level": 3,
    "ki_cost": 2,
    "action_type": "action",
    "grants_spell": "Gust of Wind",
    "save_ability": "STR",
    "summary": "Spend 2 Ki to cast Gust of Wind.",
    "summary_fa": "خرج ۲ Ki برای اجرای اسپل Gust of Wind."
  },
  {
    "id": "shape-the-flowing-river",
    "name": "Shape the Flowing River",
    "name_fa": "شکل‌دهی رود جاری",
    "yadollah_page": 163,
    "min_level": 3,
    "ki_cost": 1,
    "action_type": "action",
    "grants_spell": null,
    "save_ability": null,
    "summary": "Spend 1 Ki (120 ft., 30-ft. area): freeze/melt water or reshape ice (walls, pillars, trenches; cannot trap or damage directly).",
    "summary_fa": "خرج ۱ Ki در ۱۲۰ فوتی (ناحیه ۳۰ فوت): تبدیل آب به یخ/برعکس و شکل‌دادن یخ (دیوار، ستون، سنگر)."
  },
  {
    "id": "sweeping-cinder-strike",
    "name": "Sweeping Cinder Strike",
    "name_fa": "ضربه خاکستر سوزان",
    "yadollah_page": 163,
    "min_level": 3,
    "ki_cost": 2,
    "action_type": "action",
    "grants_spell": "Burning Hands",
    "save_ability": "DEX",
    "summary": "Spend 2 Ki to cast Burning Hands (+1 Ki per upcast level). (PDF p.163 typo prints 'Seeping Cinder Strike'.)",
    "summary_fa": "خرج ۲ Ki برای اجرای اسپل Burning Hands (+۱ Ki برای هر سطح Upcast).",
    "roll_config": {
      "kind": "save",
      "dice": "3d6",
      "damage_type": "Fire",
      "save_ability": "DEX",
      "dc": "ki_dc",
      "label": "Sweeping Cinder Strike",
      "resource_key": "ki",
      "resource_cost": 2
    }
  },
  {
    "id": "water-whip",
    "name": "Water Whip",
    "name_fa": "شلاق آب",
    "yadollah_page": 163,
    "min_level": 3,
    "ki_cost": 2,
    "action_type": "action",
    "grants_spell": null,
    "save_ability": "DEX",
    "summary": "Spend 2 Ki (30 ft.): DEX save or 3d10 Bludgeoning (+1d10 per extra Ki) and either Prone or pulled 25 ft. closer (half dmg on save).",
    "summary_fa": "خرج ۲ Ki در ۳۰ فوتی: DEX Save یا 3d10 Bludgeoning (+1d10 به‌ازای هر Ki اضافه) و Prone یا کشیدن ۲۵ فوت (نصف آسیب در موفقیت).",
    "roll_config": {
      "kind": "save",
      "dice": "3d10",
      "damage_type": "Bludgeoning",
      "save_ability": "DEX",
      "dc": "ki_dc",
      "label": "Water Whip",
      "resource_key": "ki",
      "resource_cost": 2
    }
  },
  {
    "id": "clench-of-the-north-wind",
    "name": "Clench of the North Wind",
    "name_fa": "چنگال باد شمال",
    "yadollah_page": 162,
    "min_level": 6,
    "ki_cost": 3,
    "action_type": "action",
    "grants_spell": "Hold Person",
    "save_ability": "WIS",
    "summary": "Spend 3 Ki to cast Hold Person (+1 Ki per upcast level).",
    "summary_fa": "خرج ۳ Ki برای اجرای اسپل Hold Person (+۱ Ki برای هر سطح Upcast)."
  },
  {
    "id": "gong-of-the-summit",
    "name": "Gong of the Summit",
    "name_fa": "ناقوس قله",
    "yadollah_page": 163,
    "min_level": 6,
    "ki_cost": 3,
    "action_type": "action",
    "grants_spell": "Shatter",
    "save_ability": "CON",
    "summary": "Spend 3 Ki to cast Shatter (+1 Ki per upcast level).",
    "summary_fa": "خرج ۳ Ki برای اجرای اسپل Shatter (+۱ Ki برای هر سطح Upcast).",
    "roll_config": {
      "kind": "save",
      "dice": "3d8",
      "damage_type": "Thunder",
      "save_ability": "CON",
      "dc": "ki_dc",
      "label": "Gong of the Summit",
      "resource_key": "ki",
      "resource_cost": 3
    }
  },
  {
    "id": "flames-of-the-phoenix",
    "name": "Flames of the Phoenix",
    "name_fa": "شعله‌های ققنوس",
    "yadollah_page": 163,
    "min_level": 11,
    "ki_cost": 4,
    "action_type": "action",
    "grants_spell": "Fireball",
    "save_ability": "DEX",
    "summary": "Spend 4 Ki to cast Fireball (+1 Ki per upcast level).",
    "summary_fa": "خرج ۴ Ki برای اجرای اسپل Fireball (+۱ Ki برای هر سطح Upcast).",
    "roll_config": {
      "kind": "save",
      "dice": "8d6",
      "damage_type": "Fire",
      "save_ability": "DEX",
      "dc": "ki_dc",
      "label": "Flames of the Phoenix",
      "resource_key": "ki",
      "resource_cost": 4
    }
  },
  {
    "id": "mist-stance",
    "name": "Mist Stance",
    "name_fa": "حالت مه",
    "yadollah_page": 163,
    "min_level": 11,
    "ki_cost": 4,
    "action_type": "action",
    "grants_spell": "Gaseous Form",
    "save_ability": null,
    "summary": "Spend 4 Ki to cast Gaseous Form on yourself.",
    "summary_fa": "خرج ۴ Ki برای اجرای اسپل Gaseous Form روی خود."
  },
  {
    "id": "ride-the-wind",
    "name": "Ride the Wind",
    "name_fa": "سوار بر باد",
    "yadollah_page": 163,
    "min_level": 11,
    "ki_cost": 4,
    "action_type": "action",
    "grants_spell": "Fly",
    "save_ability": null,
    "summary": "Spend 4 Ki to cast Fly on yourself.",
    "summary_fa": "خرج ۴ Ki برای اجرای اسپل Fly روی خود."
  },
  {
    "id": "breath-of-winter",
    "name": "Breath of Winter",
    "name_fa": "نفس زمستان",
    "yadollah_page": 162,
    "min_level": 17,
    "ki_cost": 6,
    "action_type": "action",
    "grants_spell": "Cone of Cold",
    "save_ability": "CON",
    "summary": "Spend 6 Ki to cast Cone of Cold.",
    "summary_fa": "خرج ۶ Ki برای اجرای اسپل Cone of Cold.",
    "roll_config": {
      "kind": "save",
      "dice": "8d8",
      "damage_type": "Cold",
      "save_ability": "CON",
      "dc": "ki_dc",
      "label": "Breath of Winter",
      "resource_key": "ki",
      "resource_cost": 6
    }
  },
  {
    "id": "eternal-mountain-defense",
    "name": "Eternal Mountain Defense",
    "name_fa": "دفاع کوهستان جاویدان",
    "yadollah_page": 163,
    "min_level": 17,
    "ki_cost": 5,
    "action_type": "action",
    "grants_spell": "Stoneskin",
    "save_ability": null,
    "summary": "Spend 5 Ki to cast Stoneskin on yourself.",
    "summary_fa": "خرج ۵ Ki برای اجرای اسپل Stoneskin روی خود."
  },
  {
    "id": "river-of-hungry-flame",
    "name": "River of Hungry Flame",
    "name_fa": "رود شعله گرسنه",
    "yadollah_page": 163,
    "min_level": 17,
    "ki_cost": 5,
    "action_type": "action",
    "grants_spell": "Wall of Fire",
    "save_ability": "DEX",
    "summary": "Spend 5 Ki to cast Wall of Fire (+1 Ki per upcast level).",
    "summary_fa": "خرج ۵ Ki برای اجرای اسپل Wall of Fire (+۱ Ki برای هر سطح Upcast).",
    "roll_config": {
      "kind": "save",
      "dice": "5d8",
      "damage_type": "Fire",
      "save_ability": "DEX",
      "dc": "ki_dc",
      "label": "River of Hungry Flame",
      "resource_key": "ki",
      "resource_cost": 5
    }
  },
  {
    "id": "wave-of-rolling-earth",
    "name": "Wave of Rolling Earth",
    "name_fa": "موج زمین غلتان",
    "yadollah_page": 164,
    "min_level": 17,
    "ki_cost": 6,
    "action_type": "action",
    "grants_spell": "Wall of Stone",
    "save_ability": null,
    "summary": "Spend 6 Ki to cast Wall of Stone.",
    "summary_fa": "خرج ۶ Ki برای اجرای اسپل Wall of Stone."
  }
];

export const SORCERER_METAMAGIC = [
  {
    "id": "careful-spell",
    "name": "Careful Spell",
    "name_fa": "اسپل محتاطانه",
    "yadollah_page": 216,
    "sorcery_cost": 1,
    "sorcery_cost_text": "1 SP",
    "sorcery_cost_text_fa": "۱ امتیاز",
    "stackable": false,
    "summary": "Spend 1 Sorcery Point: choose up to CHA mod creatures (min 1) to automatically succeed on their saving throw against your spell.",
    "summary_fa": "خرج ۱ Sorcery Point: تا مادیفایر CHA (حداقل ۱) موجود انتخابی در Saving Throw اسپل شما خودکار موفق می‌شوند."
  },
  {
    "id": "distant-spell",
    "name": "Distant Spell",
    "name_fa": "اسپل دوربرد",
    "yadollah_page": 216,
    "sorcery_cost": 1,
    "sorcery_cost_text": "1 SP",
    "sorcery_cost_text_fa": "۱ امتیاز",
    "stackable": false,
    "summary": "Spend 1 Sorcery Point: double the range of a spell (5 ft. or greater), or extend a Touch spell's range to 30 ft.",
    "summary_fa": "خرج ۱ Sorcery Point: دو برابر کردن بُرد اسپل (۵ فوت+) یا تبدیل بُرد Touch به ۳۰ فوت."
  },
  {
    "id": "empowered-spell",
    "name": "Empowered Spell",
    "name_fa": "اسپل تقویت‌شده",
    "yadollah_page": 216,
    "sorcery_cost": 1,
    "sorcery_cost_text": "1 SP",
    "sorcery_cost_text_fa": "۱ امتیاز",
    "stackable": true,
    "summary": "Spend 1 Sorcery Point: reroll up to CHA mod damage dice (min 1) and use the new rolls. Can be combined with another Metamagic option.",
    "summary_fa": "خرج ۱ Sorcery Point: ری‌رول تا مادیفایر CHA تاس دمیج (حداقل ۱). قابل ترکیب با Metamagic دیگر."
  },
  {
    "id": "extended-spell",
    "name": "Extended Spell",
    "name_fa": "اسپل طولانی",
    "yadollah_page": 216,
    "sorcery_cost": 1,
    "sorcery_cost_text": "1 SP",
    "sorcery_cost_text_fa": "۱ امتیاز",
    "stackable": false,
    "summary": "Spend 1 Sorcery Point: double the duration of a spell lasting 1 minute or longer (max 24 hours).",
    "summary_fa": "خرج ۱ Sorcery Point: دو برابر کردن مدت زمان اسپل‌های ۱ دقیقه‌ای یا بیشتر (سقف ۲۴ ساعت)."
  },
  {
    "id": "heightened-spell",
    "name": "Heightened Spell",
    "name_fa": "اسپل تشدیدشده",
    "yadollah_page": 216,
    "sorcery_cost": 3,
    "sorcery_cost_text": "3 SP",
    "sorcery_cost_text_fa": "۳ امتیاز",
    "stackable": false,
    "summary": "Spend 3 Sorcery Points: impose Disadvantage on one target's first saving throw against your spell.",
    "summary_fa": "خرج ۳ Sorcery Point: دادن Disadvantage به اولین Saving Throw یکی از اهداف اسپل."
  },
  {
    "id": "quickened-spell",
    "name": "Quickened Spell",
    "name_fa": "اسپل سریع",
    "yadollah_page": 216,
    "sorcery_cost": 2,
    "sorcery_cost_text": "2 SP",
    "sorcery_cost_text_fa": "۲ امتیاز",
    "stackable": false,
    "summary": "Spend 2 Sorcery Points: change a spell's casting time from 1 Action to 1 Bonus Action.",
    "summary_fa": "خرج ۲ Sorcery Point: تبدیل زمان اجرای اسپل از ۱ اکشن به ۱ بونس اکشن."
  },
  {
    "id": "subtle-spell",
    "name": "Subtle Spell",
    "name_fa": "اسپل پنهان",
    "yadollah_page": 216,
    "sorcery_cost": 1,
    "sorcery_cost_text": "1 SP",
    "sorcery_cost_text_fa": "۱ امتیاز",
    "stackable": false,
    "summary": "Spend 1 Sorcery Point: cast a spell without any Verbal (V) or Somatic (S) components.",
    "summary_fa": "خرج ۱ Sorcery Point: اجرای اسپل بدون نیاز به اجزای کلامی (V) یا جسمی (S)."
  },
  {
    "id": "twinned-spell",
    "name": "Twinned Spell",
    "name_fa": "اسپل دوقلو",
    "yadollah_page": 217,
    "sorcery_cost": "spell_level",
    "sorcery_cost_text": "Spell Lvl SP (min 1)",
    "sorcery_cost_text_fa": "سطح اسپل (حداقل ۱)",
    "stackable": false,
    "summary": "Spend SP equal to spell level (1 for cantrips): target a second creature in range with a single-target non-Self spell.",
    "summary_fa": "خرج امتیاز برابر سطح اسپل (۱ برای کنتریپ): افزودن هدف دوم به اسپل تک‌هدف غیر از Self."
  }
];

/**
 * Max Battle Master maneuvers known (3 at L3, 5 at L7, 7 at L10, 9 at L15) + 2 from Martial Adept feat.
 */
export function getManeuverMaxCount(battleMasterLevel = 0, hasMartialAdept = false) {
  const lvl = Number(battleMasterLevel) || 0;
  let count = 0;
  if (lvl >= 15) count = 9;
  else if (lvl >= 10) count = 7;
  else if (lvl >= 7) count = 5;
  else if (lvl >= 3) count = 3;
  if (hasMartialAdept) count += 2;
  return count;
}

/**
 * Max Way of the Four Elements disciplines known (Elemental Attunement is always free + 1/2/3/4 at L3/6/11/17).
 */
export function getDisciplineMaxCount(monkLevel = 0) {
  const lvl = Number(monkLevel) || 0;
  if (lvl >= 17) return 5; // Elemental Attunement + 4
  if (lvl >= 11) return 4; // Elemental Attunement + 3
  if (lvl >= 6) return 3;  // Elemental Attunement + 2
  if (lvl >= 3) return 2;  // Elemental Attunement + 1
  return 0;
}

/**
 * Max Ki points a Four Elements Monk may spend on a single elemental spell (Yadollah p. 162).
 */
export function getElementalMaxKi(monkLevel = 0) {
  const lvl = Number(monkLevel) || 0;
  if (lvl >= 17) return 6;
  if (lvl >= 13) return 5;
  if (lvl >= 9) return 4;
  if (lvl >= 5) return 3;
  return 2;
}

/**
 * Max Metamagic options known (2 at L3, 3 at L10, 4 at L17) + 2 from Metamagic Adept feat.
 */
export function getMetamagicMaxCount(sorcererLevel = 0, hasMetamagicAdept = false) {
  const lvl = Number(sorcererLevel) || 0;
  let count = 0;
  if (lvl >= 17) count = 4;
  else if (lvl >= 10) count = 3;
  else if (lvl >= 3) count = 2;
  if (hasMetamagicAdept) count += 2;
  return count;
}

/**
 * Bilingual search helper across maneuvers, disciplines, or metamagic lists.
 */
export function searchClassOptions(query, list = []) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return list;
  return list.filter(
    (item) =>
      item.name.toLowerCase().includes(q) ||
      (item.name_fa && item.name_fa.toLowerCase().includes(q)) ||
      (item.summary && item.summary.toLowerCase().includes(q)) ||
      (item.summary_fa && item.summary_fa.toLowerCase().includes(q)) ||
      (item.grants_spell && item.grants_spell.toLowerCase().includes(q))
  );
}

export default {
  BATTLE_MASTER_MANEUVERS,
  ELEMENTAL_DISCIPLINES,
  SORCERER_METAMAGIC,
  getManeuverMaxCount,
  getDisciplineMaxCount,
  getElementalMaxKi,
  getMetamagicMaxCount,
  searchClassOptions,
};
