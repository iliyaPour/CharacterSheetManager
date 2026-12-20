// Complete D&D 5e Rules Engine & Quick Reference Compendium
// Extracted directly from Yadollah's Guide to D&D:
//   - Chapter 8: Resting, 15 Conditions & 6 Exhaustion Levels (pp. 334-337)
//   - Chapter 9: Combat Order, 10 Standard Actions, Cover, AoO, Grapple/Shove, Mounted & Underwater (pp. 340-346)
//   - Chapter 10: Concentration Save Rules & Spell Area Shapes (pp. 352-353)
// Drop directly into: resources/js/data/yadollahRules.js

export const YADOLLAH_CONDITIONS = [
  {
    "id": "blinded",
    "name": "Blinded",
    "name_fa": "نابینا",
    "yadollah_page": 335,
    "breaks_concentration": false,
    "effects": [
      "Can't see; automatically fail any ability check that requires sight.",
      "Attack rolls against you have Advantage; your attack rolls have Disadvantage."
    ],
    "effects_fa": [
      "نمی‌توانید ببینید و به صورت خودکار در تمام Ability Checkهایی که نیاز به بینایی دارند شکست می‌خورید.",
      "Attack Roll ضد شما Advantage و Attack Roll شما Disadvantage دارد."
    ]
  },
  {
    "id": "charmed",
    "name": "Charmed",
    "name_fa": "شیفته",
    "yadollah_page": 335,
    "breaks_concentration": false,
    "effects": [
      "Can't attack the charmer or target them with harmful abilities or magical effects.",
      "The charmer has Advantage on any ability check to interact socially with you."
    ],
    "effects_fa": [
      "نمی‌توانید به کسی که شیفته‌اش هستید ضربه بزنید یا با قابلیت‌ها و جادوهای زیان‌آور به او آسیب برسانید.",
      "کسی که شیفته‌اش شده‌اید در تمام Ability Checkهای تعامل اجتماعی با شما Advantage دارد."
    ]
  },
  {
    "id": "deafened",
    "name": "Deafened",
    "name_fa": "ناشنوا",
    "yadollah_page": 335,
    "breaks_concentration": false,
    "effects": [
      "Can't hear; automatically fail any ability check that requires hearing."
    ],
    "effects_fa": [
      "نمی‌توانید بشنوید و به صورت خودکار در تمام Ability Checkهایی که نیاز به شنوایی دارند شکست می‌خورید."
    ]
  },
  {
    "id": "exhaustion",
    "name": "Exhaustion",
    "name_fa": "خستگی",
    "yadollah_page": 336,
    "breaks_concentration": false,
    "effects": [
      "Measured in 6 cumulative levels (L1: Disadv checks, L2: Half speed, L3: Disadv attacks/saves, L4: Half Max HP, L5: Speed 0, L6: Death).",
      "A Long Rest reduces Exhaustion by 1 level (provided you have ingested some food and drink)."
    ],
    "effects_fa": [
      "در ۶ سطح تجمعی اندازه‌گیری می‌شود (سطح ۱ تا ۶؛ هر سطح اثرات سطوح پایین‌تر را نیز حفظ می‌کند).",
      "استراحت بلند (Long Rest) با آب و غذای کافی، ۱ سطح از خستگی کم می‌کند."
    ]
  },
  {
    "id": "frightened",
    "name": "Frightened",
    "name_fa": "هراسان",
    "yadollah_page": 335,
    "breaks_concentration": false,
    "effects": [
      "Disadvantage on ability checks and attack rolls while the source of your fear is within line of sight.",
      "You can't willingly move closer to the source of your fear."
    ],
    "effects_fa": [
      "تا زمانی که منبع وحشت در میدان دید شما باشد در Ability Check و Attack Roll دیس‌ادونتج دارید.",
      "نمی‌توانید به میل خود به منبع وحشت نزدیک شوید."
    ]
  },
  {
    "id": "grappled",
    "name": "Grappled",
    "name_fa": "گلاویز",
    "yadollah_page": 335,
    "breaks_concentration": false,
    "effects": [
      "Your speed becomes 0 and can't benefit from any bonus to speed.",
      "Ends if the grappler is Incapacitated or if an effect moves you out of the grappler's reach."
    ],
    "effects_fa": [
      "سرعت شما ۰ می‌شود و هیچ بونوسی به آن اضافه نمی‌شود.",
      "با ناتوان شدن (Incapacitated) حریف یا دور شدن از دسترس او (مثلاً با Thunderwave) پایان می‌یابد."
    ]
  },
  {
    "id": "incapacitated",
    "name": "Incapacitated",
    "name_fa": "ناتوان",
    "yadollah_page": 336,
    "breaks_concentration": true,
    "effects": [
      "You can't take Actions or Reactions.",
      "Immediately breaks Concentration on spells."
    ],
    "effects_fa": [
      "نمی‌توانید Action یا Reaction انجام دهید.",
      "بلافاصله تمرکز (Concentration) شما روی اسپل‌ها را می‌شکند."
    ]
  },
  {
    "id": "invisible",
    "name": "Invisible",
    "name_fa": "نامرئی",
    "yadollah_page": 336,
    "breaks_concentration": false,
    "effects": [
      "Impossible to see without magic or a special sense (still detectable by sound/tracks).",
      "Attack rolls against you have Disadvantage; your attack rolls have Advantage."
    ],
    "effects_fa": [
      "بدون جادو یا حس ویژه قابل دیدن نیستید (صدا و ردپا همچنان ممکن است شنیده یا دیده شود).",
      "Attack Roll ضد شما Disadvantage و Attack Roll شما Advantage دارد."
    ]
  },
  {
    "id": "paralyzed",
    "name": "Paralyzed",
    "name_fa": "فلج",
    "yadollah_page": 336,
    "breaks_concentration": true,
    "effects": [
      "Incapacitated; can't move or speak; breaks Concentration.",
      "Automatically fail Strength and Dexterity saving throws.",
      "Attack rolls against you have Advantage; any hit from within 5 ft. is an automatic Critical Hit."
    ],
    "effects_fa": [
      "ناتوان (Incapacitated) هستید و نمی‌توانید حرکت یا صحبت کنید (تمرکز می‌شکند).",
      "در Saving Throwهای Strength و Dexterity به صورت خودکار شکست می‌خورید.",
      "حملات ضد شما Advantage دارند و هر ضربه‌ای از فاصله ۵ فوتی به صورت خودکار Critical حساب می‌شود."
    ]
  },
  {
    "id": "petrified",
    "name": "Petrified",
    "name_fa": "میخکوب",
    "yadollah_page": 336,
    "breaks_concentration": true,
    "effects": [
      "Transformed into solid inanimate substance (weight ×10, stops aging); Incapacitated, can't move/speak, unaware of surroundings.",
      "Attack rolls against you have Advantage; auto-fail STR and DEX saves.",
      "Resistance to all damage; immune to poison and disease (existing ones are suspended)."
    ],
    "effects_fa": [
      "به ماده بی‌جان (معمولاً سنگ) تبدیل می‌شوید (وزن ۱۰ برابر)؛ ناتوان و بی‌خبر از اطراف هستید.",
      "حملات ضد شما Advantage دارند و در تاس نجات STR و DEX خودکار شکست می‌خورید.",
      "مقابل تمام آسیب‌ها Resistance و نسبت به سم و بیماری مصونیت دارید."
    ]
  },
  {
    "id": "poisoned",
    "name": "Poisoned",
    "name_fa": "مسموم",
    "yadollah_page": 336,
    "breaks_concentration": false,
    "effects": [
      "Disadvantage on Attack Rolls and Ability Checks."
    ],
    "effects_fa": [
      "در Attack Roll و Ability Check دیس‌ادونتج (Disadvantage) دارید."
    ]
  },
  {
    "id": "prone",
    "name": "Prone",
    "name_fa": "دَمَر",
    "yadollah_page": 336,
    "breaks_concentration": false,
    "effects": [
      "Can only crawl unless you spend half your speed to stand up.",
      "Disadvantage on your Attack Rolls.",
      "Attack rolls against you from within 5 ft. have Advantage; attacks from farther than 5 ft. have Disadvantage."
    ],
    "effects_fa": [
      "فقط سینه‌خیز حرکت می‌کنید مگر اینکه نصف سرعت خود را برای ایستادن خرج کنید.",
      "در Attack Rollهای خود Disadvantage دارید.",
      "حمله دشمن در فاصله ۵ فوتی علیه شما Advantage و حمله از دورتر از ۵ فوت Disadvantage دارد."
    ]
  },
  {
    "id": "restrained",
    "name": "Restrained",
    "name_fa": "مهار",
    "yadollah_page": 337,
    "breaks_concentration": false,
    "effects": [
      "Speed becomes 0 and can't benefit from bonuses.",
      "Attack rolls against you have Advantage; your attack rolls have Disadvantage.",
      "Disadvantage on Dexterity saving throws."
    ],
    "effects_fa": [
      "سرعت شما ۰ می‌شود و چیزی به آن اضافه نمی‌شود.",
      "Attack Roll ضد شما Advantage و Attack Roll شما Disadvantage دارد.",
      "در Dexterity Saving Throw دیس‌ادونتج دارید."
    ]
  },
  {
    "id": "stunned",
    "name": "Stunned",
    "name_fa": "شوکه",
    "yadollah_page": 337,
    "breaks_concentration": true,
    "effects": [
      "Incapacitated, can't move, and can speak only falteringly; breaks Concentration.",
      "Automatically fail Strength and Dexterity saving throws.",
      "Attack rolls against you have Advantage."
    ],
    "effects_fa": [
      "ناتوان (Incapacitated) هستید، نمی‌توانید حرکت کنید و شکسته صحبت می‌کنید (تمرکز می‌شکند).",
      "در Saving Throwهای Strength و Dexterity خودکار شکست می‌خورید.",
      "Attack Roll ضد شما Advantage دارد."
    ]
  },
  {
    "id": "unconscious",
    "name": "Unconscious",
    "name_fa": "بی‌هوش",
    "yadollah_page": 337,
    "breaks_concentration": true,
    "effects": [
      "Incapacitated, can't move or speak, unaware of surroundings; drop everything held and fall Prone; breaks Concentration.",
      "Automatically fail Strength and Dexterity saving throws.",
      "Attack rolls against you have Advantage; any hit from within 5 ft. is an automatic Critical Hit."
    ],
    "effects_fa": [
      "ناتوان و بی‌خبر از اطراف هستید؛ هرچه در دست دارید می‌افتد و دَمَر (Prone) می‌شوید (تمرکز می‌شکند).",
      "در Saving Throwهای Strength و Dexterity خودکار شکست می‌خورید.",
      "حملات ضد شما Advantage دارند و هر ضربه‌ای از ۵ فوتی خودکار Critical است."
    ]
  }
];

