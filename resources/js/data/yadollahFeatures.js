// Complete D&D 5e Features Compendium — v1.6.1
// Aligned with Yadollah's Guide to D&D:
//   - 13 Core Classes (112 features, Ch. 3 pp. 68-260)
//   - 90 Subclasses (441 features, incl. all 6 Warlock patrons, Ch. 3 pp. 74-260)
//   - 9 Races + Subraces + Variant Human (43 traits, Ch. 2 pp. 39-65)
//   - 13 Backgrounds (13 features, Ch. 4 pp. 266-287)
// Includes bilingual EN/FA titles & concise mechanical summaries, exact page numbers,
// action economy tags, resource tracker links (`uses_key`), and rollable metadata (`roll_config`).
// Known PDF copy-paste typos corrected & noted inline:
//   - Barbarian Primal Champion (L20, p.93 typo prints L2)
//   - Artificer Magic Item Master (L18, p.74 typo prints L16)
//   - Fighter Extra Attack (3) = 4 attacks (p.145) & Battle Master d12 at L18 (p.150 typo prints L10)
//   - Monk Open Hand Quivering Palm = 10d10 Necrotic on save (p.166 typo prints 1d10)
//   - Paladin Divine Smite bonus vs Undead/Fiend (p.172 prints Construct)
//   - Paladin Oath of the Crown L20 = Exalted Champion (p.179 typo prints Elder Champion)
//   - Ranger Beast Master L15 = Share Spells (p.195 misprints Ancients Aura text)
//   - Ranger Monster Slayer L15 = Slayer's Counter (p.199 typo prints Spectral Defense)
//   - Cleric Grave Domain L6 = Sentinel at Death's Door (omitted in p.121; standard XGE L6)
//   - Rogue Swashbuckler L17 = Master Duelist (p.210 typo prints Sudden Strike)
//   - Sorcerer Wild Magic L6/L18 = Bend Luck / Spell Bombardment (p.224 typos print Elemental Affinity / Draconic Presence)
//   - Wizard Illusion L10 = Illusory Self (p.254 typo prints Illusory Step)
//   - Fighter Samurai L10/L15 = Tireless Spirit / Rapid Strike (p.154 level labels swapped)
// Drop directly into: resources/js/data/yadollahFeatures.js

export const CLASS_FEATURES = {
  "Artificer": [
    {
      "id": "artificer-magical-tinkering",
      "name": "Magical Tinkering",
      "name_fa": "جادوگری ابزار",
      "level_unlocked": 1,
      "yadollah_page": 69,
      "action_type": "action",
      "summary": "Imbue Tiny nonmagical objects (up to INT mod, min 1) with light, 6s audio, odor/sound, or visual cue.",
      "summary_fa": "افزودن نور، صدای ۶ ثانیه‌ای، بو یا تصویر به اشیاء کوچک (حداکثر برابر مادیفایر INT، حداقل ۱)."
    },
    {
      "id": "artificer-spellcasting",
      "name": "Spellcasting",
      "name_fa": "جادوگری",
      "level_unlocked": 1,
      "yadollah_page": 70,
      "action_type": "special",
      "summary": "Prepare INT mod + floor(Artificer Lvl / 2) Artificer spells daily using Thieves'/Artisan's Tools as focus; includes Ritual Casting.",
      "summary_fa": "آماده‌سازی روزانه INT + نصف لول آرتیفیسر با ابزار به‌عنوان Focus؛ شامل Ritual Casting."
    },
    {
      "id": "artificer-infuse-item",
      "name": "Infuse Item",
      "name_fa": "تزریق جادو (Infusion)",
      "level_unlocked": 2,
      "yadollah_page": 71,
      "action_type": "passive",
      "summary": "Infuse nonmagical items at end of Long Rest using known Artificer Infusions (scales at L6/10/14/18).",
      "summary_fa": "جادویی کردن اشیاء عادی در پایان استراحت بلند با Infusionهای آرتیفیسر (افزایش تعداد در لول ۶/۱۰/۱۴/۱۸)."
    },
    {
      "id": "artificer-right-tool",
      "name": "The Right Tool for the Job",
      "name_fa": "ابزار مناسب کار",
      "level_unlocked": 3,
      "yadollah_page": 72,
      "action_type": "special",
      "summary": "Spend 1 hour to magically conjure one set of Artisan's Tools within 5 ft.",
      "summary_fa": "با ۱ ساعت کار یک ست Artisan's Tools در ۵ فوتی خود ایجاد کنید."
    },
    {
      "id": "artificer-tool-expertise",
      "name": "Tool Expertise",
      "name_fa": "تخصص ابزار",
      "level_unlocked": 6,
      "yadollah_page": 72,
      "action_type": "passive",
      "summary": "Double Proficiency Bonus on any ability check using a tool you are proficient with.",
      "summary_fa": "دو برابر شدن Proficiency Bonus روی تمام چک‌های ابزارهایی که در آن‌ها مهارت دارید."
    },
    {
      "id": "artificer-flash-of-genius",
      "name": "Flash of Genius",
      "name_fa": "جرقه نبوغ",
      "level_unlocked": 7,
      "yadollah_page": 72,
      "action_type": "reaction",
      "summary": "Add INT mod to an ability check or saving throw within 30 ft. (INT mod uses/Long Rest, min 1).",
      "summary_fa": "افزودن مادیفایر INT به یک Check یا Save در ۳۰ فوتی (تعداد استفاده = مادیفایر INT در هر استراحت بلند).",
      "uses_key": "flash_of_genius",
      "roll_config": {
        "kind": "check",
        "mod_formula": "int_mod",
        "label": "Flash of Genius",
        "resource_key": "flash_of_genius",
        "resource_cost": 1
      }
    },
    {
      "id": "artificer-magic-item-adept",
      "name": "Magic Item Adept",
      "name_fa": "آشنایی با اشیاء جادویی",
      "level_unlocked": 10,
      "yadollah_page": 73,
      "action_type": "passive",
      "summary": "Attune up to 4 magic items; craft Common/Uncommon items in 1/4 time and 1/2 gold.",
      "summary_fa": "سقف Attunement برابر ۴؛ ساخت اشیاء Common/Uncommon با یک‌چهارم زمان و نصف هزینه."
    },
    {
      "id": "artificer-spell-storing-item",
      "name": "Spell-Storing Item",
      "name_fa": "شیء ذخیره‌ساز اسپل",
      "level_unlocked": 11,
      "yadollah_page": 73,
      "action_type": "special",
      "summary": "Store a 1st- or 2nd-level 1-Action Artificer spell in a weapon/focus (2 x INT mod uses, min 2).",
      "summary_fa": "ذخیره یک اسپل سطح ۱ یا ۲ (۱ اکشنی) در سلاح یا Focus با تعداد مصرف ۲×INT (حداقل ۲)."
    },
    {
      "id": "artificer-magic-item-savant",
      "name": "Magic Item Savant",
      "name_fa": "استاد اشیاء جادویی",
      "level_unlocked": 14,
      "yadollah_page": 73,
      "action_type": "passive",
      "summary": "Attune up to 5 magic items; ignore class, race, spell, and level requirements on magic items.",
      "summary_fa": "سقف Attunement برابر ۵؛ نادیده گرفتن پیش‌نیازهای کلاس، نژاد، اسپل و سطح روی اشیاء جادویی."
    },
    {
      "id": "artificer-magic-item-master",
      "name": "Magic Item Master",
      "name_fa": "ارباب اشیاء جادویی",
      "level_unlocked": 18,
      "yadollah_page": 74,
      "action_type": "passive",
      "summary": "Attune up to 6 magic items at once (table p. 68 confirms L18).",
      "summary_fa": "سقف Attunement هم‌زمان برابر ۶ شیء جادویی (طبق جدول ص ۶۸ در لول ۱۸)."
    },
    {
      "id": "artificer-soul-of-artifice",
      "name": "Soul of Artifice",
      "name_fa": "روح صنعتگری",
      "level_unlocked": 20,
      "yadollah_page": 74,
      "action_type": "reaction",
      "summary": "+1 to all saving throws per attuned item; Reaction at 0 HP ends 1 infusion to stay at 1 HP.",
      "summary_fa": "+۱ به تمام Saveها به ازای هر شیء Attune؛ ری‌اکشن در ۰ HP با پایان دادن ۱ Infusion روی ۱ HP بمانید."
    }
  ],
  "Barbarian": [
    {
      "id": "barbarian-rage",
      "name": "Rage",
      "name_fa": "خشم (Rage)",
      "level_unlocked": 1,
      "yadollah_page": 90,
      "action_type": "bonus",
      "summary": "1 min (no Heavy Armor): Adv on STR checks/saves, +2..+4 melee STR damage, Resistance to BPS.",
      "summary_fa": "۱ دقیقه (بدون زره سنگین): Advantage در STR Check/Save، دمیج نزدیک +۲ تا +۴، و مقاومت BPS.",
      "uses_key": "rage"
    },
    {
      "id": "barbarian-unarmored-defense",
      "name": "Unarmored Defense",
      "name_fa": "دفاع بدون زره",
      "level_unlocked": 1,
      "yadollah_page": 90,
      "action_type": "passive",
      "summary": "Without armor, AC = 10 + DEX mod + CON mod (shields allowed).",
      "summary_fa": "بدون زره، AC برابر 10 + DEX + CON است (استفاده از سپر مجاز است)."
    },
    {
      "id": "barbarian-danger-sense",
      "name": "Danger Sense",
      "name_fa": "حس خطر",
      "level_unlocked": 2,
      "yadollah_page": 91,
      "action_type": "passive",
      "summary": "Advantage on DEX saving throws against effects you can see (traps, spells) while not blinded/deafened/incapacitated.",
      "summary_fa": "Advantage در DEX Save مقابل خطرات قابل‌رؤیت (تا وقتی نابینا/ناشنوا/ناتوان نباشید)."
    },
    {
      "id": "barbarian-reckless-attack",
      "name": "Reckless Attack",
      "name_fa": "حمله بی‌پروا",
      "level_unlocked": 2,
      "yadollah_page": 91,
      "action_type": "special",
      "summary": "Gain Advantage on melee STR attacks this turn; attacks against you also have Advantage until your next turn.",
      "summary_fa": "Advantage روی حملات نزدیک STR در این نوبت، اما حملات علیه شما نیز تا نوبت بعدی Advantage دارند."
    },
    {
      "id": "barbarian-extra-attack",
      "name": "Extra Attack",
      "name_fa": "حمله اضافه",
      "level_unlocked": 5,
      "yadollah_page": 91,
      "action_type": "passive",
      "summary": "Attack twice instead of once whenever you take the Attack action.",
      "summary_fa": "هنگام استفاده از اکشن Attack به جای یک حمله، دو حمله انجام دهید."
    },
    {
      "id": "barbarian-fast-movement",
      "name": "Fast Movement",
      "name_fa": "حرکت سریع",
      "level_unlocked": 5,
      "yadollah_page": 91,
      "action_type": "passive",
      "summary": "+10 ft. speed while not wearing Heavy Armor.",
      "summary_fa": "+۱۰ فوت افزایش سرعت حرکت تا وقتی زره سنگین نپوشیده باشید."
    },
    {
      "id": "barbarian-feral-instinct",
      "name": "Feral Instinct",
      "name_fa": "غریزه وحشی",
      "level_unlocked": 7,
      "yadollah_page": 91,
      "action_type": "passive",
      "summary": "Advantage on Initiative rolls; act normally while Surprised if you Rage first.",
      "summary_fa": "Advantage روی تاس Initiative؛ با فعال‌کردن Rage در آغاز نوبت، غافلگیری را خنثی کنید."
    },
    {
      "id": "barbarian-brutal-critical",
      "name": "Brutal Critical",
      "name_fa": "ضربه بحرانی وحشیانه",
      "level_unlocked": 9,
      "yadollah_page": 91,
      "action_type": "passive",
      "summary": "Roll 1 extra weapon damage die on melee crits (2 dice at L13, 3 dice at L17).",
      "summary_fa": "۱ تاس دمیج اضافه روی ضربه Critical نزدیک (۲ تاس در لول ۱۳، ۳ تاس در لول ۱۷)."
    },
    {
      "id": "barbarian-relentless-rage",
      "name": "Relentless Rage",
      "name_fa": "خشم بی‌امان",
      "level_unlocked": 11,
      "yadollah_page": 92,
      "action_type": "special",
      "summary": "While Raging, dropping to 0 HP triggers a DC 10 CON save (+5 DC per use, resets on rest) to stay at 1 HP.",
      "summary_fa": "هنگام Rage، با رسیدن به ۰ HP یک CON Save با DC 10 (هر بار +۵، ریست در استراحت) بریزید تا روی ۱ HP بمانید."
    },
    {
      "id": "barbarian-persistent-rage",
      "name": "Persistent Rage",
      "name_fa": "خشم پایدار",
      "level_unlocked": 15,
      "yadollah_page": 92,
      "action_type": "passive",
      "summary": "Your Rage ends early only if you fall Unconscious or choose to end it.",
      "summary_fa": "Rage دیگر به‌خاطر حمله نکردن تمام نمی‌شود و فقط با بیهوشی یا اختیار خودتان پایان می‌یابد."
    },
    {
      "id": "barbarian-indomitable-might",
      "name": "Indomitable Might",
      "name_fa": "قدرت شکست‌ناپذیر",
      "level_unlocked": 18,
      "yadollah_page": 92,
      "action_type": "passive",
      "summary": "If a STR check total is lower than your STR score, use your STR score instead.",
      "summary_fa": "اگر نتیجه هر STR Check کمتر از امتیاز STR باشد، خود امتیاز STR جایگزین می‌شود."
    },
    {
      "id": "barbarian-primal-champion",
      "name": "Primal Champion",
      "name_fa": "قهرمان اولیه",
      "level_unlocked": 20,
      "yadollah_page": 93,
      "action_type": "passive",
      "summary": "+4 STR and +4 CON; max for both rises to 24 (table p. 88 confirms L20).",
      "summary_fa": "+۴ به STR و CON با افزایش سقف هر دو به ۲۴ (طبق جدول ص ۸۸ در لول ۲۰)."
    }
  ],
  "Bard": [
    {
      "id": "bard-spellcasting",
      "name": "Spellcasting",
      "name_fa": "جادوگری",
      "level_unlocked": 1,
      "yadollah_page": 101,
      "action_type": "special",
      "summary": "CHA-based known caster with Musical Instrument focus and Ritual Casting.",
      "summary_fa": "جادوگری بر پایه CHA با ساز به‌عنوان Focus و قابلیت Ritual Casting."
    },
    {
      "id": "bard-bardic-inspiration",
      "name": "Bardic Inspiration",
      "name_fa": "الهام بارد",
      "level_unlocked": 1,
      "yadollah_page": 101,
      "action_type": "bonus",
      "summary": "Grant an ally within 60 ft. an inspiration die (d6; d8 L5, d10 L10, d12 L15) for 10 min (CHA mod uses).",
      "summary_fa": "اهدای تاس الهام به یار تا ۶۰ فوت (d6، لول ۵ d8، لول ۱۰ d10، لول ۱۵ d12؛ تعداد = مادیفایر CHA).",
      "uses_key": "bardic_inspiration",
      "roll_config": {
        "kind": "utility",
        "dice": "scaled_bardic_die",
        "label": "Bardic Inspiration",
        "resource_key": "bardic_inspiration",
        "resource_cost": 1
      }
    },
    {
      "id": "bard-jack-of-all-trades",
      "name": "Jack of All Trades",
      "name_fa": "همه‌فن‌حریف",
      "level_unlocked": 2,
      "yadollah_page": 102,
      "action_type": "passive",
      "summary": "Add floor(PB / 2) to any ability check (including Initiative) that doesn't already add PB.",
      "summary_fa": "افزودن نصف PB (گرد به پایین) به تمام Ability Checkهای بدون مهارت (شامل Initiative)."
    },
    {
      "id": "bard-song-of-rest",
      "name": "Song of Rest",
      "name_fa": "آواز استراحت",
      "level_unlocked": 2,
      "yadollah_page": 102,
      "action_type": "special",
      "summary": "Allies spending Hit Dice on a Short Rest regain extra HP (1d6; 1d8 L9, 1d10 L13, 1d12 L17).",
      "summary_fa": "درمان اضافه هنگام خرج Hit Dice در استراحت کوتاه (1d6، لول ۹ 1d8، لول ۱۳ 1d10، لول ۱۷ 1d12).",
      "roll_config": {
        "kind": "heal",
        "dice": "scaled_song_of_rest",
        "label": "Song of Rest"
      }
    },
    {
      "id": "bard-expertise",
      "name": "Expertise",
      "name_fa": "تخصص",
      "level_unlocked": 3,
      "yadollah_page": 102,
      "action_type": "passive",
      "summary": "Double Proficiency Bonus on 2 chosen proficient skills (+2 more at L10).",
      "summary_fa": "دو برابر کردن Proficiency Bonus روی ۲ مهارت انتخابی (+۲ مهارت دیگر در لول ۱۰)."
    },
    {
      "id": "bard-font-of-inspiration",
      "name": "Font of Inspiration",
      "name_fa": "چشمه الهام",
      "level_unlocked": 5,
      "yadollah_page": 103,
      "action_type": "passive",
      "summary": "Regain all expended Bardic Inspiration uses on a Short or Long Rest.",
      "summary_fa": "بازیابی تمام شارژهای Bardic Inspiration با استراحت کوتاه یا بلند."
    },
    {
      "id": "bard-countercharm",
      "name": "Countercharm",
      "name_fa": "ضدافسون",
      "level_unlocked": 6,
      "yadollah_page": 103,
      "action_type": "action",
      "summary": "Until end of your next turn, allies within 30 ft. who hear you gain Advantage on saves vs Charmed and Frightened.",
      "summary_fa": "تا پایان نوبت بعدی، یاران در ۳۰ فوتی روی Save مقابل Charmed و Frightened دارای Advantage می‌شوند."
    },
    {
      "id": "bard-magical-secrets",
      "name": "Magical Secrets",
      "name_fa": "اسرار جادویی",
      "level_unlocked": 10,
      "yadollah_page": 104,
      "action_type": "passive",
      "summary": "Learn 2 spells of any class at L10, L14, and L18 (counts as Bard spells).",
      "summary_fa": "یادگیری ۲ اسپل دلخواه از هر کلس در لول‌های ۱۰، ۱۴ و ۱۸ (به‌عنوان اسپل بارد)."
    },
    {
      "id": "bard-superior-inspiration",
      "name": "Superior Inspiration",
      "name_fa": "الهام برتر",
      "level_unlocked": 20,
      "yadollah_page": 105,
      "action_type": "passive",
      "summary": "Regain 1 Bardic Inspiration use when rolling Initiative with 0 left.",
      "summary_fa": "اگر هنگام ریختن Initiative هیچ شارژ Bardic Inspiration نداشته باشید، ۱ شارژ برمی‌گردد."
    }
  ],
  "Cleric": [
    {
      "id": "cleric-spellcasting",
      "name": "Spellcasting",
      "name_fa": "جادوگری",
      "level_unlocked": 1,
      "yadollah_page": 113,
      "action_type": "special",
      "summary": "Prepare WIS mod + Cleric Lvl spells daily using Holy Symbol as focus; includes Ritual Casting.",
      "summary_fa": "آماده‌سازی روزانه WIS + لول کلریک با Holy Symbol به‌عنوان Focus و Ritual Casting."
    },
    {
      "id": "cleric-channel-divinity",
      "name": "Channel Divinity",
      "name_fa": "هدایت نیروی الهی",
      "level_unlocked": 2,
      "yadollah_page": 114,
      "action_type": "action",
      "summary": "Channel divine energy (Turn Undead or Domain option). 1/rest (2 at L6, 3 at L18; Short or Long Rest).",
      "summary_fa": "هدایت انرژی الهی (Turn Undead یا قابلیت Domain)؛ ۱ بار در استراحت (۲ بار لول ۶، ۳ بار لول ۱۸).",
      "uses_key": "channel_divinity"
    },
    {
      "id": "cleric-turn-undead",
      "name": "Turn Undead",
      "name_fa": "دفع مردگان",
      "level_unlocked": 2,
      "yadollah_page": 115,
      "action_type": "action",
      "summary": "Undead within 30 ft. make a WIS save vs Spell DC or are Turned for 1 minute (must flee).",
      "summary_fa": "Undeadهای ۳۰ فوتی باید WIS Save مقابل Spell DC بریزند یا ۱ دقیقه فرار کنند.",
      "uses_key": "channel_divinity",
      "roll_config": {
        "kind": "save",
        "save_ability": "WIS",
        "dc": "spell_dc",
        "label": "Turn Undead",
        "resource_key": "channel_divinity",
        "resource_cost": 1
      }
    },
    {
      "id": "cleric-destroy-undead",
      "name": "Destroy Undead",
      "name_fa": "نابودی مردگان",
      "level_unlocked": 5,
      "yadollah_page": 115,
      "action_type": "passive",
      "summary": "Undead failing Turn Undead are destroyed instantly (CR 1/2 L5, CR 1 L8, CR 2 L11, CR 3 L14, CR 4 L17).",
      "summary_fa": "نابودی فوری Undeadهایی که در Turn Undead شکست بخورند (CR ½ لول ۵، ۱ لول ۸، ۲ لول ۱۱، ۳ لول ۱۴، ۴ لول ۱۷)."
    },
    {
      "id": "cleric-divine-intervention",
      "name": "Divine Intervention",
      "name_fa": "مداخله الهی",
      "level_unlocked": 10,
      "yadollah_page": 115,
      "action_type": "action",
      "summary": "Roll d100 <= Cleric level to request deity aid (7-day cooldown on success; automatic at L20).",
      "summary_fa": "ریختن تاس درصد ≤ لول کلریک برای کمک مستقیم خدا (۷ روز انتظار پس از موفقیت؛ خودکار در لول ۲۰).",
      "roll_config": {
        "kind": "check",
        "dice": "1d100",
        "label": "Divine Intervention"
      }
    }
  ],
  "Druid": [
    {
      "id": "druid-druidic",
      "name": "Druidic",
      "name_fa": "زبان دروئیدی",
      "level_unlocked": 1,
      "yadollah_page": 132,
      "action_type": "passive",
      "summary": "Speak and leave hidden messages in Druidic (others spot with DC 15 Perception).",
      "summary_fa": "دانستن زبان مخفی دروئیدها و گذاشتن پیام‌های پنهان (کشف با DC 15 Perception)."
    },
    {
      "id": "druid-spellcasting",
      "name": "Spellcasting",
      "name_fa": "جادوگری",
      "level_unlocked": 1,
      "yadollah_page": 132,
      "action_type": "special",
      "summary": "Prepare WIS mod + Druid Lvl spells daily using Druidic Focus; includes Ritual Casting.",
      "summary_fa": "آماده‌سازی روزانه WIS + لول دروئید با Druidic Focus و قابلیت Ritual Casting."
    },
    {
      "id": "druid-wild-shape",
      "name": "Wild Shape",
      "name_fa": "تغییر شکل جانوری",
      "level_unlocked": 2,
      "yadollah_page": 133,
      "action_type": "action",
      "summary": "Transform into a seen Beast (2/Short or Long Rest; max CR 1/4 L2, 1/2 L4, 1 L8; unlimited at L20).",
      "summary_fa": "تبدیل به جانور (۲ بار در استراحت کوتاه/بلند؛ CR ¼ لول ۲، ½ لول ۴، ۱ لول ۸؛ بی‌نهایت در لول ۲۰).",
      "uses_key": "wild_shape"
    },
    {
      "id": "druid-timeless-body",
      "name": "Timeless Body",
      "name_fa": "بدن بی‌زمان",
      "level_unlocked": 18,
      "yadollah_page": 135,
      "action_type": "passive",
      "summary": "You age only 1 year for every 10 years that pass.",
      "summary_fa": "به ازای هر ۱۰ سال گذر زمان، بدن شما تنها ۱ سال پیر می‌شود."
    },
    {
      "id": "druid-beast-spells",
      "name": "Beast Spells",
      "name_fa": "جادو در شکل جانوری",
      "level_unlocked": 18,
      "yadollah_page": 135,
      "action_type": "passive",
      "summary": "Cast Druid spells using V/S components while in Wild Shape (no M components).",
      "summary_fa": "امکان اجرای اسپل‌های V/S دروئید درون فرم Wild Shape."
    },
    {
      "id": "druid-archdruid",
      "name": "Archdruid",
      "name_fa": "ارشد دروئیدها",
      "level_unlocked": 20,
      "yadollah_page": 135,
      "action_type": "passive",
      "summary": "Unlimited Wild Shape uses; ignore V/S and non-costly M components for Druid spells.",
      "summary_fa": "استفاده نامحدود از Wild Shape و بی‌نیازی از اجزای V/S و M بدون هزینه."
    }
  ],
  "Fighter": [
    {
      "id": "fighter-fighting-style",
      "name": "Fighting Style",
      "name_fa": "سبک مبارزه",
      "level_unlocked": 1,
      "yadollah_page": 142,
      "action_type": "passive",
      "summary": "Choose Archery, Defense (+1 AC in armor), Dueling (+2 dmg), Great Weapon Fighting, Protection, or Two-Weapon Fighting.",
      "summary_fa": "انتخاب یکی از سبک‌های مبارزه: Archery، Defense، Dueling، Great Weapon Fighting، Protection یا Two-Weapon Fighting."
    },
    {
      "id": "fighter-second-wind",
      "name": "Second Wind",
      "name_fa": "نفس تازه",
      "level_unlocked": 1,
      "yadollah_page": 143,
      "action_type": "bonus",
      "summary": "Regain 1d10 + Fighter level HP (1/Short or Long Rest).",
      "summary_fa": "بازیابی 1d10 + لول فایتر HP با بونس اکشن (۱ بار در استراحت کوتاه یا بلند).",
      "uses_key": "second_wind",
      "roll_config": {
        "kind": "heal",
        "dice": "1d10",
        "mod_formula": "class_level:Fighter",
        "label": "Second Wind",
        "resource_key": "second_wind",
        "resource_cost": 1
      }
    },
    {
      "id": "fighter-action-surge",
      "name": "Action Surge",
      "name_fa": "خیزش اکشن",
      "level_unlocked": 2,
      "yadollah_page": 143,
      "action_type": "special",
      "summary": "Take 1 extra Action on your turn (1/Short or Long Rest; 2 uses at L17, max 1/turn).",
      "summary_fa": "انجام ۱ اکشن اضافه در نوبت (۱ بار در استراحت کوتاه/بلند؛ ۲ بار در لول ۱۷، حداکثر ۱ بار در نوبت).",
      "uses_key": "action_surge"
    },
    {
      "id": "fighter-extra-attack",
      "name": "Extra Attack",
      "name_fa": "حمله اضافه",
      "level_unlocked": 5,
      "yadollah_page": 143,
      "action_type": "passive",
      "summary": "Attack 2 times per Attack action (3 at L11, 4 at L20; table p. 140 confirms 4).",
      "summary_fa": "انجام ۲ حمله در هر اکشن Attack (۳ حمله در لول ۱۱، ۴ حمله در لول ۲۰ طبق جدول ص ۱۴۰)."
    },
    {
      "id": "fighter-indomitable",
      "name": "Indomitable",
      "name_fa": "شکست‌ناپذیر",
      "level_unlocked": 9,
      "yadollah_page": 143,
      "action_type": "special",
      "summary": "Reroll a failed saving throw (1/rest at L9, 2 at L13, 3 at L17).",
      "summary_fa": "ریختن مجدد یک Saving Throw ناموفق (۱ بار لول ۹، ۲ بار لول ۱۳، ۳ بار لول ۱۷).",
      "uses_key": "indomitable"
    }
  ],
  "Monk": [
    {
      "id": "monk-unarmored-defense",
      "name": "Unarmored Defense",
      "name_fa": "دفاع بدون زره",
      "level_unlocked": 1,
      "yadollah_page": 157,
      "action_type": "passive",
      "summary": "Without armor or shield, AC = 10 + DEX mod + WIS mod.",
      "summary_fa": "بدون زره و سپر، AC برابر 10 + DEX + WIS است."
    },
    {
      "id": "monk-martial-arts",
      "name": "Martial Arts",
      "name_fa": "هنرهای رزمی",
      "level_unlocked": 1,
      "yadollah_page": 157,
      "action_type": "action",
      "summary": "Use DEX and scaled die (1d4/1d6/1d8/1d10 at L1/5/11/17) for unarmed/Monk weapons; free Bonus Action unarmed strike.",
      "summary_fa": "استفاده از DEX و تاس مقیاس‌پذیر (1d4/1d6/1d8/1d10) برای ضربه بی‌سلاح/سلاح مانک + ۱ ضربه بی‌سلاح با بونس اکشن.",
      "roll_config": {
        "kind": "attack",
        "dice": "scaled_martial_arts",
        "mod_formula": "dex_mod",
        "damage_type": "Bludgeoning",
        "label": "Martial Arts Strike"
      }
    },
    {
      "id": "monk-ki",
      "name": "Ki",
      "name_fa": "انرژی کی (Ki)",
      "level_unlocked": 2,
      "yadollah_page": 158,
      "action_type": "passive",
      "summary": "Ki pool = Monk level (Short/Long Rest); Ki Save DC = 8 + PB + WIS. Powers Flurry of Blows, Patient Defense, Step of the Wind.",
      "summary_fa": "ذخیره Ki برابر لول مانک (استراحت کوتاه/بلند) و Save DC = 8+PB+WIS برای Flurry، Patient Defense و Step of the Wind.",
      "uses_key": "ki"
    },
    {
      "id": "monk-unarmored-movement",
      "name": "Unarmored Movement",
      "name_fa": "حرکت بدون زره",
      "level_unlocked": 2,
      "yadollah_page": 158,
      "action_type": "passive",
      "summary": "No armor/shield speed bonus: +10 (L2), +15 (L6), +20 (L10), +25 (L14), +30 ft. (L18). L9: walk on vertical surfaces & liquids.",
      "summary_fa": "افزایش سرعت بدون زره/سپر: +۱۰/+۱۵/+۲۰/+۲۵/+۳۰ فوت (لول ۲/۶/۱۰/۱۴/۱۸). لول ۹: حرکت روی سطوح عمودی و مایعات."
    },
    {
      "id": "monk-deflect-missiles",
      "name": "Deflect Missiles",
      "name_fa": "دفع پرتابه‌ها",
      "level_unlocked": 3,
      "yadollah_page": 158,
      "action_type": "reaction",
      "summary": "Reduce ranged weapon damage by 1d10 + DEX mod + Monk level; if reduced to 0, spend 1 Ki to throw back (20/60 ft.).",
      "summary_fa": "کاهش آسیب تیر با ری‌اکشن به اندازه 1d10 + DEX + لول مانک؛ در صورت صفر شدن با ۱ Ki پرتاب متقابل (۲۰/۶۰ فوت).",
      "roll_config": {
        "kind": "reduction",
        "dice": "1d10",
        "mod_formula": "dex_plus_monk_level",
        "label": "Deflect Missiles"
      }
    },
    {
      "id": "monk-slow-fall",
      "name": "Slow Fall",
      "name_fa": "فرود آرام",
      "level_unlocked": 4,
      "yadollah_page": 159,
      "action_type": "reaction",
      "summary": "Reduce falling damage by 5 x Monk level using your Reaction.",
      "summary_fa": "کاهش آسیب سقوط با ری‌اکشن به اندازه ۵ × لول مانک.",
      "roll_config": {
        "kind": "reduction",
        "mod_formula": "monk_level_x5",
        "label": "Slow Fall"
      }
    },
    {
      "id": "monk-extra-attack",
      "name": "Extra Attack",
      "name_fa": "حمله اضافه",
      "level_unlocked": 5,
      "yadollah_page": 159,
      "action_type": "passive",
      "summary": "Attack twice instead of once whenever you take the Attack action.",
      "summary_fa": "انجام ۲ حمله در هر اکشن Attack."
    },
    {
      "id": "monk-stunning-strike",
      "name": "Stunning Strike",
      "name_fa": "ضربه شوکه‌کننده",
      "level_unlocked": 5,
      "yadollah_page": 159,
      "action_type": "special",
      "summary": "On melee hit, spend 1 Ki: target makes CON save vs Ki DC or is Stunned until end of your next turn.",
      "summary_fa": "در اصابت نزدیک با خرج ۱ Ki: CON Save مقابل Ki DC یا Stunned تا پایان نوبت بعدی.",
      "uses_key": "ki",
      "roll_config": {
        "kind": "save",
        "save_ability": "CON",
        "dc": "ki_dc",
        "label": "Stunning Strike",
        "resource_key": "ki",
        "resource_cost": 1
      }
    },
    {
      "id": "monk-ki-empowered-strikes",
      "name": "Ki-Empowered Strikes",
      "name_fa": "ضربات آغشته به کی",
      "level_unlocked": 6,
      "yadollah_page": 159,
      "action_type": "passive",
      "summary": "Unarmed strikes count as magical for overcoming nonmagical resistance/immunity.",
      "summary_fa": "ضربات بدون سلاح در برابر مقاومت/مصونیت غیرجادویی، جادویی حساب می‌شوند."
    },
    {
      "id": "monk-evasion",
      "name": "Evasion",
      "name_fa": "جاخالی استادانه",
      "level_unlocked": 7,
      "yadollah_page": 159,
      "action_type": "passive",
      "summary": "On DEX saves for half damage, take 0 damage on success and half on fail.",
      "summary_fa": "در DEX Saveهای نصف‌کننده آسیب، موفقیت = ۰ آسیب و شکست = نصف آسیب."
    },
    {
      "id": "monk-stillness-of-mind",
      "name": "Stillness of Mind",
      "name_fa": "آرامش ذهن",
      "level_unlocked": 7,
      "yadollah_page": 159,
      "action_type": "action",
      "summary": "Use your Action to end one Charmed or Frightened effect on yourself.",
      "summary_fa": "با ۱ اکشن یک اثر Charmed یا Frightened را از روی خود پایان دهید."
    },
    {
      "id": "monk-purity-of-body",
      "name": "Purity of Body",
      "name_fa": "پاکی بدن",
      "level_unlocked": 10,
      "yadollah_page": 159,
      "action_type": "passive",
      "summary": "Immune to disease and poison (Poison damage and Poisoned condition).",
      "summary_fa": "مصونیت کامل در برابر بیماری و سم (آسیب Poison و وضعیت Poisoned)."
    },
    {
      "id": "monk-tongue-sun-moon",
      "name": "Tongue of the Sun and Moon",
      "name_fa": "زبان خورشید و ماه",
      "level_unlocked": 13,
      "yadollah_page": 160,
      "action_type": "passive",
      "summary": "Understand all spoken languages; any creature knowing a language understands you.",
      "summary_fa": "درک تمام زبان‌های گفتاری و قابل فهم بودن گفتارتان برای هر موجود زبان‌دان."
    },
    {
      "id": "monk-diamond-soul",
      "name": "Diamond Soul",
      "name_fa": "روح الماسین",
      "level_unlocked": 14,
      "yadollah_page": 160,
      "action_type": "passive",
      "summary": "Proficiency in ALL saving throws; spend 1 Ki to reroll a failed saving throw.",
      "summary_fa": "مهارت (Proficiency) در تمام ۶ Saving Throw؛ خرج ۱ Ki برای ریختن مجدد Save ناموفق."
    },
    {
      "id": "monk-timeless-body",
      "name": "Timeless Body",
      "name_fa": "بدن بی‌زمان",
      "level_unlocked": 15,
      "yadollah_page": 160,
      "action_type": "passive",
      "summary": "No frailty of old age, cannot be magically aged, and no need for food or water.",
      "summary_fa": "بدون ضعف پیری، مصون از پیری جادویی و بی‌نیاز از آب و غذا."
    },
    {
      "id": "monk-empty-body",
      "name": "Empty Body",
      "name_fa": "بدن تهی",
      "level_unlocked": 18,
      "yadollah_page": 160,
      "action_type": "action",
      "summary": "Spend 4 Ki for 1 min Invisible + Resistance to all damage except Force; or 8 Ki to cast self-only Astral Projection.",
      "summary_fa": "۴ Ki برای ۱ دقیقه نامرئی‌شدن و مقاومت به همه‌چیز جز Force؛ یا ۸ Ki برای Astral Projection تک‌نفره."
    },
    {
      "id": "monk-perfect-self",
      "name": "Perfect Self",
      "name_fa": "خود کامل",
      "level_unlocked": 20,
      "yadollah_page": 160,
      "action_type": "passive",
      "summary": "Regain 4 Ki points when rolling Initiative with 0 Ki left.",
      "summary_fa": "اگر هنگام ریختن Initiative هیچ Ki نداشته باشید، ۴ امتیاز Ki برمی‌گردد."
    }
  ],
  "Paladin": [
    {
      "id": "paladin-divine-sense",
      "name": "Divine Sense",
      "name_fa": "حس الهی",
      "level_unlocked": 1,
      "yadollah_page": 171,
      "action_type": "action",
      "summary": "Detect Celestials, Fiends, Undead & consecrated ground within 60 ft. (1 + CHA mod uses/Long Rest).",
      "summary_fa": "کشف مکان Celestial، Fiend، Undead و مکان‌های مقدس در ۶۰ فوتی (۱ + CHA بار در استراحت بلند).",
      "uses_key": "divine_sense"
    },
    {
      "id": "paladin-lay-on-hands",
      "name": "Lay on Hands",
      "name_fa": "لمس شفابخش",
      "level_unlocked": 1,
      "yadollah_page": 171,
      "action_type": "action",
      "summary": "Pool = 5 x Paladin level HP (Long Rest); heal HP or spend 5 points to cure 1 disease/poison.",
      "summary_fa": "استخر درمان ۵ × لول پالادین (استراحت بلند)؛ درمان HP یا خرج ۵ امتیاز برای رفع ۱ بیماری/سم.",
      "uses_key": "lay_on_hands",
      "roll_config": {
        "kind": "heal",
        "label": "Lay on Hands",
        "resource_key": "lay_on_hands",
        "resource_cost": 1
      }
    },
    {
      "id": "paladin-divine-smite",
      "name": "Divine Smite",
      "name_fa": "ضربه الهی (Smite)",
      "level_unlocked": 2,
      "yadollah_page": 172,
      "action_type": "special",
      "summary": "On melee weapon hit, spend a spell slot for 2d8 Radiant (+1d8 per slot above 1st, max 5d8; +1d8 vs Undead/Fiend — PDF p.172 prints 'Construct').",
      "summary_fa": "در اصابت نزدیک با خرج اسلات: 2d8 Radiant (+1d8/سطح تا 5d8؛ +1d8 اضافه مقابل Undead/Fiend؛ در کتاب ص ۱۷۲ Construct چاپ شده).",
      "roll_config": {
        "kind": "damage",
        "dice": "2d8",
        "extra_vs_type_dice": "1d8",
        "damage_type": "Radiant",
        "label": "Divine Smite"
      }
    },
    {
      "id": "paladin-fighting-style",
      "name": "Fighting Style",
      "name_fa": "سبک مبارزه",
      "level_unlocked": 2,
      "yadollah_page": 172,
      "action_type": "passive",
      "summary": "Choose Defense, Dueling, Great Weapon Fighting, or Protection.",
      "summary_fa": "انتخاب یکی از سبک‌های مبارزه: Defense، Dueling، Great Weapon Fighting یا Protection."
    },
    {
      "id": "paladin-spellcasting",
      "name": "Spellcasting",
      "name_fa": "جادوگری",
      "level_unlocked": 2,
      "yadollah_page": 172,
      "action_type": "special",
      "summary": "Prepare CHA mod + floor(Paladin Lvl / 2) Paladin spells daily using Holy Symbol as focus.",
      "summary_fa": "آماده‌سازی روزانه CHA + نصف لول پالادین با Holy Symbol به‌عنوان Focus."
    },
    {
      "id": "paladin-divine-health",
      "name": "Divine Health",
      "name_fa": "سلامت الهی",
      "level_unlocked": 3,
      "yadollah_page": 173,
      "action_type": "passive",
      "summary": "Immune to disease.",
      "summary_fa": "مصونیت کامل در برابر بیماری‌ها."
    },
    {
      "id": "paladin-channel-divinity",
      "name": "Channel Divinity",
      "name_fa": "هدایت نیروی الهی",
      "level_unlocked": 3,
      "yadollah_page": 173,
      "action_type": "action",
      "summary": "Channel Sacred Oath divine energy (1/Short or Long Rest).",
      "summary_fa": "استفاده از گزینه‌های Channel Divinity سوگند مقدس (۱ بار در استراحت کوتاه/بلند).",
      "uses_key": "channel_divinity"
    },
    {
      "id": "paladin-extra-attack",
      "name": "Extra Attack",
      "name_fa": "حمله اضافه",
      "level_unlocked": 5,
      "yadollah_page": 174,
      "action_type": "passive",
      "summary": "Attack twice instead of once whenever you take the Attack action.",
      "summary_fa": "انجام ۲ حمله در هر اکشن Attack."
    },
    {
      "id": "paladin-aura-of-protection",
      "name": "Aura of Protection",
      "name_fa": "هاله محافظت",
      "level_unlocked": 6,
      "yadollah_page": 174,
      "action_type": "aura",
      "summary": "You and allies within 10 ft. (30 ft. at L18) add CHA mod (min +1) to all saving throws while conscious.",
      "summary_fa": "شما و یاران در ۱۰ فوتی (۳۰ فوت لول ۱۸) مادیفایر CHA (حداقل +۱) را به تمام Saveها اضافه می‌کنید."
    },
    {
      "id": "paladin-aura-of-courage",
      "name": "Aura of Courage",
      "name_fa": "هاله شجاعت",
      "level_unlocked": 10,
      "yadollah_page": 174,
      "action_type": "aura",
      "summary": "You and allies within 10 ft. (30 ft. at L18) cannot be Frightened while you are conscious.",
      "summary_fa": "شما و یاران در ۱۰ فوتی (۳۰ فوت لول ۱۸) نمی‌توانید Frightened شوید."
    },
    {
      "id": "paladin-improved-divine-smite",
      "name": "Improved Divine Smite",
      "name_fa": "ضربه الهی ارتقایافته",
      "level_unlocked": 11,
      "yadollah_page": 174,
      "action_type": "passive",
      "summary": "Every melee weapon hit automatically deals an extra 1d8 Radiant damage.",
      "summary_fa": "تمام حملات سلاح نزدیک‌زن شما به‌صورت خودکار +1d8 آسیب Radiant اضافه وارد می‌کنند.",
      "roll_config": {
        "kind": "damage",
        "dice": "1d8",
        "damage_type": "Radiant",
        "label": "Improved Divine Smite"
      }
    },
    {
      "id": "paladin-cleansing-touch",
      "name": "Cleansing Touch",
      "name_fa": "لمس پاک‌کننده",
      "level_unlocked": 14,
      "yadollah_page": 174,
      "action_type": "action",
      "summary": "End one spell on yourself or a willing creature (CHA mod uses, min 1, per Long Rest).",
      "summary_fa": "پایان دادن یک اسپل روی خود یا یار راضی (تعداد استفاده = CHA mod در استراحت بلند)."
    }
  ],
  "Ranger": [
    {
      "id": "ranger-favored-enemy",
      "name": "Favored Enemy",
      "name_fa": "دشمن محبوب",
      "level_unlocked": 1,
      "yadollah_page": 190,
      "action_type": "passive",
      "summary": "Advantage on Survival to track and INT checks to recall info about chosen foes + 1 language (expands at L6/14).",
      "summary_fa": "Advantage در ردیابی و یادآوری اطلاعات دشمنان انتخابی + ۱ زبان (گسترش در لول ۶ و ۱۴)."
    },
    {
      "id": "ranger-natural-explorer",
      "name": "Natural Explorer",
      "name_fa": "طبیعت‌گرد",
      "level_unlocked": 1,
      "yadollah_page": 190,
      "action_type": "passive",
      "summary": "Exploration/travel bonuses and double PB on INT/WIS checks related to favored terrain (expands at L6/10).",
      "summary_fa": "مزایای سفر و دو برابر شدن PB در چک‌های مربوط به زمین محبوب (گسترش در لول ۶ و ۱۰)."
    },
    {
      "id": "ranger-fighting-style",
      "name": "Fighting Style",
      "name_fa": "سبک مبارزه",
      "level_unlocked": 2,
      "yadollah_page": 191,
      "action_type": "passive",
      "summary": "Choose Archery, Defense, Dueling, or Two-Weapon Fighting.",
      "summary_fa": "انتخاب یکی از سبک‌های Archery، Defense، Dueling یا Two-Weapon Fighting."
    },
    {
      "id": "ranger-spellcasting",
      "name": "Spellcasting",
      "name_fa": "جادوگری",
      "level_unlocked": 2,
      "yadollah_page": 191,
      "action_type": "special",
      "summary": "WIS-based known Ranger spellcaster (no cantrips, PHB Ranger rules).",
      "summary_fa": "جادوگری بر پایه WIS با لیست اسپل‌های یادگرفته‌شده (بدون کنتریپ، نسخه PHB کتاب یدالله)."
    },
    {
      "id": "ranger-primeval-awareness",
      "name": "Primeval Awareness",
      "name_fa": "آگاهی باستانی",
      "level_unlocked": 3,
      "yadollah_page": 192,
      "action_type": "action",
      "summary": "Spend 1 spell slot: sense Aberration/Celestial/Dragon/Elemental/Fey/Fiend/Undead within 1 mile (6 in favored terrain) for 1 min/slot lvl.",
      "summary_fa": "با خرج ۱ اسلات، حضور موجودات خاص را تا ۱ مایل (۶ مایل در زمین محبوب) حس کنید."
    },
    {
      "id": "ranger-extra-attack",
      "name": "Extra Attack",
      "name_fa": "حمله اضافه",
      "level_unlocked": 5,
      "yadollah_page": 192,
      "action_type": "passive",
      "summary": "Attack twice instead of once whenever you take the Attack action.",
      "summary_fa": "انجام ۲ حمله در هر اکشن Attack."
    },
    {
      "id": "ranger-lands-stride",
      "name": "Land’s Stride",
      "name_fa": "گام استوار",
      "level_unlocked": 8,
      "yadollah_page": 193,
      "action_type": "passive",
      "summary": "Ignore nonmagical difficult terrain and plant thorns; Advantage on saves vs magical plants hindering movement.",
      "summary_fa": "نادیده گرفتن زمین دشوار غیرجادویی و خار گیاهان؛ Advantage مقابل گیاهان جادویی مهارکننده."
    },
    {
      "id": "ranger-hide-in-plain-sight",
      "name": "Hide in Plain Sight",
      "name_fa": "پنهان شدن در دید",
      "level_unlocked": 10,
      "yadollah_page": 193,
      "action_type": "special",
      "summary": "Spend 1 min camouflaging with natural materials for +10 Stealth while pressed against a surface and motionless.",
      "summary_fa": "با ۱ دقیقه استتار طبیعی و بی‌حرکتی کنار سطح هم‌اندازه، +۱۰ به چک Stealth بگیرید."
    },
    {
      "id": "ranger-vanish",
      "name": "Vanish",
      "name_fa": "محو شدن",
      "level_unlocked": 14,
      "yadollah_page": 193,
      "action_type": "bonus",
      "summary": "Hide as a Bonus Action; cannot be tracked nonmagically unless leaving a trail willingly.",
      "summary_fa": "امکان Hide با بونس اکشن؛ ردیابی غیرجادویی شما ممکن نیست."
    },
    {
      "id": "ranger-feral-senses",
      "name": "Feral Senses",
      "name_fa": "حواس وحشی",
      "level_unlocked": 18,
      "yadollah_page": 194,
      "action_type": "passive",
      "summary": "No Disadvantage attacking invisible creatures you can't see; know location of invisible creatures within 30 ft.",
      "summary_fa": "حذف Disadvantage روی حمله به نامرئی‌ها و آگاهی از مکان موجودات نامرئی تا ۳۰ فوت."
    },
    {
      "id": "ranger-foe-slayer",
      "name": "Foe Slayer",
      "name_fa": "قاتل دشمنان",
      "level_unlocked": 20,
      "yadollah_page": 194,
      "action_type": "special",
      "summary": "1/turn add WIS mod to an attack roll or damage roll against a Favored Enemy.",
      "summary_fa": "۱ بار در نوبت، افزودن مادیفایر WIS به تاس حمله یا دمیج مقابل دشمن محبوب."
    }
  ],
  "Rogue": [
    {
      "id": "rogue-expertise",
      "name": "Expertise",
      "name_fa": "تخصص",
      "level_unlocked": 1,
      "yadollah_page": 202,
      "action_type": "passive",
      "summary": "Double Proficiency Bonus on 2 chosen proficient skills/Thieves' Tools (+2 more at L6).",
      "summary_fa": "دو برابر شدن PB روی ۲ مهارت یا Thieves' Tools انتخابی (+۲ مورد دیگر در لول ۶)."
    },
    {
      "id": "rogue-sneak-attack",
      "name": "Sneak Attack",
      "name_fa": "حمله مخفیانه",
      "level_unlocked": 1,
      "yadollah_page": 202,
      "action_type": "special",
      "summary": "1/turn deal extra ceil(Rogue Lvl / 2)d6 damage with Finesse/ranged weapon (Adv or ally within 5 ft.).",
      "summary_fa": "۱ بار در نوبت، دمیج اضافه ceil(لول روگ / 2)d6 با سلاح Finesse/دوربرد (با Adv یا یار در ۵ فوتی).",
      "roll_config": {
        "kind": "damage",
        "dice": "scaled_sneak_attack",
        "label": "Sneak Attack"
      }
    },
    {
      "id": "rogue-thieves-cant",
      "name": "Thieves’ Cant",
      "name_fa": "زبان دزدان",
      "level_unlocked": 1,
      "yadollah_page": 202,
      "action_type": "passive",
      "summary": "Secret rogue dialect, symbols, and signs.",
      "summary_fa": "درک زبان، کدها و علائم مخفی صنف دزدان."
    },
    {
      "id": "rogue-cunning-action",
      "name": "Cunning Action",
      "name_fa": "عمل زیرکانه",
      "level_unlocked": 2,
      "yadollah_page": 202,
      "action_type": "bonus",
      "summary": "Dash, Disengage, or Hide as a Bonus Action every turn.",
      "summary_fa": "انجام Dash، Disengage یا Hide به‌عنوان بونس اکشن در هر نوبت."
    },
    {
      "id": "rogue-uncanny-dodge",
      "name": "Uncanny Dodge",
      "name_fa": "جاخالی غیرعادی",
      "level_unlocked": 5,
      "yadollah_page": 203,
      "action_type": "reaction",
      "summary": "When an attacker you can see hits you, use your Reaction to halve that attack's damage.",
      "summary_fa": "با ری‌اکشن، آسیب یک حمله قابل‌رؤیت علیه خود را نصف کنید."
    },
    {
      "id": "rogue-evasion",
      "name": "Evasion",
      "name_fa": "جاخالی استادانه",
      "level_unlocked": 7,
      "yadollah_page": 203,
      "action_type": "passive",
      "summary": "On DEX saves for half damage, take 0 damage on success and half on fail.",
      "summary_fa": "در DEX Saveهای نصف‌کننده آسیب، موفقیت = ۰ آسیب و شکست = نصف آسیب."
    },
    {
      "id": "rogue-reliable-talent",
      "name": "Reliable Talent",
      "name_fa": "استعداد مطمئن",
      "level_unlocked": 11,
      "yadollah_page": 204,
      "action_type": "passive",
      "summary": "Treat any d20 roll of 9 or lower as 10 on proficient ability checks.",
      "summary_fa": "روی تمام Ability Checkهای دارای مهارت، تاس ۹ یا پایین‌تر را ۱۰ حساب کنید."
    },
    {
      "id": "rogue-blindsense",
      "name": "Blindsense",
      "name_fa": "حس کور",
      "level_unlocked": 14,
      "yadollah_page": 204,
      "action_type": "passive",
      "summary": "While able to hear, know the location of hidden or invisible creatures within 10 ft.",
      "summary_fa": "تا وقتی می‌شنوید، مکان دشمنان پنهان یا نامرئی تا ۱۰ فوت را می‌دانید."
    },
    {
      "id": "rogue-slippery-mind",
      "name": "Slippery Mind",
      "name_fa": "ذهن لغزنده",
      "level_unlocked": 15,
      "yadollah_page": 204,
      "action_type": "passive",
      "summary": "Gain proficiency in Wisdom saving throws.",
      "summary_fa": "کسب مهارت (Proficiency) در Saving Throw خرد (WIS)."
    },
    {
      "id": "rogue-elusive",
      "name": "Elusive",
      "name_fa": "گریزپا",
      "level_unlocked": 18,
      "yadollah_page": 204,
      "action_type": "passive",
      "summary": "No attack roll has Advantage against you while you are not Incapacitated.",
      "summary_fa": "تا وقتی ناتوان نباشید، هیچ حمله ای علیه شما Advantage ندارد."
    },
    {
      "id": "rogue-stroke-of-luck",
      "name": "Stroke of Luck",
      "name_fa": "خوش‌شانسی بزرگ",
      "level_unlocked": 20,
      "yadollah_page": 204,
      "action_type": "special",
      "summary": "1/Short or Long Rest turn a missed attack into a hit, or treat a failed ability check d20 as a 20.",
      "summary_fa": "۱ بار در استراحت، یک حمله خطارفته را موفق یا نتیجه یک Ability Check ناموفق را ۲۰ کنید."
    }
  ],
  "Sorcerer": [
    {
      "id": "sorcerer-spellcasting",
      "name": "Spellcasting",
      "name_fa": "جادوگری",
      "level_unlocked": 1,
      "yadollah_page": 214,
      "action_type": "special",
      "summary": "CHA-based known caster using Arcane Focus.",
      "summary_fa": "جادوگری بر پایه CHA با لیست اسپل‌های یادگرفته‌شده و Arcane Focus."
    },
    {
      "id": "sorcerer-font-of-magic",
      "name": "Font of Magic",
      "name_fa": "چشمه جادو",
      "level_unlocked": 2,
      "yadollah_page": 215,
      "action_type": "bonus",
      "summary": "Sorcery Points = Sorcerer level (Long Rest); convert between Sorcery Points and Spell Slots.",
      "summary_fa": "امتیازهای Sorcery Points برابر لول سورسرر (استراحت بلند) برای تبدیل بین امتیاز و اسپل اسلات.",
      "uses_key": "sorcery_points"
    },
    {
      "id": "sorcerer-metamagic",
      "name": "Metamagic",
      "name_fa": "فراجادو (Metamagic)",
      "level_unlocked": 3,
      "yadollah_page": 216,
      "action_type": "special",
      "summary": "Learn 2 Metamagic options (+1 at L10 and L17) to twist spells using Sorcery Points.",
      "summary_fa": "یادگیری ۲ گزینه Metamagic (+۱ در لول ۱۰ و ۱۷) برای تغییر اسپل‌ها با خرج Sorcery Points.",
      "uses_key": "sorcery_points"
    },
    {
      "id": "sorcerer-sorcerous-restoration",
      "name": "Sorcerous Restoration",
      "name_fa": "بازیابی جادویی",
      "level_unlocked": 20,
      "yadollah_page": 218,
      "action_type": "passive",
      "summary": "Regain 4 expended Sorcery Points whenever you finish a Short Rest.",
      "summary_fa": "بازیابی ۴ Sorcery Point در پایان هر استراحت کوتاه."
    }
  ],
  "Warlock": [
    {
      "id": "warlock-pact-magic",
      "name": "Pact Magic",
      "name_fa": "جادوی پیمان",
      "level_unlocked": 1,
      "yadollah_page": 227,
      "action_type": "special",
      "summary": "CHA-based slots that all share one level (caps at L5) and recharge on Short or Long Rest.",
      "summary_fa": "اسلات‌های جادوگری هم‌سطح (سقف لول ۵) بر پایه CHA که با استراحت کوتاه یا بلند بازیابی می‌شوند."
    },
    {
      "id": "warlock-eldritch-invocations",
      "name": "Eldritch Invocations",
      "name_fa": "فراخوانی‌های الدریچ",
      "level_unlocked": 2,
      "yadollah_page": 228,
      "action_type": "passive",
      "summary": "Gain Eldritch Invocations (2 at L2, up to 8 at L18; see Yadollah pp. 237–241).",
      "summary_fa": "دریافت قابلیت‌های Eldritch Invocation (از ۲ عدد در لول ۲ تا ۸ عدد در لول ۱۸؛ ص ۲۳۷ تا ۲۴۱)."
    },
    {
      "id": "warlock-pact-boon",
      "name": "Pact Boon",
      "name_fa": "نعمت پیمان",
      "level_unlocked": 3,
      "yadollah_page": 228,
      "action_type": "passive",
      "summary": "Choose Pact of the Chain (familiar), Pact of the Blade (magic weapon), or Pact of the Tome (cantrips).",
      "summary_fa": "انتخاب یکی از نعمت‌های Pact of the Chain، Pact of the Blade یا Pact of the Tome."
    },
    {
      "id": "warlock-mystic-arcanum",
      "name": "Mystic Arcanum",
      "name_fa": "راز عرفانی",
      "level_unlocked": 11,
      "yadollah_page": 229,
      "action_type": "special",
      "summary": "Gain 1 free 6th (L11), 7th (L13), 8th (L15), and 9th (L17) spell cast 1/Long Rest without Pact slots.",
      "summary_fa": "دریافت ۱ اسپل رایگان سطح ۶ (لول ۱۱)، ۷ (لول ۱۳)، ۸ (لول ۱۵) و ۹ (لول ۱۷) با ۱ مصرف در استراحت بلند."
    },
    {
      "id": "warlock-eldritch-master",
      "name": "Eldritch Master",
      "name_fa": "ارباب الدریچ",
      "level_unlocked": 20,
      "yadollah_page": 230,
      "action_type": "special",
      "summary": "1/Long Rest spend 1 minute entreating your patron to regain all Pact Magic spell slots.",
      "summary_fa": "۱ بار در استراحت بلند با ۱ دقیقه ارتباط با Patron تمام اسلات‌های Pact Magic برمی‌گردند."
    }
  ],
  "Wizard": [
    {
      "id": "wizard-spellcasting",
      "name": "Spellcasting",
      "name_fa": "جادوگری",
      "level_unlocked": 1,
      "yadollah_page": 245,
      "action_type": "special",
      "summary": "Prepare INT mod + Wizard Lvl spells daily from your spellbook; Ritual Casting even without preparing.",
      "summary_fa": "آماده‌سازی روزانه INT + لول ویزارد از کتاب جادو؛ Ritual Casting حتی برای اسپل‌های آماده نشده."
    },
    {
      "id": "wizard-arcane-recovery",
      "name": "Arcane Recovery",
      "name_fa": "بازیابی آرکان",
      "level_unlocked": 1,
      "yadollah_page": 245,
      "action_type": "special",
      "summary": "1/day on Short Rest recover spell slots whose total levels <= ceil(Wizard Lvl / 2) (max slot 5th).",
      "summary_fa": "۱ بار در روز روی استراحت کوتاه، بازیابی اسلات‌ها به مجموع سقف ceil(لول ویزارد / 2) (سقف سطح ۵).",
      "uses_key": "arcane_recovery"
    },
    {
      "id": "wizard-spell-mastery",
      "name": "Spell Mastery",
      "name_fa": "تسلط بر اسپل",
      "level_unlocked": 18,
      "yadollah_page": 247,
      "action_type": "passive",
      "summary": "Cast 1 chosen 1st-level and 1 chosen 2nd-level Wizard spell at will without expending slots.",
      "summary_fa": "اجرای بی‌نهایت ۱ اسپل سطح ۱ و ۱ اسپل سطح ۲ انتخابی بدون مصرف اسلات."
    },
    {
      "id": "wizard-signature-spells",
      "name": "Signature Spells",
      "name_fa": "اسپل‌های امضا",
      "level_unlocked": 20,
      "yadollah_page": 247,
      "action_type": "passive",
      "summary": "Two chosen 3rd-level spells are always prepared; cast each 1/Short or Long Rest free.",
      "summary_fa": "۲ اسپل سطح ۳ انتخابی همیشه آماده هستند و هرکدام ۱ بار در استراحت کوتاه/بلند رایگان اجرا می‌شوند."
    }
  ]
};

