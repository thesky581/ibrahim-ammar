ABJAD.units.push({
  id: 'u6c', title: 'First steps in iʿrāb', ar: 'خُطُوَاتٌ أُولَى فِي الإِعْرَابِ', desc: 'One small step at a time: why the last vowel of a word changes, before the full grammar unit.',
  lessons: [
    { id: 'u6cl1', kind: 'grammar', glyph: 'ـُ ـَ ـِ', title: 'Listen to the last vowel', desc: 'The same word can end in -u, -a or -i.',
      teach: [['The ending moves', '<p>Look at the word <span class="ar">الكِتَاب</span> in three sentences. The word does not change, only its <b>last vowel</b>:</p><p><span class="ar">الكِتَابُ</span> with <b>-u</b>, <span class="ar">الكِتَابَ</span> with <b>-a</b>, <span class="ar">الكِتَابِ</span> with <b>-i</b>.</p><p>The ending tells you the <b>job</b> of the word in the sentence. This system is called <span class="ar">الإِعْرَابُ</span>. In this unit you learn it one job at a time.</p><div class="tip">You have already met it: <span class="ar">فِي البَيْتِ</span> (-i after a preposition) and <span class="ar">كَانَ الجَوُّ جَمِيلًا</span> (-an after كَانَ).</div>', [['الكِتَابُ مُفِيدٌ', 'the book is useful: -u'], ['قَرَأْتُ الكِتَابَ', 'I read the book: -a'], ['نَظَرْتُ فِي الكِتَابِ', 'I looked in the book: -i']]]],
      q: [
        ['c', 'In قَرَأْتُ الكِتَابَ, what is the last vowel of الكِتَابَ?', ['-a (fatḥa)', '-u (ḍamma)', '-i (kasra)', 'no vowel']],
        ['c', 'In الكِتَابُ مُفِيدٌ, what is the last vowel of الكِتَابُ?', ['-u (ḍamma)', '-a (fatḥa)', '-i (kasra)', 'no vowel']],
        ['c', 'In فِي البَيْتِ, what is the last vowel of البَيْتِ?', ['-i (kasra)', '-u (ḍamma)', '-a (fatḥa)', 'no vowel']],
        ['c', 'What does the last vowel of a noun tell you?', ['its job in the sentence', 'if it is masculine', 'if it is plural', 'how old the word is']],
        ['c', 'Which mark is the ḍamma?', ['ـُ', 'ـَ', 'ـِ', 'ـْ']],
        ['c', 'Which mark is the kasra?', ['ـِ', 'ـُ', 'ـَ', 'ـّ']],
        ['l', 'البَابُ', ['البَابُ', 'البَابَ', 'البَابِ', 'بَابٌ']],
        ['l', 'المَدْرَسَةِ', ['المَدْرَسَةِ', 'المَدْرَسَةُ', 'المَدْرَسَةَ', 'مَدْرَسَةٌ']]
      ] },
    { id: 'u6cl2', kind: 'grammar', glyph: 'ـُ', title: 'The subject ends in -u', desc: 'Raf‘: the main word of the sentence.',
      teach: [['-u for the subject', '<p>The word a sentence is <b>about</b> ends in <b>-u</b> (<span class="ar">ـُ</span>, or <span class="ar">ـٌ</span> without <span class="ar">ال</span>). This is <span class="ar">الرَّفْعُ</span>.</p><p>In a nominal sentence <b>both</b> words usually end in -u: <span class="ar">الطَّالِبُ مُجْتَهِدٌ</span>. In a verbal sentence the <b>doer</b> after the verb ends in -u: <span class="ar">نَجَحَ الطَّالِبُ</span>.</p>', [['المُعَلِّمُ حَاضِرٌ', 'the teacher is present'], ['الشَّمْسُ سَاطِعَةٌ', 'the sun is shining'], ['جَاءَ الضَّيْفُ', 'the guest came'], ['يَلْعَبُ الوَلَدُ', 'the boy plays']]]],
      q: [
        ['c', 'Choose: ____ نَظِيفٌ (the house)', ['البَيْتُ', 'البَيْتَ', 'البَيْتِ', 'بَيْتٍ']],
        ['c', 'Choose: جَاءَ ____ (the teacher)', ['المُعَلِّمُ', 'المُعَلِّمَ', 'المُعَلِّمِ', 'مُعَلِّمًا']],
        ['c', 'Choose: السَّمَاءُ ____ (clear)', ['صَافِيَةٌ', 'صَافِيَةً', 'صَافِيَةٍ', 'الصَّافِيَةِ']],
        ['c', 'Choose: نَامَ ____ (the child)', ['الطِّفْلُ', 'الطِّفْلَ', 'الطِّفْلِ', 'طِفْلًا']],
        ['c', 'In سَافَرَ أَبِي, who did the action?', ['أَبِي', 'سَافَرَ', 'nobody', 'the sentence has no doer']],
        ['c', 'Which sentence is vowelled correctly?', ['الجَوُّ حَارٌّ', 'الجَوَّ حَارًّا', 'الجَوِّ حَارٍّ', 'الجَوُّ حَارٍّ']],
        ['b', 'Build: the student is hard-working', 'الطَّالِبُ مُجْتَهِدٌ', 'مُجْتَهِدًا'],
        ['b', 'Build: the guest came', 'جَاءَ الضَّيْفُ', 'الضَّيْفَ']
      ] },
    { id: 'u6cl3', kind: 'grammar', glyph: 'ـَ', title: 'The object ends in -a', desc: 'Naṣb: the thing the action falls on.',
      teach: [['-a for the object', '<p>The word that <b>receives</b> the action ends in <b>-a</b> (<span class="ar">ـَ</span>, or <span class="ar">ـًا</span> without <span class="ar">ال</span>). This is <span class="ar">النَّصْبُ</span>.</p><p>Ask “what?” or “whom?” after the verb: <span class="ar">قَرَأَ أَحْمَدُ القِصَّةَ</span>. Read what? The story: <span class="ar">القِصَّةَ</span> ends in -a.</p><div class="tip">Without <span class="ar">ال</span> add an alif: <span class="ar">شَرِبْتُ مَاءً، أَكَلْتُ تُفَّاحَةً، رَأَيْتُ قِطًّا</span>. (No extra alif after <span class="ar">ة</span> or <span class="ar">ء</span>.)</div>', [['فَتَحَ الوَلَدُ البَابَ', 'the boy opened the door'], ['تُحِبُّ أُخْتِي القِرَاءَةَ', 'my sister loves reading'], ['اِشْتَرَيْتُ قَلَمًا', 'I bought a pen'], ['رَأَيْنَا طَائِرَةً', 'we saw a plane']]]],
      q: [
        ['c', 'Choose: فَتَحَ الوَلَدُ ____ (the window)', ['النَّافِذَةَ', 'النَّافِذَةُ', 'النَّافِذَةِ', 'نَافِذَةٌ']],
        ['c', 'Choose: شَرِبْتُ ____ (water)', ['مَاءً', 'مَاءٌ', 'مَاءٍ', 'المَاءُ']],
        ['c', 'Choose: اِشْتَرَى أَبِي ____ (a car)', ['سَيَّارَةً', 'سَيَّارَةٌ', 'سَيَّارَةٍ', 'السَّيَّارَةُ']],
        ['c', 'Choose: رَأَيْتُ ____ (a cat)', ['قِطًّا', 'قِطٌّ', 'قِطٍّ', 'القِطُّ']],
        ['c', 'In كَتَبَ الطَّالِبُ الدَّرْسَ, which word is the object?', ['الدَّرْسَ', 'الطَّالِبُ', 'كَتَبَ', 'there is no object']],
        ['c', 'In تَأْكُلُ البِنْتُ التُّفَّاحَةَ, which word ends in -u?', ['البِنْتُ', 'التُّفَّاحَةَ', 'both', 'neither']],
        ['c', 'Which is correct?', ['أَكَلَ الوَلَدُ الخُبْزَ', 'أَكَلَ الوَلَدَ الخُبْزُ', 'أَكَلَ الوَلَدِ الخُبْزِ', 'أَكَلَ الوَلَدُ الخُبْزُ']],
        ['b', 'Build: the boy opened the door', 'فَتَحَ الوَلَدُ البَابَ', 'البَابُ'],
        ['b', 'Build: I bought a pen', 'اِشْتَرَيْتُ قَلَمًا', 'قَلَمٌ'],
        ['k', 'Type “a pen” as an object (with the alif of -an)', 'قلما']
      ] },
    { id: 'u6cl4', kind: 'grammar', glyph: 'ـِ', title: 'After a preposition: -i', desc: 'Jarr: فِي، مِنْ، إِلَى، عَلَى، عَنْ، بِـ، لِـ.',
      teach: [['-i after a preposition', '<p>Every noun right after a preposition ends in <b>-i</b> (<span class="ar">ـِ</span>, or <span class="ar">ـٍ</span> without <span class="ar">ال</span>). This is <span class="ar">الجَرُّ</span>.</p><p>Prepositions: <span class="ar">فِي، مِنْ، إِلَى، عَلَى، عَنْ، بِـ، لِـ، كَـ</span>. The place words you learned (<span class="ar">أَمَامَ، خَلْفَ، بَيْنَ، بَعْدَ، قَبْلَ</span>) also take a noun in -i.</p>', [['فِي المَدْرَسَةِ', 'in the school'], ['مِنْ دُبَيّ إِلَى العَيْنِ', 'from Dubai to Al Ain'], ['عَلَى الطَّاوِلَةِ', 'on the table'], ['كَتَبْتُ بِقَلَمٍ', 'I wrote with a pen'], ['بَعْدَ الدَّرْسِ', 'after the lesson']]]],
      q: [
        ['c', 'Choose: الكِتَابُ عَلَى ____ (the table)', ['الطَّاوِلَةِ', 'الطَّاوِلَةُ', 'الطَّاوِلَةَ', 'طَاوِلَةٌ']],
        ['c', 'Choose: ذَهَبْتُ إِلَى ____ (the market)', ['السُّوقِ', 'السُّوقُ', 'السُّوقَ', 'سُوقًا']],
        ['c', 'Choose: كَتَبْتُ بِـ____ (a pen)', ['قَلَمٍ', 'قَلَمٌ', 'قَلَمًا', 'القَلَمُ']],
        ['c', 'Choose: نَلْعَبُ بَعْدَ ____ (the lesson)', ['الدَّرْسِ', 'الدَّرْسُ', 'الدَّرْسَ', 'دَرْسًا']],
        ['c', 'Which word is NOT a preposition?', ['البَيْتُ', 'فِي', 'عَلَى', 'مِنْ']],
        ['c', 'Why does المَدِينَةِ end in -i in سَافَرْتُ إِلَى المَدِينَةِ?', ['it comes after a preposition', 'it is the doer', 'it is the object', 'it is feminine']],
        ['b', 'Build: from Dubai to Al Ain', 'مِنْ دُبَيّ إِلَى العَيْنِ', 'العَيْنُ'],
        ['b', 'Build: the cat is under the car', 'القِطُّ تَحْتَ السَّيَّارَةِ', 'السَّيَّارَةُ']
      ] },
    { id: 'u6cl5', kind: 'grammar', glyph: 'بَابُ البَيْتِ', title: 'The “of” noun: -i again', desc: 'In iḍāfa the second noun always ends in -i.',
      teach: [['Iḍāfa and kasra', '<p>You know iḍāfa: <span class="ar">بَابُ البَيْتِ</span> the door of the house. The <b>second</b> noun always ends in <b>-i</b>. The <b>first</b> noun has no <span class="ar">ال</span> and no tanwīn, and its ending depends on its job.</p>', [['بَابُ البَيْتِ مَفْتُوحٌ', 'the door of the house is open'], ['فَتَحْتُ بَابَ البَيْتِ', 'I opened the door of the house'], ['جَلَسْتُ أَمَامَ بَابِ البَيْتِ', 'I sat in front of the door of the house'], ['مُدِيرُ المَدْرَسَةِ', 'the head of the school'], ['كِتَابُ الطَّالِبِ', 'the student’s book']]]],
      q: [
        ['c', 'Choose: مُعَلِّمُ ____ (the class)', ['الفَصْلِ', 'الفَصْلُ', 'الفَصْلَ', 'فَصْلٌ']],
        ['c', 'Choose: سَيَّارَةُ ____ (my father’s car: father = الأَب)', ['أَبِي', 'أَبًا', 'الأَبُ', 'أَبٌ']],
        ['c', 'In فَتَحْتُ بَابَ البَيْتِ, why is it بَابَ with -a?', ['it is the object of فَتَحْتُ', 'it is after a preposition', 'it is the second noun', 'it is the subject']],
        ['c', 'In بَابُ البَيْتِ مَفْتُوحٌ, why is it البَيْتِ with -i?', ['it is the second noun of the iḍāfa', 'it is the object', 'it is the subject', 'it is a verb']],
        ['c', 'Which iḍāfa is correct?', ['مُدِيرُ المَدْرَسَةِ', 'المُدِيرُ المَدْرَسَةِ', 'مُدِيرٌ المَدْرَسَةُ', 'مُدِيرُ المَدْرَسَةُ']],
        ['c', 'Choose: جَلَسْتُ فِي غُرْفَةِ ____ (the teachers)', ['المُعَلِّمِينَ', 'المُعَلِّمُونَ', 'المُعَلِّمَانِ', 'المُعَلِّمُ']],
        ['b', 'Build: the head of the school is present', 'مُدِيرُ المَدْرَسَةِ حَاضِرٌ', 'المُدِيرُ'],
        ['b', 'Build: I read the student’s book', 'قَرَأْتُ كِتَابَ الطَّالِبِ', 'الكِتَابَ']
      ] },
    { id: 'u6cl6', kind: 'grammar', glyph: 'ـٌ ـً ـٍ', title: 'Tanwīn in the three cases', desc: '-un, -an, -in: the endings without ال.',
      teach: [['Doubled marks', '<p>Without <span class="ar">ال</span>, the endings are doubled and add an <b>n</b> sound:</p><p><span class="ar">ـٌ</span> -un (raf‘) · <span class="ar">ـً</span> -an (naṣb, usually with an extra alif <span class="ar">ـًا</span>) · <span class="ar">ـٍ</span> -in (jarr)</p><div class="tip">Words with <span class="ar">ال</span>, or the first word of an iḍāfa, never take tanwīn.</div>', [['هَذَا كِتَابٌ', 'this is a book: -un'], ['اِشْتَرَيْتُ كِتَابًا', 'I bought a book: -an'], ['قَرَأْتُ فِي كِتَابٍ', 'I read in a book: -in'], ['هَذِهِ مَدِينَةٌ كَبِيرَةٌ', 'this is a big city'], ['سَكَنْتُ فِي مَدِينَةٍ كَبِيرَةٍ', 'I lived in a big city']]]],
      q: [
        ['c', 'Choose: هَذَا ____ (a pen)', ['قَلَمٌ', 'قَلَمًا', 'قَلَمٍ', 'القَلَمَ']],
        ['c', 'Choose: أَكَلْتُ ____ (an apple)', ['تُفَّاحَةً', 'تُفَّاحَةٌ', 'تُفَّاحَةٍ', 'التُّفَّاحَةِ']],
        ['c', 'Choose: جَلَسْتُ عَلَى ____ (a chair)', ['كُرْسِيٍّ', 'كُرْسِيٌّ', 'كُرْسِيًّا', 'الكُرْسِيُّ']],
        ['c', 'Choose: سَكَنْتُ فِي بَيْتٍ ____ (big)', ['كَبِيرٍ', 'كَبِيرٌ', 'كَبِيرًا', 'الكَبِيرِ']],
        ['c', 'Which word can NOT take tanwīn?', ['البَيْتُ', 'بَيْتٌ', 'قَلَمٌ', 'مَدِينَةٌ']],
        ['c', 'Which tanwīn usually has an extra alif?', ['ـً (-an)', 'ـٌ (-un)', 'ـٍ (-in)', 'none of them']],
        ['m', [['ـٌ', '-un, raf‘'], ['ـً', '-an, naṣb'], ['ـٍ', '-in, jarr'], ['ـُ', '-u, raf‘'], ['ـِ', '-i, jarr']]],
        ['b', 'Build: I saw a big car', 'رَأَيْتُ سَيَّارَةً كَبِيرَةً', 'كَبِيرَةٌ']
      ] },
    { id: 'u6cl7', kind: 'grammar', glyph: 'يَكْتُبُ', title: 'Endings on present verbs', desc: 'يَكْتُبُ, أَنْ يَكْتُبَ, لَمْ يَكْتُبْ.',
      teach: [['Verbs have endings too', '<p>A present verb normally ends in <b>-u</b>: <span class="ar">يَكْتُبُ</span>.</p><p>After <span class="ar">أَنْ</span> (to), <span class="ar">لَنْ</span> (will not), <span class="ar">كَيْ / لِـ</span> (so that) it ends in <b>-a</b>: <span class="ar">لَنْ يَكْتُبَ</span>.</p><p>After <span class="ar">لَمْ</span> (did not) and <span class="ar">لَا</span> of “don’t!” it has <b>no vowel</b> (sukūn): <span class="ar">لَمْ يَكْتُبْ</span>.</p><div class="tip">Past verbs and commands never change like this.</div>', [['يَذْهَبُ إِلَى المَدْرَسَةِ', 'he goes to school'], ['أُرِيدُ أَنْ أَذْهَبَ', 'I want to go'], ['لَنْ أَذْهَبَ', 'I will not go'], ['لَمْ أَذْهَبْ', 'I did not go'], ['لَا تَذْهَبْ!', 'don’t go!']]]],
      q: [
        ['c', 'Choose: أُرِيدُ أَنْ ____ (to sleep)', ['أَنَامَ', 'أَنَامُ', 'أَنَمْ', 'نِمْتُ']],
        ['c', 'Choose: لَمْ ____ الدَّرْسَ (he did not understand)', ['يَفْهَمِ', 'يَفْهَمُ', 'يَفْهَمَ', 'فَهِمَ']],
        ['c', 'Choose: لَنْ ____ (I will not be late)', ['أَتَأَخَّرَ', 'أَتَأَخَّرُ', 'أَتَأَخَّرْ', 'تَأَخَّرْتُ']],
        ['c', 'Choose: هُوَ ____ كُلَّ يَوْمٍ (he reads)', ['يَقْرَأُ', 'يَقْرَأَ', 'يَقْرَأْ', 'قَرَأْ']],
        ['c', 'Which little word gives the verb a sukūn?', ['لَمْ', 'لَنْ', 'أَنْ', 'سَوْفَ']],
        ['c', 'Which little word gives the verb -a?', ['لَنْ', 'لَمْ', 'سَـ', 'قَدْ']],
        ['c', 'Why is it يَفْهَمِ with kasra in لَمْ يَفْهَمِ الدَّرْسَ?', ['the sukūn becomes kasra before ال to join the words', 'it is after a preposition', 'it is iḍāfa', 'it is a mistake']],
        ['b', 'Build: I did not go to the market', 'لَمْ أَذْهَبْ إِلَى السُّوقِ', 'أَذْهَبُ'],
        ['b', 'Build: I want to learn Arabic', 'أُرِيدُ أَنْ أَتَعَلَّمَ العَرَبِيَّةَ', 'أَتَعَلَّمُ']
      ] },
    { id: 'u6cl8', kind: 'grammar', glyph: 'إِعْرَاب', title: 'Putting it together', desc: 'Read a full sentence and explain every ending.',
      teach: [['One sentence, three endings', '<p>Look at this sentence and ask about each noun: what is its job?</p><p><span class="ar">وَضَعَ المُعَلِّمُ الكِتَابَ عَلَى المَكْتَبِ</span></p><p><span class="ar">المُعَلِّمُ</span> did the action: <b>-u</b>. <span class="ar">الكِتَابَ</span> received it: <b>-a</b>. <span class="ar">المَكْتَبِ</span> comes after <span class="ar">عَلَى</span>: <b>-i</b>.</p><div class="tip">Three questions to ask: Who did it? (-u) What did he do it to? (-a) Is there a preposition or an “of” in front? (-i)</div>', [['قَرَأَ الطَّالِبُ القِصَّةَ فِي المَكْتَبَةِ', 'the student read the story in the library'], ['أَعْطَتِ الأُمُّ الطِّفْلَ حَلِيبًا', 'the mother gave the child milk'], ['رَكِبَ أَخِي سَيَّارَةَ أَبِي', 'my brother rode in my father’s car']]]],
      q: [
        ['c', 'In وَضَعَ المُعَلِّمُ الكِتَابَ عَلَى المَكْتَبِ, which word ends in -a?', ['الكِتَابَ', 'المُعَلِّمُ', 'المَكْتَبِ', 'وَضَعَ']],
        ['c', 'Choose the correctly vowelled sentence:', ['شَرِبَ الطِّفْلُ الحَلِيبَ', 'شَرِبَ الطِّفْلَ الحَلِيبُ', 'شَرِبَ الطِّفْلِ الحَلِيبِ', 'شَرِبَ الطِّفْلُ الحَلِيبِ']],
        ['c', 'Choose: دَخَلَ ____ الفَصْلَ (the teacher)', ['المُعَلِّمُ', 'المُعَلِّمَ', 'المُعَلِّمِ', 'مُعَلِّمًا']],
        ['c', 'Choose: كَتَبَتِ البِنْتُ ____ (a letter)', ['رِسَالَةً', 'رِسَالَةٌ', 'رِسَالَةٍ', 'الرِّسَالَةُ']],
        ['c', 'Choose: سَافَرَ أَخِي إِلَى ____ (the city)', ['المَدِينَةِ', 'المَدِينَةُ', 'المَدِينَةَ', 'مَدِينَةٌ']],
        ['c', 'In رَكِبَ أَخِي سَيَّارَةَ أَبِي, why does سَيَّارَةَ end in -a?', ['it is the object', 'it is after a preposition', 'it is the doer', 'it is the second noun of the iḍāfa']],
        ['b', 'Build: the student read the story in the library', 'قَرَأَ الطَّالِبُ القِصَّةَ فِي المَكْتَبَةِ', 'القِصَّةُ'],
        ['b', 'Build: the girl opened the window of the room', 'فَتَحَتِ البِنْتُ نَافِذَةَ الغُرْفَةِ', 'الغُرْفَةُ']
      ] },
    { id: 'u6cl9', kind: 'review', title: 'Revision: the three endings', desc: 'Iḍāfa, prepositions, كَانَ and the new ending rules, mixed together.', from: ['u4l7', 'u4l9', 'u6bl6', 'u6cl2', 'u6cl3', 'u6cl4', 'u6cl5', 'u6cl6', 'u6cl7'] },
    { id: 'u6cl10', kind: 'read', title: 'Reading: In the library', desc: 'A fully vowelled text. Watch every ending.',
      text: { title: 'فِي المَكْتَبَةِ', lines: [
        ['ذَهَبَ سَالِمٌ إِلَى مَكْتَبَةِ المَدْرَسَةِ بَعْدَ الدَّرْسِ.', 'Salem went to the school library after the lesson.'],
        ['اِسْتَقْبَلَتْهُ أَمِينَةُ المَكْتَبَةِ بِابْتِسَامَةٍ.', 'The librarian welcomed him with a smile.'],
        ['طَلَبَ سَالِمٌ كِتَابًا عَنْ تَارِيخِ الإِمَارَاتِ.', 'Salem asked for a book about the history of the Emirates.'],
        ['وَجَدَتِ الأَمِينَةُ الكِتَابَ عَلَى الرَّفِّ العَالِي.', 'The librarian found the book on the high shelf.'],
        ['جَلَسَ سَالِمٌ عَلَى كُرْسِيٍّ قُرْبَ النَّافِذَةِ، وَقَرَأَ الفَصْلَ الأَوَّلَ.', 'Salem sat on a chair near the window and read the first chapter.'],
        ['كَانَ الكِتَابُ مُمْتِعًا، فَلَمْ يَشْعُرْ سَالِمٌ بِالوَقْتِ.', 'The book was enjoyable, so Salem did not notice the time.'],
        ['قَبْلَ المَغْرِبِ أَعَادَ الكِتَابَ، وَوَعَدَ أَنْ يَرْجِعَ غَدًا.', 'Before sunset he returned the book and promised to come back tomorrow.']
      ] },
      v: ['أَمِينَةُ المَكْتَبَةِ|ameenat al-maktaba|the librarian (f)', 'اِسْتَقْبَلَ|istaqbala|welcomed', 'اِبْتِسَامَة|ibtisaama|smile', 'تَارِيخ|taareekh|history', 'رَفّ|raff|shelf', 'مُمْتِع|mumtiʿ|enjoyable', 'أَعَادَ|aʿaada|returned (something)', 'وَعَدَ|waʿada|promised'],
      q: [
        ['c', 'What book did Salem ask for?', ['a book about the history of the Emirates', 'a story about the sea', 'a science book', 'a book of poems']],
        ['c', 'Where was the book?', ['on the high shelf', 'on the table', 'under the chair', 'in the classroom']],
        ['c', 'Why did Salem not notice the time?', ['the book was enjoyable', 'he fell asleep', 'he had no watch', 'the library was empty']],
        ['c', 'In طَلَبَ سَالِمٌ كِتَابًا, why does كِتَابًا end in -an?', ['it is the object, without ال', 'it is the doer', 'it is after a preposition', 'because of كَانَ']],
        ['c', 'In عَلَى الرَّفِّ, why does الرَّفِّ end in -i?', ['it comes after a preposition', 'it is the object', 'it is the doer', 'it is plural']],
        ['c', 'In فَلَمْ يَشْعُرْ, why does the verb end in sukūn?', ['because of لَمْ', 'because of فَـ', 'it is a past verb', 'it is a command']],
        ['c', 'In وَعَدَ أَنْ يَرْجِعَ, why does يَرْجِعَ end in -a?', ['because of أَنْ', 'because of وَعَدَ', 'it is a past verb', 'it is the object']]
      ] },
    { id: 'u6ct', kind: 'test', title: 'Exam: the ending maze', desc: 'Raf‘, naṣb and jarr, tanwīn, and the endings of present verbs.' }
  ]
});
