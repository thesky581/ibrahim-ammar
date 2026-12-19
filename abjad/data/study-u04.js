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
