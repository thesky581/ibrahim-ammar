/* Self-study explanations for Unit 2. Each lesson: explanation screens (teach) and a "why" line per question, by position. */
ABJAD.study = ABJAD.study || {};

ABJAD.study.u2l1 = {
  teach: [
    ['Letters need vowels',
      `<p>Most Arabic letters stand for a consonant only. The letter ب on its own is just <b>b</b>. It doesn't tell you if the word says ba, bu or bi.</p>
       <p>Think of English with no vowels: <b>bt</b> could be bat, bit or but. Arabic solves this with three small marks written on the letter. They are called <b>ḥarakāt</b> (حَرَكَات), which means "movements": they make the letter move into a sound.</p>
       <p>In this lesson you learn the three short vowel marks: <b>a</b>, <b>u</b> and <b>i</b>.</p>`,
      [['بَ', 'ba'], ['بُ', 'bu'], ['بِ', 'bi']]],

    ['Fatḥa: the sound a',
      `<p><b>Fatḥa</b> is a small slanted line <b>above</b> the letter: ـَ</p>
       <p>It adds a short <b>a</b>, like the a in "cat". So ب with fatḥa, بَ, is <b>ba</b>.</p>
       <div class="tip">Keep it short and quick. Fatḥa is not a long "aa".</div>`,
      [['بَ', 'ba'], ['تَ', 'ta'], ['سَ', 'sa'], ['مَ', 'ma']],
      { try: ['How do you read نَ?', '<b>na</b>. The line above is fatḥa, so ن (n) + a = na.'] }],

    ['Ḍamma: the sound u',
      `<p><b>Ḍamma</b> is a tiny curl <b>above</b> the letter that looks like a small و: ـُ</p>
       <p>It adds a short <b>u</b>, like the u in "put". So بُ is <b>bu</b>.</p>
       <div class="tip">A memory trick: ḍamma looks like a little و, and و is the letter for the "oo" sound.</div>`,
      [['بُ', 'bu'], ['دُ', 'du'], ['نُ', 'nu'], ['لُ', 'lu']],
      { try: ['How do you read كُ?', '<b>ku</b>. The little و shape above is ḍamma, so ك (k) + u = ku.'] }],

    ['Kasra: the sound i',
      `<p><b>Kasra</b> is a small slanted line <b>below</b> the letter: ـِ</p>
       <p>It adds a short <b>i</b>, like the i in "sit". So بِ is <b>bi</b>.</p>
       <div class="tip">Kasra is the only one of the three written below. Think: the "i" sound sits low.</div>`,
      [['بِ', 'bi'], ['سِ', 'si'], ['مِ', 'mi'], ['قِ', 'qi']],
      { try: ['Which one says <b>ti</b>: تَ, تُ or تِ?', '<b>تِ</b>. "i" is kasra, and kasra is the line below the letter.'] }],

    ['Reading a whole word',
      `<p>Now put the marks together. To read a word:</p>
       <ol><li>Start on the <b>right</b>. Arabic is read from right to left.</li>
       <li>Say each letter with the sound of its mark.</li>
       <li>Join the sounds together, without stopping.</li></ol>
       <p>كَتَبَ: كَ <b>ka</b> + تَ <b>ta</b> + بَ <b>ba</b> = <b>kataba</b>, "he wrote".</p>`,
      [['كَتَبَ', 'ka-ta-ba: he wrote'], ['جَلَسَ', 'ja-la-sa: he sat'], ['كُتُبٌ', 'ku-tu-bun: books']],
      { try: ['Read ذَهَبَ. (ذ sounds like "th" in "this", ه is h.)', '<b>dha-ha-ba</b>, "he went". Every letter has fatḥa, so each one says "a".'] }],

    ['Remember',
      `<ul><li><b>Fatḥa</b> ـَ line above = <b>a</b></li>
       <li><b>Ḍamma</b> ـُ little و above = <b>u</b></li>
       <li><b>Kasra</b> ـِ line below = <b>i</b></li></ul>
       <p>Read right to left, one letter and its mark at a time.</p>
       <div class="tip">Most books for adults leave these marks out, but learners' books and the Qur'an keep them. This course always shows them, so you can always read the sound. Tap any speaker button to hear it again.</div>`]
  ],
  why: [
    'Fatḥa is the small slanted line above the letter: بَ = ba.',
    'Ḍamma looks like a tiny و above the letter: بُ = bu.',
    'Kasra is the only short vowel written below the letter: بِ = bi.',
    'The line above is fatḥa, so سَ = sa.',
    'The little و shape above is ḍamma, so مُ = mu.',
    'The line below is kasra, so لِ = li.',
    'You heard "u", which is ḍamma, the little و above: بُ.',
    'You heard "i", which is kasra, the line below: تِ.',
    'You heard "a", which is fatḥa: دَ; ذَ has a dot and sounds like "th" in "this".',
    'You heard "s" with "u": سُ; شُ has three dots and sounds like "sh".',
    'Every letter has fatḥa: كَ ka + تَ ta + بَ ba = kataba.',
    'All three letters have fatḥa: جَ ja + لَ la + سَ sa = jalasa, "he sat".',
    'Three fatḥas: dha-ha-ba, "he went". The first letter is ذ (dh), not د (d).',
    'Kasra is the only one of the three short vowels written below the letter.'
  ]
};

