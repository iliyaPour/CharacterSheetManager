// Complete D&D 5e Races, Subraces, Backgrounds, Languages & Ability Score Generation Engine
// Extracted directly from Yadollah's Guide to D&D:
//   - Chapter 1: Ability Score Generation (4d6 / Point Buy 27 / Standard Array, pp. 31-32)
//   - Chapter 2: All 9 Core Races & Subraces (pp. 37-65)
//   - Chapter 4: 9 Alignments, 16 Languages & 13 Backgrounds (pp. 262-288)
// Drop directly into: resources/js/data/yadollahRacesBackgrounds.js

export const STANDARD_ARRAY = [15, 14, 13, 12, 10, 8];

export const POINT_BUY_BUDGET = 27;

export const POINT_BUY_COSTS = {
  "8": 0,
  "9": 1,
  "10": 2,
  "11": 3,
  "12": 4,
  "13": 5,
  "14": 7,
  "15": 9
};

export const ABILITY_KEYS = ['str', 'dex', 'con', 'int', 'wis', 'cha'];

export const YADOLLAH_ALIGNMENTS = [
  {
    "id": "lawful-good",
    "name": "Lawful Good",
    "name_fa": "قانونمند خوب",
    "abbr": "LG",
    "yadollah_page": 262
  },
  {
    "id": "neutral-good",
    "name": "Neutral Good",
    "name_fa": "خوب مطلق",
    "abbr": "NG",
    "yadollah_page": 262
  },
  {
    "id": "chaotic-good",
    "name": "Chaotic Good",
    "name_fa": "بی‌قانون خوب",
    "abbr": "CG",
    "yadollah_page": 262
  },
  {
    "id": "lawful-neutral",
    "name": "Lawful Neutral",
    "name_fa": "قانونمند مطلق",
    "abbr": "LN",
    "yadollah_page": 262
  },
  {
    "id": "neutral",
    "name": "Neutral",
    "name_fa": "بی‌طرف",
    "abbr": "N",
    "yadollah_page": 262
  },
  {
    "id": "chaotic-neutral",
    "name": "Chaotic Neutral",
    "name_fa": "بی‌قانون مطلق",
    "abbr": "CN",
    "yadollah_page": 262
  },
  {
    "id": "lawful-evil",
    "name": "Lawful Evil",
    "name_fa": "قانونمند شرور",
    "abbr": "LE",
    "yadollah_page": 262
  },
  {
    "id": "neutral-evil",
    "name": "Neutral Evil",
    "name_fa": "شرور مطلق",
    "abbr": "NE",
    "yadollah_page": 262
  },
  {
    "id": "chaotic-evil",
    "name": "Chaotic Evil",
    "name_fa": "بی‌قانون شرور",
    "abbr": "CE",
    "yadollah_page": 262
  }
];

export const YADOLLAH_LANGUAGES = [
  {
    "id": "common",
    "name": "Common",
    "name_fa": "زبان عام (Common)",
    "category": "standard",
    "speakers_fa": "انسان‌ها و عموم نژادها",
    "script": "Common",
    "yadollah_page": 263
  },
  {
    "id": "dwarvish",
    "name": "Dwarvish",
    "name_fa": "دوارفی (Dwarvish)",
    "category": "standard",
    "speakers_fa": "دوارف‌ها",
    "script": "Dwarvish",
    "yadollah_page": 263
  },
  {
    "id": "elvish",
    "name": "Elvish",
    "name_fa": "الفی (Elvish)",
    "category": "standard",
    "speakers_fa": "الف‌ها",
    "script": "Elvish",
    "yadollah_page": 263
  },
  {
    "id": "giant",
    "name": "Giant",
    "name_fa": "غولی (Giant)",
    "category": "standard",
    "speakers_fa": "غول‌ها",
    "script": "Dwarvish",
    "yadollah_page": 263
  },
  {
    "id": "gnomish",
    "name": "Gnomish",
    "name_fa": "نومی (Gnomish)",
    "category": "standard",
    "speakers_fa": "نوم‌ها",
    "script": "Dwarvish",
    "yadollah_page": 263
  },
  {
    "id": "goblin",
    "name": "Goblin",
    "name_fa": "گابلینی (Goblin)",
    "category": "standard",
    "speakers_fa": "گابلین‌ها",
    "script": "Dwarvish",
    "yadollah_page": 263
  },
  {
    "id": "halfling",
    "name": "Halfling",
    "name_fa": "هفلینگی (Halfling)",
    "category": "standard",
    "speakers_fa": "هفلینگ‌ها",
    "script": "Common",
    "yadollah_page": 263
  },
  {
    "id": "orc",
    "name": "Orc",
    "name_fa": "اورکی (Orc)",
    "category": "standard",
    "speakers_fa": "اورک‌ها",
    "script": "Dwarvish",
    "yadollah_page": 263
  },
  {
    "id": "abyssal",
    "name": "Abyssal",
    "name_fa": "آبیسال (Abyssal)",
    "category": "exotic",
    "speakers_fa": "شیاطین (دیمن‌ها)",
    "script": "Infernal",
    "yadollah_page": 263
  },
  {
    "id": "celestial",
    "name": "Celestial",
    "name_fa": "آسمانی (Celestial)",
    "category": "exotic",
    "speakers_fa": "موجودات آسمانی",
    "script": "Celestial",
    "yadollah_page": 263
  },
  {
    "id": "draconic",
    "name": "Draconic",
    "name_fa": "اژدهایی (Draconic)",
    "category": "exotic",
    "speakers_fa": "اژدهایان و درگن‌برن‌ها",
    "script": "Draconic",
    "yadollah_page": 263
  },
  {
    "id": "deep-speech",
    "name": "Deep Speech",
    "name_fa": "زبان اعماق (Deep Speech)",
    "category": "exotic",
    "speakers_fa": "موجودات بیگانه",
    "script": null,
    "yadollah_page": 263
  },
  {
    "id": "infernal",
    "name": "Infernal",
    "name_fa": "جهنمی (Infernal)",
    "category": "exotic",
    "speakers_fa": "شیاطین (دویل‌ها)",
    "script": "Infernal",
    "yadollah_page": 263
  },
  {
    "id": "primordial",
    "name": "Primordial",
    "name_fa": "عناصری (Primordial)",
    "category": "exotic",
    "speakers_fa": "موجودات عناصری",
    "script": "Dwarvish",
    "yadollah_page": 263
  },
  {
    "id": "sylvan",
    "name": "Sylvan",
    "name_fa": "پریان (Sylvan)",
    "category": "exotic",
    "speakers_fa": "پریان (Fey)",
    "script": "Elvish",
    "yadollah_page": 263
  },
  {
    "id": "undercommon",
    "name": "Undercommon",
    "name_fa": "آندرکامن (Undercommon)",
    "category": "exotic",
    "speakers_fa": "تاجران آندردارک",
    "script": "Elvish",
    "yadollah_page": 263
  }
];

