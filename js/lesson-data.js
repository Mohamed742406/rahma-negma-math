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

/* محطة نلاحظ — قصة «شنطة اللعب المكركبة» (صفحة 6)
   أسلوب القصة المعتمد: قصة بهدف، معلومة واحدة في خطوة، تفاعل بإيدها،
   تكرار لطيف بمبرر، والمصطلح بعد التجربة.
   3 سيارات + 2 طيارة: فرز ← عدّ بالتعليم ✔ ← برج ⭕ من تحت لفوق
   ← مقارنة بسرعة (رسم بياني) ← العدد بالظبط (جدول) ← القاعدة الذهبية */
const STORY = [
  { id: "s1a", kind: "intro", char: "noha", clip: "l1-s1a",
    say: "يا رحمة! شنطة لعبي وقعت وكل حاجة اتكركبت 😿 تساعديني أعدّها؟",
    btn: "هساعدك! 💛" },
  { id: "s1b", kind: "collect", char: "noha", clip: "l1-s1b",
    say: "شكرًا يا قمر! هاتي السيارات الأول... دوسي على كل سيارة تشوفيها!" },
  { id: "s1c", kind: "count", char: "noha", clip: "l1-s1c",
    say: "عدّي معايا بصوت عالي: واحد... اتنين... تلاتة! دوسي على كل سيارة وهي بتتعدّ." },
  { id: "s1d", kind: "tell", char: "noha", clip: "l1-s1d", scene: "counted",
    say: "برافو عليكي! 🎉 تلات سيارات! يلا نعدهم كمان مرة للتأكيد: واحد... اتنين... تلاتة!" },
  { id: "s1e", kind: "mark-planes", char: "noha", clip: "l1-s1e",
    say: "بصي الحركة الحلوة: لما بنعدّ بنحط علامة ✔ على كل لعبة، عشان منساهاش ومنعدّهاش مرتين! جربي إنتي... دوسي على الطيارات!" },
  { id: "s1f", kind: "tell", char: "noha", clip: "l1-s1f", scene: "towers",
    say: "شفتي؟ كل لعبة اتعلّمت، دايرة ⭕ طلعت من تحت ووقفت في برجها!" },
  { id: "s1g", kind: "tallerq", char: "noha", clip: "l1-s1g",
    say: "دلوقتي من غير عدّ: برج مين الأطول؟ برج السيارات ولا برج الطيارات؟ دوسي على الأطول!",
    good: "عينك شاطرة! 🎉 البرج الأطول يعني العدد الأكتر!", goodClip: "l1-s1g-good" },
  { id: "s1h", kind: "tell", char: "noha", clip: "l1-s1h", scene: "term-graph",
    say: "البرجين الحلوين دول اسمهم رسم بياني! بيقولولك بسرعة مين أكتر ومين أقل، من غير ما تعدّي تاني!" },
  { id: "s1i", kind: "tell", char: "noha", clip: "l1-s1i", scene: "term-table",
    say: "ولو سألتك: الطيارات كام بالظبط؟ نكتبها في ورقة الأعداد دي: سيارة تلاتة، وطيارة اتنين. الورقة دي اسمها جدول، بتحفظ الأعداد زي ما هي!" },
  { id: "s1j", kind: "rule", char: "abqari", clip: "l1-s1j",
    say: "القاعدة الذهبية يا بطلة ⭐ علّمي ✔ وهي بتعدّي، وابني البرج من تحت لفوق! متنسيهاش أبد!" },
  { id: "s1k", kind: "bridge", char: "noha", clip: "l1-s1k",
    say: "شنطتي اترتبت! إنتي أنقذتيني النهاردة 😻 يلا بينا... في مركبات كتير أوي مستنياكي تعدّيها!",
    btn: "يلا نعدّ المركبات ⬅" }
];