ABJAD.study.u2l2 = {
  teach: [
    ['Sukūn: stop, no vowel',
      `<p>Sometimes a letter has <b>no vowel</b> at all. Arabic shows this with a small circle above the letter, the <b>sukūn</b>: ـْ</p>
       <p>It means: say the consonant and close the sound. Don't add any a, u or i.</p>
       <p>مِنْ = <b>min</b> (from). The م has kasra (mi), and the ن has sukūn (n): mi + n = min.</p>`,
      [['مِنْ', 'min: from'], ['هَلْ', 'hal: a question word'], ['قُمْ', 'qum: stand up!']]],

    ['Reading a word with sukūn',
      `<p>A letter with sukūn closes the syllable before it. Read the word in pieces:</p>
       <p>بِنْتٌ: بِنْ <b>bin</b> + تٌ <b>tun</b> = <b>bintun</b>, a girl.</p>
       <p>كَلْبٌ: كَلْ <b>kal</b> + بٌ <b>bun</b> = <b>kalbun</b>, a dog.</p>
       <div class="tip">Don't add a little vowel after a sukūn letter. "Kal-b", not "ka-la-b".</div>`,
      [['بِنْتٌ', 'bin-tun: a girl'], ['كَلْبٌ', 'kal-bun: a dog'], ['شَمْسٌ', 'sham-sun: a sun']],
      { try: ['How do you read قَدْ?', '<b>qad</b>. ق has fatḥa (qa) and د has sukūn (d): qa + d = qad.'] }],

    ['Remember',
      `<ul><li>Sukūn ـْ = no vowel: just the consonant.</li>
       <li>It closes the syllable: كَلْ-بٌ, kal-bun.</li></ul>`]
  ],
  why: [
    'The small circle (sukūn) means the letter has no vowel at all.',
    'مِ is "mi", and نْ has sukūn, so it is just "n": min.',
    'هَ is "ha", and لْ has sukūn: hal.',
    'قُ is "qu", and مْ has sukūn: qum.',
    'بِ is "bi", نْ is just "n", then ت: bint.',
    'You heard "lam": لَ with fatḥa, then مْ with sukūn.',
    'You heard "ʿan": عَ with fatḥa, then نْ with sukūn.',
    'قَ is "qa" and دْ has sukūn: qad.',
    'كَ is "ka", لْ has sukūn, then ب: kalb.',
    'Type the two letters ه and ل. The typing box does not need the marks.',
    'Type م then ن. No marks needed.'
  ]
};