export const DRACONIC_ANCESTRY = [
  {
    "id": "black",
    "dragon": "Black",
    "dragon_fa": "سیاه (Black)",
    "damage_type": "Acid",
    "breath_shape": "5 by 30 ft. line",
    "breath_shape_fa": "خط ۵ در ۳۰ فوتی",
    "save": "DEX"
  },
  {
    "id": "blue",
    "dragon": "Blue",
    "dragon_fa": "آبی (Blue)",
    "damage_type": "Lightning",
    "breath_shape": "5 by 30 ft. line",
    "breath_shape_fa": "خط ۵ در ۳۰ فوتی",
    "save": "DEX"
  },
  {
    "id": "brass",
    "dragon": "Brass",
    "dragon_fa": "برنجی (Brass)",
    "damage_type": "Fire",
    "breath_shape": "5 by 30 ft. line",
    "breath_shape_fa": "خط ۵ در ۳۰ فوتی",
    "save": "DEX"
  },
  {
    "id": "bronze",
    "dragon": "Bronze",
    "dragon_fa": "برنزی (Bronze)",
    "damage_type": "Lightning",
    "breath_shape": "5 by 30 ft. line",
    "breath_shape_fa": "خط ۵ در ۳۰ فوتی",
    "save": "DEX"
  },
  {
    "id": "copper",
    "dragon": "Copper",
    "dragon_fa": "مسی (Copper)",
    "damage_type": "Acid",
    "breath_shape": "5 by 30 ft. line",
    "breath_shape_fa": "خط ۵ در ۳۰ فوتی",
    "save": "DEX"
  },
  {
    "id": "gold",
    "dragon": "Gold",
    "dragon_fa": "طلایی (Gold)",
    "damage_type": "Fire",
    "breath_shape": "15 ft. cone",
    "breath_shape_fa": "مخروط ۱۵ فوتی",
    "save": "DEX"
  },
  {
    "id": "green",
    "dragon": "Green",
    "dragon_fa": "سبز (Green)",
    "damage_type": "Poison",
    "breath_shape": "15 ft. cone",
    "breath_shape_fa": "مخروط ۱۵ فوتی",
    "save": "CON"
  },
  {
    "id": "red",
    "dragon": "Red",
    "dragon_fa": "قرمز (Red)",
    "damage_type": "Fire",
    "breath_shape": "15 ft. cone",
    "breath_shape_fa": "مخروط ۱۵ فوتی",
    "save": "DEX"
  },
  {
    "id": "silver",
    "dragon": "Silver",
    "dragon_fa": "نقره‌ای (Silver)",
    "damage_type": "Cold",
    "breath_shape": "15 ft. cone",
    "breath_shape_fa": "مخروط ۱۵ فوتی",
    "save": "CON"
  },
  {
    "id": "white",
    "dragon": "White",
    "dragon_fa": "سفید (White)",
    "damage_type": "Cold",
    "breath_shape": "15 ft. cone",
    "breath_shape_fa": "مخروط ۱۵ فوتی",
    "save": "CON"
  }
];

