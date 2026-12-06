// Practice quiz: learning only, not an official test or licence.
// Each question: q (question), a (options), c (index of the correct option), why (shown after answering).
export const QUIZ = {
  ar: [
    { q: "كم منطقة مسموح فيها تطيير الدرون في قطر؟", a: ["منطقتين", "أربع مناطق", "ست مناطق", "أي مكان بعيد عن الدوحة"], c: 1,
      why: "أربع مناطق: الشمالية، الغربية 1، الغربية 2، والجنوبية." },
    { q: "متى يبدأ وينتهي وقت الطيران الصباحي؟", a: ["من 6:00 لين 10:00", "من الشروق لين 9:00 الصبح", "من الشروق لين 12:00 الظهر", "من الفجر لين الشروق"], c: 1,
      why: "الفترة الصباحية من الشروق لين 9:00 الصبح." },
    { q: "ومتى الفترة الثانية؟", a: ["من 12:00 الظهر لين الغروب", "من 2:00 الظهر لين الغروب", "من 4:00 العصر لين 8:00 بالليل", "من الغروب لين نص الليل"], c: 1,
      why: "الفترة الثانية من 2:00 الظهر لين الغروب، يعني ساعة الغروب الذهبية داخل الوقت." },
    { q: "تقدر تطير الساعة 12 الظهر داخل المنطقة؟", a: ["إيه، داخل المنطقة عادي", "لا، الوقت بين 9:00 و 2:00 مو مسموح", "إيه إذا الجو صافي", "إيه إذا ما طرت أعلى من 50 م"], c: 1,
      why: "حتى داخل المنطقة، الطيران بس بالفترتين المحددتين." },
    { q: "وش المرجع الرسمي اللي تشيّكه قبل كل طلعة؟", a: ["هالصفحة", "قوقل ماب", "تطبيق مطراش", "تطبيق الدرون نفسه"], c: 2,
      why: "هالصفحة مساعدة بس، والحدود فيها مرسومة يدوياً. المرجع الرسمي مطراش." },
    { q: "في فويرط، تقدر تطير فوق البحر؟", a: ["إيه، البحر مفتوح", "لا، البحر خارج المنطقة. صوّر الساحل وانت فوق اليابسة", "إيه، بس الصبح", "إيه إذا ما فيه سفن"], c: 1,
      why: "المنطقة الشمالية على اليابسة، والبحر خارجها." },
    { q: "متى تبدأ ترجع بالدرون؟", a: ["لما البطارية توصل 30٪", "لما توصل 10٪", "لما يطلع تنبيه العودة التلقائية", "لما تخلص البطارية"], c: 0,
      why: "30٪ تعطيك وقت كافي ترجع حتى لو الرياح ضدك." },
    { q: "كم لازم يكون ارتفاع العودة التلقائية (RTH)؟", a: ["أقل شي ممكن", "نفس ارتفاعك الحالي", "فوق أعلى عائق حولك", "ما يهم"], c: 2,
      why: "لو رجع الدرون لحاله، لازم يعدّي فوق أي برج أو عمود أو تل بطريقه." },
    { q: "وين تعاير البوصلة؟", a: ["جنب السيارة", "بعيد عن السيارة والحديد", "داخل البيت", "فوق غطا السيارة"], c: 1,
      why: "الحديد والسيارة يخربون قراءة البوصلة." },
    { q: "وين لازم يكون الدرون وانت تطيّره؟", a: ["قدام عينك طول الوقت", "عادي يختفي إذا الشاشة شغالة", "ورا التل عشان اللقطة", "أي مكان داخل المنطقة"], c: 0,
      why: "خل الدرون قدام عينك طول الوقت، مو بس على الشاشة." }
  ],
  en: [
    { q: "How many zones allow drone flying in Qatar?", a: ["Two", "Four", "Six", "Anywhere away from Doha"], c: 1,
      why: "Four zones: North, West 1, West 2 and South." },
    { q: "When does the morning flying window run?", a: ["6:00 to 10:00 AM", "Sunrise to 9:00 AM", "Sunrise to 12:00 noon", "Dawn to sunrise"], c: 1,
      why: "The morning window is sunrise to 9:00 AM." },
    { q: "And the second window?", a: ["12:00 noon to sunset", "2:00 PM to sunset", "4:00 PM to 8:00 PM", "Sunset to midnight"], c: 1,
      why: "The second window is 2:00 PM to sunset, so the evening golden hour is inside it." },
    { q: "Can you fly at 12 noon inside a zone?", a: ["Yes, inside a zone is fine", "No, 9:00 AM to 2:00 PM is closed", "Yes, if the sky is clear", "Yes, below 50 m"], c: 1,
      why: "Even inside a zone, you can only fly during the two windows." },
    { q: "What is the official reference to check before every flight?", a: ["This page", "Google Maps", "The Metrash app", "The drone's own app"], c: 2,
      why: "This page is a helper, and its edges are traced by hand. Metrash is the official reference." },
    { q: "At Fuwairit, can you fly over the sea?", a: ["Yes, the sea is open", "No, the sea is outside the zone. Film the coast from over land", "Yes, in the morning only", "Yes, if there are no boats"], c: 1,
      why: "The North zone is on land; the sea is outside it." },
    { q: "When should you start flying back?", a: ["When the battery reaches 30%", "At 10%", "When the return-to-home alert appears", "When the battery runs out"], c: 0,
      why: "30% leaves enough to get back, even into a headwind." },
    { q: "How high should the return-to-home (RTH) altitude be?", a: ["As low as possible", "Your current height", "Above the tallest obstacle around you", "It doesn't matter"], c: 2,
      why: "If the drone flies home by itself, it has to clear any tower, pole or hill on the way." },
    { q: "Where should you calibrate the compass?", a: ["Next to the car", "Away from the car and metal", "Indoors", "On the car bonnet"], c: 1,
      why: "Metal and cars throw off the compass reading." },
    { q: "Where should the drone be while you fly it?", a: ["In sight the whole time", "Out of sight is fine if the screen works", "Behind the hill for the shot", "Anywhere inside the zone"], c: 0,
      why: "Keep the drone in your own line of sight, not only on the screen." }
  ]
};