export const EXHAUSTION_LEVELS = [
  {
    "level": 1,
    "effect": "Disadvantage on Ability Checks",
    "effect_fa": "Disadvantage در Ability Checkها"
  },
  {
    "level": 2,
    "effect": "Speed halved",
    "effect_fa": "سرعت حرکت نصف می‌شود"
  },
  {
    "level": 3,
    "effect": "Disadvantage on Attack Rolls and Saving Throws",
    "effect_fa": "Disadvantage در Attack Roll و Saving Throw"
  },
  {
    "level": 4,
    "effect": "Hit Point Maximum halved",
    "effect_fa": "حداکثر جان (Max HP) نصف می‌شود"
  },
  {
    "level": 5,
    "effect": "Speed reduced to 0",
    "effect_fa": "سرعت به ۰ می‌رسد"
  },
  {
    "level": 6,
    "effect": "Death",
    "effect_fa": "مرگ"
  }
];

export const COMBAT_ACTIONS = [
  {
    "id": "attack",
    "name": "Attack",
    "name_fa": "حمله (Attack)",
    "economy": "action",
    "yadollah_page": 342,
    "summary": "Make one melee, ranged, or unarmed attack (or more with Extra Attack). Can replace an attack with Grapple or Shove.",
    "summary_fa": "ضربه زدن با سلاح نزدیک‌زن، دوربرد یا بدون سلاح (یا چند ضربه با Extra Attack). امکان جایگزینی با Grapple یا Shove."
  },
  {
    "id": "cast-a-spell",
    "name": "Cast a Spell",
    "name_fa": "اجرای اسپل (Cast a Spell)",
    "economy": "action",
    "yadollah_page": 342,
    "summary": "Cast a spell with a casting time of 1 Action. (Bonus Action spells restrict same-turn action spells to 1-action Cantrips.)",
    "summary_fa": "اجرای جادویی با زمان ۱ اکشن. (اگر با بونس اکشن اسپل بزنید، در همان نوبت فقط کنتریپ ۱ اکشنی می‌توانید بزنید.)"
  },
  {
    "id": "dash",
    "name": "Dash",
    "name_fa": "دویدن (Dash)",
    "economy": "action",
    "yadollah_page": 342,
    "summary": "Gain extra movement for the current turn equal to your Speed (e.g., 30 ft. becomes 60 ft.).",
    "summary_fa": "علاوه بر حرکت عادی نوبت خود، به اندازه سرعتتان حرکت اضافه به دست می‌آورید (مثلاً ۳۰ فوت ← ۶۰ فوت)."
  },
  {
    "id": "disengage",
    "name": "Disengage",
    "name_fa": "خروج ایمن (Disengage)",
    "economy": "action",
    "yadollah_page": 342,
    "summary": "Your movement doesn't provoke Opportunity Attacks (AoO) for the rest of the turn.",
    "summary_fa": "تا پایان نوبت، عبور و دور شدن از کنار دشمنان باعث خوردن حمله فرصت‌طلبانه (AoO) نمی‌شود."
  },
  {
    "id": "dodge",
    "name": "Dodge",
    "name_fa": "جاخالی (Dodge)",
    "economy": "action",
    "yadollah_page": 342,
    "summary": "Until your next turn, attacks against you have Disadvantage (if you can see the attacker) and you have Advantage on DEX saves.",
    "summary_fa": "تا نوبت بعدی شما: حملات علیه شما Disadvantage دارند و روی Dexterity Saving Throwهای خود Advantage می‌گیرید."
  },
  {
    "id": "help",
    "name": "Help",
    "name_fa": "کمک (Help)",
    "economy": "action",
    "yadollah_page": 342,
    "summary": "Grant an ally Advantage on their next Ability Check, or on their next Attack Roll against a foe within 5 ft. of you.",
    "summary_fa": "به یکی از یاران روی Ability Check یا حمله بعدی‌اش علیه دشمن ۵ فوتی خود Advantage می‌دهید."
  },
  {
    "id": "hide",
    "name": "Hide",
    "name_fa": "مخفی شدن (Hide)",
    "economy": "action",
    "yadollah_page": 342,
    "summary": "Make a Dexterity (Stealth) check in an attempt to hide (requires appropriate cover/obscurement per DM).",
    "summary_fa": "ریختن چک Dexterity (Stealth) برای پنهان شدن (با توجه به نور و پوشش محیط با تأیید DM)."
  },
  {
    "id": "ready",
    "name": "Ready",
    "name_fa": "آماده‌باش (Ready)",
    "economy": "action",
    "yadollah_page": 342,
    "summary": "Set a trigger and ready an action (or movement) to execute later in the round using your Reaction. Readying a spell requires Concentration.",
    "summary_fa": "تعیین شرط برای اجرای اکشن در ادامه راند با Reaction. (آماده کردن اسپل نیاز به تمرکز/Concentration دارد.)"
  },
  {
    "id": "search",
    "name": "Search",
    "name_fa": "جستجو (Search)",
    "economy": "action",
    "yadollah_page": 342,
    "summary": "Devote your attention to finding something hidden via a Wisdom (Perception) or Intelligence (Investigation) check.",
    "summary_fa": "جستجو برای یافتن دشمن یا شیء پنهان با چک Perception یا Investigation."
  },
  {
    "id": "use-an-object",
    "name": "Use an Object",
    "name_fa": "استفاده از آیتم (Use an Object)",
    "economy": "action",
    "yadollah_page": 342,
    "summary": "Interact with a second object or use an item that requires an action (e.g., drinking a Potion of Healing or throwing Acid).",
    "summary_fa": "استفاده از آیتم‌های زمان‌بر (مثل نوشیدن معجون درمان یا پرتاب اسید) یا تعامل با دومین شیء در نوبت."
  }
];

