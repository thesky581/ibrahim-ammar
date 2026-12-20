/* Self-study explanations for Unit 4. Each lesson: explanation screens (teach) and a "why" line per question, by position. */
ABJAD.study = ABJAD.study || {};

ABJAD.study.u4l4 = {
  teach: [
    ['A sentence with no "is"',
      `<p>In English, "The house is big" needs the word <b>is</b>. In Arabic you don't say "is" or "are" in the present. You simply put two words side by side:</p>
       <p>البَيْتُ كَبِيرٌ = "the house big" = <b>the house is big</b>.</p>
       <p>This is called a <b>nominal sentence</b>, جُمْلَةٌ اسْمِيَّةٌ, because it starts with a noun (اِسْم). It has two parts, and this lesson shows you each one.</p>`,
      [['البَيْتُ كَبِيرٌ', 'the house is big'], ['الجَوُّ حَارٌّ', 'the weather is hot']]],

    ['Part 1: what you talk about',
      `<p>The first word is the thing you are talking about. It is called the <b>مُبْتَدَأ</b> (mubtada'), "the starting word".</p>
       <p>It usually has <b>ال</b> ("the"), because you talk about something already known: <b>the</b> house, <b>the</b> student, <b>the</b> weather.</p>`,
      [['البَيْتُ', 'the house'], ['الطَّالِبُ', 'the student'], ['الجَوُّ', 'the weather']]],

    ['Part 2: what you say about it',
      `<p>The second word tells us something about the first. It is called the <b>خَبَر</b> (khabar), "the news".</p>
       <p>It usually has <b>no ال</b>. This matters a lot, because ال changes the meaning:</p>
       <ul><li>البَيْتُ كَبِيرٌ (second word without ال) = <b>the house is big</b>, a full sentence.</li>
       <li>البَيْتُ الكَبِيرُ (both with ال) = <b>the big house</b>, just a phrase, not a sentence.</li></ul>`,
      [['البَيْتُ كَبِيرٌ', 'the house is big (sentence)'], ['البَيْتُ الكَبِيرُ', 'the big house (phrase)']],
      { try: ['Is الوَلَدُ الطَّوِيلُ a full sentence?', '<b>No.</b> Both words have ال, so it means "the tall boy". To say "the boy is tall", drop the ال from the second word: الوَلَدُ طَوِيلٌ.'] }],

    ['The خَبَر can be a place',
      `<p>The second part does not have to be one word. It can say <b>where</b> something is, with a little word like فِي (in) or عَلَى (on):</p>
       <p>الكِتَابُ عَلَى الطَّاوِلَةِ = the book is on the table.</p>
       <p>Again, no word for "is".</p>`,
      [['الكِتَابُ عَلَى الطَّاوِلَةِ', 'the book is on the table'], ['المُعَلِّمُ فِي الفَصْلِ', 'the teacher is in the classroom']]],

    ['The two parts must match',
      `<p>If the first word is feminine, the خَبَر is feminine too. Remember from the last lesson: feminine words usually end in <b>ة</b>.</p>
       <ol><li>Pick the first word, with ال.</li>
       <li>Pick the describing word, without ال.</li>
       <li>If the first word is feminine, add ـَة to the describing word.</li></ol>`,
      [['الوَلَدُ طَوِيلٌ', 'the boy is tall'], ['البِنْتُ طَوِيلَةٌ', 'the girl is tall'], ['المَدِينَةُ جَمِيلَةٌ', 'the city is beautiful']],
      { try: ['Say "the car is new". Car = السَّيَّارَةُ, new = جَدِيد.', '<b>السَّيَّارَةُ جَدِيدَةٌ</b>. السَّيَّارَةُ ends in ة, so it is feminine, and جَدِيد becomes جَدِيدَة.'] }],

    ['Remember',
      `<ul><li>No word for "is": just put the two parts together.</li>
       <li><b>مُبْتَدَأ</b>: what you talk about, usually with ال.</li>
       <li><b>خَبَر</b>: what you say about it, usually without ال, or a place like فِي البَيْتِ.</li>
       <li>A feminine مُبْتَدَأ needs a feminine خَبَر (with ة).</li></ul>
       <div class="tip">Both parts end in the sound "u" (ـُ or ـٌ). You will learn why in Unit 7. For now, just copy it.</div>`]
  ],
  why: [
    'البَيْتُ comes first and is what we talk about, so it is the مُبْتَدَأ, and كَبِيرٌ is what we say about it.',
    'حَارٌّ (hot) is what we say about الجَوُّ (the weather), so it is the خَبَر.',
    'البِنْتُ is feminine, so the خَبَر takes ة: ذَكِيَّةٌ. And it has no ال, or it would not be a sentence.',
    'المَدْرَسَةُ ends in ة, so it is feminine: كَبِيرَةٌ.',
    'The second word has no ال, so this is a full sentence with a hidden "is": the food is delicious.',
    'الجَوُّ (the weather) + بَارِدٌ (cold), with no ال on the second word.',
    'الطَّالِبُ is masculine, so the خَبَر stays masculine: مُجْتَهِدٌ.',
    'The خَبَر can be a place: عَلَى الطَّاوِلَةِ, "on the table".',
    'المَدِينَةُ is feminine (ة), so جَمِيل becomes جَمِيلَةٌ.',
    'The house = البيت, big = كبير. Arabic needs no word for "is".'
  ]
};

