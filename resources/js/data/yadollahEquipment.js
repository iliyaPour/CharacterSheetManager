// Complete D&D 5e Equipment Compendium (Weapons, Armor, Shields, Packs, Tools & Key Gear)
// Extracted directly from Yadollah's Guide to D&D (Chapter 5, pp. 289-301)
// Drop directly into: resources/js/data/yadollahEquipment.js

export const CURRENCY_RATES = [
  {
    "id": "cp",
    "name": "Copper",
    "name_fa": "مس",
    "gp_value": 0.01
  },
  {
    "id": "sp",
    "name": "Silver",
    "name_fa": "نقره",
    "gp_value": 0.1
  },
  {
    "id": "ep",
    "name": "Electrum",
    "name_fa": "الکتروم",
    "gp_value": 0.5
  },
  {
    "id": "gp",
    "name": "Gold",
    "name_fa": "طلا",
    "gp_value": 1
  },
  {
    "id": "pp",
    "name": "Platinum",
    "name_fa": "پلاتینیوم",
    "gp_value": 10
  }
];

export const ARMOR_DON_DOFF = {
  "light": {
    "don": "1 minute",
    "don_fa": "۱ دقیقه",
    "doff": "1 minute",
    "doff_fa": "۱ دقیقه"
  },
  "medium": {
    "don": "5 minutes",
    "don_fa": "۵ دقیقه",
    "doff": "1 minute",
    "doff_fa": "۱ دقیقه"
  },
  "heavy": {
    "don": "10 minutes",
    "don_fa": "۱۰ دقیقه",
    "doff": "5 minutes",
    "doff_fa": "۵ دقیقه"
  },
  "shield": {
    "don": "1 action",
    "don_fa": "۱ اکشن",
    "doff": "1 action",
    "doff_fa": "۱ اکشن"
  }
};

export const WEAPON_PROPERTIES = {
  "ammunition": {
    "id": "ammunition",
    "name": "Ammunition",
    "name_fa": "نیازمند به مهمات",
    "description": "Requires ammunition; recover half of expended ammo after 1 minute of searching post-combat.",
    "description_fa": "نیازمند مهمات است. پس از پایان مبارزه با ۱ دقیقه جستجو می‌توانید نیمی از تیرهای مصرف‌شده را بازیابی کنید."
  },
  "finesse": {
    "id": "finesse",
    "name": "Finesse",
    "name_fa": "سرعتی (Finesse)",
    "description": "Use either your Strength or Dexterity modifier for both attack and damage rolls.",
    "description_fa": "برای تاس حمله و دمیج می‌توانید به انتخاب خود از مادیفایر چابکی (DEX) یا قدرت (STR) استفاده کنید."
  },
  "heavy": {
    "id": "heavy",
    "name": "Heavy",
    "name_fa": "سنگین",
    "description": "Small or Tiny creatures have Disadvantage on attack rolls with this weapon.",
    "description_fa": "موجودات با سایز Small یا کوچک‌تر در حمله با این سلاح Disadvantage دارند."
  },
  "light": {
    "id": "light",
    "name": "Light",
    "name_fa": "سبک",
    "description": "Ideal for Two-Weapon Fighting in both hands.",
    "description_fa": "سبک و خوش‌دست؛ ایده‌آل برای مبارزه با دو سلاح (Two-Weapon Fighting)."
  },
  "loading": {
    "id": "loading",
    "name": "Loading",
    "name_fa": "نیازمند به پُر کردن",
    "description": "You can fire only one piece of ammunition per action, bonus action, or reaction regardless of Extra Attack.",
    "description_fa": "در هر اکشن، بونس اکشن یا ری‌اکشن فقط یک تیر می‌توان شلیک کرد (حتی با Extra Attack)."
  },
  "range": {
    "id": "range",
    "name": "Range",
    "name_fa": "دوربُرد",
    "description": "Lists normal/long range in feet. Attacking beyond normal range imposes Disadvantage.",
    "description_fa": "دارای بُرد معمولی و نهایی؛ شلیک فراتر از بُرد معمولی باعث Disadvantage می‌شود."
  },
  "reach": {
    "id": "reach",
    "name": "Reach",
    "name_fa": "بُلند",
    "description": "Adds 5 feet to your melee reach (10 ft. total).",
    "description_fa": "۵ فوت به بُرد حمله نزدیک شما اضافه می‌کند (حمله تا فاصله ۱۰ فوت)."
  },
  "special": {
    "id": "special",
    "name": "Special",
    "name_fa": "خاص",
    "description": "Has unusual usage rules (see weapon notes).",
    "description_fa": "دارای قوانین استفاده خاص است (توضیحات سلاح را ببینید)."
  },
  "thrown": {
    "id": "thrown",
    "name": "Thrown",
    "name_fa": "پرتابی",
    "description": "Can be thrown for a ranged attack using the same ability modifier as a melee attack.",
    "description_fa": "قابل پرتاب برای حمله دوربرد با همان مادیفایر حمله نزدیک (STR یا در صورت Finesse، DEX)."
  },
  "two-handed": {
    "id": "two-handed",
    "name": "Two-Handed",
    "name_fa": "دودستی",
    "description": "Requires two hands to attack with.",
    "description_fa": "برای حمله کردن به هر دو دست نیاز دارد."
  },
  "versatile": {
    "id": "versatile",
    "name": "Versatile",
    "name_fa": "منعطف",
    "description": "Can be used with one or two hands (uses the larger damage die when wielded two-handed).",
    "description_fa": "هم با یک دست و هم با دو دست قابل استفاده است (با دو دست تاس دمیج بزرگ‌تر را می‌زند)."
  }
};

