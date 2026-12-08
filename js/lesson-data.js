/* ===== محتوى الدرس 1-1: الرسوم البيانية والجداول (صفحات الكتاب 6-9) ===== */

const CHARACTERS = {
  noha:   { name: "نهى",   face: "🐱", role: "بتسأل" },
  zaki:   { name: "ذكي",   face: "🐶", role: "بيدي لمحة" },
  abqari: { name: "عبقري", face: "🐥", role: "القاعدة الذهبية" }
};

const STATIONS = [
  { id: "nalahaz",  title: "نلاحظ",              icon: "👀", color: "orange",  page: "صفحة 6" },
  { id: "istaeddu", title: "استعدوا يا أصدقائي", icon: "🤝", color: "sky",     page: "صفحات 6 - 7" },
  { id: "tariqa",   title: "طريقة الحل",         icon: "🪜", color: "violet",  page: "صفحة 7" },
  { id: "natadarrab", title: "هيا نتدرب",        icon: "💪", color: "emerald", page: "صفحة 8" },
  { id: "muhawala", title: "وقت المحاولة",       icon: "⏰", color: "rose",    page: "صفحة 9" }
];

/* نصوص محطة نلاحظ — صفحة 6 */
const NALAHAZ = {
  intro: "يا رحمة يا قمر 🌟 النهاردة هنتعلم إزاي نرتب الأعداد ونحطها في رسم بياني وجدول. تعالي نفتكر الأول اللي خدناه في الصف الأول!",
  ruleTitle: "كيف نُرتب الأعداد (مراجعة من الصف الأول)",
  rule: "عند الترتيب، نحسب كل صنف على حدة: نضع علامة على كل صورة عند حسابها، ثم نلوّن مربعًا واحدًا لكل صورة من أسفل إلى أعلى.",
  notes: [
    { icon: "📊", text: "عندما نضع نتائج العدّ في رسم بياني، نستطيع أن نعرف بسرعة أي شيء عدده أكثر أو أقل.", cls: "" },
    { icon: "⭕", text: "نكوّن الرسم البياني بوضع دوائر من أسفل إلى أعلى، مع بدء الصفوف من نفس المستوى.", cls: "v2" },
    { icon: "🧮", text: "عندما نضع نتائج العدّ في جدول، نستطيع أن نعرف عدد كل صنف بالتحديد.", cls: "v3" }
  ],
  golden: "القاعدة الذهبية يا شطورة ⭐ علّمي ✔ على كل صورة وهي بتتعدّ عشان منعدّهاش مرتين، وحطّي الدوائر ⭕ من تحت لفوق، وخلي كل الأعمدة تبدأ من نفس السطر. وفي الآخر اتأكدي إن عدد الدوائر يساوي عدد الصور كلها!",
  mistakesTitle: "خدي بالك من الأخطاء دي ⚠️",
  mistakes: [
    "نعدّ صورة مرتين لأننا نسينا نعلّم عليها ✔ ❌",
    "نبدأ الدوائر من فوق بدل ما نبدأ من تحت ❌",
    "نكتب عدد غلط في الجدول من غير ما نعدّ الدوائر ❌"
  ],
  nohaBridge: "فهمتي يا رحمة؟ 😻 يلا بينا على المحطة التالية نكتشف عدد المركبات مع بعض!"
};

