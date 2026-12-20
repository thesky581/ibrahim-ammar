/* Self-study explanations for Unit 1. Each lesson: explanation screens (teach) and a "why" line per question, by position. */
ABJAD.study = ABJAD.study || {};

ABJAD.study.u1l1 = {
  teach: [
    ['Welcome to Arabic',
      `<p>Three things to know before your first letter:</p>
       <ol><li><b>Right to left.</b> Arabic starts on the right side of the page and moves left.</li>
       <li><b>Joined writing.</b> Most letters hold hands with the next letter, like joined-up handwriting. There are no capital letters.</li>
       <li><b>Dots matter.</b> Many letters share one body and differ only in their dots. Always ask: how many dots, and above or below?</li></ol>`,
      [['بَاب', 'door: start reading on the right'], ['تُوت', 'berries']]],

    ['One body, three letters',
      `<p>Your first letters: ب, ت and ث have <b>the same body</b>: a small bowl, like a boat.</p>
       <ul><li>ب has <b>one dot below</b>: b</li>
       <li>ت has <b>two dots above</b>: t</li>
       <li>ث has <b>three dots above</b>: th, as in "think"</li></ul>
       <p>And ا (alif) is a simple standing line. It is the first letter of the alphabet.</p>`,
      [['ب', 'one dot below: b'], ['ت', 'two dots above: t'], ['ث', 'three dots above: th']],
      { try: ['Which letter has two dots above: ب, ت or ث?', '<b>ت</b> (t). ب has one dot below, and ث has three dots above.'] }],

    ['Finding a letter in a word',
      `<p>To find a letter in a word, start on the <b>right</b>. The first letter of the word is the one on the far right.</p>
       <p>In تَمْر (dates), the first letter is ت on the right, then م, then ر on the left.</p>`,
      [['تَمْر', 'dates: ت is on the right'], ['بَيْت', 'house: starts with ب']],
      { try: ['What is the first letter of ثَوْب (a robe)?', '<b>ث</b>, the letter on the far right, with three dots above.'] }],

    ['Remember',
      `<ul><li>Read from <b>right to left</b>.</li>
       <li>ب one dot below, ت two dots above, ث three dots above.</li>
       <li>When letters share a body, the <b>dots</b> tell you which one it is.</li></ul>
       <div class="tip">Tap the speaker buttons as often as you like. Hearing a letter many times is how your ear learns it.</div>`]
  ],
  why: [
    'Arabic starts on the right side and moves left.',
    'ب, ت and ث share one body. Only the number and place of the dots change.',
    'ث has three dots above. That is how you tell it from ت (two dots) and ب (one dot below).',
    'ت has two dots above its bowl.',
    'ب has a single dot under its bowl.',
    'Words start on the right, so the first letter on the right of تَمْر is ت.',
    'بَيْت (house) starts on the right with ب, one dot below.',
    'You heard "taa", the name of ت (two dots above).',
    'You heard "thaa", the name of ث (three dots above).'
  ]
};

