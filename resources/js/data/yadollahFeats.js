// Complete D&D 5e Feats (76), Artificer Infusions (16 + 51 Replicate Items) & Warlock Eldritch Invocations (46) — v1.6.1
// Extracted directly from Yadollah's Guide to D&D:
//   - Chapter 3: Artificer Infusions (pp. 82-87) & Warlock Eldritch Invocations (pp. 237-241)
//   - Chapter 6: All 76 Official Feats (pp. 305-322)
// v1.6.1 Upgrades:
//   - Added `name_fa` to all 16 Infusions, 51 Replicate Magic Items & 46 Invocations (76 Feats already have `name_fa`)
//   - Added `repeatable`, `choice_options`, `granted_spells`, and `spell_choice` metadata on Feats
//   - Fixed `Svirfneblin Magic` subrace prerequisite (`deep-gnome` / `svirfneblin`)
//   - Fixed `checkFeatPrerequisite` (`half-elf` no longer matches `elf`, space/hyphen normalization, missing subrace rejected, optional `size`)
//   - Fixed `checkInvocationPrerequisite` (strict `pactBoon` check + bilingual EN/FA reasons)
//   - Added bilingual `searchFeats`, `searchInfusions`, and `searchInvocations` helpers
// Drop directly into: resources/js/data/yadollahFeats.js

export const FEAT_CATEGORIES = [
  { id: 'all', name: 'All', name_fa: 'همه' },
  { id: 'combat', name: 'Combat', name_fa: 'مبارزه' },
  { id: 'magic', name: 'Magic', name_fa: 'جادو' },
  { id: 'utility', name: 'Utility & Skills', name_fa: 'مهارت و کاربردی' },
  { id: 'armor', name: 'Armor', name_fa: 'زره' },
  { id: 'racial', name: 'Racial', name_fa: 'نژادی' },
];

export const FEAT_SOURCES = {
  PHB: "Player's Handbook",
  XGE: "Xanathar's Guide to Everything",
  TCE: "Tasha's Cauldron of Everything",
  MTF: "Mordenkainen's Tome of Foes",
  FTD: "Fizban's Treasury of Dragons",
};