export const YADOLLAH_ARMORS = [
  {
    "id": "padded",
    "name": "Padded",
    "name_fa": "زره نخی (Padded)",
    "category": "light",
    "ac_base": 11,
    "ac_bonus": 0,
    "add_dex": true,
    "dex_cap": null,
    "str_min": null,
    "stealth_disadvantage": true,
    "cost": "5 gp",
    "cost_gp": 5,
    "weight_lb": 8,
    "yadollah_page": 291
  },
  {
    "id": "leather",
    "name": "Leather",
    "name_fa": "زره چرمی (Leather)",
    "category": "light",
    "ac_base": 11,
    "ac_bonus": 0,
    "add_dex": true,
    "dex_cap": null,
    "str_min": null,
    "stealth_disadvantage": false,
    "cost": "10 gp",
    "cost_gp": 10,
    "weight_lb": 10,
    "yadollah_page": 291
  },
  {
    "id": "studded-leather",
    "name": "Studded Leather",
    "name_fa": "چرم میخ‌کوب (Studded Leather)",
    "category": "light",
    "ac_base": 12,
    "ac_bonus": 0,
    "add_dex": true,
    "dex_cap": null,
    "str_min": null,
    "stealth_disadvantage": false,
    "cost": "45 gp",
    "cost_gp": 45,
    "weight_lb": 13,
    "yadollah_page": 291
  },
  {
    "id": "hide",
    "name": "Hide",
    "name_fa": "زره پوستی (Hide)",
    "category": "medium",
    "ac_base": 12,
    "ac_bonus": 0,
    "add_dex": true,
    "dex_cap": 2,
    "str_min": null,
    "stealth_disadvantage": false,
    "cost": "10 gp",
    "cost_gp": 10,
    "weight_lb": 12,
    "yadollah_page": 291
  },
  {
    "id": "chain-shirt",
    "name": "Chain Shirt",
    "name_fa": "پیراهن زنجیری (Chain Shirt)",
    "category": "medium",
    "ac_base": 13,
    "ac_bonus": 0,
    "add_dex": true,
    "dex_cap": 2,
    "str_min": null,
    "stealth_disadvantage": false,
    "cost": "50 gp",
    "cost_gp": 50,
    "weight_lb": 20,
    "yadollah_page": 291
  },
  {
    "id": "scale-mail",
    "name": "Scale Mail",
    "name_fa": "زره پولکی (Scale Mail)",
    "category": "medium",
    "ac_base": 14,
    "ac_bonus": 0,
    "add_dex": true,
    "dex_cap": 2,
    "str_min": null,
    "stealth_disadvantage": true,
    "cost": "50 gp",
    "cost_gp": 50,
    "weight_lb": 45,
    "yadollah_page": 292
  },
  {
    "id": "breastplate",
    "name": "Breastplate",
    "name_fa": "سینه‌بند فلزی (Breastplate)",
    "category": "medium",
    "ac_base": 14,
    "ac_bonus": 0,
    "add_dex": true,
    "dex_cap": 2,
    "str_min": null,
    "stealth_disadvantage": false,
    "cost": "400 gp",
    "cost_gp": 400,
    "weight_lb": 20,
    "yadollah_page": 292
  },
  {
    "id": "half-plate",
    "name": "Half Plate",
    "name_fa": "نیم‌زره فولادی (Half Plate)",
    "category": "medium",
    "ac_base": 15,
    "ac_bonus": 0,
    "add_dex": true,
    "dex_cap": 2,
    "str_min": null,
    "stealth_disadvantage": true,
    "cost": "750 gp",
    "cost_gp": 750,
    "weight_lb": 40,
    "yadollah_page": 292
  },
  {
    "id": "ring-mail",
    "name": "Ring Mail",
    "name_fa": "زره حلقه‌ای (Ring Mail)",
    "category": "heavy",
    "ac_base": 14,
    "ac_bonus": 0,
    "add_dex": false,
    "dex_cap": 0,
    "str_min": null,
    "stealth_disadvantage": true,
    "cost": "30 gp",
    "cost_gp": 30,
    "weight_lb": 40,
    "yadollah_page": 292
  },
  {
    "id": "chain-mail",
    "name": "Chain Mail",
    "name_fa": "زره زنجیری (Chain Mail)",
    "category": "heavy",
    "ac_base": 16,
    "ac_bonus": 0,
    "add_dex": false,
    "dex_cap": 0,
    "str_min": 13,
    "stealth_disadvantage": true,
    "cost": "75 gp",
    "cost_gp": 75,
    "weight_lb": 55,
    "yadollah_page": 292
  },
  {
    "id": "splint",
    "name": "Splint",
    "name_fa": "زره تسمه‌ای (Splint)",
    "category": "heavy",
    "ac_base": 17,
    "ac_bonus": 0,
    "add_dex": false,
    "dex_cap": 0,
    "str_min": 15,
    "stealth_disadvantage": true,
    "cost": "200 gp",
    "cost_gp": 200,
    "weight_lb": 60,
    "yadollah_page": 292
  },
  {
    "id": "plate",
    "name": "Plate",
    "name_fa": "زره تمام‌فولادی (Plate)",
    "category": "heavy",
    "ac_base": 18,
    "ac_bonus": 0,
    "add_dex": false,
    "dex_cap": 0,
    "str_min": 15,
    "stealth_disadvantage": true,
    "cost": "1,500 gp",
    "cost_gp": 1500,
    "weight_lb": 65,
    "yadollah_page": 292
  },
  {
    "id": "shield",
    "name": "Shield",
    "name_fa": "سپر (Shield)",
    "category": "shield",
    "ac_base": 0,
    "ac_bonus": 2,
    "add_dex": false,
    "dex_cap": null,
    "str_min": null,
    "stealth_disadvantage": false,
    "cost": "10 gp",
    "cost_gp": 10,
    "weight_lb": 6,
    "yadollah_page": 291
  }
];