export const SUBCLASS_FEATURES = {
  "Artificer": {
    "Alchemist": [
      {
        "id": "art-alc-tools",
        "name": "Tool Proficiency",
        "name_fa": "مهارت ابزار کیمیاگری",
        "level_unlocked": 3,
        "yadollah_page": 74,
        "action_type": "passive",
        "summary": "Gain Alchemist's Supplies proficiency (or another Artisan's Tool).",
        "summary_fa": "کسب مهارت در Alchemist's Supplies (یا یک Artisan's Tool دیگر)."
      },
      {
        "id": "art-alc-elixir",
        "name": "Experimental Elixir",
        "name_fa": "اکسیر آزمایشی",
        "level_unlocked": 3,
        "yadollah_page": 75,
        "action_type": "action",
        "summary": "Craft 1 random elixir/Long Rest (2 at L6, 3 at L15), or spend a slot to pick effect (Heal, Speed, +1 AC, Boldness, Fly, Alter Self).",
        "summary_fa": "ساخت ۱ اکسیر تصادفی در استراحت بلند (۲ لول ۶، ۳ لول ۱۵) یا با خرج اسلات و انتخاب اثر.",
        "roll_config": {
          "kind": "check",
          "dice": "1d6",
          "label": "Experimental Elixir Table"
        }
      },
      {
        "id": "art-alc-savant",
        "name": "Alchemical Savant",
        "name_fa": "دانش کیمیاگری",
        "level_unlocked": 5,
        "yadollah_page": 75,
        "action_type": "passive",
        "summary": "Add INT mod (min +1) to 1 roll of healing or Acid/Fire/Necrotic/Poison damage cast with Alchemist's Supplies.",
        "summary_fa": "افزودن مادیفایر INT (حداقل +۱) به ۱ تاس شفا یا آسیب Acid/Fire/Necrotic/Poison با ابزار کیمیاگری."
      },
      {
        "id": "art-alc-reagents",
        "name": "Restorative Reagents",
        "name_fa": "واکنش‌گرهای ترمیم‌کننده",
        "level_unlocked": 9,
        "yadollah_page": 75,
        "action_type": "passive",
        "summary": "Elixirs grant 2d6+INT Temp HP; cast Lesser Restoration INT mod times/Long Rest free.",
        "summary_fa": "اکسیرها 2d6+INT جان موقت می‌دهند؛ اجرای رایگان Lesser Restoration (INT بار در استراحت بلند)."
      },
      {
        "id": "art-alc-mastery",
        "name": "Chemical Mastery",
        "name_fa": "تسلط شیمیایی",
        "level_unlocked": 15,
        "yadollah_page": 75,
        "action_type": "passive",
        "summary": "Resistance to Acid & Poison, immunity to Poisoned; cast Greater Restoration & Heal 1/Long Rest each free.",
        "summary_fa": "مقاومت Acid و Poison، مصونیت Poisoned؛ اجرای رایگان Greater Restoration و Heal (۱ بار در استراحت بلند)."
      }
    ],
    "Armorer": [
      {
        "id": "art-arm-tools",
        "name": "Tools of the Trade",
        "name_fa": "ابزار حرفه",
        "level_unlocked": 3,
        "yadollah_page": 76,
        "action_type": "passive",
        "summary": "Gain proficiency with Heavy Armor and Smith's Tools.",
        "summary_fa": "کسب مهارت در زره سنگین (Heavy Armor) و Smith's Tools."
      },
      {
        "id": "art-arm-arcane",
        "name": "Arcane Armor",
        "name_fa": "زره آرکان",
        "level_unlocked": 3,
        "yadollah_page": 76,
        "action_type": "action",
        "summary": "Turn worn armor into Arcane Armor (no STR req, spellcasting focus, covers body, replaces limbs, don/doff as Action).",
        "summary_fa": "تبدیل زره به Arcane Armor (بدون نیاز به STR، نقش Focus، جایگزین اندام‌های ازدست‌رفته)."
      },
      {
        "id": "art-arm-model",
        "name": "Armor Model",
        "name_fa": "مدل زره",
        "level_unlocked": 3,
        "yadollah_page": 77,
        "action_type": "bonus",
        "summary": "Pick Guardian (Thunder Gauntlets 1d8 Thunder + Defensive Field Temp HP = Artificer Lvl) or Infiltrator (Lightning Launcher 1d6+1d6 Lightning, +5 ft. speed, Stealth Adv).",
        "summary_fa": "انتخاب مدل Guardian (دستکش 1d8 Thunder و سپر جان موقت) یا Infiltrator (پرتابگر صاعقه 1d6+1d6، +۵ فوت سرعت، Adv در Stealth)."
      },
      {
        "id": "art-arm-extra-attack",
        "name": "Extra Attack",
        "name_fa": "حمله اضافه",
        "level_unlocked": 5,
        "yadollah_page": 77,
        "action_type": "passive",
        "summary": "Attack twice instead of once with the Attack action.",
        "summary_fa": "انجام ۲ حمله با اکشن Attack."
      },
      {
        "id": "art-arm-mods",
        "name": "Armor Modifications",
        "name_fa": "اصلاحات زره",
        "level_unlocked": 9,
        "yadollah_page": 77,
        "action_type": "passive",
        "summary": "Armor counts as 4 separate pieces (chest, boots, helm, weapon) for Infusions; +2 max active Infusions (armor only).",
        "summary_fa": "زره به ۴ بخش جداگانه برای Infusion تقسیم می‌شود و سقف Infusion فعال ۲ عدد افزایش می‌یابد."
      },
      {
        "id": "art-arm-perfected",
        "name": "Perfected Armor",
        "name_fa": "زره تکامل‌یافته",
        "level_unlocked": 15,
        "yadollah_page": 78,
        "action_type": "reaction",
        "summary": "Guardian: Reaction pull creature up to 25 ft. (STR save) + melee hit (PB/LR). Infiltrator: hit targets glow, Disadv vs you, next hit Adv + 1d6 Lightning.",
        "summary_fa": "Guardian: کشیدن دشمن با ری‌اکشن تا ۲۵ فوت و ضربه. Infiltrator: درخشش هدف، Disadv علیه شما، +1d6 Lightning و Adv حمله بعدی."
      }
    ],
    "Artillerist": [
      {
        "id": "art-art-tools",
        "name": "Tool Proficiency",
        "name_fa": "مهارت چوب‌تراشی",
        "level_unlocked": 3,
        "yadollah_page": 78,
        "action_type": "passive",
        "summary": "Gain Woodcarver's Tools proficiency (or another Artisan's Tool).",
        "summary_fa": "کسب مهارت در Woodcarver's Tools (یا یک Artisan's Tool دیگر)."
      },
      {
        "id": "art-art-cannon",
        "name": "Eldritch Cannon",
        "name_fa": "توپ الدریچ",
        "level_unlocked": 3,
        "yadollah_page": 78,
        "action_type": "bonus",
        "summary": "Create AC 18, HP 5×Lvl cannon (1/LR free or slot); Bonus Action fires Flamethrower (2d8 Fire DEX save), Force Ballista (2d8 Force + 5 ft. push), or Protector (1d8+INT Temp HP).",
        "summary_fa": "ساخت توپ (AC 18، HP=5×لول)؛ فعال‌سازی با بونس اکشن: Flamethrower، Force Ballista یا Protector.",
        "roll_config": {
          "kind": "damage",
          "dice": "2d8",
          "damage_type": "Force",
          "label": "Eldritch Cannon"
        }
      },
      {
        "id": "art-art-firearm",
        "name": "Arcane Firearm",
        "name_fa": "سلاح گرم آرکان",
        "level_unlocked": 5,
        "yadollah_page": 79,
        "action_type": "passive",
        "summary": "Inscribe a wand/staff/rod as focus; add +1d8 to one damage roll of Artificer spells cast through it.",
        "summary_fa": "تبدیل Wand/Staff/Rod به Arcane Firearm؛ افزودن +1d8 به یکی از تاس‌های دمیج اسپل‌های آرتیفیسر.",
        "roll_config": {
          "kind": "damage",
          "dice": "1d8",
          "label": "Arcane Firearm Bonus"
        }
      },
      {
        "id": "art-art-explosive",
        "name": "Explosive Cannon",
        "name_fa": "توپ انفجاری",
        "level_unlocked": 9,
        "yadollah_page": 79,
        "action_type": "action",
        "summary": "Cannon damage increases by +1d8 (to 3d8); detonate as an Action in 20-ft. radius (DEX save or 3d8 Force, half on save).",
        "summary_fa": "افزایش آسیب توپ به 3d8؛ انفجار اختیاری در شعاع ۲۰ فوت (DEX Save یا 3d8 Force).",
        "roll_config": {
          "kind": "save",
          "dice": "3d8",
          "damage_type": "Force",
          "save_ability": "DEX",
          "dc": "spell_dc",
          "label": "Detonate Cannon"
        }
      },
      {
        "id": "art-art-fortified",
        "name": "Fortified Position",
        "name_fa": "موضع مستحکم",
        "level_unlocked": 15,
        "yadollah_page": 80,
        "action_type": "passive",
        "summary": "Allies within 10 ft. of cannon gain Half Cover; maintain 2 cannons simultaneously and fire both with 1 Bonus Action.",
        "summary_fa": "Half Cover برای یاران در ۱۰ فوتی توپ؛ کنترل هم‌زمان ۲ توپ با یک بونس اکشن."
      }
    ],
    "Battle Smith": [
      {
        "id": "art-bs-tools",
        "name": "Tool Proficiency",
        "name_fa": "مهارت آهنگری",
        "level_unlocked": 3,
        "yadollah_page": 80,
        "action_type": "passive",
        "summary": "Gain Smith's Tools proficiency (or another Artisan's Tool).",
        "summary_fa": "کسب مهارت در Smith's Tools (یا یک Artisan's Tool دیگر)."
      },
      {
        "id": "art-bs-ready",
        "name": "Battle Ready",
        "name_fa": "آماده نبرد",
        "level_unlocked": 3,
        "yadollah_page": 80,
        "action_type": "passive",
        "summary": "Gain Martial Weapon proficiency; use INT mod instead of STR/DEX for attack & damage with magic weapons.",
        "summary_fa": "مهارت در سلاح‌های Martial؛ استفاده از INT به‌جای STR/DEX برای حمله و دمیج با سلاح‌های جادویی."
      },
      {
        "id": "art-bs-defender",
        "name": "Steel Defender",
        "name_fa": "مدافع فولادی",
        "level_unlocked": 3,
        "yadollah_page": 80,
        "action_type": "bonus",
        "summary": "Loyal construct ally (AC 15, HP 2+INT+5×Lvl, Poison/Charmed/Exhaustion/Poisoned immune); shares your Init, acts right after you with Bonus Action.",
        "summary_fa": "همراه فولادی (AC 15، HP=2+INT+5×لول) که بلافاصله بعد از نوبت شما با بونس اکشن فرمان می‌گیرد."
      },
      {
        "id": "art-bs-extra-attack",
        "name": "Extra Attack",
        "name_fa": "حمله اضافه",
        "level_unlocked": 5,
        "yadollah_page": 82,
        "action_type": "passive",
        "summary": "Attack twice instead of once with the Attack action.",
        "summary_fa": "انجام ۲ حمله با اکشن Attack."
      },
      {
        "id": "art-bs-jolt",
        "name": "Arcane Jolt",
        "name_fa": "شوک آرکان",
        "level_unlocked": 9,
        "yadollah_page": 82,
        "action_type": "special",
        "summary": "1/turn on magic weapon or Steel Defender hit: deal +2d6 Force (4d6 L15) or heal an ally in 30 ft. for 2d6 (INT mod uses/LR).",
        "summary_fa": "۱/نوبت هنگام اصابت سلاح جادویی یا مدافع: +2d6 Force یا شفا 2d6 (4d6 در لول ۱۵؛ INT بار در استراحت بلند).",
        "roll_config": {
          "kind": "damage",
          "dice": "2d6",
          "damage_type": "Force",
          "label": "Arcane Jolt"
        }
      },
      {
        "id": "art-bs-improved",
        "name": "Improved Defender",
        "name_fa": "مدافع ارتقایافته",
        "level_unlocked": 15,
        "yadollah_page": 82,
        "action_type": "passive",
        "summary": "Arcane Jolt becomes 4d6; Steel Defender gains +2 AC (to 17); Deflect Attack deals 1d4+INT Force to attacker.",
        "summary_fa": "Arcane Jolt برابر 4d6، افزایش AC مدافع به ۱۷، و آسیب متقابل 1d4+INT Force با Deflect Attack."
      }
    ]
  },
  "Barbarian": {
    "Path of the Ancestral Guardian": [
      {
        "id": "brb-ag-protectors",
        "name": "Ancestral Protectors",
        "name_fa": "نگهبانان اجدادی",
        "level_unlocked": 3,
        "yadollah_page": 93,
        "action_type": "passive",
        "summary": "While Raging, first creature hit has Disadv attacking others, and allies have Resistance against its attacks.",
        "summary_fa": "هنگام Rage، اولین هدف ضربه‌خورده در حمله به دیگران Disadv دارد و یاران مقابل ضرباتش مقاومت دارند."
      },
      {
        "id": "brb-ag-shield",
        "name": "Spirit Shield",
        "name_fa": "سپر ارواح",
        "level_unlocked": 6,
        "yadollah_page": 93,
        "action_type": "reaction",
        "summary": "While Raging, Reaction reduces damage to an ally within 30 ft. by 2d6 (3d6 L10, 4d6 L14).",
        "summary_fa": "هنگام Rage، با ری‌اکشن آسیب یک یار در ۳۰ فوتی را 2d6 کم کنید (3d6 لول ۱۰، 4d6 لول ۱۴).",
        "roll_config": {
          "kind": "reduction",
          "dice": "2d6",
          "label": "Spirit Shield"
        }
      },
      {
        "id": "brb-ag-consult",
        "name": "Consult the Spirits",
        "name_fa": "مشورت با ارواح",
        "level_unlocked": 10,
        "yadollah_page": 93,
        "action_type": "special",
        "summary": "Cast Augury or Clairvoyance (WIS) without slot or components (1/Short or Long Rest).",
        "summary_fa": "اجرای رایگان Augury یا Clairvoyance بر پایه WIS (۱ بار در استراحت کوتاه/بلند)."
      },
      {
        "id": "brb-ag-vengeful",
        "name": "Vengeful Ancestors",
        "name_fa": "اجداد انتقام‌جو",
        "level_unlocked": 14,
        "yadollah_page": 93,
        "action_type": "passive",
        "summary": "Attacker takes Force damage equal to the damage prevented by your Spirit Shield.",
        "summary_fa": "مهاجم همان مقدار آسیبی را که با Spirit Shield کم شد، به‌عنوان Force Damage می‌خورد."
      }
    ],
    "Path of the Battlerager": [
      {
        "id": "brb-br-armor",
        "name": "Battlerager Armor",
        "name_fa": "زره بتل‌ریجر",
        "level_unlocked": 3,
        "yadollah_page": 94,
        "action_type": "bonus",
        "summary": "In spiked armor during Rage: Bonus Action melee spike attack (1d4+STR Piercing); successful Grapple deals 3 Piercing.",
        "summary_fa": "با زره تیغ‌دار هنگام Rage: حمله بونس اکشن 1d4+STR Piercing؛ گلاویز موفق ۳ آسیب Piercing می‌زند.",
        "roll_config": {
          "kind": "attack",
          "dice": "1d4",
          "mod_formula": "str_mod",
          "damage_type": "Piercing",
          "label": "Spiked Armor"
        }
      },
      {
        "id": "brb-br-abandon",
        "name": "Reckless Abandon",
        "name_fa": "بی‌پروایی خشن",
        "level_unlocked": 6,
        "yadollah_page": 94,
        "action_type": "passive",
        "summary": "Reckless Attack while Raging grants Temp HP equal to CON mod (min 1; fades when Rage ends).",
        "summary_fa": "Reckless Attack هنگام Rage، جان موقت برابر مادیفایر CON (حداقل ۱) می‌دهد."
      },
      {
        "id": "brb-br-charge",
        "name": "Battlerager Charge",
        "name_fa": "یورش بتل‌ریجر",
        "level_unlocked": 10,
        "yadollah_page": 94,
        "action_type": "bonus",
        "summary": "While Raging, take the Dash action as a Bonus Action.",
        "summary_fa": "هنگام Rage می‌توانید Dash را به‌عنوان بونس اکشن بزنید."
      },
      {
        "id": "brb-br-retribution",
        "name": "Spiked Retribution",
        "name_fa": "تلافی تیغ‌دار",
        "level_unlocked": 14,
        "yadollah_page": 94,
        "action_type": "passive",
        "summary": "While Raging in spiked armor, melee attackers within 5 ft. take 3 Piercing damage.",
        "summary_fa": "در Rage با زره تیغ‌دار، هر ضربه نزدیک از ۵ فوتی ۳ آسیب Piercing برمی‌گرداند."
      }
    ],
    "Path of the Berserker": [
      {
        "id": "brb-bz-frenzy",
        "name": "Frenzy",
        "name_fa": "جنون نبرد",
        "level_unlocked": 3,
        "yadollah_page": 94,
        "action_type": "bonus",
        "summary": "Enter Frenzy during Rage to make 1 Bonus Action melee attack each turn; gain 1 Exhaustion level when Rage ends.",
        "summary_fa": "در حال Rage هر نوبت ۱ حمله نزدیک اضافه با بونس اکشن بزنید (۱ سطح خستگی پس از پایان Rage)."
      },
      {
        "id": "brb-bz-mindless",
        "name": "Mindless Rage",
        "name_fa": "خشم بی‌فکر",
        "level_unlocked": 6,
        "yadollah_page": 94,
        "action_type": "passive",
        "summary": "Immune to Charmed and Frightened while Raging (existing effects suspended).",
        "summary_fa": "مصونیت از Charmed و Frightened هنگام فعال‌بودن Rage."
      },
      {
        "id": "brb-bz-presence",
        "name": "Intimidating Presence",
        "name_fa": "حضور ترسناک",
        "level_unlocked": 10,
        "yadollah_page": 95,
        "action_type": "action",
        "summary": "Force 1 creature within 30 ft. to make a WIS save (DC 8+PB+CHA) or be Frightened (extend with Action).",
        "summary_fa": "واداشتن هدف در ۳۰ فوتی به WIS Save (DC = 8+PB+CHA) یا Frightened شدن.",
        "roll_config": {
          "kind": "save",
          "save_ability": "WIS",
          "dc": "cha_dc",
          "label": "Intimidating Presence"
        }
      },
      {
        "id": "brb-bz-retaliation",
        "name": "Retaliation",
        "name_fa": "تلافی",
        "level_unlocked": 14,
        "yadollah_page": 95,
        "action_type": "reaction",
        "summary": "Reaction melee weapon attack against a creature within 5 ft. that damages you.",
        "summary_fa": "ری‌اکشن حمله نزدیک به دشمنی در ۵ فوتی که به شما آسیب بزند."
      }
    ],
    "Path of the Storm Herald": [
      {
        "id": "brb-sh-aura",
        "name": "Storm Aura",
        "name_fa": "هاله طوفان",
        "level_unlocked": 3,
        "yadollah_page": 95,
        "action_type": "bonus",
        "summary": "10-ft. Rage aura (Desert: fire dmg, Sea: lightning DEX save 1d6..4d6, Tundra: Temp HP 2..6); trigger with Bonus Action.",
        "summary_fa": "هاله ۱۰ فوتی Rage (صحرا: دمیج آتش، دریا: صاعقه 1d6 تا 4d6، توندرا: جان موقت ۲ تا ۶) قابل فعال‌سازی با بونس اکشن."
      },
      {
        "id": "brb-sh-soul",
        "name": "Storm Soul",
        "name_fa": "روح طوفان",
        "level_unlocked": 6,
        "yadollah_page": 95,
        "action_type": "passive",
        "summary": "Permanent benefit by aura type: Desert (Fire res + ignite), Sea (Lightning res + swim 30 ft. + water breathing), Tundra (Cold res + freeze water).",
        "summary_fa": "مقاومت دائمی: صحرا (Fire)، دریا (Lightning + شنا ۳۰ فوت و تنفس زیر آب)، توندرا (Cold + انجماد آب)."
      },
      {
        "id": "brb-sh-shielding",
        "name": "Shielding Storm",
        "name_fa": "طوفان محافظ",
        "level_unlocked": 10,
        "yadollah_page": 96,
        "action_type": "aura",
        "summary": "Allies inside your Storm Aura gain your Storm Soul damage resistance.",
        "summary_fa": "یاران درون هاله طوفان شما مقاومت Storm Soul شما را می‌گیرند."
      },
      {
        "id": "brb-sh-raging",
        "name": "Raging Storm",
        "name_fa": "طوفان خشمگین",
        "level_unlocked": 14,
        "yadollah_page": 96,
        "action_type": "reaction",
        "summary": "Desert: Reaction half-lvl Fire dmg (DEX save). Sea: Reaction hit knocks Prone (STR save). Tundra: STR save or speed 0.",
        "summary_fa": "صحرا: آتش متقابل (DEX Save). دریا: انداختن Prone (STR Save). توندرا: صفر کردن سرعت (STR Save)."
      }
    ],
    "Path of the Totem Warrior": [
      {
        "id": "brb-tw-seeker",
        "name": "Spirit Seeker",
        "name_fa": "جوینده ارواح",
        "level_unlocked": 3,
        "yadollah_page": 96,
        "action_type": "special",
        "summary": "Cast Beast Sense and Speak with Animals as Rituals only.",
        "summary_fa": "اجرای Beast Sense و Speak with Animals فقط به‌صورت Ritual."
      },
      {
        "id": "brb-tw-spirit",
        "name": "Totem Spirit",
        "name_fa": "روح توتم",
        "level_unlocked": 3,
        "yadollah_page": 96,
        "action_type": "passive",
        "summary": "Rage bonus by animal: Bear (res all except Psychic), Eagle (Disadv AoO + BA Dash), Elk (+15 ft. speed), Tiger (jump boost), Wolf (ally melee Adv).",
        "summary_fa": "مزیت Rage: خرس (مقاومت همه جز Psychic)، عقاب (BA Dash)، گوزن (+۱۵ فوت سرعت)، ببر (پرش)، گرگ (Adv یاران)."
      },
      {
        "id": "brb-tw-aspect",
        "name": "Aspect of the Beast",
        "name_fa": "سیمای جانور",
        "level_unlocked": 6,
        "yadollah_page": 97,
        "action_type": "passive",
        "summary": "Utility boon by animal: Bear (2x carry), Eagle (1-mile sight), Elk (2x travel pace), Tiger (2 skills), Wolf (fast tracking / stealth).",
        "summary_fa": "قابلیت اکتشافی توتم انتخابی (حمل ۲×، دید عقاب، سرعت سفر ۲×، ۲ اسکیل یا ردگیری)."
      },
      {
        "id": "brb-tw-walker",
        "name": "Spirit Walker",
        "name_fa": "رهرو ارواح",
        "level_unlocked": 10,
        "yadollah_page": 97,
        "action_type": "special",
        "summary": "Cast Commune with Nature as a Ritual.",
        "summary_fa": "اجرای اسپل Commune with Nature به‌صورت Ritual."
      },
      {
        "id": "brb-tw-attunement",
        "name": "Totemic Attunement",
        "name_fa": "هماهنگی توتمی",
        "level_unlocked": 14,
        "yadollah_page": 97,
        "action_type": "bonus",
        "summary": "Capstone animal Rage power (Bear Disadv Aura, Eagle short flight, Elk BA trample 1d12+STR, Tiger charge attack, Wolf BA knock Prone).",
        "summary_fa": "قدرت پیشرفته Rage (خرس: Disadv، عقاب: پرواز کوتاه، گوزن: 1d12+STR، ببر: حمله اضافه، گرگ: Prone)."
      }
    ],
    "Path of the Zealot": [
      {
        "id": "brb-zl-fury",
        "name": "Divine Fury",
        "name_fa": "خشم الهی",
        "level_unlocked": 3,
        "yadollah_page": 98,
        "action_type": "passive",
        "summary": "While Raging, first hit each turn deals +1d6 + floor(Barbarian Lvl / 2) Necrotic or Radiant damage.",
        "summary_fa": "هنگام Rage، اولین ضربه هر نوبت +1d6 + نصف لول باربارین دمیج Radiant یا Necrotic می‌زند.",
        "roll_config": {
          "kind": "damage",
          "dice": "1d6",
          "mod_formula": "barb_half_level",
          "damage_type": "Radiant",
          "label": "Divine Fury"
        }
      },
      {
        "id": "brb-zl-warrior",
        "name": "Warrior of the Gods",
        "name_fa": "جنگجوی خدایان",
        "level_unlocked": 3,
        "yadollah_page": 98,
        "action_type": "passive",
        "summary": "Spells whose sole effect is returning you to life require no material components.",
        "summary_fa": "اسپل‌های زنده کردن شما نیازی به اجزای مادی ندارند."
      },
      {
        "id": "brb-zl-focus",
        "name": "Fanatical Focus",
        "name_fa": "تمرکز متعصبانه",
        "level_unlocked": 6,
        "yadollah_page": 98,
        "action_type": "special",
        "summary": "1/Rage reroll a failed saving throw (must use new roll).",
        "summary_fa": "۱ بار در هر Rage، یک Saving Throw ناموفق را دوباره بریزید."
      },
      {
        "id": "brb-zl-presence",
        "name": "Zealous Presence",
        "name_fa": "حضور پرشور",
        "level_unlocked": 10,
        "yadollah_page": 98,
        "action_type": "bonus",
        "summary": "Up to 10 allies in 60 ft. gain Adv on attack rolls and saving throws until your next turn.",
        "summary_fa": "تا ۱۰ یار در ۶۰ فوتی تا نوبت بعدی شما Adv در حمله و Save می‌گیرند."
      },
      {
        "id": "brb-zl-beyond",
        "name": "Rage Beyond Death",
        "name_fa": "خشم فراتر از مرگ",
        "level_unlocked": 14,
        "yadollah_page": 98,
        "action_type": "passive",
        "summary": "While Raging, 0 HP doesn't knock you unconscious; failed death saves only kill you once Rage ends at 0 HP.",
        "summary_fa": "هنگام Rage با ۰ HP بیهوش نمی‌شوید و مرگ تنها پس از پایان Rage رخ می‌دهد."
      }
    ]
  },
  "Bard": {
    "College of Eloquence": [
      {
        "id": "brd-el-silver",
        "name": "Silver Tongue",
        "name_fa": "زبان نقره‌ای",
        "level_unlocked": 3,
        "yadollah_page": 105,
        "action_type": "passive",
        "summary": "Treat d20 rolls of 9 or lower as 10 on Persuasion and Deception checks.",
        "summary_fa": "روی چک‌های Persuasion و Deception عدد ۹ یا پایین‌تر را ۱۰ حساب کنید."
      },
      {
        "id": "brd-el-unsettling",
        "name": "Unsettling Words",
        "name_fa": "کلمات متزلزل‌کننده",
        "level_unlocked": 3,
        "yadollah_page": 105,
        "action_type": "bonus",
        "summary": "Spend 1 Bardic Inspiration: subtract rolled die from 1 creature's next saving throw within 60 ft.",
        "summary_fa": "خرج ۱ Bardic Inspiration برای کم‌کردن تاس آن از Save بعدی دشمن تا ۶۰ فوت.",
        "uses_key": "bardic_inspiration",
        "roll_config": {
          "kind": "utility",
          "dice": "scaled_bardic_die",
          "label": "Unsettling Words",
          "resource_key": "bardic_inspiration",
          "resource_cost": 1
        }
      },
      {
        "id": "brd-el-unfailing",
        "name": "Unfailing Inspiration",
        "name_fa": "الهام بی‌خطا",
        "level_unlocked": 6,
        "yadollah_page": 105,
        "action_type": "passive",
        "summary": "If a creature adds your Bardic Inspiration and still fails, the die is NOT expended.",
        "summary_fa": "اگر یار با استفاده از تاس الهام شما باز شکست بخورد، تاس نمی‌سوزد."
      },
      {
        "id": "brd-el-speech",
        "name": "Universal Speech",
        "name_fa": "سخن جهانی",
        "level_unlocked": 6,
        "yadollah_page": 105,
        "action_type": "action",
        "summary": "Make up to CHA mod creatures within 60 ft. understand you for 1 hour (1/LR free or spend slot).",
        "summary_fa": "درک گفتار شما توسط CHA نفر در ۶۰ فوتی برای ۱ ساعت (۱ بار در استراحت بلند رایگان)."
      },
      {
        "id": "brd-el-infectious",
        "name": "Infectious Inspiration",
        "name_fa": "الهام مسری",
        "level_unlocked": 14,
        "yadollah_page": 105,
        "action_type": "reaction",
        "summary": "When an ally succeeds using your Bardic Inspiration, give another ally within 60 ft. a free die (CHA mod uses/LR).",
        "summary_fa": "وقتی یاری با الهام شما موفق شود، به یار دیگری در ۶۰ فوتی تاس رایگان بدهید (CHA بار در استراحت بلند)."
      }
    ],
    "College of Glamour": [
      {
        "id": "brd-gl-mantle",
        "name": "Mantle of Inspiration",
        "name_fa": "ردای الهام",
        "level_unlocked": 3,
        "yadollah_page": 106,
        "action_type": "bonus",
        "summary": "Spend 1 BI: up to CHA mod allies in 60 ft. gain 5 Temp HP (8 L5, 11 L10, 14 L15) and may Reaction-move without AoO.",
        "summary_fa": "خرج ۱ BI: تا CHA یار در ۶۰ فوتی جان موقت (۵/۸/۱۱/۱۴) و حرکت رایگان با ری‌اکشن بدون AoO می‌گیرند."
      },
      {
        "id": "brd-gl-performance",
        "name": "Enthralling Performance",
        "name_fa": "اجرای مسحورکننده",
        "level_unlocked": 3,
        "yadollah_page": 106,
        "action_type": "special",
        "summary": "Perform 1 min: up to CHA mod listeners make a WIS save or are Charmed for 1 hr (1/LR).",
        "summary_fa": "اجرای ۱ دقیقه‌ای: تا CHA شنونده WIS Save می‌ریزند یا ۱ ساعت Charmed می‌شوند."
      },
      {
        "id": "brd-gl-majesty",
        "name": "Mantle of Majesty",
        "name_fa": "ردای شکوه",
        "level_unlocked": 6,
        "yadollah_page": 106,
        "action_type": "bonus",
        "summary": "1 min: cast Command as a Bonus Action each turn without slots (Charmed foes auto-fail; 1/LR).",
        "summary_fa": "۱ دقیقه اجرای رایگان Command با بونس اکشن (Charmedها خودکار شکست می‌خورند؛ ۱ بار در استراحت بلند)."
      },
      {
        "id": "brd-gl-unbreakable",
        "name": "Unbreakable Majesty",
        "name_fa": "شکوه شکست‌ناپذیر",
        "level_unlocked": 14,
        "yadollah_page": 106,
        "action_type": "bonus",
        "summary": "1 min: first-time attackers each turn make CHA save or must target someone else (1/SR or LR).",
        "summary_fa": "۱ دقیقه: مهاجمان بار اول باید CHA Save بریزند یا هدف را عوض کنند (۱ بار در استراحت کوتاه/بلند)."
      }
    ],
    "College of Lore": [
      {
        "id": "brd-lo-profs",
        "name": "Bonus Proficiencies",
        "name_fa": "مهارت‌های اضافه",
        "level_unlocked": 3,
        "yadollah_page": 107,
        "action_type": "passive",
        "summary": "Gain proficiency in any 3 skills of your choice.",
        "summary_fa": "کسب مهارت در ۳ اسکیل دلخواه."
      },
      {
        "id": "brd-lo-cutting",
        "name": "Cutting Words",
        "name_fa": "کلمات برنده",
        "level_unlocked": 3,
        "yadollah_page": 107,
        "action_type": "reaction",
        "summary": "Spend 1 BI to subtract rolled die from a creature's attack, ability check, or damage within 60 ft.",
        "summary_fa": "خرج ۱ BI با ری‌اکشن برای کم‌کردن عدد تاس آن از حمله، چک یا دمیج دشمن تا ۶۰ فوت.",
        "uses_key": "bardic_inspiration",
        "roll_config": {
          "kind": "utility",
          "dice": "scaled_bardic_die",
          "label": "Cutting Words",
          "resource_key": "bardic_inspiration",
          "resource_cost": 1
        }
      },
      {
        "id": "brd-lo-secrets",
        "name": "Additional Magical Secrets",
        "name_fa": "اسرار جادویی اضافه",
        "level_unlocked": 6,
        "yadollah_page": 107,
        "action_type": "passive",
        "summary": "Learn 2 spells of any class that you have slots for (counts as Bard spells).",
        "summary_fa": "یادگیری ۲ اسپل اضافه از هر کلس متناسب با سطح اسلات‌ها."
      },
      {
        "id": "brd-lo-peerless",
        "name": "Peerless Skill",
        "name_fa": "مهارت بی‌همتا",
        "level_unlocked": 14,
        "yadollah_page": 107,
        "action_type": "special",
        "summary": "Spend 1 BI to add the rolled die to your own ability check.",
        "summary_fa": "خرج ۱ BI برای افزودن تاس آن به Ability Check خودتان."
      }
    ],
    "College of Swords": [
      {
        "id": "brd-sw-flourish",
        "name": "Blade Flourish",
        "name_fa": "هنرنمایی تیغه",
        "level_unlocked": 3,
        "yadollah_page": 107,
        "action_type": "special",
        "summary": "Attack action grants +10 ft. speed; 1/turn spend 1 BI on hit for Defensive (+AC), Slashing (AoE dmg), or Mobile (push 5 ft.+die).",
        "summary_fa": "اکشن Attack سرعت را +۱۰ فوت می‌کند؛ خرج ۱ BI روی اصابت برای Defensive، Slashing یا Mobile Flourish."
      },
      {
        "id": "brd-sw-extra-attack",
        "name": "Extra Attack",
        "name_fa": "حمله اضافه",
        "level_unlocked": 6,
        "yadollah_page": 108,
        "action_type": "passive",
        "summary": "Attack twice instead of once with the Attack action.",
        "summary_fa": "انجام ۲ حمله با اکشن Attack."
      },
      {
        "id": "brd-sw-master",
        "name": "Master’s Flourish",
        "name_fa": "هنرنمایی استاد",
        "level_unlocked": 14,
        "yadollah_page": 108,
        "action_type": "passive",
        "summary": "Use a free d6 for Blade Flourish instead of expending Bardic Inspiration.",
        "summary_fa": "استفاده رایگان از 1d6 برای Blade Flourish به‌جای خرج Bardic Inspiration."
      }
    ],
    "College of Valor": [
      {
        "id": "brd-va-profs",
        "name": "Bonus Proficiencies",
        "name_fa": "مهارت‌های رزمی",
        "level_unlocked": 3,
        "yadollah_page": 108,
        "action_type": "passive",
        "summary": "Gain proficiency with Medium Armor, Shields, and Martial Weapons.",
        "summary_fa": "مهارت در زره متوسط، سپر و سلاح‌های Martial."
      },
      {
        "id": "brd-va-combat-insp",
        "name": "Combat Inspiration",
        "name_fa": "الهام رزمی",
        "level_unlocked": 3,
        "yadollah_page": 108,
        "action_type": "passive",
        "summary": "Allies with your BI may add it to weapon damage OR use Reaction to add it to AC vs 1 attack.",
        "summary_fa": "یار دارای BI می‌تواند آن را به دمیج سلاح یا با ری‌اکشن به AC اضافه کند."
      },
      {
        "id": "brd-va-extra-attack",
        "name": "Extra Attack",
        "name_fa": "حمله اضافه",
        "level_unlocked": 6,
        "yadollah_page": 108,
        "action_type": "passive",
        "summary": "Attack twice instead of once with the Attack action.",
        "summary_fa": "انجام ۲ حمله با اکشن Attack."
      },
      {
        "id": "brd-va-battle-magic",
        "name": "Battle Magic",
        "name_fa": "جادوی نبرد",
        "level_unlocked": 14,
        "yadollah_page": 108,
        "action_type": "bonus",
        "summary": "After casting a Bard spell with your Action, make 1 weapon attack as a Bonus Action.",
        "summary_fa": "پس از اجرای اسپل بارد با اکشن، ۱ حمله سلاح با بونس اکشن بزنید."
      }
    ],
    "College of Whispers": [
      {
        "id": "brd-wh-blades",
        "name": "Psychic Blades",
        "name_fa": "تیغ‌های روانی",
        "level_unlocked": 3,
        "yadollah_page": 109,
        "action_type": "special",
        "summary": "1/turn on weapon hit, spend 1 BI for +2d6 Psychic (3d6 L5, 5d6 L10, 8d6 L15).",
        "summary_fa": "۱/نوبت هنگام اصابت سلاح با خرج ۱ BI: +2d6 Psychic (3d6 لول ۵، 5d6 لول ۱۰، 8d6 لول ۱۵).",
        "uses_key": "bardic_inspiration",
        "roll_config": {
          "kind": "damage",
          "dice": "2d6",
          "damage_type": "Psychic",
          "label": "Psychic Blades",
          "resource_key": "bardic_inspiration",
          "resource_cost": 1
        }
      },
      {
        "id": "brd-wh-terror",
        "name": "Words of Terror",
        "name_fa": "کلمات وحشت",
        "level_unlocked": 3,
        "yadollah_page": 109,
        "action_type": "special",
        "summary": "Speak privately 1 min: WIS save or Frightened for 1 hr (1/SR or LR).",
        "summary_fa": "۱ دقیقه گفت‌وگو: WIS Save یا Frightened برای ۱ ساعت (۱ بار در استراحت کوتاه/بلند)."
      },
      {
        "id": "brd-wh-mantle",
        "name": "Mantle of Whispers",
        "name_fa": "ردای نجواها",
        "level_unlocked": 6,
        "yadollah_page": 109,
        "action_type": "reaction",
        "summary": "Capture a dying Humanoid's shadow within 30 ft.; Action wears its disguise & surface memories for 1 hr (1/SR or LR).",
        "summary_fa": "جذب سایه Humanoid درحال‌مرگ تا ۳۰ فوت و پوشیدن چهره و خاطرات سطحی او برای ۱ ساعت."
      },
      {
        "id": "brd-wh-shadow",
        "name": "Shadow Lore",
        "name_fa": "افسانه سایه",
        "level_unlocked": 14,
        "yadollah_page": 110,
        "action_type": "action",
        "summary": "Target within 30 ft. makes WIS save or is Charmed for 8 hours believing you know its darkest secret (1/LR).",
        "summary_fa": "هدف در ۳۰ فوتی WIS Save می‌ریزد یا ۸ ساعت Charmed می‌شود (۱ بار در استراحت بلند)."
      }
    ]
  },
  "Cleric": {
    "Arcana Domain": [
      {
        "id": "clr-arc-init",
        "name": "Arcane Initiate",
        "name_fa": "نوآموز آرکانا",
        "level_unlocked": 1,
        "yadollah_page": 117,
        "action_type": "passive",
        "summary": "Gain Arcana proficiency and 2 Wizard cantrips (count as Cleric cantrips).",
        "summary_fa": "مهارت در Arcana و یادگیری ۲ کنتریپ ویزارد."
      },
      {
        "id": "clr-arc-cd",
        "name": "Channel Divinity: Arcane Abjuration",
        "name_fa": "طرد آرکان",
        "level_unlocked": 2,
        "yadollah_page": 117,
        "action_type": "action",
        "summary": "Turn 1 Celestial, Elemental, Fey, or Fiend within 30 ft. (WIS save; banished at L5+ below CR threshold).",
        "summary_fa": "دفع ۱ Celestial/Elemental/Fey/Fiend تا ۳۰ فوت (WIS Save؛ تبعید از لول ۵ به بالا).",
        "uses_key": "channel_divinity"
      },
      {
        "id": "clr-arc-breaker",
        "name": "Spell Breaker",
        "name_fa": "شکننده اسپل",
        "level_unlocked": 6,
        "yadollah_page": 117,
        "action_type": "passive",
        "summary": "Healing an ally with a 1st+ level spell also ends 1 spell on them of level <= slot used.",
        "summary_fa": "درمان با اسلات ۱+ هم‌زمان ۱ اسپل هم‌سطح یا پایین‌تر را از روی هدف پاک می‌کند."
      },
      {
        "id": "clr-arc-potent",
        "name": "Potent Spellcasting",
        "name_fa": "جادوگری نیرومند",
        "level_unlocked": 8,
        "yadollah_page": 118,
        "action_type": "passive",
        "summary": "Add your WIS mod to the damage dealt by any Cleric cantrip.",
        "summary_fa": "افزودن مادیفایر WIS به دمیج تمام کنتریپ‌های کلریک."
      },
      {
        "id": "clr-arc-mastery",
        "name": "Arcane Mastery",
        "name_fa": "تسلط آرکانا",
        "level_unlocked": 17,
        "yadollah_page": 118,
        "action_type": "passive",
        "summary": "Always prepare one 6th, 7th, 8th, and 9th-level Wizard spell as Cleric spells.",
        "summary_fa": "دریافت و آماده‌سازی دائمی ۱ اسپل از هر سطح ۶، ۷، ۸ و ۹ ویزارد."
      }
    ],
    "Death Domain": [
      {
        "id": "clr-dth-prof",
        "name": "Bonus Proficiencies",
        "name_fa": "مهارت سلاح نظامی",
        "level_unlocked": 1,
        "yadollah_page": 118,
        "action_type": "passive",
        "summary": "Gain proficiency with Martial Weapons.",
        "summary_fa": "مهارت در سلاح‌های Martial."
      },
      {
        "id": "clr-dth-reaper",
        "name": "Reaper",
        "name_fa": "دروگر",
        "level_unlocked": 1,
        "yadollah_page": 118,
        "action_type": "passive",
        "summary": "Learn 1 Necromancy cantrip; target 2 creatures within 5 ft. of each other with single-target Necromancy cantrips.",
        "summary_fa": "یادگیری ۱ کنتریپ Necromancy و امکان هدف گرفتن ۲ دشمن مجاور با کنتریپ‌های Necromancy تک‌هدف."
      },
      {
        "id": "clr-dth-cd",
        "name": "Channel Divinity: Touch of Death",
        "name_fa": "لمس مرگ",
        "level_unlocked": 2,
        "yadollah_page": 118,
        "action_type": "special",
        "summary": "On melee hit, deal extra Necrotic damage = 5 + 2×Cleric level.",
        "summary_fa": "در اصابت نزدیک: آسیب Necrotic اضافه برابر ۵ + ۲×لول کلریک.",
        "uses_key": "channel_divinity",
        "roll_config": {
          "kind": "damage",
          "mod_formula": "cleric_touch_of_death",
          "damage_type": "Necrotic",
          "label": "Touch of Death",
          "resource_key": "channel_divinity",
          "resource_cost": 1
        }
      },
      {
        "id": "clr-dth-inescapable",
        "name": "Inescapable Destruction",
        "name_fa": "نابودی گریزناپذیر",
        "level_unlocked": 6,
        "yadollah_page": 118,
        "action_type": "passive",
        "summary": "Necrotic damage from your Cleric spells and Channel Divinity ignores Resistance.",
        "summary_fa": "دمیج Necrotic اسپل‌ها و Channel Divinity شما Resistance هدف را نادیده می‌گیرد."
      },
      {
        "id": "clr-dth-strike",
        "name": "Divine Strike",
        "name_fa": "ضربه الهی",
        "level_unlocked": 8,
        "yadollah_page": 119,
        "action_type": "passive",
        "summary": "1/turn add +1d8 Necrotic to weapon hit (+2d8 at L14).",
        "summary_fa": "۱/نوبت افزودن +1d8 Necrotic به ضربه سلاح (+2d8 در لول ۱۴).",
        "roll_config": {
          "kind": "damage",
          "dice": "1d8",
          "damage_type": "Necrotic",
          "label": "Divine Strike"
        }
      },
      {
        "id": "clr-dth-imp-reaper",
        "name": "Improved Reaper",
        "name_fa": "دروگر ارتقایافته",
        "level_unlocked": 17,
        "yadollah_page": 119,
        "action_type": "passive",
        "summary": "1st-to-5th-level single-target Necromancy spells can target 2 adjacent creatures (double costly M).",
        "summary_fa": "اسپل‌های Necromancy تک‌هدف سطح ۱ تا ۵ می‌توانند ۲ دشمن مجاور را هدف بگیرند."
      }
    ],
    "Forge Domain": [
      {
        "id": "clr-frg-prof",
        "name": "Bonus Proficiencies",
        "name_fa": "مهارت زره و آهنگری",
        "level_unlocked": 1,
        "yadollah_page": 119,
        "action_type": "passive",
        "summary": "Gain Heavy Armor and Smith's Tools proficiency.",
        "summary_fa": "مهارت در زره سنگین و Smith's Tools."
      },
      {
        "id": "clr-frg-blessing",
        "name": "Blessing of the Forge",
        "name_fa": "برکت کوره",
        "level_unlocked": 1,
        "yadollah_page": 119,
        "action_type": "special",
        "summary": "End of Long Rest: make 1 nonmagical armor (+1 AC) or weapon (+1 atk/dmg) magical until next Long Rest.",
        "summary_fa": "پایان استراحت بلند: تبدیل ۱ زره (+۱ AC) یا سلاح (+۱ حمله/دمیج) به جادویی."
      },
      {
        "id": "clr-frg-cd",
        "name": "Channel Divinity: Artisan’s Blessing",
        "name_fa": "برکت صنعتگر",
        "level_unlocked": 2,
        "yadollah_page": 119,
        "action_type": "special",
        "summary": "1-hr ritual creates a nonmagical metal item worth up to 100 gp using equal metal/coin.",
        "summary_fa": "مراسم ۱ ساعته برای ساخت شیء فلزی غیرجادویی تا ارزش ۱۰۰ gp.",
        "uses_key": "channel_divinity"
      },
      {
        "id": "clr-frg-soul",
        "name": "Soul of the Forge",
        "name_fa": "روح کوره",
        "level_unlocked": 6,
        "yadollah_page": 120,
        "action_type": "passive",
        "summary": "Gain Resistance to Fire damage and +1 AC while wearing Heavy Armor.",
        "summary_fa": "مقاومت در برابر Fire و +۱ به AC هنگام پوشیدن زره سنگین."
      },
      {
        "id": "clr-frg-strike",
        "name": "Divine Strike",
        "name_fa": "ضربه الهی",
        "level_unlocked": 8,
        "yadollah_page": 120,
        "action_type": "passive",
        "summary": "1/turn add +1d8 Fire to weapon hit (+2d8 at L14).",
        "summary_fa": "۱/نوبت افزودن +1d8 Fire به ضربه سلاح (+2d8 در لول ۱۴).",
        "roll_config": {
          "kind": "damage",
          "dice": "1d8",
          "damage_type": "Fire",
          "label": "Divine Strike"
        }
      },
      {
        "id": "clr-frg-saint",
        "name": "Saint of Forge and Fire",
        "name_fa": "قدیس کوره و آتش",
        "level_unlocked": 17,
        "yadollah_page": 120,
        "action_type": "passive",
        "summary": "Immunity to Fire damage; Resistance to nonmagical BPS while wearing Heavy Armor.",
        "summary_fa": "مصونیت کامل به Fire و مقاومت به BPS غیرجادویی در زره سنگین."
      }
    ],
    "Grave Domain": [
      {
        "id": "clr-grv-circle",
        "name": "Circle of Mortality",
        "name_fa": "چرخه مرگ",
        "level_unlocked": 1,
        "yadollah_page": 120,
        "action_type": "passive",
        "summary": "Maximize healing dice on 0 HP creatures; learn Spare the Dying (30-ft. Bonus Action).",
        "summary_fa": "حداکثر کردن تاس‌های درمان روی موجودات با ۰ HP؛ Spare the Dying با بُرد ۳۰ فوت و بونس اکشن."
      },
      {
        "id": "clr-grv-eyes",
        "name": "Eyes of the Grave",
        "name_fa": "چشمان گور",
        "level_unlocked": 1,
        "yadollah_page": 120,
        "action_type": "action",
        "summary": "Detect exact location of non-hidden Undead within 60 ft. (WIS mod uses/Long Rest).",
        "summary_fa": "تشخیص مکان دقیق Undeadها در ۶۰ فوتی (WIS بار در استراحت بلند)."
      },
      {
        "id": "clr-grv-cd",
        "name": "Channel Divinity: Path to the Grave",
        "name_fa": "مسیر به گور",
        "level_unlocked": 2,
        "yadollah_page": 121,
        "action_type": "action",
        "summary": "Curse 1 creature in 30 ft.: next hit against it has Vulnerability to all damage.",
        "summary_fa": "نفرین هدف تا ۳۰ فوت: ضربه بعدی به او Vulnerability (۲ برابر آسیب) می‌خورد.",
        "uses_key": "channel_divinity"
      },
      {
        "id": "clr-grv-sentinel",
        "name": "Sentinel at Death’s Door",
        "name_fa": "نگهبان آستانه مرگ",
        "level_unlocked": 6,
        "yadollah_page": 121,
        "action_type": "reaction",
        "summary": "Turn a critical hit within 30 ft. into a normal hit (WIS mod uses/Long Rest). (Omitted in PDF p.121; standard XGE L6.)",
        "summary_fa": "تبدیل یک ضربه Critical در ۳۰ فوتی به ضربه معمولی (WIS بار در استراحت بلند؛ در ص ۱۲۱ کتاب جا افتاده، قانون استاندارد XGE)."
      },
      {
        "id": "clr-grv-potent",
        "name": "Potent Spellcasting",
        "name_fa": "جادوگری نیرومند",
        "level_unlocked": 8,
        "yadollah_page": 121,
        "action_type": "passive",
        "summary": "Add your WIS mod to Cleric cantrip damage.",
        "summary_fa": "افزودن مادیفایر WIS به دمیج کنتریپ‌های کلریک."
      },
      {
        "id": "clr-grv-keeper",
        "name": "Keeper of Souls",
        "name_fa": "نگهبان ارواح",
        "level_unlocked": 17,
        "yadollah_page": 121,
        "action_type": "special",
        "summary": "1/round when an enemy dies within 30 ft., heal yourself or an ally for its Hit Dice count.",
        "summary_fa": "۱/دور هنگام مرگ دشمن در ۳۰ فوتی، درمان به اندازه تعداد Hit Dice او."
      }
    ],
    "Knowledge Domain": [
      {
        "id": "clr-knw-blessing",
        "name": "Blessing of Knowledge",
        "name_fa": "برکت دانش",
        "level_unlocked": 1,
        "yadollah_page": 121,
        "action_type": "passive",
        "summary": "Learn 2 languages and gain Expertise (2×PB) in 2 of Arcana, History, Nature, Religion.",
        "summary_fa": "یادگیری ۲ زبان و Expertise در ۲ مهارت از Arcana، History، Nature و Religion."
      },
      {
        "id": "clr-knw-cd",
        "name": "Channel Divinity: Knowledge of the Ages",
        "name_fa": "دانش اعصار",
        "level_unlocked": 2,
        "yadollah_page": 121,
        "action_type": "action",
        "summary": "Gain proficiency in 1 chosen skill or tool for 10 minutes.",
        "summary_fa": "کسب مهارت موقت در ۱ اسکیل یا ابزار برای ۱۰ دقیقه.",
        "uses_key": "channel_divinity"
      },
      {
        "id": "clr-knw-thoughts",
        "name": "Channel Divinity: Read Thoughts",
        "name_fa": "خواندن افکار",
        "level_unlocked": 6,
        "yadollah_page": 121,
        "action_type": "action",
        "summary": "Target in 60 ft. makes WIS save or you read thoughts (1 min) and may auto-land Suggestion.",
        "summary_fa": "WIS Save هدف در ۶۰ فوتی؛ خواندن افکار ۱ دقیقه و امکان اجرای بدون Save اسپل Suggestion.",
        "uses_key": "channel_divinity"
      },
      {
        "id": "clr-knw-potent",
        "name": "Potent Spellcasting",
        "name_fa": "جادوگری نیرومند",
        "level_unlocked": 8,
        "yadollah_page": 122,
        "action_type": "passive",
        "summary": "Add your WIS mod to Cleric cantrip damage.",
        "summary_fa": "افزودن مادیفایر WIS به دمیج کنتریپ‌های کلریک."
      },
      {
        "id": "clr-knw-visions",
        "name": "Visions of the Past",
        "name_fa": "رؤیاهای گذشته",
        "level_unlocked": 17,
        "yadollah_page": 122,
        "action_type": "special",
        "summary": "Meditate 1 min to glimpse object or area history (Concentration, 1/SR or LR).",
        "summary_fa": "مراقبه ۱ دقیقه‌ای برای دیدن تاریخچه یک شیء یا منطقه (۱ بار در استراحت)."
      }
    ],
    "Life Domain": [
      {
        "id": "clr-lif-prof",
        "name": "Bonus Proficiencies",
        "name_fa": "مهارت زره سنگین",
        "level_unlocked": 1,
        "yadollah_page": 122,
        "action_type": "passive",
        "summary": "Gain Heavy Armor proficiency.",
        "summary_fa": "مهارت در زره سنگین."
      },
      {
        "id": "clr-lif-disciple",
        "name": "Disciple of Life",
        "name_fa": "شاگرد حیات",
        "level_unlocked": 1,
        "yadollah_page": 122,
        "action_type": "passive",
        "summary": "Your 1st+ level healing spells restore + (2 + spell level) extra HP.",
        "summary_fa": "اسپل‌های درمانی سطح ۱+ مقدار ۲ + سطح اسپل HP اضافه شفا می‌دهند."
      },
      {
        "id": "clr-lif-cd",
        "name": "Channel Divinity: Preserve Life",
        "name_fa": "حفظ حیات",
        "level_unlocked": 2,
        "yadollah_page": 123,
        "action_type": "action",
        "summary": "Distribute 5 × Cleric level HP among allies within 30 ft. (up to half their max HP).",
        "summary_fa": "تقسیم استخر درمان ۵ × لول کلریک بین یاران ۳۰ فوتی (تا نصف Max HP آن‌ها).",
        "uses_key": "channel_divinity",
        "roll_config": {
          "kind": "heal",
          "mod_formula": "cleric_level_x5",
          "label": "Preserve Life",
          "resource_key": "channel_divinity",
          "resource_cost": 1
        }
      },
      {
        "id": "clr-lif-blessed",
        "name": "Blessed Healer",
        "name_fa": "درمانگر متبرک",
        "level_unlocked": 6,
        "yadollah_page": 123,
        "action_type": "passive",
        "summary": "When healing another creature with a 1st+ level spell, regain 2 + spell level HP yourself.",
        "summary_fa": "وقتی دیگری را با اسلات ۱+ درمان کنید، خودتان ۲ + سطح اسپل HP می‌گیرید."
      },
      {
        "id": "clr-lif-strike",
        "name": "Divine Strike",
        "name_fa": "ضربه الهی",
        "level_unlocked": 8,
        "yadollah_page": 123,
        "action_type": "passive",
        "summary": "1/turn add +1d8 Radiant to weapon hit (+2d8 at L14).",
        "summary_fa": "۱/نوبت افزودن +1d8 Radiant به ضربه سلاح (+2d8 در لول ۱۴).",
        "roll_config": {
          "kind": "damage",
          "dice": "1d8",
          "damage_type": "Radiant",
          "label": "Divine Strike"
        }
      },
      {
        "id": "clr-lif-supreme",
        "name": "Supreme Healing",
        "name_fa": "شفای نهایی",
        "level_unlocked": 17,
        "yadollah_page": 123,
        "action_type": "passive",
        "summary": "All healing spell dice automatically yield their maximum value.",
        "summary_fa": "تمام تاس‌های اسپل‌های درمانی شما خودکار بیشترین عدد را می‌دهند."
      }
    ],
    "Light Domain": [
      {
        "id": "clr-lgt-cantrip",
        "name": "Bonus Cantrip",
        "name_fa": "کنتریپ نور",
        "level_unlocked": 1,
        "yadollah_page": 123,
        "action_type": "passive",
        "summary": "Learn the Light cantrip if you don't already know it.",
        "summary_fa": "دریافت کنتریپ Light."
      },
      {
        "id": "clr-lgt-flare",
        "name": "Warding Flare",
        "name_fa": "شعله محافظ",
        "level_unlocked": 1,
        "yadollah_page": 123,
        "action_type": "reaction",
        "summary": "Impose Disadvantage on an attack against you within 30 ft. (WIS mod uses/LR; L6: protects allies too).",
        "summary_fa": "ایجاد Disadvantage روی حمله علیه خود در ۳۰ فوتی (WIS بار در استراحت بلند؛ لول ۶ شامل یاران)."
      },
      {
        "id": "clr-lgt-cd",
        "name": "Channel Divinity: Radiance of the Dawn",
        "name_fa": "درخشش سپیده‌دم",
        "level_unlocked": 2,
        "yadollah_page": 124,
        "action_type": "action",
        "summary": "Dispel magical darkness in 30 ft.; enemies make CON save or take 2d10 + Cleric level Radiant (half on save).",
        "summary_fa": "ابطال تاریکی جادویی تا ۳۰ فوت؛ CON Save دشمنان یا 2d10 + لول کلریک Radiant.",
        "uses_key": "channel_divinity",
        "roll_config": {
          "kind": "save",
          "dice": "2d10",
          "mod_formula": "class_level:Cleric",
          "damage_type": "Radiant",
          "save_ability": "CON",
          "dc": "spell_dc",
          "label": "Radiance of the Dawn",
          "resource_key": "channel_divinity",
          "resource_cost": 1
        }
      },
      {
        "id": "clr-lgt-imp-flare",
        "name": "Improved Flare",
        "name_fa": "شعله ارتقایافته",
        "level_unlocked": 6,
        "yadollah_page": 124,
        "action_type": "reaction",
        "summary": "Use Warding Flare when an attacker within 30 ft. targets an ally.",
        "summary_fa": "امکان استفاده از Warding Flare برای دفاع از یاران در ۳۰ فوتی."
      },
      {
        "id": "clr-lgt-potent",
        "name": "Potent Spellcasting",
        "name_fa": "جادوگری نیرومند",
        "level_unlocked": 8,
        "yadollah_page": 124,
        "action_type": "passive",
        "summary": "Add your WIS mod to Cleric cantrip damage.",
        "summary_fa": "افزودن مادیفایر WIS به دمیج کنتریپ‌های کلریک."
      },
      {
        "id": "clr-lgt-corona",
        "name": "Corona of Light",
        "name_fa": "هاله نور",
        "level_unlocked": 17,
        "yadollah_page": 124,
        "action_type": "action",
        "summary": "1 min aura (60-ft. bright / 30-ft. dim): foes in bright light have Disadv vs Fire/Radiant spell saves.",
        "summary_fa": "۱ دقیقه هاله نور ۶۰/۳۰ فوتی؛ دشمنان در نور شدید روی Save اسپل‌های Fire/Radiant Disadv دارند."
      }
    ],
    "Nature Domain": [
      {
        "id": "clr-nat-acolyte",
        "name": "Acolyte of Nature",
        "name_fa": "نوآموز طبیعت",
        "level_unlocked": 1,
        "yadollah_page": 125,
        "action_type": "passive",
        "summary": "Learn 1 Druid cantrip and gain proficiency in Animal Handling, Nature, or Survival.",
        "summary_fa": "یادگیری ۱ کنتریپ دروئید و مهارت در یکی از Animal Handling، Nature یا Survival."
      },
      {
        "id": "clr-nat-prof",
        "name": "Bonus Proficiencies",
        "name_fa": "مهارت زره سنگین",
        "level_unlocked": 1,
        "yadollah_page": 125,
        "action_type": "passive",
        "summary": "Gain Heavy Armor proficiency.",
        "summary_fa": "مهارت در زره سنگین."
      },
      {
        "id": "clr-nat-cd",
        "name": "Channel Divinity: Charm Animals and Plants",
        "name_fa": "افسون جانوران و گیاهان",
        "level_unlocked": 2,
        "yadollah_page": 125,
        "action_type": "action",
        "summary": "Beasts and Plants within 30 ft. make WIS save or are Charmed for 1 min.",
        "summary_fa": "جانوران و گیاهان در ۳۰ فوتی WIS Save می‌ریزند یا ۱ دقیقه Charmed می‌شوند.",
        "uses_key": "channel_divinity"
      },
      {
        "id": "clr-nat-dampen",
        "name": "Dampen Elements",
        "name_fa": "تعدیل عناصر",
        "level_unlocked": 6,
        "yadollah_page": 125,
        "action_type": "reaction",
        "summary": "Grant Resistance to Acid, Cold, Fire, Lightning, or Thunder damage to a target within 30 ft.",
        "summary_fa": "اعطای Resistance موقت به آسیب‌های عنصری با ری‌اکشن در ۳۰ فوتی."
      },
      {
        "id": "clr-nat-strike",
        "name": "Divine Strike",
        "name_fa": "ضربه الهی",
        "level_unlocked": 8,
        "yadollah_page": 125,
        "action_type": "passive",
        "summary": "1/turn add +1d8 Cold, Fire, or Lightning to weapon hit (+2d8 at L14).",
        "summary_fa": "۱/نوبت افزودن +1d8 Cold/Fire/Lightning به ضربه سلاح (+2d8 در لول ۱۴).",
        "roll_config": {
          "kind": "damage",
          "dice": "1d8",
          "damage_type": "Lightning",
          "label": "Divine Strike"
        }
      },
      {
        "id": "clr-nat-master",
        "name": "Master of Nature",
        "name_fa": "ارباب طبیعت",
        "level_unlocked": 17,
        "yadollah_page": 125,
        "action_type": "bonus",
        "summary": "Command charmed beasts/plants via Bonus Action.",
        "summary_fa": "فرمان دادن با بونس اکشن به جانوران/گیاهان Charmed‌شده."
      }
    ],
    "Order Domain": [
      {
        "id": "clr-ord-prof",
        "name": "Bonus Proficiencies",
        "name_fa": "مهارت زره و اجتماعی",
        "level_unlocked": 1,
        "yadollah_page": 126,
        "action_type": "passive",
        "summary": "Gain Heavy Armor plus Intimidation or Persuasion proficiency.",
        "summary_fa": "مهارت در زره سنگین و یکی از Intimidation یا Persuasion."
      },
      {
        "id": "clr-ord-voice",
        "name": "Voice of Authority",
        "name_fa": "صدای اقتدار",
        "level_unlocked": 1,
        "yadollah_page": 126,
        "action_type": "passive",
        "summary": "When you target an ally with a 1st+ level spell, they may use Reaction to make 1 weapon attack.",
        "summary_fa": "با اجرای اسپل ۱+ روی یار، او می‌تواند با ری‌اکشن ۱ حمله سلاح بزند."
      },
      {
        "id": "clr-ord-cd",
        "name": "Channel Divinity: Order’s Demand",
        "name_fa": "فرمان نظم",
        "level_unlocked": 2,
        "yadollah_page": 126,
        "action_type": "action",
        "summary": "Chosen targets in 30 ft. make WIS save or are Charmed and drop held items.",
        "summary_fa": "اهداف ۳۰ فوتی WIS Save می‌ریزند یا Charmed شده و اشیاء دست را می‌اندازند.",
        "uses_key": "channel_divinity"
      },
      {
        "id": "clr-ord-law",
        "name": "Embodiment of the Law",
        "name_fa": "تجسم قانون",
        "level_unlocked": 6,
        "yadollah_page": 126,
        "action_type": "bonus",
        "summary": "Cast 1-Action Enchantment spells as a Bonus Action (WIS mod uses/LR).",
        "summary_fa": "اجرای اسپل‌های ۱ اکشنی Enchantment با بونس اکشن (WIS بار در استراحت بلند)."
      },
      {
        "id": "clr-ord-strike",
        "name": "Divine Strike",
        "name_fa": "ضربه الهی",
        "level_unlocked": 8,
        "yadollah_page": 126,
        "action_type": "passive",
        "summary": "1/turn add +1d8 Psychic to weapon hit (+2d8 at L14).",
        "summary_fa": "۱/نوبت افزودن +1d8 Psychic به ضربه سلاح (+2d8 در لول ۱۴).",
        "roll_config": {
          "kind": "damage",
          "dice": "1d8",
          "damage_type": "Psychic",
          "label": "Divine Strike"
        }
      },
      {
        "id": "clr-ord-wrath",
        "name": "Order’s Wrath",
        "name_fa": "خشم نظم",
        "level_unlocked": 17,
        "yadollah_page": 126,
        "action_type": "passive",
        "summary": "Divine Strike curses target; next ally hit deals +2d8 Psychic damage.",
        "summary_fa": "Divine Strike هدف را نفرین می‌کند و ضربه بعدی یارتان +2d8 Psychic می‌زند."
      }
    ],
    "Tempest Domain": [
      {
        "id": "clr-tmp-prof",
        "name": "Bonus Proficiencies",
        "name_fa": "مهارت رزمی و زره",
        "level_unlocked": 1,
        "yadollah_page": 127,
        "action_type": "passive",
        "summary": "Gain Martial Weapons and Heavy Armor proficiency.",
        "summary_fa": "مهارت در سلاح‌های Martial و زره سنگین."
      },
      {
        "id": "clr-tmp-wrath",
        "name": "Wrath of the Storm",
        "name_fa": "خشم طوفان",
        "level_unlocked": 1,
        "yadollah_page": 127,
        "action_type": "reaction",
        "summary": "When hit by a foe in 5 ft., DEX save or 2d8 Lightning/Thunder (half on save; WIS mod uses/LR).",
        "summary_fa": "ری‌اکشن پس از ضربه دشمن ۵ فوتی: DEX Save یا 2d8 Lightning/Thunder (WIS بار در استراحت بلند).",
        "roll_config": {
          "kind": "save",
          "dice": "2d8",
          "damage_type": "Lightning",
          "save_ability": "DEX",
          "dc": "spell_dc",
          "label": "Wrath of the Storm"
        }
      },
      {
        "id": "clr-tmp-cd",
        "name": "Channel Divinity: Destructive Wrath",
        "name_fa": "خشم ویرانگر",
        "level_unlocked": 2,
        "yadollah_page": 127,
        "action_type": "special",
        "summary": "When rolling Lightning or Thunder damage, deal maximum possible damage instead of rolling.",
        "summary_fa": "حداکثر کردن دمیج تاس‌های Lightning یا Thunder بدون ریختن تاس.",
        "uses_key": "channel_divinity"
      },
      {
        "id": "clr-tmp-strike-push",
        "name": "Thunderous Strike",
        "name_fa": "ضربه صاعقه‌آسا",
        "level_unlocked": 6,
        "yadollah_page": 127,
        "action_type": "passive",
        "summary": "Dealing Lightning damage to a Large or smaller foe pushes it 10 ft. away.",
        "summary_fa": "آسیب Lightning روی هدف Large یا کوچک‌تر، او را ۱۰ فوت عقب می‌راند."
      },
      {
        "id": "clr-tmp-strike",
        "name": "Divine Strike",
        "name_fa": "ضربه الهی",
        "level_unlocked": 8,
        "yadollah_page": 127,
        "action_type": "passive",
        "summary": "1/turn add +1d8 Thunder to weapon hit (+2d8 at L14).",
        "summary_fa": "۱/نوبت افزودن +1d8 Thunder به ضربه سلاح (+2d8 در لول ۱۴).",
        "roll_config": {
          "kind": "damage",
          "dice": "1d8",
          "damage_type": "Thunder",
          "label": "Divine Strike"
        }
      },
      {
        "id": "clr-tmp-stormborn",
        "name": "Stormborn",
        "name_fa": "طوفان‌زاده",
        "level_unlocked": 17,
        "yadollah_page": 127,
        "action_type": "passive",
        "summary": "Fly speed equal to walking speed whenever you are outdoors under the sky.",
        "summary_fa": "سرعت پرواز برابر سرعت راه رفتن در فضای باز."
      }
    ],
    "Trickery Domain": [
      {
        "id": "clr-trk-blessing",
        "name": "Blessing of the Trickster",
        "name_fa": "برکت فریبکار",
        "level_unlocked": 1,
        "yadollah_page": 128,
        "action_type": "action",
        "summary": "Touch a willing ally (not self) for Advantage on Stealth checks for 1 hour.",
        "summary_fa": "اعطای Advantage روی Stealth به یک یار برای ۱ ساعت."
      },
      {
        "id": "clr-trk-cd",
        "name": "Channel Divinity: Invoke Duplicity",
        "name_fa": "ایجاد همزاد توهمی",
        "level_unlocked": 2,
        "yadollah_page": 128,
        "action_type": "action",
        "summary": "Create an illusory double (1 min, Conc) you cast spells from; Adv attacking foes adjacent to both.",
        "summary_fa": "ساخت کپی توهمی (۱ دقیقه) برای اجرای اسپل از مکان آن و گرفتن Advantage.",
        "uses_key": "channel_divinity"
      },
      {
        "id": "clr-trk-cloak",
        "name": "Channel Divinity: Cloak of Shadows",
        "name_fa": "ردای سایه‌ها",
        "level_unlocked": 6,
        "yadollah_page": 128,
        "action_type": "action",
        "summary": "Become Invisible until end of next turn (ends on attack or spell).",
        "summary_fa": "نامرئی شدن تا پایان نوبت بعدی (با حمله یا اسپل می‌شکند).",
        "uses_key": "channel_divinity"
      },
      {
        "id": "clr-trk-strike",
        "name": "Divine Strike",
        "name_fa": "ضربه الهی",
        "level_unlocked": 8,
        "yadollah_page": 128,
        "action_type": "passive",
        "summary": "1/turn add +1d8 Poison to weapon hit (+2d8 at L14).",
        "summary_fa": "۱/نوبت افزودن +1d8 Poison به ضربه سلاح (+2d8 در لول ۱۴).",
        "roll_config": {
          "kind": "damage",
          "dice": "1d8",
          "damage_type": "Poison",
          "label": "Divine Strike"
        }
      },
      {
        "id": "clr-trk-improved",
        "name": "Improved Duplicity",
        "name_fa": "همزاد ارتقایافته",
        "level_unlocked": 17,
        "yadollah_page": 128,
        "action_type": "passive",
        "summary": "Create up to 4 illusory doubles instead of 1 with Invoke Duplicity.",
        "summary_fa": "ایجاد هم‌زمان تا ۴ کپی توهمی با Invoke Duplicity."
      }
    ],
    "War Domain": [
      {
        "id": "clr-war-prof",
        "name": "Bonus Proficiencies",
        "name_fa": "مهارت رزمی و زره",
        "level_unlocked": 1,
        "yadollah_page": 129,
        "action_type": "passive",
        "summary": "Gain Martial Weapons and Heavy Armor proficiency.",
        "summary_fa": "مهارت در سلاح‌های Martial و زره سنگین."
      },
      {
        "id": "clr-war-priest",
        "name": "War Priest",
        "name_fa": "کاهن جنگ",
        "level_unlocked": 1,
        "yadollah_page": 129,
        "action_type": "bonus",
        "summary": "Make 1 weapon attack as a Bonus Action after taking the Attack action (WIS mod uses/LR).",
        "summary_fa": "انجام ۱ حمله سلاح با بونس اکشن پس از Attack (تعداد = مادیفایر WIS در استراحت بلند)."
      },
      {
        "id": "clr-war-cd",
        "name": "Channel Divinity: Guided Strike",
        "name_fa": "ضربه هدایت‌شده",
        "level_unlocked": 2,
        "yadollah_page": 129,
        "action_type": "special",
        "summary": "Add +10 to one of your attack rolls after seeing the roll.",
        "summary_fa": "افزودن +۱۰ به یکی از Attack Rollهای خود بعد از دیدن تاس.",
        "uses_key": "channel_divinity"
      },
      {
        "id": "clr-war-blessing",
        "name": "Channel Divinity: War God’s Blessing",
        "name_fa": "برکت خدای جنگ",
        "level_unlocked": 6,
        "yadollah_page": 129,
        "action_type": "reaction",
        "summary": "Add +10 to an ally's attack roll within 30 ft.",
        "summary_fa": "افزودن +۱۰ به Attack Roll یک یار در ۳۰ فوتی.",
        "uses_key": "channel_divinity"
      },
      {
        "id": "clr-war-strike",
        "name": "Divine Strike",
        "name_fa": "ضربه الهی",
        "level_unlocked": 8,
        "yadollah_page": 129,
        "action_type": "passive",
        "summary": "1/turn add +1d8 damage of weapon's type (+2d8 at L14).",
        "summary_fa": "۱/نوبت افزودن +1d8 دمیج هم‌نوع سلاح (+2d8 در لول ۱۴).",
        "roll_config": {
          "kind": "damage",
          "dice": "1d8",
          "label": "Divine Strike"
        }
      },
      {
        "id": "clr-war-avatar",
        "name": "Avatar of Battle",
        "name_fa": "آواتار نبرد",
        "level_unlocked": 17,
        "yadollah_page": 129,
        "action_type": "passive",
        "summary": "Gain Resistance to nonmagical Bludgeoning, Piercing, and Slashing damage.",
        "summary_fa": "مقاومت در برابر آسیب‌های BPS غیرجادویی."
      }
    ]
  },
  "Druid": {
    "Circle of the Land": [
      {
        "id": "drd-lnd-cantrip",
        "name": "Bonus Cantrip",
        "name_fa": "کنتریپ اضافه",
        "level_unlocked": 2,
        "yadollah_page": 136,
        "action_type": "passive",
        "summary": "Learn 1 extra Druid cantrip.",
        "summary_fa": "یادگیری ۱ کنتریپ دروئید اضافه."
      },
      {
        "id": "drd-lnd-recovery",
        "name": "Natural Recovery",
        "name_fa": "بازیابی طبیعی",
        "level_unlocked": 2,
        "yadollah_page": 136,
        "action_type": "special",
        "summary": "1/Long Rest on Short Rest recover spell slots totaling ceil(Druid Lvl / 2) (max slot 5th).",
        "summary_fa": "۱ بار در روز روی استراحت کوتاه بازیابی اسلات‌ها تا ceil(لول دروئید / 2) (سقف ۵)."
      },
      {
        "id": "drd-lnd-stride",
        "name": "Land’s Stride",
        "name_fa": "گام استوار",
        "level_unlocked": 6,
        "yadollah_page": 137,
        "action_type": "passive",
        "summary": "Ignore nonmagical difficult terrain and plant thorns; Adv vs magical hindering plants.",
        "summary_fa": "نادیده گرفتن زمین دشوار غیرجادویی و خارها؛ Adv مقابل گیاهان مهارکننده جادویی."
      },
      {
        "id": "drd-lnd-ward",
        "name": "Nature’s Ward",
        "name_fa": "محافظ طبیعت",
        "level_unlocked": 10,
        "yadollah_page": 137,
        "action_type": "passive",
        "summary": "Immune to poison/disease and cannot be charmed or frightened by Elementals or Fey.",
        "summary_fa": "مصونیت به سم و بیماری و از Charmed/Frightened توسط Elemental/Fey."
      },
      {
        "id": "drd-lnd-sanctuary",
        "name": "Nature’s Sanctuary",
        "name_fa": "پناهگاه طبیعت",
        "level_unlocked": 14,
        "yadollah_page": 137,
        "action_type": "passive",
        "summary": "Beasts and Plants attacking you must pass WIS save or retarget/lose the attack.",
        "summary_fa": "جانوران و گیاهان برای حمله به شما باید WIS Save بریزند."
      }
    ],
    "Circle of the Moon": [
      {
        "id": "drd-mn-combat",
        "name": "Combat Wild Shape",
        "name_fa": "تغییر شکل رزمی",
        "level_unlocked": 2,
        "yadollah_page": 137,
        "action_type": "bonus",
        "summary": "Use Wild Shape as a Bonus Action; spend a spell slot as Bonus Action while shifted to heal 1d8/slot lvl.",
        "summary_fa": "استفاده از Wild Shape با بونس اکشن؛ خرج اسلات برای درمان 1d8 به‌ازای هر سطح."
      },
      {
        "id": "drd-mn-forms",
        "name": "Circle Forms",
        "name_fa": "اشکال حلقه",
        "level_unlocked": 2,
        "yadollah_page": 137,
        "action_type": "passive",
        "summary": "Wild Shape max CR rises to 1 at L2, and floor(Druid Lvl / 3) from L6+.",
        "summary_fa": "سقف CR در Wild Shape برابر ۱ (لول ۲) و یک‌سوم لول دروئید (لول ۶+)."
      },
      {
        "id": "drd-mn-strike",
        "name": "Primal Strike",
        "name_fa": "ضربه اولیه",
        "level_unlocked": 6,
        "yadollah_page": 137,
        "action_type": "passive",
        "summary": "Beast form attacks count as magical for overcoming resistance/immunity.",
        "summary_fa": "حملات فرم جانوری در برابر مقاومت/مصونیت غیرجادویی، جادویی حساب می‌شوند."
      },
      {
        "id": "drd-mn-elemental",
        "name": "Elemental Wild Shape",
        "name_fa": "تغییر شکل عنصری",
        "level_unlocked": 10,
        "yadollah_page": 137,
        "action_type": "bonus",
        "summary": "Spend 2 Wild Shape uses to become an Air, Earth, Fire, or Water Elemental.",
        "summary_fa": "خرج ۲ شارژ Wild Shape برای تبدیل به Elemental."
      },
      {
        "id": "drd-mn-thousand",
        "name": "Thousand Forms",
        "name_fa": "هزار شکل",
        "level_unlocked": 14,
        "yadollah_page": 137,
        "action_type": "action",
        "summary": "Cast Alter Self at will without expending a spell slot.",
        "summary_fa": "اجرای رایگان و نامحدود Alter Self."
      }
    ],
    "Circle of the Dreams": [
      {
        "id": "drd-drm-balm",
        "name": "Balm of the Summer Court",
        "name_fa": "مرهم دربار تابستان",
        "level_unlocked": 2,
        "yadollah_page": 138,
        "action_type": "bonus",
        "summary": "Pool = Druid Lvl d6s (LR); spend up to half lvl d6s to heal 120 ft. and grant +1 Temp HP per die.",
        "summary_fa": "استخر d6 برابر لول دروئید (استراحت بلند) برای درمان تا ۱۲۰ فوت + ۱ جان موقت به‌ازای هر تاس.",
        "roll_config": {
          "kind": "heal",
          "dice": "1d6",
          "label": "Balm of the Summer Court"
        }
      },
      {
        "id": "drd-drm-hearth",
        "name": "Hearth of Moonlight and Shadow",
        "name_fa": "آتشکده مهتاب و سایه",
        "level_unlocked": 6,
        "yadollah_page": 138,
        "action_type": "special",
        "summary": "30-ft. rest sphere blocks firelight from outside and grants +5 Stealth and Perception.",
        "summary_fa": "حوزه ۳۰ فوتی استراحت با پنهان‌کردن نور آتش و +۵ به Stealth و Perception."
      },
      {
        "id": "drd-drm-paths",
        "name": "Hidden Paths",
        "name_fa": "مسیرهای پنهان",
        "level_unlocked": 10,
        "yadollah_page": 138,
        "action_type": "bonus",
        "summary": "Bonus Action self-teleport 60 ft. (or Action ally 30 ft.); WIS mod uses/Long Rest.",
        "summary_fa": "تلپورت ۶۰ فوتی خود (بونس اکشن) یا ۳۰ فوتی یار (اکشن)؛ WIS بار در استراحت بلند."
      },
      {
        "id": "drd-drm-walker",
        "name": "Walker in Dreams",
        "name_fa": "رهرو رؤیاها",
        "level_unlocked": 14,
        "yadollah_page": 138,
        "action_type": "special",
        "summary": "End of Short Rest: cast Dream, Scrying, or Teleportation Circle free (1/LR).",
        "summary_fa": "پایان استراحت کوتاه: اجرای رایگان Dream، Scrying یا Teleportation Circle (۱ بار در استراحت بلند)."
      }
    ],
    "Circle of the Shepherd": [
      {
        "id": "drd-shp-speech",
        "name": "Speech of the Woods",
        "name_fa": "زبان جنگل",
        "level_unlocked": 2,
        "yadollah_page": 139,
        "action_type": "passive",
        "summary": "Learn Sylvan; Beasts understand your speech and you interpret simple noises/gestures.",
        "summary_fa": "زبان Sylvan و فهم دوجانبه ساده با جانوران."
      },
      {
        "id": "drd-shp-totem",
        "name": "Spirit Totem",
        "name_fa": "توتم ارواح",
        "level_unlocked": 2,
        "yadollah_page": 139,
        "action_type": "bonus",
        "summary": "1/SR or LR summon 30-ft. aura (1 min): Bear (5+Lvl Temp HP & STR Adv), Hawk (Reaction atk Adv), or Unicorn (aoe heal = Lvl).",
        "summary_fa": "احضار هاله ۳۰ فوتی (۱/استراحت): خرس (۵+لول جان موقت)، شاهین (Adv حمله)، تک‌شاخ (درمان جمعی = لول)."
      },
      {
        "id": "drd-shp-mighty",
        "name": "Mighty Summoner",
        "name_fa": "احضارگر نیرومند",
        "level_unlocked": 6,
        "yadollah_page": 139,
        "action_type": "passive",
        "summary": "Summoned Beasts and Fey gain +2 HP per Hit Die and magical natural attacks.",
        "summary_fa": "+۲ جان به‌ازای هر Hit Die و جادویی شدن حملات احضارهایتان."
      },
      {
        "id": "drd-shp-guardian",
        "name": "Guardian Spirit",
        "name_fa": "روح نگهبان",
        "level_unlocked": 10,
        "yadollah_page": 139,
        "action_type": "passive",
        "summary": "Summons ending their turn inside your Spirit Totem regain floor(Druid Lvl / 2) HP.",
        "summary_fa": "احضارها در پایان نوبت درون توتم نصف لول دروئید HP بازیابی می‌کنند."
      },
      {
        "id": "drd-shp-faithful",
        "name": "Faithful Summons",
        "name_fa": "احضارهای وفادار",
        "level_unlocked": 14,
        "yadollah_page": 139,
        "action_type": "special",
        "summary": "1/LR when reduced to 0 HP or Incapacitated, summon four CR 2 Beasts (no Concentration, 1 hr).",
        "summary_fa": "۱/استراحت بلند هنگام ۰ HP یا ناتوانی، احضار خودکار ۴ جانور CR 2 بدون تمرکز."
      }
    ]
  },
  "Fighter": {
    "Arcane Archer": [
      {
        "id": "ftr-aa-lore",
        "name": "Arcane Archer Lore",
        "name_fa": "دانش کماندار آرکان",
        "level_unlocked": 3,
        "yadollah_page": 145,
        "action_type": "passive",
        "summary": "Gain Arcana or Nature proficiency plus Prestidigitation or Druidcraft cantrip.",
        "summary_fa": "مهارت در Arcana یا Nature و کنتریپ Prestidigitation یا Druidcraft."
      },
      {
        "id": "ftr-aa-shot",
        "name": "Arcane Shot",
        "name_fa": "تیر آرکان",
        "level_unlocked": 3,
        "yadollah_page": 145,
        "action_type": "special",
        "summary": "2/Short or Long Rest infuse a bow shot with magical arrows (extra options at L7/10/15/18; upgrades at L18; DC 8+PB+INT).",
        "summary_fa": "۲ بار در استراحت کوتاه/بلند، اعمال تیرهای جادویی (بهبود در لول ۱۸؛ DC = 8+PB+INT).",
        "roll_config": {
          "kind": "damage",
          "dice": "2d6",
          "dc": "int_dc",
          "label": "Arcane Shot"
        }
      },
      {
        "id": "ftr-aa-magic",
        "name": "Magic Arrow",
        "name_fa": "تیر جادویی",
        "level_unlocked": 7,
        "yadollah_page": 147,
        "action_type": "passive",
        "summary": "Nonmagical arrows fired from shortbow/longbow count as magical.",
        "summary_fa": "تیرهای عادی شلیک‌شده با کمان جادویی حساب می‌شوند."
      },
      {
        "id": "ftr-aa-curving",
        "name": "Curving Shot",
        "name_fa": "تیر خم‌شونده",
        "level_unlocked": 7,
        "yadollah_page": 147,
        "action_type": "bonus",
        "summary": "Reroll a missed magic arrow against another target within 60 ft.",
        "summary_fa": "تیر جادویی خطارفته را با بونس اکشن به سمت هدف دیگری در ۶۰ فوتی هدایت کنید."
      },
      {
        "id": "ftr-aa-ever-ready",
        "name": "Ever-Ready Shot",
        "name_fa": "تیر همیشه‌آماده",
        "level_unlocked": 15,
        "yadollah_page": 147,
        "action_type": "passive",
        "summary": "Regain 1 Arcane Shot use when rolling Initiative with 0 left.",
        "summary_fa": "اگر هنگام Initiative هیچ Arcane Shot ندارید، ۱ شارژ برمی‌گردد."
      }
    ],
    "Battle Master": [
      {
        "id": "ftr-bm-student",
        "name": "Student of War",
        "name_fa": "دانشجوی جنگ",
        "level_unlocked": 3,
        "yadollah_page": 147,
        "action_type": "passive",
        "summary": "Gain proficiency with 1 Artisan's Tool.",
        "summary_fa": "کسب مهارت در ۱ ابزار صنعتگری."
      },
      {
        "id": "ftr-bm-superiority",
        "name": "Combat Superiority",
        "name_fa": "برتری رزمی",
        "level_unlocked": 3,
        "yadollah_page": 147,
        "action_type": "special",
        "summary": "Learn 3 maneuvers (+2 at L7/10/15); 4 Superiority Dice (d8; +1 die L7/15; d10 L10, d12 L18; DC 8+PB+STR/DEX; SR/LR).",
        "summary_fa": "۳ مانور رزمی و ۴ تاس برتری d8 (ارتقا به d10 لول ۱۰ و d12 لول ۱۸؛ بازیابی در استراحت کوتاه/بلند).",
        "uses_key": "superiority_dice",
        "roll_config": {
          "kind": "damage",
          "dice": "1d8",
          "label": "Superiority Die",
          "resource_key": "superiority_dice",
          "resource_cost": 1
        }
      },
      {
        "id": "ftr-bm-know",
        "name": "Know Your Enemy",
        "name_fa": "شناخت دشمن",
        "level_unlocked": 7,
        "yadollah_page": 149,
        "action_type": "special",
        "summary": "Study a creature 1 min out of combat to compare 2 stats (STR/DEX/CON/AC/HP/Levels).",
        "summary_fa": "بررسی ۱ دقیقه‌ای دشمن خارج از مبارزه برای مقایسه ۲ ویژگی."
      },
      {
        "id": "ftr-bm-relentless",
        "name": "Relentless",
        "name_fa": "بی‌امان",
        "level_unlocked": 15,
        "yadollah_page": 150,
        "action_type": "passive",
        "summary": "Regain 1 Superiority Die when rolling Initiative with 0 left.",
        "summary_fa": "بازیابی ۱ تاس برتری در آغاز مبارزه در صورت خالی بودن."
      }
    ],
    "Cavalier": [
      {
        "id": "ftr-cv-profs",
        "name": "Bonus Proficiencies",
        "name_fa": "مهارت‌های شوالیه",
        "level_unlocked": 3,
        "yadollah_page": 150,
        "action_type": "passive",
        "summary": "Gain 1 language or 1 skill from Animal Handling, History, Insight, Performance, Persuasion.",
        "summary_fa": "یادگیری ۱ زبان یا ۱ مهارت اجتماعی/حیوانات."
      },
      {
        "id": "ftr-cv-saddle",
        "name": "Born to the Saddle",
        "name_fa": "زاده زین",
        "level_unlocked": 3,
        "yadollah_page": 150,
        "action_type": "passive",
        "summary": "Adv vs dismounting, land on feet (<10 ft. fall), mount/dismount costs only 5 ft.",
        "summary_fa": "Advantage برای نیفتادن از مرکب و سوار/پیاده شدن تنها با ۵ فوت حرکت."
      },
      {
        "id": "ftr-cv-mark",
        "name": "Unwavering Mark",
        "name_fa": "نشان تزلزل‌ناپذیر",
        "level_unlocked": 3,
        "yadollah_page": 150,
        "action_type": "special",
        "summary": "Melee hit marks foe (Disadv attacking others); if it damages another, Bonus Action strike with Adv & +floor(Lvl/2) dmg (STR mod uses/LR).",
        "summary_fa": "نشان کردن دشمن (Disadv علیه دیگران) و حمله انتقامی بونس اکشن با +نصف لول دمیج."
      },
      {
        "id": "ftr-cv-warding",
        "name": "Warding Maneuver",
        "name_fa": "مانور محافظ",
        "level_unlocked": 7,
        "yadollah_page": 151,
        "action_type": "reaction",
        "summary": "Add +1d8 AC (and Resistance if hit) to self/mount/ally within 5 ft. (CON mod uses/LR).",
        "summary_fa": "افزودن +1d8 به AC و مقاومت در صورت اصابت برای یار ۵ فوتی (CON بار در استراحت بلند).",
        "roll_config": {
          "kind": "utility",
          "dice": "1d8",
          "label": "Warding Maneuver"
        }
      },
      {
        "id": "ftr-cv-hold",
        "name": "Hold the Line",
        "name_fa": "حفظ خط",
        "level_unlocked": 10,
        "yadollah_page": 151,
        "action_type": "passive",
        "summary": "Trigger Opportunity Attacks when foes move within reach; hits drop speed to 0.",
        "summary_fa": "AoO روی حرکت درون بُرد شما و صفر کردن سرعت هدف در اصابت."
      },
      {
        "id": "ftr-cv-charger",
        "name": "Ferocious Charger",
        "name_fa": "یورش‌بر وحشی",
        "level_unlocked": 15,
        "yadollah_page": 151,
        "action_type": "special",
        "summary": "1/turn moving 10 ft. straight before hitting forces STR save or Prone.",
        "summary_fa": "۱/نوبت پس از ۱۰ فوت حرکت مستقیم، اصابت STR Save می‌طلبد یا Prone."
      },
      {
        "id": "ftr-cv-vigilant",
        "name": "Vigilant Defender",
        "name_fa": "مدافع هوشیار",
        "level_unlocked": 18,
        "yadollah_page": 151,
        "action_type": "reaction",
        "summary": "Special Reaction on every other creature's turn strictly for Opportunity Attacks.",
        "summary_fa": "۱ ری‌اکشن ویژه در نوبت هر موجود دیگر فقط برای Opportunity Attack."
      }
    ],
    "Champion": [
      {
        "id": "ftr-ch-crit",
        "name": "Improved Critical",
        "name_fa": "ضربه بحرانی ارتقایافته",
        "level_unlocked": 3,
        "yadollah_page": 151,
        "action_type": "passive",
        "summary": "Weapon attacks score a Critical Hit on a roll of 19 or 20.",
        "summary_fa": "حملات سلاح روی ۱۹ یا ۲۰ Critical Hit می‌شوند."
      },
      {
        "id": "ftr-ch-athlete",
        "name": "Remarkable Athlete",
        "name_fa": "ورزشکار برجسته",
        "level_unlocked": 7,
        "yadollah_page": 151,
        "action_type": "passive",
        "summary": "Add ceil(PB / 2) to non-proficient STR/DEX/CON checks (including Initiative) + STR mod to running long jump.",
        "summary_fa": "افزودن نصف PB (گرد به بالا) به چک‌های بدون مهارت STR/DEX/CON (شامل Initiative) و افزایش پرش."
      },
      {
        "id": "ftr-ch-style",
        "name": "Additional Fighting Style",
        "name_fa": "سبک مبارزه دوم",
        "level_unlocked": 10,
        "yadollah_page": 151,
        "action_type": "passive",
        "summary": "Choose a second Fighting Style option.",
        "summary_fa": "انتخاب یک سبک مبارزه دوم از لیست فایتر."
      },
      {
        "id": "ftr-ch-sup-crit",
        "name": "Superior Critical",
        "name_fa": "ضربه بحرانی برتر",
        "level_unlocked": 15,
        "yadollah_page": 152,
        "action_type": "passive",
        "summary": "Weapon attacks score a Critical Hit on a roll of 18, 19, or 20.",
        "summary_fa": "حملات سلاح روی ۱۸ تا ۲۰ Critical Hit می‌شوند."
      },
      {
        "id": "ftr-ch-survivor",
        "name": "Survivor",
        "name_fa": "بازمانده",
        "level_unlocked": 18,
        "yadollah_page": 152,
        "action_type": "passive",
        "summary": "Start of turn at <= half HP (and >0): regain 5 + CON mod HP.",
        "summary_fa": "شروع نوبت با جان ≤ نصف (و بالای ۰): بازیابی ۵ + مادیفایر CON جان."
      }
    ],
    "Eldritch Knight": [
      {
        "id": "ftr-ek-spell",
        "name": "Spellcasting",
        "name_fa": "جادوگری",
        "level_unlocked": 3,
        "yadollah_page": 152,
        "action_type": "special",
        "summary": "INT-based 1/3 caster using Wizard spell list (mostly Abjuration & Evocation).",
        "summary_fa": "جادوگری یک‌سوم‌کستر بر پایه INT از لیست ویزارد."
      },
      {
        "id": "ftr-ek-bond",
        "name": "Weapon Bond",
        "name_fa": "پیوند سلاح",
        "level_unlocked": 3,
        "yadollah_page": 153,
        "action_type": "bonus",
        "summary": "Bond up to 2 weapons (can't be disarmed; summon to hand as Bonus Action).",
        "summary_fa": "پیوند جادویی با ۲ سلاح و احضارشان به دست با بونس اکشن."
      },
      {
        "id": "ftr-ek-war-magic",
        "name": "War Magic",
        "name_fa": "جادوی جنگ",
        "level_unlocked": 7,
        "yadollah_page": 153,
        "action_type": "bonus",
        "summary": "After casting a cantrip with your Action, make 1 weapon attack as a Bonus Action.",
        "summary_fa": "پس از اجرای کنتریپ با اکشن، ۱ حمله سلاح با بونس اکشن بزنید."
      },
      {
        "id": "ftr-ek-strike",
        "name": "Eldritch Strike",
        "name_fa": "ضربه الدریچ",
        "level_unlocked": 10,
        "yadollah_page": 153,
        "action_type": "passive",
        "summary": "Weapon hits impose Disadvantage on target's next save vs your spells.",
        "summary_fa": "ضربه سلاح باعث Disadvantage هدف روی Save بعدی مقابل اسپل شما می‌شود."
      },
      {
        "id": "ftr-ek-charger",
        "name": "Arcane Charger",
        "name_fa": "یورش آرکان",
        "level_unlocked": 15,
        "yadollah_page": 153,
        "action_type": "special",
        "summary": "Teleport up to 30 ft. when using Action Surge.",
        "summary_fa": "تلپورت تا ۳۰ فوت هنگام استفاده از Action Surge."
      },
      {
        "id": "ftr-ek-imp-magic",
        "name": "Improved War Magic",
        "name_fa": "جادوی جنگ ارتقایافته",
        "level_unlocked": 18,
        "yadollah_page": 153,
        "action_type": "bonus",
        "summary": "After casting ANY spell with your Action, make 1 weapon attack as a Bonus Action.",
        "summary_fa": "پس از اجرای هر اسپل با اکشن، ۱ حمله سلاح با بونس اکشن بزنید."
      }
    ],
    "Purple Dragon Knight (Banneret)": [
      {
        "id": "ftr-pdk-rally",
        "name": "Rallying Cry",
        "name_fa": "فریاد همبستگی",
        "level_unlocked": 3,
        "yadollah_page": 153,
        "action_type": "passive",
        "summary": "Second Wind also heals up to 3 allies within 60 ft. for your Fighter level.",
        "summary_fa": "هنگام Second Wind تا ۳ یار در ۶۰ فوتی به اندازه لول فایترتان شفا می‌گیرند."
      },
      {
        "id": "ftr-pdk-envoy",
        "name": "Royal Envoy",
        "name_fa": "فرستاده سلطنتی",
        "level_unlocked": 7,
        "yadollah_page": 153,
        "action_type": "passive",
        "summary": "Gain Persuasion proficiency and double PB (Expertise) on Persuasion checks.",
        "summary_fa": "مهارت و Expertise روی Persuasion."
      },
      {
        "id": "ftr-pdk-surge",
        "name": "Inspiring Surge",
        "name_fa": "خیزش الهام‌بخش",
        "level_unlocked": 10,
        "yadollah_page": 153,
        "action_type": "passive",
        "summary": "When using Action Surge, 1 ally in 60 ft. (2 at L18) may make 1 Reaction weapon attack.",
        "summary_fa": "با Action Surge یک یار (۲ یار در لول ۱۸) می‌تواند با ری‌اکشن حمله بزند."
      },
      {
        "id": "ftr-pdk-bulwark",
        "name": "Bulwark",
        "name_fa": "دژ استوار",
        "level_unlocked": 15,
        "yadollah_page": 154,
        "action_type": "passive",
        "summary": "When using Indomitable on INT/WIS/CHA save, an ally in 60 ft. may also reroll.",
        "summary_fa": "با Indomitable روی Save ذهنی، ۱ یار هم می‌تواند دوباره تاس بریزد."
      }
    ],
    "Samurai": [
      {
        "id": "ftr-sam-profs",
        "name": "Bonus Proficiencies",
        "name_fa": "مهارت‌های سامورایی",
        "level_unlocked": 3,
        "yadollah_page": 154,
        "action_type": "passive",
        "summary": "Gain 1 language or 1 skill from History, Insight, Performance, Persuasion.",
        "summary_fa": "یادگیری ۱ زبان یا ۱ مهارت از History، Insight، Performance، Persuasion."
      },
      {
        "id": "ftr-sam-spirit",
        "name": "Fighting Spirit",
        "name_fa": "روح مبارز",
        "level_unlocked": 3,
        "yadollah_page": 154,
        "action_type": "bonus",
        "summary": "3/LR: gain Advantage on all weapon attacks this turn + 5 Temp HP (10 L10, 15 L15).",
        "summary_fa": "۳ بار در استراحت بلند: Advantage روی تمام حملات این نوبت + ۵/۱۰/۱۵ جان موقت."
      },
      {
        "id": "ftr-sam-courtier",
        "name": "Elegant Courtier",
        "name_fa": "درباری برازنده",
        "level_unlocked": 7,
        "yadollah_page": 154,
        "action_type": "passive",
        "summary": "Add WIS mod to Persuasion checks; gain proficiency in WIS saves (or INT/CHA if already proficient).",
        "summary_fa": "افزودن WIS به Persuasion و مهارت در WIS Save (یا INT/CHA جایگزین)."
      },
      {
        "id": "ftr-sam-tireless",
        "name": "Tireless Spirit",
        "name_fa": "روح خستگی‌ناپذیر",
        "level_unlocked": 10,
        "yadollah_page": 154,
        "action_type": "passive",
        "summary": "Regain 1 Fighting Spirit use on Initiative if 0 left. (Book p.154 notes L15/10 layout; standard PHB/XGE L10/15).",
        "summary_fa": "بازیابی ۱ شارژ Fighting Spirit هنگام Initiative در صورت خالی بودن."
      },
      {
        "id": "ftr-sam-rapid",
        "name": "Rapid Strike",
        "name_fa": "ضربه سریع",
        "level_unlocked": 15,
        "yadollah_page": 154,
        "action_type": "special",
        "summary": "1/turn forgo Advantage on an attack to make 1 additional weapon attack.",
        "summary_fa": "۱/نوبت چشم‌پوشی از Advantage برای زدن ۱ حمله اضافه."
      },
      {
        "id": "ftr-sam-strength",
        "name": "Strength Before Death",
        "name_fa": "قدرت پیش از مرگ",
        "level_unlocked": 18,
        "yadollah_page": 154,
        "action_type": "reaction",
        "summary": "1/LR when reduced to 0 HP, delay unconsciousness and take 1 extra turn immediately.",
        "summary_fa": "۱/استراحت بلند هنگام ۰ HP، بلافاصله ۱ نوبت اضافه قبل از بیهوشی بازی کنید."
      }
    ]
  },
  "Monk": {
    "Way of the Drunken Master": [
      {
        "id": "mnk-dm-profs",
        "name": "Bonus Proficiencies",
        "name_fa": "مهارت‌های استاد مست",
        "level_unlocked": 3,
        "yadollah_page": 161,
        "action_type": "passive",
        "summary": "Gain Performance and Brewer's Supplies proficiency.",
        "summary_fa": "مهارت در Performance و Brewer's Supplies."
      },
      {
        "id": "mnk-dm-tech",
        "name": "Drunken Technique",
        "name_fa": "تکنیک مستی",
        "level_unlocked": 3,
        "yadollah_page": 161,
        "action_type": "passive",
        "summary": "Flurry of Blows also grants Disengage benefit and +10 ft. speed for that turn.",
        "summary_fa": "با Flurry of Blows مزیت Disengage و +۱۰ فوت سرعت تا پایان نوبت می‌گیرید."
      },
      {
        "id": "mnk-dm-tipsy",
        "name": "Tipsy Sway",
        "name_fa": "تاب خوردن مستانه",
        "level_unlocked": 6,
        "yadollah_page": 161,
        "action_type": "reaction",
        "summary": "Stand from Prone for 5 ft.; spend 1 Ki as Reaction to redirect a missed melee attack to another foe within 5 ft.",
        "summary_fa": "بلندشدن از Prone با ۵ فوت؛ خرج ۱ Ki با ری‌اکشن برای منحرف‌کردن ضربه خطارفته به دشمن ۵ فوتی.",
        "uses_key": "ki"
      },
      {
        "id": "mnk-dm-luck",
        "name": "Drunkard’s Luck",
        "name_fa": "شانس میخانه",
        "level_unlocked": 11,
        "yadollah_page": 161,
        "action_type": "special",
        "summary": "Spend 2 Ki to cancel Disadvantage on an ability check, attack roll, or saving throw.",
        "summary_fa": "خرج ۲ Ki برای لغو Disadvantage روی یک تاس حمله، چک یا Save.",
        "uses_key": "ki"
      },
      {
        "id": "mnk-dm-frenzy",
        "name": "Intoxicated Frenzy",
        "name_fa": "جنون مستی",
        "level_unlocked": 17,
        "yadollah_page": 161,
        "action_type": "special",
        "summary": "Make up to 3 extra Flurry of Blows strikes (5 total) if each hits a different target.",
        "summary_fa": "تا ۳ ضربه اضافه با Flurry of Blows (مجموعاً ۵) به شرط هدف گرفتن دشمنان متفاوت."
      }
    ],
    "Way of the Four Elements": [
      {
        "id": "mnk-fe-disciple",
        "name": "Disciple of the Elements",
        "name_fa": "شاگرد عناصر",
        "level_unlocked": 3,
        "yadollah_page": 162,
        "action_type": "action",
        "summary": "Know Elemental Attunement + 1 discipline (+1 at L6/11/17); spend Ki to unleash elemental spells (max 3/4/5/6 Ki at L5/9/13/17).",
        "summary_fa": "یادگیری انضباط‌های عنصری و خرج Ki برای اجرای اسپل‌های عنصری (سقف ۳/۴/۵/۶ Ki در لول ۵/۹/۱۳/۱۷).",
        "uses_key": "ki"
      },
      {
        "id": "mnk-fe-extra-6",
        "name": "Extra Elemental Discipline (L6)",
        "name_fa": "انضباط عنصری جدید (لول ۶)",
        "level_unlocked": 6,
        "yadollah_page": 164,
        "action_type": "passive",
        "summary": "Learn 1 additional Elemental Discipline (may swap 1 known discipline).",
        "summary_fa": "یادگیری ۱ انضباط عنصری جدید (و امکان تعویض ۱ مورد قبلی)."
      },
      {
        "id": "mnk-fe-extra-11",
        "name": "Extra Elemental Discipline (L11)",
        "name_fa": "انضباط عنصری جدید (لول ۱۱)",
        "level_unlocked": 11,
        "yadollah_page": 164,
        "action_type": "passive",
        "summary": "Learn 1 additional Elemental Discipline (may swap 1 known discipline).",
        "summary_fa": "یادگیری ۱ انضباط عنصری جدید (و امکان تعویض ۱ مورد قبلی)."
      },
      {
        "id": "mnk-fe-extra-17",
        "name": "Extra Elemental Discipline (L17)",
        "name_fa": "انضباط عنصری جدید (لول ۱۷)",
        "level_unlocked": 17,
        "yadollah_page": 164,
        "action_type": "passive",
        "summary": "Learn 1 additional Elemental Discipline (may swap 1 known discipline).",
        "summary_fa": "یادگیری ۱ انضباط عنصری جدید (و امکان تعویض ۱ مورد قبلی)."
      }
    ],
    "Way of the Kensei": [
      {
        "id": "mnk-kn-path",
        "name": "Path of the Kensei",
        "name_fa": "راه کنسی",
        "level_unlocked": 3,
        "yadollah_page": 164,
        "action_type": "passive",
        "summary": "Pick 1 melee + 1 ranged Kensei weapon (+1 at L6/11/17); Agile Parry (+2 AC), Kensei's Shot (BA +1d4 ranged dmg), Calligraphy/Painting tools.",
        "summary_fa": "انتخاب سلاح‌های کنسی؛ Agile Parry (+۲ AC)، Kensei's Shot (+1d4 دوربرد با بونس اکشن)."
      },
      {
        "id": "mnk-kn-blade",
        "name": "One with the Blade",
        "name_fa": "یگانه با تیغه",
        "level_unlocked": 6,
        "yadollah_page": 165,
        "action_type": "special",
        "summary": "Kensei weapons count as magical; 1/turn spend 1 Ki on hit to deal extra Martial Arts die damage.",
        "summary_fa": "جادویی شدن سلاح‌های کنسی؛ ۱/نوبت خرج ۱ Ki برای افزودن ۱ تاس Martial Arts.",
        "uses_key": "ki",
        "roll_config": {
          "kind": "damage",
          "dice": "scaled_martial_arts",
          "label": "Deft Strike",
          "resource_key": "ki",
          "resource_cost": 1
        }
      },
      {
        "id": "mnk-kn-sharpen",
        "name": "Sharpen the Blade",
        "name_fa": "تیزکردن تیغه",
        "level_unlocked": 11,
        "yadollah_page": 165,
        "action_type": "bonus",
        "summary": "Spend 1–3 Ki to give a non-bonus Kensei weapon +1 to +3 atk/dmg for 1 minute.",
        "summary_fa": "خرج ۱ تا ۳ Ki برای دادن +۱ تا +۳ حمله/دمیج به سلاح کنسی تا ۱ دقیقه.",
        "uses_key": "ki"
      },
      {
        "id": "mnk-kn-accuracy",
        "name": "Unerring Accuracy",
        "name_fa": "دقت بی‌خطا",
        "level_unlocked": 17,
        "yadollah_page": 165,
        "action_type": "passive",
        "summary": "1/turn reroll a missed attack with a Monk weapon.",
        "summary_fa": "۱/نوبت ریختن مجدد حمله خطارفته با سلاح مانک."
      }
    ],
    "Way of the Long Death": [
      {
        "id": "mnk-ld-touch",
        "name": "Touch of Death",
        "name_fa": "لمس مرگ",
        "level_unlocked": 3,
        "yadollah_page": 165,
        "action_type": "passive",
        "summary": "Dropping a creature within 5 ft. to 0 HP grants Temp HP = WIS mod + Monk level (min 1).",
        "summary_fa": "رساندن دشمن ۵ فوتی به ۰ HP، جان موقت برابر WIS + لول مانک (حداقل ۱) می‌دهد."
      },
      {
        "id": "mnk-ld-reaping",
        "name": "Hour of Reaping",
        "name_fa": "ساعت درو",
        "level_unlocked": 6,
        "yadollah_page": 165,
        "action_type": "action",
        "summary": "Each creature within 30 ft. that sees you makes WIS save or is Frightened until end of your next turn.",
        "summary_fa": "موجودات ۳۰ فوتی WIS Save می‌ریزند یا تا پایان نوبت بعدی Frightened می‌شوند.",
        "roll_config": {
          "kind": "save",
          "save_ability": "WIS",
          "dc": "ki_dc",
          "label": "Hour of Reaping"
        }
      },
      {
        "id": "mnk-ld-mastery",
        "name": "Mastery of Death",
        "name_fa": "تسلط بر مرگ",
        "level_unlocked": 11,
        "yadollah_page": 165,
        "action_type": "special",
        "summary": "When reduced to 0 HP, spend 1 Ki (no action) to drop to 1 HP instead.",
        "summary_fa": "هنگام رسیدن به ۰ HP، خرج ۱ Ki (بدون اکشن) برای ماندن روی ۱ HP.",
        "uses_key": "ki"
      },
      {
        "id": "mnk-ld-final",
        "name": "Touch of the Long Death",
        "name_fa": "لمس مرگ طولانی",
        "level_unlocked": 17,
        "yadollah_page": 165,
        "action_type": "action",
        "summary": "Spend 1–10 Ki within 5 ft.: CON save or 2d10 Necrotic per Ki spent (half on save).",
        "summary_fa": "خرج ۱ تا ۱۰ Ki روی هدف ۵ فوتی: CON Save یا 2d10 Necrotic به‌ازای هر Ki.",
        "uses_key": "ki",
        "roll_config": {
          "kind": "save",
          "dice": "2d10",
          "damage_type": "Necrotic",
          "save_ability": "CON",
          "dc": "ki_dc",
          "label": "Touch of the Long Death",
          "resource_key": "ki",
          "resource_cost": 1
        }
      }
    ],
    "Way of the Open Hand": [
      {
        "id": "mnk-oh-tech",
        "name": "Open Hand Technique",
        "name_fa": "تکنیک دست باز",
        "level_unlocked": 3,
        "yadollah_page": 166,
        "action_type": "special",
        "summary": "On Flurry of Blows hit: DEX save or Prone, STR save or push 15 ft., or deny Reactions until next turn.",
        "summary_fa": "در اصابت Flurry of Blows: انداختن Prone (DEX Save)، پرتاب ۱۵ فوتی (STR Save)، یا لغو ری‌اکشن."
      },
      {
        "id": "mnk-oh-wholeness",
        "name": "Wholeness of Body",
        "name_fa": "کمال جسم",
        "level_unlocked": 6,
        "yadollah_page": 166,
        "action_type": "action",
        "summary": "1/Long Rest heal yourself for 3 × Monk level HP.",
        "summary_fa": "۱ بار در استراحت بلند، درمان خودتان به اندازه ۳ × لول مانک HP.",
        "uses_key": "wholeness_of_body",
        "roll_config": {
          "kind": "heal",
          "mod_formula": "monk_level_x3",
          "label": "Wholeness of Body",
          "resource_key": "wholeness_of_body",
          "resource_cost": 1
        }
      },
      {
        "id": "mnk-oh-tranquility",
        "name": "Tranquility",
        "name_fa": "آرامش",
        "level_unlocked": 11,
        "yadollah_page": 166,
        "action_type": "passive",
        "summary": "End of Long Rest: gain Sanctuary effect (WIS-based Ki Save DC) until next Long Rest or broken.",
        "summary_fa": "پایان استراحت بلند: دریافت اثر Sanctuary با Ki Save DC."
      },
      {
        "id": "mnk-oh-palm",
        "name": "Quivering Palm",
        "name_fa": "کف دست لرزان",
        "level_unlocked": 17,
        "yadollah_page": 166,
        "action_type": "action",
        "summary": "Spend 3 Ki on unarmed hit; later Action triggers CON save (fail = 0 HP, success = 10d10 Necrotic; PDF p.166 typo prints '1d10').",
        "summary_fa": "خرج ۳ Ki در اصابت بی‌سلاح؛ فعال‌سازی با اکشن: CON Save یا سقوط به ۰ HP (در موفقیت 10d10 Necrotic؛ ص ۱۶۶ کتاب 1d10 چاپ شده).",
        "uses_key": "ki",
        "roll_config": {
          "kind": "save",
          "dice": "10d10",
          "damage_type": "Necrotic",
          "save_ability": "CON",
          "dc": "ki_dc",
          "label": "Quivering Palm"
        }
      }
    ],
    "Way of the Shadow": [
      {
        "id": "mnk-sh-arts",
        "name": "Shadow Arts",
        "name_fa": "هنرهای سایه",
        "level_unlocked": 3,
        "yadollah_page": 166,
        "action_type": "action",
        "summary": "Spend 2 Ki to cast Darkness, Darkvision, Pass Without Trace, or Silence (no M); learn Minor Illusion.",
        "summary_fa": "خرج ۲ Ki برای Darkness، Darkvision، Pass Without Trace یا Silence؛ دریافت Minor Illusion.",
        "uses_key": "ki"
      },
      {
        "id": "mnk-sh-step",
        "name": "Shadow Step",
        "name_fa": "گام سایه",
        "level_unlocked": 6,
        "yadollah_page": 167,
        "action_type": "bonus",
        "summary": "In dim light/darkness, Bonus Action teleport 60 ft. to dim light/darkness; Adv on next melee attack.",
        "summary_fa": "تلپورت ۶۰ فوتی با بونس اکشن بین سایه‌ها و گرفتن Advantage روی حمله نزدیک بعدی."
      },
      {
        "id": "mnk-sh-cloak",
        "name": "Cloak of Shadows",
        "name_fa": "ردای سایه‌ها",
        "level_unlocked": 11,
        "yadollah_page": 167,
        "action_type": "action",
        "summary": "In dim light/darkness, become Invisible until you attack, cast, or enter bright light.",
        "summary_fa": "نامرئی شدن در نور کم یا تاریکی تا زمان حمله، اسپل یا نور شدید."
      },
      {
        "id": "mnk-sh-opportunist",
        "name": "Opportunist",
        "name_fa": "فرصت‌طلب",
        "level_unlocked": 17,
        "yadollah_page": 167,
        "action_type": "reaction",
        "summary": "Reaction melee attack when another creature hits an enemy within 5 ft. of you.",
        "summary_fa": "ری‌اکشن حمله نزدیک وقتی یار شما به دشمن ۵ فوتی‌تان ضربه می‌زند."
      }
    ],
    "Way of the Sun Soul": [
      {
        "id": "mnk-ss-bolt",
        "name": "Radiant Sun Bolt",
        "name_fa": "پرتوی خورشید",
        "level_unlocked": 3,
        "yadollah_page": 167,
        "action_type": "action",
        "summary": "30-ft. ranged spell attack using DEX + scaled Martial Arts die (Radiant); 1 Ki casts 2 more as Bonus Action.",
        "summary_fa": "حمله دوربرد ۳۰ فوتی Radiant با DEX و تاس Martial Arts؛ با ۱ Ki دو پرتوی دیگر با بونس اکشن.",
        "roll_config": {
          "kind": "attack",
          "dice": "scaled_martial_arts",
          "mod_formula": "dex_mod",
          "damage_type": "Radiant",
          "label": "Radiant Sun Bolt"
        }
      },
      {
        "id": "mnk-ss-arc",
        "name": "Searing Arc Strike",
        "name_fa": "ضربه قوس سوزان",
        "level_unlocked": 6,
        "yadollah_page": 167,
        "action_type": "bonus",
        "summary": "After Attack action, spend 2 Ki to cast Burning Hands as Bonus Action (+1 Ki per extra level, max half Monk Lvl).",
        "summary_fa": "پس از Attack، خرج ۲ Ki برای اجرای Burning Hands با بونس اکشن (+۱ Ki برای هر سطح اضافه).",
        "uses_key": "ki"
      },
      {
        "id": "mnk-ss-sunburst",
        "name": "Searing Sunburst",
        "name_fa": "انفجار خورشیدی",
        "level_unlocked": 11,
        "yadollah_page": 167,
        "action_type": "action",
        "summary": "150-ft. range, 20-ft. radius: CON save or 2d6 Radiant (+2d6 per Ki spent, max 3 Ki = 8d6).",
        "summary_fa": "انفجار ۲۰ فوتی در ۱۵۰ فوتی: CON Save یا 2d6 Radiant (+2d6 به‌ازای هر Ki تا ۳ Ki).",
        "roll_config": {
          "kind": "save",
          "dice": "2d6",
          "damage_type": "Radiant",
          "save_ability": "CON",
          "dc": "ki_dc",
          "label": "Searing Sunburst"
        }
      },
      {
        "id": "mnk-ss-shield",
        "name": "Sun Shield",
        "name_fa": "سپر خورشید",
        "level_unlocked": 17,
        "yadollah_page": 168,
        "action_type": "reaction",
        "summary": "30-ft. bright/dim aura (toggle BA); Reaction when hit in melee deals 5 + WIS mod Radiant.",
        "summary_fa": "هاله نور ۳۰/۳۰ فوتی؛ ری‌اکشن پس از ضربه نزدیک: ۵ + مادیفایر WIS دمیج Radiant."
      }
    ]
  },
  "Paladin": {
    "Oath of the Ancients": [
      {
        "id": "pal-anc-wrath",
        "name": "Channel Divinity: Nature’s Wrath",
        "name_fa": "خشم طبیعت",
        "level_unlocked": 3,
        "yadollah_page": 176,
        "action_type": "action",
        "summary": "Target in 10 ft. makes STR/DEX save or is Restrained by spectral vines.",
        "summary_fa": "هدف ۱۰ فوتی STR یا DEX Save می‌ریزد یا Restrained می‌شود.",
        "uses_key": "channel_divinity"
      },
      {
        "id": "pal-anc-turn",
        "name": "Channel Divinity: Turn the Faithless",
        "name_fa": "طرد بی‌ایمانان",
        "level_unlocked": 3,
        "yadollah_page": 176,
        "action_type": "action",
        "summary": "Fey and Fiends within 30 ft. make WIS save or are Turned for 1 min.",
        "summary_fa": "Feyها و Fiendها در ۳۰ فوتی WIS Save می‌ریزند یا ۱ دقیقه Turned می‌شوند.",
        "uses_key": "channel_divinity"
      },
      {
        "id": "pal-anc-warding",
        "name": "Aura of Warding",
        "name_fa": "هاله محافظ",
        "level_unlocked": 7,
        "yadollah_page": 176,
        "action_type": "aura",
        "summary": "You and allies within 10 ft. (30 ft. at L18) have Resistance to damage from spells.",
        "summary_fa": "شما و یاران در ۱۰ فوتی (۳۰ فوت لول ۱۸) در برابر دمیج اسپل‌ها مقاومت دارید."
      },
      {
        "id": "pal-anc-sentinel",
        "name": "Undying Sentinel",
        "name_fa": "نگهبان نامیرا",
        "level_unlocked": 15,
        "yadollah_page": 176,
        "action_type": "special",
        "summary": "1/LR drop to 1 HP instead of 0 HP; suffer no drawbacks of old age.",
        "summary_fa": "۱ بار در استراحت بلند به‌جای ۰ HP روی ۱ HP بمانید؛ بی‌اثر بودن پیری."
      },
      {
        "id": "pal-anc-champion",
        "name": "Elder Champion",
        "name_fa": "قهرمان کهن",
        "level_unlocked": 20,
        "yadollah_page": 176,
        "action_type": "action",
        "summary": "1/LR for 1 min: regain 10 HP/turn, cast 1-Action Paladin spells as Bonus Action, foes in 10 ft. Disadv vs spell saves.",
        "summary_fa": "۱ دقیقه (۱/استراحت بلند): ۱۰ HP/نوبت، اسپل با بونس اکشن، Disadv دشمنان ۱۰ فوتی."
      }
    ],
    "Oath of Conquest": [
      {
        "id": "pal-cnq-presence",
        "name": "Channel Divinity: Conquering Presence",
        "name_fa": "حضور فاتح",
        "level_unlocked": 3,
        "yadollah_page": 178,
        "action_type": "action",
        "summary": "Chosen foes in 30 ft. make WIS save or are Frightened for 1 min.",
        "summary_fa": "دشمنان ۳۰ فوتی WIS Save می‌ریزند یا ۱ دقیقه Frightened می‌شوند.",
        "uses_key": "channel_divinity"
      },
      {
        "id": "pal-cnq-strike",
        "name": "Channel Divinity: Guided Strike",
        "name_fa": "ضربه هدایت‌شده",
        "level_unlocked": 3,
        "yadollah_page": 178,
        "action_type": "special",
        "summary": "Add +10 to one of your attack rolls after seeing the roll.",
        "summary_fa": "افزودن +۱۰ به Attack Roll بعد از دیدن نتیجه تاس.",
        "uses_key": "channel_divinity"
      },
      {
        "id": "pal-cnq-aura",
        "name": "Aura of Conquest",
        "name_fa": "هاله فتح",
        "level_unlocked": 7,
        "yadollah_page": 178,
        "action_type": "aura",
        "summary": "Frightened enemies within 10 ft. (30 ft. L18) have speed 0 and take floor(Paladin Lvl / 2) Psychic/turn.",
        "summary_fa": "دشمنان هراسان در ۱۰ فوتی (۳۰ فوت لول ۱۸) سرعت ۰ و نصف لول پالادین دمیج Psychic می‌خورند."
      },
      {
        "id": "pal-cnq-rebuke",
        "name": "Scornful Rebuke",
        "name_fa": "انتقام تحقیرآمیز",
        "level_unlocked": 15,
        "yadollah_page": 178,
        "action_type": "passive",
        "summary": "Creatures hitting you take Psychic damage = CHA mod (min 1).",
        "summary_fa": "هر مهاجمی که به شما ضربه بزند دمیج Psychic برابر مادیفایر CHA می‌خورد."
      },
      {
        "id": "pal-cnq-conq",
        "name": "Invincible Conqueror",
        "name_fa": "فاتح شکست‌ناپذیر",
        "level_unlocked": 20,
        "yadollah_page": 178,
        "action_type": "action",
        "summary": "1/LR for 1 min: Resistance to all damage, +1 attack on Attack action, crit on 19–20.",
        "summary_fa": "۱ دقیقه: مقاومت به همه آسیب‌ها، ۱ حمله اضافه و کریتیکال روی ۱۹–۲۰."
      }
    ],
    "Oath of the Crown": [
      {
        "id": "pal-crn-chal",
        "name": "Channel Divinity: Champion Challenge",
        "name_fa": "چالش قهرمان",
        "level_unlocked": 3,
        "yadollah_page": 179,
        "action_type": "action",
        "summary": "Foes in 30 ft. make WIS save or cannot willingly move more than 30 ft. away from you.",
        "summary_fa": "دشمنان ۳۰ فوتی WIS Save می‌ریزند یا نمی‌توانند بیش از ۳۰ فوت دور شوند.",
        "uses_key": "channel_divinity"
      },
      {
        "id": "pal-crn-tide",
        "name": "Channel Divinity: Turn the Tide",
        "name_fa": "تغییر جریان",
        "level_unlocked": 3,
        "yadollah_page": 179,
        "action_type": "bonus",
        "summary": "Heal allies within 30 ft. at <= half HP for 1d6 + CHA mod HP.",
        "summary_fa": "درمان یاران ۳۰ فوتی با جان ≤ نصف به اندازه 1d6 + مادیفایر CHA.",
        "uses_key": "channel_divinity",
        "roll_config": {
          "kind": "heal",
          "dice": "1d6",
          "mod_formula": "cha_mod",
          "label": "Turn the Tide",
          "resource_key": "channel_divinity",
          "resource_cost": 1
        }
      },
      {
        "id": "pal-crn-allegiance",
        "name": "Divine Allegiance",
        "name_fa": "وفاداری الهی",
        "level_unlocked": 7,
        "yadollah_page": 179,
        "action_type": "reaction",
        "summary": "Reaction: take an ally's damage within 5 ft. yourself (unreducible).",
        "summary_fa": "ری‌اکشن: پذیرفتن کل آسیب یک یار ۵ فوتی روی خودتان."
      },
      {
        "id": "pal-crn-spirit",
        "name": "Unyielding Spirit",
        "name_fa": "روح تسلیم‌ناپذیر",
        "level_unlocked": 15,
        "yadollah_page": 179,
        "action_type": "passive",
        "summary": "Advantage on saving throws against Paralyzed and Stunned.",
        "summary_fa": "Advantage در Save مقابل Paralyzed و Stunned."
      },
      {
        "id": "pal-crn-exalted",
        "name": "Exalted Champion",
        "name_fa": "قهرمان والا",
        "level_unlocked": 20,
        "yadollah_page": 179,
        "action_type": "action",
        "summary": "1/LR for 1 hr: nonmagical BPS resistance; allies in 30 ft. Adv on death & WIS saves. (PDF p.179 typo prints 'Elder Champion'.)",
        "summary_fa": "۱ ساعت (۱/استراحت بلند): مقاومت BPS غیرجادویی و Adv یاران در ۳۰ فوتی روی Death/WIS Save."
      }
    ],
    "Oath of Devotion": [
      {
        "id": "pal-dev-weapon",
        "name": "Channel Divinity: Sacred Weapon",
        "name_fa": "سلاح مقدس",
        "level_unlocked": 3,
        "yadollah_page": 180,
        "action_type": "action",
        "summary": "1 min: add CHA mod (min +1) to attacks with 1 weapon; it becomes magical and emits bright light.",
        "summary_fa": "۱ دقیقه: افزودن CHA به تاس حمله ۱ سلاح + جادویی شدن و نوردهی.",
        "uses_key": "channel_divinity"
      },
      {
        "id": "pal-dev-turn",
        "name": "Channel Divinity: Turn the Unholy",
        "name_fa": "دفع ناپاکان",
        "level_unlocked": 3,
        "yadollah_page": 181,
        "action_type": "action",
        "summary": "Fiends and Undead within 30 ft. make WIS save or are Turned for 1 min.",
        "summary_fa": "Fiendها و Undeadها در ۳۰ فوتی WIS Save می‌ریزند یا ۱ دقیقه Turned می‌شوند.",
        "uses_key": "channel_divinity"
      },
      {
        "id": "pal-dev-aura",
        "name": "Aura of Devotion",
        "name_fa": "هاله فداکاری",
        "level_unlocked": 7,
        "yadollah_page": 181,
        "action_type": "aura",
        "summary": "You and allies within 10 ft. (30 ft. L18) cannot be Charmed while conscious.",
        "summary_fa": "شما و یاران در ۱۰ فوتی (۳۰ فوت لول ۱۸) نمی‌توانید Charmed شوید."
      },
      {
        "id": "pal-dev-purity",
        "name": "Purity of Spirit",
        "name_fa": "پاکی روح",
        "level_unlocked": 15,
        "yadollah_page": 181,
        "action_type": "passive",
        "summary": "Permanently under the effects of Protection from Evil and Good.",
        "summary_fa": "بهره‌مندی دائمی از اثر Protection from Evil and Good."
      },
      {
        "id": "pal-dev-nimbus",
        "name": "Holy Nimbus",
        "name_fa": "هاله قدسی",
        "level_unlocked": 20,
        "yadollah_page": 181,
        "action_type": "action",
        "summary": "1/LR for 1 min: 30-ft. sunlight deals 10 Radiant/turn to foes; Adv on saves vs Fiends/Undead spells.",
        "summary_fa": "۱ دقیقه نور خورشید ۳۰ فوتی (۱۰ Radiant/نوبت) و Adv مقابل اسپل Fiend/Undead."
      }
    ],
    "Oath of Glory": [
      {
        "id": "pal-glr-athlete",
        "name": "Channel Divinity: Peerless Athlete",
        "name_fa": "ورزشکار بی‌همتا",
        "level_unlocked": 3,
        "yadollah_page": 182,
        "action_type": "bonus",
        "summary": "10 min: Adv on Athletics/Acrobatics, double carry/lift, +10 ft. jump distance.",
        "summary_fa": "۱۰ دقیقه: Adv در Athletics/Acrobatics، حمل ۲× و +۱۰ فوت پرش.",
        "uses_key": "channel_divinity"
      },
      {
        "id": "pal-glr-smite",
        "name": "Channel Divinity: Inspiring Smite",
        "name_fa": "ضربه الهام‌بخش",
        "level_unlocked": 3,
        "yadollah_page": 182,
        "action_type": "bonus",
        "summary": "After Divine Smite, distribute 2d8 + Paladin level Temp HP among allies in 30 ft.",
        "summary_fa": "پس از Divine Smite، تقسیم 2d8 + لول پالادین جان موقت بین یاران ۳۰ فوتی.",
        "uses_key": "channel_divinity",
        "roll_config": {
          "kind": "heal",
          "dice": "2d8",
          "mod_formula": "class_level:Paladin",
          "label": "Inspiring Smite",
          "resource_key": "channel_divinity",
          "resource_cost": 1
        }
      },
      {
        "id": "pal-glr-alacrity",
        "name": "Aura of Alacrity",
        "name_fa": "هاله چابکی",
        "level_unlocked": 7,
        "yadollah_page": 182,
        "action_type": "aura",
        "summary": "Allies starting turn within 5 ft. (10 ft. L18) gain +10 ft. walking speed for that turn.",
        "summary_fa": "یارانی که نوبتشان را در ۵ فوتی (۱۰ فوت لول ۱۸) شروع کنند +۱۰ فوت سرعت می‌گیرند."
      },
      {
        "id": "pal-glr-defense",
        "name": "Glorious Defense",
        "name_fa": "دفاع شکوهمند",
        "level_unlocked": 15,
        "yadollah_page": 182,
        "action_type": "reaction",
        "summary": "Add CHA mod (min +1) to AC vs an attack within 10 ft.; if it misses, counter-attack (CHA mod uses/LR).",
        "summary_fa": "افزودن CHA به AC هدف در ۱۰ فوتی با ری‌اکشن و ضدحمله در صورت خطا."
      },
      {
        "id": "pal-glr-legend",
        "name": "Living Legend",
        "name_fa": "افسانه زنده",
        "level_unlocked": 20,
        "yadollah_page": 182,
        "action_type": "bonus",
        "summary": "1/LR for 1 min: Adv on CHA checks, 1/turn turn miss into hit, Reaction reroll failed save.",
        "summary_fa": "۱ دقیقه: Adv در چک CHA، تبدیل ۱ خطا به اصابت در هر نوبت، و ری‌رول Save."
      }
    ],
    "Oath of Redemption": [
      {
        "id": "pal-rdm-peace",
        "name": "Channel Divinity: Emissary of Peace",
        "name_fa": "سفیر صلح",
        "level_unlocked": 3,
        "yadollah_page": 183,
        "action_type": "bonus",
        "summary": "10 min: +5 bonus to Charisma (Persuasion) checks.",
        "summary_fa": "۱۰ دقیقه +۵ به چک‌های Persuasion.",
        "uses_key": "channel_divinity"
      },
      {
        "id": "pal-rdm-rebuke",
        "name": "Channel Divinity: Rebuke the Violent",
        "name_fa": "توبیخ خشونت",
        "level_unlocked": 3,
        "yadollah_page": 183,
        "action_type": "reaction",
        "summary": "When an attacker within 30 ft. damages a creature, WIS save or take equal Radiant damage (half on save).",
        "summary_fa": "ری‌اکشن وقتی مهاجم ۳۰ فوتی به یار آسیب زد: WIS Save یا آسیب Radiant برابر همان دمیج.",
        "uses_key": "channel_divinity"
      },
      {
        "id": "pal-rdm-aura",
        "name": "Aura of the Guardian",
        "name_fa": "هاله نگهبان",
        "level_unlocked": 7,
        "yadollah_page": 184,
        "action_type": "reaction",
        "summary": "Reaction: absorb damage dealt to an ally within 10 ft. (30 ft. L18).",
        "summary_fa": "ری‌اکشن: پذیرفتن آسیب یک یار در ۱۰ فوتی (۳۰ فوت لول ۱۸) روی خودتان."
      },
      {
        "id": "pal-rdm-spirit",
        "name": "Protective Spirit",
        "name_fa": "روح محافظ",
        "level_unlocked": 15,
        "yadollah_page": 184,
        "action_type": "passive",
        "summary": "End of turn at < half HP (and >0): regain 1d6 + floor(Paladin Lvl / 2) HP.",
        "summary_fa": "پایان نوبت زیر نصف جان: بازیابی 1d6 + نصف لول پالادین HP."
      },
      {
        "id": "pal-rdm-emissary",
        "name": "Emissary of Redemption",
        "name_fa": "سفیر رستگاری",
        "level_unlocked": 20,
        "yadollah_page": 184,
        "action_type": "passive",
        "summary": "Resistance to all damage from creatures + reflect half damage (disabled against a foe you attack).",
        "summary_fa": "مقاومت به همه آسیب‌ها و بازتاب نصف آسیب تا وقتی حمله نکنید."
      }
    ],
    "Oath of Vengeance": [
      {
        "id": "pal-vng-abjure",
        "name": "Channel Divinity: Abjure Enemy",
        "name_fa": "طرد دشمن",
        "level_unlocked": 3,
        "yadollah_page": 185,
        "action_type": "action",
        "summary": "1 creature in 60 ft. makes WIS save (Fiends/Undead Disadv) or Frightened + speed 0 for 1 min (success = half speed).",
        "summary_fa": "هدف ۶۰ فوتی WIS Save می‌ریزد یا ۱ دقیقه Frightened و سرعت ۰ (در موفقیت سرعت نصف).",
        "uses_key": "channel_divinity"
      },
      {
        "id": "pal-vng-vow",
        "name": "Channel Divinity: Vow of Enmity",
        "name_fa": "عهد خصومت",
        "level_unlocked": 3,
        "yadollah_page": 185,
        "action_type": "bonus",
        "summary": "1 min: gain Advantage on all attack rolls against 1 visible creature within 10 ft.",
        "summary_fa": "۱ دقیقه Advantage روی تمام حملات علیه یک هدف در ۱۰ فوتی.",
        "uses_key": "channel_divinity"
      },
      {
        "id": "pal-vng-avenger",
        "name": "Relentless Avenger",
        "name_fa": "انتقام‌جوی بی‌امان",
        "level_unlocked": 7,
        "yadollah_page": 185,
        "action_type": "passive",
        "summary": "After Opportunity Attack hit, move up to half your speed as part of that Reaction (no AoO).",
        "summary_fa": "پس از اصابت AoO تا نصف سرعت حرکت کنید بدون تحریک AoO."
      },
      {
        "id": "pal-vng-soul",
        "name": "Soul of Vengeance",
        "name_fa": "روح انتقام",
        "level_unlocked": 15,
        "yadollah_page": 185,
        "action_type": "reaction",
        "summary": "When your Vow of Enmity target attacks, make a Reaction melee weapon attack against it.",
        "summary_fa": "وقتی هدف Vow of Enmity حمله کرد، با ری‌اکشن به او ضربه بزنید."
      },
      {
        "id": "pal-vng-angel",
        "name": "Avenging Angel",
        "name_fa": "فرشته انتقام",
        "level_unlocked": 20,
        "yadollah_page": 185,
        "action_type": "action",
        "summary": "1/LR for 1 hr: 60-ft. fly speed and 30-ft. Frighten aura (WIS save, Adv attacking frightened foes).",
        "summary_fa": "۱ ساعت پرواز ۶۰ فوتی و هاله ترس ۳۰ فوتی (Adv روی دشمنان هراسان)."
      }
    ],
    "Oathbreaker": [
      {
        "id": "pal-ob-control",
        "name": "Channel Divinity: Control Undead",
        "name_fa": "کنترل مردگان",
        "level_unlocked": 3,
        "yadollah_page": 186,
        "action_type": "action",
        "summary": "1 Undead (CR < Paladin Lvl) in 30 ft. makes WIS save or obeys you for 24 hrs.",
        "summary_fa": "۱ Undead (CR کمتر از لول) در ۳۰ فوتی WIS Save می‌ریزد یا ۲۴ ساعت مطیع شما می‌شود.",
        "uses_key": "channel_divinity"
      },
      {
        "id": "pal-ob-aspect",
        "name": "Channel Divinity: Dreadful Aspect",
        "name_fa": "چهره هولناک",
        "level_unlocked": 3,
        "yadollah_page": 186,
        "action_type": "action",
        "summary": "Foes within 30 ft. make WIS save or are Frightened for 1 min.",
        "summary_fa": "دشمنان ۳۰ فوتی WIS Save می‌ریزند یا ۱ دقیقه Frightened می‌شوند.",
        "uses_key": "channel_divinity"
      },
      {
        "id": "pal-ob-hate",
        "name": "Aura of Hate",
        "name_fa": "هاله نفرت",
        "level_unlocked": 7,
        "yadollah_page": 187,
        "action_type": "aura",
        "summary": "You, Fiends, and Undead within 10 ft. (30 ft. L18) add CHA mod (min +1) to melee weapon damage.",
        "summary_fa": "شما، Fiendها و Undeadها در ۱۰ فوتی (۳۰ فوت لول ۱۸) مادیفایر CHA را به دمیج نزدیک اضافه می‌کنید."
      },
      {
        "id": "pal-ob-res",
        "name": "Supernatural Resistance",
        "name_fa": "مقاومت فراطبیعی",
        "level_unlocked": 15,
        "yadollah_page": 187,
        "action_type": "passive",
        "summary": "Resistance to nonmagical Bludgeoning, Piercing, and Slashing weapon damage.",
        "summary_fa": "مقاومت به آسیب‌های BPS سلاح‌های غیرجادویی."
      },
      {
        "id": "pal-ob-lord",
        "name": "Dread Lord",
        "name_fa": "ارباب وحشت",
        "level_unlocked": 20,
        "yadollah_page": 187,
        "action_type": "action",
        "summary": "1/LR for 1 min: 30-ft. gloom aura (frightened foes take 4d10 Psychic, Disadv attacking you, BA 3d10+CHA necrotic strike).",
        "summary_fa": "۱ دقیقه هاله تاریکی ۳۰ فوتی با دمیج 4d10 Psychic و حمله بونس اکشن 3d10+CHA Necrotic."
      }
    ]
  },
  "Ranger": {
    "Beast Master": [
      {
        "id": "rng-bm-comp",
        "name": "Ranger’s Companion",
        "name_fa": "همراه جانوری",
        "level_unlocked": 3,
        "yadollah_page": 194,
        "action_type": "action",
        "summary": "Bond a Medium or smaller Beast (CR <= 1/4); add PB to its AC, attacks, dmg, saves & skills; HP = max(normal, 4×Ranger Lvl).",
        "summary_fa": "پیوند با یک جانور CR ≤ ¼ که PB به AC/حمله/دمیج/Save او اضافه می‌شود (HP = ۴×لول رنجر)."
      },
      {
        "id": "rng-bm-training",
        "name": "Exceptional Training",
        "name_fa": "آموزش ویژه",
        "level_unlocked": 7,
        "yadollah_page": 195,
        "action_type": "bonus",
        "summary": "Bonus Action commands Dash/Disengage/Help; companion's attacks count as magical.",
        "summary_fa": "فرمان Dash/Disengage/Help با بونس اکشن و جادویی شدن حملات همراه."
      },
      {
        "id": "rng-bm-fury",
        "name": "Bestial Fury",
        "name_fa": "خشم جانوری",
        "level_unlocked": 11,
        "yadollah_page": 195,
        "action_type": "passive",
        "summary": "Commanded beast makes 2 attacks (or Multiattack) with the Attack action.",
        "summary_fa": "جانور هنگام دستور حمله، ۲ ضربه یا Multiattack می‌زند."
      },
      {
        "id": "rng-bm-share",
        "name": "Share Spells",
        "name_fa": "اشتراک اسپل‌ها",
        "level_unlocked": 15,
        "yadollah_page": 195,
        "action_type": "passive",
        "summary": "Self-targeting spells also affect your beast if within 30 ft. (PDF p.195 misprints Ancients Aura text here.)",
        "summary_fa": "اسپل‌های خودهدف تا فاصله ۳۰ فوت روی همراه جانوری نیز اعمال می‌شوند (ص ۱۹۵ کتاب دچار خطای کپی‌پیست هاله است)."
      }
    ],
    "Gloom Stalker": [
      {
        "id": "rng-gs-ambusher",
        "name": "Dread Ambusher",
        "name_fa": "کمین‌گر هولناک",
        "level_unlocked": 3,
        "yadollah_page": 195,
        "action_type": "passive",
        "summary": "Add WIS mod to Initiative; on round 1: +10 ft. speed and +1 extra attack dealing +1d8 weapon damage.",
        "summary_fa": "افزودن WIS به Initiative؛ در دور اول مبارزه +۱۰ فوت سرعت و ۱ حمله اضافه با +1d8 دمیج."
      },
      {
        "id": "rng-gs-sight",
        "name": "Umbral Sight",
        "name_fa": "دید سایه‌ای",
        "level_unlocked": 3,
        "yadollah_page": 195,
        "action_type": "passive",
        "summary": "Gain 60-ft. Darkvision (+30 ft. if already known); invisible to creatures relying on Darkvision.",
        "summary_fa": "دید در تاریکی ۶۰ فوت (+۳۰ اگر داشتید) و نامرئی بودن مقابل Darkvision."
      },
      {
        "id": "rng-gs-mind",
        "name": "Iron Mind",
        "name_fa": "ذهن آهنین",
        "level_unlocked": 7,
        "yadollah_page": 196,
        "action_type": "passive",
        "summary": "Gain proficiency in WIS saving throws (or INT/CHA if already proficient).",
        "summary_fa": "مهارت در WIS Save (یا INT/CHA در صورت داشتن)."
      },
      {
        "id": "rng-gs-flurry",
        "name": "Stalker’s Flurry",
        "name_fa": "رگبار شکارچی",
        "level_unlocked": 11,
        "yadollah_page": 196,
        "action_type": "passive",
        "summary": "1/turn make another weapon attack immediately after missing one.",
        "summary_fa": "۱/نوبت در صورت خطای یک حمله سلاح، حمله دیگری بزنید."
      },
      {
        "id": "rng-gs-dodge",
        "name": "Shadowy Dodge",
        "name_fa": "جاخالی سایه‌ای",
        "level_unlocked": 15,
        "yadollah_page": 196,
        "action_type": "reaction",
        "summary": "Impose Disadvantage on an attack roll against you without Advantage.",
        "summary_fa": "ایجاد Disadvantage روی حمله علیه خود با ری‌اکشن."
      }
    ],
    "Horizon Walker": [
      {
        "id": "rng-hw-portal",
        "name": "Detect Portal",
        "name_fa": "تشخیص درگاه",
        "level_unlocked": 3,
        "yadollah_page": 196,
        "action_type": "action",
        "summary": "1/SR or LR detect distance and direction to the nearest planar portal within 1 mile.",
        "summary_fa": "۱ بار در استراحت، تشخیص مکان نزدیک‌ترین درگاه بُعدی تا ۱ مایل."
      },
      {
        "id": "rng-hw-warrior",
        "name": "Planar Warrior",
        "name_fa": "جنگجوی سطوح",
        "level_unlocked": 3,
        "yadollah_page": 196,
        "action_type": "bonus",
        "summary": "Next hit vs chosen target in 30 ft. converts all damage to Force + 1d8 Force (2d8 at L11).",
        "summary_fa": "با بونس اکشن ضربه بعدی Force می‌شود + 1d8 Force اضافه (2d8 در لول ۱۱).",
        "roll_config": {
          "kind": "damage",
          "dice": "1d8",
          "damage_type": "Force",
          "label": "Planar Warrior"
        }
      },
      {
        "id": "rng-hw-step",
        "name": "Ethereal Step",
        "name_fa": "گام اثیری",
        "level_unlocked": 7,
        "yadollah_page": 197,
        "action_type": "bonus",
        "summary": "1/SR or LR cast Etherealness until end of current turn.",
        "summary_fa": "۱ بار در استراحت، Etherealness تا پایان نوبت فعلی با بونس اکشن."
      },
      {
        "id": "rng-hw-strike",
        "name": "Distant Strike",
        "name_fa": "ضربه دوردست",
        "level_unlocked": 11,
        "yadollah_page": 197,
        "action_type": "special",
        "summary": "Teleport up to 10 ft. before each attack; gain a 3rd attack if targeting 2 different creatures.",
        "summary_fa": "تلپورت ۱۰ فوتی قبل از هر حمله و ۱ حمله سوم اگر ۲ هدف متفاوت بزنید."
      },
      {
        "id": "rng-hw-defense",
        "name": "Spectral Defense",
        "name_fa": "دفاع طیفی",
        "level_unlocked": 15,
        "yadollah_page": 197,
        "action_type": "reaction",
        "summary": "Reaction grants Resistance to all damage from an incoming attack.",
        "summary_fa": "ری‌اکشن برای گرفتن Resistance مقابل تمام آسیب یک حمله."
      }
    ],
    "Hunter": [
      {
        "id": "rng-hu-prey",
        "name": "Hunter’s Prey",
        "name_fa": "شکارچی طعمه",
        "level_unlocked": 3,
        "yadollah_page": 197,
        "action_type": "passive",
        "summary": "Choose Colossus Slayer (+1d8 1/turn vs injured), Giant Killer (Reaction vs Large+), or Horde Breaker (extra adjacent attack).",
        "summary_fa": "انتخاب یکی از Colossus Slayer (+1d8)، Giant Killer یا Horde Breaker."
      },
      {
        "id": "rng-hu-def",
        "name": "Defensive Tactics",
        "name_fa": "تاکتیک دفاعی",
        "level_unlocked": 7,
        "yadollah_page": 197,
        "action_type": "passive",
        "summary": "Choose Escape the Horde, Multiattack Defense (+4 AC vs subsequent hits), or Steel Will (Adv vs Frightened).",
        "summary_fa": "انتخاب یکی از Escape the Horde، Multiattack Defense یا Steel Will."
      },
      {
        "id": "rng-hu-multi",
        "name": "Multiattack",
        "name_fa": "حمله چندگانه",
        "level_unlocked": 11,
        "yadollah_page": 197,
        "action_type": "action",
        "summary": "Choose Volley (ranged 10-ft. radius) or Whirlwind Attack (melee within 5 ft.).",
        "summary_fa": "انتخاب Volley (تیراندازی شعاع ۱۰ فوت) یا Whirlwind Attack (ضربه نزدیک به همه مجاورین)."
      },
      {
        "id": "rng-hu-sup",
        "name": "Superior Hunter’s Defense",
        "name_fa": "دفاع برتر شکارچی",
        "level_unlocked": 15,
        "yadollah_page": 198,
        "action_type": "passive",
        "summary": "Choose Evasion, Stand Against the Tide (Reaction redirect miss), or Uncanny Dodge.",
        "summary_fa": "انتخاب یکی از Evasion، Stand Against the Tide یا Uncanny Dodge."
      }
    ],
    "Monster Slayer": [
      {
        "id": "rng-ms-sense",
        "name": "Hunter’s Sense",
        "name_fa": "حس شکارچی",
        "level_unlocked": 3,
        "yadollah_page": 198,
        "action_type": "action",
        "summary": "Learn 1 visible creature's immunities, resistances, and vulnerabilities within 60 ft. (WIS mod uses/LR).",
        "summary_fa": "شناخت مصونیت‌ها، مقاومت‌ها و آسیب‌پذیری‌های هدف در ۶۰ فوتی (WIS بار در استراحت بلند)."
      },
      {
        "id": "rng-ms-prey",
        "name": "Slayer’s Prey",
        "name_fa": "طعمه قاتل",
        "level_unlocked": 3,
        "yadollah_page": 198,
        "action_type": "bonus",
        "summary": "Designate 1 foe in 60 ft.: first weapon hit each turn deals +1d6 extra damage.",
        "summary_fa": "علامت‌گذاری ۱ دشمن در ۶۰ فوتی: +1d6 دمیج روی اولین ضربه هر نوبت.",
        "roll_config": {
          "kind": "damage",
          "dice": "1d6",
          "label": "Slayer's Prey"
        }
      },
      {
        "id": "rng-ms-def",
        "name": "Supernatural Defense",
        "name_fa": "دفاع فراطبیعی",
        "level_unlocked": 7,
        "yadollah_page": 198,
        "action_type": "passive",
        "summary": "Add +1d6 to saves and grapple escapes forced by your Slayer's Prey target.",
        "summary_fa": "افزودن +1d6 به Saveها و رهایی از گلاویز مقابل هدف Slayer's Prey."
      },
      {
        "id": "rng-ms-nemesis",
        "name": "Magic-User’s Nemesis",
        "name_fa": "دشمن جادوگران",
        "level_unlocked": 11,
        "yadollah_page": 199,
        "action_type": "reaction",
        "summary": "1/SR or LR force WIS save vs Spell DC to thwart a cast/teleport within 60 ft.",
        "summary_fa": "۱ بار در استراحت، ری‌اکشن برای خنثی‌سازی اسپل یا تلپورت دشمن تا ۶۰ فوت (WIS Save)."
      },
      {
        "id": "rng-ms-counter",
        "name": "Slayer’s Counter",
        "name_fa": "پاسخ قاتل",
        "level_unlocked": 15,
        "yadollah_page": 199,
        "action_type": "reaction",
        "summary": "When Slayer's Prey forces a save, make 1 weapon attack; a hit auto-succeeds your save. (PDF p.199 typo prints 'Spectral Defense'.)",
        "summary_fa": "وقتی هدف Save درخواست کرد، با ری‌اکشن حمله بزنید؛ اصابت = موفقیت خودکار در Save (در ص ۱۹۹ کتاب عنوان Spectral Defense چاپ شده)."
      }
    ]
  },
  "Rogue": {
    "Arcane Trickster": [
      {
        "id": "rog-at-spell",
        "name": "Spellcasting",
        "name_fa": "جادوگری",
        "level_unlocked": 3,
        "yadollah_page": 205,
        "action_type": "special",
        "summary": "INT-based 1/3 caster using Wizard spell list (mostly Enchantment & Illusion) + Mage Hand.",
        "summary_fa": "جادوگری یک‌سوم‌کستر بر پایه INT از لیست ویزارد + کنتریپ Mage Hand."
      },
      {
        "id": "rog-at-hand",
        "name": "Mage Hand Legerdemain",
        "name_fa": "شعبده با دست جادوگر",
        "level_unlocked": 3,
        "yadollah_page": 206,
        "action_type": "bonus",
        "summary": "Invisible Mage Hand can pick pockets, pick locks, and disarm traps with Bonus Action.",
        "summary_fa": "دست نامرئی جادوگر برای جیب‌بری، بازکردن قفل و خنثی‌سازی تله با بونس اکشن."
      },
      {
        "id": "rog-at-ambush",
        "name": "Magical Ambush",
        "name_fa": "کمین جادویی",
        "level_unlocked": 9,
        "yadollah_page": 206,
        "action_type": "passive",
        "summary": "Targets hidden from you have Disadvantage on saves against your spells.",
        "summary_fa": "اهدافی که از دیدشان پنهانید در Save مقابل اسپل‌های شما Disadv دارند."
      },
      {
        "id": "rog-at-versatile",
        "name": "Versatile Trickster",
        "name_fa": "حقه‌باز همه‌کاره",
        "level_unlocked": 13,
        "yadollah_page": 206,
        "action_type": "bonus",
        "summary": "Use Bonus Action Mage Hand to distract a foe within 5 ft. for Advantage on attacks.",
        "summary_fa": "منحرف‌کردن دشمن با Mage Hand و گرفتن Advantage روی حمله."
      },
      {
        "id": "rog-at-thief",
        "name": "Spell Thief",
        "name_fa": "دزد جادو",
        "level_unlocked": 17,
        "yadollah_page": 206,
        "action_type": "reaction",
        "summary": "1/LR negate a spell targeting you (save vs Spell DC) and steal/cast it for 8 hours.",
        "summary_fa": "۱ بار در استراحت بلند، دزدیدن و خنثی‌کردن یک اسپل دشمن و استفاده از آن تا ۸ ساعت."
      }
    ],
    "Assassin": [
      {
        "id": "rog-as-prof",
        "name": "Bonus Proficiencies",
        "name_fa": "مهارت‌های قاتل",
        "level_unlocked": 3,
        "yadollah_page": 207,
        "action_type": "passive",
        "summary": "Gain proficiency with Disguise Kit and Poisoner's Kit.",
        "summary_fa": "مهارت در Disguise Kit و Poisoner's Kit."
      },
      {
        "id": "rog-as-assassinate",
        "name": "Assassinate",
        "name_fa": "ترور",
        "level_unlocked": 3,
        "yadollah_page": 206,
        "action_type": "passive",
        "summary": "Adv against foes that haven't acted yet; hits on Surprised creatures are automatic Critical Hits.",
        "summary_fa": "Adv مقابل دشمنانی که هنوز نوبتشان نشده؛ تمام ضربات روی Surprisedها Critical است."
      },
      {
        "id": "rog-as-infil",
        "name": "Infiltration Expertise",
        "name_fa": "تخصص نفوذ",
        "level_unlocked": 9,
        "yadollah_page": 207,
        "action_type": "special",
        "summary": "Spend 7 days and 25 gp to establish a convincing false identity.",
        "summary_fa": "ساخت هویت جعلی کامل طی ۷ روز و ۲۵ gp."
      },
      {
        "id": "rog-as-imposter",
        "name": "Imposter",
        "name_fa": "جاعل چهره",
        "level_unlocked": 13,
        "yadollah_page": 207,
        "action_type": "special",
        "summary": "Unerringly mimic speech, writing, and behavior after 3 hours of study.",
        "summary_fa": "تقلید بی‌نقص صدا، دست‌خط و رفتار پس از ۳ ساعت بررسی."
      },
      {
        "id": "rog-as-death",
        "name": "Death Strike",
        "name_fa": "ضربه مرگبار",
        "level_unlocked": 17,
        "yadollah_page": 207,
        "action_type": "special",
        "summary": "Surprised creature hit makes CON save (DC 8+DEX+PB) or takes double total damage.",
        "summary_fa": "هدف غافلگیر در اصابت CON Save می‌ریزد یا ۲ برابر دمیج می‌خورد."
      }
    ],
    "Inquisitive": [
      {
        "id": "rog-in-ear",
        "name": "Ear for Deceit",
        "name_fa": "گوش دروغ‌شناس",
        "level_unlocked": 3,
        "yadollah_page": 207,
        "action_type": "passive",
        "summary": "Treat d20 rolls of 7 or lower as 8 on Insight checks to detect lies.",
        "summary_fa": "در چک‌های Insight برای تشخیص دروغ، تاس ۷ یا پایین‌تر ۸ حساب می‌شود."
      },
      {
        "id": "rog-in-eye",
        "name": "Eye for Detail",
        "name_fa": "چشم تیزبین",
        "level_unlocked": 3,
        "yadollah_page": 207,
        "action_type": "bonus",
        "summary": "Use Bonus Action to make a Perception check (spot hidden) or Investigation check (clues).",
        "summary_fa": "انجام Perception یا Investigation با بونس اکشن."
      },
      {
        "id": "rog-in-fight",
        "name": "Insightful Fighting",
        "name_fa": "نبرد مبتنی بر بصیرت",
        "level_unlocked": 3,
        "yadollah_page": 207,
        "action_type": "bonus",
        "summary": "Insight vs target's Deception lets you Sneak Attack it without Advantage for 1 min.",
        "summary_fa": "موفقیت در Insight مقابل Deception دشمن برای Sneak Attack بدون Advantage تا ۱ دقیقه."
      },
      {
        "id": "rog-in-steady",
        "name": "Steady Eye",
        "name_fa": "نگاه ثابت",
        "level_unlocked": 9,
        "yadollah_page": 208,
        "action_type": "passive",
        "summary": "Adv on Perception/Investigation if you moved <= half your speed this turn.",
        "summary_fa": "Adv روی Perception/Investigation اگر بیش از نصف سرعت حرکت نکرده باشید."
      },
      {
        "id": "rog-in-unerring",
        "name": "Unerring Eye",
        "name_fa": "نگاه بی‌خطا",
        "level_unlocked": 13,
        "yadollah_page": 208,
        "action_type": "action",
        "summary": "Sense illusions/shapechangers/magic deception within 30 ft. (WIS mod uses/LR).",
        "summary_fa": "کشف توهم و تغییرشکل در ۳۰ فوتی (WIS بار در استراحت بلند)."
      },
      {
        "id": "rog-in-weak",
        "name": "Eye for Weakness",
        "name_fa": "کشف نقطه ضعف",
        "level_unlocked": 17,
        "yadollah_page": 208,
        "action_type": "passive",
        "summary": "Insightful Fighting Sneak Attacks deal +3d6 extra damage.",
        "summary_fa": "+3d6 دمیج اضافه روی Sneak Attack با Insightful Fighting."
      }
    ],
    "Mastermind": [
      {
        "id": "rog-mm-intrigue",
        "name": "Master of Intrigue",
        "name_fa": "استاد دسیسه",
        "level_unlocked": 3,
        "yadollah_page": 208,
        "action_type": "passive",
        "summary": "Disguise Kit, Forgery Kit, 1 gaming set, 2 languages, and mimic speech accents.",
        "summary_fa": "Disguise/Forgery Kit، ۱ ابزار بازی، ۲ زبان و تقلید لهجه‌ها."
      },
      {
        "id": "rog-mm-tactics",
        "name": "Master of Tactics",
        "name_fa": "استاد تاکتیک",
        "level_unlocked": 3,
        "yadollah_page": 208,
        "action_type": "bonus",
        "summary": "Use the Help action as a Bonus Action (and within 30 ft. for attacking an enemy).",
        "summary_fa": "استفاده از Help با بونس اکشن تا فاصله ۳۰ فوت."
      },
      {
        "id": "rog-mm-manip",
        "name": "Insightful Manipulator",
        "name_fa": "تحلیلگر زیرک",
        "level_unlocked": 9,
        "yadollah_page": 208,
        "action_type": "special",
        "summary": "Study a creature 1 min to compare 2 of INT, WIS, CHA, or class levels.",
        "summary_fa": "۱ دقیقه بررسی برای مقایسه ۲ ویژگی ذهنی یا لول کلس."
      },
      {
        "id": "rog-mm-misdir",
        "name": "Misdirection",
        "name_fa": "انحراف حمله",
        "level_unlocked": 13,
        "yadollah_page": 209,
        "action_type": "reaction",
        "summary": "Redirect an incoming attack to a creature providing you cover within 5 ft.",
        "summary_fa": "منحرف‌کردن حمله با ری‌اکشن به موجودی در ۵ فوتی که پوشش می‌دهد."
      },
      {
        "id": "rog-mm-soul",
        "name": "Soul of Deceit",
        "name_fa": "روح فریب",
        "level_unlocked": 17,
        "yadollah_page": 209,
        "action_type": "passive",
        "summary": "Block mind reading and magic truth detection; feed false thoughts via Deception vs Insight.",
        "summary_fa": "مسدودکردن خواندن فکر و دروغ‌سنج جادویی."
      }
    ],
    "Scout": [
      {
        "id": "rog-sc-skirm",
        "name": "Skirmisher",
        "name_fa": "درگیرشونده چابک",
        "level_unlocked": 3,
        "yadollah_page": 209,
        "action_type": "reaction",
        "summary": "Reaction move up to half your speed (no AoO) when an enemy ends its turn within 5 ft.",
        "summary_fa": "ری‌اکشن حرکت تا نصف سرعت بدون AoO هنگام پایان نوبت دشمن در ۵ فوتی."
      },
      {
        "id": "rog-sc-surv",
        "name": "Survivalist",
        "name_fa": "بقاجو",
        "level_unlocked": 3,
        "yadollah_page": 209,
        "action_type": "passive",
        "summary": "Gain proficiency and Expertise (2×PB) in Nature and Survival.",
        "summary_fa": "کسب مهارت و Expertise روی Nature و Survival."
      },
      {
        "id": "rog-sc-mob",
        "name": "Superior Mobility",
        "name_fa": "تحرک برتر",
        "level_unlocked": 9,
        "yadollah_page": 209,
        "action_type": "passive",
        "summary": "Walking speed (and any climb/swim speed) increases by +10 ft.",
        "summary_fa": "+۱۰ فوت افزایش دائمی سرعت راه رفتن (و شنا/بالارفتن در صورت وجود)."
      },
      {
        "id": "rog-sc-ambush",
        "name": "Ambush Master",
        "name_fa": "استاد کمین",
        "level_unlocked": 13,
        "yadollah_page": 209,
        "action_type": "passive",
        "summary": "Advantage on Initiative; first foe hit on round 1 grants allies Adv against it until round 2.",
        "summary_fa": "Adv در Initiative و دادن Adv به یاران روی اولین هدف دور اول."
      },
      {
        "id": "rog-sc-sudden",
        "name": "Sudden Strike",
        "name_fa": "ضربه ناگهانی",
        "level_unlocked": 17,
        "yadollah_page": 209,
        "action_type": "bonus",
        "summary": "After Attack action, make 1 Bonus Action attack (eligible for 2nd Sneak Attack on a different target).",
        "summary_fa": "۱ حمله اضافه با بونس اکشن (قابل ترکیب با دومین Sneak Attack روی هدف دیگر)."
      }
    ],
    "Swashbuckler": [
      {
        "id": "rog-sw-footwork",
        "name": "Fancy Footwork",
        "name_fa": "پایکوبی ماهرانه",
        "level_unlocked": 3,
        "yadollah_page": 210,
        "action_type": "passive",
        "summary": "Melee targets you attack cannot make Opportunity Attacks against you for the rest of your turn.",
        "summary_fa": "دشمنانی که به آن‌ها حمله نزدیک کنید تا پایان نوبت نمی‌توانند AoO بزنند."
      },
      {
        "id": "rog-sw-audacity",
        "name": "Rakish Audacity",
        "name_fa": "جسارت ماجراجویانه",
        "level_unlocked": 3,
        "yadollah_page": 210,
        "action_type": "passive",
        "summary": "Add CHA mod to Initiative; qualify for Sneak Attack in 1-on-1 melee (no Adv needed).",
        "summary_fa": "افزودن CHA به Initiative و Sneak Attack در دوئل تک‌به‌تک بدون نیاز به Adv."
      },
      {
        "id": "rog-sw-panache",
        "name": "Panache",
        "name_fa": "جذبه",
        "level_unlocked": 9,
        "yadollah_page": 210,
        "action_type": "action",
        "summary": "Persuasion vs Insight: force foe Disadv attacking others (or Charm non-hostiles) for 1 min.",
        "summary_fa": "Persuasion مقابل Insight برای دوئل اجباری یا Charm هدف غیرمتخاصم."
      },
      {
        "id": "rog-sw-maneuver",
        "name": "Elegant Maneuver",
        "name_fa": "مانور برازنده",
        "level_unlocked": 13,
        "yadollah_page": 210,
        "action_type": "bonus",
        "summary": "Bonus Action grants Advantage on your next Acrobatics or Athletics check this turn.",
        "summary_fa": "بونس اکشن برای گرفتن Advantage روی چک Acrobatics یا Athletics بعدی."
      },
      {
        "id": "rog-sw-duelist",
        "name": "Master Duelist",
        "name_fa": "استاد دوئل",
        "level_unlocked": 17,
        "yadollah_page": 210,
        "action_type": "special",
        "summary": "1/SR or LR reroll a missed attack with Advantage. (PDF p.210 typo prints 'Sudden Strike'.)",
        "summary_fa": "۱ بار در استراحت کوتاه/بلند، ریختن مجدد یک حمله خطارفته با Advantage."
      }
    ],
    "Thief": [
      {
        "id": "rog-th-hands",
        "name": "Fast Hands",
        "name_fa": "دستان سریع",
        "level_unlocked": 3,
        "yadollah_page": 211,
        "action_type": "bonus",
        "summary": "Use Cunning Action Bonus Action for Sleight of Hand, Thieves' Tools, or Use an Object.",
        "summary_fa": "انجام Sleight of Hand، Thieves' Tools یا Use an Object با بونس اکشن."
      },
      {
        "id": "rog-th-climb",
        "name": "Second-Story Work",
        "name_fa": "کار در طبقات بالا",
        "level_unlocked": 3,
        "yadollah_page": 211,
        "action_type": "passive",
        "summary": "Climbing costs no extra movement; add DEX mod to running jump distance.",
        "summary_fa": "بالارفتن بدون هزینه حرکت اضافه و افزودن DEX به پرش با دورخیز."
      },
      {
        "id": "rog-th-sneak",
        "name": "Supreme Sneak",
        "name_fa": "مخفی‌کاری برتر",
        "level_unlocked": 9,
        "yadollah_page": 211,
        "action_type": "passive",
        "summary": "Advantage on Stealth checks if you move <= half your speed this turn.",
        "summary_fa": "Adv در Stealth اگر بیش از نصف سرعت حرکت نکنید."
      },
      {
        "id": "rog-th-umd",
        "name": "Use Magic Device",
        "name_fa": "استفاده از اشیاء جادویی",
        "level_unlocked": 13,
        "yadollah_page": 211,
        "action_type": "passive",
        "summary": "Ignore all class, race, and level requirements when using magic items.",
        "summary_fa": "نادیده گرفتن پیش‌نیازهای کلاس، نژاد و لول برای اشیاء جادویی."
      },
      {
        "id": "rog-th-reflex",
        "name": "Thief’s Reflexes",
        "name_fa": "رفلکس دزد",
        "level_unlocked": 17,
        "yadollah_page": 211,
        "action_type": "passive",
        "summary": "Take two turns during the first round of combat (2nd turn at Initiative - 10).",
        "summary_fa": "داشتن ۲ نوبت در دور اول مبارزه (نوبت دوم روی Initiative - 10)."
      }
    ]
  },
  "Sorcerer": {
    "Divine Soul": [
      {
        "id": "src-ds-magic",
        "name": "Divine Magic",
        "name_fa": "جادوی الهی",
        "level_unlocked": 1,
        "yadollah_page": 218,
        "action_type": "passive",
        "summary": "Access the full Cleric spell list + 1 alignment-based bonus spell (always known).",
        "summary_fa": "دسترسی به تمام لیست اسپل کلریک + ۱ اسپل هدیه دائمی بر اساس گرایش."
      },
      {
        "id": "src-ds-favored",
        "name": "Favored by the Gods",
        "name_fa": "محبوب خدایان",
        "level_unlocked": 1,
        "yadollah_page": 218,
        "action_type": "special",
        "summary": "1/SR or LR add +2d4 to a failed saving throw or missed attack roll.",
        "summary_fa": "۱ بار در استراحت کوتاه/بلند، افزودن +2d4 به یک Save یا حمله ناموفق.",
        "roll_config": {
          "kind": "check",
          "dice": "2d4",
          "label": "Favored by the Gods"
        }
      },
      {
        "id": "src-ds-empowered",
        "name": "Empowered Healing",
        "name_fa": "درمان تقویت‌شده",
        "level_unlocked": 6,
        "yadollah_page": 218,
        "action_type": "special",
        "summary": "Spend 1 Sorcery Point to reroll any number of healing dice within 5 ft.",
        "summary_fa": "خرج ۱ Sorcery Point برای ری‌رول تاس‌های درمان در ۵ فوتی."
      },
      {
        "id": "src-ds-wings",
        "name": "Otherworldly Wings",
        "name_fa": "بال‌های آسمانی",
        "level_unlocked": 14,
        "yadollah_page": 219,
        "action_type": "bonus",
        "summary": "Manifest spectral wings granting 30-ft. flying speed (toggle BA).",
        "summary_fa": "ظاهرکردن بال‌های معنوی با سرعت پرواز ۳۰ فوت."
      },
      {
        "id": "src-ds-recovery",
        "name": "Unearthly Recovery",
        "name_fa": "بازیابی ماورایی",
        "level_unlocked": 18,
        "yadollah_page": 219,
        "action_type": "bonus",
        "summary": "1/LR when below half HP, regain HP equal to half your Max HP.",
        "summary_fa": "۱/استراحت بلند زیر نصف جان، بازیابی نصف Max HP."
      }
    ],
    "Draconic Bloodline": [
      {
        "id": "src-dr-anc",
        "name": "Dragon Ancestor",
        "name_fa": "جد اژدهایی",
        "level_unlocked": 1,
        "yadollah_page": 219,
        "action_type": "passive",
        "summary": "Choose draconic element/ancestry; speak Draconic; double PB on CHA checks vs dragons.",
        "summary_fa": "انتخاب رنگ/عنصر اژدها، زبان Draconic و PB دو برابر در تعامل با اژدها."
      },
      {
        "id": "src-dr-res",
        "name": "Draconic Resilience",
        "name_fa": "پایداری اژدهایی",
        "level_unlocked": 1,
        "yadollah_page": 219,
        "action_type": "passive",
        "summary": "+1 Max HP per Sorcerer level; unarmored AC = 13 + DEX mod.",
        "summary_fa": "+۱ به Max HP به‌ازای هر لول سورسرر؛ AC بدون زره برابر 13 + DEX."
      },
      {
        "id": "src-dr-aff",
        "name": "Elemental Affinity",
        "name_fa": "انس عنصری",
        "level_unlocked": 6,
        "yadollah_page": 219,
        "action_type": "passive",
        "summary": "Add CHA mod to 1 damage roll of ancestry-type spells; spend 1 SP for 1 hr Resistance to it.",
        "summary_fa": "افزودن CHA به ۱ تاس آسیب اسپل هم‌عنصر + خرج ۱ SP برای ۱ ساعت مقاومت."
      },
      {
        "id": "src-dr-wings",
        "name": "Dragon Wings",
        "name_fa": "بال‌های اژدها",
        "level_unlocked": 14,
        "yadollah_page": 219,
        "action_type": "bonus",
        "summary": "Sprout dragon wings granting fly speed equal to walking speed (toggle BA).",
        "summary_fa": "بال‌های اژدها با سرعت پرواز برابر سرعت راه رفتن."
      },
      {
        "id": "src-dr-pres",
        "name": "Draconic Presence",
        "name_fa": "حضور اژدهایی",
        "level_unlocked": 18,
        "yadollah_page": 220,
        "action_type": "action",
        "summary": "Spend 5 SP: 60-ft. aura (1 min, Conc) forces WIS save or Charmed/Frightened.",
        "summary_fa": "خرج ۵ SP برای هاله ۶۰ فوتی ترس یا افسون (WIS Save)."
      }
    ],
    "Shadow Magic": [
      {
        "id": "src-sh-eyes",
        "name": "Eyes of the Dark",
        "name_fa": "چشمان تاریکی",
        "level_unlocked": 1,
        "yadollah_page": 220,
        "action_type": "passive",
        "summary": "120-ft. Darkvision; at L3 learn Darkness (spend 2 SP to cast and see right through it).",
        "summary_fa": "Darkvision ۱۲۰ فوتی؛ در لول ۳ اسپل Darkness (با ۲ SP دید کامل درون آن)."
      },
      {
        "id": "src-sh-grave",
        "name": "Strength of the Grave",
        "name_fa": "قدرت گور",
        "level_unlocked": 1,
        "yadollah_page": 220,
        "action_type": "special",
        "summary": "1/LR when reduced to 0 HP (non-radiant/crit), CHA save (DC 5 + dmg) to drop to 1 HP instead.",
        "summary_fa": "۱/استراحت بلند هنگام ۰ HP، CHA Save (DC 5+دمیج) برای ماندن روی ۱ HP."
      },
      {
        "id": "src-sh-hound",
        "name": "Hound of Ill Omen",
        "name_fa": "سگ بدیمن",
        "level_unlocked": 6,
        "yadollah_page": 220,
        "action_type": "bonus",
        "summary": "Spend 3 SP to summon a shadow hound targeting 1 foe (Disadv vs your spells within 5 ft.).",
        "summary_fa": "خرج ۳ SP برای احضار سگ سایه (Disadv هدف روی Save اسپل‌های شما)."
      },
      {
        "id": "src-sh-walk",
        "name": "Shadow Walk",
        "name_fa": "گام سایه",
        "level_unlocked": 14,
        "yadollah_page": 221,
        "action_type": "bonus",
        "summary": "Bonus Action teleport up to 120 ft. between dim light or darkness.",
        "summary_fa": "تلپورت تا ۱۲۰ فوت با بونس اکشن بین سایه‌ها."
      },
      {
        "id": "src-sh-umbral",
        "name": "Umbral Form",
        "name_fa": "شکل سایه‌ای",
        "level_unlocked": 18,
        "yadollah_page": 221,
        "action_type": "bonus",
        "summary": "Spend 6 SP for 1 min: Resistance to all except Force/Radiant and pass through solid objects.",
        "summary_fa": "خرج ۶ SP برای ۱ دقیقه مقاومت به همه آسیب‌ها جز Force/Radiant و عبور از موانع."
      }
    ],
    "Storm Sorcery": [
      {
        "id": "src-st-speaker",
        "name": "Wind Speaker",
        "name_fa": "سخن‌گوی باد",
        "level_unlocked": 1,
        "yadollah_page": 221,
        "action_type": "passive",
        "summary": "Speak, read, and write Primordial (Aquan, Auran, Ignan, Terran).",
        "summary_fa": "دانستن زبان Primordial و گویش‌های عنصری."
      },
      {
        "id": "src-st-tempest",
        "name": "Tempestuous Magic",
        "name_fa": "جادوی طوفانی",
        "level_unlocked": 1,
        "yadollah_page": 221,
        "action_type": "bonus",
        "summary": "Fly up to 10 ft. without AoO right before or after casting a 1st+ level spell.",
        "summary_fa": "پرواز ۱۰ فوتی بدون AoO بلافاصله قبل/بعد از اسپل سطح ۱+."
      },
      {
        "id": "src-st-heart",
        "name": "Heart of the Storm",
        "name_fa": "قلب طوفان",
        "level_unlocked": 6,
        "yadollah_page": 221,
        "action_type": "passive",
        "summary": "Resistance to Lightning & Thunder; casting 1st+ L/T spell deals half Sorcerer Lvl L/T dmg in 10 ft.",
        "summary_fa": "مقاومت Lightning/Thunder + آسیب شعاع ۱۰ فوتی برابر نصف لول سورسرر."
      },
      {
        "id": "src-st-guide",
        "name": "Storm Guide",
        "name_fa": "راهنمای طوفان",
        "level_unlocked": 6,
        "yadollah_page": 222,
        "action_type": "action",
        "summary": "Calm rain in 20 ft. or redirect wind in 100 ft. (Bonus Action).",
        "summary_fa": "آرام‌کردن باران در ۲۰ فوتی یا تغییر جهت باد در ۱۰۰ فوتی."
      },
      {
        "id": "src-st-fury",
        "name": "Storm’s Fury",
        "name_fa": "خشم طوفان",
        "level_unlocked": 14,
        "yadollah_page": 222,
        "action_type": "reaction",
        "summary": "When hit in melee: deal Sorcerer Lvl Lightning dmg and STR save or push 20 ft.",
        "summary_fa": "ری‌اکشن پس از ضربه نزدیک: لول سورسرر آسیب Lightning + پرتاب ۲۰ فوتی (STR Save)."
      },
      {
        "id": "src-st-soul",
        "name": "Wind Soul",
        "name_fa": "روح باد",
        "level_unlocked": 18,
        "yadollah_page": 222,
        "action_type": "passive",
        "summary": "Immunity to Lightning & Thunder; 60-ft. fly speed (share 30 ft. fly with 3+CHA allies for 1 hr).",
        "summary_fa": "مصونیت Lightning/Thunder و سرعت پرواز ۶۰ فوت."
      }
    ],
    "Wild Magic": [
      {
        "id": "src-wm-surge",
        "name": "Wild Magic Surge",
        "name_fa": "خیزش جادوی وحشی",
        "level_unlocked": 1,
        "yadollah_page": 222,
        "action_type": "passive",
        "summary": "DM may roll d20 after 1st+ Sorcerer spell; on 1, roll d100 on the Wild Magic Surge table.",
        "summary_fa": "پس از اسپل ۱+، امکان ریختن d20 و اجرای جدول d100 جادوی وحشی روی ۱.",
        "roll_config": {
          "kind": "check",
          "dice": "1d100",
          "label": "Wild Magic Surge"
        }
      },
      {
        "id": "src-wm-tides",
        "name": "Tides of Chaos",
        "name_fa": "امواج هرج‌ومرج",
        "level_unlocked": 1,
        "yadollah_page": 224,
        "action_type": "special",
        "summary": "Gain Advantage on 1 attack, ability check, or saving throw (1/LR or DM-triggered Surge).",
        "summary_fa": "گرفتن Advantage روی ۱ حمله/چک/Save (بازگردانی با استراحت بلند یا Surge)."
      },
      {
        "id": "src-wm-bend",
        "name": "Bend Luck",
        "name_fa": "خم کردن شانس",
        "level_unlocked": 6,
        "yadollah_page": 224,
        "action_type": "reaction",
        "summary": "Spend 2 SP to add or subtract 1d4 from another creature's attack, check, or save. (PDF p.224 typo prints 'Elemental Affinity'.)",
        "summary_fa": "خرج ۲ SP با ری‌اکشن برای ±1d4 روی تاس حمله، چک یا Save دیگران.",
        "uses_key": "sorcery_points",
        "roll_config": {
          "kind": "check",
          "dice": "1d4",
          "label": "Bend Luck",
          "resource_key": "sorcery_points",
          "resource_cost": 2
        }
      },
      {
        "id": "src-wm-control",
        "name": "Controlled Chaos",
        "name_fa": "هرج‌ومرج مهارشده",
        "level_unlocked": 14,
        "yadollah_page": 224,
        "action_type": "passive",
        "summary": "Roll twice on the Wild Magic Surge table and choose either result.",
        "summary_fa": "روی جدول Wild Magic دو بار d100 بریزید و نتیجه دلخواه را بردارید."
      },
      {
        "id": "src-wm-bombard",
        "name": "Spell Bombardment",
        "name_fa": "بمباران جادویی",
        "level_unlocked": 18,
        "yadollah_page": 224,
        "action_type": "passive",
        "summary": "1/turn when rolling max value on a spell damage die, roll and add that die again. (PDF p.224 typo prints 'Draconic Presence'.)",
        "summary_fa": "۱/نوبت وقتی تاس دمیج اسپل ماکسیمم آمد، یک بار دیگر همان تاس را بریزید و جمع کنید."
      }
    ]
  },
  "Warlock": {
    "The Archfey": [
      {
        "id": "wlk-af-pres",
        "name": "Fey Presence",
        "name_fa": "حضور پری",
        "level_unlocked": 1,
        "yadollah_page": 231,
        "action_type": "action",
        "summary": "1/SR or LR, 10-ft. cube: WIS save vs Spell DC or Charmed/Frightened until end of your next turn.",
        "summary_fa": "۱ بار در استراحت کوتاه/بلند، مکعب ۱۰ فوتی: WIS Save یا Charmed/Frightened تا پایان نوبت بعدی.",
        "roll_config": {
          "kind": "save",
          "save_ability": "WIS",
          "dc": "spell_dc",
          "label": "Fey Presence"
        }
      },
      {
        "id": "wlk-af-esc",
        "name": "Misty Escape",
        "name_fa": "گریز مه‌آلود",
        "level_unlocked": 6,
        "yadollah_page": 231,
        "action_type": "reaction",
        "summary": "1/SR or LR when damaged, vanish Invisible and teleport up to 60 ft. until next turn.",
        "summary_fa": "۱ بار در استراحت پس از آسیب: نامرئی شدن و تلپورت تا ۶۰ فوت با ری‌اکشن."
      },
      {
        "id": "wlk-af-def",
        "name": "Beguiling Defenses",
        "name_fa": "دفاع فریبنده",
        "level_unlocked": 10,
        "yadollah_page": 231,
        "action_type": "reaction",
        "summary": "Immune to Charmed; Reaction reflects a charm effect back onto its caster (WIS save).",
        "summary_fa": "مصونیت به Charmed و امکان بازگرداندن افسون به جادوگر مهاجم."
      },
      {
        "id": "wlk-af-delirium",
        "name": "Dark Delirium",
        "name_fa": "هذیان تاریک",
        "level_unlocked": 14,
        "yadollah_page": 231,
        "action_type": "action",
        "summary": "1/SR or LR, 60 ft.: WIS save or Charmed/Frightened in illusory realm (1 min, Conc).",
        "summary_fa": "۱ بار در استراحت: WIS Save یا گیر افتادن هدف در توهم تاریک تا ۱ دقیقه."
      }
    ],
    "The Celestial": [
      {
        "id": "wlk-ce-cant",
        "name": "Bonus Cantrips",
        "name_fa": "کنتریپ‌های هدیه",
        "level_unlocked": 1,
        "yadollah_page": 232,
        "action_type": "passive",
        "summary": "Learn Light and Sacred Flame cantrips (don't count against cantrips known).",
        "summary_fa": "یادگیری رایگان کنتریپ‌های Light و Sacred Flame."
      },
      {
        "id": "wlk-ce-heal",
        "name": "Healing Light",
        "name_fa": "نور شفابخش",
        "level_unlocked": 1,
        "yadollah_page": 232,
        "action_type": "bonus",
        "summary": "Pool = (1 + Warlock Lvl) d6s (LR); spend up to CHA mod d6s to heal within 60 ft.",
        "summary_fa": "استخر d6 برابر ۱ + لول وارلاک (استراحت بلند) برای درمان تا ۶۰ فوت با بونس اکشن.",
        "uses_key": "healing_light",
        "roll_config": {
          "kind": "heal",
          "dice": "1d6",
          "label": "Healing Light",
          "resource_key": "healing_light",
          "resource_cost": 1
        }
      },
      {
        "id": "wlk-ce-soul",
        "name": "Radiant Soul",
        "name_fa": "روح تابناک",
        "level_unlocked": 6,
        "yadollah_page": 232,
        "action_type": "passive",
        "summary": "Resistance to Radiant; add CHA mod to 1 Radiant or Fire damage roll per spell.",
        "summary_fa": "مقاومت به Radiant و افزودن مادیفایر CHA به ۱ تاس دمیج Radiant/Fire."
      },
      {
        "id": "wlk-ce-res",
        "name": "Celestial Resilience",
        "name_fa": "پایداری آسمانی",
        "level_unlocked": 10,
        "yadollah_page": 232,
        "action_type": "passive",
        "summary": "End of SR/LR: gain Warlock Lvl + CHA Temp HP; up to 5 allies gain floor(Lvl/2) + CHA.",
        "summary_fa": "پایان استراحت کوتاه/بلند: جان موقت برابر لول + CHA (و نصف لول + CHA برای تا ۵ یار)."
      },
      {
        "id": "wlk-ce-veng",
        "name": "Searing Vengeance",
        "name_fa": "انتقام سوزان",
        "level_unlocked": 14,
        "yadollah_page": 232,
        "action_type": "special",
        "summary": "1/LR when making a death save, jump up at half Max HP and deal 2d8+CHA Radiant + Blind in 30 ft.",
        "summary_fa": "۱/استراحت بلند روی Death Save، بلند شدن با نصف HP و انفجار 2d8+CHA Radiant + کوری در ۳۰ فوتی."
      }
    ],
    "The Fiend": [
      {
        "id": "wlk-fi-bless",
        "name": "Dark One’s Blessing",
        "name_fa": "برکت تاریک",
        "level_unlocked": 1,
        "yadollah_page": 233,
        "action_type": "passive",
        "summary": "Reducing a hostile creature to 0 HP grants Temp HP = CHA mod + Warlock Lvl (min 1).",
        "summary_fa": "کشتن دشمن جان موقت برابر مادیفایر CHA + لول وارلاک (حداقل ۱) می‌دهد."
      },
      {
        "id": "wlk-fi-luck",
        "name": "Dark One’s Own Luck",
        "name_fa": "شانس شیطانی",
        "level_unlocked": 6,
        "yadollah_page": 233,
        "action_type": "special",
        "summary": "1/SR or LR add +1d10 to one ability check or saving throw after seeing the roll.",
        "summary_fa": "۱ بار در استراحت کوتاه/بلند، افزودن +1d10 به یک چک یا Save.",
        "roll_config": {
          "kind": "check",
          "dice": "1d10",
          "label": "Dark One's Own Luck"
        }
      },
      {
        "id": "wlk-fi-res",
        "name": "Fiendish Resilience",
        "name_fa": "مقاومت شیطانی",
        "level_unlocked": 10,
        "yadollah_page": 233,
        "action_type": "passive",
        "summary": "After SR/LR choose 1 damage type to resist (ignored by magical/silvered weapons).",
        "summary_fa": "پس از استراحت کوتاه/بلند یک نوع آسیب را برای مقاومت انتخاب کنید."
      },
      {
        "id": "wlk-fi-hurl",
        "name": "Hurl Through Hell",
        "name_fa": "پرتاب به دوزخ",
        "level_unlocked": 14,
        "yadollah_page": 233,
        "action_type": "special",
        "summary": "1/LR on hit, vanish target through the Lower Planes; returns taking 10d10 Psychic (non-fiends).",
        "summary_fa": "۱/استراحت بلند در اصابت: تبعید لحظه‌ای به دوزخ و بازگشت با 10d10 آسیب Psychic.",
        "roll_config": {
          "kind": "damage",
          "dice": "10d10",
          "damage_type": "Psychic",
          "label": "Hurl Through Hell"
        }
      }
    ],
    "The Great Old One": [
      {
        "id": "wlk-go-mind",
        "name": "Awakened Mind",
        "name_fa": "ذهن بیدار",
        "level_unlocked": 1,
        "yadollah_page": 234,
        "action_type": "passive",
        "summary": "Telepathically speak to any creature within 30 ft. (no shared language needed).",
        "summary_fa": "گفت‌وگوی ذهنی یک‌طرفه تا ۳۰ فوت بدون نیاز به زبان مشترک."
      },
      {
        "id": "wlk-go-ward",
        "name": "Entropic Ward",
        "name_fa": "محافظ آنتروپیک",
        "level_unlocked": 6,
        "yadollah_page": 234,
        "action_type": "reaction",
        "summary": "1/SR or LR impose Disadv on an attack vs you; if it misses, Adv on your next attack vs it.",
        "summary_fa": "۱ بار در استراحت، Disadv روی حمله دشمن و گرفتن Adv حمله بعدی در صورت خطا."
      },
      {
        "id": "wlk-go-shield",
        "name": "Thought Shield",
        "name_fa": "سپر اندیشه",
        "level_unlocked": 10,
        "yadollah_page": 234,
        "action_type": "passive",
        "summary": "Thoughts can't be read; Resistance to Psychic damage and reflect equal Psychic back.",
        "summary_fa": "ضد خواندن فکر، مقاومت به Psychic و بازتاب آسیب Psychic به مهاجم."
      },
      {
        "id": "wlk-go-thrall",
        "name": "Create Thrall",
        "name_fa": "ساخت برده ذهنی",
        "level_unlocked": 14,
        "yadollah_page": 234,
        "action_type": "action",
        "summary": "Touch an Incapacitated Humanoid to Charm it indefinitely (telepathy on same plane).",
        "summary_fa": "لمس Humanoid ناتوان برای Charmed کردن دائمی و ارتباط ذهنی."
      }
    ],
    "The Hexblade": [
      {
        "id": "wlk-hb-curse",
        "name": "Hexblade’s Curse",
        "name_fa": "نفرین تیغ سیاه",
        "level_unlocked": 1,
        "yadollah_page": 235,
        "action_type": "bonus",
        "summary": "1/SR or LR (30 ft., 1 min): +PB dmg, crit on 19–20, and heal Warlock Lvl + CHA if target dies.",
        "summary_fa": "۱ بار در استراحت: +PB به دمیج، کریتیکال روی ۱۹–۲۰، و شفا در مرگ هدف.",
        "uses_key": "hexblades_curse"
      },
      {
        "id": "wlk-hb-war",
        "name": "Hex Warrior",
        "name_fa": "جنگجوی هگز",
        "level_unlocked": 1,
        "yadollah_page": 235,
        "action_type": "passive",
        "summary": "Medium Armor, Shields, and Martial Weapons; use CHA mod for 1 chosen weapon (or Pact Blade).",
        "summary_fa": "مهارت در زره متوسط/سپر/Martial و استفاده از CHA به‌جای STR/DEX روی سلاح پیمان."
      },
      {
        "id": "wlk-hb-spec",
        "name": "Accursed Specter",
        "name_fa": "شبح نفرین‌شده",
        "level_unlocked": 6,
        "yadollah_page": 235,
        "action_type": "special",
        "summary": "1/LR raise a slain Humanoid as a Specter ally (+half Warlock Lvl Temp HP, +CHA atk).",
        "summary_fa": "۱/استراحت بلند، احضار روح دشمن کشته شده به‌عنوان یار Specter."
      },
      {
        "id": "wlk-hb-armor",
        "name": "Armor of Hexes",
        "name_fa": "زره نفرین‌ها",
        "level_unlocked": 10,
        "yadollah_page": 235,
        "action_type": "reaction",
        "summary": "When cursed target hits you, roll d6; on 4+, the attack misses instead.",
        "summary_fa": "وقتی هدف نفرین‌شده ضربه زد، d6 بریزید؛ روی ۴+ حمله خطا می‌رود.",
        "roll_config": {
          "kind": "check",
          "dice": "1d6",
          "label": "Armor of Hexes"
        }
      },
      {
        "id": "wlk-hb-master",
        "name": "Master of Hexes",
        "name_fa": "ارباب نفرین‌ها",
        "level_unlocked": 14,
        "yadollah_page": 236,
        "action_type": "passive",
        "summary": "Transfer Hexblade's Curse to another foe in 30 ft. when target dies (no healing).",
        "summary_fa": "انتقال رایگان Hexblade's Curse به دشمن جدید پس از مرگ هدف قبلی."
      }
    ],
    "The Undying": [
      {
        "id": "wlk-ud-dead",
        "name": "Among the Dead",
        "name_fa": "میان مردگان",
        "level_unlocked": 1,
        "yadollah_page": 236,
        "action_type": "passive",
        "summary": "Learn Spare the Dying; Adv vs disease; Undead targeting you must pass WIS save (24h immune on save).",
        "summary_fa": "کنتریپ Spare the Dying، Adv مقابل بیماری و WIS Save برای Undeadهای مهاجم."
      },
      {
        "id": "wlk-ud-defy",
        "name": "Defy Death",
        "name_fa": "سرپیچی از مرگ",
        "level_unlocked": 6,
        "yadollah_page": 236,
        "action_type": "special",
        "summary": "1/LR regain 1d8 + CHA mod (min 1) HP when succeeding a death save or stabilizing a creature.",
        "summary_fa": "۱/استراحت بلند، بازیابی 1d8 + مادیفایر CHA جان (حداقل ۱) هنگام موفقیت در Death Save یا پایدار کردن.",
        "roll_config": {
          "kind": "heal",
          "dice": "1d8",
          "mod_formula": "cha_mod",
          "label": "Defy Death"
        }
      },
      {
        "id": "wlk-ud-nature",
        "name": "Undying Nature",
        "name_fa": "طبیعت نامیرا",
        "level_unlocked": 10,
        "yadollah_page": 236,
        "action_type": "passive",
        "summary": "Hold breath indefinitely; no need for food/water/sleep; age 1 year per 10 years.",
        "summary_fa": "حبس نفس نامحدود، بی‌نیازی از غذا/آب/خواب و پیری ۱۰ برابر کندتر."
      },
      {
        "id": "wlk-ud-life",
        "name": "Indestructible Life",
        "name_fa": "حیات نابودنشدنی",
        "level_unlocked": 14,
        "yadollah_page": 236,
        "action_type": "bonus",
        "summary": "1/SR or LR regain 1d8 + Warlock level HP and reattach severed body parts.",
        "summary_fa": "۱ بار در استراحت کوتاه/بلند، بازیابی 1d8 + لول وارلاک HP و پیوند اندام.",
        "roll_config": {
          "kind": "heal",
          "dice": "1d8",
          "mod_formula": "class_level:Warlock",
          "label": "Indestructible Life"
        }
      }
    ]
  },
  "Wizard": {
    "Abjuration": [
      {
        "id": "wiz-abj-savant",
        "name": "Abjuration Savant",
        "name_fa": "دانش محافظت",
        "level_unlocked": 2,
        "yadollah_page": 247,
        "action_type": "passive",
        "summary": "Half gold and time to copy Abjuration spells into your spellbook.",
        "summary_fa": "نصف هزینه و زمان برای کپی اسپل‌های Abjuration."
      },
      {
        "id": "wiz-abj-ward",
        "name": "Arcane Ward",
        "name_fa": "سپر آرکان",
        "level_unlocked": 2,
        "yadollah_page": 247,
        "action_type": "passive",
        "summary": "1st+ Abjuration cast creates a ward (HP = 2×Wizard Lvl + INT mod) absorbing damage first.",
        "summary_fa": "اجرای اسپل Abjuration سپری با HP برابر ۲×لول + INT می‌سازد که آسیب را جذب می‌کند."
      },
      {
        "id": "wiz-abj-proj",
        "name": "Projected Ward",
        "name_fa": "سپر فرافکنی‌شده",
        "level_unlocked": 6,
        "yadollah_page": 248,
        "action_type": "reaction",
        "summary": "Use Arcane Ward to absorb damage dealt to an ally within 30 ft.",
        "summary_fa": "جذب آسیب یک یار ۳۰ فوتی با سپر Arcane Ward."
      },
      {
        "id": "wiz-abj-imp",
        "name": "Improved Abjuration",
        "name_fa": "محافظت ارتقایافته",
        "level_unlocked": 10,
        "yadollah_page": 248,
        "action_type": "passive",
        "summary": "Add PB to ability checks made with Abjuration spells (Counterspell, Dispel Magic).",
        "summary_fa": "افزودن PB به چک‌های Counterspell و Dispel Magic."
      },
      {
        "id": "wiz-abj-res",
        "name": "Spell Resistance",
        "name_fa": "مقاومت در برابر جادو",
        "level_unlocked": 14,
        "yadollah_page": 248,
        "action_type": "passive",
        "summary": "Advantage on saves vs spells and Resistance to spell damage.",
        "summary_fa": "Advantage در Save مقابل اسپل و مقاومت در برابر دمیج جادوها."
      }
    ],
    "Bladesinging": [
      {
        "id": "wiz-bl-train",
        "name": "Training in War and Song",
        "name_fa": "آموزش جنگ و آواز",
        "level_unlocked": 2,
        "yadollah_page": 248,
        "action_type": "passive",
        "summary": "Gain Light Armor, 1 one-handed melee weapon, and Performance proficiency.",
        "summary_fa": "مهارت در زره سبک، ۱ سلاح نزدیک‌زن یک‌دستی و Performance."
      },
      {
        "id": "wiz-bl-song",
        "name": "Bladesong",
        "name_fa": "آواز تیغه",
        "level_unlocked": 2,
        "yadollah_page": 248,
        "action_type": "bonus",
        "summary": "PB uses/LR (1 min, no medium/heavy armor or shield): +INT AC, +10 ft. speed, Adv Acrobatics, +INT Conc saves.",
        "summary_fa": "PB بار در استراحت بلند: +INT به AC و Concentration، +۱۰ فوت سرعت و Adv در Acrobatics."
      },
      {
        "id": "wiz-bl-extra",
        "name": "Extra Attack",
        "name_fa": "حمله اضافه",
        "level_unlocked": 6,
        "yadollah_page": 249,
        "action_type": "passive",
        "summary": "Attack twice with Attack action; replace 1 attack with a cantrip.",
        "summary_fa": "۲ حمله در اکشن Attack با امکان جایگزینی یکی با کنتریپ."
      },
      {
        "id": "wiz-bl-def",
        "name": "Song of Defense",
        "name_fa": "آواز دفاع",
        "level_unlocked": 10,
        "yadollah_page": 249,
        "action_type": "reaction",
        "summary": "During Bladesong, spend a spell slot to reduce incoming damage by 5 × slot level.",
        "summary_fa": "در Bladesong با ری‌اکشن و خرج اسلات، آسیب را ۵ × سطح اسلات کم کنید."
      },
      {
        "id": "wiz-bl-vic",
        "name": "Song of Victory",
        "name_fa": "آواز پیروزی",
        "level_unlocked": 14,
        "yadollah_page": 249,
        "action_type": "passive",
        "summary": "During Bladesong, add INT mod to melee weapon damage rolls.",
        "summary_fa": "در Bladesong مادیفایر INT به دمیج سلاح نزدیک‌زن اضافه می‌شود."
      }
    ],
    "Chronurgy": [
      {
        "id": "wiz-ch-shift",
        "name": "Chronal Shift",
        "name_fa": "جابه‌جایی زمان",
        "level_unlocked": 2,
        "yadollah_page": 249,
        "action_type": "reaction",
        "summary": "2/LR force a reroll of an attack, check, or save within 30 ft. after seeing the roll.",
        "summary_fa": "۲/استراحت بلند مجبورکردن موجود ۳۰ فوتی به ری‌رول حمله، چک یا Save."
      },
      {
        "id": "wiz-ch-aware",
        "name": "Temporal Awareness",
        "name_fa": "آگاهی زمانی",
        "level_unlocked": 2,
        "yadollah_page": 249,
        "action_type": "passive",
        "summary": "Add your INT mod to your Initiative rolls.",
        "summary_fa": "افزودن مادیفایر INT به تاس Initiative."
      },
      {
        "id": "wiz-ch-stasis",
        "name": "Momentary Stasis",
        "name_fa": "ایستایی لحظه‌ای",
        "level_unlocked": 6,
        "yadollah_page": 249,
        "action_type": "action",
        "summary": "INT mod/LR: CON save or Incapacitated/speed 0 in force field until end of next turn.",
        "summary_fa": "INT بار در استراحت بلند: CON Save یا توقف کامل هدف تا پایان نوبت بعدی."
      },
      {
        "id": "wiz-ch-abey",
        "name": "Arcane Abeyance",
        "name_fa": "تعلیق آرکان",
        "level_unlocked": 10,
        "yadollah_page": 249,
        "action_type": "special",
        "summary": "1/SR or LR store a 4th-level or lower spell inside a bead for 1 hour (usable by anyone).",
        "summary_fa": "ذخیره یک اسپل سطح ۴ یا پایین‌تر در مهره برای ۱ ساعت."
      },
      {
        "id": "wiz-ch-future",
        "name": "Convergent Future",
        "name_fa": "آینده همگرا",
        "level_unlocked": 14,
        "yadollah_page": 250,
        "action_type": "reaction",
        "summary": "Force a d20 roll in 60 ft. to succeed or fail (costs 1 Exhaustion level).",
        "summary_fa": "تحمیل موفقیت یا شکست قطعی روی یک تاس d20 در ۶۰ فوتی (۱ سطح خستگی)."
      }
    ],
    "Conjuration": [
      {
        "id": "wiz-cj-savant",
        "name": "Conjuration Savant",
        "name_fa": "دانش احضار",
        "level_unlocked": 2,
        "yadollah_page": 250,
        "action_type": "passive",
        "summary": "Half gold and time to copy Conjuration spells into your spellbook.",
        "summary_fa": "نصف هزینه و زمان برای کپی اسپل‌های Conjuration."
      },
      {
        "id": "wiz-cj-minor",
        "name": "Minor Conjuration",
        "name_fa": "احضار کوچک",
        "level_unlocked": 2,
        "yadollah_page": 250,
        "action_type": "action",
        "summary": "Conjure a nonmagical inanimate object (<=3 ft., <=10 lb.) for 1 hr.",
        "summary_fa": "ساخت یک شیء غیرجادویی کوچک (تا ۳ فوت و ۱۰ پوند) برای ۱ ساعت."
      },
      {
        "id": "wiz-cj-benign",
        "name": "Benign Transposition",
        "name_fa": "جابه‌جایی بی‌خطر",
        "level_unlocked": 6,
        "yadollah_page": 250,
        "action_type": "action",
        "summary": "1/LR (or recharge on Conjuration cast): teleport 30 ft. or swap places with an ally.",
        "summary_fa": "تلپورت ۳۰ فوتی یا جابه‌جایی مکان با یک یار."
      },
      {
        "id": "wiz-cj-focus",
        "name": "Focused Conjuration",
        "name_fa": "احضار متمرکز",
        "level_unlocked": 10,
        "yadollah_page": 250,
        "action_type": "passive",
        "summary": "Taking damage cannot break your Concentration on Conjuration spells.",
        "summary_fa": "آسیب خوردن تمرکز شما روی اسپل‌های Conjuration را نمی‌شکند."
      },
      {
        "id": "wiz-cj-durable",
        "name": "Durable Summons",
        "name_fa": "احضارهای بادوام",
        "level_unlocked": 14,
        "yadollah_page": 250,
        "action_type": "passive",
        "summary": "Creatures summoned by your Conjuration spells gain +30 Temp HP.",
        "summary_fa": "موجودات احضارشده با جادوی شما +۳۰ جان موقت می‌گیرند."
      }
    ],
    "Divination": [
      {
        "id": "wiz-dv-savant",
        "name": "Divination Savant",
        "name_fa": "دانش پیشگویی",
        "level_unlocked": 2,
        "yadollah_page": 251,
        "action_type": "passive",
        "summary": "Half gold and time to copy Divination spells into your spellbook.",
        "summary_fa": "نصف هزینه و زمان برای کپی اسپل‌های Divination."
      },
      {
        "id": "wiz-dv-portent",
        "name": "Portent",
        "name_fa": "نشانه سرنوشت",
        "level_unlocked": 2,
        "yadollah_page": 251,
        "action_type": "special",
        "summary": "End of Long Rest roll 2 d20s (3 at L14); swap any roll you see before outcome.",
        "summary_fa": "پایان استراحت بلند ۲ تاس d20 بریزید (۳ در لول ۱۴) و با هر تاس d20 جایگزین کنید."
      },
      {
        "id": "wiz-dv-expert",
        "name": "Expert Divination",
        "name_fa": "پیشگویی خبره",
        "level_unlocked": 6,
        "yadollah_page": 251,
        "action_type": "passive",
        "summary": "Casting a 2nd+ Divination spell recovers 1 expended lower-level slot (max 5th).",
        "summary_fa": "با اجرای اسپل Divination سطح ۲+، یک اسلات سطح پایین‌تر برمی‌گردد."
      },
      {
        "id": "wiz-dv-eye",
        "name": "The Third Eye",
        "name_fa": "چشم سوم",
        "level_unlocked": 10,
        "yadollah_page": 251,
        "action_type": "action",
        "summary": "1/SR or LR gain Darkvision 60 ft., Ethereal Sight, comprehension, or See Invisibility.",
        "summary_fa": "۱ بار در استراحت، یکی از Darkvision، Ethereal Sight، خواندن زبان یا See Invisibility."
      },
      {
        "id": "wiz-dv-greater",
        "name": "Greater Portent",
        "name_fa": "نشانه برتر",
        "level_unlocked": 14,
        "yadollah_page": 251,
        "action_type": "passive",
        "summary": "Roll 3 d20s instead of 2 with Portent each Long Rest.",
        "summary_fa": "ریختن ۳ تاس d20 به‌جای ۲ تاس برای Portent."
      }
    ],
    "Enchantment": [
      {
        "id": "wiz-en-savant",
        "name": "Enchantment Savant",
        "name_fa": "دانش افسون",
        "level_unlocked": 2,
        "yadollah_page": 251,
        "action_type": "passive",
        "summary": "Half gold and time to copy Enchantment spells into your spellbook.",
        "summary_fa": "نصف هزینه و زمان برای کپی اسپل‌های Enchantment."
      },
      {
        "id": "wiz-en-gaze",
        "name": "Hypnotic Gaze",
        "name_fa": "نگاه هیپنوتیزم",
        "level_unlocked": 2,
        "yadollah_page": 251,
        "action_type": "action",
        "summary": "Target within 5 ft. makes WIS save or is Charmed/Incapacitated/speed 0 (maintain Action).",
        "summary_fa": "هدف ۵ فوتی WIS Save می‌ریزد یا Charmed/Incapacitated/سرعت ۰ می‌شود."
      },
      {
        "id": "wiz-en-charm",
        "name": "Instinctive Charm",
        "name_fa": "افسون غریزی",
        "level_unlocked": 6,
        "yadollah_page": 252,
        "action_type": "reaction",
        "summary": "Force an attacker within 30 ft. to pass WIS save or attack the nearest other creature.",
        "summary_fa": "واداشتن مهاجم ۳۰ فوتی به WIS Save یا تغییر هدف به موجود نزدیک دیگر."
      },
      {
        "id": "wiz-en-split",
        "name": "Split Enchantment",
        "name_fa": "شکافتن افسون",
        "level_unlocked": 10,
        "yadollah_page": 252,
        "action_type": "passive",
        "summary": "Single-target 1st+ Enchantment spells may target a second creature.",
        "summary_fa": "اسپل‌های تک‌هدف Enchantment می‌توانند ۲ موجود را هدف بگیرند."
      },
      {
        "id": "wiz-en-alter",
        "name": "Alter Memories",
        "name_fa": "تغییر خاطرات",
        "level_unlocked": 14,
        "yadollah_page": 252,
        "action_type": "passive",
        "summary": "Charmed targets stay unaware of magic; erase up to 1+CHA hours of memory.",
        "summary_fa": "ناآگاهی هدف از افسون و پاک‌کردن خاطرات دوران افسون."
      }
    ],
    "Evocation": [
      {
        "id": "wiz-ev-savant",
        "name": "Evocation Savant",
        "name_fa": "دانش تخریب",
        "level_unlocked": 2,
        "yadollah_page": 252,
        "action_type": "passive",
        "summary": "Half gold and time to copy Evocation spells into your spellbook.",
        "summary_fa": "نصف هزینه و زمان برای کپی اسپل‌های Evocation."
      },
      {
        "id": "wiz-ev-sculpt",
        "name": "Sculpt Spells",
        "name_fa": "تراشیدن اسپل",
        "level_unlocked": 2,
        "yadollah_page": 252,
        "action_type": "passive",
        "summary": "Protect up to 1 + spell level allies from Evocation spells (auto-save, 0 dmg).",
        "summary_fa": "محافظت از ۱ + سطح اسپل یار در اسپل‌های Evocation (موفقیت خودکار و ۰ آسیب)."
      },
      {
        "id": "wiz-ev-potent",
        "name": "Potent Cantrip",
        "name_fa": "کنتریپ نیرومند",
        "level_unlocked": 6,
        "yadollah_page": 253,
        "action_type": "passive",
        "summary": "Targets succeeding a save against your damaging cantrip still take half damage.",
        "summary_fa": "اهداف موفق در Save مقابل کنتریپ‌های شما باز نصف دمیج می‌خورند."
      },
      {
        "id": "wiz-ev-emp",
        "name": "Empowered Evocation",
        "name_fa": "تخریب تقویت‌شده",
        "level_unlocked": 10,
        "yadollah_page": 253,
        "action_type": "passive",
        "summary": "Add your INT mod to one damage roll of any Wizard Evocation spell.",
        "summary_fa": "افزودن مادیفایر INT به ۱ تاس آسیب هر اسپل Evocation ویزارد."
      },
      {
        "id": "wiz-ev-over",
        "name": "Overchannel",
        "name_fa": "بیش‌بار",
        "level_unlocked": 14,
        "yadollah_page": 253,
        "action_type": "special",
        "summary": "Maximize damage of 1st-to-5th-level Wizard spells (1/LR safe; extra uses deal self Necrotic).",
        "summary_fa": "ماکسیمم کردن دمیج اسپل سطح ۱ تا ۵ (اولین بار بی‌ضرر)."
      }
    ],
    "Graviturgy": [
      {
        "id": "wiz-gv-density",
        "name": "Adjust Density",
        "name_fa": "تنظیم چگالی",
        "level_unlocked": 2,
        "yadollah_page": 253,
        "action_type": "action",
        "summary": "Halve (+10 ft., 2x jump, STR Disadv) or double (-10 ft., STR Adv) weight of target in 30 ft. (1 min, Conc).",
        "summary_fa": "نصف‌کردن یا دو برابر کردن وزن هدف در ۳۰ فوتی با اثر روی سرعت و STR."
      },
      {
        "id": "wiz-gv-well",
        "name": "Gravity Well",
        "name_fa": "چاه گرانش",
        "level_unlocked": 6,
        "yadollah_page": 253,
        "action_type": "passive",
        "summary": "Move a willing/affected spell target 5 ft. to an unoccupied space.",
        "summary_fa": "جابه‌جایی ۵ فوتی هدف اسپل به فضای خالی مجاور."
      },
      {
        "id": "wiz-gv-attract",
        "name": "Violent Attraction",
        "name_fa": "جذب خشن",
        "level_unlocked": 10,
        "yadollah_page": 253,
        "action_type": "reaction",
        "summary": "INT mod/LR: grant +1d10 dmg to an attack OR +2d10 fall dmg within 60 ft.",
        "summary_fa": "INT بار در استراحت بلند: +1d10 به حمله یا +2d10 به آسیب سقوط در ۶۰ فوتی."
      },
      {
        "id": "wiz-gv-horizon",
        "name": "Event Horizon",
        "name_fa": "افق رویداد",
        "level_unlocked": 14,
        "yadollah_page": 254,
        "action_type": "action",
        "summary": "1/LR (or 3rd+ slot): 30-ft. aura (1 min, Conc); foes STR save or 2d10 Force & speed 0.",
        "summary_fa": "هاله ۳۰ فوتی گرانش: STR Save یا 2d10 Force و سرعت ۰."
      }
    ],
    "Illusion": [
      {
        "id": "wiz-il-savant",
        "name": "Illusion Savant",
        "name_fa": "دانش توهم",
        "level_unlocked": 2,
        "yadollah_page": 254,
        "action_type": "passive",
        "summary": "Half gold and time to copy Illusion spells into your spellbook.",
        "summary_fa": "نصف هزینه و زمان برای کپی اسپل‌های Illusion."
      },
      {
        "id": "wiz-il-minor",
        "name": "Improved Minor Illusion",
        "name_fa": "توهم کوچک ارتقایافته",
        "level_unlocked": 2,
        "yadollah_page": 254,
        "action_type": "passive",
        "summary": "Learn Minor Illusion (or another Wizard cantrip); create both sound AND image simultaneously.",
        "summary_fa": "ساخت هم‌زمان تصویر و صدا با Minor Illusion."
      },
      {
        "id": "wiz-il-malleable",
        "name": "Malleable Illusions",
        "name_fa": "توهمات انعطاف‌پذیر",
        "level_unlocked": 6,
        "yadollah_page": 254,
        "action_type": "action",
        "summary": "Change the nature of an active Illusion spell you cast (1 min+ duration).",
        "summary_fa": "تغییر دادن ظاهر و ماهیت توهم‌های فعال خود با اکشن."
      },
      {
        "id": "wiz-il-self",
        "name": "Illusory Self",
        "name_fa": "خود توهمی",
        "level_unlocked": 10,
        "yadollah_page": 254,
        "action_type": "reaction",
        "summary": "1/SR or LR cause an incoming attack against you to automatically miss. (PDF p.254 typo prints 'Illusory Step'.)",
        "summary_fa": "۱ بار در استراحت کوتاه/بلند، خطارفتن قطعی یک حمله علیه شما با ری‌اکشن."
      },
      {
        "id": "wiz-il-reality",
        "name": "Illusory Reality",
        "name_fa": "واقعیت توهمی",
        "level_unlocked": 14,
        "yadollah_page": 254,
        "action_type": "bonus",
        "summary": "Make one inanimate nonmagical part of an Illusion spell real for 1 minute.",
        "summary_fa": "واقعی کردن یک شیء بی‌جان غیرجادویی درون توهم تا ۱ دقیقه."
      }
    ],
    "Necromancy": [
      {
        "id": "wiz-nc-savant",
        "name": "Necromancy Savant",
        "name_fa": "دانش نکرومنسی",
        "level_unlocked": 2,
        "yadollah_page": 255,
        "action_type": "passive",
        "summary": "Half gold and time to copy Necromancy spells into your spellbook.",
        "summary_fa": "نصف هزینه و زمان برای کپی اسپل‌های Necromancy."
      },
      {
        "id": "wiz-nc-harvest",
        "name": "Grim Harvest",
        "name_fa": "درو شوم",
        "level_unlocked": 2,
        "yadollah_page": 255,
        "action_type": "passive",
        "summary": "1/turn when killing with a 1st+ spell, regain 2×spell lvl HP (3× for Necromancy).",
        "summary_fa": "با کشتن با اسپل ۱+، بازیابی ۲×سطح اسپل (۳× برای Necromancy)."
      },
      {
        "id": "wiz-nc-thralls",
        "name": "Undead Thralls",
        "name_fa": "بردگان مرده",
        "level_unlocked": 6,
        "yadollah_page": 255,
        "action_type": "passive",
        "summary": "Learn Animate Dead (+1 target); summoned undead gain +Wizard Lvl HP and +PB damage.",
        "summary_fa": "+۱ هدف در Animate Dead، +لول ویزارد جان و +PB دمیج به مردگان احضارشده."
      },
      {
        "id": "wiz-nc-inured",
        "name": "Inured to Undeath",
        "name_fa": "خوگرفته به مرگ",
        "level_unlocked": 10,
        "yadollah_page": 255,
        "action_type": "passive",
        "summary": "Resistance to Necrotic damage; your Max HP cannot be reduced.",
        "summary_fa": "مقاومت به Necrotic و ایمنی از کاهش Max HP."
      },
      {
        "id": "wiz-nc-cmd",
        "name": "Command Undead",
        "name_fa": "فرماندهی مردگان",
        "level_unlocked": 14,
        "yadollah_page": 255,
        "action_type": "action",
        "summary": "Force 1 Undead in 60 ft. to make CHA save or fall under your control (INT >= 12 repeats).",
        "summary_fa": "CHA Save روی ۱ Undead در ۶۰ فوتی برای گرفتن کنترل آن."
      }
    ],
    "Scribes": [
      {
        "id": "wiz-sc-quill",
        "name": "Wizardly Quill",
        "name_fa": "قلم جادویی",
        "level_unlocked": 2,
        "yadollah_page": 256,
        "action_type": "bonus",
        "summary": "Summon a magic quill (zero ink cost, 2 min/lvl copying, erase text).",
        "summary_fa": "احضار قلم بدون جوهر (۲ دقیقه برای هر سطح هنگام کپی اسپل)."
      },
      {
        "id": "wiz-sc-book",
        "name": "Awakened Spellbook",
        "name_fa": "کتاب جادوی بیدار",
        "level_unlocked": 2,
        "yadollah_page": 256,
        "action_type": "passive",
        "summary": "Swap damage type of a cast spell to match another spell of the same level in your book; 1/LR fast ritual.",
        "summary_fa": "تغییر نوع آسیب اسپل به هم‌سطحی درون کتاب و ۱ Ritual آنی در استراحت بلند."
      },
      {
        "id": "wiz-sc-mind",
        "name": "Manifest Mind",
        "name_fa": "تجلی ذهن",
        "level_unlocked": 6,
        "yadollah_page": 256,
        "action_type": "bonus",
        "summary": "Summon spectral book mind (60 ft. darkvision, cast PB spells/LR from its space).",
        "summary_fa": "احضار ذهن طیفی کتاب با دید ۶۰ فوتی و اجرای PB اسپل از مکان آن."
      },
      {
        "id": "wiz-sc-scriv",
        "name": "Master Scrivener",
        "name_fa": "کاتب استاد",
        "level_unlocked": 10,
        "yadollah_page": 257,
        "action_type": "special",
        "summary": "Create 1 free spell scroll (L1–2, upcast +1 lvl) each Long Rest.",
        "summary_fa": "ساخت ۱ طومار اسپل رایگان (سطح ۱–۲ با +۱ سطح Upcast) در استراحت بلند."
      },
      {
        "id": "wiz-sc-one",
        "name": "One with the Word",
        "name_fa": "یگانه با کلام",
        "level_unlocked": 14,
        "yadollah_page": 257,
        "action_type": "reaction",
        "summary": "Adv on Arcana; Reaction negates all damage once/LR (temporarily lose 3d6 spell levels).",
        "summary_fa": "Adv روی Arcana و صفر کردن آسیب ۱ بار با ری‌اکشن (تعلیق موقت اسلات‌ها)."
      }
    ],
    "Transmutation": [
      {
        "id": "wiz-tr-savant",
        "name": "Transmutation Savant",
        "name_fa": "دانش دگرگونی",
        "level_unlocked": 2,
        "yadollah_page": 258,
        "action_type": "passive",
        "summary": "Half gold and time to copy Transmutation spells into your spellbook.",
        "summary_fa": "نصف هزینه و زمان برای کپی اسپل‌های Transmutation."
      },
      {
        "id": "wiz-tr-alchemy",
        "name": "Minor Alchemy",
        "name_fa": "کیمیاگری جزئی",
        "level_unlocked": 2,
        "yadollah_page": 258,
        "action_type": "special",
        "summary": "Transform 1 cu. ft. of wood/stone/iron/copper/silver into another for 1 hr (Conc).",
        "summary_fa": "تبدیل موقت مواد غیرجادویی (چوب/سنگ/آهن/مس/نقره) تا ۱ ساعت."
      },
      {
        "id": "wiz-tr-stone",
        "name": "Transmuter’s Stone",
        "name_fa": "سنگ دگرگونی",
        "level_unlocked": 6,
        "yadollah_page": 258,
        "action_type": "passive",
        "summary": "Grant holder Darkvision 60 ft., +10 ft. speed, CON save proficiency, or elemental Resistance.",
        "summary_fa": "اعطای یکی از Darkvision ۶۰ فوتی، +۱۰ فوت سرعت، مهارت CON Save یا مقاومت عنصری."
      },
      {
        "id": "wiz-tr-shape",
        "name": "Shapechanger",
        "name_fa": "تغییرشکل‌دهنده",
        "level_unlocked": 10,
        "yadollah_page": 258,
        "action_type": "action",
        "summary": "1/SR or LR cast Polymorph on yourself (CR <= 1) without expending a slot.",
        "summary_fa": "۱ بار در استراحت، اجرای رایگان Polymorph روی خود (CR ≤ ۱)."
      },
      {
        "id": "wiz-tr-master",
        "name": "Master Transmuter",
        "name_fa": "استاد دگرگونی",
        "level_unlocked": 14,
        "yadollah_page": 259,
        "action_type": "action",
        "summary": "Destroy Transmuter's Stone for Major Transformation, Panacea (full heal), Restore Life (Raise Dead), or Restore Youth.",
        "summary_fa": "شکستن سنگ دگرگونی برای تحول عمده، شفای کامل، Raise Dead یا جوان‌سازی."
      }
    ],
    "War": [
      {
        "id": "wiz-wr-deflect",
        "name": "Arcane Deflection",
        "name_fa": "دفع آرکان",
        "level_unlocked": 2,
        "yadollah_page": 259,
        "action_type": "reaction",
        "summary": "Add +2 AC vs 1 attack or +4 to a failed save (only cantrips until end of next turn).",
        "summary_fa": "+۲ AC یا +۴ به Save ناموفق با ری‌اکشن (محدود به کنتریپ تا پایان نوبت بعدی)."
      },
      {
        "id": "wiz-wr-wit",
        "name": "Tactical Wit",
        "name_fa": "هوش تاکتیکی",
        "level_unlocked": 2,
        "yadollah_page": 259,
        "action_type": "passive",
        "summary": "Add your INT mod to your Initiative rolls.",
        "summary_fa": "افزودن مادیفایر INT به تاس Initiative."
      },
      {
        "id": "wiz-wr-surge",
        "name": "Power Surge",
        "name_fa": "خیزش قدرت",
        "level_unlocked": 6,
        "yadollah_page": 259,
        "action_type": "special",
        "summary": "Store charges (Dispel/Counterspell); 1/turn deal extra Force dmg = floor(Wizard Lvl / 2).",
        "summary_fa": "ذخیره شارژها برای افزودن نصف لول ویزارد دمیج Force به اسپل."
      },
      {
        "id": "wiz-wr-durable",
        "name": "Durable Magic",
        "name_fa": "جادوی بادوام",
        "level_unlocked": 10,
        "yadollah_page": 260,
        "action_type": "passive",
        "summary": "While concentrating on a spell, gain +2 AC and +2 to all saving throws.",
        "summary_fa": "هنگام تمرکز روی اسپل، +۲ به AC و +۲ به تمام Saving Throwها."
      },
      {
        "id": "wiz-wr-shroud",
        "name": "Deflecting Shroud",
        "name_fa": "کفن دفع‌کننده",
        "level_unlocked": 14,
        "yadollah_page": 260,
        "action_type": "passive",
        "summary": "Arcane Deflection arcs Force damage = floor(Wizard Lvl / 2) to up to 3 foes in 60 ft.",
        "summary_fa": "هنگام Arcane Deflection، نصف لول ویزارد دمیج Force به تا ۳ دشمن در ۶۰ فوتی."
      }
    ]
  }
};