export const YADOLLAH_FEATS = [
  {
    "id": "actor",
    "name": "Actor",
    "name_fa": "بازیگر",
    "source": "PHB",
    "yadollah_page": 305,
    "category": "utility",
    "asi_options": [
      "cha"
    ],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "+1 CHA; Advantage on Deception and Performance checks when passing yourself off as a different person; mimic speech or sounds heard for 1 minute.",
    "summary_fa": "+۱ جذابیت (CHA)؛ Advantage در چک‌های فریبکاری و نمایش هنگام جا زدن خود به جای دیگری؛ تقلید صدا و گفتار افراد."
  },
  {
    "id": "alert",
    "name": "Alert",
    "name_fa": "گوش‌به‌زنگ",
    "source": "PHB",
    "yadollah_page": 305,
    "category": "combat",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "+5 bonus to Initiative; you can't be surprised while conscious; unseen creatures don't gain Advantage on attack rolls against you.",
    "summary_fa": "+۵ به نوبت (Initiative)؛ در حالت هوشیار غافلگیر (Surprised) نمی‌شوید؛ دشمنان پنهان علیه شما Advantage نمی‌گیرند."
  },
  {
    "id": "artificer-initiate",
    "name": "Artificer Initiate",
    "name_fa": "نوآموز آرتیفیسر",
    "source": "TCE",
    "yadollah_page": 305,
    "category": "magic",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "Learn 1 Artificer cantrip & 1 1st-level Artificer spell (INT, cast 1/long rest without slot); gain proficiency with 1 Artisan's Tools (usable as focus).",
    "summary_fa": "یادگیری ۱ کنتریپ و ۱ اسپل سطح ۱ آرتیفیسر (با INT، اجرای ۱/استراحت بلند بدون اسلات) و مهارت در یک Artisan's Tools.",
    "spell_choice": {
      "class": "Artificer",
      "cantrips": 1,
      "level1": 1,
      "ability": "INT"
    }
  },
  {
    "id": "athlete",
    "name": "Athlete",
    "name_fa": "ورزشکار",
    "source": "PHB",
    "yadollah_page": 306,
    "category": "utility",
    "asi_options": [
      "str",
      "dex"
    ],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "+1 STR or DEX; standing from Prone costs only 5 ft.; climbing doesn't cost extra movement; running jumps require only 5 ft. run-up.",
    "summary_fa": "+۱ قدرت یا چابکی؛ بلند شدن از حالت دَمَر (Prone) فقط ۵ فوت سرعت می‌خواهد؛ بالا رفتن هزینه حرکت اضافی ندارد؛ پرش با دورخیز ۵ فوتی."
  },
  {
    "id": "bountiful-luck",
    "name": "Bountiful Luck",
    "name_fa": "خوش‌شانسی پرثمر",
    "source": "XGE",
    "yadollah_page": 306,
    "category": "racial",
    "asi_options": [],
    "prerequisite": {
      "race": [
        "halfling"
      ]
    },
    "prerequisite_text": "Halfling",
    "prerequisite_text_fa": "نژاد Halfling",
    "summary": "Reaction: when an ally within 30 ft. rolls a 1 on an attack roll, ability check, or saving throw, let them reroll the d20.",
    "summary_fa": "ری‌اکشن: هرگاه یاری در ۳۰ فوتی شما در تاس حمله، توانایی یا نجات عدد ۱ بیاورد، می‌توانید اجازه دهید دوباره d20 بریزد."
  },
  {
    "id": "charger",
    "name": "Charger",
    "name_fa": "یورش‌بر",
    "source": "PHB",
    "yadollah_page": 306,
    "category": "combat",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "After taking the Dash action, use a Bonus Action to make 1 melee attack (+5 damage if moved 10 ft. straight) or shove a target up to 10 ft.",
    "summary_fa": "پس از اکشن Dash، با بونس اکشن یک حمله نزدیک (+۵ دمیج با ۱۰ فوت حرکت مستقیم) یا هل دادن (Shove) تا ۱۰ فوت انجام دهید."
  },
  {
    "id": "chef",
    "name": "Chef",
    "name_fa": "آشپز",
    "source": "TCE",
    "yadollah_page": 306,
    "category": "utility",
    "asi_options": [
      "con",
      "wis"
    ],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "+1 CON or WIS; Cook's Utensils proficiency; Short Rest meal grants +1d8 extra HP recovery; craft PB treats granting PB Temp HP as a Bonus Action.",
    "summary_fa": "+۱ استقامت یا خرد؛ مهارت در لوازم آشپزی؛ غذای استراحت کوتاه +1d8 جان اضافه می‌دهد؛ تهیه خوراکی با جان موقت (برابر PB) با بونس اکشن."
  },
  {
    "id": "crossbow-expert",
    "name": "Crossbow Expert",
    "name_fa": "متخصص کمان پولادی",
    "source": "PHB",
    "yadollah_page": 307,
    "category": "combat",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "Ignore Loading property of crossbows; no Disadvantage on ranged attacks within 5 ft.; Bonus Action attack with loaded hand crossbow after Attack action.",
    "summary_fa": "نادیده گرفتن ویژگی Loading کمان پولادی؛ حذف Disadvantage حملات دوربرد در ۵ فوتی؛ حمله با بونس اکشن با Hand Crossbow."
  },
  {
    "id": "crusher",
    "name": "Crusher",
    "name_fa": "درهم‌کوبنده",
    "source": "TCE",
    "yadollah_page": 307,
    "category": "combat",
    "asi_options": [
      "str",
      "con"
    ],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "+1 STR or CON; 1/turn move a creature 5 ft. on Bludgeoning hit; Bludgeoning crits grant Advantage on attacks against the target until your next turn.",
    "summary_fa": "+۱ قدرت یا استقامت؛ ۱ بار در نوبت با آسیب Bludgeoning هدف را ۵ فوت جابه‌جا کنید؛ ضربه Critical روی آن به حملات بعدی Advantage می‌دهد."
  },
  {
    "id": "defensive-duelist",
    "name": "Defensive Duelist",
    "name_fa": "دوئلیست دفاعی",
    "source": "PHB",
    "yadollah_page": 307,
    "category": "combat",
    "asi_options": [],
    "prerequisite": {
      "ability": {
        "dex": 13
      }
    },
    "prerequisite_text": "Dexterity 13 or higher",
    "prerequisite_text_fa": "چابکی (DEX) ۱۳ یا بالاتر",
    "summary": "Reaction while wielding a Finesse weapon you are proficient with: add your Proficiency Bonus to AC against one melee attack that would hit you.",
    "summary_fa": "ری‌اکشن با سلاح سرعتی (Finesse): امتیاز مهارت (PB) خود را برای دفاع در برابر یک حمله نزدیک به AC اضافه کنید."
  },
  {
    "id": "dragon-fear",
    "name": "Dragon Fear",
    "name_fa": "هراس اژدها",
    "source": "XGE",
    "yadollah_page": 307,
    "category": "racial",
    "asi_options": [
      "str",
      "con",
      "cha"
    ],
    "prerequisite": {
      "race": [
        "dragonborn"
      ]
    },
    "prerequisite_text": "Dragonborn",
    "prerequisite_text_fa": "نژاد Dragonborn",
    "summary": "+1 STR, CON, or CHA; expend a Breath Weapon use to roar and Frighten creatures of your choice within 30 ft. (WIS save DC = 8 + PB + CHA).",
    "summary_fa": "+۱ قدرت، استقامت یا جذابیت؛ با خرج سلاح تنفسی، غرش کرده و دشمنان تا ۳۰ فوت را هراسان (Frightened) کنید (تاس نجات WIS)."
  },
  {
    "id": "dragon-hide",
    "name": "Dragon Hide",
    "name_fa": "پوست اژدها",
    "source": "XGE",
    "yadollah_page": 307,
    "category": "racial",
    "asi_options": [
      "str",
      "con",
      "cha"
    ],
    "prerequisite": {
      "race": [
        "dragonborn"
      ]
    },
    "prerequisite_text": "Dragonborn",
    "prerequisite_text_fa": "نژاد Dragonborn",
    "summary": "+1 STR, CON, or CHA; unarmored AC becomes 13 + DEX (shields allowed); retractable claws deal 1d4 + STR slashing damage.",
    "summary_fa": "+۱ قدرت، استقامت یا جذابیت؛ قدرت دفاعی بدون زره 13 + DEX (با امکان سپر)؛ پنجه‌های جمع‌شونده با دمیج 1d4 + STR Slashing."
  },
  {
    "id": "drow-high-magic",
    "name": "Drow High Magic",
    "name_fa": "جادوی والای درو",
    "source": "XGE",
    "yadollah_page": 308,
    "category": "racial",
    "asi_options": [],
    "prerequisite": {
      "race": [
        "elf"
      ],
      "subrace": [
        "drow",
        "dark-elf"
      ]
    },
    "prerequisite_text": "Elf (Drow)",
    "prerequisite_text_fa": "نژاد الف تیره (Drow)",
    "summary": "Cast Detect Magic at will; cast Levitate and Dispel Magic once each per Long Rest without expending a spell slot (CHA).",
    "summary_fa": "اجرای Detect Magic به دلخواه بدون اسلات؛ اجرای Levitate و Dispel Magic هر کدام ۱ بار در هر استراحت بلند (با CHA).",
    "granted_spells": [
      {
        "name": "Detect Magic",
        "mode": "at_will"
      },
      {
        "name": "Levitate",
        "mode": "1/long_rest"
      },
      {
        "name": "Dispel Magic",
        "mode": "1/long_rest"
      }
    ]
  },
  {
    "id": "dual-wielder",
    "name": "Dual Wielder",
    "name_fa": "دوسلاحه",
    "source": "PHB",
    "yadollah_page": 308,
    "category": "combat",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "+1 AC while wielding a melee weapon in each hand; two-weapon fighting works with non-Light one-handed weapons; draw/stow two weapons at once.",
    "summary_fa": "+۱ به AC هنگام داشتن سلاح نزدیک‌زن در هر دو دست؛ امکان مبارزه دو سلاحی با سلاح‌های غیرسبک یک‌دستی؛ کشیدن همزمان دو سلاح."
  },
  {
    "id": "dungeon-delver",
    "name": "Dungeon Delver",
    "name_fa": "سیاه‌چال‌کاو",
    "source": "PHB",
    "yadollah_page": 308,
    "category": "utility",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "Advantage on Perception/Investigation for secret doors and saves vs traps; Resistance to trap damage; search for traps at normal pace.",
    "summary_fa": "Advantage در کشف درهای مخفی و تاس نجات مقابل تله‌ها؛ Resistance در برابر آسیب تله‌ها؛ جستجوی تله با سرعت عادی."
  },
  {
    "id": "durable",
    "name": "Durable",
    "name_fa": "بادوام",
    "source": "PHB",
    "yadollah_page": 308,
    "category": "utility",
    "asi_options": [
      "con"
    ],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "+1 CON; when rolling Hit Dice to regain HP, minimum HP regained per die equals twice your CON modifier (minimum 2).",
    "summary_fa": "+۱ استقامت (CON)؛ هنگام ریختن Hit Dice برای بازیابی جان، حداقل جان بازیابی‌شده از هر تاس برابر ۲ برابر مادیفایر CON (حداقل ۲) است."
  },
  {
    "id": "dwarven-fortitude",
    "name": "Dwarven Fortitude",
    "name_fa": "پایداری دوارفی",
    "source": "XGE",
    "yadollah_page": 308,
    "category": "racial",
    "asi_options": [
      "con"
    ],
    "prerequisite": {
      "race": [
        "dwarf"
      ]
    },
    "prerequisite_text": "Dwarf",
    "prerequisite_text_fa": "نژاد Dwarf",
    "summary": "+1 CON; whenever you take the Dodge action in combat, you can spend one Hit Die to heal yourself (roll + CON mod).",
    "summary_fa": "+۱ استقامت (CON)؛ هرگاه در مبارزه اکشن Dodge انجام دهید می‌توانید یک Hit Die خرج کرده و جان خود را بازیابی کنید."
  },
  {
    "id": "eldritch-adept",
    "name": "Eldritch Adept",
    "name_fa": "استاد الدریچ",
    "source": "TCE",
    "yadollah_page": 309,
    "category": "magic",
    "asi_options": [],
    "prerequisite": {
      "spellcasting": true
    },
    "prerequisite_text": "Spellcasting or Pact Magic feature",
    "prerequisite_text_fa": "توانایی Spellcasting یا Pact Magic",
    "summary": "Learn one Eldritch Invocation from the Warlock class (must be a Warlock to pick invocations with prerequisites); swap on level-up.",
    "summary_fa": "یادگیری یک Eldritch Invocation از لیست وارلاک (موارد دارای پیش‌نیاز فقط برای وارلاک‌ها) با امکان تعویض در لول‌آپ."
  },
  {
    "id": "elemental-adept",
    "name": "Elemental Adept",
    "name_fa": "استاد عناصر",
    "source": "PHB",
    "yadollah_page": 309,
    "category": "magic",
    "asi_options": [],
    "prerequisite": {
      "spellcasting": true
    },
    "prerequisite_text": "Ability to cast at least one spell",
    "prerequisite_text_fa": "توانایی اجرای حداقل یک اسپل",
    "summary": "Choose Acid, Cold, Fire, Lightning, or Thunder: your spells ignore Resistance to that damage type and treat rolled 1s on damage dice as 2s. Repeatable.",
    "summary_fa": "انتخاب یک عنصر (Acid/Cold/Fire/Lightning/Thunder): اسپل‌هایتان Resistance هدف را نادیده می‌گیرند و عدد ۱ روی تاس دمیج ۲ حساب می‌شود.",
    "repeatable": true,
    "choice_options": [
      "Acid",
      "Cold",
      "Fire",
      "Lightning",
      "Thunder"
    ]
  },
  {
    "id": "elven-accuracy",
    "name": "Elven Accuracy",
    "name_fa": "دقت الفی",
    "source": "XGE",
    "yadollah_page": 309,
    "category": "racial",
    "asi_options": [
      "dex",
      "int",
      "wis",
      "cha"
    ],
    "prerequisite": {
      "race": [
        "elf",
        "half-elf"
      ]
    },
    "prerequisite_text": "Elf or Half-Elf",
    "prerequisite_text_fa": "نژاد Elf یا Half-Elf",
    "summary": "+1 DEX, INT, WIS, or CHA; whenever you have Advantage on an attack roll using DEX, INT, WIS, or CHA, reroll one of the dice once (super-advantage).",
    "summary_fa": "+۱ چابکی، هوش، خرد یا جذابیت؛ هرگاه در حمله با یکی از این ۴ توانایی Advantage داشته باشید، یکی از تاس‌ها را می‌توانید دوباره بریزید."
  },
  {
    "id": "fade-away",
    "name": "Fade Away",
    "name_fa": "محوشدن",
    "source": "XGE",
    "yadollah_page": 309,
    "category": "racial",
    "asi_options": [
      "dex",
      "int"
    ],
    "prerequisite": {
      "race": [
        "gnome"
      ]
    },
    "prerequisite_text": "Gnome",
    "prerequisite_text_fa": "نژاد Gnome",
    "summary": "+1 DEX or INT; Reaction upon taking damage to turn Invisible until the end of your next turn or until you attack/cast/force a save (1/short or long rest).",
    "summary_fa": "+۱ چابکی یا هوش؛ ری‌اکشن پس از دمیج خوردن برای نامرئی شدن تا پایان نوبت بعدی (۱ بار در هر استراحت کوتاه یا بلند)."
  },
  {
    "id": "fey-teleportation",
    "name": "Fey Teleportation",
    "name_fa": "تلپورت پریان",
    "source": "XGE",
    "yadollah_page": 310,
    "category": "racial",
    "asi_options": [
      "int",
      "cha"
    ],
    "prerequisite": {
      "race": [
        "elf"
      ],
      "subrace": [
        "high-elf"
      ]
    },
    "prerequisite_text": "Elf (High)",
    "prerequisite_text_fa": "نژاد الف والا (High Elf)",
    "summary": "+1 INT or CHA; learn Sylvan; learn Misty Step and cast it once per Short or Long Rest without expending a spell slot.",
    "summary_fa": "+۱ هوش یا جذابیت؛ یادگیری زبان Sylvan؛ اجرای اسپل Misty Step یک بار در هر استراحت کوتاه یا بلند بدون اسلات.",
    "granted_spells": [
      {
        "name": "Misty Step",
        "mode": "1/short_or_long_rest"
      }
    ]
  },
  {
    "id": "fey-touched",
    "name": "Fey Touched",
    "name_fa": "برگزیده پریان",
    "source": "TCE",
    "yadollah_page": 310,
    "category": "magic",
    "asi_options": [
      "int",
      "wis",
      "cha"
    ],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "+1 INT, WIS, or CHA; learn Misty Step plus one 1st-level Divination or Enchantment spell; cast each 1/Long Rest free and also with spell slots.",
    "summary_fa": "+۱ هوش، خرد یا جذابیت؛ یادگیری Misty Step و یک اسپل سطح ۱ Divination/Enchantment (هرکدام ۱/استراحت بلند رایگان + قابل اجرا با اسلات).",
    "granted_spells": [
      {
        "name": "Misty Step",
        "mode": "1/long_rest"
      }
    ],
    "spell_choice": {
      "schools": [
        "Divination",
        "Enchantment"
      ],
      "level1": 1
    }
  },
  {
    "id": "fighting-initiate",
    "name": "Fighting Initiate",
    "name_fa": "نوآموز مبارزه",
    "source": "TCE",
    "yadollah_page": 310,
    "category": "combat",
    "asi_options": [],
    "prerequisite": {
      "martial_weapon_proficiency": true
    },
    "prerequisite_text": "Proficiency with a martial weapon",
    "prerequisite_text_fa": "مهارت در حداقل یک سلاح نظامی (Martial Weapon)",
    "summary": "Learn one Fighting Style option from the Fighter class (cannot duplicate an existing style); you can swap it whenever you gain an ASI.",
    "summary_fa": "یادگیری یک سبک مبارزه (Fighting Style) از لیست فایتر با امکان تعویض در لول‌های ASI."
  },
  {
    "id": "flames-of-phlegethos",
    "name": "Flames of Phlegethos",
    "name_fa": "شعله‌های فلگتوس",
    "source": "XGE",
    "yadollah_page": 310,
    "category": "racial",
    "asi_options": [
      "int",
      "cha"
    ],
    "prerequisite": {
      "race": [
        "tiefling"
      ]
    },
    "prerequisite_text": "Tiefling",
    "prerequisite_text_fa": "نژاد Tiefling",
    "summary": "+1 INT or CHA; reroll 1s on Fire spell damage dice; casting a Fire spell wreathes you in flames dealing 1d4 fire damage to melee attackers within 5 ft.",
    "summary_fa": "+۱ هوش یا جذابیت؛ ری‌رول کردن عدد ۱ در تاس دمیج اسپل‌های آتش؛ پس از اسپل آتش، هاله شعله به مهاجمان ۵ فوتی 1d4 Fire Damage می‌زند."
  },
  {
    "id": "gift-of-the-chromatic-dragon",
    "name": "Gift of the Chromatic Dragon",
    "name_fa": "هدیه اژدهای رنگی",
    "source": "FTD",
    "yadollah_page": 311,
    "category": "combat",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "Bonus Action (1/long rest): infuse a weapon with +1d4 Acid/Cold/Fire/Lightning/Poison damage for 1 min; Reaction (PB/long rest): gain Resistance to elemental damage.",
    "summary_fa": "بونس اکشن (۱/استراحت بلند): افزودن 1d4 دمیج عنصری به سلاح تا ۱ دقیقه؛ ری‌اکشن (به تعداد PB): کسب Resistance مقابل آسیب عنصری."
  },
  {
    "id": "gift-of-the-gem-dragon",
    "name": "Gift of the Gem Dragon",
    "name_fa": "هدیه اژدهای جواهری",
    "source": "FTD",
    "yadollah_page": 311,
    "category": "magic",
    "asi_options": [
      "int",
      "wis",
      "cha"
    ],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "+1 INT, WIS, or CHA; Reaction (PB/long rest) when damaged within 10 ft.: target makes STR save or takes 2d8 Force damage and is pushed 10 ft.",
    "summary_fa": "+۱ هوش، خرد یا جذابیت؛ ری‌اکشن هنگام آسیب دیدن از ۱۰ فوتی (به تعداد PB): هدف با شکست در STR Save مقدار 2d8 Force خورده و ۱۰ فوت پرت می‌شود."
  },
  {
    "id": "gift-of-the-metallic-dragon",
    "name": "Gift of the Metallic Dragon",
    "name_fa": "هدیه اژدهای فلزی",
    "source": "FTD",
    "yadollah_page": 311,
    "category": "magic",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "Learn Cure Wounds (1/long rest free + castable with slots); Reaction (PB/long rest): spectral wings add +PB to AC for you or an ally within 5 ft.",
    "summary_fa": "یادگیری Cure Wounds (۱/استراحت بلند رایگان)؛ ری‌اکشن (به تعداد PB): افزودن +PB به AC خود یا یار در ۵ فوتی با بال‌های طیفی.",
    "granted_spells": [
      {
        "name": "Cure Wounds",
        "mode": "1/long_rest"
      }
    ]
  },
  {
    "id": "grappler",
    "name": "Grappler",
    "name_fa": "گلاویزگیر",
    "source": "PHB",
    "yadollah_page": 311,
    "category": "combat",
    "asi_options": [],
    "prerequisite": {
      "ability": {
        "str": 13
      }
    },
    "prerequisite_text": "Strength 13 or higher",
    "prerequisite_text_fa": "قدرت (STR) ۱۳ یا بالاتر",
    "summary": "Advantage on attack rolls against a creature you are Grappling; use an Action to try to pin a grappled creature (both become Restrained).",
    "summary_fa": "Advantage روی حملات علیه موجودی که با او گلاویز (Grappled) هستید؛ امکان مهار کردن (Pin/Restrained) حریف گلاویز با یک اکشن."
  },
  {
    "id": "great-weapon-master",
    "name": "Great Weapon Master",
    "name_fa": "استاد سلاح سنگین",
    "source": "PHB",
    "yadollah_page": 312,
    "category": "combat",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "Bonus Action melee attack after scoring a Crit or dropping a foe to 0 HP; with Heavy melee weapons you may take -5 to hit for +10 damage.",
    "summary_fa": "حمله اضافه با بونس اکشن پس از Critical یا کشتن دشمن؛ با سلاح سنگین (Heavy) می‌توانید ۵- به حمله و ۱۰+ به دمیج بدهید."
  },
  {
    "id": "gunner",
    "name": "Gunner",
    "name_fa": "تفنگدار",
    "source": "TCE",
    "yadollah_page": 312,
    "category": "combat",
    "asi_options": [
      "dex"
    ],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "+1 DEX; proficiency with firearms; ignore Loading property of firearms; no Disadvantage on ranged attacks within 5 ft.",
    "summary_fa": "+۱ چابکی (DEX)؛ مهارت در سلاح‌های گرم و نادیده گرفتن Loading آن‌ها؛ حذف Disadvantage حملات دوربرد در ۵ فوتی."
  },
  {
    "id": "healer",
    "name": "Healer",
    "name_fa": "درمانگر",
    "source": "PHB",
    "yadollah_page": 312,
    "category": "utility",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "Stabilizing with a Healer's Kit also restores 1 HP; Action + 1 kit use restores 1d6 + 4 + target's max Hit Dice HP (1/short or long rest per creature).",
    "summary_fa": "پایدار کردن با Healer's Kit جان ۱ برمی‌گرداند؛ با ۱ اکشن و مصرف کیت، 1d6 + 4 + تعداد Hit Dice هدف را درمان کنید (۱/استراحت برای هر فرد)."
  },
  {
    "id": "heavily-armored",
    "name": "Heavily Armored",
    "name_fa": "زره‌پوش سنگین",
    "source": "PHB",
    "yadollah_page": 312,
    "category": "armor",
    "asi_options": [
      "str"
    ],
    "prerequisite": {
      "armor_proficiency": "Medium Armor"
    },
    "prerequisite_text": "Proficiency with medium armor",
    "prerequisite_text_fa": "مهارت در زره متوسط (Medium Armor)",
    "summary": "+1 STR; gain proficiency with Heavy Armor.",
    "summary_fa": "+۱ قدرت (STR)؛ کسب مهارت (Proficiency) در استفاده از زره‌های سنگین (Heavy Armor)."
  },
  {
    "id": "heavy-armor-master",
    "name": "Heavy Armor Master",
    "name_fa": "استاد زره سنگین",
    "source": "PHB",
    "yadollah_page": 312,
    "category": "armor",
    "asi_options": [
      "str"
    ],
    "prerequisite": {
      "armor_proficiency": "Heavy Armor"
    },
    "prerequisite_text": "Proficiency with heavy armor",
    "prerequisite_text_fa": "مهارت در زره سنگین (Heavy Armor)",
    "summary": "+1 STR; while wearing Heavy Armor, nonmagical Bludgeoning, Piercing, and Slashing weapon damage you take is reduced by 3.",
    "summary_fa": "+۱ قدرت (STR)؛ هنگام پوشیدن زره سنگین، آسیب سلاح‌های غیرجادویی Bludgeoning، Piercing و Slashing به اندازه ۳ عدد کم می‌شود."
  },
  {
    "id": "infernal-constitution",
    "name": "Infernal Constitution",
    "name_fa": "استقامت جهنمی",
    "source": "XGE",
    "yadollah_page": 313,
    "category": "racial",
    "asi_options": [
      "con"
    ],
    "prerequisite": {
      "race": [
        "tiefling"
      ]
    },
    "prerequisite_text": "Tiefling",
    "prerequisite_text_fa": "نژاد Tiefling",
    "summary": "+1 CON; Resistance to Cold and Poison damage; Advantage on saving throws against being Poisoned.",
    "summary_fa": "+۱ استقامت (CON)؛ Resistance در برابر آسیب سرما (Cold) و سم (Poison)؛ Advantage در تاس نجات مقابل مسموم شدن."
  },
  {
    "id": "inspiring-leader",
    "name": "Inspiring Leader",
    "name_fa": "رهبر الهام‌بخش",
    "source": "PHB",
    "yadollah_page": 313,
    "category": "utility",
    "asi_options": [],
    "prerequisite": {
      "ability": {
        "cha": 13
      }
    },
    "prerequisite_text": "Charisma 13 or higher",
    "prerequisite_text_fa": "جذابیت (CHA) ۱۳ یا بالاتر",
    "summary": "Spend 10 minutes inspiring up to 6 friendly creatures within 30 ft.; each gains Temp HP equal to your level + CHA modifier (1/short or long rest).",
    "summary_fa": "با ۱۰ دقیقه سخنرانی، به حداکثر ۶ یار در ۳۰ فوتی جان موقت برابر با سطح شما + مادیفایر CHA بدهید (۱/استراحت کوتاه یا بلند)."
  },
  {
    "id": "keen-mind",
    "name": "Keen Mind",
    "name_fa": "ذهن تیز",
    "source": "PHB",
    "yadollah_page": 313,
    "category": "utility",
    "asi_options": [
      "int"
    ],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "+1 INT; always know which way is north and hours until sunrise/sunset; accurately recall anything seen or heard within the past month.",
    "summary_fa": "+۱ هوش (INT)؛ تشخیص دقیق شمال و زمان باقی‌مانده تا طلوع/غروب؛ به خاطر سپردن دقیق تمام دیده‌ها و شنیده‌های ۱ ماه اخیر."
  },
  {
    "id": "lightly-armored",
    "name": "Lightly Armored",
    "name_fa": "زره‌پوش سبک",
    "source": "PHB",
    "yadollah_page": 313,
    "category": "armor",
    "asi_options": [
      "str",
      "dex"
    ],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "+1 STR or DEX; gain proficiency with Light Armor.",
    "summary_fa": "+۱ قدرت یا چابکی؛ کسب مهارت (Proficiency) در استفاده از زره‌های سبک (Light Armor)."
  },
  {
    "id": "linguist",
    "name": "Linguist",
    "name_fa": "زبان‌شناس",
    "source": "PHB",
    "yadollah_page": 313,
    "category": "utility",
    "asi_options": [
      "int"
    ],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "+1 INT; learn 3 languages of your choice; create written ciphers (INT DC = your INT score + PB to decode).",
    "summary_fa": "+۱ هوش (INT)؛ یادگیری ۳ زبان به انتخاب خود؛ توانایی نوشتن متن‌های رمزنگاری‌شده (کشف رمز با DC برابر امتیاز INT + PB)."
  },
  {
    "id": "lucky",
    "name": "Lucky",
    "name_fa": "خوش‌شانس",
    "source": "PHB",
    "yadollah_page": 314,
    "category": "utility",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "Gain 3 Luck Points per Long Rest; spend 1 to roll an extra d20 on an attack roll, ability check, saving throw, or an enemy's attack against you and pick the die.",
    "summary_fa": "۳ امتیاز شانس (Luck Points) در هر استراحت بلند؛ خرج ۱ امتیاز برای ریختن یک d20 اضافه روی تاس خود یا حمله دشمن علیه شما و انتخاب نتیجه."
  },
  {
    "id": "mage-slayer",
    "name": "Mage Slayer",
    "name_fa": "جادوگرکش",
    "source": "PHB",
    "yadollah_page": 314,
    "category": "combat",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "Reaction melee attack when a creature within 5 ft. casts a spell; foes you damage have Disadvantage on Concentration saves; Advantage on saves vs spells cast within 5 ft.",
    "summary_fa": "ری‌اکشن حمله نزدیک وقتی دشمن ۵ فوتی اسپل می‌زند؛ Disadvantage روی تست تمرکز (Concentration) دشمنانی که می‌زنید؛ Advantage مقابل اسپل‌های ۵ فوتی."
  },
  {
    "id": "magic-initiate",
    "name": "Magic Initiate",
    "name_fa": "نوآموز جادو",
    "source": "PHB",
    "yadollah_page": 314,
    "category": "magic",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "Choose Bard, Cleric, Druid, Sorcerer, Warlock, or Wizard: learn 2 cantrips and one 1st-level spell (cast 1/long rest without a slot).",
    "summary_fa": "انتخاب یک کلس جادوگر (بارد/کلریک/دروئید/سورسرر/وارلاک/ویزارد): یادگیری ۲ کنتریپ و ۱ اسپل سطح ۱ (اجرا ۱/استراحت بلند رایگان).",
    "spell_choice": {
      "classes": [
        "Bard",
        "Cleric",
        "Druid",
        "Sorcerer",
        "Warlock",
        "Wizard"
      ],
      "cantrips": 2,
      "level1": 1
    }
  },
  {
    "id": "martial-adept",
    "name": "Martial Adept",
    "name_fa": "استاد رزمی",
    "source": "PHB",
    "yadollah_page": 314,
    "category": "combat",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "Learn 2 Battle Master maneuvers and gain 1 Superiority Die (d6, recovers on Short or Long Rest).",
    "summary_fa": "یادگیری ۲ مانور رزمی Battle Master و دریافت ۱ تاس برتری (d6، بازیابی با استراحت کوتاه یا بلند)."
  },
  {
    "id": "medium-armor-master",
    "name": "Medium Armor Master",
    "name_fa": "استاد زره متوسط",
    "source": "PHB",
    "yadollah_page": 315,
    "category": "armor",
    "asi_options": [],
    "prerequisite": {
      "armor_proficiency": "Medium Armor"
    },
    "prerequisite_text": "Proficiency with medium armor",
    "prerequisite_text_fa": "مهارت در زره متوسط (Medium Armor)",
    "summary": "Wearing Medium Armor doesn't impose Stealth Disadvantage; max DEX bonus to AC in Medium Armor increases from +2 to +3.",
    "summary_fa": "حذف Disadvantage مخفی‌کاری در زره‌های متوسط؛ افزایش سقف مادیفایر DEX قابل افزودن به AC در زره متوسط از ۲+ به ۳+."
  },
  {
    "id": "metamagic-adept",
    "name": "Metamagic Adept",
    "name_fa": "استاد فراجادو",
    "source": "TCE",
    "yadollah_page": 315,
    "category": "magic",
    "asi_options": [],
    "prerequisite": {
      "spellcasting": true
    },
    "prerequisite_text": "Spellcasting or Pact Magic feature",
    "prerequisite_text_fa": "قابلیت Spellcasting یا Pact Magic",
    "summary": "Learn 2 Sorcerer Metamagic options and gain 2 Sorcery Points exclusively for Metamagic (recover on Long Rest).",
    "summary_fa": "یادگیری ۲ گزینه Metamagic سورسرر و دریافت ۲ امتیاز Sorcery Points اختصاصی برای آن‌ها (بازیابی با استراحت بلند)."
  },
  {
    "id": "mobile",
    "name": "Mobile",
    "name_fa": "چابک",
    "source": "PHB",
    "yadollah_page": 315,
    "category": "combat",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "+10 ft. speed; Dash ignores Difficult Terrain; creatures you make a melee attack against can't make Opportunity Attacks against you for the rest of your turn.",
    "summary_fa": "+۱۰ فوت به سرعت؛ در اکشن Dash زمین دشوار سرعت را کم نمی‌کند؛ دشمنانی که به آن‌ها حمله نزدیک می‌کنید تا پایان نوبت نمی‌توانند AoO بزنند."
  },
  {
    "id": "moderately-armored",
    "name": "Moderately Armored",
    "name_fa": "زره‌پوش متوسط",
    "source": "PHB",
    "yadollah_page": 315,
    "category": "armor",
    "asi_options": [
      "str",
      "dex"
    ],
    "prerequisite": {
      "armor_proficiency": "Light Armor"
    },
    "prerequisite_text": "Proficiency with light armor",
    "prerequisite_text_fa": "مهارت در زره سبک (Light Armor)",
    "summary": "+1 STR or DEX; gain proficiency with Medium Armor and Shields.",
    "summary_fa": "+۱ قدرت یا چابکی؛ کسب مهارت (Proficiency) در زره‌های متوسط (Medium Armor) و سپرها (Shields)."
  },
  {
    "id": "mounted-combatant",
    "name": "Mounted Combatant",
    "name_fa": "سوارکار رزمی",
    "source": "PHB",
    "yadollah_page": 315,
    "category": "combat",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "While mounted: Advantage on melee attacks vs unmounted creatures smaller than your mount; redirect attacks targeting your mount to yourself; mount gains Evasion.",
    "summary_fa": "هنگام سوارکاری: Advantage روی دشمنان پیاده کوچک‌تر از مرکب؛ انتقال حملات علیه مرکب به خودتان؛ مرکب قابلیت Evasion می‌گیرد."
  },
  {
    "id": "observant",
    "name": "Observant",
    "name_fa": "تیزبین",
    "source": "PHB",
    "yadollah_page": 316,
    "category": "utility",
    "asi_options": [
      "int",
      "wis"
    ],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "+1 INT or WIS; read lips of languages you understand; +5 bonus to Passive Perception and Passive Investigation scores.",
    "summary_fa": "+۱ هوش یا خرد؛ توانایی لب‌خوانی؛ افزودن ۵+ به امتیازهای Passive Perception و Passive Investigation."
  },
  {
    "id": "orcish-fury",
    "name": "Orcish Fury",
    "name_fa": "خشم اورکی",
    "source": "XGE",
    "yadollah_page": 316,
    "category": "racial",
    "asi_options": [
      "str",
      "con"
    ],
    "prerequisite": {
      "race": [
        "half-orc"
      ]
    },
    "prerequisite_text": "Half-Orc",
    "prerequisite_text_fa": "نژاد Half-Orc",
    "summary": "+1 STR or CON; 1/short or long rest roll 1 extra weapon damage die on hit; Reaction melee attack immediately after triggering Relentless Endurance.",
    "summary_fa": "+۱ قدرت یا استقامت؛ ۱ بار در هر استراحت، افزودن یک تاس دمیج اضافه به ضربه سلاح؛ حمله با ری‌اکشن پس از فعال شدن استقامت مداوم."
  },
  {
    "id": "piercer",
    "name": "Piercer",
    "name_fa": "سوراخ‌کننده",
    "source": "TCE",
    "yadollah_page": 316,
    "category": "combat",
    "asi_options": [
      "str",
      "dex"
    ],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "+1 STR or DEX; 1/turn reroll 1 Piercing damage die; roll 1 additional weapon damage die on a Piercing critical hit.",
    "summary_fa": "+۱ قدرت یا چابکی؛ ۱ بار در نوبت ری‌رول کردن یک تاس دمیج Piercing؛ افزودن ۱ تاس دمیج اضافه در ضربه Critical با سلاح Piercing."
  },
  {
    "id": "poisoner",
    "name": "Poisoner",
    "name_fa": "سم‌ساز",
    "source": "TCE",
    "yadollah_page": 316,
    "category": "combat",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "Ignore Resistance to Poison damage; apply poison as a Bonus Action; Poisoner's Kit proficiency + craft potent doses (50 gp, DC 14 CON or 2d8 Poison + Poisoned).",
    "summary_fa": "نادیده گرفتن Resistance سم؛ آغشته کردن سلاح به سم با بونس اکشن؛ مهارت در Poisoner's Kit و ساخت سم قوی (DC 14 CON یا 2d8 Poison)."
  },
  {
    "id": "polearm-master",
    "name": "Polearm Master",
    "name_fa": "استاد سلاح نیزه‌ای",
    "source": "PHB",
    "yadollah_page": 317,
    "category": "combat",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "Bonus Action butt-end attack (1d4 Bludgeoning) with glaive/halberd/quarterstaff/spear; trigger Opportunity Attacks when foes ENTER your reach.",
    "summary_fa": "ضربه انتهای سلاح با بونس اکشن (1d4 Bludgeoning) برای Glaive/Halberd/Quarterstaff/Spear؛ اجرای AoO هنگام ورود دشمن به بُرد شما."
  },
  {
    "id": "prodigy",
    "name": "Prodigy",
    "name_fa": "نابغه",
    "source": "XGE",
    "yadollah_page": 317,
    "category": "racial",
    "asi_options": [],
    "prerequisite": {
      "race": [
        "half-elf",
        "half-orc",
        "human"
      ]
    },
    "prerequisite_text": "Half-Elf, Half-Orc, or Human",
    "prerequisite_text_fa": "نژاد Half-Elf، Half-Orc یا Human",
    "summary": "Gain 1 Skill proficiency, 1 Tool proficiency, 1 Language, and Expertise (double PB) in one skill you are proficient in.",
    "summary_fa": "کسب مهارت در ۱ Skill، ۱ Tool و ۱ زبان جدید + دریافت Expertise (دو برابر امتیاز مهارت) در یکی از مهارت‌هایتان."
  },
  {
    "id": "resilient",
    "name": "Resilient",
    "name_fa": "مقاوم",
    "source": "PHB",
    "yadollah_page": 317,
    "category": "utility",
    "asi_options": [
      "str",
      "dex",
      "con",
      "int",
      "wis",
      "cha"
    ],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "Choose one ability score: increase it by +1 (max 20) and gain proficiency in Saving Throws using that ability.",
    "summary_fa": "انتخاب یک توانایی دلخواه: ۱+ به امتیاز آن (سقف ۲۰) و کسب مهارت (Proficiency) در تاس نجات (Saving Throw) آن توانایی."
  },
  {
    "id": "ritual-caster",
    "name": "Ritual Caster",
    "name_fa": "مراسم‌خوان",
    "source": "PHB",
    "yadollah_page": 317,
    "category": "magic",
    "asi_options": [],
    "prerequisite": {
      "ability_any": {
        "int": 13,
        "wis": 13
      }
    },
    "prerequisite_text": "Intelligence or Wisdom 13 or higher",
    "prerequisite_text_fa": "هوش (INT) یا خرد (WIS) ۱۳ یا بالاتر",
    "summary": "Acquire a ritual book for one chosen class (Bard, Cleric, Druid, Sorcerer, Warlock, or Wizard) with two 1st-level ritual spells; transcribe more rituals as you find them.",
    "summary_fa": "دریافت کتاب مراسم برای یک کلس جادوگر با ۲ اسپل Ritual سطح ۱ و قابلیت ثبت و اجرای مراسم‌های جدید در طول ماجراجویی.",
    "spell_choice": {
      "classes": [
        "Bard",
        "Cleric",
        "Druid",
        "Sorcerer",
        "Warlock",
        "Wizard"
      ],
      "rituals_level1": 2
    }
  },
  {
    "id": "savage-attacker",
    "name": "Savage Attacker",
    "name_fa": "مهاجم وحشی",
    "source": "PHB",
    "yadollah_page": 318,
    "category": "combat",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "Once per turn when you roll damage for a melee weapon attack, you can reroll the weapon's damage dice and use either total.",
    "summary_fa": "یک بار در هر نوبت می‌توانید تاس آسیب سلاح نزدیک‌زن خود را دوباره بریزید و هر کدام از دو نتیجه را که خواستید انتخاب کنید."
  },
  {
    "id": "second-chance",
    "name": "Second Chance",
    "name_fa": "فرصت دوم",
    "source": "XGE",
    "yadollah_page": 318,
    "category": "racial",
    "asi_options": [
      "dex",
      "con",
      "cha"
    ],
    "prerequisite": {
      "race": [
        "halfling"
      ]
    },
    "prerequisite_text": "Halfling",
    "prerequisite_text_fa": "نژاد Halfling",
    "summary": "+1 DEX, CON, or CHA; Reaction when a creature you can see hits you with an attack to force it to reroll the attack (1/combat or rest).",
    "summary_fa": "+۱ چابکی، استقامت یا جذابیت؛ ری‌اکشن هنگام خوردن ضربه از دشمن برای مجبور کردن او به ریختن مجدد تاس حمله (۱/مبارزه یا استراحت)."
  },
  {
    "id": "sentinel",
    "name": "Sentinel",
    "name_fa": "نگهبان",
    "source": "PHB",
    "yadollah_page": 318,
    "category": "combat",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "Opportunity Attack hits drop target's speed to 0; enemies provoke AoO even when Disengaging; Reaction attack when an adjacent foe attacks someone else.",
    "summary_fa": "ضربه AoO سرعت هدف را ۰ می‌کند؛ دشمنان حتی با Disengage نیز AoO می‌خورند؛ ری‌اکشن حمله وقتی دشمن مجاور به یار شما حمله کند."
  },
  {
    "id": "shadow-touched",
    "name": "Shadow Touched",
    "name_fa": "برگزیده سایه",
    "source": "TCE",
    "yadollah_page": 318,
    "category": "magic",
    "asi_options": [
      "int",
      "wis",
      "cha"
    ],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "+1 INT, WIS, or CHA; learn Invisibility plus one 1st-level Illusion or Necromancy spell; cast each 1/Long Rest free and also with spell slots.",
    "summary_fa": "+۱ هوش، خرد یا جذابیت؛ یادگیری Invisibility و یک اسپل سطح ۱ Illusion/Necromancy (هرکدام ۱/استراحت بلند رایگان + قابل اجرا با اسلات).",
    "granted_spells": [
      {
        "name": "Invisibility",
        "mode": "1/long_rest"
      }
    ],
    "spell_choice": {
      "schools": [
        "Illusion",
        "Necromancy"
      ],
      "level1": 1
    }
  },
  {
    "id": "sharpshooter",
    "name": "Sharpshooter",
    "name_fa": "تک‌تیرانداز",
    "source": "PHB",
    "yadollah_page": 318,
    "category": "combat",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "No Disadvantage at long range; ranged weapon attacks ignore Half and Three-Quarters Cover; optional -5 to hit for +10 damage with ranged weapons.",
    "summary_fa": "حذف Disadvantage بُرد نهایی؛ نادیده گرفتن نیم‌پوشش و سه‌چهارم پوشش؛ انتخاب اختیاری ۵- روی حمله برای ۱۰+ دمیج با سلاح دوربرد."
  },
  {
    "id": "shield-master",
    "name": "Shield Master",
    "name_fa": "استاد سپر",
    "source": "PHB",
    "yadollah_page": 319,
    "category": "combat",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "Bonus Action Shove after Attack action; add Shield AC bonus to single-target DEX saves; Reaction to take 0 damage on successful DEX save for half.",
    "summary_fa": "هل دادن (Shove) با بونس اکشن پس از حمله؛ افزودن بونوس سپر به DEX Save تک‌هدفه؛ ری‌اکشن برای ۰ شدن آسیب در موفقیت DEX Save."
  },
  {
    "id": "skill-expert",
    "name": "Skill Expert",
    "name_fa": "متخصص مهارت",
    "source": "TCE",
    "yadollah_page": 319,
    "category": "utility",
    "asi_options": [
      "str",
      "dex",
      "con",
      "int",
      "wis",
      "cha"
    ],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "+1 to any one ability score (max 20); gain proficiency in 1 skill; gain Expertise (double PB) in one skill you are proficient in.",
    "summary_fa": "+۱ به هر توانایی دلخواه (سقف ۲۰)؛ مهارت در ۱ Skill جدید؛ دریافت Expertise (دو برابر PB) در یکی از مهارت‌هایتان."
  },
  {
    "id": "skilled",
    "name": "Skilled",
    "name_fa": "ماهر",
    "source": "PHB",
    "yadollah_page": 319,
    "category": "utility",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "Gain proficiency in any combination of three skills or tools of your choice.",
    "summary_fa": "کسب مهارت (Proficiency) در هر ترکیبی از ۳ Skill یا Tool به انتخاب خودتان."
  },
  {
    "id": "skulker",
    "name": "Skulker",
    "name_fa": "کمینی",
    "source": "PHB",
    "yadollah_page": 319,
    "category": "utility",
    "asi_options": [],
    "prerequisite": {
      "ability": {
        "dex": 13
      }
    },
    "prerequisite_text": "Dexterity 13 or higher",
    "prerequisite_text_fa": "چابکی (DEX) ۱۳ یا بالاتر",
    "summary": "Hide when lightly obscured; missing a ranged attack while hidden doesn't reveal your position; Dim Light doesn't impose Disadvantage on sight-based Perception.",
    "summary_fa": "امکان Hide در پوشش سبک؛ خطا رفتن تیر در حالت مخفی مکان شما را لو نمی‌دهد؛ نور کم روی ادراک (Perception) دیداری Disadvantage نمی‌دهد."
  },
  {
    "id": "slasher",
    "name": "Slasher",
    "name_fa": "برنده",
    "source": "TCE",
    "yadollah_page": 319,
    "category": "combat",
    "asi_options": [
      "str",
      "dex"
    ],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "+1 STR or DEX; 1/turn reduce target's speed by 10 ft. on Slashing hit; Slashing crits impose Disadvantage on target's attacks until your next turn.",
    "summary_fa": "+۱ قدرت یا چابکی؛ ۱ بار در نوبت با آسیب Slashing سرعت هدف را ۱۰ فوت کم کنید؛ در Critical حملات هدف تا نوبت بعدی شما Disadvantage دارند."
  },
  {
    "id": "spell-sniper",
    "name": "Spell Sniper",
    "name_fa": "تک‌تیرانداز جادویی",
    "source": "PHB",
    "yadollah_page": 320,
    "category": "magic",
    "asi_options": [],
    "prerequisite": {
      "spellcasting": true
    },
    "prerequisite_text": "Ability to cast at least one spell",
    "prerequisite_text_fa": "توانایی اجرای حداقل یک اسپل",
    "summary": "Double the range of spells requiring an attack roll; ranged spell attacks ignore Half and Three-Quarters Cover; learn 1 attack-roll cantrip.",
    "summary_fa": "دو برابر شدن بُرد اسپل‌های دارای Attack Roll؛ نادیده گرفتن نیم‌پوشش و سه‌چهارم پوشش؛ یادگیری ۱ کنتریپ حمله‌ای.",
    "spell_choice": {
      "attack_cantrips": 1
    }
  },
  {
    "id": "squat-nimbleness",
    "name": "Squat Nimbleness",
    "name_fa": "چابکی کوتاه‌قامت",
    "source": "XGE",
    "yadollah_page": 320,
    "category": "racial",
    "asi_options": [
      "str",
      "dex"
    ],
    "prerequisite": {
      "race_or_small": [
        "dwarf",
        "halfling",
        "gnome"
      ]
    },
    "prerequisite_text": "Dwarf or a Small race",
    "prerequisite_text_fa": "دوارف یا یک نژاد کوچک (Small)",
    "summary": "+1 STR or DEX; +5 ft. walking speed; proficiency in Athletics or Acrobatics; Advantage on checks to escape being Grappled.",
    "summary_fa": "+۱ قدرت یا چابکی؛ +۵ فوت سرعت؛ مهارت در Athletics یا Acrobatics؛ Advantage در رهایی از گلاویز شدن (Grappled)."
  },
  {
    "id": "svirfneblin-magic",
    "name": "Svirfneblin Magic",
    "name_fa": "جادوی نوم اعماق",
    "source": "MTF",
    "yadollah_page": 320,
    "category": "racial",
    "asi_options": [],
    "prerequisite": {
      "race": [
        "gnome"
      ],
      "subrace": [
        "deep-gnome",
        "svirfneblin"
      ]
    },
    "prerequisite_text": "Gnome (Deep)",
    "prerequisite_text_fa": "نژاد نوم اعماق (Deep Gnome)",
    "summary": "Cast Nondetection on yourself at will; cast Blindness/Deafness, Blur, and Disguise Self once each per Long Rest without slots (INT).",
    "summary_fa": "اجرای Nondetection به دلخواه روی خود؛ اجرای Blindness/Deafness، Blur و Disguise Self هرکدام ۱/استراحت بلند رایگان (با INT).",
    "granted_spells": [
      {
        "name": "Nondetection",
        "mode": "at_will"
      },
      {
        "name": "Blindness/Deafness",
        "mode": "1/long_rest"
      },
      {
        "name": "Blur",
        "mode": "1/long_rest"
      },
      {
        "name": "Disguise Self",
        "mode": "1/long_rest"
      }
    ]
  },
  {
    "id": "tavern-brawler",
    "name": "Tavern Brawler",
    "name_fa": "دعواگر میخانه",
    "source": "PHB",
    "yadollah_page": 320,
    "category": "combat",
    "asi_options": [
      "str",
      "con"
    ],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "+1 STR or CON; proficiency with improvised weapons; unarmed strikes deal 1d4; Bonus Action Grapple after hitting with an unarmed strike or improvised weapon.",
    "summary_fa": "+۱ قدرت یا استقامت؛ مهارت در سلاح‌های بداهه؛ ضربه بدون سلاح 1d4؛ امکان Grapple با بونس اکشن پس از ضربه بدون سلاح یا بداهه."
  },
  {
    "id": "telekinetic",
    "name": "Telekinetic",
    "name_fa": "تله‌کینتیک",
    "source": "TCE",
    "yadollah_page": 321,
    "category": "magic",
    "asi_options": [
      "int",
      "wis",
      "cha"
    ],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "+1 INT, WIS, or CHA; learn invisible Mage Hand (no V/S, +30 ft. if already known); Bonus Action telekinetic shove 5 ft. within 30 ft. (STR save).",
    "summary_fa": "+۱ هوش، خرد یا جذابیت؛ کنتریپ Mage Hand نامرئی (بدون V/S)؛ هل دادن یا کشیدن ۵ فوتی هدف در ۳۰ فوتی با بونس اکشن (تاس نجات STR).",
    "granted_spells": [
      {
        "name": "Mage Hand",
        "mode": "at_will"
      }
    ]
  },
  {
    "id": "telepathic",
    "name": "Telepathic",
    "name_fa": "تله‌پات",
    "source": "TCE",
    "yadollah_page": 321,
    "category": "magic",
    "asi_options": [
      "int",
      "wis",
      "cha"
    ],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "+1 INT, WIS, or CHA; telepathically speak to any creature you can see within 60 ft.; cast Detect Thoughts 1/Long Rest without slot or components.",
    "summary_fa": "+۱ هوش، خرد یا جذابیت؛ ارتباط ذهنی یک‌طرفه تا ۶۰ فوت؛ اجرای Detect Thoughts یک بار در هر استراحت بلند بدون اسلات و اجزاء.",
    "granted_spells": [
      {
        "name": "Detect Thoughts",
        "mode": "1/long_rest"
      }
    ]
  },
  {
    "id": "tough",
    "name": "Tough",
    "name_fa": "سرسخت",
    "source": "PHB",
    "yadollah_page": 321,
    "category": "combat",
    "asi_options": [],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "Your Hit Point Maximum increases by an amount equal to twice your level when you gain this feat, and by +2 HP every time you gain a level thereafter.",
    "summary_fa": "حداکثر جان (Max HP) شما به اندازه ۲ برابر سطحتان افزایش می‌یابد و در هر لول‌آپ بعدی نیز +۲ جان اضافه دریافت می‌کنید."
  },
  {
    "id": "war-caster",
    "name": "War Caster",
    "name_fa": "جادوگر نبرد",
    "source": "PHB",
    "yadollah_page": 321,
    "category": "magic",
    "asi_options": [],
    "prerequisite": {
      "spellcasting": true
    },
    "prerequisite_text": "Ability to cast at least one spell",
    "prerequisite_text_fa": "توانایی اجرای حداقل یک اسپل",
    "summary": "Advantage on CON saves for Concentration; perform Somatic components with weapons/shield in hand; cast a 1-action single-target spell as an Opportunity Attack.",
    "summary_fa": "Advantage روی تست تمرکز (Concentration)؛ اجرای اجزای جسمی (S) با سلاح و سپر در دست؛ اجرای اسپل تک‌هدفه به جای حمله فرصت‌طلبانه (AoO)."
  },
  {
    "id": "weapon-master",
    "name": "Weapon Master",
    "name_fa": "استاد سلاح",
    "source": "PHB",
    "yadollah_page": 321,
    "category": "combat",
    "asi_options": [
      "str",
      "dex"
    ],
    "prerequisite": null,
    "prerequisite_text": null,
    "prerequisite_text_fa": null,
    "summary": "+1 STR or DEX; gain proficiency with four simple or martial weapons of your choice.",
    "summary_fa": "+۱ قدرت یا چابکی؛ کسب مهارت (Proficiency) در ۴ سلاح ساده یا نظامی به انتخاب خودتان."
  },
  {
    "id": "wood-elf-magic",
    "name": "Wood Elf Magic",
    "name_fa": "جادوی الف جنگلی",
    "source": "XGE",
    "yadollah_page": 322,
    "category": "racial",
    "asi_options": [],
    "prerequisite": {
      "race": [
        "elf"
      ],
      "subrace": [
        "wood-elf"
      ]
    },
    "prerequisite_text": "Elf (Wood)",
    "prerequisite_text_fa": "نژاد الف جنگلی (Wood Elf)",
    "summary": "Learn 1 Druid cantrip; learn Longstrider and Pass Without Trace and cast each 1/Long Rest without a spell slot (WIS).",
    "summary_fa": "یادگیری ۱ کنتریپ دروئید؛ یادگیری Longstrider و Pass Without Trace با امکان اجرای هرکدام ۱/استراحت بلند بدون اسلات (با WIS).",
    "granted_spells": [
      {
        "name": "Longstrider",
        "mode": "1/long_rest"
      },
      {
        "name": "Pass Without Trace",
        "mode": "1/long_rest"
      }
    ],
    "spell_choice": {
      "class": "Druid",
      "cantrips": 1
    }
  }
];