export const YADOLLAH_WEAPONS = [
  {
    "id": "club",
    "name": "Club",
    "name_fa": "چماق (Club)",
    "category": "simple_melee",
    "is_ranged": false,
    "is_martial": false,
    "damage_dice": "1d4",
    "damage_type": "Bludgeoning",
    "versatile_dice": null,
    "range_normal": null,
    "range_long": null,
    "properties": [
      "light"
    ],
    "cost": "1 sp",
    "cost_gp": 0.1,
    "weight_lb": 2,
    "yadollah_page": 293
  },
  {
    "id": "dagger",
    "name": "Dagger",
    "name_fa": "خنجر (Dagger)",
    "category": "simple_melee",
    "is_ranged": false,
    "is_martial": false,
    "damage_dice": "1d4",
    "damage_type": "Piercing",
    "versatile_dice": null,
    "range_normal": 20,
    "range_long": 60,
    "properties": [
      "finesse",
      "light",
      "thrown"
    ],
    "cost": "2 gp",
    "cost_gp": 2,
    "weight_lb": 1,
    "yadollah_page": 293
  },
  {
    "id": "greatclub",
    "name": "Greatclub",
    "name_fa": "چماق بزرگ (Greatclub)",
    "category": "simple_melee",
    "is_ranged": false,
    "is_martial": false,
    "damage_dice": "1d8",
    "damage_type": "Bludgeoning",
    "versatile_dice": null,
    "range_normal": null,
    "range_long": null,
    "properties": [
      "two-handed"
    ],
    "cost": "2 sp",
    "cost_gp": 0.2,
    "weight_lb": 10,
    "yadollah_page": 293
  },
  {
    "id": "handaxe",
    "name": "Handaxe",
    "name_fa": "تبر دستی (Handaxe)",
    "category": "simple_melee",
    "is_ranged": false,
    "is_martial": false,
    "damage_dice": "1d6",
    "damage_type": "Slashing",
    "versatile_dice": null,
    "range_normal": 20,
    "range_long": 60,
    "properties": [
      "light",
      "thrown"
    ],
    "cost": "5 gp",
    "cost_gp": 5,
    "weight_lb": 2,
    "yadollah_page": 293
  },
  {
    "id": "javelin",
    "name": "Javelin",
    "name_fa": "زوبین (Javelin)",
    "category": "simple_melee",
    "is_ranged": false,
    "is_martial": false,
    "damage_dice": "1d6",
    "damage_type": "Piercing",
    "versatile_dice": null,
    "range_normal": 30,
    "range_long": 120,
    "properties": [
      "thrown"
    ],
    "cost": "5 sp",
    "cost_gp": 0.5,
    "weight_lb": 2,
    "yadollah_page": 293
  },
  {
    "id": "light-hammer",
    "name": "Light Hammer",
    "name_fa": "چکش سبک (Light Hammer)",
    "category": "simple_melee",
    "is_ranged": false,
    "is_martial": false,
    "damage_dice": "1d4",
    "damage_type": "Bludgeoning",
    "versatile_dice": null,
    "range_normal": 20,
    "range_long": 60,
    "properties": [
      "light",
      "thrown"
    ],
    "cost": "2 gp",
    "cost_gp": 2,
    "weight_lb": 2,
    "yadollah_page": 293
  },
  {
    "id": "mace",
    "name": "Mace",
    "name_fa": "گرز (Mace)",
    "category": "simple_melee",
    "is_ranged": false,
    "is_martial": false,
    "damage_dice": "1d6",
    "damage_type": "Bludgeoning",
    "versatile_dice": null,
    "range_normal": null,
    "range_long": null,
    "properties": [],
    "cost": "5 gp",
    "cost_gp": 5,
    "weight_lb": 4,
    "yadollah_page": 293
  },
  {
    "id": "quarterstaff",
    "name": "Quarterstaff",
    "name_fa": "چوب‌دستی (Quarterstaff)",
    "category": "simple_melee",
    "is_ranged": false,
    "is_martial": false,
    "damage_dice": "1d6",
    "damage_type": "Bludgeoning",
    "versatile_dice": "1d8",
    "range_normal": null,
    "range_long": null,
    "properties": [
      "versatile"
    ],
    "cost": "2 sp",
    "cost_gp": 0.2,
    "weight_lb": 4,
    "yadollah_page": 293
  },
  {
    "id": "sickle",
    "name": "Sickle",
    "name_fa": "داس (Sickle)",
    "category": "simple_melee",
    "is_ranged": false,
    "is_martial": false,
    "damage_dice": "1d4",
    "damage_type": "Slashing",
    "versatile_dice": null,
    "range_normal": null,
    "range_long": null,
    "properties": [
      "light"
    ],
    "cost": "1 gp",
    "cost_gp": 1,
    "weight_lb": 2,
    "yadollah_page": 293
  },
  {
    "id": "spear",
    "name": "Spear",
    "name_fa": "نیزه (Spear)",
    "category": "simple_melee",
    "is_ranged": false,
    "is_martial": false,
    "damage_dice": "1d6",
    "damage_type": "Piercing",
    "versatile_dice": "1d8",
    "range_normal": 20,
    "range_long": 60,
    "properties": [
      "thrown",
      "versatile"
    ],
    "cost": "1 gp",
    "cost_gp": 1,
    "weight_lb": 3,
    "yadollah_page": 293
  },
  {
    "id": "crossbow-light",
    "name": "Crossbow, Light",
    "name_fa": "کمان پولادی سبک (Light Crossbow)",
    "category": "simple_ranged",
    "is_ranged": true,
    "is_martial": false,
    "damage_dice": "1d8",
    "damage_type": "Piercing",
    "versatile_dice": null,
    "range_normal": 80,
    "range_long": 320,
    "properties": [
      "ammunition",
      "loading",
      "two-handed"
    ],
    "cost": "25 gp",
    "cost_gp": 25,
    "weight_lb": 5,
    "yadollah_page": 293
  },
  {
    "id": "dart",
    "name": "Dart",
    "name_fa": "دارت (Dart)",
    "category": "simple_ranged",
    "is_ranged": true,
    "is_martial": false,
    "damage_dice": "1d4",
    "damage_type": "Piercing",
    "versatile_dice": null,
    "range_normal": 20,
    "range_long": 60,
    "properties": [
      "finesse",
      "thrown"
    ],
    "cost": "5 cp",
    "cost_gp": 0.05,
    "weight_lb": 0.25,
    "yadollah_page": 293
  },
  {
    "id": "shortbow",
    "name": "Shortbow",
    "name_fa": "کمان کوتاه (Shortbow)",
    "category": "simple_ranged",
    "is_ranged": true,
    "is_martial": false,
    "damage_dice": "1d6",
    "damage_type": "Piercing",
    "versatile_dice": null,
    "range_normal": 80,
    "range_long": 320,
    "properties": [
      "ammunition",
      "two-handed"
    ],
    "cost": "25 gp",
    "cost_gp": 25,
    "weight_lb": 2,
    "yadollah_page": 293
  },
  {
    "id": "sling",
    "name": "Sling",
    "name_fa": "فلاخن (Sling)",
    "category": "simple_ranged",
    "is_ranged": true,
    "is_martial": false,
    "damage_dice": "1d4",
    "damage_type": "Bludgeoning",
    "versatile_dice": null,
    "range_normal": 30,
    "range_long": 120,
    "properties": [
      "ammunition"
    ],
    "cost": "1 sp",
    "cost_gp": 0.1,
    "weight_lb": 0,
    "yadollah_page": 293
  },
  {
    "id": "battleaxe",
    "name": "Battleaxe",
    "name_fa": "تبر جنگی (Battleaxe)",
    "category": "martial_melee",
    "is_ranged": false,
    "is_martial": true,
    "damage_dice": "1d8",
    "damage_type": "Slashing",
    "versatile_dice": "1d10",
    "range_normal": null,
    "range_long": null,
    "properties": [
      "versatile"
    ],
    "cost": "10 gp",
    "cost_gp": 10,
    "weight_lb": 4,
    "yadollah_page": 293
  },
  {
    "id": "flail",
    "name": "Flail",
    "name_fa": "گرز زنجیری (Flail)",
    "category": "martial_melee",
    "is_ranged": false,
    "is_martial": true,
    "damage_dice": "1d8",
    "damage_type": "Bludgeoning",
    "versatile_dice": null,
    "range_normal": null,
    "range_long": null,
    "properties": [],
    "cost": "10 gp",
    "cost_gp": 10,
    "weight_lb": 2,
    "yadollah_page": 293
  },
  {
    "id": "glaive",
    "name": "Glaive",
    "name_fa": "تبرزین بلند (Glaive)",
    "category": "martial_melee",
    "is_ranged": false,
    "is_martial": true,
    "damage_dice": "1d10",
    "damage_type": "Slashing",
    "versatile_dice": null,
    "range_normal": null,
    "range_long": null,
    "properties": [
      "heavy",
      "reach",
      "two-handed"
    ],
    "cost": "20 gp",
    "cost_gp": 20,
    "weight_lb": 6,
    "yadollah_page": 293
  },
  {
    "id": "greataxe",
    "name": "Greataxe",
    "name_fa": "تبر بزرگ (Greataxe)",
    "category": "martial_melee",
    "is_ranged": false,
    "is_martial": true,
    "damage_dice": "1d12",
    "damage_type": "Slashing",
    "versatile_dice": null,
    "range_normal": null,
    "range_long": null,
    "properties": [
      "heavy",
      "two-handed"
    ],
    "cost": "30 gp",
    "cost_gp": 30,
    "weight_lb": 7,
    "yadollah_page": 294
  },
  {
    "id": "greatsword",
    "name": "Greatsword",
    "name_fa": "شمشیر بزرگ (Greatsword)",
    "category": "martial_melee",
    "is_ranged": false,
    "is_martial": true,
    "damage_dice": "2d6",
    "damage_type": "Slashing",
    "versatile_dice": null,
    "range_normal": null,
    "range_long": null,
    "properties": [
      "heavy",
      "two-handed"
    ],
    "cost": "50 gp",
    "cost_gp": 50,
    "weight_lb": 6,
    "yadollah_page": 294
  },
  {
    "id": "halberd",
    "name": "Halberd",
    "name_fa": "هالبرد (Halberd)",
    "category": "martial_melee",
    "is_ranged": false,
    "is_martial": true,
    "damage_dice": "1d10",
    "damage_type": "Slashing",
    "versatile_dice": null,
    "range_normal": null,
    "range_long": null,
    "properties": [
      "heavy",
      "reach",
      "two-handed"
    ],
    "cost": "20 gp",
    "cost_gp": 20,
    "weight_lb": 6,
    "yadollah_page": 294
  },
  {
    "id": "lance",
    "name": "Lance",
    "name_fa": "نیزه سواره‌نظام (Lance)",
    "category": "martial_melee",
    "is_ranged": false,
    "is_martial": true,
    "damage_dice": "1d12",
    "damage_type": "Piercing",
    "versatile_dice": null,
    "range_normal": null,
    "range_long": null,
    "properties": [
      "reach",
      "special"
    ],
    "special_note": "Disadvantage within 5 ft.; requires two hands when not mounted.",
    "special_note_fa": "در حمله به دشمن ۵ فوتی Disadvantage دارد و در حالت پیاده نیاز به دو دست دارد.",
    "cost": "10 gp",
    "cost_gp": 10,
    "weight_lb": 6,
    "yadollah_page": 294
  },
  {
    "id": "longsword",
    "name": "Longsword",
    "name_fa": "شمشیر بلند (Longsword)",
    "category": "martial_melee",
    "is_ranged": false,
    "is_martial": true,
    "damage_dice": "1d8",
    "damage_type": "Slashing",
    "versatile_dice": "1d10",
    "range_normal": null,
    "range_long": null,
    "properties": [
      "versatile"
    ],
    "cost": "15 gp",
    "cost_gp": 15,
    "weight_lb": 3,
    "yadollah_page": 294
  },
  {
    "id": "maul",
    "name": "Maul",
    "name_fa": "پتک بزرگ (Maul)",
    "category": "martial_melee",
    "is_ranged": false,
    "is_martial": true,
    "damage_dice": "2d6",
    "damage_type": "Bludgeoning",
    "versatile_dice": null,
    "range_normal": null,
    "range_long": null,
    "properties": [
      "heavy",
      "two-handed"
    ],
    "cost": "10 gp",
    "cost_gp": 10,
    "weight_lb": 10,
    "yadollah_page": 294
  },
  {
    "id": "morningstar",
    "name": "Morningstar",
    "name_fa": "گرز تیغ‌دار (Morningstar)",
    "category": "martial_melee",
    "is_ranged": false,
    "is_martial": true,
    "damage_dice": "1d8",
    "damage_type": "Piercing",
    "versatile_dice": null,
    "range_normal": null,
    "range_long": null,
    "properties": [],
    "cost": "15 gp",
    "cost_gp": 15,
    "weight_lb": 4,
    "yadollah_page": 294
  },
  {
    "id": "pike",
    "name": "Pike",
    "name_fa": "نیزه دراز (Pike)",
    "category": "martial_melee",
    "is_ranged": false,
    "is_martial": true,
    "damage_dice": "1d10",
    "damage_type": "Piercing",
    "versatile_dice": null,
    "range_normal": null,
    "range_long": null,
    "properties": [
      "heavy",
      "reach",
      "two-handed"
    ],
    "cost": "5 gp",
    "cost_gp": 5,
    "weight_lb": 18,
    "yadollah_page": 294
  },
  {
    "id": "rapier",
    "name": "Rapier",
    "name_fa": "رپیر (Rapier)",
    "category": "martial_melee",
    "is_ranged": false,
    "is_martial": true,
    "damage_dice": "1d8",
    "damage_type": "Piercing",
    "versatile_dice": null,
    "range_normal": null,
    "range_long": null,
    "properties": [
      "finesse"
    ],
    "cost": "25 gp",
    "cost_gp": 25,
    "weight_lb": 2,
    "yadollah_page": 294
  },
  {
    "id": "scimitar",
    "name": "Scimitar",
    "name_fa": "شمشیر هلالی (Scimitar)",
    "category": "martial_melee",
    "is_ranged": false,
    "is_martial": true,
    "damage_dice": "1d6",
    "damage_type": "Slashing",
    "versatile_dice": null,
    "range_normal": null,
    "range_long": null,
    "properties": [
      "finesse",
      "light"
    ],
    "cost": "25 gp",
    "cost_gp": 25,
    "weight_lb": 3,
    "yadollah_page": 294
  },
  {
    "id": "shortsword",
    "name": "Shortsword",
    "name_fa": "شمشیر کوتاه (Shortsword)",
    "category": "martial_melee",
    "is_ranged": false,
    "is_martial": true,
    "damage_dice": "1d6",
    "damage_type": "Piercing",
    "versatile_dice": null,
    "range_normal": null,
    "range_long": null,
    "properties": [
      "finesse",
      "light"
    ],
    "cost": "10 gp",
    "cost_gp": 10,
    "weight_lb": 2,
    "yadollah_page": 294
  },
  {
    "id": "trident",
    "name": "Trident",
    "name_fa": "نیزه سه‌شاخ (Trident)",
    "category": "martial_melee",
    "is_ranged": false,
    "is_martial": true,
    "damage_dice": "1d6",
    "damage_type": "Piercing",
    "versatile_dice": "1d8",
    "range_normal": 20,
    "range_long": 60,
    "properties": [
      "thrown",
      "versatile"
    ],
    "cost": "5 gp",
    "cost_gp": 5,
    "weight_lb": 4,
    "yadollah_page": 294
  },
  {
    "id": "war-pick",
    "name": "War Pick",
    "name_fa": "کلنگ جنگی (War Pick)",
    "category": "martial_melee",
    "is_ranged": false,
    "is_martial": true,
    "damage_dice": "1d8",
    "damage_type": "Piercing",
    "versatile_dice": null,
    "range_normal": null,
    "range_long": null,
    "properties": [],
    "cost": "5 gp",
    "cost_gp": 5,
    "weight_lb": 2,
    "yadollah_page": 294
  },
  {
    "id": "warhammer",
    "name": "Warhammer",
    "name_fa": "چکش جنگی (Warhammer)",
    "category": "martial_melee",
    "is_ranged": false,
    "is_martial": true,
    "damage_dice": "1d8",
    "damage_type": "Bludgeoning",
    "versatile_dice": "1d10",
    "range_normal": null,
    "range_long": null,
    "properties": [
      "versatile"
    ],
    "cost": "15 gp",
    "cost_gp": 15,
    "weight_lb": 2,
    "yadollah_page": 294
  },
  {
    "id": "whip",
    "name": "Whip",
    "name_fa": "شلاق (Whip)",
    "category": "martial_melee",
    "is_ranged": false,
    "is_martial": true,
    "damage_dice": "1d4",
    "damage_type": "Slashing",
    "versatile_dice": null,
    "range_normal": null,
    "range_long": null,
    "properties": [
      "finesse",
      "reach"
    ],
    "cost": "2 gp",
    "cost_gp": 2,
    "weight_lb": 3,
    "yadollah_page": 294
  },
  {
    "id": "blowgun",
    "name": "Blowgun",
    "name_fa": "تفنگ بادی (Blowgun)",
    "category": "martial_ranged",
    "is_ranged": true,
    "is_martial": true,
    "damage_dice": "1",
    "damage_type": "Piercing",
    "versatile_dice": null,
    "range_normal": 25,
    "range_long": 100,
    "properties": [
      "ammunition",
      "loading"
    ],
    "cost": "10 gp",
    "cost_gp": 10,
    "weight_lb": 1,
    "yadollah_page": 293
  },
  {
    "id": "crossbow-hand",
    "name": "Crossbow, Hand",
    "name_fa": "کمان پولادی دستی (Hand Crossbow)",
    "category": "martial_ranged",
    "is_ranged": true,
    "is_martial": true,
    "damage_dice": "1d6",
    "damage_type": "Piercing",
    "versatile_dice": null,
    "range_normal": 30,
    "range_long": 120,
    "properties": [
      "ammunition",
      "light",
      "loading"
    ],
    "cost": "75 gp",
    "cost_gp": 75,
    "weight_lb": 3,
    "yadollah_page": 293
  },
  {
    "id": "crossbow-heavy",
    "name": "Crossbow, Heavy",
    "name_fa": "کمان پولادی سنگین (Heavy Crossbow)",
    "category": "martial_ranged",
    "is_ranged": true,
    "is_martial": true,
    "damage_dice": "1d10",
    "damage_type": "Piercing",
    "versatile_dice": null,
    "range_normal": 100,
    "range_long": 400,
    "properties": [
      "ammunition",
      "heavy",
      "loading",
      "two-handed"
    ],
    "cost": "50 gp",
    "cost_gp": 50,
    "weight_lb": 18,
    "yadollah_page": 293
  },
  {
    "id": "longbow",
    "name": "Longbow",
    "name_fa": "کمان بلند (Longbow)",
    "category": "martial_ranged",
    "is_ranged": true,
    "is_martial": true,
    "damage_dice": "1d8",
    "damage_type": "Piercing",
    "versatile_dice": null,
    "range_normal": 150,
    "range_long": 600,
    "properties": [
      "ammunition",
      "heavy",
      "two-handed"
    ],
    "cost": "50 gp",
    "cost_gp": 50,
    "weight_lb": 2,
    "yadollah_page": 293
  },
  {
    "id": "net",
    "name": "Net",
    "name_fa": "تور (Net)",
    "category": "martial_ranged",
    "is_ranged": true,
    "is_martial": true,
    "damage_dice": null,
    "damage_type": null,
    "versatile_dice": null,
    "range_normal": 5,
    "range_long": 15,
    "properties": [
      "special",
      "thrown"
    ],
    "special_note": "Restrains Large or smaller creatures on hit (DC 10 STR check or 5 slashing damage vs AC 10 to break).",
    "special_note_fa": "موجود Large یا کوچک‌تر را مهار (Restrained) می‌کند؛ رهایی با DC 10 STR یا ۵ دمیج Slashing روی AC 10.",
    "cost": "1 gp",
    "cost_gp": 1,
    "weight_lb": 3,
    "yadollah_page": 293
  }
];