export const COVER_RULES = [
  {
    "id": "none",
    "name": "No Cover",
    "name_fa": "بدون پوشش",
    "ac_bonus": 0,
    "dex_save_bonus": 0,
    "blocks_direct_target": false,
    "yadollah_page": 345,
    "summary": "Exposed target with no cover bonus.",
    "summary_fa": "هدف بدون پوشش و بدون بونوس دفاعی."
  },
  {
    "id": "half",
    "name": "Half Cover",
    "name_fa": "نیم‌پوشش (Half Cover)",
    "ac_bonus": 2,
    "dex_save_bonus": 2,
    "blocks_direct_target": false,
    "yadollah_page": 345,
    "summary": "+2 to AC and DEX Saving Throws (at least half the body obscured: low wall, furniture, narrow tree, or another creature).",
    "summary_fa": "+۲ به AC و Dexterity Saving Throw (حداقل نیمی از بدن پشت دیوار کوتاه، درخت باریک یا موجودی دیگر باشد)."
  },
  {
    "id": "three-quarters",
    "name": "Three-Quarters Cover",
    "name_fa": "سه‌چهارم پوشش (3/4 Cover)",
    "ac_bonus": 5,
    "dex_save_bonus": 5,
    "blocks_direct_target": false,
    "yadollah_page": 345,
    "summary": "+5 to AC and DEX Saving Throws (at least three-quarters obscured: arrow slit, portcullis, thick tree trunk).",
    "summary_fa": "+۵ به AC و Dexterity Saving Throw (حداقل سه‌چهارم بدن پشت تنه درخت قطور یا مزغل پوشانده شده باشد)."
  },
  {
    "id": "full",
    "name": "Full Cover",
    "name_fa": "پوشش کامل (Full Cover)",
    "ac_bonus": 0,
    "dex_save_bonus": 0,
    "blocks_direct_target": true,
    "yadollah_page": 345,
    "summary": "Completely concealed; cannot be targeted directly by an attack or spell (area effects may still reach around).",
    "summary_fa": "کاملاً پوشانده شده؛ نمی‌توان به صورت مستقیم هدف حمله یا اسپل قرار داد (مگر از طریق اثرات منطقه‌ای)."
  }
];