export const ARTIFICER_INFUSIONS = [
  {
    "id": "arcane-propulsion-armor",
    "name": "Arcane Propulsion Armor",
    "name_fa": "زره پیشران آرکان",
    "yadollah_page": 82,
    "min_level": 14,
    "requires_attunement": true,
    "item_requirement": "A suit of armor",
    "item_requirement_fa": "یک زره",
    "summary": "+5 ft. speed; gauntlets are 1d8 Force melee/thrown (20/60) weapons that return immediately; replaces missing limbs.",
    "summary_fa": "+۵ فوت سرعت؛ دستکش‌های سلاحی با دمیج 1d8 Force (پرتابی ۲۰/۶۰ با بازگشت فوری)؛ جایگزین اندام‌های ازدست‌رفته."
  },
  {
    "id": "armor-of-magical-strength",
    "name": "Armor of Magical Strength",
    "name_fa": "زره قدرت جادویی",
    "yadollah_page": 83,
    "min_level": 2,
    "requires_attunement": true,
    "item_requirement": "A suit of armor",
    "item_requirement_fa": "یک زره",
    "summary": "6 charges (1d6 at dawn): spend 1 charge to add INT mod to STR check/save, or use Reaction to avoid being knocked Prone.",
    "summary_fa": "۶ شارژ: خرج ۱ شارژ برای افزودن مادیفایر INT به STR Check/Save، یا ری‌اکشن برای جلوگیری از افتادن (Prone)."
  },
  {
    "id": "boots-of-the-winding-path",
    "name": "Boots of the Winding Path",
    "name_fa": "چکمه‌های مسیر پرپیچ‌وخم",
    "yadollah_page": 83,
    "min_level": 6,
    "requires_attunement": true,
    "item_requirement": "A pair of boots",
    "item_requirement_fa": "یک جفت چکمه",
    "summary": "Bonus Action: teleport up to 15 ft. to an unoccupied space you can see that you occupied at any point during the current turn.",
    "summary_fa": "بونس اکشن: تلپورت تا ۱۵ فوت به نقطه‌ای که در همان نوبت در آن حضور داشته‌اید."
  },
  {
    "id": "enhanced-arcane-focus",
    "name": "Enhanced Arcane Focus",
    "name_fa": "کانون آرکان تقویت‌شده",
    "yadollah_page": 83,
    "min_level": 2,
    "requires_attunement": true,
    "item_requirement": "A rod, staff, or wand",
    "item_requirement_fa": "Rod، Staff یا Wand",
    "summary": "+1 bonus to spell attack rolls (+2 at Artificer level 10) and ignore Half Cover on spell attacks.",
    "summary_fa": "+۱ به تاس حملات جادویی (+۲ در لول ۱۰ آرتیفیسر) و نادیده گرفتن نیم‌پوشش (Half Cover)."
  },
  {
    "id": "enhanced-defense",
    "name": "Enhanced Defense",
    "name_fa": "دفاع تقویت‌شده",
    "yadollah_page": 83,
    "min_level": 2,
    "requires_attunement": false,
    "item_requirement": "A suit of armor or a shield",
    "item_requirement_fa": "یک زره یا سپر",
    "summary": "+1 bonus to Armor Class (+2 at Artificer level 10).",
    "summary_fa": "+۱ به قدرت دفاعی (AC) زره یا سپر (+۲ در لول ۱۰ آرتیفیسر)."
  },
  {
    "id": "enhanced-weapon",
    "name": "Enhanced Weapon",
    "name_fa": "سلاح تقویت‌شده",
    "yadollah_page": 83,
    "min_level": 2,
    "requires_attunement": false,
    "item_requirement": "A simple or martial weapon",
    "item_requirement_fa": "یک سلاح ساده یا نظامی",
    "summary": "Weapon becomes magic and gains +1 to attack and damage rolls (+2 at Artificer level 10).",
    "summary_fa": "سلاح جادویی شده و +۱ به تاس حمله و دمیج می‌دهد (+۲ در لول ۱۰ آرتیفیسر)."
  },
  {
    "id": "helm-of-awareness",
    "name": "Helm of Awareness",
    "name_fa": "کلاهخود هشیاری",
    "yadollah_page": 83,
    "min_level": 10,
    "requires_attunement": true,
    "item_requirement": "A helmet",
    "item_requirement_fa": "یک کلاهخود",
    "summary": "Advantage on Initiative rolls; cannot be surprised while not incapacitated.",
    "summary_fa": "Advantage روی تاس نوبت (Initiative) و مصونیت از غافلگیر شدن (Surprised)."
  },
  {
    "id": "homunculus-servant",
    "name": "Homunculus Servant",
    "name_fa": "خدمتکار هومونکولوس",
    "yadollah_page": 83,
    "min_level": 2,
    "requires_attunement": false,
    "item_requirement": "A gem or crystal worth at least 100 gp",
    "item_requirement_fa": "جواهر یا کریستال به ارزش حداقل ۱۰۰ gp",
    "summary": "Create a tiny flying construct servant (AC 13, HP 1 + INT + level, Force Strike 1d4 + PB, delivers touch spells via Reaction).",
    "summary_fa": "ساخت خدمتکار پرنده کوچک (AC 13، حمله دوربرد 1d4+PB Force و انتقال اسپل‌های لمسی با ری‌اکشن)."
  },
  {
    "id": "mind-sharpener",
    "name": "Mind Sharpener",
    "name_fa": "ذهن‌تیزکن",
    "yadollah_page": 85,
    "min_level": 2,
    "requires_attunement": false,
    "item_requirement": "A suit of armor or robes",
    "item_requirement_fa": "یک زره یا ردا",
    "summary": "4 charges (1d4 at dawn): Reaction when failing a CON save to maintain Concentration to succeed instead.",
    "summary_fa": "۴ شارژ (بازیابی 1d4 در سپیده‌دم): ری‌اکشن هنگام شکست در تست تمرکز (Concentration) برای تبدیل آن به موفقیت."
  },
  {
    "id": "radiant-weapon",
    "name": "Radiant Weapon",
    "name_fa": "سلاح تابناک",
    "yadollah_page": 85,
    "min_level": 6,
    "requires_attunement": true,
    "item_requirement": "A simple or martial weapon",
    "item_requirement_fa": "یک سلاح ساده یا نظامی",
    "summary": "+1 magic weapon; sheds 30 ft. bright / 30 ft. dim light (Bonus Action); 4 charges: Reaction after being hit to Blind attacker (CON save).",
    "summary_fa": "سلاح جادویی +۱ با نور ۳۰/۳۰ فوت؛ ۴ شارژ: ری‌اکشن هنگام خوردن ضربه برای نابینا کردن مهاجم (تاس نجات CON)."
  },
  {
    "id": "repeating-shot",
    "name": "Repeating Shot",
    "name_fa": "شلیک پی‌درپی",
    "yadollah_page": 85,
    "min_level": 6,
    "requires_attunement": true,
    "item_requirement": "A weapon with the Ammunition property",
    "item_requirement_fa": "سلاح دارای ویژگی Ammunition",
    "summary": "+1 magic weapon; ignores Loading property; magically produces its own ammunition if unloaded.",
    "summary_fa": "سلاح جادویی +۱؛ نادیده گرفتن Loading و تولید خودکار مهمات جادویی هنگام شلیک."
  },
  {
    "id": "replicate-magic-item",
    "name": "Replicate Magic Item",
    "name_fa": "کپی شیء جادویی",
    "yadollah_page": 85,
    "min_level": 2,
    "requires_attunement": false,
    "item_requirement": "Repeatable (pick from Level 2/6/10/14 tables)",
    "item_requirement_fa": "تکرارپذیر (انتخاب از جداول لول ۲، ۶، ۱۰ یا ۱۴)",
    "summary": "Replicate a magic item from the Artificer Replicate tables (e.g., Bag of Holding, Goggles of Night, Cloak of Protection, Winged Boots).",
    "summary_fa": "کپی‌سازی یک شیء جادویی از جداول رسمی آرتیفیسر (مثل Bag of Holding، Goggles of Night، Cloak of Protection و Winged Boots).",
    "repeatable": true
  },
  {
    "id": "repulsion-shield",
    "name": "Repulsion Shield",
    "name_fa": "سپر دفع‌کننده",
    "yadollah_page": 87,
    "min_level": 6,
    "requires_attunement": true,
    "item_requirement": "A shield",
    "item_requirement_fa": "یک سپر",
    "summary": "+1 bonus to AC; 4 charges (1d4 at dawn): Reaction when hit by a melee attack to push the attacker up to 15 ft. away.",
    "summary_fa": "+۱ به AC؛ ۴ شارژ: ری‌اکشن هنگام خوردن ضربه نزدیک برای پرت کردن مهاجم تا ۱۵ فوت عقب."
  },
  {
    "id": "resistant-armor",
    "name": "Resistant Armor",
    "name_fa": "زره مقاوم",
    "yadollah_page": 87,
    "min_level": 6,
    "requires_attunement": true,
    "item_requirement": "A suit of armor",
    "item_requirement_fa": "یک زره",
    "summary": "Grants Resistance to one chosen damage type (Acid, Cold, Fire, Force, Lightning, Necrotic, Poison, Psychic, Radiant, or Thunder).",
    "summary_fa": "اعطای مقاومت (Resistance) نسبت به یک نوع آسیب انتخابی (Acid، Cold، Fire، Force، Lightning، Necrotic، Poison، Psychic، Radiant یا Thunder)."
  },
  {
    "id": "returning-weapon",
    "name": "Returning Weapon",
    "name_fa": "سلاح بازگردنده",
    "yadollah_page": 87,
    "min_level": 2,
    "requires_attunement": false,
    "item_requirement": "A weapon with the Thrown property",
    "item_requirement_fa": "سلاح دارای ویژگی پرتابی (Thrown)",
    "summary": "+1 magic weapon; returns to the thrower's hand immediately after making a ranged attack.",
    "summary_fa": "سلاح جادویی +۱؛ بلافاصله پس از پرتاب به دست پرتاب‌کننده بازمی‌گردد."
  },
  {
    "id": "spell-refueling-ring",
    "name": "Spell-Refueling Ring",
    "name_fa": "حلقه شارژ جادو",
    "yadollah_page": 87,
    "min_level": 6,
    "requires_attunement": true,
    "item_requirement": "A ring",
    "item_requirement_fa": "یک حلقه",
    "summary": "Action (1/dawn): recover one expended spell slot of 3rd level or lower.",
    "summary_fa": "اکشن (۱ بار در روز): بازیابی یک اسپل اسلات مصرف‌شده از سطح ۳ یا پایین‌تر."
  }
];