/* نموذج بيانات السبورة التفاعلية */
const BOARDS = {
  vehicles: {
    key: "vehicles",
    station: "istaeddu",
    title: "أعداد المركبات",
    discover: "يا رحمة! الطريق زحمة أوي النهاردة 🚗 سيارات وقطارات وطيارات في كل حتة! نهى واقفة مش عارفة تعدّهم... تساعدها؟ يلا نكتشف عدد المركبات مع بعض!",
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
    discover: "سلة الفاكهة وقعت من نهى! 🍓 فراولة وموز وبرتقال اتفرشوا في كل حتة... يلا يا بطلة نعدّها ونرتبها زي ما تعلمنا!",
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
    discover: "ودّينا على حديقة الحيوان! 🦁 الأسد والتمساح والجمل مستخبيين في الصور... يلا نلاقيهم ونعدّهم!",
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
    discover: "دلوقتي دور الخضار! 🍅 ماما طلبت من نهى تعدّ الخضار اللي في السلة... ساعديها تخلصها!",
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

/* طريقة الحل — صفحة 7 (عبقري بيحكي الحل خطوة خطوة زي الحكاية) */
const TARIQA = {
  intro: "أنا عبقري! 🐥 هحكيلك حل مسألة المركبات خطوة خطوة، زي الحكاية بالظبط. اتفرجي واسمعي...",
  part1Title: "(1) نكمل الرسم البياني للمركبات",
  steps1: [
    "أول حاجة: في مركبة اسمها ناقص تحت الرسم! نكتب «سفينة» في المكان الفاضي.",
    "بعدين نعلّم ✔ على سفينة واحدة... ودايرة ⭕ تطلع في برجها من تحت!",
    "ونكمل كده: كل صورة تتعلّم ✔ تطلع لها دايرة ⭕ من تحت لفوق، لحد ما الصور كلها تخلص.",
    "في الآخر نتأكد: كل الدوائر ⭕ مع بعض 27، زي عدد الصور كلها بالظبط!"
  ],
  part2Title: "(2) ننقل الأعداد إلى الجدول",
  steps2: [
    "نعدّ الدوائر ⭕ في كل برج، ونكتب العدد بتاعها في الجدول.",
    "ونتأكد تاني: أعداد الجدول كلها مع بعض 27. تمام كده! ✅"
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

const FINAL_MSG = "ماشاء الله عليكي يا رحمة! 🏆 ساعدتي نهى وعدّيتي المركبات والفاكهة والحيوانات والخضار كله! إنتي دلوقتي بطلة الرسوم البيانية والجداول! كل النجوم دي بتاعتك ⭐";

/* سجل المقاطع الصوتية (صوت Gacrux) — id => النص */
const CLIPS = {
  /* قصة نلاحظ */
  "l1-s1a": STORY[0].say,
  "l1-s1b": STORY[1].say,
  "l1-s1c": STORY[2].say,
  "l1-s1d": STORY[3].say,
  "l1-s1e": STORY[4].say,
  "l1-s1f": STORY[5].say,
  "l1-s1g": STORY[6].say,
  "l1-s1g-good": STORY[6].good,
  "l1-s1h": STORY[7].say,
  "l1-s1i": STORY[8].say,
  "l1-s1j": STORY[9].say,
  "l1-s1k": STORY[10].say,
  /* استعدوا — المركبات */
  "l1-s2-discover": BOARDS.vehicles.discover,
  "l1-s2-task1": BOARDS.vehicles.task1,
  "l1-s2-missingq": BOARDS.vehicles.missingQ,
  "l1-s2-missinghint": BOARDS.vehicles.missingHint,
  "l1-s2-markq": BOARDS.vehicles.markQ,
  "l1-s2-tableq": BOARDS.vehicles.task2 + " " + BOARDS.vehicles.tableQ,
  "l1-s2-verify": BOARDS.vehicles.verify,
  "l1-s2-done": BOARDS.vehicles.done,
  /* طريقة الحل */
  "l1-s3-intro": TARIQA.intro,
  "l1-s3-step1": TARIQA.steps1[0],
  "l1-s3-step2": TARIQA.steps1[1],
  "l1-s3-step3": TARIQA.steps1[2],
  "l1-s3-step4": TARIQA.steps1[3],
  "l1-s3-step5": TARIQA.steps2[0],
  "l1-s3-step6": TARIQA.steps2[1],
  /* هيا نتدرب — الفواكه */
  "l1-s4-discover": BOARDS.fruits.discover,
  "l1-s4-missingq": BOARDS.fruits.missingQ,
  "l1-s4-missinghint": BOARDS.fruits.missingHint,
  "l1-s4-markq": BOARDS.fruits.markQ,
  "l1-s4-tableq": BOARDS.fruits.task2 + " " + BOARDS.fruits.tableQ,
  "l1-s4-verify": BOARDS.fruits.verify,
  "l1-s4-done": BOARDS.fruits.done,
  /* وقت المحاولة — الحيوانات والخضروات */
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