export const YADOLLAH_PACKS = [
  {
    "id": "burglars-pack",
    "name": "Burglar's Pack",
    "name_fa": "بسته دزدان (Burglar's Pack)",
    "cost": "16 gp",
    "cost_gp": 16,
    "contents": "Backpack, 1,000 ball bearings, 10 ft. string, bell, 5 candles, crowbar, hammer, 10 pitons, hooded lantern, 2 flasks of oil, 5 days rations, tinderbox, waterskin, 50 ft. hempen rope",
    "contents_fa": "کوله‌پشتی، ۱۰۰۰ ساچمه، ۱۰ فوت ریسمان، زنگ، ۵ شمع، دیلم، چکش، ۱۰ میخ صخره‌نوردی، فانوس درپوش‌دار، ۲ شیشه روغن، جیره ۵ روز، آتش‌زنه، قمقمه، ۵۰ فوت طناب کنفی",
    "yadollah_page": 300
  },
  {
    "id": "diplomats-pack",
    "name": "Diplomat's Pack",
    "name_fa": "بسته دیپلمات (Diplomat's Pack)",
    "cost": "39 gp",
    "cost_gp": 39,
    "contents": "Chest, 2 map/scroll cases, fine clothes, bottle of ink, ink pen, lamp, 2 flasks of oil, 5 sheets of paper, vial of perfume, sealing wax, soap",
    "contents_fa": "صندوقچه، ۲ محفظه نقشه/طومار، لباس فاخر، جوهر، قلم جوهری، چراغ، ۲ شیشه روغن، ۵ ورق کاغذ، عطر، مهر و موم، صابون",
    "yadollah_page": 300
  },
  {
    "id": "dungeoneers-pack",
    "name": "Dungeoneer's Pack",
    "name_fa": "بسته سیاه‌چال‌گردی (Dungeoneer's Pack)",
    "cost": "12 gp",
    "cost_gp": 12,
    "contents": "Backpack, crowbar, hammer, 10 pitons, 10 torches, tinderbox, 10 days rations, waterskin, 50 ft. hempen rope",
    "contents_fa": "کوله‌پشتی، دیلم، چکش، ۱۰ میخ، ۱۰ مشعل، آتش‌زنه، جیره ۱۰ روز، قمقمه، ۵۰ فوت طناب کنفی",
    "yadollah_page": 300
  },
  {
    "id": "entertainers-pack",
    "name": "Entertainer's Pack",
    "name_fa": "بسته هنرمند (Entertainer's Pack)",
    "cost": "40 gp",
    "cost_gp": 40,
    "contents": "Backpack, bedroll, 2 costumes, 5 candles, 5 days rations, waterskin, disguise kit",
    "contents_fa": "کوله‌پشتی، کیسه خواب، ۲ دست لباس نمایش، ۵ شمع، جیره ۵ روز، قمقمه، لوازم تغییر چهره",
    "yadollah_page": 300
  },
  {
    "id": "explorers-pack",
    "name": "Explorer's Pack",
    "name_fa": "بسته کاوشگر (Explorer's Pack)",
    "cost": "10 gp",
    "cost_gp": 10,
    "contents": "Backpack, bedroll, mess kit, tinderbox, 10 torches, 10 days rations, waterskin, 50 ft. hempen rope",
    "contents_fa": "کوله‌پشتی، کیسه خواب، ظروف غذاخوری، آتش‌زنه، ۱۰ مشعل، جیره ۱۰ روز، قمقمه، ۵۰ فوت طناب کنفی",
    "yadollah_page": 300
  },
  {
    "id": "priests-pack",
    "name": "Priest's Pack",
    "name_fa": "بسته کشیش (Priest's Pack)",
    "cost": "19 gp",
    "cost_gp": 19,
    "contents": "Backpack, blanket, 10 candles, tinderbox, alms box, 2 blocks of incense, censer, vestments, 2 days rations, waterskin",
    "contents_fa": "کوله‌پشتی، پتو، ۱۰ شمع، آتش‌زنه، صندوق صدقات، عود، ردا، جیره ۲ روز، قمقمه",
    "yadollah_page": 300
  },
  {
    "id": "scholars-pack",
    "name": "Scholar's Pack",
    "name_fa": "بسته دانش‌پژوه (Scholar's Pack)",
    "cost": "40 gp",
    "cost_gp": 40,
    "contents": "Backpack, book of lore, bottle of ink, ink pen, 10 sheets of parchment, little bag of sand, small knife",
    "contents_fa": "کوله‌پشتی، کتاب دانش و افسانه، جوهر، قلم جوهری، ۱۰ کاغذ پوستی، کیسه شن، چاقوی کوچک",
    "yadollah_page": 300
  }
];