ABJAD.study.u2l3 = {
  teach: [
    ['Short and long vowels',
      `<p>The marks you learned (fatḥa, ḍamma, kasra) are <b>short</b> vowels. To make a vowel <b>long</b>, Arabic writes a letter after it:</p>
       <ul><li>fatḥa + ا = <b>aa</b></li>
       <li>ḍamma + و = <b>oo</b></li>
       <li>kasra + ي = <b>ee</b></li></ul>
       <p>Hold a long vowel about twice as long as a short one.</p>`,
      [['بَا', 'baa'], ['بُو', 'boo'], ['بِي', 'bee']]],

    ['Length changes the meaning',
      `<p>Long and short are not just style. They make different words:</p>
       <p>جَمَل (jamal, short a) = <b>camel</b>, but جَمَال (jamaal, long aa) = <b>beauty</b>.</p>
       <p>So listen for length, and look for ا or و or ي after the vowel mark.</p>`,
      [['جَمَل', 'jamal: camel'], ['جَمَال', 'jamaal: beauty'], ['نَار', 'naar: fire'], ['نُور', 'noor: light']],
      { try: ['How do you read سُوق (market)?', '<b>sooq</b>. ḍamma + و makes a long oo.'] }],

    ['More words to read',
      `<p>Read each word slowly first, then at normal speed. Notice where the long vowel is.</p>`,
      [['بَاب', 'baab: door'], ['فِيل', 'feel: elephant'], ['تُوت', 'toot: berries'], ['كَبِير', 'kabeer: big'], ['جَمِيل', 'jameel: beautiful']]],

    ['Remember',
      `<ul><li>ا after fatḥa = aa, و after ḍamma = oo, ي after kasra = ee.</li>
       <li>A long vowel is held twice as long, and it can change the meaning.</li></ul>`]
  ],
  why: [
    'Alif ا after fatḥa makes a long aa.',
    'Wāw و after ḍamma makes a long oo.',
    'Yāʾ ي after kasra makes a long ee.',
    'نُ then و: a long oo, noor.',
    'دِ then ي: a long ee, deen.',
    'You heard a long aa: نَار, fire.',
    'You heard a long oo: سُوق, market.',
    'You heard a long ee: فِيل, elephant.',
    'جَمَل with a short a is camel; جَمَال with a long aa is beauty.',
    'كَبِير has ي after kasra, a long ee. The others have only short vowels.',
    'Type ب ا ب: the alif is the long aa.',
    'Type ن و ر: the و is the long oo.',
    'Type ف ي ل: the ي is the long ee.'
  ]
};

ABJAD.study.u2l4 = {
  teach: [
    ['Shadda: a double letter',
      `<p>The <b>shadda</b> ـّ looks like a small w above a letter. It means the letter is said <b>twice</b>: hold it a moment longer.</p>
       <p>أُمّ = <b>umm</b> (mother), with a long, held m.</p>
       <p>Think of English "book-keeper": the k is held. Shadda works the same way.</p>`,
      [['أُمّ', 'umm: mother'], ['دُبّ', 'dubb: bear']]],

    ['Shadda with a vowel',
      `<p>A shadda usually has a vowel mark with it. Read the letter twice: first closed, then with the vowel.</p>
       <p>سُكَّر: سُك + كَر = <b>suk-kar</b> (sugar).</p>
       <p>مُعَلِّم: مُ + عَل + لِم = <b>mu-ʿal-lim</b> (teacher).</p>`,
      [['سُكَّر', 'suk-kar: sugar'], ['رُمَّان', 'rum-maan: pomegranate'], ['مُعَلِّم', 'mu-ʿal-lim: teacher'], ['قِطَّة', 'qiṭ-ṭa: cat']],
      { try: ['Which letter is doubled in قِطَّة?', '<b>ط</b>. The shadda sits on it: qiṭ-ṭa.'] }],

    ['Remember',
      `<ul><li>Shadda ـّ = say the letter twice.</li>
       <li>Split it: the first half closes one syllable, the second half opens the next.</li></ul>`]
  ],
  why: [
    'Shadda means the letter is said twice.',
    'The م has a shadda, so the m is held: umm.',
    'The ك has a shadda: suk-kar.',
    'You heard the doubled m: rum-maan.',
    'You heard the doubled l: mu-ʿal-lim.',
    'قِطَّة has a shadda on the ط.',
    'The shadda sits on ل: mu-ʿal-lim.',
    'Shadda looks like a small w above the letter.'
  ]
};

