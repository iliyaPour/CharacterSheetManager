// Complete D&D 5e Spell Compendium (361 Spells) — v1.5.0 Bilingual Update
// Indexed from Yadollah's Guide to D&D Chapter 11 (pp. 365-511) with PDF errata corrected,
// Persian display subtitles (`name_fa`), concise Persian functional summaries (`description_fa`),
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
    "yadollah_page": 365
  },
  {
    "id": "aid",
    "name": "Aid",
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
    "yadollah_page": 366
  },
  {
    "id": "alter-self",
    "name": "Alter Self",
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
    "yadollah_page": 367
  },
  {
    "id": "animal-messenger",
    "name": "Animal Messenger",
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
    "yadollah_page": 367
  },
  {
    "id": "animal-shapes",
    "name": "Animal Shapes",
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
    "yadollah_page": 368
  },
  {
    "id": "animate-objects",
    "name": "Animate Objects",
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
    "yadollah_page": 369
  },
  {
    "id": "antilife-shell",
    "name": "Antilife Shell",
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
    "yadollah_page": 369
  },
  {
    "id": "antimagic-field",
    "name": "Antimagic Field",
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
    "yadollah_page": 370
  },
  {
    "id": "antipathy-sympathy",
    "name": "Antipathy/Sympathy",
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
    "yadollah_page": 371
  },
  {
    "id": "arcane-eye",
    "name": "Arcane Eye",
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
    "yadollah_page": 372
  },
  {
    "id": "armor-of-agathys",
    "name": "Armor of Agathys",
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
    "yadollah_page": 373
  },
  {
    "id": "arms-of-hadar",
    "name": "Arms of Hadar",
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
    "yadollah_page": 373
  },
  {
    "id": "astral-projection",
    "name": "Astral Projection",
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
    "yadollah_page": 373
  },
  {
    "id": "augury",
    "name": "Augury",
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
    "yadollah_page": 374
  },
  {
    "id": "aura-of-life",
    "name": "Aura of Life",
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
    "yadollah_page": 376
  },
  {
    "id": "bane",
    "name": "Bane",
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
    "yadollah_page": 376
  },
  {
    "id": "banishing-smite",
    "name": "Banishing Smite",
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
    "yadollah_page": 377
  },
  {
    "id": "barkskin",
    "name": "Barkskin",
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
    "yadollah_page": 380
  },
  {
    "id": "blight",
    "name": "Blight",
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
    "yadollah_page": 381
  },
  {
    "id": "blink",
    "name": "Blink",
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
    "yadollah_page": 383
  },
  {
    "id": "call-lightning",
    "name": "Call Lightning",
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
    "yadollah_page": 383
  },
  {
    "id": "calm-emotions",
    "name": "Calm Emotions",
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
    "yadollah_page": 384
  },
  {
    "id": "chain-lightning",
    "name": "Chain Lightning",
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
    "yadollah_page": 384
  },
  {
    "id": "charm-person",
    "name": "Charm Person",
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
    "yadollah_page": 384
  },
  {
    "id": "chill-touch",
    "name": "Chill Touch",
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
    "yadollah_page": 385
  },
  {
    "id": "chromatic-orb",
    "name": "Chromatic Orb",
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
    "yadollah_page": 385
  },
  {
    "id": "circle-of-death",
    "name": "Circle of Death",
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
    "yadollah_page": 385
  },
  {
    "id": "circle-of-power",
    "name": "Circle of Power",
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
    "yadollah_page": 386
  },
  {
    "id": "clone",
    "name": "Clone",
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
    "yadollah_page": 386
  },
  {
    "id": "cloud-of-daggers",
    "name": "Cloud of Daggers",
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
    "yadollah_page": 387
  },
  {
    "id": "cloudkill",
    "name": "Cloudkill",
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
    "yadollah_page": 387
  },
  {
    "id": "color-spray",
    "name": "Color Spray",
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
    "yadollah_page": 388
  },
  {
    "id": "command",
    "name": "Command",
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
    "yadollah_page": 388
  },
  {
    "id": "commune",
    "name": "Commune",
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
    "yadollah_page": 391
  },
  {
    "id": "confusion",
    "name": "Confusion",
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
    "yadollah_page": 391
  },
  {
    "id": "conjure-animals",
    "name": "Conjure Animals",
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
    "yadollah_page": 392
  },
  {
    "id": "conjure-barrage",
    "name": "Conjure Barrage",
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
    "yadollah_page": 392
  },
  {
    "id": "conjure-celestial",
    "name": "Conjure Celestial",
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
    "yadollah_page": 393
  },
  {
    "id": "conjure-fey",
    "name": "Conjure Fey",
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
    "yadollah_page": 393
  },
  {
    "id": "conjure-minor-elementals",
    "name": "Conjure Minor Elementals",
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
    "yadollah_page": 394
  },
  {
    "id": "conjure-volley",
    "name": "Conjure Volley",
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
    "yadollah_page": 394
  },
  {
    "id": "conjure-woodland-beings",
    "name": "Conjure Woodland Beings",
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
    "yadollah_page": 394
  },
  {
    "id": "contact-other-plane",
    "name": "Contact Other Plane",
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
    "yadollah_page": 396
  },
  {
    "id": "continual-flame",
    "name": "Continual Flame",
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
    "yadollah_page": 397
  },
  {
    "id": "control-water",
    "name": "Control Water",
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
    "yadollah_page": 397
  },
  {
    "id": "control-weather",
    "name": "Control Weather",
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
    "yadollah_page": 398
  },
  {
    "id": "counterspell",
    "name": "Counterspell",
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
    "yadollah_page": 399
  },
  {
    "id": "create-food-and-water",
    "name": "Create Food and Water",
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
    "yadollah_page": 399
  },
  {
    "id": "create-undead",
    "name": "Create Undead",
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
    "yadollah_page": 400
  },
  {
    "id": "creation",
    "name": "Creation",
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
    "yadollah_page": 400
  },
  {
    "id": "crown-of-madness",
    "name": "Crown of Madness",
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
    "yadollah_page": 402
  },
  {
    "id": "darkvision",
    "name": "Darkvision",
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
    "yadollah_page": 403
  },
  {
    "id": "death-ward",
    "name": "Death Ward",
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
    "yadollah_page": 403
  },
  {
    "id": "demiplane",
    "name": "Demiplane",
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
    "yadollah_page": 404
  },
  {
    "id": "destructive-wave",
    "name": "Destructive Wave",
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
    "yadollah_page": 404
  },
  {
    "id": "detect-evil-and-good",
    "name": "Detect Evil and Good",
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
    "yadollah_page": 408
  },
  {
    "id": "dissonant-whispers",
    "name": "Dissonant Whispers",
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
    "yadollah_page": 408
  },
  {
    "id": "divine-favor",
    "name": "Divine Favor",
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
    "yadollah_page": 409
  },
  {
    "id": "dominate-monster",
    "name": "Dominate Monster",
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
    "yadollah_page": 410
  },
  {
    "id": "dominate-person",
    "name": "Dominate Person",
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
    "yadollah_page": 410
  },
  {
    "id": "drawmijs-instant-summons",
    "name": "Drawmij’s Instant Summons",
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
    "yadollah_page": 411
  },
  {
    "id": "dream",
    "name": "Dream",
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
    "yadollah_page": 412
  },
  {
    "id": "eldritch-blast",
    "name": "Eldritch Blast",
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
    "yadollah_page": 413
  },
  {
    "id": "elemental-weapon",
    "name": "Elemental Weapon",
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
    "yadollah_page": 413
  },
  {
    "id": "enhance-ability",
    "name": "Enhance Ability",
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
    "yadollah_page": 414
  },
  {
    "id": "enlarge-reduce",
    "name": "Enlarge/Reduce",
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
    "yadollah_page": 416
  },
  {
    "id": "evards-black-tentacles",
    "name": "Evard's Black Tentacles",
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
    "yadollah_page": 418
  },
  {
    "id": "faerie-fire",
    "name": "Faerie Fire",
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
    "yadollah_page": 418
  },
  {
    "id": "false-life",
    "name": "False Life",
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
    "yadollah_page": 419
  },
  {
    "id": "fear",
    "name": "Fear",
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
    "yadollah_page": 419
  },
  {
    "id": "feather-fall",
    "name": "Feather Fall",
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
    "yadollah_page": 420
  },
  {
    "id": "find-steed",
    "name": "Find Steed",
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
    "yadollah_page": 423
  },
  {
    "id": "fire-shield",
    "name": "Fire Shield",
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
    "yadollah_page": 423
  },
  {
    "id": "fireball",
    "name": "Fireball",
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
    "yadollah_page": 424
  },
  {
    "id": "flame-blade",
    "name": "Flame Blade",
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
    "yadollah_page": 424
  },
  {
    "id": "flaming-sphere",
    "name": "Flaming Sphere",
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
    "yadollah_page": 425
  },
  {
    "id": "flesh-to-stone",
    "name": "Flesh to Stone",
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
    "yadollah_page": 426
  },
  {
    "id": "fog-cloud",
    "name": "Fog Cloud",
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
    "yadollah_page": 426
  },
  {
    "id": "forbiddance",
    "name": "Forbiddance",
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
    "yadollah_page": 426
  },
  {
    "id": "forcecage",
    "name": "Forcecage",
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
    "yadollah_page": 427
  },
  {
    "id": "foresight",
    "name": "Foresight",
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
    "yadollah_page": 429
  },
  {
    "id": "geas",
    "name": "Geas",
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
    "yadollah_page": 429
  },
  {
    "id": "gentle-repose",
    "name": "Gentle Repose",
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
    "yadollah_page": 431
  },
  {
    "id": "glyph-of-warding",
    "name": "Glyph of Warding",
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
    "yadollah_page": 431
  },
  {
    "id": "goodberry",
    "name": "Goodberry",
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
    "yadollah_page": 433
  },
  {
    "id": "guardian-of-faith",
    "name": "Guardian of Faith",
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
    "yadollah_page": 434
  },
  {
    "id": "guidance",
    "name": "Guidance",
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
    "yadollah_page": 435
  },
  {
    "id": "hail-of-thorns",
    "name": "Hail of Thorns",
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
    "yadollah_page": 435
  },
  {
    "id": "hallow",
    "name": "Hallow",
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
    "yadollah_page": 436
  },
  {
    "id": "hallucinatory-terrain",
    "name": "Hallucinatory Terrain",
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
    "yadollah_page": 437
  },
  {
    "id": "harm",
    "name": "Harm",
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
    "yadollah_page": 439
  },
  {
    "id": "heroism",
    "name": "Heroism",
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
    "yadollah_page": 439
  },
  {
    "id": "hex",
    "name": "Hex",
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
    "yadollah_page": 440
  },
  {
    "id": "hold-monster",
    "name": "Hold Monster",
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
    "yadollah_page": 440
  },
  {
    "id": "hold-person",
    "name": "Hold Person",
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
    "yadollah_page": 440
  },
  {
    "id": "holy-aura",
    "name": "Holy Aura",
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
    "yadollah_page": 441
  },
  {
    "id": "hunger-of-hadar",
    "name": "Hunger of Hadar",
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
    "yadollah_page": 441
  },
  {
    "id": "hunters-mark",
    "name": "Hunter’s Mark",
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
    "yadollah_page": 441
  },
  {
    "id": "hypnotic-pattern",
    "name": "Hypnotic Pattern",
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
    "yadollah_page": 442
  },
  {
    "id": "ice-storm",
    "name": "Ice Storm",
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
    "yadollah_page": 442
  },
  {
    "id": "identify",
    "name": "Identify",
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
    "yadollah_page": 442
  },
  {
    "id": "illusory-script",
    "name": "Illusory Script",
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
    "yadollah_page": 443
  },
  {
    "id": "imprisonment",
    "name": "Imprisonment",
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
    "yadollah_page": 443
  },
  {
    "id": "incendiary-cloud",
    "name": "Incendiary Cloud",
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
    "yadollah_page": 444
  },
  {
    "id": "inflict-wounds",
    "name": "Inflict Wounds",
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
    "yadollah_page": 445
  },
  {
    "id": "invisibility",
    "name": "Invisibility",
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
    "yadollah_page": 445
  },
  {
    "id": "jump",
    "name": "Jump",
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
    "yadollah_page": 446
  },
  {
    "id": "leomunds-secret-chest",
    "name": "Leomund’s Secret Chest",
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
    "yadollah_page": 447
  },
  {
    "id": "leomunds-tiny-hut",
    "name": "Leomund’s Tiny Hut",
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
    "yadollah_page": 447
  },
  {
    "id": "lesser-restoration",
    "name": "Lesser Restoration",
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
    "yadollah_page": 449
  },
  {
    "id": "locate-animals-or-plants",
    "name": "Locate Animals or Plants",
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
    "yadollah_page": 450
  },
  {
    "id": "mage-armor",
    "name": "Mage Armor",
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
    "yadollah_page": 451
  },
  {
    "id": "magic-jar",
    "name": "Magic Jar",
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
    "yadollah_page": 452
  },
  {
    "id": "magic-missile",
    "name": "Magic Missile",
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
    "yadollah_page": 453
  },
  {
    "id": "magic-weapon",
    "name": "Magic Weapon",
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
    "yadollah_page": 453
  },
  {
    "id": "major-image",
    "name": "Major Image",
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
    "yadollah_page": 453
  },
  {
    "id": "mass-cure-wounds",
    "name": "Mass Cure Wounds",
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
    "yadollah_page": 454
  },
  {
    "id": "mass-heal",
    "name": "Mass Heal",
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
    "yadollah_page": 455
  },
  {
    "id": "maze",
    "name": "Maze",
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
    "yadollah_page": 457
  },
  {
    "id": "mind-blank",
    "name": "Mind Blank",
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
    "yadollah_page": 458
  },
  {
    "id": "mirage-arcane",
    "name": "Mirage Arcane",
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
    "yadollah_page": 460
  },
  {
    "id": "moonbeam",
    "name": "Moonbeam",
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
    "yadollah_page": 461
  },
  {
    "id": "mordenkainens-faithful-hound",
    "name": "Mordenkainen’s Faithful Hound",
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
    "yadollah_page": 461
  },
  {
    "id": "mordenkainens-private-sanctum",
    "name": "Mordenkainen’s Private Sanctum",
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
    "yadollah_page": 462
  },
  {
    "id": "mordenkainens-sword",
    "name": "Mordenkainen’s Sword",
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
    "yadollah_page": 463
  },
  {
    "id": "move-earth",
    "name": "Move Earth",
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
    "yadollah_page": 463
  },
  {
    "id": "nystuls-magic-aura",
    "name": "Nystul’s Magic Aura",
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
    "yadollah_page": 464
  },
  {
    "id": "otilukes-resilient-sphere",
    "name": "Otiluke’s Resilient Sphere",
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
    "yadollah_page": 468
  },
  {
    "id": "plane-shift",
    "name": "Plane Shift",
    "name_fa": "جابه جایی سطح",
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
    "yadollah_page": 469
  },
  {
    "id": "plant-growth",
    "name": "Plant Growth",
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
    "yadollah_page": 469
  },
  {
    "id": "poison-spray",
    "name": "Poison Spray",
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
    "yadollah_page": 469
  },
  {
    "id": "polymorph",
    "name": "Polymorph",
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
    "yadollah_page": 472
  },
  {
    "id": "prismatic-wall",
    "name": "Prismatic Wall",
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
    "yadollah_page": 472
  },
  {
    "id": "produce-flame",
    "name": "Produce Flame",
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
    "yadollah_page": 473
  },
  {
    "id": "programmed-illusion",
    "name": "Programmed Illusion",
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
    "yadollah_page": 474
  },
  {
    "id": "project-image",
    "name": "Project Image",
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
    "yadollah_page": 476
  },
  {
    "id": "raise-dead",
    "name": "Raise Dead",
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
    "yadollah_page": 476
  },
  {
    "id": "rarys-telepathic-bond",
    "name": "Rary’s Telepathic Bond",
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
    "yadollah_page": 477
  },
  {
    "id": "ray-of-sickness",
    "name": "Ray of Sickness",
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
    "yadollah_page": 478
  },
  {
    "id": "remove-curse",
    "name": "Remove Curse",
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
    "yadollah_page": 479
  },
  {
    "id": "reverse-gravity",
    "name": "Reverse Gravity",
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
    "yadollah_page": 479
  },
  {
    "id": "revivify",
    "name": "Revivify",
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
    "yadollah_page": 480
  },
  {
    "id": "rope-trick",
    "name": "Rope Trick",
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
    "yadollah_page": 480
  },
  {
    "id": "sanctuary",
    "name": "Sanctuary",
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
    "yadollah_page": 481
  },
  {
    "id": "searing-smite",
    "name": "Searing Smite",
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
    "yadollah_page": 483
  },
  {
    "id": "shapechange",
    "name": "Shapechange",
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
    "yadollah_page": 484
  },
  {
    "id": "shatter",
    "name": "Shatter",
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
    "yadollah_page": 484
  },
  {
    "id": "shield",
    "name": "Shield",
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
    "yadollah_page": 486
  },
  {
    "id": "silence",
    "name": "Silence",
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
    "yadollah_page": 486
  },
  {
    "id": "silent-image",
    "name": "Silent Image",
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
    "yadollah_page": 486
  },
  {
    "id": "simulacrum",
    "name": "Simulacrum",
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
    "yadollah_page": 487
  },
  {
    "id": "sleep",
    "name": "Sleep",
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
    "yadollah_page": 487
  },
  {
    "id": "sleet-storm",
    "name": "Sleet Storm",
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
    "yadollah_page": 488
  },
  {
    "id": "slow",
    "name": "Slow",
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
    "yadollah_page": 488
  },
  {
    "id": "spare-the-dying",
    "name": "Spare the Dying",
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
    "yadollah_page": 490
  },
  {
    "id": "spirit-guardians",
    "name": "Spirit Guardians",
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
    "yadollah_page": 491
  },
  {
    "id": "stone-shape",
    "name": "Stone Shape",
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
    "yadollah_page": 492
  },
  {
    "id": "stoneskin",
    "name": "Stoneskin",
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
    "yadollah_page": 492
  },
  {
    "id": "storm-of-vengeance",
    "name": "Storm of Vengeance",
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
    "yadollah_page": 492
  },
  {
    "id": "suggestion",
    "name": "Suggestion",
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
    "yadollah_page": 493
  },
  {
    "id": "sunburst",
    "name": "Sunburst",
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
    "yadollah_page": 494
  },
  {
    "id": "swift-quiver",
    "name": "Swift Quiver",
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
    "yadollah_page": 494
  },
  {
    "id": "tashas-hideous-laughter",
    "name": "Tasha’s Hideous Laughter",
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
    "yadollah_page": 498
  },
  {
    "id": "tensers-floating-disk",
    "name": "Tenser’s Floating Disk",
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
    "yadollah_page": 499
  },
  {
    "id": "thunderous-smite",
    "name": "Thunderous Smite",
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
    "yadollah_page": 500
  },
  {
    "id": "time-stop",
    "name": "Time Stop",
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
    "yadollah_page": 502
  },
  {
    "id": "true-seeing",
    "name": "True Seeing",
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
    "yadollah_page": 502
  },
  {
    "id": "true-strike",
    "name": "True Strike",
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
    "yadollah_page": 504
  },
  {
    "id": "wall-of-fire",
    "name": "Wall of Fire",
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
    "yadollah_page": 507
  },
  {
    "id": "water-breathing",
    "name": "Water Breathing",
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
    "yadollah_page": 508
  },
  {
    "id": "weird",
    "name": "Weird",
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
    "yadollah_page": 508
  },
  {
    "id": "wind-walk",
    "name": "Wind Walk",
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
    "yadollah_page": 511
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
 * Bilingual search across EN name, FA name, school, and FA summary.
 */
export function searchSpells(query, list = YADOLLAH_SPELLS) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return list;
  return list.filter(
    (sp) =>
      sp.name.toLowerCase().includes(q) ||
      (sp.name_fa && sp.name_fa.toLowerCase().includes(q)) ||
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