export const YADOLLAH_GEAR = [
  {
    "id": "potion-of-healing",
    "name": "Potion of Healing",
    "name_fa": "معجون درمان (Potion of Healing)",
    "category": "consumable",
    "effect_dice": "2d4+2",
    "effect_type": "Healing",
    "cost": "50 gp",
    "cost_gp": 50,
    "weight_lb": 0.5,
    "yadollah_page": 299
  },
  {
    "id": "acid-vial",
    "name": "Acid (vial)",
    "name_fa": "شیشه اسید (Acid)",
    "category": "consumable",
    "effect_dice": "2d6",
    "effect_type": "Acid",
    "cost": "25 gp",
    "cost_gp": 25,
    "weight_lb": 1,
    "yadollah_page": 296
  },
  {
    "id": "alchemists-fire",
    "name": "Alchemist's Fire (flask)",
    "name_fa": "آتش کیمیاگر (Alchemist's Fire)",
    "category": "consumable",
    "effect_dice": "1d4",
    "effect_type": "Fire",
    "cost": "50 gp",
    "cost_gp": 50,
    "weight_lb": 1,
    "yadollah_page": 296
  },
  {
    "id": "holy-water",
    "name": "Holy Water (flask)",
    "name_fa": "آب مقدس (Holy Water)",
    "category": "consumable",
    "effect_dice": "2d6",
    "effect_type": "Radiant",
    "cost": "25 gp",
    "cost_gp": 25,
    "weight_lb": 1,
    "yadollah_page": 298
  },
  {
    "id": "poison-basic",
    "name": "Poison, Basic (vial)",
    "name_fa": "سم ساده (Basic Poison)",
    "category": "consumable",
    "effect_dice": "1d4",
    "effect_type": "Poison",
    "cost": "100 gp",
    "cost_gp": 100,
    "weight_lb": 0,
    "yadollah_page": 299
  },
  {
    "id": "antitoxin",
    "name": "Antitoxin (vial)",
    "name_fa": "پادزهر (Antitoxin)",
    "category": "consumable",
    "effect_dice": null,
    "effect_type": "Utility",
    "cost": "50 gp",
    "cost_gp": 50,
    "weight_lb": 0,
    "yadollah_page": 296
  },
  {
    "id": "healers-kit",
    "name": "Healer's Kit",
    "name_fa": "بسته درمانگر (Healer's Kit)",
    "category": "kit",
    "effect_dice": null,
    "effect_type": "Utility",
    "cost": "5 gp",
    "cost_gp": 5,
    "weight_lb": 3,
    "yadollah_page": 296
  },
  {
    "id": "arrows-20",
    "name": "Arrows (20)",
    "name_fa": "تیر کمان (۲۰ عدد)",
    "category": "ammunition",
    "effect_dice": null,
    "effect_type": "Ammo",
    "cost": "1 gp",
    "cost_gp": 1,
    "weight_lb": 1,
    "yadollah_page": 296
  },
  {
    "id": "crossbow-bolts-20",
    "name": "Crossbow Bolts (20)",
    "name_fa": "تیر کمان پولادی (۲۰ عدد)",
    "category": "ammunition",
    "effect_dice": null,
    "effect_type": "Ammo",
    "cost": "1 gp",
    "cost_gp": 1,
    "weight_lb": 1.5,
    "yadollah_page": 296
  },
  {
    "id": "sling-bullets-20",
    "name": "Sling Bullets (20)",
    "name_fa": "سنگ فلاخن (۲۰ عدد)",
    "category": "ammunition",
    "effect_dice": null,
    "effect_type": "Ammo",
    "cost": "4 cp",
    "cost_gp": 0.04,
    "weight_lb": 1.5,
    "yadollah_page": 296
  },
  {
    "id": "blowgun-needles-50",
    "name": "Blowgun Needles (50)",
    "name_fa": "سوزن تفنگ بادی (۵۰ عدد)",
    "category": "ammunition",
    "effect_dice": null,
    "effect_type": "Ammo",
    "cost": "1 gp",
    "cost_gp": 1,
    "weight_lb": 1,
    "yadollah_page": 296
  },
  {
    "id": "component-pouch",
    "name": "Component Pouch",
    "name_fa": "کیسه اجزاء جادو (Component Pouch)",
    "category": "focus",
    "effect_dice": null,
    "effect_type": "Focus",
    "cost": "25 gp",
    "cost_gp": 25,
    "weight_lb": 2,
    "yadollah_page": 296
  },
  {
    "id": "arcane-focus",
    "name": "Arcane Focus (Wand/Orb/Staff)",
    "name_fa": "کانون جادویی (Arcane Focus)",
    "category": "focus",
    "effect_dice": null,
    "effect_type": "Focus",
    "cost": "10 gp",
    "cost_gp": 10,
    "weight_lb": 1,
    "yadollah_page": 296
  },
  {
    "id": "druidic-focus",
    "name": "Druidic Focus",
    "name_fa": "کانون دروئیدی (Druidic Focus)",
    "category": "focus",
    "effect_dice": null,
    "effect_type": "Focus",
    "cost": "5 gp",
    "cost_gp": 5,
    "weight_lb": 1,
    "yadollah_page": 296
  },
  {
    "id": "holy-symbol",
    "name": "Holy Symbol",
    "name_fa": "نماد مقدس (Holy Symbol)",
    "category": "focus",
    "effect_dice": null,
    "effect_type": "Focus",
    "cost": "5 gp",
    "cost_gp": 5,
    "weight_lb": 1,
    "yadollah_page": 298
  },
  {
    "id": "spellbook",
    "name": "Spellbook",
    "name_fa": "کتاب اسپل (Spellbook)",
    "category": "gear",
    "effect_dice": null,
    "effect_type": "Utility",
    "cost": "50 gp",
    "cost_gp": 50,
    "weight_lb": 3,
    "yadollah_page": 299
  },
  {
    "id": "backpack",
    "name": "Backpack",
    "name_fa": "کوله‌پشتی (Backpack)",
    "category": "gear",
    "effect_dice": null,
    "effect_type": "Utility",
    "cost": "2 gp",
    "cost_gp": 2,
    "weight_lb": 5,
    "yadollah_page": 296
  },
  {
    "id": "rope-hempen",
    "name": "Rope, Hempen (50 ft.)",
    "name_fa": "طناب کنفی (۵۰ فوت)",
    "category": "gear",
    "effect_dice": null,
    "effect_type": "Utility",
    "cost": "1 gp",
    "cost_gp": 1,
    "weight_lb": 10,
    "yadollah_page": 299
  },
  {
    "id": "rope-silk",
    "name": "Rope, Silk (50 ft.)",
    "name_fa": "طناب ابریشمی (۵۰ فوت)",
    "category": "gear",
    "effect_dice": null,
    "effect_type": "Utility",
    "cost": "10 gp",
    "cost_gp": 10,
    "weight_lb": 5,
    "yadollah_page": 299
  },
  {
    "id": "torch",
    "name": "Torch",
    "name_fa": "مشعل (Torch)",
    "category": "gear",
    "effect_dice": "1",
    "effect_type": "Fire",
    "cost": "1 cp",
    "cost_gp": 0.01,
    "weight_lb": 1,
    "yadollah_page": 299
  },
  {
    "id": "lantern-hooded",
    "name": "Lantern, Hooded",
    "name_fa": "فانوس درپوش‌دار (Hooded Lantern)",
    "category": "gear",
    "effect_dice": null,
    "effect_type": "Utility",
    "cost": "5 gp",
    "cost_gp": 5,
    "weight_lb": 2,
    "yadollah_page": 298
  },
  {
    "id": "rations-1-day",
    "name": "Rations (1 day)",
    "name_fa": "جیره غذایی (۱ روز)",
    "category": "gear",
    "effect_dice": null,
    "effect_type": "Utility",
    "cost": "5 sp",
    "cost_gp": 0.5,
    "weight_lb": 2,
    "yadollah_page": 299
  },
  {
    "id": "waterskin",
    "name": "Waterskin",
    "name_fa": "قمقمه آب (Waterskin)",
    "category": "gear",
    "effect_dice": null,
    "effect_type": "Utility",
    "cost": "2 sp",
    "cost_gp": 0.2,
    "weight_lb": 5,
    "yadollah_page": 296
  },
  {
    "id": "oil-flask",
    "name": "Oil (flask)",
    "name_fa": "شیشه روغن (Oil)",
    "category": "consumable",
    "effect_dice": "5",
    "effect_type": "Fire",
    "cost": "1 sp",
    "cost_gp": 0.1,
    "weight_lb": 1,
    "yadollah_page": 298
  },
  {
    "id": "hunting-trap",
    "name": "Hunting Trap",
    "name_fa": "تله شکاری (Hunting Trap)",
    "category": "gear",
    "effect_dice": "1d4",
    "effect_type": "Piercing",
    "cost": "5 gp",
    "cost_gp": 5,
    "weight_lb": 25,
    "yadollah_page": 298
  },
  {
    "id": "crowbar",
    "name": "Crowbar",
    "name_fa": "دیلم (Crowbar)",
    "category": "gear",
    "effect_dice": null,
    "effect_type": "Utility",
    "cost": "2 gp",
    "cost_gp": 2,
    "weight_lb": 5,
    "yadollah_page": 296
  },
  {
    "id": "grappling-hook",
    "name": "Grappling Hook",
    "name_fa": "قلاب صعود (Grappling Hook)",
    "category": "gear",
    "effect_dice": null,
    "effect_type": "Utility",
    "cost": "2 gp",
    "cost_gp": 2,
    "weight_lb": 4,
    "yadollah_page": 296
  },
  {
    "id": "caltrops",
    "name": "Caltrops (bag of 20)",
    "name_fa": "خار سه‌پر (Caltrops)",
    "category": "gear",
    "effect_dice": "1",
    "effect_type": "Piercing",
    "cost": "1 gp",
    "cost_gp": 1,
    "weight_lb": 2,
    "yadollah_page": 296
  },
  {
    "id": "manacles",
    "name": "Manacles",
    "name_fa": "دستبند فلزی (Manacles)",
    "category": "gear",
    "effect_dice": null,
    "effect_type": "Utility",
    "cost": "2 gp",
    "cost_gp": 2,
    "weight_lb": 6,
    "yadollah_page": 298
  },
  {
    "id": "quiver",
    "name": "Quiver",
    "name_fa": "تیردان (Quiver)",
    "category": "gear",
    "effect_dice": null,
    "effect_type": "Utility",
    "cost": "1 gp",
    "cost_gp": 1,
    "weight_lb": 1,
    "yadollah_page": 299
  },
  {
    "id": "tinderbox",
    "name": "Tinderbox",
    "name_fa": "آتش‌زنه (Tinderbox)",
    "category": "gear",
    "effect_dice": null,
    "effect_type": "Utility",
    "cost": "5 sp",
    "cost_gp": 0.5,
    "weight_lb": 1,
    "yadollah_page": 299
  },
  {
    "id": "tent-two-person",
    "name": "Tent, Two-Person",
    "name_fa": "چادر دو نفره (Tent)",
    "category": "gear",
    "effect_dice": null,
    "effect_type": "Utility",
    "cost": "2 gp",
    "cost_gp": 2,
    "weight_lb": 20,
    "yadollah_page": 299
  },
  {
    "id": "climbers-kit",
    "name": "Climber's Kit",
    "name_fa": "لوازم صخره‌نوردی (Climber's Kit)",
    "category": "kit",
    "effect_dice": null,
    "effect_type": "Utility",
    "cost": "25 gp",
    "cost_gp": 25,
    "weight_lb": 12,
    "yadollah_page": 296
  }
];