export const YADOLLAH_RACES = [
  {
    "id": "dwarf",
    "name": "Dwarf",
    "name_fa": "دوارف (Dwarf)",
    "yadollah_page": 39,
    "size": "Medium",
    "size_fa": "متوسط (Medium)",
    "speed": 25,
    "darkvision": 60,
    "ability_bonuses": {
      "con": 2
    },
    "flexible_bonuses": null,
    "languages": [
      "Common",
      "Dwarvish"
    ],
    "extra_languages": 0,
    "skill_proficiencies": [],
    "extra_skills": 0,
    "weapon_proficiencies": [
      "Battleaxe",
      "Handaxe",
      "Light Hammer",
      "Warhammer"
    ],
    "armor_proficiencies": [],
    "tool_choices": [
      "Smith's Tools",
      "Brewer's Supplies",
      "Mason's Tools"
    ],
    "traits": [
      {
        "name": "Darkvision (60 ft.)",
        "name_fa": "دید در تاریکی (۶۰ فوت)",
        "summary_fa": "در نور کم تا ۶۰ فوت مانند روشنایی و در تاریکی مانند نور کم (خاکستری) می‌بینید."
      },
      {
        "name": "Dwarven Resilience",
        "name_fa": "مقاومت دوارفی",
        "summary_fa": "در تاس‌های نجات مقابل سم Advantage و در برابر آسیب سم Resistance دارید."
      },
      {
        "name": "Heavy Armor Speed",
        "name_fa": "سرعت ثابت با زره سنگین",
        "summary_fa": "سرعت راه رفتن شما با پوشیدن زره سنگین کاهش نمی‌یابد."
      },
      {
        "name": "Stonecunning",
        "name_fa": "هوش سنگی",
        "summary_fa": "در چک‌های History مرتبط با آثار سنگی، ۲ برابر امتیاز مهارت اضافه می‌کنید."
      }
    ],
    "subraces": [
      {
        "id": "hill-dwarf",
        "name": "Hill Dwarf",
        "name_fa": "دوارف تپه‌ای (Hill Dwarf)",
        "yadollah_page": 42,
        "ability_bonuses": {
          "wis": 1
        },
        "hp_per_level_bonus": 1,
        "traits": [
          {
            "name": "Dwarven Toughness",
            "name_fa": "سختی دوارفی",
            "summary_fa": "حداکثر جان (Max HP) شما ۱ عدد و با هر بار لول‌آپ ۱ عدد بیشتر افزایش می‌یابد."
          }
        ]
      },
      {
        "id": "mountain-dwarf",
        "name": "Mountain Dwarf",
        "name_fa": "دوارف کوهی (Mountain Dwarf)",
        "yadollah_page": 42,
        "ability_bonuses": {
          "str": 2
        },
        "armor_proficiencies": [
          "Light Armor",
          "Medium Armor"
        ],
        "traits": [
          {
            "name": "Dwarven Armor Training",
            "name_fa": "تعلیمات زرهی دوارفی",
            "summary_fa": "در استفاده از زره‌های سبک و متوسط مهارت دارید."
          }
        ]
      }
    ]
  },
  {
    "id": "elf",
    "name": "Elf",
    "name_fa": "الف (Elf)",
    "yadollah_page": 43,
    "size": "Medium",
    "size_fa": "متوسط (Medium)",
    "speed": 30,
    "darkvision": 60,
    "ability_bonuses": {
      "dex": 2
    },
    "flexible_bonuses": null,
    "languages": [
      "Common",
      "Elvish"
    ],
    "extra_languages": 0,
    "skill_proficiencies": [
      "Perception"
    ],
    "extra_skills": 0,
    "weapon_proficiencies": [],
    "armor_proficiencies": [],
    "tool_choices": [],
    "traits": [
      {
        "name": "Darkvision (60 ft.)",
        "name_fa": "دید در تاریکی (۶۰ فوت)",
        "summary_fa": "در نور کم تا ۶۰ فوت مانند روشنایی و در تاریکی مانند نور کم می‌بینید."
      },
      {
        "name": "Keen Senses",
        "name_fa": "حواس دقیق",
        "summary_fa": "در مهارت ادراک (Perception) ماهر هستید."
      },
      {
        "name": "Fey Ancestry",
        "name_fa": "اجداد فی",
        "summary_fa": "در تاس‌های نجات مقابل شیفتگی (Charmed) Advantage دارید و جادو نمی‌تواند شما را بخواباند."
      },
      {
        "name": "Trance",
        "name_fa": "خلسه (Trance)",
        "summary_fa": "نیازی به خوابیدن ندارید؛ ۴ ساعت مدیتیشن عمیق معادل ۸ ساعت خواب است."
      }
    ],
    "subraces": [
      {
        "id": "high-elf",
        "name": "High Elf",
        "name_fa": "الف والا (High Elf)",
        "yadollah_page": 46,
        "ability_bonuses": {
          "int": 1
        },
        "extra_languages": 1,
        "weapon_proficiencies": [
          "Longsword",
          "Shortsword",
          "Shortbow",
          "Longbow"
        ],
        "traits": [
          {
            "name": "Cantrip (Wizard)",
            "name_fa": "کنتریپ ویزاردی",
            "summary_fa": "یک کنتریپ به انتخاب خود از لیست ویزارد می‌دانید (توانایی جادوگری: هوش / INT)."
          }
        ]
      },
      {
        "id": "wood-elf",
        "name": "Wood Elf",
        "name_fa": "الف جنگلی (Wood Elf)",
        "yadollah_page": 46,
        "ability_bonuses": {
          "wis": 1
        },
        "speed_override": 35,
        "weapon_proficiencies": [
          "Longsword",
          "Shortsword",
          "Shortbow",
          "Longbow"
        ],
        "traits": [
          {
            "name": "Fleet of Foot",
            "name_fa": "بادپا",
            "summary_fa": "سرعت پایه راه رفتن شما به ۳۵ فوت افزایش می‌یابد."
          },
          {
            "name": "Mask of the Wild",
            "name_fa": "نقاب طبیعت",
            "summary_fa": "حتی با پوشش سبک طبیعی (شاخ و برگ، باران، برف، مه) می‌توانید از اکشن Hide استفاده کنید."
          }
        ]
      },
      {
        "id": "drow",
        "name": "Dark Elf (Drow)",
        "name_fa": "الف تیره / درو (Drow)",
        "yadollah_page": 47,
        "ability_bonuses": {
          "cha": 1
        },
        "darkvision_override": 120,
        "weapon_proficiencies": [
          "Rapier",
          "Shortsword",
          "Hand Crossbow"
        ],
        "traits": [
          {
            "name": "Superior Darkvision (120 ft.)",
            "name_fa": "دید در تاریکی برتر (۱۲۰ فوت)",
            "summary_fa": "محدوده دید در تاریکی شما به ۱۲۰ فوت افزایش می‌یابد."
          },
          {
            "name": "Sunlight Sensitivity",
            "name_fa": "حساسیت به نور خورشید",
            "summary_fa": "در نور مستقیم خورشید روی Attack Roll و Perception (دیداری) Disadvantage دارید."
          },
          {
            "name": "Drow Magic",
            "name_fa": "جادوی درو",
            "summary_fa": "کنتریپ Dancing Lights، در لول ۳ اسپل Faerie Fire (۱/روز) و در لول ۵ اسپل Darkness (۱/روز) با CHA."
          }
        ]
      }
    ]
  },
  {
    "id": "halfling",
    "name": "Halfling",
    "name_fa": "هفلینگ (Halfling)",
    "yadollah_page": 48,
    "size": "Small",
    "size_fa": "کوچک (Small)",
    "speed": 25,
    "darkvision": 0,
    "ability_bonuses": {
      "dex": 2
    },
    "flexible_bonuses": null,
    "languages": [
      "Common",
      "Halfling"
    ],
    "extra_languages": 0,
    "skill_proficiencies": [],
    "extra_skills": 0,
    "weapon_proficiencies": [],
    "armor_proficiencies": [],
    "tool_choices": [],
    "traits": [
      {
        "name": "Lucky",
        "name_fa": "خوش‌شانس",
        "summary_fa": "اگر در Attack Roll، Ability Check یا Saving Throw عدد ۱ بیاورید می‌توانید دوباره تاس بریزید."
      },
      {
        "name": "Brave",
        "name_fa": "شجاع",
        "summary_fa": "در تاس‌های نجات مقابل هراسان شدن (Frightened) Advantage دارید."
      },
      {
        "name": "Halfling Nimbleness",
        "name_fa": "چابکی هفلینگی",
        "summary_fa": "می‌توانید از فضای اشغال‌شده توسط موجودات بزرگ‌تر از خودتان عبور کنید."
      }
    ],
    "subraces": [
      {
        "id": "lightfoot-halfling",
        "name": "Lightfoot Halfling",
        "name_fa": "هفلینگ پای‌سبک (Lightfoot)",
        "yadollah_page": 50,
        "ability_bonuses": {
          "cha": 1
        },
        "traits": [
          {
            "name": "Naturally Stealthy",
            "name_fa": "پنهان‌کاری طبیعی",
            "summary_fa": "پشت هر موجودی که حداقل یک سایز از شما بزرگ‌تر باشد می‌توانید Hide کنید."
          }
        ]
      },
      {
        "id": "stout-halfling",
        "name": "Stout Halfling",
        "name_fa": "هفلینگ تنومند (Stout)",
        "yadollah_page": 51,
        "ability_bonuses": {
          "con": 1
        },
        "traits": [
          {
            "name": "Stout Resilience",
            "name_fa": "مقاومت تنومند",
            "summary_fa": "در تاس‌های نجات مقابل سم Advantage و در برابر آسیب سم Resistance دارید."
          }
        ]
      }
    ]
  },
  {
    "id": "human",
    "name": "Human",
    "name_fa": "انسان (Human)",
    "yadollah_page": 51,
    "size": "Medium",
    "size_fa": "متوسط (Medium)",
    "speed": 30,
    "darkvision": 0,
    "ability_bonuses": {},
    "flexible_bonuses": null,
    "languages": [
      "Common"
    ],
    "extra_languages": 1,
    "skill_proficiencies": [],
    "extra_skills": 0,
    "weapon_proficiencies": [],
    "armor_proficiencies": [],
    "tool_choices": [],
    "traits": [
      {
        "name": "Versatile Heritage",
        "name_fa": "تنوع و سازگاری انسانی",
        "summary_fa": "Common و یک زبان اضافه به انتخاب خود را می‌دانید."
      }
    ],
    "subraces": [
      {
        "id": "standard-human",
        "name": "Standard Human",
        "name_fa": "انسان استاندارد (+۱ به همه توانایی‌ها)",
        "yadollah_page": 52,
        "ability_bonuses": {
          "str": 1,
          "dex": 1,
          "con": 1,
          "int": 1,
          "wis": 1,
          "cha": 1
        },
        "traits": [
          {
            "name": "All-Rounder",
            "name_fa": "افزایش همگانی توانایی‌ها",
            "summary_fa": "تمام ۶ امتیاز توانایی شما ۱ عدد افزایش می‌یابند."
          }
        ]
      },
      {
        "id": "variant-human",
        "name": "Variant Human",
        "name_fa": "شکل دیگر انسان (Variant Human)",
        "yadollah_page": 53,
        "ability_bonuses": {},
        "flexible_bonuses": {
          "count": 2,
          "amount": 1,
          "distinct": true
        },
        "extra_skills": 1,
        "grants_feat": true,
        "traits": [
          {
            "name": "Skills & Feat",
            "name_fa": "مهارت و فیت اضافه",
            "summary_fa": "+۱ به دو توانایی مختلف، مهارت در ۱ Skill دلخواه و دریافت ۱ Feat در لول ۱ (با اجازه DM)."
          }
        ]
      }
    ]
  },
  {
    "id": "dragonborn",
    "name": "Dragonborn",
    "name_fa": "درگن‌برن / اژدهازاده (Dragonborn)",
    "yadollah_page": 53,
    "size": "Medium",
    "size_fa": "متوسط (Medium)",
    "speed": 30,
    "darkvision": 0,
    "ability_bonuses": {
      "str": 2,
      "cha": 1
    },
    "flexible_bonuses": null,
    "languages": [
      "Common",
      "Draconic"
    ],
    "extra_languages": 0,
    "skill_proficiencies": [],
    "extra_skills": 0,
    "weapon_proficiencies": [],
    "armor_proficiencies": [],
    "tool_choices": [],
    "has_draconic_ancestry": true,
    "traits": [
      {
        "name": "Draconic Ancestry",
        "name_fa": "اجداد اژدهایی",
        "summary_fa": "نوع اژدهای خود را انتخاب کنید؛ نوع سلاح تنفسی و مقاومت شما بر اساس آن تعیین می‌شود."
      },
      {
        "name": "Breath Weapon",
        "name_fa": "سلاح تنفسی",
        "summary_fa": "با یک اکشن بازدم انرژی (۲d6 در لول ۱، ۳d6 در لول ۶، ۴d6 در لول ۱۱، ۵d6 در لول ۱۶)؛ DC = 8 + CON + PB؛ بازیابی با Short/Long Rest."
      },
      {
        "name": "Damage Resistance",
        "name_fa": "مقاومت در برابر آسیب",
        "summary_fa": "نسبت به نوع آسیب مرتبط با اجداد اژدهایی خود Resistance دارید."
      }
    ],
    "subraces": []
  },
  {
    "id": "gnome",
    "name": "Gnome",
    "name_fa": "نوم (Gnome)",
    "yadollah_page": 56,
    "size": "Small",
    "size_fa": "کوچک (Small)",
    "speed": 25,
    "darkvision": 60,
    "ability_bonuses": {
      "int": 2
    },
    "flexible_bonuses": null,
    "languages": [
      "Common",
      "Gnomish"
    ],
    "extra_languages": 0,
    "skill_proficiencies": [],
    "extra_skills": 0,
    "weapon_proficiencies": [],
    "armor_proficiencies": [],
    "tool_choices": [],
    "traits": [
      {
        "name": "Darkvision (60 ft.)",
        "name_fa": "دید در تاریکی (۶۰ فوت)",
        "summary_fa": "در نور کم تا ۶۰ فوت مانند روشنایی و در تاریکی مانند نور کم می‌بینید."
      },
      {
        "name": "Gnome Cunning",
        "name_fa": "زیرکی نومی",
        "summary_fa": "در تاس‌های نجات INT، WIS و CHA مقابل جادو Advantage دارید."
      }
    ],
    "subraces": [
      {
        "id": "forest-gnome",
        "name": "Forest Gnome",
        "name_fa": "نوم جنگلی (Forest Gnome)",
        "yadollah_page": 58,
        "ability_bonuses": {
          "dex": 1
        },
        "traits": [
          {
            "name": "Natural Illusionist",
            "name_fa": "ایلوژنیست مادرزاد",
            "summary_fa": "کنتریپ Minor Illusion را می‌دانید (توانایی جادوگری: هوش / INT)."
          },
          {
            "name": "Speak with Small Beasts",
            "name_fa": "ارتباط با حیوانات کوچک",
            "summary_fa": "از طریق صدا و اشاره ارتباط ساده‌ای با حیوانات Small یا کوچک‌تر برقرار می‌کنید."
          }
        ]
      },
      {
        "id": "rock-gnome",
        "name": "Rock Gnome",
        "name_fa": "نوم سنگی (Rock Gnome)",
        "yadollah_page": 58,
        "ability_bonuses": {
          "con": 1
        },
        "tool_proficiencies": [
          "Tinker's Tools"
        ],
        "traits": [
          {
            "name": "Artificer's Lore",
            "name_fa": "دانش آرتیفیسرها",
            "summary_fa": "در چک‌های History مربوط به اشیاء جادویی، کیمیاگری و فناوری، ۲ برابر امتیاز مهارت اضافه می‌کنید."
          },
          {
            "name": "Tinker",
            "name_fa": "تینکر (ساخت دستگاه)",
            "summary_fa": "مهارت در Tinker's Tools و ساخت دستگاه‌های کوچک کوکی (اسباب‌بازی، آتش‌زنه، جعبه موسیقی) با ۱ ساعت و ۱۰ gp."
          }
        ]
      }
    ]
  },
  {
    "id": "half-elf",
    "name": "Half-Elf",
    "name_fa": "نیمه‌الف (Half-Elf)",
    "yadollah_page": 59,
    "size": "Medium",
    "size_fa": "متوسط (Medium)",
    "speed": 30,
    "darkvision": 60,
    "ability_bonuses": {
      "cha": 2
    },
    "flexible_bonuses": {
      "count": 2,
      "amount": 1,
      "distinct": true,
      "exclude": [
        "cha"
      ]
    },
    "languages": [
      "Common",
      "Elvish"
    ],
    "extra_languages": 1,
    "skill_proficiencies": [],
    "extra_skills": 2,
    "weapon_proficiencies": [],
    "armor_proficiencies": [],
    "tool_choices": [],
    "traits": [
      {
        "name": "Darkvision (60 ft.)",
        "name_fa": "دید در تاریکی (۶۰ فوت)",
        "summary_fa": "در نور کم تا ۶۰ فوت مانند روشنایی و در تاریکی مانند نور کم می‌بینید."
      },
      {
        "name": "Fey Ancestry",
        "name_fa": "اجداد فی",
        "summary_fa": "در تاس‌های نجات مقابل شیفتگی (Charmed) Advantage دارید و جادو نمی‌تواند شما را بخواباند."
      },
      {
        "name": "Skill Versatility",
        "name_fa": "تنوع مهارتی",
        "summary_fa": "در ۲ مهارت (Skill) دلخواه خود ماهر می‌شوید."
      }
    ],
    "subraces": []
  },
  {
    "id": "half-orc",
    "name": "Half-Orc",
    "name_fa": "نیمه‌اورک (Half-Orc)",
    "yadollah_page": 61,
    "size": "Medium",
    "size_fa": "متوسط (Medium)",
    "speed": 30,
    "darkvision": 60,
    "ability_bonuses": {
      "str": 2,
      "con": 1
    },
    "flexible_bonuses": null,
    "languages": [
      "Common",
      "Orc"
    ],
    "extra_languages": 0,
    "skill_proficiencies": [
      "Intimidation"
    ],
    "extra_skills": 0,
    "weapon_proficiencies": [],
    "armor_proficiencies": [],
    "tool_choices": [],
    "traits": [
      {
        "name": "Darkvision (60 ft.)",
        "name_fa": "دید در تاریکی (۶۰ فوت)",
        "summary_fa": "در نور کم تا ۶۰ فوت مانند روشنایی و در تاریکی مانند نور کم می‌بینید."
      },
      {
        "name": "Menacing",
        "name_fa": "تهدیدآمیز",
        "summary_fa": "در مهارت تهدید (Intimidation) ماهر هستید."
      },
      {
        "name": "Relentless Endurance",
        "name_fa": "استقامت مداوم",
        "summary_fa": "وقتی جانتان به ۰ برسد (بدون مرگ فوری)، می‌توانید روی ۱ HP بمانید (۱ بار در هر Long Rest)."
      },
      {
        "name": "Savage Attacks",
        "name_fa": "حملات وحشیانه",
        "summary_fa": "در ضربه Critical با سلاح نزدیک‌زن، یک تاس دمیج سلاح را یک بار اضافه می‌ریزید."
      }
    ],
    "subraces": []
  },
  {
    "id": "tiefling",
    "name": "Tiefling",
    "name_fa": "تیفلینگ (Tiefling)",
    "yadollah_page": 63,
    "size": "Medium",
    "size_fa": "متوسط (Medium)",
    "speed": 30,
    "darkvision": 60,
    "ability_bonuses": {
      "cha": 2,
      "int": 1
    },
    "flexible_bonuses": null,
    "languages": [
      "Common",
      "Infernal"
    ],
    "extra_languages": 0,
    "skill_proficiencies": [],
    "extra_skills": 0,
    "weapon_proficiencies": [],
    "armor_proficiencies": [],
    "tool_choices": [],
    "traits": [
      {
        "name": "Darkvision (60 ft.)",
        "name_fa": "دید در تاریکی (۶۰ فوت)",
        "summary_fa": "در نور کم تا ۶۰ فوت مانند روشنایی و در تاریکی مانند نور کم می‌بینید."
      },
      {
        "name": "Hellish Resistance",
        "name_fa": "مقاومت جهنمی",
        "summary_fa": "در برابر آسیب آتش (Fire Damage) Resistance دارید."
      },
      {
        "name": "Infernal Legacy",
        "name_fa": "میراث شیطانی",
        "summary_fa": "کنتریپ Thaumaturgy، در لول ۳ اسپل Hellish Rebuke (سطح ۲، ۱/روز) و در لول ۵ Darkness (۱/روز) با CHA."
      }
    ],
    "subraces": []
  }
];

