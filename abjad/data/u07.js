ABJAD.units.push({
  id: 'u7', title: 'Iʿrāb in sentences', ar: 'أُسُسُ الإِعْرَابِ', desc: 'Why words end in -u, -a, -i: subject, object, kāna, inna and more.',
  lessons: [
    { id: 'u7l1', kind: 'grammar', glyph: 'اِسْم', title: 'Noun, verb, particle', desc: 'The three kinds of word: اِسْمٌ، فِعْلٌ، حَرْفٌ.',
      teach: [['Every word is one of three kinds', '<p>Arabic grammar (<span class="ar">النَّحْوُ</span>) puts every word into one of three groups:</p><p><b><span class="ar">اِسْمٌ</span></b> noun: a person, thing, place, idea, also adjectives and pronouns. Signs: it can take <span class="ar">ال</span>, tanwīn, or come after a preposition.<br><b><span class="ar">فِعْلٌ</span></b> verb: an action with a time (past, present, command).<br><b><span class="ar">حَرْفٌ</span></b> particle: a small word with no meaning alone (<span class="ar">فِي، مِنْ، هَلْ، لَمْ، إِنَّ</span>).</p>', [['الكِتَابُ', 'اِسْم: takes ال'], ['كِتَابٌ', 'اِسْم: takes tanwīn'], ['كَتَبَ / يَكْتُبُ / اُكْتُبْ', 'فِعْل: past / present / command'], ['فِي، عَلَى، لَمْ، هَلْ', 'حَرْف: particles']]]],
      q: [
        ['c', 'What kind of word is المَدْرَسَةُ?', ['اِسْم', 'فِعْل', 'حَرْف']],
        ['c', 'What kind of word is يَلْعَبُ?', ['فِعْل', 'اِسْم', 'حَرْف']],
        ['c', 'What kind of word is عَلَى?', ['حَرْف', 'اِسْم', 'فِعْل']],
        ['c', 'What kind of word is هُوَ?', ['اِسْم', 'فِعْل', 'حَرْف']],
        ['c', 'What kind of word is اِجْلِسْ?', ['فِعْل', 'اِسْم', 'حَرْف']],
        ['c', 'What kind of word is جَمِيلٌ?', ['اِسْم', 'فِعْل', 'حَرْف']],
        ['c', 'Which is a sign of a noun?', ['It can take ال or tanwīn', 'It shows a time', 'It has no meaning alone', 'It starts with يَـ']],
        ['c', 'In ذَهَبَ الوَلَدُ إِلَى البَيْتِ, which word is a حَرْف?', ['إِلَى', 'ذَهَبَ', 'الوَلَدُ', 'البَيْتِ']],
        ['c', 'In لَمْ يَحْضُرِ المُعَلِّمُ, which word is a فِعْل?', ['يَحْضُرِ', 'لَمْ', 'المُعَلِّمُ']]
      ] },
    { id: 'u7l2', kind: 'grammar', glyph: 'ـُ ـَ ـِ', title: 'The four cases', desc: 'رَفْعٌ، نَصْبٌ، جَرٌّ، جَزْمٌ and their signs.',
      teach: [
        ['What is iʿrāb?', '<p><b><span class="ar">الإِعْرَابُ</span></b> is the change at the <b>end</b> of a word that shows its job in the sentence. There are four states:</p><p><b><span class="ar">الرَّفْعُ</span></b> (nominative): sign <b>ḍamma</b> <span class="ar">ـُ</span>. For subjects.<br><b><span class="ar">النَّصْبُ</span></b> (accusative): sign <b>fatḥa</b> <span class="ar">ـَ</span>. For objects.<br><b><span class="ar">الجَرُّ</span></b> (genitive): sign <b>kasra</b> <span class="ar">ـِ</span>. After prepositions and in iḍāfa. Nouns only.<br><b><span class="ar">الجَزْمُ</span></b> (jussive): sign <b>sukūn</b> <span class="ar">ـْ</span>. Present verbs only, e.g. after <span class="ar">لَمْ</span>.</p>', [['جَاءَ الطَّالِبُ', 'رَفْع: الطَّالِبُ (subject)'], ['رَأَيْتُ الطَّالِبَ', 'نَصْب: الطَّالِبَ (object)'], ['سَلَّمْتُ عَلَى الطَّالِبِ', 'جَرّ: الطَّالِبِ (after a preposition)'], ['لَمْ يَذْهَبْ', 'جَزْم: يَذْهَبْ (after لَمْ)']]],
        ['Fixed words: مَبْنِيّ', '<p>Some words <b>never change</b> their ending. They are <span class="ar">مَبْنِيّ</span> (built/fixed): pronouns (<span class="ar">هُوَ، أَنَا</span>), demonstratives (<span class="ar">هَذَا</span>), relative pronouns (<span class="ar">الَّذِي</span>), most particles, past verbs and commands.</p><p>Words that change are <span class="ar">مُعْرَب</span>.</p>', [['هَذَا', 'مَبْنِيّ: always هَذَا'], ['الَّذِي', 'مَبْنِيّ'], ['كَتَبَ', 'مَبْنِيّ (past verb)'], ['الكِتَابُ / الكِتَابَ / الكِتَابِ', 'مُعْرَب: the ending changes']]]
      ],
      q: [
        ['c', 'What is the main sign of رَفْع?', ['ḍamma ـُ', 'fatḥa ـَ', 'kasra ـِ', 'sukūn ـْ']],
        ['c', 'What is the main sign of نَصْب?', ['fatḥa ـَ', 'ḍamma ـُ', 'kasra ـِ', 'sukūn ـْ']],
        ['c', 'What is the main sign of جر?', ['kasra ـِ', 'fatḥa ـَ', 'ḍamma ـُ', 'sukūn ـْ']],
        ['c', 'Which state is ONLY for present verbs?', ['الجَزْم', 'الجَرّ', 'الرَّفْع', 'النَّصْب']],
        ['c', 'Which state is ONLY for nouns?', ['الجَرّ', 'الجَزْم', 'الرَّفْع', 'النَّصْب']],
        ['c', 'In سَلَّمْتُ عَلَى المُدِيرِ, the word المُدِيرِ is…', ['مَجْرُور', 'مَرْفُوع', 'مَنْصُوب', 'مَجْزُوم']],
        ['c', 'In لَمْ يَنَمْ, the verb يَنَمْ is…', ['مَجْزُوم', 'مَرْفُوع', 'مَنْصُوب', 'مَجْرُور']],
        ['c', 'Which word is مَبْنِيّ (never changes)?', ['هَؤُلَاءِ', 'الوَلَدُ', 'كِتَابٌ', 'يَكْتُبُ']],
        ['c', 'Is the past verb ذَهَبَ مُعْرَب or مَبْنِيّ?', ['مَبْنِيّ', 'مُعْرَب']]
      ] },
    { id: 'u7l3', kind: 'grammar', glyph: 'مُبْتَدَأ', title: 'Subject and predicate: المُبْتَدَأُ وَالخَبَرُ', desc: 'The two parts of a nominal sentence are both marfūʿ.',
      teach: [
        ['Both are مَرْفُوع', '<p>In a nominal sentence the <span class="ar">مُبْتَدَأ</span> and the <span class="ar">خَبَر</span> are both <b>مَرْفُوع</b> (ḍamma).</p><p>How to parse <span class="ar">العِلْمُ نُورٌ</span>:<br><span class="ar">العِلْمُ</span>: مُبْتَدَأٌ مَرْفُوعٌ وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ الظَّاهِرَةُ.<br><span class="ar">نُورٌ</span>: خَبَرٌ مَرْفُوعٌ وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ الظَّاهِرَةُ.</p>', [['العِلْمُ نُورٌ', 'knowledge is light'], ['الصِّدْقُ جَمِيلٌ', 'honesty is beautiful'], ['الحَدِيقَةُ وَاسِعَةٌ', 'the garden is wide']]],
        ['Three kinds of خَبَر', '<p>1. <b>A single word</b> (<span class="ar">مُفْرَد</span>): <span class="ar">الجَوُّ جَمِيلٌ</span>.<br>2. <b>A sentence</b> (<span class="ar">جُمْلَة</span>): <span class="ar">الطَّالِبُ يَدْرُسُ</span> (verbal) or <span class="ar">الطَّالِبُ خُلُقُهُ حَسَنٌ</span> (nominal).<br>3. <b>A phrase</b> (<span class="ar">شِبْهُ جُمْلَة</span>): a preposition phrase <span class="ar">الكِتَابُ عَلَى المَكْتَبِ</span> or an adverb <span class="ar">الشَّجَرَةُ أَمَامَ البَيْتِ</span>.</p><div class="tip">If the مُبْتَدَأ has no ال and the خَبَر is a phrase, the خَبَر comes first: <span class="ar">فِي البَيْتِ رَجُلٌ</span> (there is a man in the house).</div>', [['الطَّالِبُ يَدْرُسُ', 'خَبَر = verbal sentence'], ['الكِتَابُ عَلَى المَكْتَبِ', 'خَبَر = phrase'], ['فِي الفَصْلِ طُلَّابٌ', 'phrase first, then the مُبْتَدَأ']]]
      ],
      q: [
        ['c', 'In العِلْمُ نُورٌ, نُورٌ is…', ['خَبَرٌ مَرْفُوعٌ', 'مُبْتَدَأٌ مَرْفُوعٌ', 'مَفْعُولٌ بِهِ مَنْصُوبٌ', 'فَاعِلٌ مَرْفُوعٌ']],
        ['c', 'The مُبْتَدَأ and خَبَر are both…', ['مَرْفُوعَان', 'مَنْصُوبَان', 'مَجْرُورَان', 'مَجْزُومَان']],
        ['c', 'In الطَّالِبُ يَدْرُسُ, what kind of خَبَر is يَدْرُسُ?', ['a verbal sentence (جُمْلَةٌ فِعْلِيَّةٌ)', 'a single word (مُفْرَد)', 'a phrase (شِبْهُ جُمْلَةٍ)', 'there is no خَبَر']],
        ['c', 'In الكِتَابُ عَلَى المَكْتَبِ, what kind of خَبَر is it?', ['شِبْهُ جُمْلَةٍ (a preposition phrase)', 'مُفْرَد', 'جُمْلَةٌ اسْمِيَّةٌ', 'جُمْلَةٌ فِعْلِيَّةٌ']],
        ['c', 'In فِي الفَصْلِ طُلَّابٌ, which word is the مُبْتَدَأ?', ['طُلَّابٌ', 'فِي', 'الفَصْلِ']],
        ['c', 'Choose the correct ending: المُعَلِّمُ ____ (hard-working)', ['مُجْتَهِدٌ', 'مُجْتَهِدًا', 'مُجْتَهِدٍ', 'مُجْتَهِدْ']],
        ['c', 'Choose the correct sentence:', ['الصَّبْرُ مِفْتَاحُ الفَرَجِ', 'الصَّبْرَ مِفْتَاحُ الفَرَجِ', 'الصَّبْرُ مِفْتَاحَ الفَرَجِ', 'الصَّبْرِ مِفْتَاحِ الفَرَجِ']],
        ['c', 'Parse الحَدِيقَةُ in الحَدِيقَةُ وَاسِعَةٌ', ['مُبْتَدَأٌ مَرْفُوعٌ وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ', 'خَبَرٌ مَرْفُوعٌ وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ', 'فَاعِلٌ مَرْفُوعٌ', 'مُبْتَدَأٌ مَنْصُوبٌ']]
      ] },
    { id: 'u7l4', kind: 'grammar', glyph: 'فَاعِل', title: 'Doer and object: الفَاعِلُ وَالمَفْعُولُ بِهِ', desc: 'The doer is marfūʿ, the object is manṣūb.',
      teach: [
        ['الفَاعِلُ مَرْفُوعٌ، المَفْعُولُ بِهِ مَنْصُوبٌ', '<p>In a verbal sentence: the <b>doer</b> (<span class="ar">الفَاعِل</span>) is <b>مَرْفُوع</b>; the <b>object</b> (<span class="ar">المَفْعُول بِهِ</span>), the thing the action happens to, is <b>مَنْصُوب</b>.</p><p>Parse <span class="ar">قَرَأَ الطَّالِبُ القِصَّةَ</span>:<br><span class="ar">قَرَأَ</span>: فِعْل ماضٍ مَبْنِيٌّ عَلَى الفَتْحِ.<br><span class="ar">الطَّالِبُ</span>: فَاعِلٌ مَرْفُوعٌ وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ.<br><span class="ar">القِصَّةَ</span>: مَفْعُولٌ بِهِ مَنْصُوبٌ وَعَلَامَةُ نَصْبِهِ الفَتْحَةُ.</p>', [['قَرَأَ الطَّالِبُ القِصَّةَ', 'the student read the story'], ['يَحْتَرِمُ الطُّلَّابُ المُعَلِّمَ', 'the students respect the teacher'], ['زَرَعَ الفَلَّاحُ نَخْلَةً', 'the farmer planted a palm tree']]],
        ['When the doer is a pronoun', '<p>The doer can be an ending on the verb: in <span class="ar">كَتَبْتُ الرِّسَالَةَ</span> the <span class="ar">ـتُ</span> is the فَاعِل (I). It can also be hidden: in <span class="ar">يَكْتُبُ</span> the doer is a hidden <span class="ar">هُوَ</span> (<span class="ar">ضَمِيرٌ مُسْتَتِرٌ</span>).</p><p>The object can come before the doer: <span class="ar">كَتَبَ الدَّرْسَ الطَّالِبُ</span>. The endings tell you who did what!</p>', [['كَتَبْتُ الرِّسَالَةَ', 'ـتُ is the doer'], ['أَكْرَمَ الضَّيْفَ صَاحِبُ البَيْتِ', 'object first, doer last: the host honoured the guest']]]
      ],
      q: [
        ['c', 'In زَرَعَ الفَلَّاحُ نَخْلَةً, the word نَخْلَةً is…', ['مَفْعُولٌ بِهِ مَنْصُوبٌ', 'فَاعِلٌ مَرْفُوعٌ', 'خَبَرٌ مَرْفُوعٌ', 'مَجْرُور']],
        ['c', 'In يَحْتَرِمُ الطُّلَّابُ المُعَلِّمَ, who respects whom?', ['the students respect the teacher', 'the teacher respects the students', 'both', 'neither']],
        ['c', 'In أَكْرَمَ الضَّيْفَ صَاحِبُ البَيْتِ, who is the فَاعِل?', ['صَاحِبُ', 'الضَّيْفَ', 'البَيْتِ']],
        ['c', 'Choose: شَرِبَ ____ العَصِيرَ (the child)', ['الطِّفْلُ', 'الطِّفْلَ', 'الطِّفْلِ']],
        ['c', 'Choose: كَتَبَتِ الطَّالِبَةُ ____ (the essay)', ['المَقَالَ', 'المَقَالُ', 'المَقَالِ']],
        ['c', 'In كَتَبْتُ الرِّسَالَةَ, what is the فَاعِل?', ['the ending ـتُ (I)', 'الرِّسَالَةَ', 'there is none']],
        ['c', 'Parse: سَاعَدَ أَحْمَدُ صَدِيقَهُ — the word صَدِيقَ is…', ['مَفْعُولٌ بِهِ مَنْصُوبٌ وَعَلَامَةُ نَصْبِهِ الفَتْحَةُ', 'فَاعِلٌ مَرْفُوعٌ', 'مُضَافٌ إِلَيْهِ مَجْرُورٌ', 'خَبَرٌ مَرْفُوعٌ']],
        ['c', 'Which sentence is correct?', ['فَتَحَ الحَارِسُ البَوَّابَةَ', 'فَتَحَ الحَارِسَ البَوَّابَةُ', 'فَتَحَ الحَارِسِ البَوَّابَةَ', 'فَتَحَ الحَارِسُ البَوَّابَةُ']],
        ['b', 'Build: the teacher explained the lesson', 'شَرَحَ المُعَلِّمُ الدَّرْسَ', 'الدَّرْسُ']
      ] },
    { id: 'u7l5', kind: 'grammar', glyph: 'جَرّ', title: 'Words in the genitive', desc: 'After a preposition, and the second noun of iḍāfa.',
      teach: [['Two reasons for جر', '<p>A noun is <b>مَجْرُور</b> (kasra) for two reasons:</p><p>1. After a <b>preposition</b> (<span class="ar">حَرْفُ جَرٍّ</span>): <span class="ar">مِنْ، إِلَى، عَنْ، عَلَى، فِي، بِـ، لِـ، كَـ</span>. Parse: <span class="ar">اسْمٌ مَجْرُورٌ وَعَلَامَةُ جَرِّهِ الكَسْرَةُ</span>.<br>2. As the <b>second noun of iḍāfa</b> (<span class="ar">مُضَافٌ إِلَيْهِ</span>): <span class="ar">كِتَابُ الطَّالِبِ</span>.</p>', [['ذَهَبْتُ إِلَى السُّوقِ', 'السُّوقِ: اِسْمٌ مَجْرُورٌ'], ['كَتَبْتُ بِالقَلَمِ', 'القَلَمِ: مَجْرُورٌ بِالبَاءِ'], ['هَذَا بَيْتُ المُعَلِّمِ', 'المُعَلِّمِ: مُضَافٌ إِلَيْهِ مَجْرُورٌ'], ['قَرَأْتُ عَنْ تَارِيخِ الإِمَارَاتِ', 'تَارِيخِ: مَجْرُورٌ، الإِمَارَاتِ: مُضَافٌ إِلَيْهِ مَجْرُورٌ']]]],
      q: [
        ['c', 'In بَابُ الفَصْلِ, the word الفَصْلِ is…', ['مُضَافٌ إِلَيْهِ مَجْرُورٌ', 'اِسْمٌ مَجْرُورٌ بِحَرْفِ الجَرِّ', 'فَاعِل', 'خَبَر']],
        ['c', 'In جَلَسْتُ عَلَى الكُرْسِيِّ, the word الكُرْسِيِّ is…', ['اِسْمٌ مَجْرُورٌ بِعَلَى', 'مُضَافٌ إِلَيْهِ', 'مَفْعُولٌ بِهِ', 'مُبْتَدَأ']],
        ['c', 'Choose: سَافَرْتُ إِلَى ____ (Sharjah)', ['الشَّارِقَةِ', 'الشَّارِقَةُ', 'الشَّارِقَةَ']],
        ['c', 'Choose: هَذِهِ حَقِيبَةُ ____ (the student)', ['الطَّالِبِ', 'الطَّالِبُ', 'الطَّالِبَ']],
        ['c', 'Which of these is a preposition (حَرْفُ جَرٍّ)?', ['عَنْ', 'لَمْ', 'هَلْ', 'إِنَّ']],
        ['c', 'Choose the correct sentence:', ['خَرَجَ الطُّلَّابُ مِنَ المَدْرَسَةِ', 'خَرَجَ الطُّلَّابُ مِنَ المَدْرَسَةُ', 'خَرَجَ الطُّلَّابِ مِنَ المَدْرَسَةِ', 'خَرَجَ الطُّلَّابُ مِنَ المَدْرَسَةَ']],
        ['c', 'In اسْتَمَعْتُ إِلَى نَصِيحَةِ أَبِي, how many words are مَجْرُور?', ['two: نَصِيحَةِ (after إِلَى) and أَبِي (مُضَافٌ إِلَيْهِ)', 'one: نَصِيحَةِ only', 'none', 'three']],
        ['b', 'Build: I wrote with the red pen', 'كَتَبْتُ بِالقَلَمِ الأَحْمَرِ', 'الأَحْمَرُ']
      ] },
    { id: 'u7l6', kind: 'grammar', glyph: 'كَانَ', title: 'Kāna and its sisters', desc: 'كَانَ وَأَخَوَاتُهَا: the subject stays marfūʿ, the predicate becomes manṣūb.',
      teach: [
        ['كَانَ وَأَخَوَاتُهَا', '<p><span class="ar">كَانَ</span> (was) and its “sisters” enter a nominal sentence and change it: the مُبْتَدَأ becomes <b>اِسْمُ كَانَ</b> (stays <b>مَرْفُوع</b>), the خَبَر becomes <b>خَبَرُ كَانَ</b> (becomes <b>مَنْصُوب</b>).</p><p><span class="ar">الجَوُّ جَمِيلٌ</span> → <span class="ar">كَانَ الجَوُّ جَمِيلًا</span> (the weather was beautiful).</p>', [['كَانَ الجَوُّ جَمِيلًا', 'the weather was beautiful'], ['أَصْبَحَ الطَّالِبُ مُهَنْدِسًا', 'the student became an engineer'], ['صَارَ المَاءُ ثَلْجًا', 'the water became ice'], ['لَيْسَ الاِمْتِحَانُ صَعْبًا', 'the exam is not difficult'], ['مَا زَالَ المَطَرُ غَزِيرًا', 'the rain is still heavy']]],
        ['The sisters', '<p><span class="ar">كَانَ</span> was · <span class="ar">أَصْبَحَ</span> became (in the morning) · <span class="ar">أَضْحَى</span> became (in the forenoon) · <span class="ar">أَمْسَى</span> became (in the evening) · <span class="ar">ظَلَّ</span> remained (all day) · <span class="ar">بَاتَ</span> spent the night · <span class="ar">صَارَ</span> became · <span class="ar">لَيْسَ</span> is not · <span class="ar">مَا زَالَ</span> is still · <span class="ar">مَا دَامَ</span> as long as</p>', [['ظَلَّ الطَّالِبُ مُجْتَهِدًا', 'the student remained hard-working'], ['بَاتَ الحَارِسُ يَقِظًا', 'the guard stayed awake all night'], ['سَأَدْرُسُ مَا دُمْتُ قَادِرًا', 'I will study as long as I am able']]]
      ],
      q: [
        ['c', 'Choose: كَانَ الطَّقْسُ ____', ['حَارًّا', 'حَارٌّ', 'حَارٍّ']],
        ['c', 'Choose: أَصْبَحَ ____ نَشِيطًا (the child)', ['الطِّفْلُ', 'الطِّفْلَ', 'الطِّفْلِ']],
        ['c', 'In كَانَ العَمَلُ سَهْلًا, the word سَهْلًا is…', ['خَبَرُ كَانَ مَنْصُوبٌ', 'اِسْمُ كَانَ مَرْفُوعٌ', 'مَفْعُولٌ بِهِ', 'حَال']],
        ['c', 'In صَارَ المَاءُ ثَلْجًا, the word المَاءُ is…', ['اِسْمُ صَارَ مَرْفُوعٌ', 'خَبَرُ صَارَ مَنْصُوبٌ', 'فَاعِل', 'مُبْتَدَأ']],
        ['c', 'Which is a sister of كَانَ?', ['أَصْبَحَ', 'إِنَّ', 'لَعَلَّ', 'ظَنَّ']],
        ['c', 'Which sentence is correct?', ['لَيْسَ الطَّرِيقُ طَوِيلًا', 'لَيْسَ الطَّرِيقَ طَوِيلٌ', 'لَيْسَ الطَّرِيقُ طَوِيلٌ', 'لَيْسَ الطَّرِيقِ طَوِيلًا']],
        ['c', 'Which sentence is correct?', ['مَا زَالَ الجَوُّ بَارِدًا', 'مَا زَالَ الجَوَّ بَارِدٌ', 'مَا زَالَ الجَوُّ بَارِدٌ', 'مَا زَالَ الجَوِّ بَارِدًا']],
        ['c', 'Add كَانَ to: المُعَلِّمُ غَائِبٌ', ['كَانَ المُعَلِّمُ غَائِبًا', 'كَانَ المُعَلِّمَ غَائِبٌ', 'كَانَ المُعَلِّمُ غَائِبٌ', 'كَانَ المُعَلِّمِ غَائِبٍ']],
        ['b', 'Build: the weather was beautiful', 'كَانَ الجَوُّ جَمِيلًا', 'جَمِيلٌ']
      ] },
    { id: 'u7l7', kind: 'grammar', glyph: 'إِنَّ', title: 'Inna and its sisters', desc: 'إِنَّ وَأَخَوَاتُهَا: the subject becomes manṣūb, the predicate stays marfūʿ.',
      teach: [
        ['إنّ وَأَخَوَاتُهَا', '<p><span class="ar">إِنَّ</span> and its sisters do the <b>opposite</b> of كَانَ: the مُبْتَدَأ becomes <b>اِسْم إنّ</b> (<b>مَنْصُوب</b>), the خَبَر stays <b>خَبَر إنّ</b> (<b>مَرْفُوع</b>).</p><p><span class="ar">العِلْمُ نَافِعٌ</span> → <span class="ar">إِنَّ العِلْمَ نَافِعٌ</span> (indeed, knowledge is useful).</p>', [['إِنَّ العِلْمَ نَافِعٌ', 'indeed knowledge is useful'], ['عَلِمْتُ أَنَّ الاِمْتِحَانَ سَهْلٌ', 'I learned that the exam is easy'], ['كَأَنَّ القَمَرَ مِصْبَاحٌ', 'as if the moon were a lamp'], ['الجَوُّ حَارٌّ لَكِنَّ البَحْرَ بَارِدٌ', 'the weather is hot but the sea is cold'], ['لَيْتَ الشَّبَابَ عَائِدٌ', 'if only youth would return'], ['لَعَلَّ المَطَرَ نَازِلٌ', 'perhaps rain is coming']]],
        ['What each one means', '<p><span class="ar">إِنَّ / أَنَّ</span> emphasis: indeed / that · <span class="ar">كَأَنَّ</span> comparison: as if · <span class="ar">لَكِنَّ</span> correction: but · <span class="ar">لَيْتَ</span> a wish that is impossible or hard: if only · <span class="ar">لَعَلَّ</span> hope: perhaps</p><div class="tip">With a pronoun: <span class="ar">إِنَّهُ، إِنَّهَا، إِنَّنِي / إِنِّي، لَعَلَّكَ</span>.</div>', [['إِنَّهُ طَالِبٌ مُجْتَهِدٌ', 'indeed he is a hard-working student'], ['لَعَلَّكَ بِخَيْرٍ', 'I hope you are well']]]
      ],
      q: [
        ['c', 'Choose: إِنَّ ____ مُفِيدَةٌ (sport)', ['الرِّيَاضَةَ', 'الرِّيَاضَةُ', 'الرِّيَاضَةِ']],
        ['c', 'Choose: لَعَلَّ الجَوَّ ____ غَدًا', ['جَمِيلٌ', 'جَمِيلًا', 'جَمِيلٍ']],
        ['c', 'In إِنَّ الصِّدْقَ مَنْجَاةٌ, the word الصِّدْقَ is…', ['اِسْم إنّ مَنْصُوب', 'خَبَر إنّ مَرْفُوع', 'مَفْعُولٌ بِهِ', 'مُبْتَدَأٌ مَرْفُوعٌ']],
        ['c', 'Which word expresses a WISH (often impossible)?', ['لَيْتَ', 'لَعَلَّ', 'لَكِنَّ', 'أَنَّ']],
        ['c', 'Which word expresses HOPE (possible)?', ['لَعَلَّ', 'لَيْتَ', 'كَأَنَّ', 'إِنَّ']],
        ['c', 'Which word is used for a comparison (as if)?', ['كَأَنَّ', 'لَكِنَّ', 'إِنَّ', 'لَعَلَّ']],
        ['c', 'Which sentence is correct?', ['كَأَنَّ الطِّفْلَ وَرْدَةٌ', 'كَأَنَّ الطِّفْلُ وَرْدَةً', 'كَأَنَّ الطِّفْلُ وَرْدَةٌ', 'كَأَنَّ الطِّفْلَ وَرْدَةً']],
        ['c', 'Add إِنَّ to: الوَقْتُ ثَمِينٌ', ['إِنَّ الوَقْتَ ثَمِينٌ', 'إِنَّ الوَقْتُ ثَمِينًا', 'إِنَّ الوَقْتَ ثَمِينًا', 'إِنَّ الوَقْتِ ثَمِينٌ']],
        ['c', 'What is the difference between كَانَ and إنّ?', ['كَانَ makes the خَبَرٌ مَنْصُوبٌ; إنّ makes the اِسْمٌ مَنْصُوبٌ', 'They do the same thing', 'كَانَ makes both مَنْصُوب', 'إنّ makes the خَبَرٌ مَنْصُوبٌ']],
        ['b', 'Build: indeed knowledge is useful', 'إِنَّ العِلْمَ نَافِعٌ', 'العِلْمُ']
      ] },
    { id: 'u7l8', kind: 'grammar', glyph: 'أَبُو', title: 'The five nouns', desc: 'أَبُو، أَخُو، حَمُو، فُو، ذُو: iʿrāb with letters.',
      teach: [['الأَسْمَاءُ الخَمْسَةُ', '<p>Five nouns show their case with a <b>letter</b> instead of a vowel when they are in iḍāfa (not with “my”): <span class="ar">أَب، أَخ، حَم، فُو (mouth), ذُو (owner of)</span>.</p><p><b>رَفْع</b> with <span class="ar">و</span>: <span class="ar">جَاءَ أَبُوكَ</span><br><b>نَصْب</b> with <span class="ar">ا</span>: <span class="ar">رَأَيْتُ أَبَاكَ</span><br><b>جر</b> with <span class="ar">ي</span>: <span class="ar">سَلَّمْتُ عَلَى أَبِيكَ</span></p><div class="tip"><span class="ar">ذُو</span> always comes before a noun: <span class="ar">ذُو خُلُقٍ</span> (a person of good character). With “my” they act normally: <span class="ar">أَبِي، أَخِي</span>.</div>', [['جَاءَ أَخُوكَ', 'رَفْعٌ بِالوَاوِ: your brother came'], ['رَأَيْتُ أَخَاكَ', 'نَصْبٌ بِالأَلِفِ: I saw your brother'], ['مَرَرْتُ بِأَخِيكَ', 'جَرٌّ بِاليَاءِ: I passed by your brother'], ['هَذَا رَجُلٌ ذُو عِلْمٍ', 'this is a man of knowledge'], ['احْتَرَمْتُ ذَا الخُلُقِ', 'I respected the man of good character']]]],
      q: [
        ['c', 'Choose: حَضَرَ ____ (your father came)', ['أَبُوكَ', 'أَبَاكَ', 'أَبِيكَ']],
        ['c', 'Choose: زُرْتُ ____ (I visited your brother)', ['أَخَاكَ', 'أَخُوكَ', 'أَخِيكَ']],
        ['c', 'Choose: سَلَّمْتُ عَلَى ____ (on your father)', ['أَبِيكَ', 'أَبُوكَ', 'أَبَاكَ']],
        ['c', 'How is أَبُو marked in the رَفْع state?', ['with the letter و', 'with ḍamma', 'with ا', 'with ي']],
        ['c', 'How are the five nouns marked in the جر state?', ['with the letter ي', 'with kasra', 'with و', 'with ا']],
        ['c', 'Choose: أُحِبُّ كُلَّ صَدِيقٍ ____ أَخْلَاقٍ', ['ذِي', 'ذُو', 'ذَا']],
        ['c', 'In جَاءَ أَبُو مُحَمَّدٍ, أَبُو is…', ['فَاعِلٌ مَرْفُوعٌ وَعَلَامَةُ رَفْعِهِ الوَاوُ لِأَنَّهُ مِنَ الأَسْمَاءِ الخَمْسَةِ', 'فَاعِلٌ مَرْفُوعٌ وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ', 'مُبْتَدَأٌ مَرْفُوعٌ', 'مُضَافٌ إِلَيْهِ مَجْرُورٌ']],
        ['b', 'Build: I saw your brother', 'رَأَيْتُ أَخَاكَ', 'أَخُوكَ']
      ] },
    { id: 'u7l9', kind: 'grammar', glyph: 'ـانِ', title: 'Iʿrāb of duals and plurals', desc: 'Letters instead of vowels for the dual and the plurals.',
      teach: [
        ['The dual and the masculine plural', '<p><b>Dual</b> (<span class="ar">المُثَنَّى</span>): رَفْع with <span class="ar">ا</span> (<span class="ar">ـَانِ</span>); نَصْب and جر with <span class="ar">ي</span> (<span class="ar">ـَيْنِ</span>).<br><b>Sound masculine plural</b> (<span class="ar">جَمْعُ المُذَكَّرِ السَّالِمُ</span>): رَفْع with <span class="ar">و</span> (<span class="ar">ـُونَ</span>); نَصْب and جر with <span class="ar">ي</span> (<span class="ar">ـِينَ</span>).</p><div class="tip">In iḍāfa the final ن drops: <span class="ar">مُعَلِّمُو المَدْرَسَةِ</span>, <span class="ar">كِتَابَا الطَّالِبِ</span>.</div>', [['نَجَحَ الطَّالِبَانِ', 'dual, رَفْعٌ بِالأَلِفِ'], ['كَافَأْتُ الطَّالِبَيْنِ', 'dual, نَصْبٌ بِاليَاءِ'], ['حَضَرَ المُعَلِّمُونَ', 'plural, رَفْعٌ بِالوَاوِ'], ['شَكَرْتُ المُعَلِّمِينَ', 'plural, نَصْبٌ بِاليَاءِ'], ['جَاءَ مُعَلِّمُو المَدْرَسَةِ', 'ن drops in iḍāfa']]],
        ['The feminine plural', '<p><b>Sound feminine plural</b> (<span class="ar">جَمْعُ المُؤَنَّثِ السَّالِمُ</span>): رَفْع with ḍamma, جر with kasra, and <b>نَصْب with kasra too</b> (not fatḥa!): <span class="ar">رَأَيْتُ الطَّالِبَاتِ</span>.</p>', [['نَجَحَتِ الطَّالِبَاتُ', 'رَفْعٌ بِالضَّمَّةِ'], ['كَرَّمْتُ الطَّالِبَاتِ', 'نَصْبٌ بِالكَسْرَةِ!'], ['سَلَّمْتُ عَلَى الطَّالِبَاتِ', 'جَرٌّ بِالكَسْرَةِ']]]
      ],
      q: [
        ['c', 'Choose: فَازَ ____ (the two teams)', ['الفَرِيقَانِ', 'الفَرِيقَيْنِ', 'الفَرِيقُونَ']],
        ['c', 'Choose: شَاهَدْتُ ____ (the two teams)', ['الفَرِيقَيْنِ', 'الفَرِيقَانِ', 'الفَرِيقُونَ']],
        ['c', 'Choose: إِنَّ ____ مُخْلِصُونَ (the workers)', ['العَامِلِينَ', 'العَامِلُونَ', 'العَامِلَانِ']],
        ['c', 'Choose: كَانَ ____ مُتَعَاوِنِينَ (the players)', ['اللَّاعِبُونَ', 'اللَّاعِبِينَ', 'اللَّاعِبَيْنِ']],
        ['c', 'Choose: رَأَيْتُ ____ (the female students)', ['الطَّالِبَاتِ', 'الطَّالِبَاتَ', 'الطَّالِبَاتُ']],
        ['c', 'What is the sign of نَصْب in جَمْعُ المُؤَنَّثِ السَّالِمُ?', ['kasra', 'fatḥa', 'ي', 'ا']],
        ['c', 'Which is correct?', ['حَضَرَ مُهَنْدِسُو الشَّرِكَةِ', 'حَضَرَ مُهَنْدِسُونَ الشَّرِكَةِ', 'حَضَرَ مُهَنْدِسِي الشَّرِكَةِ', 'حَضَرَ مُهَنْدِسُونَ الشَّرِكَةَ']],
        ['c', 'In نَجَحَ الطَّالِبَانِ, what is the sign of رَفْع?', ['الأَلِف', 'الوَاو', 'الضَّمَّة', 'اليَاء']]
      ] },
    { id: 'u7l10', kind: 'read', title: 'Reading: The falcon', desc: 'A text about the falcon in Emirati heritage, with iʿrāb questions.',
      text: { title: 'الصَّقْرُ رَمْزُ الأَصَالَةِ', lines: [
        ['الصَّقْرُ طَائِرٌ قَوِيٌّ سَرِيعٌ، وَهُوَ رَمْزٌ مِنْ رُمُوزِ دَوْلَةِ الإِمَارَاتِ.', 'The falcon is a strong, fast bird, and it is one of the symbols of the UAE.'],
        ['كَانَ الآبَاءُ وَالأَجْدَادُ يَصْطَادُونَ بِالصُّقُورِ فِي الصَّحْرَاءِ.', 'Fathers and grandfathers used to hunt with falcons in the desert.'],
        ['وَيُسَمَّى هَذَا الفَنُّ الصَّقَارَةَ.', 'This art is called falconry.'],
        ['إِنَّ الصَّقَّارَ يُدَرِّبُ صَقْرَهُ بِصَبْرٍ شَهْرًا أَوْ شَهْرَيْنِ.', 'The falconer trains his falcon patiently for a month or two.'],
        ['يَرَى الصَّقْرُ فَرِيسَتَهُ مِنْ مَسَافَةٍ بَعِيدَةٍ جِدًّا.', 'The falcon sees its prey from a very long distance.'],
        ['وَفِي أَبُوظَبْي مُسْتَشْفًى خَاصٌّ لِعِلَاجِ الصُّقُورِ.', 'And in Abu Dhabi there is a special hospital for treating falcons.'],
        ['لَقَدْ أَصْبَحَتِ الصَّقَارَةُ تُرَاثًا إِنْسَانِيًّا عَالَمِيًّا.', 'Falconry has become a world heritage of humanity.']
      ] },
      v: ['رَمْز|ramz|symbol', 'يَصْطَادُونَ|yaṣṭaadoon|they hunt', 'الصَّقَارَة|aṣ-ṣaqaara|falconry', 'يُدَرِّبُ|yudarribu|he trains', 'فَرِيسَة|fareesa|prey', 'عِلَاج|ʿilaaj|treatment', 'تُرَاث|turaath|heritage'],
      q: [
        ['c', 'What did fathers and grandfathers use falcons for?', ['hunting in the desert', 'carrying letters', 'racing', 'nothing']],
        ['c', 'How long does a falconer train a falcon, according to the text?', ['a month or two', 'a year', 'a week', 'ten years']],
        ['c', 'What is special in Abu Dhabi?', ['a hospital for falcons', 'a falcon museum', 'a falcon school', 'a falcon market']],
        ['c', 'In الصَّقْرُ طَائِرٌ, the word طَائِرٌ is…', ['خَبَرٌ مَرْفُوعٌ', 'مُبْتَدَأٌ مَرْفُوعٌ', 'فَاعِل', 'مَفْعُولٌ بِهِ']],
        ['c', 'In إِنَّ الصَّقَّارَ يُدَرِّبُ, the word الصَّقَّارَ is…', ['اِسْم إنّ مَنْصُوب', 'مَفْعُولٌ بِهِ', 'خَبَر إنّ', 'فَاعِل']],
        ['c', 'In أَصْبَحَتِ الصَّقَارَةُ تُرَاثًا, the word تُرَاثًا is…', ['خَبَرُ أَصْبَحَ مَنْصُوبٌ', 'اِسْمُ أَصْبَحَ مَرْفُوعٌ', 'مَفْعُولٌ بِهِ', 'تَمْيِيز']],
        ['c', 'In يَرَى الصَّقْرُ فَرِيسَتَهُ, the word فَرِيسَتَ is…', ['مَفْعُولٌ بِهِ مَنْصُوبٌ', 'فَاعِلٌ مَرْفُوعٌ', 'خَبَر', 'مَجْرُور']],
        ['c', 'In بِالصُّقُورِ, why is الصُّقُورِ مَجْرُور?', ['it comes after the preposition بـ', 'it is مُضَافٌ إِلَيْهِ', 'it is a فَاعِل', 'it is plural']]
      ] },
    { id: 'u7r', kind: 'review', title: 'Revision: iʿrāb', desc: 'Every case rule of this unit, with the first steps from the unit before.', from: ['u6cl3', 'u6cl4', 'u7l2', 'u7l3', 'u7l4', 'u7l5', 'u7l6', 'u7l7', 'u7l8', 'u7l9'] },
    { id: 'u7t', kind: 'test', title: 'Exam: the iʿrāb maze', desc: 'Every rule of this unit. Read the endings carefully!', size: 14 }
  ]
});