export const RACE_FEATURES = {
  "Dwarf": [
    {
      "id": "dwarf-darkvision",
      "name": "Darkvision",
      "name_fa": "دید در تاریکی",
      "level_unlocked": 1,
      "yadollah_page": 41,
      "action_type": "passive",
      "summary": "See in dim light as bright and darkness as dim within 60 ft. (grayscale).",
      "summary_fa": "دید در تاریکی تا فاصله ۶۰ فوت (سیاه‌وسفید)."
    },
    {
      "id": "dwarf-resilience",
      "name": "Dwarven Resilience",
      "name_fa": "مقاومت دوارفی",
      "level_unlocked": 1,
      "yadollah_page": 42,
      "action_type": "passive",
      "summary": "Advantage on saves vs poison and Resistance to Poison damage.",
      "summary_fa": "Advantage در Save مقابل سم و مقاومت (Resistance) در برابر آسیب Poison."
    },
    {
      "id": "dwarf-combat-training",
      "name": "Dwarven Combat Training",
      "name_fa": "تعلیمات رزمی دوارفی",
      "level_unlocked": 1,
      "yadollah_page": 42,
      "action_type": "passive",
      "summary": "Proficiency with battleaxe, handaxe, light hammer, and warhammer.",
      "summary_fa": "مهارت در Battleaxe، Handaxe، Light Hammer و Warhammer."
    },
    {
      "id": "dwarf-stonecunning",
      "name": "Stonecunning",
      "name_fa": "هوش سنگی",
      "level_unlocked": 1,
      "yadollah_page": 42,
      "action_type": "passive",
      "summary": "Double PB on History checks related to the origin of stonework.",
      "summary_fa": "دو برابر شدن PB روی چک‌های History درباره آثار سنگی."
    }
  ],
  "Hill Dwarf": [
    {
      "id": "hill-dwarf-toughness",
      "name": "Dwarven Toughness",
      "name_fa": "سختی دوارفی",
      "level_unlocked": 1,
      "yadollah_page": 42,
      "action_type": "passive",
      "summary": "+1 Max HP now and +1 every time you gain a level.",
      "summary_fa": "+۱ به Max HP و +۱ جان اضافه در هر لول‌آپ."
    }
  ],
  "Mountain Dwarf": [
    {
      "id": "mountain-dwarf-armor",
      "name": "Dwarven Armor Training",
      "name_fa": "تعلیمات زرهی دوارفی",
      "level_unlocked": 1,
      "yadollah_page": 42,
      "action_type": "passive",
      "summary": "Proficiency with Light and Medium Armor.",
      "summary_fa": "مهارت در استفاده از زره‌های سبک و متوسط."
    }
  ],
  "Elf": [
    {
      "id": "elf-darkvision",
      "name": "Darkvision",
      "name_fa": "دید در تاریکی",
      "level_unlocked": 1,
      "yadollah_page": 45,
      "action_type": "passive",
      "summary": "See in dim light as bright and darkness as dim within 60 ft. (grayscale).",
      "summary_fa": "دید در تاریکی تا ۶۰ فوت (سیاه‌وسفید)."
    },
    {
      "id": "elf-keen-senses",
      "name": "Keen Senses",
      "name_fa": "حواس دقیق",
      "level_unlocked": 1,
      "yadollah_page": 45,
      "action_type": "passive",
      "summary": "Proficiency in the Perception skill.",
      "summary_fa": "مهارت در اسکیل Perception."
    },
    {
      "id": "elf-fey-ancestry",
      "name": "Fey Ancestry",
      "name_fa": "اجداد پری",
      "level_unlocked": 1,
      "yadollah_page": 45,
      "action_type": "passive",
      "summary": "Advantage on saves vs Charmed; magic cannot put you to sleep.",
      "summary_fa": "Advantage مقابل شیفته شدن (Charmed) و مصونیت از خواب جادویی."
    },
    {
      "id": "elf-trance",
      "name": "Trance",
      "name_fa": "خلسه",
      "level_unlocked": 1,
      "yadollah_page": 46,
      "action_type": "special",
      "summary": "4 hours of deep meditation grants the benefit of 8 hours of sleep.",
      "summary_fa": "۴ ساعت مراقبه عمیق معادل ۸ ساعت خواب استراحت بلند است."
    }
  ],
  "High Elf": [
    {
      "id": "high-elf-weapon-training",
      "name": "Elf Weapon Training",
      "name_fa": "تعلیمات سلاحی الفی",
      "level_unlocked": 1,
      "yadollah_page": 46,
      "action_type": "passive",
      "summary": "Proficiency with longsword, shortsword, shortbow, and longbow.",
      "summary_fa": "مهارت در Longsword، Shortsword، Shortbow و Longbow."
    },
    {
      "id": "high-elf-cantrip",
      "name": "Cantrip",
      "name_fa": "کنتریپ نژادی",
      "level_unlocked": 1,
      "yadollah_page": 46,
      "action_type": "passive",
      "summary": "Know 1 Wizard cantrip cast with INT.",
      "summary_fa": "دانستن ۱ کنتریپ ویزارد بر پایه INT."
    }
  ],
  "Wood Elf": [
    {
      "id": "wood-elf-weapon-training",
      "name": "Elf Weapon Training",
      "name_fa": "تعلیمات سلاحی الفی",
      "level_unlocked": 1,
      "yadollah_page": 46,
      "action_type": "passive",
      "summary": "Proficiency with longsword, shortsword, shortbow, and longbow.",
      "summary_fa": "مهارت در Longsword، Shortsword، Shortbow و Longbow."
    },
    {
      "id": "wood-elf-fleet",
      "name": "Fleet of Foot",
      "name_fa": "بادپا",
      "level_unlocked": 1,
      "yadollah_page": 47,
      "action_type": "passive",
      "summary": "Base walking speed is 35 ft.",
      "summary_fa": "سرعت پایه راه رفتن ۳۵ فوت است."
    },
    {
      "id": "wood-elf-mask",
      "name": "Mask of the Wild",
      "name_fa": "نقاب طبیعت",
      "level_unlocked": 1,
      "yadollah_page": 47,
      "action_type": "special",
      "summary": "Attempt to Hide when only lightly obscured by foliage, rain, snow, mist, or natural phenomena.",
      "summary_fa": "امکان Hide در پوشش سبک طبیعی (شاخ‌وبرگ، باران، برف، مه)."
    }
  ],
  "Drow": [
    {
      "id": "drow-superior-darkvision",
      "name": "Superior Darkvision",
      "name_fa": "دید در تاریکی برتر",
      "level_unlocked": 1,
      "yadollah_page": 47,
      "action_type": "passive",
      "summary": "Darkvision range extends to 120 ft.",
      "summary_fa": "افزایش بُرد دید در تاریکی به ۱۲۰ فوت."
    },
    {
      "id": "drow-sunlight-sensitivity",
      "name": "Sunlight Sensitivity",
      "name_fa": "حساسیت به نور خورشید",
      "level_unlocked": 1,
      "yadollah_page": 47,
      "action_type": "passive",
      "summary": "Disadvantage on attacks and sight-based Perception when you or target is in direct sunlight.",
      "summary_fa": "Disadvantage روی حمله و Perception دیداری در نور مستقیم خورشید."
    },
    {
      "id": "drow-magic",
      "name": "Drow Magic",
      "name_fa": "جادوی درو",
      "level_unlocked": 1,
      "yadollah_page": 47,
      "action_type": "special",
      "summary": "Dancing Lights cantrip; Faerie Fire (L3) & Darkness (L5) 1/Long Rest each using CHA.",
      "summary_fa": "کنتریپ Dancing Lights؛ Faerie Fire (لول ۳) و Darkness (لول ۵) هر کدام ۱ بار در استراحت بلند با CHA."
    },
    {
      "id": "drow-weapon-training",
      "name": "Drow Weapon Training",
      "name_fa": "تعلیمات سلاحی درو",
      "level_unlocked": 1,
      "yadollah_page": 47,
      "action_type": "passive",
      "summary": "Proficiency with rapiers, shortswords, and hand crossbows.",
      "summary_fa": "مهارت در Rapier، Shortsword و Hand Crossbow."
    }
  ],
  "Halfling": [
    {
      "id": "halfling-lucky",
      "name": "Lucky",
      "name_fa": "خوش‌شانس",
      "level_unlocked": 1,
      "yadollah_page": 50,
      "action_type": "passive",
      "summary": "Reroll a 1 on any d20 attack, ability check, or saving throw (must use new roll).",
      "summary_fa": "هنگام آمدن عدد ۱ روی d20 حمله/چک/نجات، تاس را دوباره بریزید."
    },
    {
      "id": "halfling-brave",
      "name": "Brave",
      "name_fa": "شجاع",
      "level_unlocked": 1,
      "yadollah_page": 50,
      "action_type": "passive",
      "summary": "Advantage on saving throws against being Frightened.",
      "summary_fa": "Advantage در Save مقابل ترس (Frightened)."
    },
    {
      "id": "halfling-nimbleness",
      "name": "Halfling Nimbleness",
      "name_fa": "چابکی هفلینگی",
      "level_unlocked": 1,
      "yadollah_page": 50,
      "action_type": "passive",
      "summary": "Move through the space of any creature larger than you.",
      "summary_fa": "عبور از فضای اشغال‌شده توسط موجودات بزرگ‌تر از خودتان."
    }
  ],
  "Lightfoot Halfling": [
    {
      "id": "lightfoot-stealth",
      "name": "Naturally Stealthy",
      "name_fa": "پنهان‌کاری طبیعی",
      "level_unlocked": 1,
      "yadollah_page": 50,
      "action_type": "passive",
      "summary": "Attempt to Hide when obscured only by a creature at least one size larger.",
      "summary_fa": "امکان Hide پشت موجودی حداقل یک سایز بزرگ‌تر."
    }
  ],
  "Stout Halfling": [
    {
      "id": "stout-resilience",
      "name": "Stout Resilience",
      "name_fa": "مقاومت تنومند",
      "level_unlocked": 1,
      "yadollah_page": 51,
      "action_type": "passive",
      "summary": "Advantage on saves vs poison and Resistance to Poison damage.",
      "summary_fa": "Advantage در Save مقابل سم و مقاومت به آسیب Poison."
    }
  ],
  "Human": [
    {
      "id": "human-versatile",
      "name": "Ability Score Increase",
      "name_fa": "تنوع انسانی",
      "level_unlocked": 1,
      "yadollah_page": 52,
      "action_type": "passive",
      "summary": "+1 to all six ability scores and one extra language.",
      "summary_fa": "+۱ به هر ۶ امتیاز توانایی و ۱ زبان اضافه."
    }
  ],
  "Variant Human": [
    {
      "id": "vhuman-feat",
      "name": "Variant Human Feat & Skill",
      "name_fa": "فیت و مهارت انسان متغیر",
      "level_unlocked": 1,
      "yadollah_page": 53,
      "action_type": "passive",
      "summary": "+1 to two chosen stats, 1 Skill proficiency, and 1 Feat at level 1.",
      "summary_fa": "+۱ به دو استت دلخواه، مهارت در ۱ اسکیل و ۱ Feat در لول ۱."
    }
  ],
  "Dragonborn": [
    {
      "id": "dragonborn-breath-weapon",
      "name": "Breath Weapon",
      "name_fa": "سلاح تنفسی",
      "level_unlocked": 1,
      "yadollah_page": 55,
      "action_type": "action",
      "summary": "Exhale ancestry energy (2d6; 3d6 L6, 4d6 L11, 5d6 L16; DC 8 + CON + PB; half on save; 1/Short or Long Rest).",
      "summary_fa": "بازدم انرژی اجدادی (2d6، لول ۶ 3d6، لول ۱۱ 4d6، لول ۱۶ 5d6؛ DC = 8+CON+PB؛ ۱ بار در استراحت کوتاه/بلند).",
      "uses_key": "breath_weapon",
      "roll_config": {
        "kind": "save",
        "dice": "scaled_breath_weapon",
        "dc": "con_dc",
        "label": "Breath Weapon",
        "resource_key": "breath_weapon",
        "resource_cost": 1
      }
    },
    {
      "id": "dragonborn-resistance",
      "name": "Damage Resistance",
      "name_fa": "مقاومت در برابر آسیب",
      "level_unlocked": 1,
      "yadollah_page": 55,
      "action_type": "passive",
      "summary": "Resistance to the damage type matching your Draconic Ancestry.",
      "summary_fa": "مقاومت (Resistance) در برابر نوع آسیب مرتبط با اجداد اژدهایی شما."
    }
  ],
  "Gnome": [
    {
      "id": "gnome-darkvision",
      "name": "Darkvision",
      "name_fa": "دید در تاریکی",
      "level_unlocked": 1,
      "yadollah_page": 58,
      "action_type": "passive",
      "summary": "Darkvision 60 ft. (grayscale).",
      "summary_fa": "دید در تاریکی تا ۶۰ فوت (سیاه‌وسفید)."
    },
    {
      "id": "gnome-cunning",
      "name": "Gnome Cunning",
      "name_fa": "زیرکی نومی",
      "level_unlocked": 1,
      "yadollah_page": 58,
      "action_type": "passive",
      "summary": "Advantage on all INT, WIS, and CHA saving throws against magic.",
      "summary_fa": "Advantage روی تمام Saveهای INT، WIS و CHA مقابل جادو."
    }
  ],
  "Forest Gnome": [
    {
      "id": "forest-gnome-illusionist",
      "name": "Natural Illusionist",
      "name_fa": "ایلوژنیست مادرزاد",
      "level_unlocked": 1,
      "yadollah_page": 58,
      "action_type": "passive",
      "summary": "Know the Minor Illusion cantrip (INT).",
      "summary_fa": "دانستن کنتریپ Minor Illusion بر پایه INT."
    },
    {
      "id": "forest-gnome-beasts",
      "name": "Speak with Small Beasts",
      "name_fa": "ارتباط با حیوانات کوچک",
      "level_unlocked": 1,
      "yadollah_page": 58,
      "action_type": "passive",
      "summary": "Communicate simple ideas with Small or smaller Beasts via sounds and gestures.",
      "summary_fa": "ارتباط ساده با جانوران کوچک از طریق صدا و اشاره."
    }
  ],
  "Rock Gnome": [
    {
      "id": "rock-gnome-lore",
      "name": "Artificer’s Lore",
      "name_fa": "دانش آرتیفیسرها",
      "level_unlocked": 1,
      "yadollah_page": 59,
      "action_type": "passive",
      "summary": "Double PB on History checks related to magic, alchemical, or technological items.",
      "summary_fa": "دو برابر شدن PB روی چک‌های History درباره اشیاء جادویی، کیمیاگری و فنی."
    },
    {
      "id": "rock-gnome-tinker",
      "name": "Tinker",
      "name_fa": "تینکر",
      "level_unlocked": 1,
      "yadollah_page": 59,
      "action_type": "special",
      "summary": "Craft tiny clockwork devices (toy, fire starter, or music box; 1 hr, 10 gp, max 3 active).",
      "summary_fa": "ساخت ابزارهای کوکی کوچک (اسباب‌بازی، آتش‌زنه، جعبه موسیقی؛ ۱ ساعت، ۱۰ gp، سقف ۳)."
    }
  ],
  "Half-Elf": [
    {
      "id": "half-elf-darkvision",
      "name": "Darkvision",
      "name_fa": "دید در تاریکی",
      "level_unlocked": 1,
      "yadollah_page": 61,
      "action_type": "passive",
      "summary": "Darkvision 60 ft. (grayscale).",
      "summary_fa": "دید در تاریکی تا ۶۰ فوت (سیاه‌وسفید)."
    },
    {
      "id": "half-elf-fey-ancestry",
      "name": "Fey Ancestry",
      "name_fa": "اجداد پری",
      "level_unlocked": 1,
      "yadollah_page": 61,
      "action_type": "passive",
      "summary": "Advantage on saves vs Charmed; magic cannot put you to sleep.",
      "summary_fa": "Advantage مقابل Charmed و مصونیت از خواب جادویی."
    },
    {
      "id": "half-elf-versatility",
      "name": "Skill Versatility",
      "name_fa": "تنوع مهارتی",
      "level_unlocked": 1,
      "yadollah_page": 61,
      "action_type": "passive",
      "summary": "Proficiency in two skills of your choice.",
      "summary_fa": "مهارت در ۲ اسکیل به انتخاب خودتان."
    }
  ],
  "Half-Orc": [
    {
      "id": "half-orc-menacing",
      "name": "Menacing",
      "name_fa": "تهدیدآمیز",
      "level_unlocked": 1,
      "yadollah_page": 63,
      "action_type": "passive",
      "summary": "Proficiency in the Intimidation skill.",
      "summary_fa": "مهارت در اسکیل Intimidation."
    },
    {
      "id": "half-orc-relentless",
      "name": "Relentless Endurance",
      "name_fa": "استقامت مداوم",
      "level_unlocked": 1,
      "yadollah_page": 63,
      "action_type": "special",
      "summary": "1/Long Rest, drop to 1 HP instead of 0 HP when not killed outright.",
      "summary_fa": "۱ بار در استراحت بلند، به‌جای ۰ HP روی ۱ HP بمانید (اگر درجا کشته نشوید).",
      "uses_key": "relentless_endurance"
    },
    {
      "id": "half-orc-savage-attacks",
      "name": "Savage Attacks",
      "name_fa": "حملات وحشیانه",
      "level_unlocked": 1,
      "yadollah_page": 63,
      "action_type": "passive",
      "summary": "Roll 1 extra weapon damage die on melee weapon critical hits.",
      "summary_fa": "۱ تاس دمیج اضافه در ضربه‌های Critical با سلاح نزدیک‌زن."
    }
  ],
  "Tiefling": [
    {
      "id": "tiefling-darkvision",
      "name": "Darkvision",
      "name_fa": "دید در تاریکی",
      "level_unlocked": 1,
      "yadollah_page": 65,
      "action_type": "passive",
      "summary": "Darkvision 60 ft. (grayscale).",
      "summary_fa": "دید در تاریکی تا ۶۰ فوت (سیاه‌وسفید)."
    },
    {
      "id": "tiefling-hellish-resistance",
      "name": "Hellish Resistance",
      "name_fa": "مقاومت جهنمی",
      "level_unlocked": 1,
      "yadollah_page": 65,
      "action_type": "passive",
      "summary": "Resistance to Fire damage.",
      "summary_fa": "مقاومت (Resistance) در برابر آسیب Fire."
    },
    {
      "id": "tiefling-infernal-legacy",
      "name": "Infernal Legacy",
      "name_fa": "میراث شیطانی",
      "level_unlocked": 1,
      "yadollah_page": 65,
      "action_type": "special",
      "summary": "Thaumaturgy cantrip; Hellish Rebuke (L3 as 2nd-lvl) & Darkness (L5) 1/Long Rest using CHA.",
      "summary_fa": "کنتریپ Thaumaturgy؛ Hellish Rebuke (لول ۳) و Darkness (لول ۵) هرکدام ۱ بار در استراحت بلند با CHA."
    }
  ]
};