export const YADOLLAH_TOOLS = [
  {
    "id": "alchemists-supplies",
    "name": "Alchemist's Supplies",
    "name_fa": "لوازم کیمیاگر",
    "category": "artisan",
    "cost": "50 gp",
    "cost_gp": 50,
    "weight_lb": 8,
    "yadollah_page": 301
  },
  {
    "id": "brewers-supplies",
    "name": "Brewer's Supplies",
    "name_fa": "لوازم آبجوساز",
    "category": "artisan",
    "cost": "20 gp",
    "cost_gp": 20,
    "weight_lb": 9,
    "yadollah_page": 301
  },
  {
    "id": "calligraphers-supplies",
    "name": "Calligrapher's Supplies",
    "name_fa": "ابزار خطاط",
    "category": "artisan",
    "cost": "10 gp",
    "cost_gp": 10,
    "weight_lb": 5,
    "yadollah_page": 301
  },
  {
    "id": "carpenters-tools",
    "name": "Carpenter's Tools",
    "name_fa": "ابزار نجار",
    "category": "artisan",
    "cost": "8 gp",
    "cost_gp": 8,
    "weight_lb": 6,
    "yadollah_page": 301
  },
  {
    "id": "cartographers-tools",
    "name": "Cartographer's Tools",
    "name_fa": "ابزار نقشه‌کش",
    "category": "artisan",
    "cost": "15 gp",
    "cost_gp": 15,
    "weight_lb": 6,
    "yadollah_page": 301
  },
  {
    "id": "cobblers-tools",
    "name": "Cobbler's Tools",
    "name_fa": "ابزار پینه‌دوز",
    "category": "artisan",
    "cost": "5 gp",
    "cost_gp": 5,
    "weight_lb": 5,
    "yadollah_page": 301
  },
  {
    "id": "cooks-utensils",
    "name": "Cook's Utensils",
    "name_fa": "لوازم آشپزی",
    "category": "artisan",
    "cost": "1 gp",
    "cost_gp": 1,
    "weight_lb": 8,
    "yadollah_page": 301
  },
  {
    "id": "glassblowers-tools",
    "name": "Glassblower's Tools",
    "name_fa": "ابزار شیشه‌گر",
    "category": "artisan",
    "cost": "30 gp",
    "cost_gp": 30,
    "weight_lb": 5,
    "yadollah_page": 301
  },
  {
    "id": "jewelers-tools",
    "name": "Jeweler's Tools",
    "name_fa": "ابزار جواهرساز",
    "category": "artisan",
    "cost": "25 gp",
    "cost_gp": 25,
    "weight_lb": 2,
    "yadollah_page": 301
  },
  {
    "id": "leatherworkers-tools",
    "name": "Leatherworker's Tools",
    "name_fa": "ابزار چرم‌کار",
    "category": "artisan",
    "cost": "5 gp",
    "cost_gp": 5,
    "weight_lb": 5,
    "yadollah_page": 301
  },
  {
    "id": "masons-tools",
    "name": "Mason's Tools",
    "name_fa": "ابزار سنگ‌کار",
    "category": "artisan",
    "cost": "10 gp",
    "cost_gp": 10,
    "weight_lb": 8,
    "yadollah_page": 301
  },
  {
    "id": "painters-supplies",
    "name": "Painter's Supplies",
    "name_fa": "لوازم نقاش",
    "category": "artisan",
    "cost": "10 gp",
    "cost_gp": 10,
    "weight_lb": 5,
    "yadollah_page": 301
  },
  {
    "id": "potters-tools",
    "name": "Potter's Tools",
    "name_fa": "ابزار سفالگر",
    "category": "artisan",
    "cost": "10 gp",
    "cost_gp": 10,
    "weight_lb": 3,
    "yadollah_page": 301
  },
  {
    "id": "smiths-tools",
    "name": "Smith's Tools",
    "name_fa": "ابزار آهنگر",
    "category": "artisan",
    "cost": "20 gp",
    "cost_gp": 20,
    "weight_lb": 8,
    "yadollah_page": 301
  },
  {
    "id": "tinkers-tools",
    "name": "Tinker's Tools",
    "name_fa": "ابزار سرهم‌بندی",
    "category": "artisan",
    "cost": "50 gp",
    "cost_gp": 50,
    "weight_lb": 10,
    "yadollah_page": 301
  },
  {
    "id": "weavers-tools",
    "name": "Weaver's Tools",
    "name_fa": "ابزار نساج",
    "category": "artisan",
    "cost": "1 gp",
    "cost_gp": 1,
    "weight_lb": 5,
    "yadollah_page": 301
  },
  {
    "id": "woodcarvers-tools",
    "name": "Woodcarver's Tools",
    "name_fa": "ابزار منبت‌کار",
    "category": "artisan",
    "cost": "1 gp",
    "cost_gp": 1,
    "weight_lb": 5,
    "yadollah_page": 301
  },
  {
    "id": "disguise-kit",
    "name": "Disguise Kit",
    "name_fa": "لوازم تغییر چهره",
    "category": "kit",
    "cost": "25 gp",
    "cost_gp": 25,
    "weight_lb": 3,
    "yadollah_page": 301
  },
  {
    "id": "forgery-kit",
    "name": "Forgery Kit",
    "name_fa": "لوازم جعل",
    "category": "kit",
    "cost": "15 gp",
    "cost_gp": 15,
    "weight_lb": 5,
    "yadollah_page": 301
  },
  {
    "id": "herbalism-kit",
    "name": "Herbalism Kit",
    "name_fa": "لوازم گیاه‌درمانی",
    "category": "kit",
    "cost": "5 gp",
    "cost_gp": 5,
    "weight_lb": 3,
    "yadollah_page": 301
  },
  {
    "id": "navigators-tools",
    "name": "Navigator's Tools",
    "name_fa": "ابزار ناوبری",
    "category": "kit",
    "cost": "25 gp",
    "cost_gp": 25,
    "weight_lb": 2,
    "yadollah_page": 301
  },
  {
    "id": "poisoners-kit",
    "name": "Poisoner's Kit",
    "name_fa": "لوازم سم‌سازی",
    "category": "kit",
    "cost": "50 gp",
    "cost_gp": 50,
    "weight_lb": 2,
    "yadollah_page": 301
  },
  {
    "id": "thieves-tools",
    "name": "Thieves' Tools",
    "name_fa": "ابزار دزدان",
    "category": "kit",
    "cost": "25 gp",
    "cost_gp": 25,
    "weight_lb": 1,
    "yadollah_page": 301
  },
  {
    "id": "bagpipes",
    "name": "Bagpipes",
    "name_fa": "نی‌انبان (Bagpipes)",
    "category": "instrument",
    "cost": "30 gp",
    "cost_gp": 30,
    "weight_lb": 6,
    "yadollah_page": 301
  },
  {
    "id": "drum",
    "name": "Drum",
    "name_fa": "طبل (Drum)",
    "category": "instrument",
    "cost": "6 gp",
    "cost_gp": 6,
    "weight_lb": 3,
    "yadollah_page": 301
  },
  {
    "id": "dulcimer",
    "name": "Dulcimer",
    "name_fa": "دالسیمر (Dulcimer)",
    "category": "instrument",
    "cost": "25 gp",
    "cost_gp": 25,
    "weight_lb": 10,
    "yadollah_page": 301
  },
  {
    "id": "flute",
    "name": "Flute",
    "name_fa": "فلوت (Flute)",
    "category": "instrument",
    "cost": "2 gp",
    "cost_gp": 2,
    "weight_lb": 1,
    "yadollah_page": 301
  },
  {
    "id": "lute",
    "name": "Lute",
    "name_fa": "لوت (Lute)",
    "category": "instrument",
    "cost": "35 gp",
    "cost_gp": 35,
    "weight_lb": 2,
    "yadollah_page": 301
  },
  {
    "id": "lyre",
    "name": "Lyre",
    "name_fa": "چنگ رومی (Lyre)",
    "category": "instrument",
    "cost": "30 gp",
    "cost_gp": 30,
    "weight_lb": 2,
    "yadollah_page": 301
  },
  {
    "id": "horn",
    "name": "Horn",
    "name_fa": "بوق (Horn)",
    "category": "instrument",
    "cost": "3 gp",
    "cost_gp": 3,
    "weight_lb": 2,
    "yadollah_page": 301
  },
  {
    "id": "pan-flute",
    "name": "Pan Flute",
    "name_fa": "موسیقار (Pan Flute)",
    "category": "instrument",
    "cost": "12 gp",
    "cost_gp": 12,
    "weight_lb": 2,
    "yadollah_page": 301
  },
  {
    "id": "shawm",
    "name": "Shawm",
    "name_fa": "شاوْم (Shawm)",
    "category": "instrument",
    "cost": "2 gp",
    "cost_gp": 2,
    "weight_lb": 1,
    "yadollah_page": 301
  },
  {
    "id": "viol",
    "name": "Viol",
    "name_fa": "ویول (Viol)",
    "category": "instrument",
    "cost": "30 gp",
    "cost_gp": 30,
    "weight_lb": 1,
    "yadollah_page": 301
  },
  {
    "id": "dice-set",
    "name": "Dice Set",
    "name_fa": "ست تاس",
    "category": "gaming",
    "cost": "1 sp",
    "cost_gp": 0.1,
    "weight_lb": 0,
    "yadollah_page": 301
  },
  {
    "id": "dragonchess-set",
    "name": "Dragonchess Set",
    "name_fa": "ست شطرنج اژدها",
    "category": "gaming",
    "cost": "1 gp",
    "cost_gp": 1,
    "weight_lb": 0.5,
    "yadollah_page": 301
  },
  {
    "id": "playing-card-set",
    "name": "Playing Card Set",
    "name_fa": "ست ورق",
    "category": "gaming",
    "cost": "5 sp",
    "cost_gp": 0.5,
    "weight_lb": 0,
    "yadollah_page": 301
  },
  {
    "id": "three-dragon-ante",
    "name": "Three-Dragon Ante Set",
    "name_fa": "ست بازی سه اژدها",
    "category": "gaming",
    "cost": "1 gp",
    "cost_gp": 1,
    "weight_lb": 0,
    "yadollah_page": 301
  }
];

