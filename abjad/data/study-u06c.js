/* Self-study explanations for Unit 6c (first steps in iʿrāb). */
ABJAD.study = ABJAD.study || {};

ABJAD.study.u6cl1 = {
  teach: [
    ['The last vowel moves',
      `<p>Look at one word in three sentences. The letters never change. Only the <b>last vowel</b> changes:</p>
       <ul><li>الكِتَابُ مُفِيدٌ: الكِتَابُ ends in <b>-u</b></li>
       <li>قَرَأْتُ الكِتَابَ: الكِتَابَ ends in <b>-a</b></li>
       <li>نَظَرْتُ فِي الكِتَابِ: الكِتَابِ ends in <b>-i</b></li></ul>`,
      [['الكِتَابُ مُفِيدٌ', 'the book is useful: -u'], ['قَرَأْتُ الكِتَابَ', 'I read the book: -a'], ['نَظَرْتُ فِي الكِتَابِ', 'I looked in the book: -i']]],

    ['Why it moves',
      `<p>The last vowel shows the word's <b>job</b> in the sentence: is it the subject, the thing acted on, or after a little word like فِي? This system is called الإِعْرَابُ.</p>
       <p>You have met it already: فِي البَيْتِ (-i after a preposition) and كَانَ الجَوُّ جَمِيلًا (-an after كَانَ).</p>
       <p>In this unit you learn one job at a time.</p>`,
      [['البَابُ', 'al-baabu: -u'], ['البَابَ', 'al-baaba: -a'], ['البَابِ', 'al-baabi: -i']],
      { try: ['In ذَهَبْتُ إِلَى المَدْرَسَةِ, what is the last vowel of المَدْرَسَةِ?', '<b>-i (kasra)</b>. It comes after إِلَى.'] }],

    ['Remember',
      `<ul><li>ـُ -u, ـَ -a, ـِ -i.</li>
       <li>The last vowel tells the job of the word.</li></ul>`]
  ],
  why: [
    'The mark above the last letter is a small line: fatḥa, -a.',
    'The mark above the last letter is a small wāw: ḍamma, -u.',
    'The mark under the last letter is kasra, -i.',
    'The last vowel shows the word\u2019s job in the sentence.',
    'ḍamma looks like a small wāw above the letter.',
    'Kasra is a small line under the letter.',
    'You heard al-baabu, ending in -u.',
    'You heard al-madrasati, ending in -i.'
  ]
};

ABJAD.study.u6cl2 = {
  teach: [
    ['-u for the main word',
      `<p>The word a sentence is about ends in <b>-u</b>: ـُ, or ـٌ without ال. This is called الرَّفْعُ.</p>
       <ul><li>In a sentence with no verb, both words usually end in -u: الطَّالِبُ مُجْتَهِدٌ.</li>
       <li>In a sentence that starts with a verb, the doer ends in -u: نَجَحَ الطَّالِبُ.</li></ul>`,
      [['المُعَلِّمُ حَاضِرٌ', 'the teacher is present'], ['الشَّمْسُ سَاطِعَةٌ', 'the sun is shining'], ['جَاءَ الضَّيْفُ', 'the guest came'], ['يَلْعَبُ الوَلَدُ', 'the boy plays']]],

    ['How to find it',
      `<p>Ask: <b>who</b> did it, or <b>what</b> is the sentence about? That word takes -u.</p>`,
      [['نَامَ الطِّفْلُ', 'the child slept']],
      { try: ['Put the right ending: نَجَحَ الطَّالِبـ (the student passed)', '<b>نَجَحَ الطَّالِبُ</b>. The student did the action, so -u.'] }],

    ['Remember',
      `<ul><li>The subject and the doer end in -u (ـُ or ـٌ).</li>
       <li>No-verb sentences: both words -u.</li></ul>`]
  ],
  why: [
    'The house is what the sentence is about, so -u: البَيْتُ.',
    'The teacher did the action of جَاءَ, so -u.',
    'In a no-verb sentence the second word also takes -u: صَافِيَةٌ.',
    'The child did the sleeping, so -u: الطِّفْلُ.',
    'أَبِي (my father) is the one who travelled.',
    'Both words of a no-verb sentence end in -u.',
    'الطَّالِبُ (-u) then مُجْتَهِدٌ (-un).',
    'Verb first, then the doer with -u: الضَّيْفُ.'
  ]
};