ABJAD.study.u1l2 = {
  teach: [
    ['One shape, three letters',
      `<p>ج, ح and خ share the same shape: a curve that opens to the left, with a tail.</p>
       <ul><li>ج has a <b>dot inside</b> the curve: j, as in "jam".</li>
       <li>ح has <b>no dot</b>: a breathy h from the throat.</li>
       <li>خ has a <b>dot above</b>: kh, a soft scratchy sound.</li></ul>`,
      [['جَمَل', 'camel: ج, dot inside'], ['حَلِيب', 'milk: ح, no dot'], ['خُبْز', 'bread: خ, dot above']]],

    ['How to say ح and خ',
      `<p>English has no ح or خ, so they take practice.</p>
       <ul><li><b>ح:</b> breathe out hard, as if you were fogging up a mirror: "hhh". Clean and breathy, no scratch.</li>
       <li><b>خ:</b> like clearing your throat softly, or the "ch" in Scottish "loch".</li></ul>
       <div class="tip">Play the examples and copy them out loud. Saying a sound helps you hear it.</div>`,
      [['حِصَان', 'horse'], ['خَرُوف', 'sheep']],
      { try: ['Which letter is in the middle of نَحْل (bees): the one with no dot?', '<b>ح</b>. No dot at all means ح. A dot inside would be ج, a dot above would be خ.'] }],

    ['Remember',
      `<ul><li>ج dot <b>inside</b>, ح <b>no</b> dot, خ dot <b>above</b>.</li>
       <li>ح is a breathy h, خ is a soft scratch.</li></ul>`]
  ],
  why: [
    'ج is the one with the dot inside its curve.',
    'ح has no dot at all.',
    'خ has one dot above the curve.',
    'خَرُوف (sheep) starts with خ: the dot is above.',
    'حِصَان (horse) starts with ح: no dot.',
    'You heard "jeem", the name of ج.',
    'You heard "khaa", the scratchy letter with a dot above: خ.',
    'You heard "ḥaa", the breathy letter with no dot: ح.',
    ''
  ]
};

ABJAD.study.u1l3 = {
  teach: [
    ['Letters that do not join forward',
      `<p>Most letters join the letter <b>after</b> them. Six letters never do: ا, د, ذ, ر, ز and و.</p>
       <p>They can join the letter <b>before</b> them, but they always leave a small gap after themselves.</p>
       <p>That is why دَار (house) has no joins at all: د, ا and ر are all non-joiners.</p>`,
      [['دَار', 'house: no joins'], ['وَرْد', 'roses: no joins either']]],

    ['Two pairs',
      `<p>These four letters come in two pairs. In each pair, the second one adds <b>one dot above</b>.</p>
       <ul><li>د d and ذ dh (as in "this"). Both sit on the line.</li>
       <li>ر r and ز z. Both dip <b>below</b> the line.</li></ul>`,
      [['دِيك', 'rooster: د'], ['ذِئْب', 'wolf: ذ'], ['رَأْس', 'head: ر'], ['زَيْت', 'oil: ز']],
      { try: ['Is ز the one with a dot or without?', '<b>With a dot.</b> ر has no dot, ز has one dot above.'] }],

    ['Remember',
      `<ul><li>Six non-joiners: ا د ذ ر ز و.</li>
       <li>د/ذ and ر/ز: the dot above makes the second letter.</li>
       <li>ر and ز go below the line, د and ذ stay on it.</li></ul>`]
  ],
  why: [
    'د is one of the six letters that never join the letter after them.',
    'ا د ذ ر ز و are the six letters that never join forward.',
    'ر has no dot; ز has one dot above.',
    'د has no dot; ذ has one dot above.',
    'ذِئْب (wolf) starts with ذ, the one with a dot above.',
    'رَأْس (head) starts with ر, no dot, dipping below the line.',
    'You heard "zaay", the name of ز (r shape with a dot).',
    'You heard "daal", the name of د.',
    'د, ا and ر are all non-joiners, so دَار has no joins at all.'
  ]
};