export const YADOLLAH_BACKGROUNDS = [
  {
    "id": "acolyte",
    "name": "Acolyte",
    "name_fa": "عابد (Acolyte)",
    "yadollah_page": 266,
    "skills": [
      "Insight",
      "Religion"
    ],
    "tools": [],
    "extra_languages": 2,
    "starting_gp": 15,
    "equipment": "Holy symbol, prayer book or prayer wheel, 5 sticks of incense, vestments, common clothes, pouch with 15 gp",
    "equipment_fa": "نشان مذهبی (Holy Symbol)، کتاب دعا، ۵ عدد عود، جامه مذهبی، لباس عادی و کیسه حاوی ۱۵ gp",
    "feature_name": "Shelter of the Faithful",
    "feature_name_fa": "پناه مؤمنان (Shelter of the Faithful)",
    "feature_summary_fa": "در معابد و مکان‌های مقدس هم‌ایمان خود می‌توانید از درمان و اقامت رایگان و حمایت سبک زندگی متوسط برخوردار شوید."
  },
  {
    "id": "charlatan",
    "name": "Charlatan",
    "name_fa": "شارلاتان (Charlatan)",
    "yadollah_page": 268,
    "skills": [
      "Deception",
      "Sleight of Hand"
    ],
    "tools": [
      "Disguise Kit",
      "Forgery Kit"
    ],
    "extra_languages": 0,
    "starting_gp": 15,
    "equipment": "Fine clothes, disguise kit, tools of the con of your choice, pouch with 15 gp",
    "equipment_fa": "لباس فاخر، لوازم تغییر چهره (Disguise Kit)، ابزار فریبکاری دلخواه (تاس تقلبی/کارت علامت‌دار/...) و کیسه حاوی ۱۵ gp",
    "feature_name": "False Identity",
    "feature_name_fa": "هویت جعلی (False Identity)",
    "feature_summary_fa": "هویت دومی با اسناد و آشنایان تأییدشده دارید و در صورت دیدن نمونه می‌توانید اسناد و دست‌خط را جعل کنید."
  },
  {
    "id": "criminal",
    "name": "Criminal",
    "name_fa": "تبهکار (Criminal)",
    "yadollah_page": 270,
    "skills": [
      "Deception",
      "Stealth"
    ],
    "tools": [
      "One Gaming Set",
      "Thieves' Tools"
    ],
    "extra_languages": 0,
    "starting_gp": 15,
    "equipment": "Crowbar, dark common clothes with a hood, pouch with 15 gp",
    "equipment_fa": "دیلم (Crowbar)، لباس تیره عادی با باشلق و کیسه حاوی ۱۵ gp",
    "feature_name": "Criminal Contact",
    "feature_name_fa": "رابط مجرمانه (Criminal Contact)",
    "feature_summary_fa": "آشنای مطمئنی دارید که رابط شما با شبکه تبهکاران است و حتی از مسافت دور می‌توانید با او پیام ردوبدل کنید."
  },
  {
    "id": "entertainer",
    "name": "Entertainer",
    "name_fa": "سرگرم‌کننده (Entertainer)",
    "yadollah_page": 271,
    "skills": [
      "Acrobatics",
      "Performance"
    ],
    "tools": [
      "Disguise Kit",
      "One Musical Instrument"
    ],
    "extra_languages": 0,
    "starting_gp": 15,
    "equipment": "Musical instrument of your choice, the favor of an admirer, costume, pouch with 15 gp",
    "equipment_fa": "یک ساز دلخواه، یادگاری یک تحسین‌کننده، لباس اجرا و کیسه حاوی ۱۵ gp",
    "feature_name": "By Popular Demand",
    "feature_name_fa": "با تقاضای مردمی (By Popular Demand)",
    "feature_summary_fa": "همیشه می‌توانید در میخانه یا مسافرخانه اجرا کنید و در ازای اجرای شبانه، غذا و اقامت رایگان بگیرید."
  },
  {
    "id": "folk-hero",
    "name": "Folk Hero",
    "name_fa": "قهرمان عوام (Folk Hero)",
    "yadollah_page": 273,
    "skills": [
      "Animal Handling",
      "Survival"
    ],
    "tools": [
      "One Artisan's Tools",
      "Vehicles (Land)"
    ],
    "extra_languages": 0,
    "starting_gp": 10,
    "equipment": "Set of artisan's tools, shovel, iron pot, common clothes, pouch with 10 gp",
    "equipment_fa": "یک ست ابزار صنعتگر، بیل، قابلمه آهنی، لباس معمولی و کیسه حاوی ۱۰ gp",
    "feature_name": "Rustic Hospitality",
    "feature_name_fa": "مهمان‌نوازی روستایی (Rustic Hospitality)",
    "feature_summary_fa": "مردم عادی به شما پناه، جا برای استراحت و کمک برای پنهان شدن از تعقیب‌کنندگان می‌دهند."
  },
  {
    "id": "guild-artisan",
    "name": "Guild Artisan",
    "name_fa": "صنعتگر صنف (Guild Artisan)",
    "yadollah_page": 275,
    "skills": [
      "Insight",
      "Persuasion"
    ],
    "tools": [
      "One Artisan's Tools"
    ],
    "extra_languages": 1,
    "starting_gp": 15,
    "equipment": "Set of artisan's tools, letter of introduction from your guild, traveler's clothes, pouch with 15 gp",
    "equipment_fa": "یک ست ابزار صنعتگر، معرفی‌نامه صنف، لباس سفر و کیسه کمری حاوی ۱۵ gp",
    "feature_name": "Guild Membership",
    "feature_name_fa": "عضویت صنف (Guild Membership)",
    "feature_summary_fa": "با حق عضویت ماهانه ۵ gp از حمایت صنف، دسترسی به تالار صنف، اسکان اضطراری و نفوذ سیاسی/حقوقی بهره می‌برید."
  },
  {
    "id": "hermit",
    "name": "Hermit",
    "name_fa": "زاهد (Hermit)",
    "yadollah_page": 277,
    "skills": [
      "Medicine",
      "Religion"
    ],
    "tools": [
      "Herbalism Kit"
    ],
    "extra_languages": 1,
    "starting_gp": 5,
    "equipment": "Scroll case stuffed with notes, winter blanket, common clothes, herbalism kit, 5 gp",
    "equipment_fa": "محفظه طومار پر از یادداشت‌های مطالعه، پتوی زمستانی، لباس معمولی، Herbalism Kit و ۵ gp",
    "feature_name": "Discovery",
    "feature_name_fa": "کشف (Discovery)",
    "feature_summary_fa": "در دوران انزوا به یک حقیقت، راز، مکان پنهان یا کشف منحصر‌به‌فرد دست یافته‌اید (با هماهنگی DM)."
  },
  {
    "id": "outlander",
    "name": "Outlander",
    "name_fa": "خارجی / بادیه‌نشین (Outlander)",
    "yadollah_page": 279,
    "skills": [
      "Athletics",
      "Survival"
    ],
    "tools": [
      "One Musical Instrument"
    ],
    "extra_languages": 1,
    "starting_gp": 10,
    "equipment": "Staff, hunting trap, trophy from an animal you killed, traveler's clothes, pouch with 10 gp",
    "equipment_fa": "چوب‌دستی (Staff)، تله شکاری، یادگاری از حیوان شکارشده، لباس سفر و کیسه حاوی ۱۰ gp",
    "feature_name": "Wanderer",
    "feature_name_fa": "سیار (Wanderer)",
    "feature_summary_fa": "حافظه عالی برای نقشه‌ها و جغرافیا دارید و هر روز می‌توانید برای خود و تا ۵ نفر دیگر غذا و آب در طبیعت بیابید."
  },
  {
    "id": "noble",
    "name": "Noble",
    "name_fa": "اشراف‌زاده (Noble)",
    "yadollah_page": 280,
    "skills": [
      "History",
      "Persuasion"
    ],
    "tools": [
      "One Gaming Set"
    ],
    "extra_languages": 1,
    "starting_gp": 25,
    "equipment": "Fine clothes, signet ring, scroll of pedigree, purse with 25 gp",
    "equipment_fa": "لباس فاخر، انگشتر با نشان خاندان، طومار شجره‌نامه و کیسه حاوی ۲۵ gp",
    "feature_name": "Position of Privilege",
    "feature_name_fa": "موقعیت برتر (Position of Privilege)",
    "feature_summary_fa": "در جوامع بالادست پذیرفته می‌شوید، مردم عادی احترام ویژه‌ای می‌گذارند و می‌توانید ملاقات با اشراف محلی ترتیب دهید."
  },
  {
    "id": "sage",
    "name": "Sage",
    "name_fa": "حکیم (Sage)",
    "yadollah_page": 282,
    "skills": [
      "Arcana",
      "History"
    ],
    "tools": [],
    "extra_languages": 2,
    "starting_gp": 10,
    "equipment": "Bottle of black ink, quill, small knife, letter from a dead colleague, common clothes, pouch with 10 gp",
    "equipment_fa": "شیشه جوهر سیاه، قلم، چاقوی کوچک، نامه همکاری درگذشته با یک پرسش بی‌پاسخ، لباس عادی و کیسه حاوی ۱۰ gp",
    "feature_name": "Researcher",
    "feature_name_fa": "محقق (Researcher)",
    "feature_summary_fa": "حتی اگر پاسخی را ندانید، معمولاً می‌دانید از چه کتابخانه، دانشگاه، معبد یا حکیمی می‌توان آن اطلاعات را به دست آورد."
  },
  {
    "id": "sailor",
    "name": "Sailor",
    "name_fa": "ملوان (Sailor)",
    "yadollah_page": 284,
    "skills": [
      "Athletics",
      "Perception"
    ],
    "tools": [
      "Navigator's Tools",
      "Vehicles (Water)"
    ],
    "extra_languages": 0,
    "starting_gp": 10,
    "equipment": "Belaying pin (club), 50 ft. silk rope, lucky charm, common clothes, pouch with 10 gp",
    "equipment_fa": "میله کشتی (Club)، ۵۰ فوت طناب ابریشمی، طلسم خوش‌شانسی، لباس معمولی و کیسه حاوی ۱۰ gp",
    "feature_name": "Ship's Passage",
    "feature_name_fa": "کشتی‌رانی رایگان (Ship's Passage)",
    "feature_summary_fa": "می‌توانید برای خود و همراهانتان سفر دریایی رایگان روی کشتی‌های آشنا یا هم‌پیمان ترتیب دهید."
  },
  {
    "id": "soldier",
    "name": "Soldier",
    "name_fa": "سرباز (Soldier)",
    "yadollah_page": 285,
    "skills": [
      "Athletics",
      "Intimidation"
    ],
    "tools": [
      "One Gaming Set",
      "Vehicles (Land)"
    ],
    "extra_languages": 0,
    "starting_gp": 10,
    "equipment": "Insignia of rank, trophy taken from a fallen enemy, bone dice or deck of cards, common clothes, pouch with 10 gp",
    "equipment_fa": "نشان درجه، غنیمت از دشمن، ست تاس استخوانی یا ورق بازی، لباس عادی و کیسه حاوی ۱۰ gp",
    "feature_name": "Military Rank",
    "feature_name_fa": "درجه نظامی (Military Rank)",
    "feature_summary_fa": "سربازان سازمان سابق شما به درجه‌تان احترام می‌گذارند و می‌توانید به اردوگاه‌های دوستانه یا تجهیزات ساده و اسب موقت دسترسی بگیرید."
  },
  {
    "id": "urchin",
    "name": "Urchin",
    "name_fa": "ولگرد (Urchin)",
    "yadollah_page": 287,
    "skills": [
      "Sleight of Hand",
      "Stealth"
    ],
    "tools": [
      "Disguise Kit",
      "Thieves' Tools"
    ],
    "extra_languages": 0,
    "starting_gp": 10,
    "equipment": "Small knife, map of your home city, pet mouse, token to remember your parents, common clothes, pouch with 10 gp",
    "equipment_fa": "چاقوی کوچک، نقشه شهر زادگاه، موش خانگی، یادگاری والدین، لباس معمولی و کیسه حاوی ۱۰ gp",
    "feature_name": "City Secrets",
    "feature_name_fa": "اسرار شهر (City Secrets)",
    "feature_summary_fa": "گذرگاه‌های مخفی شهر را می‌شناسید و خارج از مبارزه می‌توانید همراهان را با سرعت دو برابر میان نقاط شهر جابه‌جا کنید."
  }
];