ABJAD.study.u6cl3 = {
  teach: [
    ['-a for the object',
      `<p>The word that the action falls on ends in <b>-a</b>: ـَ, or ـًا without ال. This is called النَّصْبُ.</p>
       <p>To find it, ask "what?" or "whom?" after the verb. قَرَأَ أَحْمَدُ القِصَّةَ: read what? The story, so القِصَّةَ ends in -a.</p>`,
      [['فَتَحَ الوَلَدُ البَابَ', 'the boy opened the door'], ['تُحِبُّ أُخْتِي القِرَاءَةَ', 'my sister loves reading']]],

    ['Without ال: add an alif',
      `<p>Without ال, the ending is -an, usually written with an extra alif: قَلَمًا.</p>
       <p>No extra alif after ة or after ء: تُفَّاحَةً, مَاءً.</p>`,
      [['اِشْتَرَيْتُ قَلَمًا', 'I bought a pen'], ['رَأَيْنَا طَائِرَةً', 'we saw a plane'], ['شَرِبْتُ مَاءً', 'I drank water']],
      { try: ['Which ends in -u and which in -a: أَكَلَ الوَلَدُ الخُبْزَ?', '<b>الوَلَدُ</b> ate, so -u. <b>الخُبْزَ</b> was eaten, so -a.'] }],

    ['Remember',
      `<ul><li>Object: -a (ـَ or ـًا).</li>
       <li>Ask "what?" after the verb to find it.</li></ul>`]
  ],
  why: [
    'The window is what was opened: the object, so -a.',
    'Water is what was drunk. Without ال: مَاءً.',
    'The car is what was bought. With ة there is no extra alif: سَيَّارَةً.',
    'The cat is what was seen. Without ال: قِطًّا.',
    'Wrote what? The lesson: الدَّرْسَ.',
    'The girl is the doer, so -u. The apple ends in -a.',
    'Doer -u, object -a: الوَلَدُ الخُبْزَ.',
    'The door was opened: البَابَ with -a.',
    'Bought what? A pen: قَلَمًا.',
    'Type ق ل م ا, with the alif of -an.'
  ]
};

ABJAD.study.u6cl4 = {
  teach: [
    ['-i after a preposition',
      `<p>A noun right after a preposition ends in <b>-i</b>: ـِ, or ـٍ without ال. This is called الجَرُّ.</p>
       <p>The prepositions: فِي, مِنْ, إِلَى, عَلَى, عَنْ, and the joined ones بِـ, لِـ, كَـ.</p>
       <p>Place and time words act the same way: أَمَامَ, خَلْفَ, بَيْنَ, قَبْلَ, بَعْدَ.</p>`,
      [['فِي المَدْرَسَةِ', 'in the school'], ['مِنْ دُبَيّ إِلَى العَيْنِ', 'from Dubai to Al Ain'], ['كَتَبْتُ بِقَلَمٍ', 'I wrote with a pen'], ['بَعْدَ الدَّرْسِ', 'after the lesson']],
      { try: ['Put the right ending: جَلَسْتُ عَلَى الكُرْسِيـ', '<b>عَلَى الكُرْسِيِّ</b>, with -i after عَلَى.'] }],

    ['Remember',
      `<ul><li>After a preposition: -i (ـِ or ـٍ).</li>
       <li>Also after أَمَامَ, خَلْفَ, بَعْدَ, قَبْلَ.</li></ul>`]
  ],
  why: [
    'After عَلَى the noun ends in -i.',
    'After إِلَى the noun ends in -i.',
    'After بِـ, without ال: قَلَمٍ.',
    'After بَعْدَ the noun ends in -i.',
    'البَيْتُ is a noun. فِي, عَلَى and مِنْ are prepositions.',
    'It comes after إِلَى, a preposition.',
    'مِنْ دُبَيّ, then إِلَى العَيْنِ with -i.',
    'تَحْتَ is followed by -i: السَّيَّارَةِ.'
  ]
};