ABJAD.study.u1l4 = {
  teach: [
    ['س and ش',
      `<p>س is a plain <b>s</b>: three little teeth and a tail.</p>
       <p>Add <b>three dots above</b> and you get ش, which says <b>sh</b>.</p>`,
      [['سَمَك', 'fish: s'], ['شَمْس', 'sun: sh']]],

    ['Heavy letters',
      `<p>Arabic has four "heavy" letters: ص, ض, ط, ظ. You meet the first two here.</p>
       <p>To say a heavy letter, pull your tongue low and back and round your lips a little. The sound becomes deeper, and so does the vowel next to it.</p>
       <ul><li>ص is a heavy s.</li>
       <li>ض is a heavy d. It is the same shape as ص with <b>one dot above</b>.</li></ul>`,
      [['صَيْف', 'summer: heavy s'], ['ضَوْء', 'light: heavy d']]],

    ['Light or heavy changes the word',
      `<p>Light and heavy letters are different letters, so they make different words:</p>
       <p>سَيْف with light س = <b>sword</b>, but صَيْف with heavy ص = <b>summer</b>.</p>
       <div class="tip">Listen to the vowel after the letter. After a heavy letter, "a" sounds deeper, closer to the "a" in "father".</div>`,
      [['سَيْف', 'sword (light s)'], ['صَيْف', 'summer (heavy s)']],
      { try: ['Which one is heavy: س or ص?', '<b>ص</b>. It is the heavy partner of س.'] }],

    ['Remember',
      `<ul><li>س s, ش sh (three dots).</li>
       <li>ص heavy s, ض heavy d (ص with a dot).</li>
       <li>The four heavy letters are ص ض ط ظ.</li></ul>`]
  ],
  why: [
    'ص is the heavy partner of س: deeper, with the tongue pulled back.',
    'ش is س with three dots above, and it says "sh".',
    'ض is ص with one dot above.',
    'You heard the deep, heavy s of صَيْف (summer).',
    'You heard the light s of سَيْف (sword).',
    'سَيْف with a light s means sword; صَيْف with a heavy s means summer.',
    'شَجَرَة (tree) starts with ش, three dots above.',
    'ض is one of the four heavy letters: ص ض ط ظ.'
  ]
};

ABJAD.study.u1l5 = {
  teach: [
    ['ط and ظ',
      `<p>These are the last two heavy letters.</p>
       <ul><li>ط is a heavy <b>t</b>. Its shape is a loop with a tall stick.</li>
       <li>ظ is the same shape with <b>one dot above</b>: a heavy "th" as in "this".</li></ul>
       <p>Compare تِين (figs, light t) with طِين (mud, heavy t).</p>`,
      [['تِين', 'figs: light t'], ['طِين', 'mud: heavy t'], ['ظِلّ', 'shade: ظ']]],

    ['The throat letters ع and غ',
      `<p><b>ع</b> (ʿayn) has no sound in English. Tighten the middle of your throat, as if you were about to lift something heavy, and let a voiced sound squeeze out.</p>
       <p><b>غ</b> (ghayn) is the same shape with a dot. It sounds like gargling, or the French r.</p>`,
      [['عَيْن', 'eye: ع'], ['غَزَال', 'gazelle: غ']],
      { try: ['Which has a dot: ع or غ?', '<b>غ</b>. ع has no dot; غ has one dot above.'] }],

    ['Remember',
      `<ul><li>ط heavy t, ظ heavy th (ط with a dot).</li>
       <li>ع a squeezed throat sound, غ a gargle (ع with a dot).</li>
       <li>All four heavy letters: ص ض ط ظ.</li></ul>
       <div class="tip">ع is hard for everyone at first. Play عَيْن many times and copy it. It gets easier.</div>`]
  ],
  why: [
    'ط is the heavy t, the partner of light ت.',
    'غ is ع with one dot above.',
    'ظ is ط with one dot above.',
    'You heard the deep t of طِين (mud), not the light t of تِين (figs).',
    'غُرْفَة (room) starts with غ, the one with a dot.',
    'عُصْفُور (sparrow) starts with ع, no dot.',
    'You heard the squeezed throat sound of ع in عَيْن.',
    ''
  ]
};