ABJAD.study.u4l1 = {
  teach: [
    ['Words for people',
      `<p>Pronouns are the short words for people: I, you, he, she, we, they.</p>
       <ul><li>أَنَا I, نَحْنُ we</li>
       <li>هُوَ he, هِيَ she</li>
       <li>هُمْ they (men, or a mixed group), هُنَّ they (women only)</li></ul>`,
      [['أَنَا', 'I'], ['هُوَ', 'he'], ['هِيَ', 'she'], ['نَحْنُ', 'we']]],

    ['Four ways to say "you"',
      `<p>Arabic picks "you" by who you are talking to:</p>
       <ul><li>a boy or man: أَنْتَ (anta)</li>
       <li>a girl or woman: أَنْتِ (anti)</li>
       <li>two people: أَنْتُمَا</li>
       <li>a group: أَنْتُمْ</li></ul>
       <p>Listen to the last vowel: -ta for a boy, -ti for a girl. You met the same idea in حَالُكَ and حَالُكِ.</p>`,
      [['أَنْتَ طَالِبٌ', 'you (boy) are a student'], ['أَنْتِ طَالِبَةٌ', 'you (girl) are a student']]],

    ['Sentences with no verb',
      `<p>A pronoun plus a describing word is a full sentence. No "am, is, are":</p>
       <p>هُوَ مُعَلِّمٌ = he is a teacher. هِيَ مُعَلِّمَةٌ = she is a teacher.</p>
       <p>The second word matches the person: feminine for هِيَ, plural for هُمْ.</p>`,
      [['هُوَ مُعَلِّمٌ', 'he is a teacher'], ['هِيَ مُعَلِّمَةٌ', 'she is a teacher'], ['نَحْنُ طُلَّابٌ', 'we are students'], ['هُمْ أَصْدِقَاءُ', 'they are friends']],
      { try: ['Fill the gap: ____ طَبِيبَةٌ (she is a doctor)', '<b>هِيَ</b>. طَبِيبَةٌ ends in ة, so the person is a woman.'] }],

    ['Remember',
      `<ul><li>أَنْتَ to a boy, أَنْتِ to a girl.</li>
       <li>هُمْ for men or mixed, هُنَّ for women only.</li>
       <li>Pronoun + word = a sentence: هُوَ مُعَلِّمٌ.</li></ul>`]
  ],
  why: [
    'To a girl, "you" ends in kasra: أَنْتِ.',
    'نَحْنُ means "we".',
    'طَالِبَةٌ is feminine, so the pronoun is هِيَ (she).',
    'مُعَلِّمٌ is masculine and singular, so it is هُوَ (he).',
    'طُلَّابٌ is plural and the gap means "we": نَحْنُ.',
    'هُنَّ is only for a group of women.',
    'هِيَ (she) then طَبِيبَةٌ (doctor, feminine).',
    'أَنْتَ (you, boy) then صَدِيقِي (my friend).',
    'هُمْ (they) then the plural مُعَلِّمُونَ.'
  ]
};