ABJAD.study.u6cl5 = {
  teach: [
    ['The second noun: always -i',
      `<p>In the "of" phrase (iḍāfa), the <b>second</b> noun always ends in -i: بَابُ البَيْتِ.</p>
       <p>The <b>first</b> noun has no ال and no tanwīn. Its ending depends on its own job in the sentence:</p>
       <ul><li>بَابُ البَيْتِ مَفْتُوحٌ: subject, -u</li>
       <li>فَتَحْتُ بَابَ البَيْتِ: object, -a</li>
       <li>أَمَامَ بَابِ البَيْتِ: after a place word, -i</li></ul>`,
      [['بَابُ البَيْتِ مَفْتُوحٌ', 'the door of the house is open'], ['فَتَحْتُ بَابَ البَيْتِ', 'I opened the door of the house'], ['جَلَسْتُ أَمَامَ بَابِ البَيْتِ', 'I sat in front of the door of the house']],
      { try: ['In قَرَأْتُ كِتَابَ الطَّالِبِ, why is it كِتَابَ with -a?', '<b>It is the object</b> of قَرَأْتُ, and الطَّالِبِ is the second noun, so -i.'] }],

    ['Remember',
      `<ul><li>Second noun: always -i.</li>
       <li>First noun: no ال, no tanwīn, ending by its job.</li></ul>`]
  ],
  why: [
    'The second noun of an iḍāfa ends in -i: الفَصْلِ.',
    'أَبِي is the second noun, "my father". Its ending is hidden under ـِي.',
    'بَابَ is what was opened, so -a.',
    'البَيْتِ is the second noun of the iḍāfa, so -i.',
    'First noun with no ال, second noun with -i.',
    'The second noun takes -i. For the ـُونَ plural that is ـِينَ.',
    'مُدِيرُ المَدْرَسَةِ (-u as subject), then حَاضِرٌ.',
    'كِتَابَ is the object (-a), الطَّالِبِ the second noun (-i).'
  ]
};

ABJAD.study.u6cl6 = {
  teach: [
    ['The endings without ال',
      `<p>Without ال the three endings are doubled and add an n:</p>
       <ul><li>ـٌ -un: subject</li>
       <li>ـً -an: object, usually with an extra alif ـًا</li>
       <li>ـٍ -in: after a preposition or as a second noun</li></ul>`,
      [['هَذَا كِتَابٌ', 'this is a book: -un'], ['اِشْتَرَيْتُ كِتَابًا', 'I bought a book: -an'], ['قَرَأْتُ فِي كِتَابٍ', 'I read in a book: -in']]],

    ['The describing word follows',
      `<p>A describing word copies the ending of its noun: مَدِينَةٌ كَبِيرَةٌ, فِي مَدِينَةٍ كَبِيرَةٍ.</p>
       <p>A word with ال, or the first word of an iḍāfa, never takes tanwīn.</p>`,
      [['هَذِهِ مَدِينَةٌ كَبِيرَةٌ', 'this is a big city'], ['سَكَنْتُ فِي مَدِينَةٍ كَبِيرَةٍ', 'I lived in a big city']],
      { try: ['Put the endings: رَأَيْتُ سَيَّارَة جَدِيدَة (I saw a new car)', '<b>رَأَيْتُ سَيَّارَةً جَدِيدَةً</b>. Object -an, and the describing word copies it.'] }],

    ['Remember',
      `<ul><li>-un, -an, -in without ال.</li>
       <li>The describing word copies the ending.</li></ul>`]
  ],
  why: [
    'هَذَا is followed by the subject form: قَلَمٌ.',
    'The apple is the object: تُفَّاحَةً.',
    'After عَلَى: كُرْسِيٍّ, -in.',
    'The describing word copies بَيْتٍ: كَبِيرٍ.',
    'A word with ال never takes tanwīn.',
    '-an usually comes with an extra alif: ـًا.',
    '',
    'Object -an, and the describing word copies it: كَبِيرَةً.'
  ]
};