export const REPLICATE_MAGIC_ITEMS = {
  "2": [
    {
      "name": "Alchemy Jug",
      "attunement": false,
      "name_fa": "کوزه کیمیاگری"
    },
    {
      "name": "Bag of Holding",
      "attunement": false,
      "name_fa": "کیسه بی‌انتها"
    },
    {
      "name": "Cap of Water Breathing",
      "attunement": false,
      "name_fa": "کلاه تنفس زیر آب"
    },
    {
      "name": "Goggles of Night",
      "attunement": false,
      "name_fa": "عینک شب"
    },
    {
      "name": "Rope of Climbing",
      "attunement": false,
      "name_fa": "طناب صعود"
    },
    {
      "name": "Sending Stones",
      "attunement": false,
      "name_fa": "سنگ‌های پیام‌رسان"
    },
    {
      "name": "Wand of Magic Detection",
      "attunement": false,
      "name_fa": "چوب‌دستی کشف جادو"
    },
    {
      "name": "Wand of Secrets",
      "attunement": false,
      "name_fa": "چوب‌دستی اسرار"
    }
  ],
  "6": [
    {
      "name": "Boots of Elvenkind",
      "attunement": false,
      "name_fa": "چکمه‌های الفی"
    },
    {
      "name": "Cloak of Elvenkind",
      "attunement": true,
      "name_fa": "ردای الفی"
    },
    {
      "name": "Cloak of the Manta Ray",
      "attunement": false,
      "name_fa": "ردای سفره‌ماهی"
    },
    {
      "name": "Eyes of Charming",
      "attunement": true,
      "name_fa": "چشمان افسونگر"
    },
    {
      "name": "Gloves of Thievery",
      "attunement": false,
      "name_fa": "دستکش‌های دزدی"
    },
    {
      "name": "Lantern of Revealing",
      "attunement": false,
      "name_fa": "فانوس آشکارساز"
    },
    {
      "name": "Pipes of Haunting",
      "attunement": false,
      "name_fa": "نی‌های هراس‌انگیز"
    },
    {
      "name": "Ring of Water Walking",
      "attunement": false,
      "name_fa": "حلقه راه‌رفتن روی آب"
    }
  ],
  "10": [
    {
      "name": "Boots of Striding and Springing",
      "attunement": true,
      "name_fa": "چکمه‌های گام و جهش"
    },
    {
      "name": "Boots of the Winterlands",
      "attunement": true,
      "name_fa": "چکمه‌های سرزمین زمستانی"
    },
    {
      "name": "Bracers of Archery",
      "attunement": true,
      "name_fa": "بازوبندهای کمانداری"
    },
    {
      "name": "Brooch of Shielding",
      "attunement": true,
      "name_fa": "سنجاق‌سینه سپر"
    },
    {
      "name": "Cloak of Protection",
      "attunement": true,
      "name_fa": "ردای محافظت"
    },
    {
      "name": "Eyes of the Eagle",
      "attunement": true,
      "name_fa": "چشمان عقاب"
    },
    {
      "name": "Gauntlets of Ogre Power",
      "attunement": true,
      "name_fa": "دستکش‌های قدرت غول"
    },
    {
      "name": "Gloves of Missile Snaring",
      "attunement": true,
      "name_fa": "دستکش‌های شکار تیر"
    },
    {
      "name": "Gloves of Swimming and Climbing",
      "attunement": true,
      "name_fa": "دستکش‌های شنا و صعود"
    },
    {
      "name": "Hat of Disguise",
      "attunement": true,
      "name_fa": "کلاه مبدل"
    },
    {
      "name": "Headband of Intellect",
      "attunement": true,
      "name_fa": "سربند هوش"
    },
    {
      "name": "Helm of Telepathy",
      "attunement": true,
      "name_fa": "کلاهخود تله‌پاتی"
    },
    {
      "name": "Medallion of Thoughts",
      "attunement": true,
      "name_fa": "مدالیون افکار"
    },
    {
      "name": "Necklace of Adaptation",
      "attunement": true,
      "name_fa": "گردنبند سازگاری"
    },
    {
      "name": "Periapt of Wound Closure",
      "attunement": true,
      "name_fa": "طلسم بستن زخم"
    },
    {
      "name": "Pipes of the Sewers",
      "attunement": true,
      "name_fa": "نی‌های فاضلاب"
    },
    {
      "name": "Quiver of Ehlonna",
      "attunement": false,
      "name_fa": "تیردان اهلونا"
    },
    {
      "name": "Ring of Jumping",
      "attunement": true,
      "name_fa": "حلقه پرش"
    },
    {
      "name": "Ring of Mind Shielding",
      "attunement": true,
      "name_fa": "حلقه محافظت ذهن"
    },
    {
      "name": "Slippers of Spider Climbing",
      "attunement": true,
      "name_fa": "کفش‌های صعود عنکبوتی"
    },
    {
      "name": "Ventilating Lungs",
      "attunement": true,
      "name_fa": "ریه‌های تهویه‌کننده"
    },
    {
      "name": "Winged Boots",
      "attunement": true,
      "name_fa": "چکمه‌های بالدار"
    }
  ],
  "14": [
    {
      "name": "Amulet of Health",
      "attunement": true,
      "name_fa": "طلسم سلامتی"
    },
    {
      "name": "Arcane Propulsion Arm",
      "attunement": true,
      "name_fa": "بازوی پیشران آرکان"
    },
    {
      "name": "Belt of Hill Giant Strength",
      "attunement": true,
      "name_fa": "کمربند قدرت غول تپه"
    },
    {
      "name": "Boots of Levitation",
      "attunement": true,
      "name_fa": "چکمه‌های شناوری"
    },
    {
      "name": "Boots of Speed",
      "attunement": true,
      "name_fa": "چکمه‌های سرعت"
    },
    {
      "name": "Bracers of Defense",
      "attunement": true,
      "name_fa": "بازوبندهای دفاع"
    },
    {
      "name": "Cloak of the Bat",
      "attunement": true,
      "name_fa": "ردای خفاش"
    },
    {
      "name": "Dimensional Shackles",
      "attunement": false,
      "name_fa": "غل‌وزنجیر بُعدی"
    },
    {
      "name": "Gem of Seeing",
      "attunement": true,
      "name_fa": "گوهر بینایی"
    },
    {
      "name": "Horn of Blasting",
      "attunement": false,
      "name_fa": "شیپور انفجار"
    },
    {
      "name": "Ring of Free Action",
      "attunement": true,
      "name_fa": "حلقه آزادی حرکت"
    },
    {
      "name": "Ring of Protection",
      "attunement": true,
      "name_fa": "حلقه محافظت"
    },
    {
      "name": "Ring of the Ram",
      "attunement": true,
      "name_fa": "حلقه قوچ"
    }
  ]
};