ABJAD.study.u1l6 = {
  teach: [
    ['ف and ق',
      `<p>ف and ق have similar heads, but:</p>
       <ul><li>ف has <b>one dot</b> and sits on the line: f.</li>
       <li>ق has <b>two dots</b> and dips <b>below</b> the line: q.</li></ul>
       <p>ق is said very far back in the throat, much deeper than k.</p>`,
      [['فَم', 'mouth: f'], ['قَلْب', 'heart: deep q']]],

    ['ك and ل',
      `<p>ك is a plain <b>k</b>, made at the back of the mouth (not the throat). ل is <b>l</b>, a tall letter with a hook.</p>
       <p>Careful: ق and ك sound close but they are different letters. قَلْب is "heart" and كَلْب is "dog".</p>`,
      [['قَلْب', 'heart'], ['كَلْب', 'dog']],
      { try: ['Which word means "dog": قَلْب or كَلْب?', '<b>كَلْب</b>, with ك; قَلْب with the deep ق means "heart".'] }],

    ['A special shape: لا',
      `<p>When ل is followed by ا, they join into one special shape: لا (laa). It is also a word on its own: <b>no</b>.</p>`,
      [['لا', 'no: lām + alif']]],

    ['Remember',
      `<ul><li>ف one dot, on the line. ق two dots, below the line, deep sound.</li>
       <li>ك k, ل l.</li>
       <li>ل + ا = لا, which means "no".</li></ul>`]
  ],
  why: [
    'ف has one dot; ق has two.',
    'You heard the deep ق of قَلْب (heart), not the ك of كَلْب (dog).',
    'كَلْب with ك means dog; قَلْب with ق means heart.',
    'ل followed by ا joins into the special shape لا.',
    'لا is lām + alif, and it means "no".',
    'كُرَة (ball) starts with ك.',
    'قِطّ (cat) starts with ق, the one with two dots.',
    'You heard "laam", the name of ل.'
  ]
};

ABJAD.study.u1l7 = {
  teach: [
    ['م, ن and ه',
      `<p>م is <b>m</b>: a small round head with a tail. ن is <b>n</b>: a deep bowl with <b>one dot above</b>.</p>
       <p>ه is <b>h</b>, a soft breath. It changes its look a lot: هـ at the start, ـهـ in the middle, ـه at the end.</p>`,
      [['مَاء', 'water: m'], ['نَهْر', 'river: n, then ه in the middle']]],

    ['و and ي do two jobs',
      `<p>و and ي can be a consonant <b>or</b> a long vowel.</p>
       <ul><li>At the start of a syllable they are consonants: و = <b>w</b>, ي = <b>y</b>.</li>
       <li>After a vowel they stretch it: و = long <b>oo</b>, ي = long <b>ee</b>.</li></ul>`,
      [['وَلَد', 'boy: و is w'], ['نُور', 'light: و is a long oo'], ['يَوْم', 'day: ي is y'], ['فِيل', 'elephant: ي is a long ee']],
      { try: ['In سُور (a wall), is و "w" or a long "oo"?', '<b>A long oo</b>: soor. It comes after the u-sound of سُ, so it stretches it.'] }],

    ['Remember',
      `<ul><li>م m, ن n (one dot above a deep bowl), ه h (many shapes).</li>
       <li>و: w or long oo. ي: y or long ee (two dots below).</li></ul>`]
  ],
  why: [
    'In نُور the و comes after a "u" sound, so it stretches it into a long oo.',
    'In فِيل the ي comes after an "i" sound, so it is a long ee.',
    'ي has two dots below. ت has two dots above.',
    'ن has one dot above a deep bowl. ب has its dot below.',
    'هـ is how ه looks at the start of a word.',
    'You heard "meem", the name of م.',
    'You heard "yaa", the name of ي.',
    'وَلَد (boy) starts with و, which is a "w" here.'
  ]
};