/* نموذج بيانات السبورة التفاعلية */
const BOARDS = {
  vehicles: {
    key: "vehicles",
    station: "istaeddu",
    title: "أعداد المركبات",
    discover: "هيا نكتشف عدد المركبات! 🚗",
    task1: "(1) هيا نكمل الرسم البياني للمركبات.",
    task2: "(2) هيا ننقل الأعداد من الرسم البياني إلى الجدول.",
    total: 27,
    categories: [
      { id: "car",   name: "سيارة",       emoji: "🚗", count: 8, color: "#ef4444" },
      { id: "moto",  name: "دراجة نارية", emoji: "🏍️", count: 6, color: "#f59e0b" },
      { id: "train", name: "قطار",        emoji: "🚂", count: 4, color: "#10b981" },
      { id: "plane", name: "طائرة",       emoji: "✈️", count: 5, color: "#0ea5e9" },
      { id: "boat",  name: "سفينة",       emoji: "🚢", count: 4, color: "#8b5cf6" }
    ],
    rows: [
      ["car","plane","moto","car","moto","plane","car","boat","plane"],
      ["train","car","plane","moto","boat","car","moto","plane","car"],
      ["moto","boat","car","train","train","moto","boat","train","car"]
    ],
    missing: "boat",
    missingQ: "بصي كويس تحت الرسم البياني... في عمود اسمه ناقص! 😮 مين المركبة اللي موجودة في الصور بس اسمها مش مكتوب؟",
    missingChoices: ["boat", "train", "plane"],
    missingHint: "دوّري في الصور على مركبة بتعوم في البحر 🌊 ... لاقيتها؟ اسمها إيه بقى؟",
    markQ: "دوسي على كل مركبة عشان تحطي عليها علامة ✔ وهتلاقي دايرة ⭕ بتطلع في عمودها من تحت لفوق!",
    tableQ: "دلوقتي عدّي الدوائر ⭕ في كل عمود، واكتبي العدد في الجدول تحت كل مركبة. دوسي على الخانة واختاري الرقم!",
    columnHint: "عدّي الدوائر ⭕ اللي في العمود ده واحدة واحدة على صوابعك... طلعوا كام دايرة؟ 🤔",
    verify: "هيا نتحقق ✅: 8 + 6 + 4 + 5 + 4 = 27 — عدد الدوائر يساوي عدد الصور كلها!",
    done: "ماشاء الله عليكي يا بطلة! 🎉 نقلتي أعداد المركبات كلها صح!"
  },
  fruits: {
    key: "fruits",
    station: "natadarrab",
    title: "أعداد الفواكه",
    discover: "هيا نكتشف عدد الفواكه! 🍓",
    task1: "(1) هيا نكتب اسم الفاكهة الناقص، ونوضّح عدد الفواكه في رسم بياني.",
    task2: "(2) هيا ننقل الأعداد من الرسم البياني إلى جدول.",
    total: 27,
    categories: [
      { id: "banana", name: "موز",     emoji: "🍌", count: 7, color: "#eab308" },
      { id: "straw",  name: "فراولة",  emoji: "🍓", count: 5, color: "#e11d48" },
      { id: "orange", name: "برتقال",  emoji: "🍊", count: 4, color: "#f97316" },
      { id: "grape",  name: "عنب",     emoji: "🍇", count: 6, color: "#8b5cf6" },
      { id: "apple",  name: "تفاح",    emoji: "🍎", count: 5, color: "#0ea5e9" }
    ],
    rows: [
      ["banana","grape","straw","orange","apple","grape","straw","banana","straw"],
      ["straw","apple","grape","banana","grape","banana","orange","apple","banana"],
      ["orange","apple","banana","grape","straw","orange","apple","grape","banana"]
    ],
    missing: "apple",
    missingQ: "في فاكهة اسمها ناقص تحت الرسم البياني! 😮 مين هي الفاكهة اللي في الصور ومش مكتوب اسمها؟",
    missingChoices: ["apple", "grape", "orange"],
    missingHint: "فاكهة حمرا مقرمشة وحلوة... بنعمل منها عصير! مش الفراولة... دي بتقع من شجرة التفاح 🌳",
    markQ: "دوسي على كل فاكهة عشان تحطي عليها علامة ✔ والدايرة ⭕ هتطلع في عمودها من تحت لفوق!",
    tableQ: "عدّي الدوائر ⭕ في كل عمود واكتبي العدد في الجدول تحت كل فاكهة!",
    columnHint: "عدّي الدوائر ⭕ اللي في العمود ده واحدة واحدة... كام دايرة عدّيتي؟ 🤔",
    verify: "هيا نتحقق ✅: 7 + 5 + 4 + 6 + 5 = 27 — عدد الدوائر يساوي عدد الصور كلها!",
    done: "برافو عليكي يا رحمة! 🎉 الفواكه كلها اتعدّت صح!"
  },
  animals: {
    key: "animals",
    station: "muhawala",
    title: "أعداد الحيوانات",
    discover: "(1) هيا نكتشف عدد الحيوانات. 🦁",
    task1: "① هيا نكتب اسم الحيوان الناقص، ونوضّح عدد الحيوانات في رسم بياني.",
    task2: "② هيا ننقل الأعداد من الرسم البياني إلى جدول.",
    total: 26,
    categories: [
      { id: "camel", name: "جمل",   emoji: "🐪", count: 3, color: "#b45309" },
      { id: "croc",  name: "تمساح", emoji: "🐊", count: 8, color: "#059669" },
      { id: "lion",  name: "أسد",   emoji: "🦁", count: 6, color: "#f59e0b" },
      { id: "goat",  name: "ماعز",  emoji: "🐐", count: 4, color: "#64748b" },
      { id: "giraf", name: "زرافة", emoji: "🦒", count: 5, color: "#f97316" }
    ],
    rows: [
      ["camel","croc","lion","goat","croc","camel","goat","giraf","croc"],
      ["croc","lion","giraf","croc","lion","giraf","croc","croc","giraf"],
      ["lion","goat","lion","giraf","camel","lion","croc","goat"]
    ],
    missing: "giraf",
    missingQ: "في حيوان اسمه ناقص تحت الرسم البياني! 😮 مين الحيوان اللي في الصور ومش مكتوب اسمه؟",
    missingChoices: ["giraf", "lion", "camel"],
    missingHint: "حيوان رقبته طوووويلة أووي 🦒 بياكل ورق الشجر العالي! شفتيه في الصور؟",
    markQ: "دوسي على كل حيوان عشان تحطي عليها علامة ✔ والدايرة ⭕ هتطلع في عمودها من تحت لفوق!",
    tableQ: "عدّي الدوائر ⭕ في كل عمود واكتبي العدد في الجدول تحت كل حيوان!",
    columnHint: "عدّي الدوائر ⭕ اللي في العمود ده بهدوء... واحدة... اتنين... كام لحد ما تخلصي؟ 🤔",
    verify: "هيا نتحقق ✅: 3 + 8 + 6 + 4 + 5 = 26 — عدد الدوائر يساوي عدد الصور كلها!",
    done: "يا سلام عليكي! 🎉 الحيوانات كلها اتعدّت صح!"
  },
  veggies: {
    key: "veggies",
    station: "muhawala",
    title: "أعداد الخضروات",
    discover: "(2) هيا نكتشف عدد الخضروات. 🍅",
    task1: "① هيا نكتب اسم الخضار الناقص، ونوضّح عدد الخضروات في رسم بياني.",
    task2: "② هيا ننقل الأعداد من الرسم البياني إلى جدول.",
    total: 30,
    categories: [
      { id: "tomato", name: "طماطم",      emoji: "🍅", count: 5, color: "#dc2626" },
      { id: "corn",   name: "ذرة",        emoji: "🌽", count: 9, color: "#eab308" },
      { id: "eggpl",  name: "باذنجان",    emoji: "🍆", count: 3, color: "#7c3aed" },
      { id: "pepper", name: "فلفل أخضر",  emoji: "🫑", count: 7, color: "#16a34a" },
      { id: "potato", name: "بطاطس",      emoji: "🥔", count: 2, color: "#b45309" },
      { id: "onion",  name: "بصل",        emoji: "🧅", count: 4, color: "#ec4899" }
    ],
    rows: [
      ["tomato","pepper","onion","corn","pepper","corn","tomato","pepper","corn"],
      ["corn","potato","corn","tomato","eggpl","corn","onion","pepper","corn","onion","tomato"],
      ["eggpl","onion","corn","pepper","potato","corn","pepper","eggpl","tomato","pepper"]
    ],
    missing: "onion",
    missingQ: "في خضار اسمه ناقص تحت الرسم البياني! 😮 مين الخضار اللي في الصور ومش مكتوب اسمه؟",
    missingChoices: ["onion", "potato", "eggpl"],
    missingHint: "خضار بيخلي عينينا تدمع واحنا بنقطّعه 😭 وبيتحط في كل الأكل تقريبًا!",
    markQ: "دوسي على كل خضار عشان تحطي عليها علامة ✔ والدايرة ⭕ هتطلع في عمودها من تحت لفوق!",
    tableQ: "عدّي الدوائر ⭕ في كل عمود واكتبي العدد في الجدول تحت كل خضار!",
    columnHint: "عدّي الدوائر ⭕ اللي في العمود ده واحدة واحدة... كام دايرة طلعوا؟ 🤔",
    verify: "هيا نتحقق ✅: 5 + 9 + 3 + 7 + 2 + 4 = 30 — عدد الدوائر يساوي عدد الصور كلها!",
    done: "عاش يا بطلة! 🎉 الخضروات كلها اتعدّت صح!"
  }
};