export const SPECIAL_COMBAT_RULES = [
  {
    "id": "aoo",
    "name": "Attack of Opportunity (AoO)",
    "name_fa": "حمله فرصت‌طلبانه (AoO)",
    "yadollah_page": 344,
    "summary": "Reaction melee attack when a hostile creature you can see willingly moves out of your reach without Disengaging or teleporting.",
    "summary_fa": "حمله نزدیک با Reaction وقتی دشمن قابل رؤیت بدون Disengage یا تلپورت از دسترس شما خارج شود."
  },
  {
    "id": "two-weapon",
    "name": "Two-Weapon Fighting",
    "name_fa": "مبارزه با دو سلاح",
    "yadollah_page": 344,
    "summary": "When attacking with a Light melee weapon, use a Bonus Action to attack with a different Light melee weapon in your off-hand (don't add positive ability mod to off-hand damage).",
    "summary_fa": "با دو سلاح Light در دو دست، ضربه اول با Action و ضربه دوم با Bonus Action (مادیفایر مثبت به دمیج دست دوم اضافه نمی‌شود)."
  },
  {
    "id": "grappling",
    "name": "Grappling",
    "name_fa": "گلاویز شدن (Grappling)",
    "yadollah_page": 344,
    "summary": "Replaces 1 attack (free hand required, target <= 1 size larger): your Athletics vs target's Athletics or Acrobatics (defender wins ties). Moving a grappled target halves your speed.",
    "summary_fa": "جایگزین یک ضربه Attack (یک دست آزاد، هدف حداکثر ۱ سایز بزرگ‌تر): Athletics شما مقابل Athletics یا Acrobatics هدف (تساوی به نفع مدافع)."
  },
  {
    "id": "shoving",
    "name": "Shoving",
    "name_fa": "هُل دادن (Shoving)",
    "yadollah_page": 344,
    "summary": "Replaces 1 attack (target <= 1 size larger): your Athletics vs target's Athletics or Acrobatics to knock target Prone or push 5 ft. away.",
    "summary_fa": "جایگزین یک ضربه Attack: چک Athletics شما مقابل Athletics یا Acrobatics هدف برای انداختن روی زمین (Prone) یا هل دادن ۵ فوت عقب."
  },
  {
    "id": "concentration",
    "name": "Concentration",
    "name_fa": "تمرکز (Concentration)",
    "yadollah_page": 352,
    "summary": "Only 1 Concentration spell at a time. Taking damage triggers a CON Save: DC = max(10, floor(damage / 2)) per damage source. Broken automatically by Incapacitated or death.",
    "summary_fa": "فقط یک اسپل تمرکزی در لحظه. هنگام دمیج خوردن: CON Save با DC برابر حداکثر ۱۰ یا نصف دمیج (گرد به پایین). با Incapacitated یا مرگ می‌شکند."
  },
  {
    "id": "mounted",
    "name": "Mounted Combat",
    "name_fa": "مبارزه سواره (Mounted)",
    "yadollah_page": 345,
    "summary": "Mounting or dismounting costs half your speed. Controlled mounts share your Initiative and can only Dash, Disengage, or Dodge.",
    "summary_fa": "سوار یا پیاده شدن نصف سرعت را مصرف می‌کند. مرکب تحت کنترل هم‌نوبت شماست و فقط Dash، Disengage یا Dodge انجام می‌دهد."
  },
  {
    "id": "underwater",
    "name": "Underwater Combat",
    "name_fa": "مبارزه زیر آب",
    "yadollah_page": 346,
    "summary": "Without swim speed, melee attacks have Disadvantage except Dagger, Javelin, Shortsword, Spear, Trident. Ranged attacks miss beyond normal range. Fully immersed targets have Fire Resistance.",
    "summary_fa": "بدون سرعت شنا، حملات نزدیک Disadvantage دارند جز Dagger/Javelin/Shortsword/Spear/Trident. موجودات کاملاً زیر آب به آتش Resistance دارند."
  }
];