ABJAD.study.u2l5 = {
  teach: [
    ['Tanwīn: a vowel plus n',
      `<p>When a vowel mark is written <b>twice</b> at the end of a word, add an <b>n</b> sound. This is called <b>tanwīn</b>.</p>
       <ul><li>ـٌ = <b>un</b></li><li>ـً = <b>an</b></li><li>ـٍ = <b>in</b></li></ul>
       <p>Tanwīn usually means "a" or "an": كِتَابٌ = kitaabun, <b>a book</b>.</p>`,
      [['كِتَابٌ', 'kitaabun: a book'], ['كِتَابًا', 'kitaaban: a book'], ['كِتَابٍ', 'kitaabin: a book']]],

    ['Why three endings?',
      `<p>All three mean "a book". The ending changes with the word's <b>job</b> in the sentence (doer, object, after a preposition). You will learn this properly in Unit 6. For now, just read what you see.</p>`,
      [['بَيْتٌ', 'baytun: a house']]],

    ['Tanwīn -an and its alif',
      `<p>Tanwīn <b>an</b> usually comes with an extra alif: كِتَابًا. This alif is <b>not</b> read as a long aa. It only carries the -an.</p>
       <p>No alif is added after ة: مَدْرَسَةً.</p>`,
      [['شُكْرًا', 'shukran: thank you'], ['أَهْلًا', 'ahlan: welcome'], ['جِدًّا', 'jiddan: very'], ['مَدْرَسَةً', 'madrasatan: a school']],
      { try: ['How do you read شُكْرًا?', '<b>shukran</b>. The alif only carries the -an; it is not a long aa.'] }],

    ['Remember',
      `<ul><li>Double mark = vowel + n: un, an, in.</li>
       <li>It usually means "a / an".</li>
       <li>The alif in ـًا is not read as aa.</li></ul>`]
  ],
  why: [
    'ـٌ (two ḍammas) is read "un": kitaabun.',
    'ـٍ (two kasras) is read "in": kitaabin.',
    'ـً is "an"; the alif after it is not read as aa: shukran.',
    'You heard "baytun", ending in un: ـٌ.',
    'You heard "qalaman", ending in an: ـً.',
    'Two ḍammas, ـٌ, are read "un".',
    'Two kasras under the letter, ـٍ, are read "in".',
    'The alif only carries the tanwīn: ahlan, not ahlaa.',
    'جِدًّا (jiddan) means "very".'
  ]
};

ABJAD.study.u2l6 = {
  teach: [
    ['Tāʾ marbūṭa: ة',
      `<p>ة is a special t that only comes at the <b>end</b> of a word. Most words ending in ة are <b>feminine</b>.</p>
       <ul><li>When you <b>stop</b> on it, say <b>a</b>; the t is silent: مَدْرَسَة = madrasa.</li>
       <li>When the word <b>continues</b> into the next one, say <b>t</b>: مَدْرَسَةُ البَنَاتِ = madrasatu l-banaat.</li></ul>`,
      [['مَدْرَسَة', 'madrasa: school'], ['سَيَّارَة', 'sayyaara: car'], ['طَالِبَة', 'ṭaaliba: female student'], ['شَجَرَة', 'shajara: tree']],
      { try: ['Is طَالِبَة masculine or feminine?', '<b>Feminine</b>, a female student. It ends in ة, and طَالِب without ة is a male student.'] }],

    ['Alif maqṣūra: ى',
      `<p>ى looks like ي but has <b>no dots</b>. It comes only at the end of a word and is read as a long <b>aa</b>.</p>
       <p>With dots, ي = ee or y. Without dots, ى = aa.</p>`,
      [['عَلَى', 'ʿalaa: on'], ['إِلَى', 'ilaa: to'], ['مُسْتَشْفَى', 'mustashfaa: hospital']],
      { try: ['How do you read عَلَى?', '<b>ʿalaa</b>, "on". The dotless ى at the end is a long aa.'] }],

    ['Remember',
      `<ul><li>ة: only at the end; usually feminine; "a" when you stop, "t" when you go on.</li>
       <li>ى: no dots, end of a word, long aa.</li></ul>`]
  ],
  why: [
    'ة only ever comes at the end of a word.',
    'Most words that end in ة are feminine.',
    'When you stop on ة, the t is silent: madrasa.',
    'Dotless ى at the end of a word is a long aa.',
    'عَلَى (ʿalaa) means "on".',
    'إِلَى (ilaa) means "to".',
    'You heard "shajara", tree, ending in ة.',
    'طَالِبَة ends in ة, so it is feminine: a female student.',
    'Type ع ل ى, with the dotless ى at the end.',
    'Type ش ج ر ة, ending with ة.'
  ]
};