/* طريقة الحل — صفحة 7 (حل مسألة المركبات خطوة بخطوة) */
const TARIQA = {
  intro: "تعالي يا قمر نشوف حل مسألة المركبات خطوة بخطوة، زي الكتاب بالظبط 🪜",
  part1Title: "(1) نكمل الرسم البياني للمركبات",
  steps1: [
    "أولًا، هيا نكتب «سفينة» في المكان الفارغ على يسار «طائرة».",
    "نضع علامة ✔ على صورة سفينة واحدة ونضيف دايرة ⭕ واحدة في الرسم البياني فوق «سفينة»، بدءًا من أسفل.",
    "نكرر وضع العلامة على كل صورة وإضافة ⭕ من أسفل، حتى تنتهي كل الصور.",
    "هيا نتحقق أن العدد الكلي للدوائر ⭕ هو 27 (العدد الكلي للصور)."
  ],
  part2Title: "(2) ننقل الأعداد إلى الجدول",
  steps2: [
    "هيا نحسب عدد الدوائر ⭕ لكل مركبة في الرسم البياني، ونكتب العدد في الجدول.",
    "هيا نتحقق أن مجموع الأعداد في الجدول يساوي 27."
  ],
  watch: "شاهدي الحل بيتحرك قدامك ▶️",
  replay: "شوفيه تاني 🔁",
  tableTitle: "أعداد المركبات"
};