/**
 * Helper: ability modifier (always rounds down per Yadollah's Guide p. 26 & p. 31)
 */
export function abilityMod(score) {
  return Math.floor((Number(score ?? 10) - 10) / 2);
}

/**
 * Automated Armor Class Calculator (Yadollah's Guide pp. 34, 291-292)
 * Supports Light (full DEX), Medium (DEX max +2), Heavy (no DEX + STR check),
 * Shield (+2 or custom bonus), Unarmored Defense (Barbarian/Monk), and misc bonus.
 */
export function calculateArmorClass({
  stats = {},
  equippedArmor = null,
  shieldBonus = 0,
  unarmoredMode = 'standard', // 'standard' | 'barbarian' | 'monk'
  miscBonus = 0,
} = {}) {
  const dexMod = abilityMod(stats.dex);
  const conMod = abilityMod(stats.con);
  const wisMod = abilityMod(stats.wis);
  const strScore = Number(stats.str ?? 10);

  let baseAc = 10 + dexMod;
  let stealthDisadvantage = false;
  let strWarning = false;

  if (equippedArmor && equippedArmor.category !== 'shield') {
    const armorBase = Number(equippedArmor.ac_base ?? 10);
    if (equippedArmor.add_dex) {
      const appliedDex =
        equippedArmor.dex_cap !== null && equippedArmor.dex_cap !== undefined
          ? Math.min(dexMod, Number(equippedArmor.dex_cap))
          : dexMod;
      baseAc = armorBase + appliedDex;
    } else {
      baseAc = armorBase;
    }
    stealthDisadvantage = Boolean(equippedArmor.stealth_disadvantage);
    if (equippedArmor.str_min && strScore < Number(equippedArmor.str_min)) {
      strWarning = true;
    }
  } else if (unarmoredMode === 'barbarian') {
    baseAc = 10 + dexMod + conMod;
  } else if (unarmoredMode === 'monk' && Number(shieldBonus) === 0) {
    baseAc = 10 + dexMod + wisMod;
  }

  const totalAc = baseAc + Number(shieldBonus || 0) + Number(miscBonus || 0);

  return {
    totalAc,
    stealthDisadvantage,
    strWarning,
  };
}