ABJAD.study.u2l7 = {
  teach: [
    ['Hamza: a catch in the throat',
      `<p>Hamza ء is a tiny stop in the throat, like the break in "uh-oh".</p>
       <p>At the start of a word it sits on an alif:</p>
       <ul><li>أَ = <b>a</b> and أُ = <b>u</b> (hamza above)</li>
       <li>إِ = <b>i</b> (hamza below)</li></ul>`,
      [['أَب', 'ab: father'], ['أُمّ', 'umm: mother'], ['إِسْلَام', 'islaam']],
      { try: ['Which spelling is read "i" at the start of a word: أ or إ?', '<b>إ</b>. When the hamza sits below the alif, the sound is i.'] }],

    ['Hamza in the middle and at the end',
      `<p>Inside a word, hamza sits on a "seat" that matches the vowels around it:</p>
       <ul><li>on و: سُؤَال (question)</li>
       <li>on a dotless ي: بِئْر (a well)</li>
       <li>alone on the line: سَمَاء (sky)</li></ul>
       <p>The seat is just a holder. The sound is always the same throat stop.</p>`,
      [['سُؤَال', 'suʾaal: question'], ['بِئْر', 'biʾr: well'], ['سَمَاء', 'samaaʾ: sky']]],

    ['Madda: آ',
      `<p>آ is hamza and a long aa written together as one sign: <b>ʾaa</b>.</p>`,
      [['آدَم', 'Aadam: Adam'], ['قُرْآن', 'qurʾaan: Qur\u2019an'], ['آخِر', 'aakhir: last']]],

    ['Remember',
      `<ul><li>Hamza is a short throat stop.</li>
       <li>أ a/u, إ i, and seats ؤ ئ ء in the middle or at the end.</li>
       <li>آ = ʾaa.</li></ul>`]
  ],
  why: [
    'A hamza below the alif, إ, is read "i".',
    'آ is hamza with a long aa: ʾaa.',
    'In سُؤَال the hamza sits on a wāw: ؤ.',
    'In سَمَاء the hamza stands alone at the end, on the line.',
    'You heard "umm": hamza with ḍamma, أُ.',
    'You heard "suʾaal", with the hamza on wāw.',
    'أَب (ab) means father.',
    'آخِر (aakhir) means last.'
  ]
};

ABJAD.study.u2l8 = {
  teach: [
    ['ال means "the"',
      `<p>Put ال (al-) at the front of a word and it means <b>the</b>:</p>
       <p>كِتَابٌ = a book → الكِتَابُ = <b>the</b> book.</p>
       <p>Notice the tanwīn went away. A word with ال <b>never</b> takes tanwīn: it is either "a book" or "the book", never both.</p>`,
      [['كِتَابٌ', 'a book'], ['الكِتَابُ', 'the book'], ['قَمَرٌ', 'a moon'], ['القَمَرُ', 'the moon']]],

    ['Sun letters: the l disappears',
      `<p>Before some letters, the <b>l</b> of ال is not said. Instead, the next letter is doubled with a shadda:</p>
       <p>الشَّمْسُ = <b>ash</b>-shamsu (the sun), not "al-shams".</p>
       <p>These 14 are the <b>sun letters</b>: ت ث د ذ ر ز س ش ص ض ط ظ ل ن</p>
       <div class="tip">A trick: sun letters are made with the tip of the tongue, near where l is made. So the l blends into them.</div>`,
      [['الشَّمْسُ', 'ash-shamsu: the sun'], ['النُّورُ', 'an-nooru: the light'], ['الرَّجُلُ', 'ar-rajulu: the man']]],

    ['Moon letters: the l stays',
      `<p>Before the other 14 letters, the <b>moon letters</b>, you say the l clearly:</p>
       <p>القَمَرُ = <b>al</b>-qamaru (the moon).</p>
       <p>How to know which: look at the letter after ال. If it has a shadda, it is a sun letter.</p>`,
      [['القَمَرُ', 'al-qamaru: the moon'], ['البَابُ', 'al-baabu: the door'], ['الوَلَدُ', 'al-waladu: the boy']],
      { try: ['How do you read السَّمَكُ (the fish)?', '<b>as-samaku</b>. س is a sun letter (see the shadda), so the l is silent.'] }],

    ['Remember',
      `<ul><li>ال = the. No tanwīn with ال.</li>
       <li>Sun letter after ال: l silent, shadda on the letter.</li>
       <li>Moon letter: say al- clearly.</li></ul>`]
  ],
  why: [
    'ال at the front of a word means "the".',
    'ش is a sun letter: the l is silent and ش is doubled.',
    'ق is a moon letter, so the l is said: al-qamar.',
    'ش is made with the tip of the tongue: a sun letter.',
    'ب is made with the lips, not the tongue tip: a moon letter.',
    'ر is a sun letter: ar-rajul.',
    'ك is made at the back of the mouth: a moon letter.',
    'ن is a sun letter, so it takes a shadda: an-nahr.',
    'و is a moon letter: al-walad.',
    'You heard "ad-darsu": د is a sun letter.',
    'A word is either "a ..." (tanwīn) or "the ..." (ال), never both.',
    'ال plus one ḍamma, no tanwīn: al-kitaabu.'
  ]
};