/**
 * Roll 4d6 and drop the lowest die (Yadollah's Guide p. 32).
 * Returns total + individual dice for transparent display in the Wizard UI.
 */
export function roll4d6DropLowest() {
  const dice = Array.from({ length: 4 }, () => Math.floor(Math.random() * 6) + 1);
  const sorted = [...dice].sort((a, b) => a - b);
  const dropped = sorted[0];
  const kept = sorted.slice(1);
  const total = kept.reduce((sum, n) => sum + n, 0);
  return { dice, kept, dropped, total };
}

/**
 * Roll a full 6-score set using 4d6 drop lowest.
 */
export function rollAbilityScoreSet() {
  return Array.from({ length: 6 }, () => roll4d6DropLowest());
}

/**
 * Point Buy calculator & validator (Yadollah's Guide p. 32: 27 points, base 8, max 15 before racial).
 */
export function evaluatePointBuy(scores = {}) {
  let spent = 0;
  let valid = true;
  const perAbility = {};

  for (const key of ABILITY_KEYS) {
    const val = Number(scores[key] ?? 8);
    if (val < 8 || val > 15 || POINT_BUY_COSTS[val] === undefined) {
      valid = false;
      perAbility[key] = null;
    } else {
      const cost = POINT_BUY_COSTS[val];
      spent += cost;
      perAbility[key] = cost;
    }
  }

  const remaining = POINT_BUY_BUDGET - spent;
  if (remaining < 0) valid = false;

  return {
    budget: POINT_BUY_BUDGET,
    spent,
    remaining,
    valid,
    perAbility,
  };
}