ABJAD.study.u4l2 = {
  teach: [
    ['Every noun is "he" or "she"',
      `<p>In Arabic every noun is masculine or feminine, even a door or a car. This matters because describing words must match.</p>
       <p>The easy sign: most feminine words end in <b>ة</b>, like مَدْرَسَة and سَيَّارَة and غُرْفَة.</p>`,
      [['بَاب', 'door: masculine'], ['سَيَّارَة', 'car: feminine (ة)']]],

    ['Making a person feminine',
      `<p>For jobs and people, just add ة:</p>`,
      [['طَالِبٌ', 'a male student'], ['طَالِبَةٌ', 'a female student'], ['مُهَنْدِسٌ', 'a male engineer'], ['مُهَنْدِسَةٌ', 'a female engineer']],
      { try: ['A female friend: صَدِيق becomes...?', '<b>صَدِيقَة</b>, with ة.'] }],

    ['Feminine with no ة',
      `<p>A few groups are feminine even without ة. Learn them as a list:</p>
       <ol><li>Female people: أُمّ and بِنْت and أُخْت.</li>
       <li>Most countries and cities: مِصْرُ and دُبَيّ.</li>
       <li>Body parts that come in pairs: عَيْن and يَد and رِجْل and أُذُن.</li>
       <li>Some special words: شَمْس (sun), أَرْض (earth), نَار (fire), رِيح (wind), حَرْب (war).</li></ol>`,
      [['الشَّمْسُ جَمِيلَةٌ', 'the sun is beautiful'], ['الأَرْضُ كَبِيرَةٌ', 'the earth is big'], ['يَدِي نَظِيفَةٌ', 'my hand is clean']]],

    ['Matching',
      `<p>When you describe a noun, the describing word takes ة if the noun is feminine:</p>
       <p>الكِتَابُ جَدِيدٌ (the book is new) but السَّيَّارَةُ جَدِيدَةٌ (the car is new).</p>`,
      [['الكِتَابُ جَدِيدٌ', 'the book is new'], ['السَّيَّارَةُ جَدِيدَةٌ', 'the car is new']],
      { try: ['Choose: الشَّمْسُ حَارٌّ or الشَّمْسُ حَارَّةٌ?', '<b>الشَّمْسُ حَارَّةٌ</b>. شَمْس is feminine even without ة.'] }],

    ['Remember',
      `<ul><li>ة usually means feminine.</li>
       <li>Also feminine: female people, most places, paired body parts, شَمْس and أَرْض.</li>
       <li>The describing word matches the noun.</li></ul>`]
  ],
  why: [
    'سَيَّارَة ends in ة, so it is feminine.',
    'بَاب has no ة and is not on the special list, so it is masculine.',
    'شَمْس is one of the special feminine words without ة.',
    'Eyes come in pairs, and paired body parts are feminine.',
    'Add ة to make a person feminine: مُعَلِّمَة.',
    'شَمْس is feminine, so hot is حَارَّةٌ with ة.',
    'بَاب is masculine, so big is كَبِيرٌ without ة.',
    'أَرْض is feminine, so wide is وَاسِعَةٌ.',
    'سَيَّارَة is feminine, so new is جَدِيدَةٌ.',
    'كِتَاب is masculine, so new is جَدِيدٌ.'
  ]
};