export const ELDRITCH_INVOCATIONS = [
  {
    "id": "agonizing-blast",
    "name": "Agonizing Blast",
    "name_fa": "انفجار دردناک",
    "yadollah_page": 237,
    "min_level": 2,
    "pact_boon": null,
    "prerequisite_spell": "Eldritch Blast",
    "prerequisite_fa": "کنتریپ Eldritch Blast",
    "grants_spell": null,
    "summary": "Add your Charisma modifier to the damage dealt on each hit with Eldritch Blast.",
    "summary_fa": "اضافه شدن مادیفایر CHA به دمیج هر پرتو Eldritch Blast.",
    "prerequisite_text": "Eldritch Blast spell"
  },
  {
    "id": "armor-of-shadows",
    "name": "Armor of Shadows",
    "name_fa": "زره سایه‌ها",
    "yadollah_page": 237,
    "min_level": 2,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": null,
    "grants_spell": "Mage Armor",
    "summary": "Cast Mage Armor on yourself at will without a spell slot or material components.",
    "summary_fa": "اجرای Mage Armor روی خود به دلخواه بدون اسلات و جزء مادی.",
    "prerequisite_text": null
  },
  {
    "id": "ascendant-step",
    "name": "Ascendant Step",
    "name_fa": "گام صعودی",
    "yadollah_page": 237,
    "min_level": 9,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": "لول ۹ وارلاک",
    "grants_spell": "Levitate",
    "summary": "Cast Levitate on yourself at will without a spell slot or material components.",
    "summary_fa": "اجرای Levitate روی خود به دلخواه بدون اسلات و جزء مادی.",
    "prerequisite_text": "Level 9 Warlock"
  },
  {
    "id": "aspect-of-the-moon",
    "name": "Aspect of the Moon",
    "name_fa": "سیمای ماه",
    "yadollah_page": 237,
    "min_level": 2,
    "pact_boon": "tome",
    "prerequisite_spell": null,
    "prerequisite_fa": "Pact of the Tome",
    "grants_spell": null,
    "summary": "You no longer need to sleep and can't be forced to sleep; perform light activity for 8 hours to finish a Long Rest.",
    "summary_fa": "بی‌نیازی از خواب و مصونیت از خوابیدن اجباری؛ ۸ ساعت فعالیت سبک برای استراحت بلند کافی است.",
    "prerequisite_text": "Pact of the Tome"
  },
  {
    "id": "beast-speech",
    "name": "Beast Speech",
    "name_fa": "زبان جانوران",
    "yadollah_page": 237,
    "min_level": 2,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": null,
    "grants_spell": "Speak With Animals",
    "summary": "Cast Speak with Animals at will without expending a spell slot.",
    "summary_fa": "اجرای Speak with Animals به دلخواه بدون خرج اسپل اسلات.",
    "prerequisite_text": null
  },
  {
    "id": "beguiling-influence",
    "name": "Beguiling Influence",
    "name_fa": "نفوذ فریبنده",
    "yadollah_page": 237,
    "min_level": 2,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": null,
    "grants_spell": null,
    "summary": "Gain proficiency in the Deception and Persuasion skills.",
    "summary_fa": "کسب مهارت (Proficiency) در فریبکاری (Deception) و چرب‌زبانی (Persuasion).",
    "prerequisite_text": null
  },
  {
    "id": "bewitching-whispers",
    "name": "Bewitching Whispers",
    "name_fa": "نجواهای مسحورکننده",
    "yadollah_page": 237,
    "min_level": 7,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": "لول ۷ وارلاک",
    "grants_spell": "Compulsion",
    "summary": "Cast Compulsion once using a Warlock spell slot (1/Long Rest).",
    "summary_fa": "اجرای Compulsion یک بار در هر استراحت بلند با خرج یک اسلات وارلاک.",
    "prerequisite_text": "Level 7 Warlock"
  },
  {
    "id": "book-of-ancient-secrets",
    "name": "Book of Ancient Secrets",
    "name_fa": "کتاب اسرار کهن",
    "yadollah_page": 237,
    "min_level": 2,
    "pact_boon": "tome",
    "prerequisite_spell": null,
    "prerequisite_fa": "Pact of the Tome",
    "grants_spell": null,
    "summary": "Add two 1st-level Ritual spells from any class to your Book of Shadows and transcribe any found rituals (up to half Warlock level, rounded up).",
    "summary_fa": "افزودن ۲ اسپل Ritual سطح ۱ از هر کلسی به کتاب سایه‌ها و ثبت و اجرای مراسم‌های بیشتر.",
    "prerequisite_text": "Pact of the Tome"
  },
  {
    "id": "chains-of-carceri",
    "name": "Chains of Carceri",
    "name_fa": "زنجیرهای کارسری",
    "yadollah_page": 237,
    "min_level": 15,
    "pact_boon": "chain",
    "prerequisite_spell": null,
    "prerequisite_fa": "لول ۱۵ و Pact of the Chain",
    "grants_spell": "Hold Monster",
    "summary": "Cast Hold Monster at will on a Celestial, Fiend, or Elemental without slot/materials (1/Long Rest per target).",
    "summary_fa": "اجرای رایگان Hold Monster روی Celestial، Fiend یا Elemental (۱/استراحت بلند برای هر هدف).",
    "prerequisite_text": "Level 15 Warlock, Pact of the Chain"
  },
  {
    "id": "cloak-of-flies",
    "name": "Cloak of Flies",
    "name_fa": "ردای مگس‌ها",
    "yadollah_page": 238,
    "min_level": 5,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": "لول ۵ وارلاک",
    "grants_spell": null,
    "summary": "Bonus Action (1/short or long rest): 5-ft. aura grants Advantage on Intimidation, Disadvantage on other CHA checks, and deals CHA mod Poison damage to foes starting turn inside.",
    "summary_fa": "بونس اکشن (۱/استراحت): هاله ۵ فوتی با Advantage در تهدید، Disadvantage در سایر چک‌های CHA و دمیج Poison برابر CHA به دشمنان داخل هاله.",
    "prerequisite_text": "Level 5 Warlock"
  },
  {
    "id": "devils-sight",
    "name": "Devil's Sight",
    "name_fa": "دید شیطانی",
    "yadollah_page": 238,
    "min_level": 2,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": null,
    "grants_spell": null,
    "summary": "See normally in darkness, both magical and nonmagical, to a distance of 120 feet.",
    "summary_fa": "دید کامل در تاریکی عادی و جادویی تا فاصله ۱۲۰ فوت.",
    "prerequisite_text": null
  },
  {
    "id": "dreadful-word",
    "name": "Dreadful Word",
    "name_fa": "کلام هولناک",
    "yadollah_page": 238,
    "min_level": 7,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": "لول ۷ وارلاک",
    "grants_spell": "Confusion",
    "summary": "Cast Confusion once using a Warlock spell slot (1/Long Rest).",
    "summary_fa": "اجرای Confusion یک بار در هر استراحت بلند با خرج یک اسلات وارلاک.",
    "prerequisite_text": "Level 7 Warlock"
  },
  {
    "id": "eldritch-sight",
    "name": "Eldritch Sight",
    "name_fa": "دید الدریچ",
    "yadollah_page": 238,
    "min_level": 2,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": null,
    "grants_spell": "Detect Magic",
    "summary": "Cast Detect Magic at will without expending a spell slot.",
    "summary_fa": "اجرای Detect Magic به دلخواه بدون خرج اسپل اسلات.",
    "prerequisite_text": null
  },
  {
    "id": "eldritch-smite",
    "name": "Eldritch Smite",
    "name_fa": "ضربه الدریچ",
    "yadollah_page": 238,
    "min_level": 5,
    "pact_boon": "blade",
    "prerequisite_spell": null,
    "prerequisite_fa": "لول ۵ و Pact of the Blade",
    "grants_spell": null,
    "summary": "1/turn on Pact Weapon hit: expend a Warlock slot for +1d8 Force damage + 1d8 per slot level, and optionally knock Huge or smaller target Prone.",
    "summary_fa": "۱/نوبت هنگام اصابت Pact Weapon: خرج اسلات وارلاک برای 1d8 + 1d8/سطح اسلات Force Damage و دَمَر کردن (Prone) هدف Huge یا کوچک‌تر.",
    "prerequisite_text": "Level 5 Warlock, Pact of the Blade"
  },
  {
    "id": "eldritch-spear",
    "name": "Eldritch Spear",
    "name_fa": "نیزه الدریچ",
    "yadollah_page": 238,
    "min_level": 2,
    "pact_boon": null,
    "prerequisite_spell": "Eldritch Blast",
    "prerequisite_fa": "کنتریپ Eldritch Blast",
    "grants_spell": null,
    "summary": "Eldritch Blast range increases to 300 feet.",
    "summary_fa": "افزایش بُرد کنتریپ Eldritch Blast به ۳۰۰ فوت.",
    "prerequisite_text": "Eldritch Blast spell"
  },
  {
    "id": "eyes-of-the-rune-keeper",
    "name": "Eyes of the Rune Keeper",
    "name_fa": "چشمان رون‌خوان",
    "yadollah_page": 238,
    "min_level": 2,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": null,
    "grants_spell": null,
    "summary": "You can read all writing.",
    "summary_fa": "توانایی خواندن تمام متون نوشته‌شده به هر زبانی.",
    "prerequisite_text": null
  },
  {
    "id": "fiendish-vigor",
    "name": "Fiendish Vigor",
    "name_fa": "نیروی جهنمی",
    "yadollah_page": 238,
    "min_level": 2,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": null,
    "grants_spell": "False Life",
    "summary": "Cast False Life on yourself at will as a 1st-level spell without a slot or material components.",
    "summary_fa": "اجرای False Life (سطح ۱) روی خود به دلخواه بدون اسلات و جزء مادی.",
    "prerequisite_text": null
  },
  {
    "id": "gaze-of-two-minds",
    "name": "Gaze of Two Minds",
    "name_fa": "نگاه دو ذهن",
    "yadollah_page": 238,
    "min_level": 2,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": null,
    "grants_spell": null,
    "summary": "Action: touch a willing humanoid to perceive through its senses (maintaining with Action each turn while blinded/deafened to your own surroundings).",
    "summary_fa": "اکشن: لمس موجود راضی و دیدن/شنیدن از حواس او (در این حالت نسبت به اطراف خود نابینا و ناشنوا هستید).",
    "prerequisite_text": null
  },
  {
    "id": "ghostly-gaze",
    "name": "Ghostly Gaze",
    "name_fa": "نگاه شبح‌وار",
    "yadollah_page": 238,
    "min_level": 7,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": "لول ۷ وارلاک",
    "grants_spell": null,
    "summary": "Action (Concentration, up to 1 min, 1/short or long rest): see through solid objects to 30 ft. with Darkvision.",
    "summary_fa": "اکشن (تمرکز تا ۱ دقیقه، ۱/استراحت): دیدن از درون اجسام جامد تا ۳۰ فوت همراه با Darkvision.",
    "prerequisite_text": "Level 7 Warlock"
  },
  {
    "id": "gift-of-the-depths",
    "name": "Gift of the Depths",
    "name_fa": "هدیه اعماق",
    "yadollah_page": 239,
    "min_level": 5,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": "لول ۵ وارلاک",
    "grants_spell": "Water Breathing",
    "summary": "Breathe underwater and gain swimming speed equal to walking speed; cast Water Breathing 1/Long Rest without a slot.",
    "summary_fa": "تنفس زیر آب و سرعت شنا برابر سرعت راه رفتن + اجرای Water Breathing یک بار در استراحت بلند بدون اسلات.",
    "prerequisite_text": "Level 5 Warlock"
  },
  {
    "id": "gift-of-the-ever-living-ones",
    "name": "Gift of the Ever-Living Ones",
    "name_fa": "هدیه جاویدانان",
    "yadollah_page": 239,
    "min_level": 2,
    "pact_boon": "chain",
    "prerequisite_spell": null,
    "prerequisite_fa": "Pact of the Chain",
    "grants_spell": null,
    "summary": "Whenever you regain HP while your familiar is within 100 ft., treat any dice rolled to determine the HP regained as rolling their maximum value.",
    "summary_fa": "وقتی Familiar تا ۱۰۰ فوتی شماست، تمام تاس‌های درمان روی شما بیشترین عدد ممکن حساب می‌شوند.",
    "prerequisite_text": "Pact of the Chain"
  },
  {
    "id": "grasp-of-hadar",
    "name": "Grasp of Hadar",
    "name_fa": "چنگال هادار",
    "yadollah_page": 239,
    "min_level": 2,
    "pact_boon": null,
    "prerequisite_spell": "Eldritch Blast",
    "prerequisite_fa": "کنتریپ Eldritch Blast",
    "grants_spell": null,
    "summary": "1/turn on Eldritch Blast hit: pull the target up to 10 ft. in a straight line closer to you.",
    "summary_fa": "۱/نوبت هنگام اصابت Eldritch Blast: کشیدن هدف تا ۱۰ فوت در خط مستقیم به سمت خودتان.",
    "prerequisite_text": "Eldritch Blast spell"
  },
  {
    "id": "improved-pact-weapon",
    "name": "Improved Pact Weapon",
    "name_fa": "سلاح پیمان ارتقایافته",
    "yadollah_page": 239,
    "min_level": 2,
    "pact_boon": "blade",
    "prerequisite_spell": null,
    "prerequisite_fa": "Pact of the Blade",
    "grants_spell": null,
    "summary": "Use Pact Weapon as a spellcasting focus; +1 to attack/damage (if not already magic); Pact Weapon can be a shortbow, longbow, or light/heavy crossbow.",
    "summary_fa": "استفاده از Pact Weapon به عنوان کانون جادویی، +۱ به حمله و دمیج، و امکان احضار کمان و کمان پولادی.",
    "prerequisite_text": "Pact of the Blade"
  },
  {
    "id": "lance-of-lethargy",
    "name": "Lance of Lethargy",
    "name_fa": "نیزه کرختی",
    "yadollah_page": 239,
    "min_level": 2,
    "pact_boon": null,
    "prerequisite_spell": "Eldritch Blast",
    "prerequisite_fa": "کنتریپ Eldritch Blast",
    "grants_spell": null,
    "summary": "1/turn on Eldritch Blast hit: reduce the target's speed by 10 ft. until the end of your next turn.",
    "summary_fa": "۱/نوبت هنگام اصابت Eldritch Blast: کاهش سرعت هدف به اندازه ۱۰ فوت تا نوبت بعدی شما.",
    "prerequisite_text": "Eldritch Blast spell"
  },
  {
    "id": "lifedrinker",
    "name": "Lifedrinker",
    "name_fa": "جان‌نوش",
    "yadollah_page": 239,
    "min_level": 12,
    "pact_boon": "blade",
    "prerequisite_spell": null,
    "prerequisite_fa": "لول ۱۲ و Pact of the Blade",
    "grants_spell": null,
    "summary": "Hits with your Pact Weapon deal extra Necrotic damage equal to your CHA modifier (minimum 1).",
    "summary_fa": "افزودن آسیب Necrotic برابر با مادیفایر CHA (حداقل ۱) به ضربات Pact Weapon.",
    "prerequisite_text": "Level 12 Warlock, Pact of the Blade"
  },
  {
    "id": "maddening-hex",
    "name": "Maddening Hex",
    "name_fa": "نفرین جنون‌آور",
    "yadollah_page": 239,
    "min_level": 5,
    "pact_boon": null,
    "prerequisite_spell": "Hex",
    "prerequisite_fa": "لول ۵ و اسپل Hex یا قابلیت Curse",
    "grants_spell": null,
    "summary": "Bonus Action: deal CHA mod (min 1) Psychic damage to your cursed target within 30 ft. and creatures of your choice within 5 ft. of it.",
    "summary_fa": "بونس اکشن: وارد کردن دمیج Psychic برابر مادیفایر CHA (حداقل ۱) به هدف نفرین‌شده (تا ۳۰ فوت) و دشمنان ۵ فوتی آن.",
    "prerequisite_text": "Level 5 Warlock, Hex spell"
  },
  {
    "id": "mask-of-many-faces",
    "name": "Mask of Many Faces",
    "name_fa": "نقاب هزار چهره",
    "yadollah_page": 239,
    "min_level": 2,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": null,
    "grants_spell": "Disguise Self",
    "summary": "Cast Disguise Self at will without expending a spell slot.",
    "summary_fa": "اجرای Disguise Self به دلخواه بدون خرج اسپل اسلات.",
    "prerequisite_text": null
  },
  {
    "id": "master-of-myriad-forms",
    "name": "Master of Myriad Forms",
    "name_fa": "استاد هزار شکل",
    "yadollah_page": 239,
    "min_level": 15,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": "لول ۱۵ وارلاک",
    "grants_spell": "Alter Self",
    "summary": "Cast Alter Self at will without expending a spell slot.",
    "summary_fa": "اجرای Alter Self به دلخواه بدون خرج اسپل اسلات.",
    "prerequisite_text": "Level 15 Warlock"
  },
  {
    "id": "minions-of-chaos",
    "name": "Minions of Chaos",
    "name_fa": "خدمتکاران هرج‌ومرج",
    "yadollah_page": 240,
    "min_level": 9,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": "لول ۹ وارلاک",
    "grants_spell": "Conjure Elemental",
    "summary": "Cast Conjure Elemental once using a Warlock spell slot (1/Long Rest).",
    "summary_fa": "اجرای Conjure Elemental یک بار در هر استراحت بلند با خرج یک اسلات وارلاک.",
    "prerequisite_text": "Level 9 Warlock"
  },
  {
    "id": "mire-the-mind",
    "name": "Mire the Mind",
    "name_fa": "درهم‌کشیدن ذهن",
    "yadollah_page": 240,
    "min_level": 5,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": "لول ۵ وارلاک",
    "grants_spell": "Slow",
    "summary": "Cast Slow once using a Warlock spell slot (1/Long Rest).",
    "summary_fa": "اجرای Slow یک بار در هر استراحت بلند با خرج یک اسلات وارلاک.",
    "prerequisite_text": "Level 5 Warlock"
  },
  {
    "id": "misty-visions",
    "name": "Misty Visions",
    "name_fa": "رؤیاهای مه‌آلود",
    "yadollah_page": 240,
    "min_level": 2,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": null,
    "grants_spell": "Silent Image",
    "summary": "Cast Silent Image at will without a spell slot or material components.",
    "summary_fa": "اجرای Silent Image به دلخواه بدون اسلات و جزء مادی.",
    "prerequisite_text": null
  },
  {
    "id": "one-with-shadows",
    "name": "One with Shadows",
    "name_fa": "یکی با سایه‌ها",
    "yadollah_page": 240,
    "min_level": 5,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": "لول ۵ وارلاک",
    "grants_spell": null,
    "summary": "Action while in Dim Light or Darkness: become Invisible until you move or take an action or reaction.",
    "summary_fa": "اکشن در نور کم یا تاریکی: نامرئی شدن تا زمانی که حرکت کنید یا اکشن/ری‌اکشن انجام دهید.",
    "prerequisite_text": "Level 5 Warlock"
  },
  {
    "id": "otherworldly-leap",
    "name": "Otherworldly Leap",
    "name_fa": "جهش ماورایی",
    "yadollah_page": 240,
    "min_level": 9,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": "لول ۹ وارلاک",
    "grants_spell": "Jump",
    "summary": "Cast Jump on yourself at will without a spell slot or material components.",
    "summary_fa": "اجرای Jump روی خود به دلخواه بدون اسلات و جزء مادی.",
    "prerequisite_text": "Level 9 Warlock"
  },
  {
    "id": "relentless-hex",
    "name": "Relentless Hex",
    "name_fa": "نفرین بی‌امان",
    "yadollah_page": 240,
    "min_level": 7,
    "pact_boon": null,
    "prerequisite_spell": "Hex",
    "prerequisite_fa": "لول ۷ و اسپل Hex یا قابلیت Curse",
    "grants_spell": null,
    "summary": "Bonus Action: teleport up to 30 ft. to an unoccupied space you can see within 5 ft. of your cursed target.",
    "summary_fa": "بونس اکشن: تلپورت تا ۳۰ فوت به فضای خالی در ۵ فوتی هدف نفرین‌شده‌تان.",
    "prerequisite_text": "Level 7 Warlock, Hex spell"
  },
  {
    "id": "repelling-blast",
    "name": "Repelling Blast",
    "name_fa": "انفجار دفع‌کننده",
    "yadollah_page": 240,
    "min_level": 2,
    "pact_boon": null,
    "prerequisite_spell": "Eldritch Blast",
    "prerequisite_fa": "کنتریپ Eldritch Blast",
    "grants_spell": null,
    "summary": "When you hit a creature with Eldritch Blast, push it up to 10 ft. away from you in a straight line.",
    "summary_fa": "هنگام اصابت Eldritch Blast، هدف را تا ۱۰ فوت در خط مستقیم از خود دور کنید.",
    "prerequisite_text": "Eldritch Blast spell"
  },
  {
    "id": "sculptor-of-flesh",
    "name": "Sculptor of Flesh",
    "name_fa": "پیکرتراش گوشت",
    "yadollah_page": 240,
    "min_level": 7,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": "لول ۷ وارلاک",
    "grants_spell": "Polymorph",
    "summary": "Cast Polymorph once using a Warlock spell slot (1/Long Rest).",
    "summary_fa": "اجرای Polymorph یک بار در هر استراحت بلند با خرج یک اسلات وارلاک.",
    "prerequisite_text": "Level 7 Warlock"
  },
  {
    "id": "shroud-of-shadow",
    "name": "Shroud of Shadow",
    "name_fa": "کفن سایه",
    "yadollah_page": 240,
    "min_level": 15,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": "لول ۱۵ وارلاک",
    "grants_spell": "Invisibility",
    "summary": "Cast Invisibility at will without expending a spell slot.",
    "summary_fa": "اجرای Invisibility به دلخواه بدون خرج اسپل اسلات.",
    "prerequisite_text": "Level 15 Warlock"
  },
  {
    "id": "sign-of-ill-omen",
    "name": "Sign of Ill Omen",
    "name_fa": "نشان شوم",
    "yadollah_page": 240,
    "min_level": 5,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": "لول ۵ وارلاک",
    "grants_spell": "Bestow Curse",
    "summary": "Cast Bestow Curse once using a Warlock spell slot (1/Long Rest).",
    "summary_fa": "اجرای Bestow Curse یک بار در هر استراحت بلند با خرج یک اسلات وارلاک.",
    "prerequisite_text": "Level 5 Warlock"
  },
  {
    "id": "thief-of-five-fates",
    "name": "Thief of Five Fates",
    "name_fa": "دزد پنج سرنوشت",
    "yadollah_page": 240,
    "min_level": 2,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": null,
    "grants_spell": "Bane",
    "summary": "Cast Bane once using a Warlock spell slot (1/Long Rest).",
    "summary_fa": "اجرای Bane یک بار در هر استراحت بلند با خرج یک اسلات وارلاک.",
    "prerequisite_text": null
  },
  {
    "id": "thirsting-blade",
    "name": "Thirsting Blade",
    "name_fa": "تیغ تشنه",
    "yadollah_page": 240,
    "min_level": 5,
    "pact_boon": "blade",
    "prerequisite_spell": null,
    "prerequisite_fa": "لول ۵ و Pact of the Blade",
    "grants_spell": null,
    "summary": "Attack twice, instead of once, whenever you take the Attack action with your Pact Weapon.",
    "summary_fa": "انجام ۲ حمله به جای ۱ حمله با Pact Weapon هنگام استفاده از اکشن Attack.",
    "prerequisite_text": "Level 5 Warlock, Pact of the Blade"
  },
  {
    "id": "tomb-of-levistus",
    "name": "Tomb of Levistus",
    "name_fa": "مقبره لویستوس",
    "yadollah_page": 241,
    "min_level": 5,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": "لول ۵ وارلاک",
    "grants_spell": null,
    "summary": "Reaction when taking damage (1/short or long rest): entomb yourself in ice gaining 10 Temp HP per Warlock level (vulnerability to fire, speed 0, Incapacitated until end of next turn).",
    "summary_fa": "ری‌اکشن هنگام دمیج خوردن (۱/استراحت): انجماد در یخ با ۱۰ جان موقت به ازای هر لول وارلاک (تا پایان نوبت بعدی بی‌حرکت و ناتوان می‌شوید).",
    "prerequisite_text": "Level 5 Warlock"
  },
  {
    "id": "tricksters-escape",
    "name": "Trickster's Escape",
    "name_fa": "گریز حقه‌باز",
    "yadollah_page": 241,
    "min_level": 7,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": "لول ۷ وارلاک",
    "grants_spell": "Freedom of Movement",
    "summary": "Cast Freedom of Movement on yourself once per Long Rest without a spell slot.",
    "summary_fa": "اجرای Freedom of Movement روی خود یک بار در هر استراحت بلند بدون خرج اسلات.",
    "prerequisite_text": "Level 7 Warlock"
  },
  {
    "id": "visions-of-distant-realms",
    "name": "Visions of Distant Realms",
    "name_fa": "رؤیاهای اقلیم‌های دور",
    "yadollah_page": 241,
    "min_level": 15,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": "لول ۱۵ وارلاک",
    "grants_spell": "Arcane Eye",
    "summary": "Cast Arcane Eye at will without expending a spell slot.",
    "summary_fa": "اجرای Arcane Eye به دلخواه بدون خرج اسپل اسلات.",
    "prerequisite_text": "Level 15 Warlock"
  },
  {
    "id": "voice-of-the-chain-master",
    "name": "Voice of the Chain Master",
    "name_fa": "صدای ارباب زنجیر",
    "yadollah_page": 241,
    "min_level": 2,
    "pact_boon": "chain",
    "prerequisite_spell": null,
    "prerequisite_fa": "Pact of the Chain",
    "grants_spell": null,
    "summary": "Communicate telepathically with your familiar and perceive through its senses across the same plane, and speak through it in your own voice.",
    "summary_fa": "ارتباط ذهنی و استفاده از حواس Familiar در کل یک جهان و سخن گفتن با صدای خود از طریق آن.",
    "prerequisite_text": "Pact of the Chain"
  },
  {
    "id": "whispers-of-the-grave",
    "name": "Whispers of the Grave",
    "name_fa": "نجواهای گور",
    "yadollah_page": 241,
    "min_level": 9,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": "لول ۹ وارلاک",
    "grants_spell": "Speak With Dead",
    "summary": "Cast Speak with Dead at will without expending a spell slot.",
    "summary_fa": "اجرای Speak with Dead به دلخواه بدون خرج اسپل اسلات.",
    "prerequisite_text": "Level 9 Warlock"
  },
  {
    "id": "witch-sight",
    "name": "Witch Sight",
    "name_fa": "دید جادوگر",
    "yadollah_page": 241,
    "min_level": 15,
    "pact_boon": null,
    "prerequisite_spell": null,
    "prerequisite_fa": "لول ۱۵ وارلاک",
    "grants_spell": null,
    "summary": "See the true form of any shapechanger or creature concealed by Illusion or Transmutation magic within 30 ft. in line of sight.",
    "summary_fa": "دیدن شکل حقیقی هر تغییرشکل‌دهنده یا موجود پنهان‌شده با جادوی Illusion/Transmutation تا ۳۰ فوت.",
    "prerequisite_text": "Level 15 Warlock"
  }
];