/**
 * Automated Weapon Attack & Damage Calculator (Yadollah's Guide pp. 34, 293-295)
 * Automatically picks STR vs DEX (supports Finesse auto-best, Ranged DEX, Thrown STR/Finesse),
 * adds Proficiency Bonus if proficient, supports Versatile two-handed die toggle & magic/fighting bonuses.
 */
export function calculateWeaponRoll(weapon, {
  stats = {},
  proficiencyBonus = 2,
  proficient = true,
  twoHanded = false,
  magicBonus = 0,
  damageBonus = 0,
} = {}) {
  const strMod = abilityMod(stats.str);
  const dexMod = abilityMod(stats.dex);
  const props = weapon.properties || [];
  const isFinesse = props.includes('finesse');

  let abilityUsed = 'STR';
  let mod = strMod;

  if (weapon.is_ranged) {
    if (isFinesse) {
      abilityUsed = dexMod >= strMod ? 'DEX' : 'STR';
      mod = Math.max(dexMod, strMod);
    } else {
      abilityUsed = 'DEX';
      mod = dexMod;
    }
  } else if (isFinesse) {
    abilityUsed = dexMod >= strMod ? 'DEX' : 'STR';
    mod = Math.max(dexMod, strMod);
  }

  const attackBonus = mod + (proficient ? Number(proficiencyBonus) : 0) + Number(magicBonus || 0);
  const totalDamageBonus = mod + Number(magicBonus || 0) + Number(damageBonus || 0);
  const baseDice = twoHanded && weapon.versatile_dice ? weapon.versatile_dice : weapon.damage_dice;

  let damageFormula = null;
  if (baseDice) {
    if (totalDamageBonus > 0) damageFormula = `${baseDice}+${totalDamageBonus}`;
    else if (totalDamageBonus < 0) damageFormula = `${baseDice}${totalDamageBonus}`;
    else damageFormula = baseDice;
  }

  return {
    abilityUsed,
    attackBonus,
    damageDice: baseDice,
    damageBonus: totalDamageBonus,
    damageFormula,
    damageType: weapon.damage_type || null,
  };
}

export default {
  CURRENCY_RATES,
  ARMOR_DON_DOFF,
  WEAPON_PROPERTIES,
  YADOLLAH_ARMORS,
  YADOLLAH_WEAPONS,
  YADOLLAH_PACKS,
  YADOLLAH_GEAR,
  YADOLLAH_TOOLS,
  abilityMod,
  calculateArmorClass,
  calculateWeaponRoll,
};