ABJAD.study.u4l3 = {
  teach: [
    ['This and that',
      `<p>Choose the pointing word by two things: near or far, and masculine or feminine.</p>
       <ul><li>near: هَذَا (masculine), هَذِهِ (feminine)</li>
       <li>far: ذَلِكَ (masculine), تِلْكَ (feminine)</li>
       <li>people, plural: هَؤُلَاءِ (these), أُولَئِكَ (those)</li></ul>
       <div class="tip">هَذَا is said haa-dhaa with a long aa, but the first alif is not written.</div>`,
      [['هَذَا كِتَابٌ', 'this is a book'], ['هَذِهِ سَيَّارَةٌ', 'this is a car'], ['ذَلِكَ بَيْتٌ', 'that is a house'], ['تِلْكَ مَدْرَسَةٌ', 'that is a school']]],

    ['"This is a book" or "this book"?',
      `<p>The little word ال makes all the difference:</p>
       <ul><li>هَذَا كِتَابٌ, with no ال = <b>this is a book</b> (a sentence).</li>
       <li>هَذَا الكِتَابُ, with ال = <b>this book</b> (only a phrase, waiting for more).</li></ul>
       <p>So هَذَا الكِتَابُ جَدِيدٌ = this book is new.</p>`,
      [['هَذَا بَيْتٌ كَبِيرٌ', 'this is a big house'], ['هَذَا البَيْتُ كَبِيرٌ', 'this house is big']],
      { try: ['What does هَذِهِ السَّيَّارَةُ سَرِيعَةٌ mean?', '<b>This car is fast.</b> ال on السَّيَّارَةُ makes it "this car", and سَرِيعَةٌ is what we say about it.'] }],

    ['Remember',
      `<ul><li>Near: هَذَا and هَذِهِ. Far: ذَلِكَ and تِلْكَ.</li>
       <li>No ال after it = "this is a ...". With ال = "this ...".</li></ul>`]
  ],
  why: [
    'قَلَم is masculine and near: هَذَا.',
    'غُرْفَة is feminine (ة) and near: هَذِهِ.',
    'شَجَرَة is feminine and far: تِلْكَ.',
    'مَسْجِد is masculine and far: ذَلِكَ.',
    'ال on البَيْتُ makes it "this house", and كَبِيرٌ says it is big.',
    'No ال after هَذَا, so it means "this is a big house".',
    'For people in the plural, "these" is هَؤُلَاءِ.',
    'مَدْرَسَة is feminine, so هَذِهِ, then مَدْرَسَتِي (my school).',
    'هَذَا القَلَمُ = this pen, then أَحْمَرُ (is red).',
    'سَيَّارَة is feminine and far: تِلْكَ السَّيَّارَةُ, then سَرِيعَةٌ.'
  ]
};

ABJAD.study.u4l5 = {
  teach: [
    ['The describing word comes after',
      `<p>In English we say "a big house". In Arabic it is "house big": بَيْتٌ كَبِيرٌ.</p>
       <p>The describing word (the adjective) copies the noun in <b>four</b> things:</p>
       <ol><li>masculine or feminine</li><li>one or many</li><li>ال or no ال</li><li>its ending</li></ol>`,
      [['بَيْتٌ كَبِيرٌ', 'a big house'], ['سَيَّارَةٌ سَرِيعَةٌ', 'a fast car']]],

    ['Three patterns',
      `<p>Look at where ال is:</p>
       <ul><li>بَيْتٌ كَبِيرٌ, no ال on either = <b>a big house</b></li>
       <li>البَيْتُ الكَبِيرُ, ال on both = <b>the big house</b></li>
       <li>البَيْتُ كَبِيرٌ, ال only on the first = <b>the house is big</b> (a sentence)</li></ul>
       <p>This is the most useful rule in this unit.</p>`,
      [['الوَلَدُ الطَّوِيلُ', 'the tall boy'], ['الوَلَدُ طَوِيلٌ', 'the boy is tall'], ['الوَلَدُ الطَّوِيلُ ذَكِيٌّ', 'the tall boy is clever']],
      { try: ['How do you say "the new car"?', '<b>السَّيَّارَةُ الجَدِيدَةُ</b>. ال on both, and ة on the adjective because سَيَّارَة is feminine.'] }],

    ['Remember',
      `<ul><li>Noun first, adjective after.</li>
       <li>ال on both = "the big house". ال on the first only = "the house is big".</li>
       <li>A feminine noun gets a feminine adjective.</li></ul>`]
  ],
  why: [
    'Noun then adjective, both without ال: بَيْتٌ كَبِيرٌ.',
    'ال on both words: the big house.',
    'ال on the first word only makes a sentence: the house is big.',
    'سَيَّارَة is feminine and has no ال, so جَدِيدَةٌ.',
    'القَلَمُ has ال and is masculine, so الأَحْمَرُ.',
    'المَدِينَةُ has ال and is feminine, so الكَبِيرَةُ.',
    'ال on both and feminine on both: البِنْتُ الذَّكِيَّةُ.',
    'غُرْفَة is feminine, so صَغِيرَةٌ with ة.',
    'الوَلَدُ الطَّوِيلُ is "the tall boy", then ذَكِيٌّ says he is clever.',
    'ال on both: المُعَلِّمُ الجَدِيدُ.'
  ]
};

