ABJAD.units.push({
  id: 'u2', title: 'Vowels and reading', ar: 'الحَرَكَاتُ وَالقِرَاءَةُ', desc: 'The small marks that turn letters into sounds, so you can read any word.',
  lessons: [
    { id: 'u2l1', kind: 'sounds', glyph: 'بَ', title: 'Short vowels: a, u, i', desc: 'Fatḥa, ḍamma and kasra: the three short vowels.',
      teach: [
        ['Three small marks', '<p>Arabic writes its short vowels as small marks called <b>ḥarakāt</b>:</p><p><b>Fatḥa</b> <span class="ar">ـَ</span> a small line <b>above</b> the letter = <b>a</b>.<br><b>Ḍamma</b> <span class="ar">ـُ</span> a small wāw <b>above</b> = <b>u</b>.<br><b>Kasra</b> <span class="ar">ـِ</span> a small line <b>below</b> = <b>i</b>.</p>', [['بَ', 'ba'], ['بُ', 'bu'], ['بِ', 'bi'], ['دَ', 'da'], ['دُ', 'du'], ['دِ', 'di']]],
        ['Read three letters', '<p>Put the marks together and you can read words. <span class="ar">كَتَبَ</span> = ka-ta-ba (he wrote).</p><div class="tip">Most books for adults leave the marks out. Learners and the Qur’an use them, and so does this course, so you can always read the sound.</div>', [['كَتَبَ', 'ka-ta-ba: he wrote'], ['ذَهَبَ', 'dha-ha-ba: he went'], ['جَلَسَ', 'ja-la-sa: he sat'], ['كُتُبٌ', 'ku-tu-bun: books']]]
      ],
      q: [
        ['c', 'Which mark is fatḥa (a)?', ['بَ', 'بُ', 'بِ', 'بْ']],
        ['c', 'Which mark is ḍamma (u)?', ['بُ', 'بَ', 'بِ', 'بّ']],
        ['c', 'Which mark is kasra (i)?', ['بِ', 'بَ', 'بُ', 'بٌ']],
        ['c', 'How do you read سَ?', ['sa', 'su', 'si', 's']],
        ['c', 'How do you read مُ?', ['mu', 'ma', 'mi', 'm']],
        ['c', 'How do you read لِ?', ['li', 'la', 'lu', 'l']],
        ['l', 'بُ', ['بُ', 'بَ', 'بِ', 'بْ']],
        ['l', 'تِ', ['تِ', 'تَ', 'تُ', 'تْ']],
        ['l', 'دَ', ['دَ', 'دُ', 'دِ', 'ذَ']],
        ['l', 'سُ', ['سُ', 'سَ', 'سِ', 'شُ']],
        ['c', 'How do you read كَتَبَ?', ['ka-ta-ba', 'ku-tu-bu', 'ki-ti-bi', 'ka-ti-bu']],
        ['c', 'How do you read جَلَسَ?', ['ja-la-sa', 'ju-lu-su', 'ja-li-sa', 'ji-la-sa']],
        ['l', 'ذَهَبَ', ['ذَهَبَ', 'ذُهِبَ', 'ذَهِبَ', 'دَهَبَ']],
        ['c', 'Where is kasra written?', ['Below the letter', 'Above the letter', 'Inside the letter', 'After the word']]
      ] },
    { id: 'u2l2', kind: 'sounds', glyph: 'بْ', title: 'Sukūn: no vowel', desc: 'The little circle that means “stop, no vowel here”.',
      teach: [['Sukūn', '<p><b>Sukūn</b> <span class="ar">ـْ</span> is a small circle above a letter. It means the letter has <b>no vowel</b>: you close the sound.</p><p><span class="ar">مِنْ</span> = min (from). <span class="ar">قُمْ</span> = qum (stand up). <span class="ar">بِنْت</span> = bint (girl).</p>', [['مِنْ', 'min: from'], ['هَلْ', 'hal: a yes/no question word'], ['قُمْ', 'qum: stand up!'], ['بِنْتٌ', 'bintun: a girl'], ['كَلْبٌ', 'kalbun: a dog'], ['شَمْسٌ', 'shamsun: a sun']]]],
      q: [
        ['c', 'What does the sukūn mark mean?', ['The letter has no vowel', 'The letter is doubled', 'Say a long aa', 'Say “an”']],
        ['c', 'How do you read مِنْ?', ['min', 'mina', 'mun', 'man']],
        ['c', 'How do you read هَلْ?', ['hal', 'hala', 'hil', 'hul']],
        ['c', 'How do you read قُمْ?', ['qum', 'qumu', 'qam', 'qim']],
        ['c', 'How do you read بِنْت?', ['bint', 'binat', 'banit', 'bunt']],
        ['l', 'لَمْ', ['لَمْ', 'لِمَ', 'لُمْ', 'لَمَ']],
        ['l', 'عَنْ', ['عَنْ', 'عِنْ', 'عَنَ', 'أَنْ']],
        ['c', 'Which word is read “qad”?', ['قَدْ', 'قِدْ', 'قَدَ', 'قُدْ']],
        ['c', 'Which word is read “kalb” (dog)?', ['كَلْب', 'كَلِب', 'كُلُب', 'قَلْب']],
        ['k', 'Type the word هَلْ (hal)', 'هل'],
        ['k', 'Type the word مِنْ (min)', 'من']
      ] },
    { id: 'u2l3', kind: 'sounds', glyph: 'بَا', title: 'Long vowels: aa, oo, ee', desc: 'ا و ي make vowels long.',
      teach: [
        ['Making a vowel long', '<p>To make a vowel long, write a letter after it:</p><p><span class="ar">ـَا</span> fatḥa + alif = <b>aa</b><br><span class="ar">ـُو</span> ḍamma + wāw = <b>oo</b><br><span class="ar">ـِي</span> kasra + yāʾ = <b>ee</b></p><div class="tip">Hold a long vowel for twice as long as a short one. Length changes meaning: <span class="ar">جَمَل</span> (camel) and <span class="ar">جَمَال</span> (beauty).</div>', [['بَا', 'baa'], ['بُو', 'boo'], ['بِي', 'bee'], ['نَار', 'naar: fire'], ['نُور', 'noor: light'], ['دِين', 'deen: religion']]],
        ['More words', '', [['بَاب', 'baab: door'], ['فِيل', 'feel: elephant'], ['تُوت', 'toot: berries'], ['سُوق', 'sooq: market'], ['كَبِير', 'kabeer: big'], ['جَمِيل', 'jameel: beautiful']]]
      ],
      q: [
        ['c', 'Which letter makes a long aa?', ['ا', 'و', 'ي', 'ه']],
        ['c', 'Which letter makes a long oo?', ['و', 'ا', 'ي', 'ن']],
        ['c', 'Which letter makes a long ee?', ['ي', 'ا', 'و', 'ت']],
        ['c', 'How do you read نُور?', ['noor', 'nur', 'naar', 'neer']],
        ['c', 'How do you read دِين?', ['deen', 'din', 'doon', 'daan']],
        ['l', 'نَار', ['نَار', 'نُور', 'نِير', 'نَر']],
        ['l', 'سُوق', ['سُوق', 'سَاق', 'سِيق', 'شُوق']],
        ['l', 'فِيل', ['فِيل', 'فُول', 'فَال', 'فِل']],
        ['c', 'Which word means “camel”: جَمَل or جَمَال?', ['جَمَل', 'جَمَال', 'Both', 'Neither']],
        ['c', 'Which word has a LONG vowel?', ['كَبِير', 'كَتَبَ', 'جَلَسَ', 'قَلَم']],
        ['k', 'Type بَاب (door)', 'باب'],
        ['k', 'Type نُور (light)', 'نور'],
        ['k', 'Type فِيل (elephant)', 'فيل']
      ] },
    { id: 'u2l4', kind: 'sounds', glyph: 'بّ', title: 'Shadda: double letters', desc: 'The little “w” mark that doubles a letter.',
      teach: [['Shadda', '<p><b>Shadda</b> <span class="ar">ـّ</span> looks like a small w above the letter. It means the letter is said <b>twice</b>: hold it a moment longer.</p><p><span class="ar">أُمّ</span> = umm (mother). <span class="ar">رُمَّان</span> = rum-maan (pomegranate).</p><div class="tip">A vowel can sit with the shadda: <span class="ar">ـَّ</span> is shadda + fatḥa.</div>', [['أُمّ', 'umm: mother'], ['دُبّ', 'dubb: bear'], ['رُمَّان', 'rummaan: pomegranate'], ['سُكَّر', 'sukkar: sugar'], ['مُعَلِّم', 'muʿallim: teacher'], ['قِطَّة', 'qiṭṭa: cat']]]],
      q: [
        ['c', 'What does shadda do?', ['Doubles the letter', 'Removes the vowel', 'Makes a long aa', 'Adds “n”']],
        ['c', 'How do you read أُمّ?', ['umm', 'um', 'amm', 'imm']],
        ['c', 'How do you read سُكَّر?', ['sukkar', 'sukar', 'sakkar', 'sukkur']],
        ['l', 'رُمَّان', ['رُمَّان', 'رُمَان', 'رَمَّان', 'رِمَان']],
        ['l', 'مُعَلِّم', ['مُعَلِّم', 'مُعَلِم', 'مَعْلَم', 'عِلْم']],
        ['c', 'Which word has a shadda?', ['قِطَّة', 'قَلَم', 'كِتَاب', 'بَيْت']],
        ['c', 'In مُعَلِّم, which letter is doubled?', ['ل', 'م', 'ع', 'none']],
        ['c', 'Which mark is shadda?', ['ـّ', 'ـْ', 'ـً', 'ـِ']]
      ] },
    { id: 'u2l5', kind: 'sounds', glyph: 'بً', title: 'Tanwīn: -un, -an, -in', desc: 'Double vowel marks that add an “n” sound.',
      teach: [
        ['Tanwīn', '<p>When a vowel mark is written <b>twice</b>, add an <b>n</b> sound. This is called <b>tanwīn</b>. It usually means “a / an”.</p><p><span class="ar">ـٌ</span> = <b>un</b> &nbsp; <span class="ar">ـً</span> = <b>an</b> &nbsp; <span class="ar">ـٍ</span> = <b>in</b></p>', [['كِتَابٌ', 'kitaabun: a book'], ['كِتَابًا', 'kitaaban: a book'], ['كِتَابٍ', 'kitaabin: a book'], ['بَيْتٌ', 'baytun: a house']]],
        ['Tanwīn with alif', '<p>Tanwīn <b>an</b> <span class="ar">ـً</span> usually comes with an extra alif: <span class="ar">كِتَابًا</span>. The alif is not read as a long aa. No extra alif after <span class="ar">ة</span>: <span class="ar">مَدْرَسَةً</span>.</p><div class="tip">You will learn later why a word ends in -un, -an or -in: it shows the word’s job in the sentence.</div>', [['شُكْرًا', 'shukran: thank you'], ['أَهْلًا', 'ahlan: welcome'], ['جِدًّا', 'jiddan: very'], ['مَدْرَسَةً', 'madrasatan: a school']]]
      ],
      q: [
        ['c', 'How do you read كِتَابٌ?', ['kitaabun', 'kitaaban', 'kitaabin', 'kitaab']],
        ['c', 'How do you read كِتَابٍ?', ['kitaabin', 'kitaabun', 'kitaaban', 'kitaabi']],
        ['c', 'How do you read شُكْرًا?', ['shukran', 'shukraa', 'shukrun', 'shukrin']],
        ['l', 'بَيْتٌ', ['بَيْتٌ', 'بَيْتًا', 'بَيْتٍ', 'بَيْت']],
        ['l', 'قَلَمًا', ['قَلَمًا', 'قَلَمٌ', 'قَلَمٍ', 'قَلَمَا']],
        ['c', 'Which mark is read “un”?', ['ـٌ', 'ـً', 'ـٍ', 'ـُ']],
        ['c', 'Which mark is read “in”?', ['ـٍ', 'ـِ', 'ـٌ', 'ـً']],
        ['c', 'In أَهْلًا, is the final alif read as a long aa?', ['No, it only carries the -an', 'Yes, ahlaa', 'Yes, it is a long a', 'It is silent and there is no n']],
        ['c', 'What does جِدًّا mean?', ['very', 'thank you', 'welcome', 'grandfather']]
      ] },
    { id: 'u2l6', kind: 'sounds', glyph: 'ة', title: 'Tāʾ marbūṭa and alif maqṣūra', desc: 'Two special letters that come at the end of words.',
      teach: [
        ['Tāʾ marbūṭa ة', '<p><span class="ar">ة</span> is a <b>tied tāʾ</b>. It only comes at the end of a word, and it usually marks a <b>feminine</b> word.</p><p>When you stop on it, say <b>a</b> (the t is silent): <span class="ar">مَدْرَسَة</span> = madrasa. When the word continues, say <b>t</b>: <span class="ar">مَدْرَسَةُ البَنَاتِ</span> = madrasatu l-banaat.</p>', [['مَدْرَسَة', 'madrasa: school'], ['سَيَّارَة', 'sayyaara: car'], ['طَالِبَة', 'ṭaaliba: female student'], ['شَجَرَة', 'shajara: tree']]],
        ['Alif maqṣūra ى', '<p><span class="ar">ى</span> looks like yāʾ with <b>no dots</b>. It comes only at the end of a word and is read as a long <b>aa</b>.</p><div class="tip">ي with dots = ee or y. ى without dots = aa.</div>', [['عَلَى', 'ʿalaa: on'], ['إِلَى', 'ilaa: to'], ['مُوسَى', 'Moosaa: Moses'], ['مُسْتَشْفَى', 'mustashfaa: hospital']]]
      ],
      q: [
        ['c', 'Where can ة appear?', ['Only at the end of a word', 'Only at the start', 'Anywhere', 'Only in the middle']],
        ['c', 'Words ending in ة are usually…', ['feminine', 'masculine', 'plural', 'verbs']],
        ['c', 'How do you say مَدْرَسَة when you stop on it?', ['madrasa', 'madrasat', 'madrast', 'madrasee']],
        ['c', 'How is ى (no dots) read?', ['a long aa', 'a long ee', 'y', 'it is silent']],
        ['c', 'Which word means “on”?', ['عَلَى', 'إِلَى', 'عَلِيّ', 'أَعْلَى']],
        ['c', 'Which word means “to”?', ['إِلَى', 'عَلَى', 'إِلَّا', 'أَلَا']],
        ['l', 'شَجَرَة', ['شَجَرَة', 'شَجَر', 'شَاعِرَة', 'سَجَرَة']],
        ['c', 'Which of these words is feminine?', ['طَالِبَة', 'طَالِب', 'كِتَاب', 'قَلَم']],
        ['k', 'Type عَلَى (on)', 'على'],
        ['k', 'Type شَجَرَة (tree)', 'شجرة']
      ] },
    { id: 'u2l7', kind: 'sounds', glyph: 'ء', title: 'Hamza and madda', desc: 'The “catch in the throat” and how it is written.',
      teach: [
        ['Hamza ء', '<p><b>Hamza</b> <span class="ar">ء</span> is a short stop in the throat, like the break in “uh-oh”. It is often written <b>on a seat</b>: on alif <span class="ar">أ إ</span>, on wāw <span class="ar">ؤ</span>, or on a dotless yāʾ <span class="ar">ئ</span>, or alone <span class="ar">ء</span>.</p><p>At the start of a word: <span class="ar">أَ</span> a, <span class="ar">أُ</span> u (hamza above), <span class="ar">إِ</span> i (hamza below).</p>', [['أَب', 'ab: father'], ['أُمّ', 'umm: mother'], ['إِسْلَام', 'islaam'], ['سُؤَال', 'suʾaal: question'], ['بِئْر', 'biʾr: well'], ['سَمَاء', 'samaaʾ: sky']]],
        ['Madda آ', '<p><b>Madda</b> <span class="ar">آ</span> is hamza + long aa written together: <b>ʾaa</b>.</p>', [['آدَم', 'Aadam: Adam'], ['قُرْآن', 'qurʾaan: Qur’an'], ['آخِر', 'aakhir: last']]]
      ],
      q: [
        ['c', 'At the start of a word, which spelling is read “i”?', ['إ', 'أ', 'آ', 'ؤ']],
        ['c', 'What is آ read as?', ['ʾaa: hamza and a long a', 'i', 'u', 'oo']],
        ['c', 'In سُؤَال (question), what seat does the hamza sit on?', ['wāw', 'alif', 'yāʾ', 'no seat']],
        ['c', 'In سَمَاء (sky), how is the hamza written?', ['alone, on the line', 'on alif', 'on wāw', 'on yāʾ']],
        ['l', 'أُمّ', ['أُمّ', 'إِمّ', 'أَمّ', 'آم']],
        ['l', 'سُؤَال', ['سُؤَال', 'سَأَلَ', 'سِوَار', 'سُعَال']],
        ['c', 'Which word means “father”?', ['أَب', 'أُمّ', 'أَخ', 'آب']],
        ['c', 'Which word means “last”?', ['آخِر', 'أَخ', 'آدَم', 'أَخْضَر']]
      ] },
    { id: 'u2l8', kind: 'sounds', glyph: 'ال', title: 'The: ال, sun and moon letters', desc: 'How “al-” is said before different letters.',
      teach: [
        ['ال means “the”', '<p>Arabic puts <span class="ar">ال</span> (al-) at the front of a word to say “<b>the</b>”: <span class="ar">بَيْت</span> a house → <span class="ar">البَيْت</span> the house. A word with <span class="ar">ال</span> never takes tanwīn.</p>', [['كِتَابٌ', 'a book'], ['الكِتَابُ', 'the book'], ['قَمَرٌ', 'a moon'], ['القَمَرُ', 'the moon']]],
        ['Sun letters and moon letters', '<p>Before 14 <b>sun letters</b>, the <span class="ar">ل</span> is silent and the next letter is doubled (shadda): <span class="ar">الشَّمْس</span> = ash-shams.</p><p>Sun letters: <span class="ar">ت ث د ذ ر ز س ش ص ض ط ظ ل ن</span>.</p><p>Before the other 14 <b>moon letters</b>, you say the l: <span class="ar">القَمَر</span> = al-qamar.</p><div class="tip">Trick: the sun letters are made with the tip of the tongue, where the l is made too.</div>', [['الشَّمْسُ', 'ash-shamsu: the sun (sun letter)'], ['القَمَرُ', 'al-qamaru: the moon (moon letter)'], ['النُّورُ', 'an-nooru: the light'], ['البَابُ', 'al-baabu: the door'], ['الرَّجُلُ', 'ar-rajulu: the man'], ['الوَلَدُ', 'al-waladu: the boy']]]
      ],
      q: [
        ['c', 'What does ال mean?', ['the', 'a', 'and', 'in']],
        ['c', 'How do you read الشَّمْس?', ['ash-shams', 'al-shams', 'a-shams', 'al-ashams']],
        ['c', 'How do you read القَمَر?', ['al-qamar', 'aq-qamar', 'a-qamar', 'al-aqmar']],
        ['c', 'Is ش a sun letter or a moon letter?', ['sun letter', 'moon letter']],
        ['c', 'Is ب a sun letter or a moon letter?', ['moon letter', 'sun letter']],
        ['c', 'Is ر a sun letter or a moon letter?', ['sun letter', 'moon letter']],
        ['c', 'Is ك a sun letter or a moon letter?', ['moon letter', 'sun letter']],
        ['c', 'Which word starts with a SUN letter after ال?', ['النَّهْر', 'البَحْر', 'القَلَم', 'الكِتَاب']],
        ['c', 'Which word starts with a MOON letter after ال?', ['الوَلَد', 'الرَّجُل', 'الدَّرْس', 'السَّمَك']],
        ['l', 'الدَّرْسُ', ['الدَّرْسُ', 'الدِّرْعُ', 'الدَّارُ', 'التُّرْسُ']],
        ['c', 'Can a word have both ال and tanwīn?', ['No, never', 'Yes, always', 'Only in the plural', 'Only with sun letters']],
        ['c', 'How do you say “the book”?', ['الكِتَابُ', 'كِتَابٌ', 'الكِتَابٌ', 'كِتَابُ']]
      ] },
    { id: 'u2l9', kind: 'read', title: 'First reading: words', desc: 'Read short words and phrases with all the marks.',
      text: { title: 'كَلِمَاتٌ أُولَى', lines: [
        ['بَابٌ كَبِيرٌ', 'a big door'], ['قَلَمٌ جَدِيدٌ', 'a new pen'], ['بَيْتٌ جَمِيلٌ', 'a beautiful house'],
        ['الشَّمْسُ حَارَّةٌ', 'the sun is hot'], ['القَمَرُ جَمِيلٌ', 'the moon is beautiful'], ['الوَلَدُ صَغِيرٌ', 'the boy is small'],
        ['البِنْتُ طَوِيلَةٌ', 'the girl is tall'], ['السَّمَاءُ زَرْقَاءُ', 'the sky is blue']
      ] },
      v: ['كَبِير|kabeer|big', 'صَغِير|ṣagheer|small', 'جَدِيد|jadeed|new', 'جَمِيل|jameel|beautiful', 'طَوِيل|ṭaweel|tall', 'حَارّ|ḥaarr|hot'],
      q: [
        ['c', 'What does بَابٌ كَبِيرٌ mean?', ['a big door', 'a small door', 'the door is big', 'a new door']],
        ['c', 'What does الشَّمْسُ حَارَّةٌ mean?', ['the sun is hot', 'a hot sun', 'the moon is hot', 'the sun is beautiful']],
        ['c', 'Which line says “the girl is tall”?', ['البِنْتُ طَوِيلَةٌ', 'الوَلَدُ صَغِيرٌ', 'البِنْتُ صَغِيرَةٌ', 'الوَلَدُ طَوِيلٌ']],
        ['c', 'In السَّمَاءُ, is the l pronounced?', ['No, س is a sun letter', 'Yes, س is a moon letter']],
        ['b', 'Build: a new pen', 'قَلَمٌ جَدِيدٌ', 'كَبِيرٌ'],
        ['b', 'Build: the moon is beautiful', 'القَمَرُ جَمِيلٌ', 'الشَّمْسُ'],
        ['s', 'بَيْتٌ جَمِيلٌ', 'a beautiful house']
      ] },
    { id: 'u2l10', kind: 'sounds', glyph: 'قِ', title: 'Reading practice', desc: 'Put every mark together and read whole words.',
      teach: [['All the marks together', '<p>You now know every mark: <span class="ar">ـَ ـُ ـِ</span> short vowels, <span class="ar">ـْ</span> no vowel, <span class="ar">ـّ</span> double, <span class="ar">ـً ـٌ ـٍ</span> tanwīn, long vowels with <span class="ar">ا و ي</span>, and <span class="ar">ال</span>.</p><p>Read slowly, letter by letter, from right to left. Then read the whole word again quickly.</p>', [['مَدْرَسَةٌ', 'mad-ra-sa-tun: a school'], ['مُعَلِّمُونَ', 'mu-ʿal-li-moo-na: teachers'], ['السَّيَّارَةُ', 'as-say-yaa-ra-tu: the car'], ['مَكْتَبَةٌ', 'mak-ta-ba-tun: a library']]]],
      q: [
        ['c', 'How do you read مَكْتَبَةٌ?', ['maktabatun', 'maktubatun', 'makatabun', 'miktabatin']],
        ['c', 'How do you read مُعَلِّمُونَ?', ['muʿallimoona', 'muʿalimuna', 'maʿlamoona', 'muʿallimeena']],
        ['l', 'مَدْرَسَةٌ', ['مَدْرَسَةٌ', 'مُدَرِّسَةٌ', 'مَدَارِسُ', 'دَرْسٌ']],
        ['l', 'السَّيَّارَةُ', ['السَّيَّارَةُ', 'السِّوَارُ', 'الصُّورَةُ', 'السَّائِرُ']],
        ['l', 'مُسْتَشْفَى', ['مُسْتَشْفَى', 'مُسْتَقْبَل', 'مُنْتَدَى', 'مُسْتَوَى']],
        ['c', 'Which word has shadda AND tanwīn?', ['جِدًّا', 'كِتَابٌ', 'سُكَّر', 'نُور']],
        ['c', 'Which word has ال with a sun letter?', ['الطَّالِبُ', 'الكِتَابُ', 'البَيْتُ', 'الفِيلُ']],
        ['k', 'Type the word دَرْس (lesson)', 'درس'],
        ['k', 'Type the word بَيْت (house)', 'بيت'],
        ['k', 'Type the word قَمَر (moon)', 'قمر'],
        ['s', 'مَدْرَسَةٌ', 'a school'],
        ['s', 'الشَّمْسُ', 'the sun']
      ] },
    { id: 'u2r', kind: 'review', title: 'Revision: vowels and signs', desc: 'Short and long vowels, sukūn, shadda, tanwīn and ال together.', from: ['u2l1', 'u2l2', 'u2l3', 'u2l4', 'u2l5', 'u2l6', 'u2l7', 'u2l8'] },
    { id: 'u2t', kind: 'test', title: 'Exam: the vowel maze', desc: 'Short vowels, sukūn, long vowels, shadda, tanwīn, ة ى, hamza and ال.', size: 12 }
  ]
});