export const SPELL_AREA_SHAPES = [
  {
    "id": "cone",
    "name": "Cone",
    "name_fa": "مخروط (Cone)",
    "yadollah_page": 353,
    "summary": "Extends from point of origin; width at any point equals distance from origin.",
    "summary_fa": "از نقطه مبدأ گسترش می‌یابد؛ عرض مخروط در هر نقطه برابر فاصله از مبدأ است."
  },
  {
    "id": "cube",
    "name": "Cube",
    "name_fa": "مکعب (Cube)",
    "yadollah_page": 353,
    "summary": "Origin lies anywhere on one face of the cube; size is the length of each side.",
    "summary_fa": "نقطه مبدأ روی یکی از وجوه مکعب است؛ اندازه برابر طول هر ضلع است."
  },
  {
    "id": "cylinder",
    "name": "Cylinder",
    "name_fa": "استوانه (Cylinder)",
    "yadollah_page": 353,
    "summary": "Origin is center of the circle of given radius at base or top; extends by height.",
    "summary_fa": "مبدأ مرکز دایره با شعاع مشخص است و به اندازه ارتفاع امتداد می‌یابد."
  },
  {
    "id": "line",
    "name": "Line",
    "name_fa": "خط (Line)",
    "yadollah_page": 353,
    "summary": "Extends in a straight path from origin for its length and width.",
    "summary_fa": "در مسیر مستقیم از مبدأ به طول و عرض مشخص گسترش می‌یابد."
  },
  {
    "id": "sphere",
    "name": "Sphere",
    "name_fa": "کُره (Sphere)",
    "yadollah_page": 353,
    "summary": "Extends outward in all directions from origin by its radius (origin is included).",
    "summary_fa": "از نقطه مبدأ به اندازه شعاع در تمام جهات پخش می‌شود (مبدأ شامل اثر است)."
  }
];