ABJAD.study.u4l6 = {
  teach: [
    ['"My, your, his" are endings',
      `<p>Arabic joins these words to the <b>end</b> of the noun:</p>
       <ul><li>ـِي my</li>
       <li>ـكَ your (boy), ـكِ your (girl)</li>
       <li>ـهُ his, ـهَا her</li>
       <li>ـنَا our, ـكُمْ your (group), ـهُمْ their</li></ul>`,
      [['كِتَابِي', 'my book'], ['كِتَابُكَ', 'your book (boy)'], ['كِتَابُكِ', 'your book (girl)'], ['كِتَابُهُ', 'his book'], ['كِتَابُهَا', 'her book'], ['كِتَابُنَا', 'our book']]],

    ['ة opens into ت',
      `<p>When a word ends in ة, it turns into ت before an ending:</p>
       <p>سَيَّارَة → سَيَّارَتِي (my car). مَدْرَسَة → مَدْرَسَتُنَا (our school).</p>
       <p>And a word with an ending <b>never</b> takes ال. It is already "my" car, so it doesn't need "the".</p>`,
      [['سَيَّارَتِي', 'my car'], ['مَدْرَسَتُنَا', 'our school'], ['غُرْفَتُهَا', 'her room'], ['حَقِيبَتُكَ', 'your bag']],
      { try: ['How do you say "his family"? (family = أُسْرَة)', '<b>أُسْرَتُهُ</b>. ة becomes ت, then ـهُ (his).'] }],

    ['Remember',
      `<ul><li>ـِي my, ـكَ/ـكِ your, ـهُ his, ـهَا her, ـنَا our, ـهُمْ their.</li>
       <li>ة becomes ت before an ending.</li>
       <li>No ال with these endings.</li></ul>`]
  ],
  why: [
    'قَلَم plus ـِي (my): قَلَمِي. No ال with an ending.',
    'بَيْت plus ـهَا (her): بَيْتُهَا.',
    'ة becomes ت, then ـنَا (our): مَدْرَسَتُنَا.',
    'ة becomes ت, then ـِي (my): سَيَّارَتِي.',
    'ـهُ means his: his room.',
    'ـهُمْ means their: their family.',
    'To a girl, "your" ends in ـكِ: حَقِيبَتُكِ.',
    'غُرْفَتِي (my room), then صَغِيرَةٌ (is small).',
    'اِسْمُهُ (his name), then the name: خَالِدٌ.',
    'Type ك ت ا ب ي.'
  ]
};

ABJAD.study.u4l7 = {
  teach: [
    ['Two nouns side by side',
      `<p>To say "the door of the house" or "the teacher's book", Arabic just puts two nouns next to each other. This is called <b>إِضَافَة</b>.</p>
       <p>بَابُ البَيْتِ = door + the house = <b>the door of the house</b>.</p>`,
      [['بَابُ البَيْتِ', 'the door of the house'], ['كِتَابُ الطَّالِبِ', 'the student\u2019s book'], ['مَدِينَةُ دُبَيّ', 'the city of Dubai']]],

    ['The two rules',
      `<ol><li>The <b>first</b> noun has no ال and no tanwīn: بَابُ, not البَابُ and not بَابٌ.</li>
       <li>The <b>second</b> noun ends in kasra: البَيْتِ.</li></ol>
       <p>The first noun is still "the" door, because the second noun makes it specific.</p>`,
      [['سَيَّارَةُ أَبِي', 'my father\u2019s car'], ['كُرَةُ القَدَمِ', 'football: the ball of the foot'], ['مُعَلِّمُ اللُّغَةِ العَرَبِيَّةِ', 'the Arabic language teacher']],
      { try: ['Say "the teacher\u2019s car". (car = سَيَّارَة, the teacher = المُعَلِّم)', '<b>سَيَّارَةُ المُعَلِّمِ</b>. No ال on the first word, and kasra at the end of the second.'] }],

    ['Remember',
      `<ul><li>Thing first, owner second: بَابُ البَيْتِ.</li>
       <li>First word: no ال, no tanwīn. Second word: kasra.</li></ul>`]
  ],
  why: [
    'First noun with no ال, second noun with kasra: بَابُ البَيْتِ.',
    'The thing (book) first, then the owner with kasra: الطَّالِبِ.',
    'The first noun of an iḍāfa never has ال or tanwīn.',
    'The second noun of an iḍāfa ends in kasra.',
    'The car, then the owner: the teacher\u2019s car.',
    'No ال on قَلَمُ, and أَحْمَدَ is a name that takes fatḥa in place of kasra.',
    'سَيَّارَةُ (car of) then أَبِي (my father).',
    'مَدْرَسَةُ (school of) then البَنَاتِ (the girls).',
    'نَافِذَةُ الغُرْفَةِ (the window of the room), then كَبِيرَةٌ (is big).'
  ]
};

