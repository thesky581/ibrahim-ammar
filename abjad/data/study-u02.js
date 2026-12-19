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
    'You heard "a", which is fatḥa: دَ. ذَ has a dot and sounds like "th" in "this".',
    'You heard "s" with "u": سُ. شُ has three dots and sounds like "sh".',
    'Every letter has fatḥa: كَ ka + تَ ta + بَ ba = kataba.',
    'All three letters have fatḥa: جَ ja + لَ la + سَ sa = jalasa, "he sat".',
    'Three fatḥas: dha-ha-ba, "he went". The first letter is ذ (dh), not د (d).',
    'Kasra is the only one of the three short vowels written below the letter.'
  ]
};