export const REST_RULES = {
  "short_rest": {
    "duration": "At least 1 hour",
    "duration_fa": "حداقل ۱ ساعت",
    "yadollah_page": 334,
    "summary": "Spend one or more Hit Dice to regain HP (roll + CON mod per die). Restores Warlock Pact Magic slots and Short Rest class resources (Action Surge, Ki, Channel Divinity, Second Wind, Wild Shape, etc.).",
    "summary_fa": "خرج یک یا چند Hit Dice برای بازیابی جان (تاس + مادیفایر CON). بازیابی اسلات‌های Pact Magic وارلاک و منابع استراحت کوتاه (Action Surge، Ki، Channel Divinity، Second Wind و...)."
  },
  "long_rest": {
    "duration": "At least 8 hours (6h sleep + 2h light activity)",
    "duration_fa": "حداقل ۸ ساعت (۶ ساعت خواب + ۲ ساعت فعالیت سبک)",
    "yadollah_page": 335,
    "summary": "Requires >= 1 HP at start (max 1 per 24h). Restores full Max HP, all Spell Slots, up to half of total Hit Dice (min 1, rounded down), and reduces Exhaustion by 1 level (if fed & hydrated).",
    "summary_fa": "نیاز به حداقل ۱ HP در شروع (حداکثر ۱ بار در ۲۴ ساعت). بازیابی کامل Max HP، تمام اسپل اسلات‌ها، حداکثر نصف کل Hit Diceها (حداقل ۱، گرد به پایین) و کاهش ۱ سطح خستگی."
  }
};