/**
 * Normalize race / subrace strings into comparable kebab-case tokens.
 */
function normalizeToken(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[()]/g, ' ')
    .replace(/[_\s]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Strict race match preventing "half-elf" from matching "elf" or "half-orc" from matching "orc".
 */
function matchesRace(raceNorm, allowedRaces, subNorm = '') {
  if (!raceNorm) return false;
  return allowedRaces.some((raw) => {
    const target = normalizeToken(raw);
    if (raceNorm === target) return true;
    // Allow "high-elf", "wood-elf", "dark-elf" to match "elf", but NEVER "half-elf" -> "elf"
    if (target === 'elf') {
      if (raceNorm.includes('half-elf') || raceNorm.includes('halfelf')) return false;
      return /(^|-)elf($|-)/.test(raceNorm) || raceNorm === 'drow';
    }
    if (target === 'half-elf') {
      return raceNorm.includes('half-elf') || raceNorm.includes('halfelf');
    }
    if (target === 'half-orc') {
      return raceNorm.includes('half-orc') || raceNorm.includes('halforc');
    }
    if (target === 'gnome') {
      return /(^|-)gnome($|-)/.test(raceNorm) || raceNorm === 'svirfneblin' || subNorm.includes('svirfneblin');
    }
    return new RegExp(`(^|-)${target}($|-)`).test(raceNorm);
  });
}

/**
 * Match required subrace strictly (handles spaces/hyphens and values embedded inside `race`).
 */
function matchesSubrace(raceNorm, subNorm, allowedSubs) {
  const combined = [subNorm, raceNorm].filter(Boolean).join(' ');
  return allowedSubs.some((raw) => {
    const target = normalizeToken(raw);
    const targetBase = target.replace(/-(elf|gnome|dwarf|halfling)$/, '');
    if (subNorm && (subNorm === target || subNorm.includes(target) || (targetBase && targetBase.length > 2 && subNorm === targetBase))) {
      return true;
    }
    if (raceNorm && (raceNorm === target || raceNorm.includes(target) || (target === 'drow' && raceNorm.includes('drow')))) {
      return true;
    }
    return combined.includes(target);
  });
}

/**
 * Evaluate whether a character meets a Feat's prerequisite (Yadollah's Guide p. 305).
 * Returns { eligible: boolean, reason: string | null, reason_fa: string | null }.
 */
export function checkFeatPrerequisite(feat, {
  stats = {},
  race = '',
  subrace = '',
  size = '',
  hasSpellcasting = false,
  armorProficiencies = [],
  hasMartialWeaponProficiency = false,
} = {}) {
  if (!feat || !feat.prerequisite) {
    return { eligible: true, reason: null, reason_fa: null };
  }

  const pre = feat.prerequisite;
  const normStat = (k) => Number(stats[k] ?? stats[k.toUpperCase()] ?? 10);
  const raceNorm = normalizeToken(race);
  const subNorm = normalizeToken(subrace);
  const sizeNorm = normalizeToken(size);
  const armorsLower = (armorProficiencies || []).map((a) => String(a).toLowerCase());

  if (pre.ability) {
    for (const [ab, min] of Object.entries(pre.ability)) {
      if (normStat(ab) < min) {
        return { eligible: false, reason: feat.prerequisite_text, reason_fa: feat.prerequisite_text_fa };
      }
    }
  }

  if (pre.ability_any) {
    const anyMet = Object.entries(pre.ability_any).some(([ab, min]) => normStat(ab) >= min);
    if (!anyMet) {
      return { eligible: false, reason: feat.prerequisite_text, reason_fa: feat.prerequisite_text_fa };
    }
  }

  if (pre.spellcasting && !hasSpellcasting) {
    return { eligible: false, reason: feat.prerequisite_text, reason_fa: feat.prerequisite_text_fa };
  }

  if (pre.armor_proficiency) {
    const needed = pre.armor_proficiency.toLowerCase();
    const ok = armorsLower.some((a) => a.includes(needed) || a.includes(needed.replace(' armor', '')));
    if (!ok) {
      return { eligible: false, reason: feat.prerequisite_text, reason_fa: feat.prerequisite_text_fa };
    }
  }

  if (pre.martial_weapon_proficiency && !hasMartialWeaponProficiency) {
    return { eligible: false, reason: feat.prerequisite_text, reason_fa: feat.prerequisite_text_fa };
  }

  if (pre.race && pre.race.length > 0) {
    if (!matchesRace(raceNorm, pre.race, subNorm)) {
      return { eligible: false, reason: feat.prerequisite_text, reason_fa: feat.prerequisite_text_fa };
    }
    if (pre.subrace && pre.subrace.length > 0) {
      if (!matchesSubrace(raceNorm, subNorm, pre.subrace)) {
        return { eligible: false, reason: feat.prerequisite_text, reason_fa: feat.prerequisite_text_fa };
      }
    }
  }

  if (pre.race_or_small && pre.race_or_small.length > 0) {
    const isSmall = sizeNorm === 'small';
    if (!isSmall && !matchesRace(raceNorm, pre.race_or_small, subNorm)) {
      return { eligible: false, reason: feat.prerequisite_text, reason_fa: feat.prerequisite_text_fa };
    }
  }

  return { eligible: true, reason: null, reason_fa: null };
}

/**
 * Evaluate whether an Artificer meets an Infusion's level prerequisite.
 */
export function checkInfusionPrerequisite(infusion, artificerLevel = 1) {
  const lvl = Number(artificerLevel) || 0;
  const min = Number(infusion?.min_level) || 2;
  const eligible = lvl >= min;
  return {
    eligible,
    minLevel: min,
    reason: eligible ? null : `Requires Artificer level ${min}`,
    reason_fa: eligible ? null : `نیاز به لول ${min} آرتیفیسر`,
  };
}

/**
 * Evaluate whether a Warlock meets an Eldritch Invocation's level, Pact Boon & spell prerequisites.
 */
export function checkInvocationPrerequisite(invocation, {
  warlockLevel = 1,
  pactBoon = null, // 'chain' | 'blade' | 'tome' | null
  knownSpellNames = [],
} = {}) {
  const lvl = Number(warlockLevel) || 0;
  const min = Number(invocation?.min_level) || 2;
  if (lvl < min) {
    return {
      eligible: false,
      reason: `Requires Warlock level ${min}`,
      reason_fa: `نیاز به لول ${min} وارلاک`,
    };
  }
  if (invocation?.pact_boon) {
    const boonNorm = normalizeToken(pactBoon).replace(/^pact-of-the-/, '');
    if (boonNorm !== invocation.pact_boon) {
      const boonTitle = invocation.pact_boon.charAt(0).toUpperCase() + invocation.pact_boon.slice(1);
      return {
        eligible: false,
        reason: `Requires Pact of the ${boonTitle}`,
        reason_fa: `نیاز به Pact of the ${boonTitle}`,
      };
    }
  }
  if (invocation?.prerequisite_spell && knownSpellNames.length > 0) {
    const target = invocation.prerequisite_spell.toLowerCase();
    const hasSpell = knownSpellNames.some((n) => String(n).toLowerCase().includes(target));
    if (!hasSpell) {
      return {
        eligible: false,
        reason: `Requires ${invocation.prerequisite_spell}`,
        reason_fa: `نیاز به اسپل ${invocation.prerequisite_spell}`,
      };
    }
  }
  return { eligible: true, reason: null, reason_fa: null };
}

/**
 * Bilingual search helpers across EN & FA names and summaries.
 */
export function searchFeats(query, list = YADOLLAH_FEATS) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return list;
  return list.filter(
    (f) =>
      f.name.toLowerCase().includes(q) ||
      (f.name_fa && f.name_fa.toLowerCase().includes(q)) ||
      (f.summary && f.summary.toLowerCase().includes(q)) ||
      (f.summary_fa && f.summary_fa.toLowerCase().includes(q)) ||
      (f.category && f.category.toLowerCase().includes(q))
  );
}

export function searchInfusions(query, list = ARTIFICER_INFUSIONS) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return list;
  return list.filter(
    (x) =>
      x.name.toLowerCase().includes(q) ||
      (x.name_fa && x.name_fa.toLowerCase().includes(q)) ||
      (x.summary && x.summary.toLowerCase().includes(q)) ||
      (x.summary_fa && x.summary_fa.toLowerCase().includes(q))
  );
}

export function searchInvocations(query, list = ELDRITCH_INVOCATIONS) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return list;
  return list.filter(
    (x) =>
      x.name.toLowerCase().includes(q) ||
      (x.name_fa && x.name_fa.toLowerCase().includes(q)) ||
      (x.summary && x.summary.toLowerCase().includes(q)) ||
      (x.summary_fa && x.summary_fa.toLowerCase().includes(q))
  );
}

export default {
  FEAT_CATEGORIES,
  FEAT_SOURCES,
  YADOLLAH_FEATS,
  ARTIFICER_INFUSIONS,
  REPLICATE_MAGIC_ITEMS,
  ELDRITCH_INVOCATIONS,
  checkFeatPrerequisite,
  checkInfusionPrerequisite,
  checkInvocationPrerequisite,
  searchFeats,
  searchInfusions,
  searchInvocations,
};