/* رسائل التشجيع والحنان */
const PRAISE = [
  "برافو عليكي يا رحمة! 🌟",
  "صح! إنتي شطورة أووي! 🎉",
  "ماشاء الله عليكي يا بطلة! ⭐",
  "عاش يا قمر! إجابة صحيحة! 💛",
  "يا سلام على الشطارة! 🦄"
];
const WARM_WRONG = [
  "لا يا حبيبتي، قربتي أووي! جربي مرة تانية 💛",
  "مش مشكلة يا بطلة، الغلط أول التعلم! خدي نفس وحاولي تاني 🌈",
  "هممم، مش دي يا قمر... بصي كويس وحاولي مرة كمان ⭐"
];

const FINAL_MSG = "ماشاء الله عليكي يا رحمة! 🏆 خلّصتي الدرس 1-1 كله! إنتي دلوقتي بطلة الرسوم البيانية والجداول! كل النجوم دي بتاعتك ⭐";

/* سجل المقاطع الصوتية (صوت Gacrux) — id => النص */
const CLIPS = {
  "l1-welcome": NALAHAZ.intro,
  "l1-s1-rule": NALAHAZ.rule,
  "l1-s1-note1": NALAHAZ.notes[0].text,
  "l1-s1-note2": NALAHAZ.notes[1].text,
  "l1-s1-note3": NALAHAZ.notes[2].text,
  "l1-s1-golden": NALAHAZ.golden,
  "l1-s1-bridge": NALAHAZ.nohaBridge,
  "l1-s2-discover": BOARDS.vehicles.discover,
  "l1-s2-task1": BOARDS.vehicles.task1,
  "l1-s2-missingq": BOARDS.vehicles.missingQ,
  "l1-s2-missinghint": BOARDS.vehicles.missingHint,
  "l1-s2-markq": BOARDS.vehicles.markQ,
  "l1-s2-tableq": BOARDS.vehicles.task2 + " " + BOARDS.vehicles.tableQ,
  "l1-s2-verify": BOARDS.vehicles.verify,
  "l1-s2-done": BOARDS.vehicles.done,
  "l1-s3-intro": TARIQA.intro,
  "l1-s3-step1": TARIQA.steps1[0],
  "l1-s3-step2": TARIQA.steps1[1],
  "l1-s3-step3": TARIQA.steps1[2],
  "l1-s3-step4": TARIQA.steps1[3],
  "l1-s3-step5": TARIQA.steps2[0],
  "l1-s3-step6": TARIQA.steps2[1],
  "l1-s4-discover": BOARDS.fruits.discover,
  "l1-s4-missingq": BOARDS.fruits.missingQ,
  "l1-s4-missinghint": BOARDS.fruits.missingHint,
  "l1-s4-markq": BOARDS.fruits.markQ,
  "l1-s4-tableq": BOARDS.fruits.task2 + " " + BOARDS.fruits.tableQ,
  "l1-s4-verify": BOARDS.fruits.verify,
  "l1-s4-done": BOARDS.fruits.done,
  "l1-s5a-discover": BOARDS.animals.discover,
  "l1-s5a-missingq": BOARDS.animals.missingQ,
  "l1-s5a-missinghint": BOARDS.animals.missingHint,
  "l1-s5a-verify": BOARDS.animals.verify,
  "l1-s5a-done": BOARDS.animals.done,
  "l1-s5b-discover": BOARDS.veggies.discover,
  "l1-s5b-missingq": BOARDS.veggies.missingQ,
  "l1-s5b-missinghint": BOARDS.veggies.missingHint,
  "l1-s5b-verify": BOARDS.veggies.verify,
  "l1-s5b-done": BOARDS.veggies.done,
  "l1-hint-column": "عدّي الدوائر في العمود واحدة واحدة على صوابعك... كام دايرة طلعوا؟",
  "l1-final": FINAL_MSG,
  "l1-praise1": PRAISE[0],
  "l1-praise2": PRAISE[1],
  "l1-praise3": PRAISE[2],
  "l1-wrong1": WARM_WRONG[0],
  "l1-wrong2": WARM_WRONG[1],
  "l1-wrong3": WARM_WRONG[2]
};