/**
 * Resolve combined Race + Subrace bonuses, speed, darkvision, languages, proficiencies, and traits.
 */
export function resolveRaceSelection(raceId, subraceId = null) {
  const race = YADOLLAH_RACES.find((r) => r.id === raceId) || null;
  if (!race) return null;

  const subrace = subraceId
    ? (race.subraces || []).find((s) => s.id === subraceId) || null
    : (race.subraces && race.subraces.length === 1 ? race.subraces[0] : null);

  const abilityBonuses = { ...(race.ability_bonuses || {}) };
  if (subrace && subrace.ability_bonuses) {
    for (const [k, v] of Object.entries(subrace.ability_bonuses)) {
      abilityBonuses[k] = (abilityBonuses[k] || 0) + Number(v);
    }
  }

  const flexibleBonuses = (subrace && subrace.flexible_bonuses) || race.flexible_bonuses || null;
  const speed = (subrace && subrace.speed_override) ?? race.speed;
  const darkvision = (subrace && subrace.darkvision_override) ?? race.darkvision;
  const extraLanguages = (race.extra_languages || 0) + ((subrace && subrace.extra_languages) || 0);
  const extraSkills = (race.extra_skills || 0) + ((subrace && subrace.extra_skills) || 0);
  const hpPerLevelBonus = (subrace && subrace.hp_per_level_bonus) || 0;
  const grantsFeat = Boolean(subrace && subrace.grants_feat);

  const weaponProficiencies = Array.from(new Set([
    ...(race.weapon_proficiencies || []),
    ...((subrace && subrace.weapon_proficiencies) || []),
  ]));
  const armorProficiencies = Array.from(new Set([
    ...(race.armor_proficiencies || []),
    ...((subrace && subrace.armor_proficiencies) || []),
  ]));
  const toolProficiencies = Array.from(new Set([
    ...((subrace && subrace.tool_proficiencies) || []),
  ]));
  const traits = [
    ...(race.traits || []),
    ...((subrace && subrace.traits) || []),
  ];

  return {
    race,
    subrace,
    displayName: subrace ? subrace.name : race.name,
    displayName_fa: subrace ? subrace.name_fa : race.name_fa,
    size: race.size,
    size_fa: race.size_fa,
    speed,
    darkvision,
    abilityBonuses,
    flexibleBonuses,
    languages: [...(race.languages || [])],
    extraLanguages,
    skillProficiencies: [...(race.skill_proficiencies || [])],
    extraSkills,
    weaponProficiencies,
    armorProficiencies,
    toolProficiencies,
    toolChoices: [...(race.tool_choices || [])],
    hpPerLevelBonus,
    grantsFeat,
    traits,
    yadollah_page: (subrace && subrace.yadollah_page) || race.yadollah_page,
  };
}