/**
 * Calculate Concentration Constitution Saving Throw DC when taking damage (Yadollah p. 352).
 * Rule: DC = max(10, floor(damage / 2)). War Caster feat grants Advantage.
 */
export function calculateConcentrationSave(damageTaken, { hasWarCaster = false } = {}) {
  const dmg = Math.max(0, Number(damageTaken) || 0);
  const dc = Math.max(10, Math.floor(dmg / 2));
  return {
    triggered: dmg > 0,
    damageTaken: dmg,
    dc,
    ability: 'CON',
    advantage: Boolean(hasWarCaster),
    yadollah_page: 352,
  };
}

/**
 * Check if any active condition automatically breaks Concentration (Yadollah p. 352).
 */
export function doesConditionBreakConcentration(activeConditionIds = []) {
  const breaking = new Set(
    YADOLLAH_CONDITIONS.filter((c) => c.breaks_concentration).map((c) => c.id)
  );
  return (activeConditionIds || []).some((id) => breaking.has(String(id).toLowerCase()));
}

/**
 * Compute cumulative mechanical effects of Exhaustion Level 0-6 (Yadollah p. 336).
 */
export function getExhaustionEffects(level = 0) {
  const lvl = Math.max(0, Math.min(6, Number(level) || 0));
  const activeLevels = EXHAUSTION_LEVELS.filter((e) => e.level <= lvl);

  return {
    level: lvl,
    activeLevels,
    disadvantageAbilityChecks: lvl >= 1,
    speedMultiplier: lvl >= 5 ? 0 : lvl >= 2 ? 0.5 : 1,
    disadvantageAttacksAndSaves: lvl >= 3,
    maxHpMultiplier: lvl >= 4 ? 0.5 : 1,
    isDead: lvl >= 6,
  };
}

/**
 * Lookup Cover AC & DEX Save bonuses (Yadollah p. 345).
 */
export function getCoverBonus(coverId = 'none') {
  const rule = COVER_RULES.find((c) => c.id === coverId) || COVER_RULES[0];
  return {
    id: rule.id,
    name: rule.name,
    name_fa: rule.name_fa,
    acBonus: rule.ac_bonus,
    dexSaveBonus: rule.dex_save_bonus,
    blocksDirectTarget: rule.blocks_direct_target,
  };
}

/**
 * Exact Long Rest Recovery Calculator (Yadollah p. 335).
 * Recovers up to half of total Hit Dice (rounded down, minimum 1) and reduces Exhaustion by 1.
 */
export function calculateLongRestRecovery({
  totalHitDice = 1,
  spentHitDice = 0,
  exhaustionLevel = 0,
  currentHp = 1,
  fedAndHydrated = true,
} = {}) {
  const total = Math.max(1, Number(totalHitDice) || 1);
  const spent = Math.max(0, Math.min(total, Number(spentHitDice) || 0));
  const exh = Math.max(0, Math.min(6, Number(exhaustionLevel) || 0));

  if (Number(currentHp) < 1) {
    return {
      canBenefit: false,
      reason: 'Character must have at least 1 HP at the start of a Long Rest.',
      reason_fa: 'برای بهره‌مندی از استراحت بلند باید در شروع استراحت حداقل ۱ جان (HP) داشته باشید.',
      hitDiceRecovered: 0,
      newSpentHitDice: spent,
      newExhaustionLevel: exh,
    };
  }

  const maxRecoverable = Math.max(1, Math.floor(total / 2));
  const hitDiceRecovered = Math.min(spent, maxRecoverable);
  const newSpentHitDice = Math.max(0, spent - hitDiceRecovered);
  const newExhaustionLevel = fedAndHydrated && exh > 0 && exh < 6 ? exh - 1 : exh;

  return {
    canBenefit: true,
    reason: null,
    reason_fa: null,
    maxRecoverableHitDice: maxRecoverable,
    hitDiceRecovered,
    newSpentHitDice,
    newExhaustionLevel,
  };
}

export default {
  YADOLLAH_CONDITIONS,
  EXHAUSTION_LEVELS,
  COMBAT_ACTIONS,
  COVER_RULES,
  SPECIAL_COMBAT_RULES,
  SPELL_AREA_SHAPES,
  REST_RULES,
  calculateConcentrationSave,
  doesConditionBreakConcentration,
  getExhaustionEffects,
  getCoverBonus,
  calculateLongRestRecovery,
};
