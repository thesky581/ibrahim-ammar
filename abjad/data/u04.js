ABJAD.units.push({
  id: 'u4', title: 'Building sentences', ar: 'الجُمْلَةُ الاِسْمِيَّةُ', desc: 'Pronouns, gender, this and that, adjectives, “my”, “of”, questions and prepositions.',
  lessons: [
    { id: 'u4l1', kind: 'grammar', glyph: 'هُوَ', title: 'I, you, he, she', desc: 'The personal pronouns.',
      v: ['أَنَا|anaa|I', 'أَنْتَ|anta|you (boy)', 'أَنْتِ|anti|you (girl)', 'هُوَ|huwa|he', 'هِيَ|hiya|she', 'نَحْنُ|naḥnu|we', 'أَنْتُمْ|antum|you (group)', 'هُمْ|hum|they (men or mixed)', 'هُنَّ|hunna|they (women)', 'أَنْتُمَا|antumaa|you two', 'هُمَا|humaa|they two'],
      teach: [['Pronouns', '<p>Arabic has different words for “you” when talking to a boy <span class="ar">أَنْتَ</span>, a girl <span class="ar">أَنْتِ</span>, two people <span class="ar">أَنْتُمَا</span>, or a group <span class="ar">أَنْتُمْ</span>.</p><p>Pronouns make full sentences with no verb: <span class="ar">هُوَ مُعَلِّمٌ</span> = he is a teacher.</p>', [['أَنَا طَالِبٌ', 'I am a student'], ['أَنْتَ طَالِبٌ', 'you (boy) are a student'], ['أَنْتِ طَالِبَةٌ', 'you (girl) are a student'], ['هُوَ مُعَلِّمٌ', 'he is a teacher'], ['هِيَ مُعَلِّمَةٌ', 'she is a teacher'], ['نَحْنُ طُلَّابٌ', 'we are students'], ['هُمْ أَصْدِقَاءُ', 'they are friends']]]],
      q: [
        ['c', 'Talking to a girl, “you” is…', ['أَنْتِ', 'أَنْتَ', 'أَنْتُمْ', 'هِيَ']],
        ['c', '“We” is…', ['نَحْنُ', 'هُمْ', 'أَنْتُمْ', 'أَنَا']],
        ['c', 'Choose: ____ طَالِبَةٌ (she is a student)', ['هِيَ', 'هُوَ', 'هُمْ', 'أَنْتَ']],
        ['c', 'Choose: ____ مُعَلِّمٌ (he is a teacher)', ['هُوَ', 'هِيَ', 'نَحْنُ', 'أَنْتِ']],
        ['c', 'Choose: ____ طُلَّابٌ (we are students)', ['نَحْنُ', 'أَنَا', 'هُوَ', 'أَنْتِ']],
        ['c', 'Which pronoun is for a group of women only?', ['هُنَّ', 'هُمْ', 'هُمَا', 'نَحْنُ']],
        ['b', 'Build: she is a doctor', 'هِيَ طَبِيبَةٌ', 'هُوَ'],
        ['b', 'Build: you (boy) are my friend', 'أَنْتَ صَدِيقِي', 'أَنْتِ'],
        ['b', 'Build: they are teachers', 'هُمْ مُعَلِّمُونَ', 'نَحْنُ']
      ] },
    { id: 'u4l2', kind: 'grammar', glyph: 'ـة', title: 'Masculine and feminine', desc: 'Every noun is “he” or “she”.',
      teach: [
        ['Every noun has a gender', '<p>In Arabic every noun is <b>masculine</b> or <b>feminine</b>, even things. Most feminine words end in <span class="ar">ة</span>: <span class="ar">مَدْرَسَة، سَيَّارَة، غُرْفَة</span>.</p><p>To make a person feminine, add <span class="ar">ة</span>: <span class="ar">طَالِب ← طَالِبَة</span>, <span class="ar">مُعَلِّم ← مُعَلِّمَة</span>.</p>', [['طَالِبٌ', 'a male student'], ['طَالِبَةٌ', 'a female student'], ['مُهَنْدِسٌ', 'a male engineer'], ['مُهَنْدِسَةٌ', 'a female engineer'], ['صَدِيقٌ', 'a male friend'], ['صَدِيقَةٌ', 'a female friend']]],
        ['Feminine words without ة', '<p>Some words are feminine with no <span class="ar">ة</span>: female people (<span class="ar">أُمّ، بِنْت، أُخْت</span>), most countries and cities (<span class="ar">مِصْرُ، دُبَيّ</span>), parts of the body that come in pairs (<span class="ar">عَيْن، يَد، رِجْل، أُذُن</span>), and some others like <span class="ar">شَمْس، أَرْض، نَار، رِيح، حَرْب</span>.</p>', [['الشَّمْسُ جَمِيلَةٌ', 'the sun is beautiful (feminine)'], ['الأَرْضُ كَبِيرَةٌ', 'the earth is big (feminine)'], ['يَدِي نَظِيفَةٌ', 'my hand is clean (feminine)']]]
      ],
      q: [
        ['c', 'Which word is feminine?', ['سَيَّارَة', 'كِتَاب', 'قَلَم', 'بَيْت']],
        ['c', 'Which word is masculine?', ['بَاب', 'غُرْفَة', 'مَدْرَسَة', 'شَمْس']],
        ['c', 'شَمْس has no ة. Is it masculine or feminine?', ['feminine', 'masculine']],
        ['c', 'عَيْن (eye) is…', ['feminine, because eyes come in pairs', 'masculine, because it has no ة', 'both', 'neither']],
        ['c', 'The feminine of مُعَلِّم is…', ['مُعَلِّمَة', 'مُعَلِّمَات', 'مُعَلِّمُونَ', 'مُعَلِّمَانِ']],
        ['c', 'Choose: الشَّمْسُ ____', ['حَارَّةٌ', 'حَارٌّ', 'حَارُّونَ', 'حَارَّانِ']],
        ['c', 'Choose: البَابُ ____', ['كَبِيرٌ', 'كَبِيرَةٌ', 'كِبَارٌ', 'كُبْرَى']],
        ['c', 'Choose: الأَرْضُ ____', ['وَاسِعَةٌ', 'وَاسِعٌ', 'وَاسِعُونَ', 'وَسِيعٌ']],
        ['b', 'Build: the car is new', 'السَّيَّارَةُ جَدِيدَةٌ', 'جَدِيدٌ'],
        ['b', 'Build: the book is new', 'الكِتَابُ جَدِيدٌ', 'جَدِيدَةٌ']
      ] },
    { id: 'u4l3', kind: 'grammar', glyph: 'هَذَا', title: 'This and that', desc: 'هَذَا، هَذِهِ، ذَلِكَ، تِلْكَ',
      v: ['هَذَا|haadhaa|this (masculine)', 'هَذِهِ|haadhihi|this (feminine)', 'ذَلِكَ|dhaalika|that (masculine)', 'تِلْكَ|tilka|that (feminine)', 'هَؤُلَاءِ|haaʾulaaʾi|these (people)', 'أُولَئِكَ|ulaaʾika|those (people)'],
      teach: [['Pointing words', '<p>Use <span class="ar">هَذَا</span> for a masculine thing nearby and <span class="ar">هَذِهِ</span> for a feminine thing nearby. Far away: <span class="ar">ذَلِكَ</span> (m) and <span class="ar">تِلْكَ</span> (f).</p><div class="tip"><span class="ar">هَذَا</span> is written without the alif in the middle, but you say haa-dhaa.</div><p><b>This is a book</b>: <span class="ar">هَذَا كِتَابٌ</span> (no “the”). <b>This book</b>: <span class="ar">هَذَا الكِتَابُ</span> (with “the”).</p>', [['هَذَا كِتَابٌ', 'this is a book'], ['هَذِهِ سَيَّارَةٌ', 'this is a car'], ['ذَلِكَ بَيْتٌ', 'that is a house'], ['تِلْكَ مَدْرَسَةٌ', 'that is a school'], ['هَذَا الكِتَابُ جَدِيدٌ', 'this book is new'], ['هَؤُلَاءِ طُلَّابٌ', 'these are students']]]],
      q: [
        ['c', 'Choose: ____ قَلَمٌ (this is a pen)', ['هَذَا', 'هَذِهِ', 'تِلْكَ', 'هَؤُلَاءِ']],
        ['c', 'Choose: ____ غُرْفَةٌ (this is a room)', ['هَذِهِ', 'هَذَا', 'ذَلِكَ', 'أُولَئِكَ']],
        ['c', 'Choose: ____ شَجَرَةٌ (that is a tree)', ['تِلْكَ', 'ذَلِكَ', 'هَذَا', 'هَؤُلَاءِ']],
        ['c', 'Choose: ____ مَسْجِدٌ (that is a mosque)', ['ذَلِكَ', 'تِلْكَ', 'هَذِهِ', 'هَؤُلَاءِ']],
        ['c', 'What does هَذَا البَيْتُ كَبِيرٌ mean?', ['This house is big', 'This is a big house', 'That house is big', 'This is the house']],
        ['c', 'What does هَذَا بَيْتٌ كَبِيرٌ mean?', ['This is a big house', 'This house is big', 'That is a big house', 'The big house']],
        ['c', 'Choose: ____ مُعَلِّمُونَ (these are teachers)', ['هَؤُلَاءِ', 'هَذَا', 'هَذِهِ', 'ذَلِكَ']],
        ['b', 'Build: this is my school', 'هَذِهِ مَدْرَسَتِي', 'هَذَا'],
        ['b', 'Build: this pen is red', 'هَذَا القَلَمُ أَحْمَرُ', 'هَذِهِ'],
        ['b', 'Build: that car is fast', 'تِلْكَ السَّيَّارَةُ سَرِيعَةٌ', 'ذَلِكَ']
      ] },
    { id: 'u4l4', kind: 'grammar', glyph: 'مُ', title: 'The nominal sentence', desc: 'Sentences with no verb: “the house is big”.',
      teach: [
        ['No “is” in Arabic', '<p>A <b>nominal sentence</b> <span class="ar">جُمْلَةٌ اسْمِيَّةٌ</span> starts with a noun and has two parts:</p><p><b>المُبْتَدَأ</b> (subject): what we talk about, usually with <span class="ar">ال</span>.<br><b>الخَبَر</b> (predicate): what we say about it, usually without <span class="ar">ال</span>.</p><p><span class="ar">البَيْتُ كَبِيرٌ</span> = the house (is) big. No word for “is” is needed.</p>', [['البَيْتُ كَبِيرٌ', 'the house is big'], ['الطَّالِبُ مُجْتَهِدٌ', 'the student is hard-working'], ['الجَوُّ حَارٌّ', 'the weather is hot'], ['الكِتَابُ عَلَى الطَّاوِلَةِ', 'the book is on the table'], ['المُعَلِّمُ فِي الفَصْلِ', 'the teacher is in the classroom']]],
        ['They must agree', '<p>The <b>خَبَر</b> agrees with the <b>مُبْتَدَأ</b> in gender and number: <span class="ar">الوَلَدُ طَوِيلٌ</span> but <span class="ar">البِنْتُ طَوِيلَةٌ</span>.</p><div class="tip">Both parts end with ḍamma (<span class="ar">ـُ</span> / <span class="ar">ـٌ</span>). You will learn why in Unit 7.</div>', [['الوَلَدُ طَوِيلٌ', 'the boy is tall'], ['البِنْتُ طَوِيلَةٌ', 'the girl is tall'], ['المَدِينَةُ جَمِيلَةٌ', 'the city is beautiful']]]
      ],
      q: [
        ['c', 'In البَيْتُ كَبِيرٌ, which word is the مُبْتَدَأ?', ['البَيْتُ', 'كَبِيرٌ']],
        ['c', 'In الجَوُّ حَارٌّ, which word is the خَبَر?', ['حَارٌّ', 'الجَوُّ']],
        ['c', 'Choose the correct sentence:', ['البِنْتُ ذَكِيَّةٌ', 'البِنْتُ ذَكِيٌّ', 'البِنْتُ الذَّكِيُّ', 'بِنْتٌ الذَّكِيَّةُ']],
        ['c', 'Choose: المَدْرَسَةُ ____', ['كَبِيرَةٌ', 'كَبِيرٌ', 'الكَبِيرُ', 'كِبَارٌ']],
        ['c', 'What does الطَّعَامُ لَذِيذٌ mean?', ['The food is delicious', 'Delicious food', 'The delicious food', 'I like the food']],
        ['b', 'Build: the weather is cold', 'الجَوُّ بَارِدٌ', 'حَارٌّ'],
        ['b', 'Build: the student is hard-working', 'الطَّالِبُ مُجْتَهِدٌ', 'الطَّالِبَةُ'],
        ['b', 'Build: the book is on the table', 'الكِتَابُ عَلَى الطَّاوِلَةِ', 'فِي'],
        ['b', 'Build: the city is beautiful', 'المَدِينَةُ جَمِيلَةٌ', 'جَمِيلٌ'],
        ['k', 'Translate “the house is big” (type it)', 'البيت كبير']
      ] },
    { id: 'u4l5', kind: 'grammar', glyph: 'صِ', title: 'Adjectives', desc: 'A big house, the big house, the house is big.',
      teach: [
        ['The adjective comes after the noun', '<p>In Arabic the describing word comes <b>after</b> the noun: <span class="ar">بَيْتٌ كَبِيرٌ</span> = a big house (house big).</p><p>The adjective copies the noun in <b>4 things</b>: gender, number, “the” (<span class="ar">ال</span>), and its ending.</p>', [['بَيْتٌ كَبِيرٌ', 'a big house'], ['البَيْتُ الكَبِيرُ', 'the big house'], ['سَيَّارَةٌ سَرِيعَةٌ', 'a fast car'], ['السَّيَّارَةُ السَّرِيعَةُ', 'the fast car']]],
        ['Three patterns to know', '<p>Compare:</p><p><span class="ar">بَيْتٌ كَبِيرٌ</span> a big house (no ال on both).<br><span class="ar">البَيْتُ الكَبِيرُ</span> the big house (ال on both).<br><span class="ar">البَيْتُ كَبِيرٌ</span> the house <b>is</b> big (ال only on the first = a sentence!).</p><div class="tip">ال on the noun but not on the adjective makes a full sentence with “is”.</div>', [['الوَلَدُ الطَّوِيلُ', 'the tall boy'], ['الوَلَدُ طَوِيلٌ', 'the boy is tall'], ['الوَلَدُ الطَّوِيلُ ذَكِيٌّ', 'the tall boy is clever']]]
      ],
      q: [
        ['c', 'How do you say “a big house”?', ['بَيْتٌ كَبِيرٌ', 'كَبِيرٌ بَيْتٌ', 'البَيْتُ كَبِيرٌ', 'بَيْتٌ الكَبِيرُ']],
        ['c', 'How do you say “the big house”?', ['البَيْتُ الكَبِيرُ', 'البَيْتُ كَبِيرٌ', 'بَيْتٌ كَبِيرٌ', 'الكَبِيرُ البَيْتُ']],
        ['c', 'What does البَيْتُ كَبِيرٌ mean?', ['the house is big', 'the big house', 'a big house', 'big houses']],
        ['c', 'Choose: سَيَّارَةٌ ____ (a new car)', ['جَدِيدَةٌ', 'جَدِيدٌ', 'الجَدِيدَةُ', 'جُدُدٌ']],
        ['c', 'Choose: القَلَمُ ____ (the red pen)', ['الأَحْمَرُ', 'أَحْمَرُ', 'الحَمْرَاءُ', 'حَمْرَاءُ']],
        ['c', 'Choose: المَدِينَةُ ____ (the big city)', ['الكَبِيرَةُ', 'كَبِيرَةٌ', 'الكَبِيرُ', 'كَبِيرٌ']],
        ['c', 'Which phrase means “the clever girl”?', ['البِنْتُ الذَّكِيَّةُ', 'البِنْتُ ذَكِيَّةٌ', 'بِنْتٌ ذَكِيَّةٌ', 'البِنْتُ الذَّكِيُّ']],
        ['b', 'Build: a small room', 'غُرْفَةٌ صَغِيرَةٌ', 'صَغِيرٌ'],
        ['b', 'Build: the tall boy is clever', 'الوَلَدُ الطَّوِيلُ ذَكِيٌّ', 'طَوِيلٌ'],
        ['b', 'Build: the new teacher', 'المُعَلِّمُ الجَدِيدُ', 'جَدِيدٌ']
      ] },
    { id: 'u4l6', kind: 'grammar', glyph: 'ـِي', title: 'My, your, his, her', desc: 'Possessive endings joined to nouns.',
      teach: [
        ['Endings for “my, your…”', '<p>Arabic joins “my, your, his…” to the <b>end</b> of the noun:</p><p><span class="ar">ـِي</span> my · <span class="ar">ـكَ</span> your (m) · <span class="ar">ـكِ</span> your (f) · <span class="ar">ـهُ</span> his · <span class="ar">ـهَا</span> her · <span class="ar">ـنَا</span> our · <span class="ar">ـكُمْ</span> your (pl.) · <span class="ar">ـهُمْ</span> their</p>', [['كِتَابِي', 'my book'], ['كِتَابُكَ', 'your book (boy)'], ['كِتَابُكِ', 'your book (girl)'], ['كِتَابُهُ', 'his book'], ['كِتَابُهَا', 'her book'], ['كِتَابُنَا', 'our book'], ['كِتَابُهُمْ', 'their book']]],
        ['ة becomes ت', '<p>When you add an ending to a word with <span class="ar">ة</span>, it opens into <span class="ar">ت</span>: <span class="ar">سَيَّارَة ← سَيَّارَتِي</span> (my car). A word with an ending never takes <span class="ar">ال</span>.</p>', [['سَيَّارَتِي', 'my car'], ['مَدْرَسَتُنَا', 'our school'], ['غُرْفَتُهَا', 'her room'], ['حَقِيبَتُكَ', 'your bag']]]
      ],
      q: [
        ['c', 'How do you say “my pen”?', ['قَلَمِي', 'قَلَمُكَ', 'قَلَمُهُ', 'القَلَمِي']],
        ['c', 'How do you say “her house”?', ['بَيْتُهَا', 'بَيْتُهُ', 'بَيْتُكِ', 'بَيْتِي']],
        ['c', 'How do you say “our school”?', ['مَدْرَسَتُنَا', 'مَدْرَسَةُنَا', 'المَدْرَسَتُنَا', 'مَدْرَسَتُهُمْ']],
        ['c', 'How do you say “my car”?', ['سَيَّارَتِي', 'سَيَّارَةِي', 'السَّيَّارَتِي', 'سَيَّارَتُكَ']],
        ['c', 'What does غُرْفَتُهُ mean?', ['his room', 'her room', 'my room', 'your room']],
        ['c', 'What does أُسْرَتُهُمْ mean?', ['their family', 'our family', 'your family', 'his family']],
        ['c', 'Talking to a girl: “your bag” is…', ['حَقِيبَتُكِ', 'حَقِيبَتُكَ', 'حَقِيبَتِي', 'حَقِيبَتُهَا']],
        ['b', 'Build: my room is small', 'غُرْفَتِي صَغِيرَةٌ', 'غُرْفَتُكَ'],
        ['b', 'Build: his name is Khalid', 'اِسْمُهُ خَالِدٌ', 'اِسْمُهَا'],
        ['k', 'Type “my book”', 'كتابي']
      ] },
    { id: 'u4l7', kind: 'grammar', glyph: 'بَابُ', title: 'The “of” phrase (iḍāfa)', desc: 'The door of the house, the teacher’s book.',
      teach: [
        ['Two nouns side by side', '<p>To say “the door <b>of</b> the house” or “the teacher’s book”, put two nouns side by side. This is called <b>إِضَافَة</b>.</p><p><span class="ar">بَابُ البَيْتِ</span> = the door of the house.</p><p>Rules: the <b>first</b> noun has <b>no</b> <span class="ar">ال</span> and <b>no</b> tanwīn. The <b>second</b> noun ends in kasra (<span class="ar">ـِ</span> or <span class="ar">ـٍ</span>).</p>', [['بَابُ البَيْتِ', 'the door of the house'], ['كِتَابُ الطَّالِبِ', 'the student’s book'], ['مَدِينَةُ دُبَيّ', 'the city of Dubai'], ['مُعَلِّمُ اللُّغَةِ العَرَبِيَّةِ', 'the Arabic language teacher'], ['سَيَّارَةُ أَبِي', 'my father’s car'], ['كُرَةُ القَدَمِ', 'football (the ball of the foot)']]]
      ],
      q: [
        ['c', 'How do you say “the door of the house”?', ['بَابُ البَيْتِ', 'البَابُ البَيْتِ', 'بَابٌ البَيْتُ', 'البَيْتُ بَابُ']],
        ['c', 'How do you say “the student’s book”?', ['كِتَابُ الطَّالِبِ', 'الكِتَابُ الطَّالِبُ', 'كِتَابٌ طَالِبٌ', 'طَالِبُ الكِتَابِ']],
        ['c', 'In iḍāfa, the FIRST noun…', ['has no ال and no tanwīn', 'always has ال', 'ends in kasra', 'is always feminine']],
        ['c', 'In iḍāfa, the SECOND noun ends in…', ['kasra', 'ḍamma', 'fatḥa', 'sukūn']],
        ['c', 'What does سَيَّارَةُ المُعَلِّمِ mean?', ['the teacher’s car', 'the car is the teacher’s', 'a teacher car', 'the teacher in the car']],
        ['c', 'Which is correct?', ['قَلَمُ أَحْمَدَ', 'القَلَمُ أَحْمَدَ', 'قَلَمٌ أَحْمَدُ', 'أَحْمَدُ القَلَمِ']],
        ['b', 'Build: my father’s car', 'سَيَّارَةُ أَبِي', 'السَّيَّارَةُ'],
        ['b', 'Build: the school of the girls', 'مَدْرَسَةُ البَنَاتِ', 'المَدْرَسَةُ'],
        ['b', 'Build: the window of the room is big', 'نَافِذَةُ الغُرْفَةِ كَبِيرَةٌ', 'النَّافِذَةُ']
      ] },
    { id: 'u4l8', kind: 'grammar', glyph: 'مَنْ', title: 'Asking questions', desc: 'Who, what, where, when, how, why, how many.',
      v: ['هَلْ|hal|yes/no question', 'مَا|maa|what (before a noun)', 'مَاذَا|maadhaa|what (before a verb)', 'مَنْ|man|who', 'أَيْنَ|ayna|where', 'مَتَى|mataa|when', 'كَيْفَ|kayfa|how', 'كَمْ|kam|how many', 'لِمَاذَا|limaadhaa|why', 'أَيّ|ayy|which'],
      teach: [['Question words', '<p>Put the question word at the start. <span class="ar">هَلْ</span> turns a sentence into a yes/no question: <span class="ar">هَلْ أَنْتَ طَالِبٌ؟</span> Are you a student?</p><p><span class="ar">مَا</span> is used before nouns: <span class="ar">مَا اسْمُكَ؟</span>. <span class="ar">مَاذَا</span> is used before verbs: <span class="ar">مَاذَا تَأْكُلُ؟</span>.</p><div class="tip">After <span class="ar">كَمْ</span> the noun is singular with fatḥa: <span class="ar">كَمْ أَخًا عِنْدَكَ؟</span> How many brothers do you have?</div>', [['هَلْ أَنْتَ طَالِبٌ؟', 'are you a student?'], ['مَا هَذَا؟', 'what is this?'], ['مَاذَا تَدْرُسُ؟', 'what do you study?'], ['مَنْ هَذَا؟', 'who is this?'], ['أَيْنَ تَسْكُنُ؟', 'where do you live?'], ['مَتَى الاِمْتِحَانُ؟', 'when is the exam?'], ['كَمْ عُمْرُكَ؟', 'how old are you?'], ['لِمَاذَا أَنْتَ تَعْبَانُ؟', 'why are you tired?']]]],
      q: [
        ['c', 'Choose: ____ تَسْكُنُ؟ (where do you live?)', ['أَيْنَ', 'مَتَى', 'مَنْ', 'كَمْ']],
        ['c', 'Choose: ____ الاِمْتِحَانُ؟ (when is the exam?)', ['مَتَى', 'أَيْنَ', 'مَاذَا', 'مَنْ']],
        ['c', 'Choose: ____ تَأْكُلُ؟ (what are you eating?)', ['مَاذَا', 'مَا', 'مَنْ', 'هَلْ']],
        ['c', 'Choose: ____ هَذَا الرَّجُلُ؟ (who is this man?)', ['مَنْ', 'مَا', 'كَيْفَ', 'أَيْنَ']],
        ['c', 'Choose: ____ أَنْتَ مِنَ الإِمَارَاتِ؟ (are you from the Emirates?)', ['هَلْ', 'مَا', 'كَمْ', 'مَتَى']],
        ['c', 'Choose: ____ حَالُكِ؟ (how are you?)', ['كَيْفَ', 'كَمْ', 'لِمَاذَا', 'مَنْ']],
        ['c', 'Choose: ____ طَالِبًا فِي الفَصْلِ؟ (how many students…?)', ['كَمْ', 'كَيْفَ', 'مَاذَا', 'هَلْ']],
        ['c', 'Choose: ____ تَدْرُسُ العَرَبِيَّةَ؟ (why do you study Arabic?)', ['لِمَاذَا', 'مَاذَا', 'مَتَى', 'أَيْنَ']],
        ['b', 'Build: where is the teacher?', 'أَيْنَ المُعَلِّمُ', 'مَتَى'],
        ['b', 'Build: what is your name?', 'مَا اسْمُكَ', 'مَنْ']
      ] },
    { id: 'u4l9', kind: 'grammar', glyph: 'فِي', title: 'In, on, under; I have', desc: 'Prepositions and how to say “I have”.',
      v: ['فِي|fee|in', 'عَلَى|ʿalaa|on', 'تَحْتَ|taḥta|under', 'فَوْقَ|fawqa|above', 'أَمَامَ|amaama|in front of', 'خَلْفَ|khalfa|behind', 'بِجَانِبِ|bijaanibi|next to', 'بَيْنَ|bayna|between', 'مِنْ|min|from', 'إِلَى|ilaa|to', 'مَعَ|maʿa|with', 'عِنْدَ|ʿinda|at, with (have)'],
      teach: [
        ['After a preposition: kasra', '<p>The noun after a preposition ends in <b>kasra</b>: <span class="ar">فِي البَيْتِ</span> (in the house), <span class="ar">عَلَى الطَّاوِلَةِ</span> (on the table).</p>', [['القِطَّةُ تَحْتَ السَّرِيرِ', 'the cat is under the bed'], ['الكِتَابُ عَلَى المَكْتَبِ', 'the book is on the desk'], ['السَّيَّارَةُ أَمَامَ البَيْتِ', 'the car is in front of the house'], ['أَذْهَبُ إِلَى المَدْرَسَةِ', 'I go to school']]],
        ['How to say “I have”', '<p>Arabic has no verb “to have”. Use <span class="ar">عِنْدَ</span> (at) + ending: <span class="ar">عِنْدِي</span> I have, <span class="ar">عِنْدَكَ</span> you have, <span class="ar">عِنْدَهُ</span> he has, <span class="ar">عِنْدَهَا</span> she has, <span class="ar">عِنْدَنَا</span> we have.</p><p>Not having: <span class="ar">لَيْسَ عِنْدِي</span> = I do not have.</p>', [['عِنْدِي سَيَّارَةٌ', 'I have a car'], ['عِنْدَهَا أَخٌ', 'she has a brother'], ['هَلْ عِنْدَكَ قَلَمٌ؟', 'do you have a pen?'], ['لَيْسَ عِنْدِي وَقْتٌ', 'I do not have time']]]
      ],
      q: [
        ['c', 'Choose: الكِتَابُ ____ الطَّاوِلَةِ (on)', ['عَلَى', 'فِي', 'تَحْتَ', 'مِنْ']],
        ['c', 'Choose: القِطَّةُ ____ السَّرِيرِ (under)', ['تَحْتَ', 'فَوْقَ', 'عَلَى', 'إِلَى']],
        ['c', 'Choose: أَذْهَبُ ____ المَدْرَسَةِ (to)', ['إِلَى', 'مِنْ', 'فِي', 'عَلَى']],
        ['c', 'After a preposition the noun ends in…', ['kasra', 'ḍamma', 'fatḥa', 'sukūn']],
        ['c', 'Which is correct?', ['فِي البَيْتِ', 'فِي البَيْتُ', 'فِي البَيْتَ', 'فِي بَيْتٌ']],
        ['c', 'How do you say “she has a brother”?', ['عِنْدَهَا أَخٌ', 'عِنْدَهُ أَخٌ', 'عِنْدِي أَخٌ', 'هِيَ أَخٌ']],
        ['c', 'What does لَيْسَ عِنْدِي وَقْتٌ mean?', ['I do not have time', 'I have time', 'There is no time', 'Time is short']],
        ['b', 'Build: I have a car', 'عِنْدِي سَيَّارَةٌ', 'عِنْدَكَ'],
        ['b', 'Build: the car is in front of the house', 'السَّيَّارَةُ أَمَامَ البَيْتِ', 'خَلْفَ'],
        ['b', 'Build: do you have a pen?', 'هَلْ عِنْدَكَ قَلَمٌ', 'مَا']
      ] },
    { id: 'u4l10', kind: 'read', title: 'Reading: My room', desc: 'A description of a bedroom.',
      text: { title: 'غُرْفَتِي', lines: [
        ['هَذِهِ غُرْفَتِي.', 'This is my room.'],
        ['غُرْفَتِي لَيْسَتْ كَبِيرَةً، لَكِنَّهَا جَمِيلَةٌ وَنَظِيفَةٌ.', 'My room is not big, but it is beautiful and clean.'],
        ['فِي الغُرْفَةِ سَرِيرٌ وَمَكْتَبٌ وَكُرْسِيٌّ.', 'In the room there is a bed, a desk and a chair.'],
        ['المَكْتَبُ بِجَانِبِ النَّافِذَةِ.', 'The desk is next to the window.'],
        ['عَلَى المَكْتَبِ حَاسُوبٌ وَكُتُبٌ وَأَقْلَامٌ.', 'On the desk there are a computer, books and pens.'],
        ['لَوْنُ الجُدْرَانِ أَزْرَقُ فَاتِحٌ.', 'The colour of the walls is light blue.'],
        ['تَحْتَ السَّرِيرِ حَقِيبَتِي المَدْرَسِيَّةُ.', 'Under the bed is my school bag.'],
        ['أُحِبُّ غُرْفَتِي كَثِيرًا، لِأَنَّهَا هَادِئَةٌ.', 'I love my room a lot, because it is quiet.']
      ] },
      v: ['نَظِيف|naẓeef|clean', 'لَكِنَّ|lākinna|but', 'حَاسُوب|ḥaasoob|computer', 'جُدْرَان|judraan|walls', 'فَاتِح|faatiḥ|light (colour)', 'هَادِئ|haadiʾ|quiet', 'لِأَنَّ|liʾanna|because'],
      q: [
        ['c', 'Is the room big?', ['No, it is not big', 'Yes, it is very big', 'The text does not say', 'It is the biggest room']],
        ['c', 'Where is the desk?', ['next to the window', 'under the bed', 'behind the door', 'in the kitchen']],
        ['c', 'What colour are the walls?', ['light blue', 'dark blue', 'white', 'green']],
        ['c', 'Where is the school bag?', ['under the bed', 'on the desk', 'next to the window', 'on the chair']],
        ['c', 'Why does the writer love the room?', ['because it is quiet', 'because it is big', 'because it is blue', 'because it has a computer']],
        ['c', 'What does لَيْسَتْ كَبِيرَةً mean?', ['is not big', 'is very big', 'is bigger', 'is a big one']],
        ['b', 'Build: the desk is next to the window', 'المَكْتَبُ بِجَانِبِ النَّافِذَةِ', 'تَحْتَ']
      ] },
    { id: 'u4l11', kind: 'write', title: 'Writing: describe a room', desc: 'Describe your room or your house in 5 sentences.',
      q: [
        ['b', 'Build: in my room there is a big bed', 'فِي غُرْفَتِي سَرِيرٌ كَبِيرٌ', 'عَلَى'],
        ['b', 'Build: the chair is in front of the desk', 'الكُرْسِيُّ أَمَامَ المَكْتَبِ', 'خَلْفَ'],
        ['b', 'Build: my house is beautiful', 'بَيْتِي جَمِيلٌ', 'جَمِيلَةٌ']
      ],
      write: { title: 'My room', task: 'Describe your room in 5 to 7 sentences. Say what is in it, where things are (use فِي، عَلَى، تَحْتَ، بِجَانِبِ، أَمَامَ) and what colours you see.',
        hints: [['فِي غُرْفَتِي …', 'In my room there is …'], ['عَلَى المَكْتَبِ …', 'On the desk …'], ['بِجَانِبِ السَّرِيرِ …', 'Next to the bed …'], ['لَوْنُ … أَبْيَضُ', 'The colour of … is white'], ['أُحِبُّ غُرْفَتِي لِأَنَّهَا …', 'I love my room because it …']],
        check: ['I used at least 3 prepositions (فِي، عَلَى، تَحْتَ …)', 'Adjectives come after the noun', 'Feminine nouns have feminine adjectives (غُرْفَةٌ كَبِيرَةٌ)', 'I used لِأَنَّ to give a reason'],
        model: 'غُرْفَتِي فِي الطَّابِقِ الثَّانِي.\nفِيهَا سَرِيرٌ كَبِيرٌ وَمَكْتَبٌ صَغِيرٌ.\nعَلَى المَكْتَبِ حَاسُوبِي وَكُتُبِي.\nبِجَانِبِ السَّرِيرِ نَافِذَةٌ كَبِيرَةٌ.\nلَوْنُ الجُدْرَانِ أَبْيَضُ.\nأُحِبُّ غُرْفَتِي لِأَنَّهَا مُرِيحَةٌ.',
        modelEn: 'My room is on the second floor. It has a big bed and a small desk. On the desk are my computer and my books. Next to the bed is a big window. The walls are white. I love my room because it is comfortable.' } },
    { id: 'u4r', kind: 'review', title: 'Revision: building sentences', desc: 'Pronouns, gender, this and that, adjectives, my/your and iḍāfa, with ال from Unit 2.', from: ['u2l8', 'u4l1', 'u4l2', 'u4l3', 'u4l5', 'u4l6', 'u4l7', 'u4l8', 'u4l9'] },
    { id: 'u4t', kind: 'test', title: 'Exam: the sentence maze', desc: 'Pronouns, gender, this/that, adjectives, possessives, iḍāfa, questions and prepositions.', size: 12 }
  ]
});