ABJAD.study.u6cl7 = {
  teach: [
    ['Present verbs have endings too',
      `<p>A present verb normally ends in <b>-u</b>: يَكْتُبُ.</p>
       <ul><li>After أَنْ (to), لَنْ (will not), كَيْ or لِـ (so that): <b>-a</b>. لَنْ يَكْتُبَ.</li>
       <li>After لَمْ (did not) and the لَا of "don't!": <b>sukūn</b>. لَمْ يَكْتُبْ.</li></ul>
       <p>Past verbs and commands never change like this.</p>`,
      [['يَذْهَبُ إِلَى المَدْرَسَةِ', 'he goes to school'], ['أُرِيدُ أَنْ أَذْهَبَ', 'I want to go'], ['لَنْ أَذْهَبَ', 'I will not go'], ['لَمْ أَذْهَبْ', 'I did not go'], ['لَا تَذْهَبْ!', 'don\u2019t go!']]],

    ['Sukūn before ال',
      `<p>A sukūn can't sit right before ال, so it becomes kasra to join the words: لَمْ يَفْهَمِ الدَّرْسَ.</p>`,
      [['لَمْ يَفْهَمِ الدَّرْسَ', 'he did not understand the lesson']],
      { try: ['Finish the verb: لَنْ أَكْتُبـ (I will not write)', '<b>لَنْ أَكْتُبَ</b>. After لَنْ the verb ends in -a.'] }],

    ['Remember',
      `<ul><li>Normal: -u. After أَنْ and لَنْ: -a. After لَمْ: sukūn.</li></ul>`]
  ],
  why: [
    'After أَنْ the verb ends in -a: أَنَامَ.',
    'After لَمْ the verb ends in sukūn, which turns into kasra before ال.',
    'After لَنْ the verb ends in -a.',
    'With no little word in front, the verb ends in -u.',
    'لَمْ gives the verb a sukūn.',
    'لَنْ gives the verb -a.',
    'Two sukūns can\u2019t meet, so the sukūn becomes kasra before ال.',
    'لَمْ أَذْهَبْ with sukūn, then إِلَى السُّوقِ.',
    'أَنْ أَتَعَلَّمَ with -a, then العَرَبِيَّةَ (the object).'
  ]
};

ABJAD.study.u6cl8 = {
  teach: [
    ['One sentence, three endings',
      `<p>Look at this sentence: وَضَعَ المُعَلِّمُ الكِتَابَ عَلَى المَكْتَبِ</p>
       <ul><li>المُعَلِّمُ did the action: <b>-u</b></li>
       <li>الكِتَابَ received it: <b>-a</b></li>
       <li>المَكْتَبِ comes after عَلَى: <b>-i</b></li></ul>`],

    ['Three questions for every noun',
      `<ol><li>Did it do the action, or is it what the sentence is about? → -u</li>
       <li>Did the action fall on it? → -a</li>
       <li>Is there a preposition or an "of" in front of it? → -i</li></ol>`,
      [['قَرَأَ الطَّالِبُ القِصَّةَ فِي المَكْتَبَةِ', 'the student read the story in the library'], ['أَعْطَتِ الأُمُّ الطِّفْلَ حَلِيبًا', 'the mother gave the child milk'], ['رَكِبَ أَخِي سَيَّارَةَ أَبِي', 'my brother rode in my father\u2019s car']],
      { try: ['Give each noun its ending: كَتَبَ الوَلَد الرِّسَالَة فِي الغُرْفَة', '<b>كَتَبَ الوَلَدُ الرِّسَالَةَ فِي الغُرْفَةِ</b>: doer -u, object -a, after فِي -i.'] }]
  ],
  why: [
    'The book received the action, so -a.',
    'Doer -u, object -a: الطِّفْلُ الحَلِيبَ.',
    'The teacher did the action, so -u.',
    'The letter is what she wrote. Without ال: رِسَالَةً.',
    'After إِلَى: -i.',
    'The car is what he rode: the object.',
    'Doer -u, object -a, after فِي -i.',
    'فَتَحَتِ البِنْتُ (doer), نَافِذَةَ (object), الغُرْفَةِ (second noun).'
  ]
};

ABJAD.study.u6cl10 = {
  teach: [
    ['How to read this text',
      `<ol><li>Read the new words first.</li>
       <li>Read the text once for meaning.</li>
       <li>Read it again and, for each noun, ask the three questions: doer, object, or after a preposition?</li></ol>
       <div class="tip">Names like سَالِمٌ take tanwīn too: سَالِمٌ when he is the doer.</div>`]
  ],
  why: [
    'طَلَبَ سَالِمٌ كِتَابًا عَنْ تَارِيخِ الإِمَارَاتِ.',
    'وَجَدَتِ الأَمِينَةُ الكِتَابَ عَلَى الرَّفِّ العَالِي.',
    'كَانَ الكِتَابُ مُمْتِعًا: the book was enjoyable.',
    'The book is the object, and it has no ال: -an.',
    'It comes after عَلَى.',
    'لَمْ gives the verb a sukūn.',
    'أَنْ gives the verb -a.'
  ]
};