/**
 * Apply racial + subrace fixed and flexible ability score bonuses to a base 6-stat block.
 * Respects standard cap of 20.
 */
export function applyRacialAbilityBonuses(baseScores = {}, raceId, subraceId = null, flexibleChoices = []) {
  const resolved = resolveRaceSelection(raceId, subraceId);
  const finalScores = {};
  const bonusBreakdown = {};

  for (const key of ABILITY_KEYS) {
    const base = Number(baseScores[key] ?? 10);
    let bonus = resolved ? Number(resolved.abilityBonuses[key] || 0) : 0;

    if (resolved && resolved.flexibleBonuses && Array.isArray(flexibleChoices)) {
      const excluded = resolved.flexibleBonuses.exclude || [];
      if (!excluded.includes(key) && flexibleChoices.includes(key)) {
        bonus += Number(resolved.flexibleBonuses.amount || 1);
      }
    }

    bonusBreakdown[key] = bonus;
    finalScores[key] = Math.min(20, base + bonus);
  }

  return {
    finalScores,
    bonusBreakdown,
  };
}

export default {
  STANDARD_ARRAY,
  POINT_BUY_BUDGET,
  POINT_BUY_COSTS,
  ABILITY_KEYS,
  YADOLLAH_ALIGNMENTS,
  YADOLLAH_LANGUAGES,
  DRACONIC_ANCESTRY,
  YADOLLAH_RACES,
  YADOLLAH_BACKGROUNDS,
  roll4d6DropLowest,
  rollAbilityScoreSet,
  evaluatePointBuy,
  resolveRaceSelection,
  applyRacialAbilityBonuses,
};