ABJAD.study.u4l8 = {
  teach: [
    ['Question words go first',
      `<p>Put the question word at the start of the sentence. The rest stays the same.</p>`,
      [['أَيْنَ تَسْكُنُ؟', 'where do you live?'], ['مَتَى الاِمْتِحَانُ؟', 'when is the exam?'], ['مَنْ هَذَا؟', 'who is this?'], ['كَيْفَ حَالُكَ؟', 'how are you?'], ['لِمَاذَا أَنْتَ تَعْبَانُ؟', 'why are you tired?']]],

    ['Yes or no: هَلْ',
      `<p>هَلْ turns any sentence into a yes/no question. It has no meaning of its own; it works like a spoken question mark at the start.</p>
       <p>أَنْتَ طَالِبٌ (you are a student) → هَلْ أَنْتَ طَالِبٌ؟ (are you a student?)</p>`,
      [['هَلْ أَنْتَ طَالِبٌ؟', 'are you a student?']]],

    ['مَا or مَاذَا?',
      `<p>Both mean "what":</p>
       <ul><li>مَا before a <b>noun</b>: مَا اسْمُكَ؟ (what is your name?)</li>
       <li>مَاذَا before a <b>verb</b>: مَاذَا تَأْكُلُ؟ (what are you eating?)</li></ul>
       <p>And كَمْ (how many) is followed by one thing, with fatḥa: كَمْ أَخًا عِنْدَكَ؟</p>`,
      [['مَا هَذَا؟', 'what is this?'], ['مَاذَا تَدْرُسُ؟', 'what do you study?'], ['كَمْ عُمْرُكَ؟', 'how old are you?']],
      { try: ['Fill the gap: ____ تَشْرَبُ؟ (what are you drinking?)', '<b>مَاذَا</b>. تَشْرَبُ is a verb, so "what" is مَاذَا.'] }],

    ['Remember',
      `<ul><li>مَنْ who, أَيْنَ where, مَتَى when, كَيْفَ how, لِمَاذَا why, كَمْ how many.</li>
       <li>مَا before nouns, مَاذَا before verbs.</li>
       <li>هَلْ for yes/no questions.</li></ul>`]
  ],
  why: [
    'أَيْنَ means where.',
    'مَتَى means when.',
    'تَأْكُلُ is a verb, so "what" is مَاذَا.',
    'Asking about a person: مَنْ (who).',
    'A yes/no question starts with هَلْ.',
    'كَيْفَ means how.',
    'كَمْ means how many, followed by one noun with fatḥa: طَالِبًا.',
    'لِمَاذَا means why.',
    'أَيْنَ (where) then المُعَلِّمُ (the teacher).',
    'مَا before a noun: مَا اسْمُكَ.'
  ]
};