export const BACKGROUND_FEATURES = {
  "Acolyte": {
    "id": "bg-acolyte",
    "name": "Shelter of the Faithful",
    "name_fa": "پناه مؤمنان",
    "level_unlocked": 1,
    "yadollah_page": 266,
    "action_type": "passive",
    "summary": "Receive free healing/care at temples of your faith and modest lifestyle support for you.",
    "summary_fa": "درمان و مراقبت رایگان در معابد هم‌کیش و حمایت معیشتی متوسط."
  },
  "Charlatan": {
    "id": "bg-charlatan",
    "name": "False Identity",
    "name_fa": "هویت جعلی",
    "level_unlocked": 1,
    "yadollah_page": 268,
    "action_type": "passive",
    "summary": "Second identity with documents/disguise; forge official papers you have seen examples of.",
    "summary_fa": "هویت دوم با مدارک و امکان جعل اسناد و دست‌خط‌های دیده‌شده."
  },
  "Criminal": {
    "id": "bg-criminal",
    "name": "Criminal Contact",
    "name_fa": "رابط مجرمانه",
    "level_unlocked": 1,
    "yadollah_page": 270,
    "action_type": "passive",
    "summary": "Reliable liaison to pass messages across criminal networks even over great distances.",
    "summary_fa": "داشتن رابط مطمئن برای پیام‌رسانی در شبکه تبهکاران."
  },
  "Entertainer": {
    "id": "bg-entertainer",
    "name": "By Popular Demand",
    "name_fa": "با تقاضای مردمی",
    "level_unlocked": 1,
    "yadollah_page": 272,
    "action_type": "passive",
    "summary": "Secure free modest lodging and food wherever you perform each night.",
    "summary_fa": "اقامت و غذای رایگان در ازای اجرای برنامه هرشب."
  },
  "Folk Hero": {
    "id": "bg-folk-hero",
    "name": "Rustic Hospitality",
    "name_fa": "مهمان‌نوازی روستایی",
    "level_unlocked": 1,
    "yadollah_page": 273,
    "action_type": "passive",
    "summary": "Find shelter, rest, and concealment among commoners who won't easily turn you in.",
    "summary_fa": "پناه گرفتن و استراحت میان مردم عادی که شما را لو نمی‌دهند."
  },
  "Guild Artisan": {
    "id": "bg-guild-artisan",
    "name": "Guild Membership",
    "name_fa": "عضویت صنف",
    "level_unlocked": 1,
    "yadollah_page": 275,
    "action_type": "passive",
    "summary": "Lodging/support from fellow guild members, legal protection, and political contacts (5 gp/month dues).",
    "summary_fa": "اسکان، حمایت حقوقی و روابط صنفی (حق عضویت ماهیانه ۵ gp)."
  },
  "Hermit": {
    "id": "bg-hermit",
    "name": "Discovery",
    "name_fa": "کشف",
    "level_unlocked": 1,
    "yadollah_page": 277,
    "action_type": "passive",
    "summary": "Possess a unique, powerful secret or insight gained during seclusion (defined with DM).",
    "summary_fa": "دسترسی به کشف یا راز منحصربه‌فرد دوران انزوا (با هماهنگی DM)."
  },
  "Outlander": {
    "id": "bg-outlander",
    "name": "Wanderer",
    "name_fa": "سیار",
    "level_unlocked": 1,
    "yadollah_page": 279,
    "action_type": "passive",
    "summary": "Strong geographic memory; forage food/water daily for yourself and up to 5 others.",
    "summary_fa": "حافظه جغرافیایی عالی و یافتن غذای روزانه برای خود و ۵ نفر دیگر."
  },
  "Noble": {
    "id": "bg-noble",
    "name": "Position of Privilege",
    "name_fa": "موقعیت برتر",
    "level_unlocked": 1,
    "yadollah_page": 281,
    "action_type": "passive",
    "summary": "Welcome in high society; commoners defer to you and nobles treat you as an equal.",
    "summary_fa": "استقبال در جوامع اشرافی و احترام مردم عادی."
  },
  "Sage": {
    "id": "bg-sage",
    "name": "Researcher",
    "name_fa": "محقق",
    "level_unlocked": 1,
    "yadollah_page": 282,
    "action_type": "passive",
    "summary": "When you don't know a fact, you generally know where or from whom you can obtain it.",
    "summary_fa": "اگر اطلاعاتی را ندانید، می‌دانید از کدام کتابخانه، دانشگاه یا حکیم به دست آورید."
  },
  "Sailor": {
    "id": "bg-sailor",
    "name": "Ship’s Passage",
    "name_fa": "کشتی‌رانی رایگان",
    "level_unlocked": 1,
    "yadollah_page": 284,
    "action_type": "passive",
    "summary": "Secure free passage on sailing ships for you and companions in exchange for assistance.",
    "summary_fa": "سفر دریایی رایگان برای خود و همراهان با کمک در کار کشتی."
  },
  "Soldier": {
    "id": "bg-soldier",
    "name": "Military Rank",
    "name_fa": "درجه نظامی",
    "level_unlocked": 1,
    "yadollah_page": 286,
    "action_type": "passive",
    "summary": "Lower-ranked loyal soldiers defer to you; access friendly camps and borrow simple horses/gear.",
    "summary_fa": "اقتدار بر سربازان هم‌سازمان، ورود به اردوگاه‌ها و امانت گرفتن تجهیزات ساده."
  },
  "Urchin": {
    "id": "bg-urchin",
    "name": "City Secrets",
    "name_fa": "اسرار شهر",
    "level_unlocked": 1,
    "yadollah_page": 287,
    "action_type": "passive",
    "summary": "Travel between two city locations twice as fast when out of combat via hidden alleys.",
    "summary_fa": "حرکت دو برابر سریع‌تر در شهر از میان کوچه‌ها و مسیرهای مخفی خارج از مبارزه."
  }
};