ABJAD.study.u1l8 = {
  teach: [
    ['Why letters change shape',
      `<p>Because letters join, most of them have <b>four shapes</b>: alone, at the start, in the middle and at the end of a word.</p>
       <p>The rule of thumb: start and middle shapes are <b>short</b>, because they reach out to the next letter. The end and alone shapes keep their <b>tail</b>.</p>`,
      [['بَاب', 'ب at the start (short) and at the end (with tail)']]],

    ['The letters that change most',
      `<p>Most letters just lose their tail. Three change more, so learn them well:</p>
       <ul><li>ع: عـ at the start, ـعـ in the middle, ـع at the end.</li>
       <li>ه: هـ at the start, ـهـ in the middle, ـه at the end.</li>
       <li>ك: كـ at the start, ـكـ in the middle, ـك at the end.</li></ul>`,
      [['شَعْر', 'hair: ع in the middle'], ['وَجْه', 'face: ه at the end'], ['كَعْك', 'cake: ك at the start and at the end']],
      { try: ['In نَهْر (river), which shape of ه do you see?', '<b>The middle shape</b> ـهـ, because ه sits between ن and ر.'] }],

    ['Spelling a word',
      `<p>To spell a word, take it apart from right to left. Each letter in its joined shape is still the same letter.</p>
       <p>قَلَم (pen) = ق + ل + م, and كَتَبَ (he wrote) = ك + ت + ب.</p>`,
      [['قَلَم', 'q + l + m'], ['كَتَبَ', 'k + t + b'], ['بَحْر', 'b + ḥ + r: sea']],
      { try: ['Spell شَمْس (sun).', '<b>ش + م + س</b>. Start on the right: ش with three dots, then م, then س at the end.'] }],

    ['Remember',
      `<ul><li>Start and middle shapes are short; end shapes keep the tail.</li>
       <li>Watch ع, ه and ك: they change the most.</li>
       <li>Spell from the right, one letter at a time.</li></ul>`]
  ],
  why: [
    'Read قَلَم from the right: ق (two dots), ل, then م.',
    'بَحْر is ب, then ح with no dot, then ر.',
    'شَمْس is ش (three dots), then م, then س (no dots).',
    'ـعـ is joined on both sides, so it is the middle shape of ع.',
    'ـه is joined only on its right side, so it is the end shape.',
    'كـ is joined only on its left side, ready for the next letter, so it is the start shape.',
    'كَتَبَ is ك + ت + ب, all with fatḥa: ka-ta-ba.',
    'ه sits between ن and ر in نَهْر, so it takes its middle shape.'
  ]
};

ABJAD.study.u1l9 = {
  teach: [
    ['Letters that look alike',
      `<p>These groups share a body and differ only in their dots. When you are unsure, count the dots and check above or below:</p>
       <ul><li>ب ت ث ن ي</li><li>ج ح خ</li><li>د ذ / ر ز</li><li>س ش / ص ض / ط ظ</li><li>ع غ / ف ق</li></ul>`,
      [['نَار', 'fire'], ['نُور', 'light']]],

    ['Letters that sound alike',
      `<p>Some pairs sound close to an English ear. The first is light, the second deep or from the throat:</p>
       <ul><li>س / ص and ت / ط and د / ض and ذ / ظ: light and heavy.</li>
       <li>ك / ق: k and the deep q.</li>
       <li>ه / ح: a soft h and a breathy throat h.</li></ul>
       <p>Changing one of them changes the word, so listen closely.</p>`,
      [['كَلْب', 'dog'], ['قَلْب', 'heart']],
      { try: ['Which is the heavy one: س or ص?', '<b>ص</b>. The heavy letters are ص ض ط ظ.'] }],

    ['Remember',
      `<ul><li>Look-alikes: count the dots.</li>
       <li>Sound-alikes: listen for light or heavy, front or throat.</li></ul>
       <div class="tip">This is the end of the alphabet. Next comes a short review, then the unit exam.</div>`]
  ],
  why: [
    'ب ت ث share exactly the same body; only the dots change.',
    'ش has three dots above and three little teeth.',
    'ن has one dot above its deep bowl.',
    'You heard ك (k) at the start: كَلْب, dog. قَلْب starts with the deep ق.',
    'You heard the soft h of هَوَاء (air).',
    'س is light. ص ط ظ are heavy letters.',
    'ع and غ differ only by the dot on غ.',
    'ق dips below the line; ف stays on it.',
    ''
  ]
};