ABJAD.study.u2l9 = {
  teach: [
    ['How to read this text',
      `<p>This is your first reading. Every line is short, and you know all the marks in it.</p>
       <ol><li>Tap each line to hear it.</li>
       <li>Read it yourself slowly, word by word.</li>
       <li>Then read it again at normal speed.</li></ol>
       <p>Two kinds of lines appear: <b>phrases</b> like "a big door", and <b>sentences</b> like "the sun is hot".</p>`],

    ['Phrase or sentence?',
      `<p>Look for ال:</p>
       <ul><li>بَابٌ كَبِيرٌ, with no ال on either word = <b>a big door</b> (a phrase).</li>
       <li>الشَّمْسُ حَارَّةٌ, with ال on the first word only = <b>the sun is hot</b> (a sentence). Arabic needs no word for "is".</li></ul>`,
      [['بَابٌ كَبِيرٌ', 'a big door'], ['الشَّمْسُ حَارَّةٌ', 'the sun is hot']],
      { try: ['What does القَمَرُ جَمِيلٌ mean?', '<b>The moon is beautiful.</b> ال on the first word only, so it is a sentence.'] }]
  ],
  why: [
    'No ال on either word, so it is a phrase: a big door.',
    'ال on the first word only, so it is a sentence: the sun is hot.',
    'البِنْتُ is the girl and طَوِيلَةٌ is tall, with ة because البِنْتُ is feminine.',
    'س is a sun letter, so the l of ال is not said: as-samaa\u02beu.',
    'A phrase with no ال: قَلَمٌ (a pen) then جَدِيدٌ (new).',
    'القَمَرُ (the moon) then جَمِيلٌ (beautiful), with no word for "is".',
    ''
  ]
};

ABJAD.study.u2l10 = {
  teach: [
    ['All the marks together',
      `<p>You now know every mark. Here they are in one place:</p>
       <ul><li>ـَ ـُ ـِ short vowels</li>
       <li>ـْ no vowel, ـّ double letter</li>
       <li>ـً ـٌ ـٍ tanwīn (vowel + n)</li>
       <li>ا و ي long vowels, and ال for "the"</li></ul>`],

    ['A method for long words',
      `<ol><li>Read from the right, one letter and its mark at a time.</li>
       <li>Split the word where a sukūn or shadda closes a syllable.</li>
       <li>Join the pieces and read the whole word again, faster.</li></ol>
       <p>مَكْتَبَةٌ: مَكْ <b>mak</b> + تَ <b>ta</b> + بَ <b>ba</b> + ةٌ <b>tun</b> = <b>maktabatun</b>, a library.</p>`,
      [['مَدْرَسَةٌ', 'mad-ra-sa-tun: a school'], ['مَكْتَبَةٌ', 'mak-ta-ba-tun: a library'], ['مُعَلِّمُونَ', 'mu-ʿal-li-moo-na: teachers'], ['السَّيَّارَةُ', 'as-say-yaa-ra-tu: the car']],
      { try: ['Split and read مُسْتَشْفَى (hospital).', '<b>mus-tash-faa</b>: مُسْ + تَشْ + فَى. The dotless ى at the end is a long aa.'] }]
  ],
  why: [
    'mak (sukūn on ك) + ta + ba + tun: maktabatun.',
    'mu + ʿal (shadda on ل) + li + moo + na: muʿallimoona.',
    'You heard "madrasatun": mad-ra-sa-tun.',
    'You heard "as-sayyaaratu": س is a sun letter, and ي has a shadda.',
    'You heard "mustashfaa", ending in a long aa.',
    'جِدًّا has a shadda on د and tanwīn -an.',
    'ط is a sun letter: aṭ-ṭaalibu, with a shadda on ط.',
    'Type د ر س. No marks needed.',
    'Type ب ي ت.',
    'Type ق م ر.',
    '',
    ''
  ]
};