function normKey(v) {
  return String(v || '').trim().toLowerCase().replace(/[()’']/g, '').replace(/\s+/g, ' ');
}

function stripThe(v) {
  return normKey(v).replace(/\bthe\b/g, '').replace(/\s+/g, ' ').trim();
}

function findMapKey(obj, name) {
  if (!obj || !name) return null;
  if (obj[name]) return name;
  const q = normKey(name);
  const exact = Object.keys(obj).find((k) => normKey(k) === q);
  if (exact) return exact;
  const qNoThe = stripThe(name);
  const exactNoThe = Object.keys(obj).find((k) => stripThe(k) === qNoThe);
  if (exactNoThe) return exactNoThe;
  // Avoid matching 'half-elf' onto 'elf' or 'half-orc' onto 'orc'
  const isHalf = q.includes('half-elf') || q.includes('half elf') || q.includes('half-orc') || q.includes('half orc');
  return Object.keys(obj).find((k) => {
    const kn = stripThe(k);
    if (isHalf && (kn === 'elf' || kn === 'orc')) return false;
    return kn.includes(qNoThe) || qNoThe.includes(kn);
  }) || null;
}

/**
 * Return unlocked class features up to `classLevel`.
 */
export function getClassFeatures(className, classLevel = 1) {
  const key = findMapKey(CLASS_FEATURES, className);
  if (!key) return [];
  const lvl = Number(classLevel) || 1;
  return CLASS_FEATURES[key]
    .filter((item) => item.level_unlocked <= lvl)
    .map((item) => ({ ...item, source: 'class', source_label: key }));
}

/**
 * Return unlocked subclass features up to `classLevel` (exact real names, zero generic placeholders).
 */
export function getSubclassFeatures(className, subclassName, classLevel = 1) {
  const cKey = findMapKey(SUBCLASS_FEATURES, className);
  if (!cKey || !subclassName) return [];
  const sKey = findMapKey(SUBCLASS_FEATURES[cKey], subclassName);
  if (!sKey) return [];
  const lvl = Number(classLevel) || 1;
  return SUBCLASS_FEATURES[cKey][sKey]
    .filter((item) => item.level_unlocked <= lvl)
    .map((item) => ({ ...item, source: 'subclass', source_label: sKey, parent_class: cKey }));
}

/**
 * Return racial + subrace traits for a character.
 */
export function getRaceFeatures(raceName, subraceName = '') {
  const out = [];
  const rNorm = normKey(raceName);
  const raceAlias = rNorm.includes('dark elf') || rNorm.includes('drow') ? 'Drow' : raceName;
  const baseKey = findMapKey(RACE_FEATURES, raceAlias);
  const subraceOnlyKeys = [
    'hill dwarf', 'mountain dwarf', 'high elf', 'wood elf', 'drow',
    'lightfoot halfling', 'stout halfling', 'forest gnome', 'rock gnome', 'variant human'
  ];

  if (baseKey && !subraceOnlyKeys.includes(normKey(baseKey))) {
    for (const item of RACE_FEATURES[baseKey]) {
      out.push({ ...item, source: 'race', source_label: baseKey });
    }
  } else if (baseKey) {
    const parent =
      rNorm.includes('dwarf') ? 'Dwarf' :
      (rNorm.includes('elf') || rNorm.includes('drow')) && !rNorm.includes('half') ? 'Elf' :
      rNorm.includes('halfling') ? 'Halfling' :
      rNorm.includes('gnome') ? 'Gnome' : null;
    if (parent && RACE_FEATURES[parent]) {
      for (const item of RACE_FEATURES[parent]) {
        out.push({ ...item, source: 'race', source_label: parent });
      }
    }
    for (const item of RACE_FEATURES[baseKey]) {
      out.push({ ...item, source: 'race', source_label: baseKey });
    }
  }

  if (subraceName) {
    const sNorm = normKey(subraceName);
    const subAlias = sNorm.includes('dark elf') || sNorm.includes('drow') ? 'Drow' : subraceName;
    const sKey = findMapKey(RACE_FEATURES, subAlias);
    if (sKey && sKey !== baseKey) {
      // Prevent adding base Elf traits again when subrace resolves to 'Drow' on an 'Elf' base
      for (const item of RACE_FEATURES[sKey]) {
        out.push({ ...item, source: 'race', source_label: sKey });
      }
    }
  }
  return out;
}

/**
 * Return the feature object for a character's background.
 */
export function getBackgroundFeature(backgroundName) {
  const key = findMapKey(BACKGROUND_FEATURES, backgroundName);
  if (!key) return null;
  return { ...BACKGROUND_FEATURES[key], source: 'background', source_label: key };
}

/**
 * Bilingual search helper across feature names, source labels, and EN/FA summaries.
 */
export function searchFeatures(query, list = []) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return list;
  return list.filter(
    (item) =>
      item.name.toLowerCase().includes(q) ||
      (item.name_fa && item.name_fa.toLowerCase().includes(q)) ||
      (item.summary && item.summary.toLowerCase().includes(q)) ||
      (item.summary_fa && item.summary_fa.toLowerCase().includes(q)) ||
      (item.source_label && item.source_label.toLowerCase().includes(q))
  );
}

export default {
  CLASS_FEATURES,
  SUBCLASS_FEATURES,
  RACE_FEATURES,
  BACKGROUND_FEATURES,
  getClassFeatures,
  getSubclassFeatures,
  getRaceFeatures,
  getBackgroundFeature,
  searchFeatures,
};