ABJAD.study.u4l9 = {
  teach: [
    ['Where things are',
      `<p>These small words show place. Learn them in pairs of opposites:</p>
       <ul><li>فَوْقَ above ↔ تَحْتَ under</li>
       <li>أَمَامَ in front of ↔ خَلْفَ behind</li>
       <li>مِنْ from ↔ إِلَى to</li>
       <li>فِي in, عَلَى on, بِجَانِبِ next to, بَيْنَ between</li></ul>`],

    ['After them: kasra',
      `<p>The noun after one of these words ends in <b>kasra</b>:</p>
       <p>فِي البَيْتِ (in the house), عَلَى الطَّاوِلَةِ (on the table).</p>`,
      [['القِطَّةُ تَحْتَ السَّرِيرِ', 'the cat is under the bed'], ['الكِتَابُ عَلَى المَكْتَبِ', 'the book is on the desk'], ['السَّيَّارَةُ أَمَامَ البَيْتِ', 'the car is in front of the house']],
      { try: ['Which is right: فِي المَدْرَسَةُ or فِي المَدْرَسَةِ?', '<b>فِي المَدْرَسَةِ</b>, with kasra after فِي.'] }],

    ['How to say "I have"',
      `<p>Arabic has no verb "to have". It says "at me there is": عِنْدَ (at) + an ending.</p>
       <ul><li>عِنْدِي I have, عِنْدَكَ you have</li>
       <li>عِنْدَهُ he has, عِنْدَهَا she has, عِنْدَنَا we have</li></ul>
       <p>Not having: put لَيْسَ before it. لَيْسَ عِنْدِي = I don't have.</p>`,
      [['عِنْدِي سَيَّارَةٌ', 'I have a car'], ['عِنْدَهَا أَخٌ', 'she has a brother'], ['هَلْ عِنْدَكَ قَلَمٌ؟', 'do you have a pen?'], ['لَيْسَ عِنْدِي وَقْتٌ', 'I don\u2019t have time']]],

    ['Remember',
      `<ul><li>After فِي, عَلَى, تَحْتَ and the rest: kasra.</li>
       <li>عِنْدَ + ending = have. لَيْسَ عِنْدِي = I don't have.</li></ul>`]
  ],
  why: [
    'عَلَى means on.',
    'تَحْتَ means under.',
    'إِلَى means to.',
    'A noun after a preposition ends in kasra.',
    'After فِي the noun takes kasra: البَيْتِ.',
    'عِنْدَ + ـهَا (her) = she has.',
    'لَيْسَ (not) عِنْدِي (I have) وَقْتٌ (time).',
    'عِنْدِي (I have) then the thing: سَيَّارَةٌ.',
    'السَّيَّارَةُ (the car) أَمَامَ (in front of) البَيْتِ (the house).',
    'هَلْ for a yes/no question, then عِنْدَكَ (you have) قَلَمٌ.'
  ]
};

ABJAD.study.u4l10 = {
  teach: [
    ['How to read this text',
      `<ol><li>Read the new words first.</li>
       <li>Tap each sentence to hear it, then read it yourself.</li>
       <li>This text is about <b>where things are</b>. Look for the place words: فِي, عَلَى, تَحْتَ, بِجَانِبِ.</li></ol>`],

    ['Two new words',
      `<p>لَيْسَتْ = is not (for a feminine thing). غُرْفَتِي لَيْسَتْ كَبِيرَةً = my room is not big. After لَيْسَ the describing word takes fatḥa.</p>
       <p>لِأَنَّ = because. لِأَنَّهَا هَادِئَةٌ = because it is quiet.</p>`,
      [['لَيْسَتْ كَبِيرَةً', 'is not big'], ['لِأَنَّهَا هَادِئَةٌ', 'because it is quiet']]]
  ],
  why: [
    'The text says غُرْفَتِي لَيْسَتْ كَبِيرَةً: my room is not big.',
    'المَكْتَبُ بِجَانِبِ النَّافِذَةِ: next to the window.',
    'لَوْنُ الجُدْرَانِ أَزْرَقُ فَاتِحٌ: light blue.',
    'تَحْتَ السَّرِيرِ حَقِيبَتِي: under the bed.',
    'The text ends with لِأَنَّهَا هَادِئَةٌ: because it is quiet.',
    'لَيْسَتْ means "is not".',
    'المَكْتَبُ (the desk) بِجَانِبِ (next to) النَّافِذَةِ (the window).'
  ]
};

ABJAD.study.u4l11 = {
  teach: [
    ['How to describe a room',
      `<ol><li>Start with what is in the room: فِي غُرْفَتِي سَرِيرٌ (in my room there is a bed).</li>
       <li>Then say where things are: الكُرْسِيُّ أَمَامَ المَكْتَبِ.</li>
       <li>Add colours and size: السَّرِيرُ كَبِيرٌ.</li>
       <li>End with how you feel: أُحِبُّ غُرْفَتِي.</li></ol>`,
      [['فِي غُرْفَتِي سَرِيرٌ كَبِيرٌ', 'in my room there is a big bed'], ['الكُرْسِيُّ أَمَامَ المَكْتَبِ', 'the chair is in front of the desk']]],

    ['Check before you finish',
      `<ul><li>Kasra after فِي, عَلَى, تَحْتَ.</li>
       <li>Feminine words get feminine describing words: غُرْفَتِي جَمِيلَةٌ.</li></ul>`]
  ],
  why: [
    'فِي غُرْفَتِي (in my room) then what is there: سَرِيرٌ كَبِيرٌ.',
    'الكُرْسِيُّ (the chair) أَمَامَ (in front of) المَكْتَبِ.',
    'بَيْت is masculine, so جَمِيلٌ without ة.'
  ]
};
