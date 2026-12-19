ABJAD.units.push({
  id: 'u9', title: 'Grade 12 grammar', ar: 'نَحْوُ الصَّفِّ الثَّانِيَ عَشَرَ', desc: 'Diptotes, conditionals, wonder, praise and blame, derived nouns, number rules and maṣdars.',
  lessons: [
    { id: 'u9l1', kind: 'grammar', glyph: 'أَحْمَدُ', title: 'Diptotes: المَمْنُوعُ مِنَ الصَّرْفِ', desc: 'Nouns that never take tanwīn or kasra.',
      teach: [
        ['What is a diptote?', '<p>A <b>مَمْنُوعٌ مِنَ الصَّرْفِ</b> noun never takes <b>tanwīn</b>, and in the جر state it takes <b>fatḥa instead of kasra</b>: <span class="ar">مَرَرْتُ بِأَحْمَدَ</span>.</p><p>If it has <span class="ar">ال</span> or is in iḍāfa, it acts normally again: <span class="ar">فِي المَسَاجِدِ</span>، <span class="ar">فِي مَسَاجِدِ المَدِينَةِ</span>.</p>', [['جَاءَ أَحْمَدُ', 'no tanwīn'], ['سَلَّمْتُ عَلَى أَحْمَدَ', 'جر with fatḥa'], ['صَلَّيْتُ فِي مَسَاجِدَ كَثِيرَةٍ', 'جر with fatḥa'], ['صَلَّيْتُ فِي المَسَاجِدِ', 'with ال: kasra is back']]],
        ['Which nouns?', '<p><b>Names</b>: feminine names (<span class="ar">فَاطِمَة، زَيْنَب، مَكَّة</span>), foreign names (<span class="ar">إِبْرَاهِيم، لَنْدَن</span>), names on the pattern أَفْعَل or فُعَل (<span class="ar">أَحْمَد، عُمَر</span>), names ending in ـَان (<span class="ar">عُثْمَان، عَدْنَان</span>).<br><b>Adjectives</b>: أَفْعَل (<span class="ar">أَكْبَر، أَحْمَر</span>), فَعْلَان (<span class="ar">عَطْشَان، غَضْبَان</span>).<br><b>Plurals</b> on مَفَاعِل / مَفَاعِيل (<span class="ar">مَسَاجِد، مَصَابِيح</span>).<br>Words ending in <b>ـَاء</b> or <b>ـَى</b> for feminine (<span class="ar">صَحْرَاء، أَصْدِقَاء، كُبْرَى</span>).</p>', [['سَافَرْتُ إِلَى لَنْدَنَ', 'foreign name'], ['شَرِبْتُ مِنْ كُوبٍ أَحْمَرَ', 'أَفْعَل adjective'], ['سِرْنَا فِي صَحْرَاءَ وَاسِعَةٍ', 'ending in ـاء'], ['زُرْتُ مَتَاحِفَ عَدِيدَةً', 'مَفَاعِل plural']]]
      ],
      q: [
        ['c', 'Choose: مَرَرْتُ بِـ____', ['فَاطِمَةَ', 'فَاطِمَةٍ', 'فَاطِمَةِ']],
        ['c', 'Choose: سَافَرْتُ إِلَى ____', ['بَارِيسَ', 'بَارِيسٍ', 'بَارِيسِ']],
        ['c', 'Choose: جَلَسْتُ فِي ____ وَاسِعَةٍ (gardens)', ['حَدَائِقَ', 'حَدَائِقٍ', 'حَدَائِقِ']],
        ['c', 'Choose: جَلَسْتُ فِي ____ المَدِينَةِ (the city’s gardens)', ['حَدَائِقِ', 'حَدَائِقَ', 'حَدَائِقٍ']],
        ['c', 'Which word is مَمْنُوعٌ مِنَ الصَّرْفِ?', ['عُثْمَانُ', 'مُحَمَّدٌ', 'كِتَابٌ', 'بَيْتٌ']],
        ['c', 'Which word is مَمْنُوعٌ مِنَ الصَّرْفِ?', ['مَصَابِيحُ', 'أَقْلَامٌ', 'كُتُبٌ', 'رِجَالٌ']],
        ['c', 'What replaces kasra in the جر of a diptote?', ['fatḥa', 'ḍamma', 'sukūn', 'ي']],
        ['c', 'When does a diptote take kasra again?', ['with ال or in iḍāfa', 'never', 'in the plural', 'after إِنَّ']],
        ['c', 'Choose: كَتَبْتُ رِسَالَةً لِـ____ (friends)', ['أَصْدِقَاءَ', 'أَصْدِقَاءٍ', 'أَصْدِقَاءِ']]
      ] },
    { id: 'u9l2', kind: 'grammar', glyph: 'إِنْ', title: 'Conditional sentences', desc: 'إن، مَن، مَا، مَتَى، أَيْنَمَا، إِذَا، لَوْ، لَوْلَا.',
      teach: [
        ['If… then…', '<p>A conditional has a <b>condition</b> (<span class="ar">فِعْلُ الشَّرْطِ</span>) and an <b>answer</b> (<span class="ar">جَوَابُ الشَّرْطِ</span>).</p><p><b>Words that put both verbs in jazm</b>: <span class="ar">إِنْ</span> (if), <span class="ar">مَنْ</span> (whoever), <span class="ar">مَا</span> (whatever), <span class="ar">مَتَى</span> (whenever), <span class="ar">أَيْنَمَا</span> (wherever), <span class="ar">كَيْفَمَا</span> (however): <span class="ar">إِنْ تَدْرُسْ تَنْجَحْ</span>.</p>', [['إِنْ تَدْرُسْ تَنْجَحْ', 'if you study, you will succeed'], ['مَنْ يَزْرَعْ يَحْصُدْ', 'whoever plants, harvests'], ['مَا تَفْعَلْ مِنْ خَيْرٍ تَجِدْهُ', 'whatever good you do, you will find it'], ['أَيْنَمَا تَذْهَبْ أَذْهَبْ مَعَكَ', 'wherever you go, I go with you']]],
        ['Words that do not cause jazm, and the فَاء', '<p><span class="ar">إِذَا</span> (when / if, likely), <span class="ar">لَوْ</span> (if, impossible or unreal), <span class="ar">لَوْلَا</span> (if it were not for). They usually take past verbs. The answer of <span class="ar">لَوْ</span> often has <span class="ar">لَـ</span>: <span class="ar">لَوِ اجْتَهَدْتَ لَنَجَحْتَ</span>.</p><p>The answer needs <b><span class="ar">فَـ</span></b> when it is a nominal sentence, a command, or starts with <span class="ar">لَنْ، قَدْ، سَـ، مَا</span>: <span class="ar">إِنْ تَدْرُسْ فَأَنْتَ نَاجِحٌ</span>.</p>', [['إِذَا جَاءَ الصَّيْفُ سَافَرْنَا', 'when summer comes, we travel'], ['لَوِ اجْتَهَدْتَ لَنَجَحْتَ', 'had you worked hard, you would have passed'], ['لَوْلَا المَطَرُ لَمَاتَ الزَّرْعُ', 'were it not for rain, the crops would die'], ['إِنْ أَخْطَأْتَ فَاعْتَذِرْ', 'if you make a mistake, apologise']]]
      ],
      q: [
        ['c', 'Choose: إِنْ ____ تَنْجَحْ (study)', ['تَدْرُسْ', 'تَدْرُسُ', 'تَدْرُسَ']],
        ['c', 'Choose: مَنْ يَجْتَهِدْ ____', ['يَنْجَحْ', 'يَنْجَحُ', 'يَنْجَحَ']],
        ['c', 'Which word expresses an unreal / impossible condition?', ['لَوْ', 'إِنْ', 'مَنْ', 'مَتَى']],
        ['c', 'Which word means “were it not for”?', ['لَوْلَا', 'لَوْ', 'إِذَا', 'أَيْنَمَا']],
        ['c', 'Which conditional word does NOT cause jazm?', ['إِذَا', 'إِنْ', 'مَنْ', 'مَتَى']],
        ['c', 'Choose the correct answer: إِنْ تُسَاعِدْنِي ____ شَاكِرٌ لَكَ', ['فَأَنَا', 'أَنَا', 'لَأَنَا', 'وَأَنَا']],
        ['c', 'Choose: لَوْ زُرْتَنَا ____', ['لَأَكْرَمْنَاكَ', 'نُكْرِمْكَ', 'فَنُكْرِمُكَ', 'أَكْرَمْنَاكَ فَـ']],
        ['c', 'In مَنْ يَزْرَعْ يَحْصُدْ, the word يَحْصُدْ is…', ['جَوَابُ الشَّرْطِ مَجْزُومٌ', 'فِعْلُ الشَّرْطِ مَجْزُومٌ', 'خَبَر', 'حَال']],
        ['c', 'Choose: أَيْنَمَا ____ أَجِدْكَ (you go)', ['تَذْهَبْ', 'تَذْهَبُ', 'ذَهَبْتَ فَـ']],
        ['b', 'Build: whoever plants, harvests', 'مَنْ يَزْرَعْ يَحْصُدْ', 'يَحْصُدُ']
      ] },
    { id: 'u9l3', kind: 'grammar', glyph: 'مَا أَجْمَلَ', title: 'Wonder: التَّعَجُّب', desc: 'How beautiful…! and أَفْعِلْ بِـ',
      teach: [['Two patterns of wonder', '<p><b><span class="ar">مَا أَفْعَلَ</span></b> + مَنْصُوب noun: <span class="ar">مَا أَجْمَلَ السَّمَاءَ!</span> (How beautiful the sky is!)<br><b><span class="ar">أَفْعِلْ بِـ</span></b> + مَجْرُور noun: <span class="ar">أَجْمِلْ بِالسَّمَاءِ!</span> (same meaning).</p><p>If the verb is not three letters or is about colour, use a helper: <span class="ar">مَا أَشَدَّ</span> / <span class="ar">مَا أَكْثَرَ</span> + maṣdar: <span class="ar">مَا أَشَدَّ احْمِرَارَ الوَرْدِ!</span></p>', [['مَا أَجْمَلَ السَّمَاءَ!', 'how beautiful the sky is!'], ['مَا أَصْدَقَ الأُمَّ!', 'how truthful a mother is!'], ['أَكْرِمْ بِالعَرَبِ!', 'how generous the Arabs are!'], ['مَا أَكْثَرَ اجْتِهَادَكَ!', 'how hard-working you are!']]]],
      q: [
        ['c', 'Choose: مَا أَجْمَلَ ____!', ['الرَّبِيعَ', 'الرَّبِيعُ', 'الرَّبِيعِ']],
        ['c', 'Choose: أَعْظِمْ ____!', ['بِالعِلْمِ', 'العِلْمَ', 'العِلْمُ']],
        ['c', 'In مَا أَحْسَنَ الصِّدْقَ!, the word الصِّدْقَ is…', ['مَفْعُولٌ بِهِ مَنْصُوبٌ (المُتَعَجَّبُ مِنْهُ)', 'فَاعِل', 'مُبْتَدَأ', 'تَمْيِيز']],
        ['c', 'How do you express wonder at a colour, e.g. the green of the trees?', ['مَا أَشَدَّ خُضْرَةَ الأَشْجَارِ!', 'مَا أَخْضَرَ الأَشْجَارَ!', 'أَخْضِرْ بِالأَشْجَارِ!', 'مَا الأَشْجَارُ خَضْرَاءُ!']],
        ['c', 'Which sentence is an expression of wonder?', ['مَا أَرْوَعَ الإِنْجَازَ!', 'مَا قَرَأْتُ الكِتَابَ', 'مَا اسْمُكَ؟', 'مَا تَفْعَلْ تَجِدْ']],
        ['b', 'Build: how beautiful the sky is!', 'مَا أَجْمَلَ السَّمَاءَ', 'السَّمَاءُ']
      ] },
    { id: 'u9l4', kind: 'grammar', glyph: 'نِعْمَ', title: 'Praise and blame; special styles', desc: 'نِعْمَ وَبِئْسَ، حَبَّذَا، وَالاِخْتِصَاصُ وَالإِغْرَاءُ وَالتَّحْذِيرُ.',
      teach: [
        ['Praise and blame', '<p><span class="ar">نِعْمَ</span> (what an excellent…) and <span class="ar">بِئْسَ</span> (what a bad…): <span class="ar">نِعْمَ الخُلُقُ الصِّدْقُ</span> (what an excellent trait honesty is). <span class="ar">حَبَّذَا</span> (how lovely) and <span class="ar">لَا حَبَّذَا</span>.</p><p>The praised word after the فَاعِل is <b>المَخْصُوصُ بِالمَدْحِ</b>, مَرْفُوع.</p>', [['نِعْمَ الصَّدِيقُ الكِتَابُ', 'what an excellent friend a book is'], ['بِئْسَ الخُلُقُ الكَذِبُ', 'what a bad trait lying is'], ['حَبَّذَا العَمَلُ المُتْقَنُ', 'how lovely is work done well']]],
        ['Specification, urging, warning', '<p><b>الاِخْتِصَاص</b>: a مَنْصُوب noun after a pronoun to say who: <span class="ar">نَحْنُ – العَرَبَ – نُكْرِمُ الضَّيْفَ</span>.<br><b>الإِغْرَاء</b>: urging, مَنْصُوب: <span class="ar">الصِّدْقَ الصِّدْقَ!</span> (stick to honesty!), <span class="ar">الاِجْتِهَادَ وَالمُثَابَرَةَ</span>.<br><b>التَّحْذِير</b>: warning, with <span class="ar">إِيَّاكَ</span> or a repeated مَنْصُوب noun: <span class="ar">إِيَّاكَ وَالكَذِبَ!</span> <span class="ar">النَّارَ النَّارَ!</span></p>', [['نَحْنُ – الطُّلَّابَ – نَحْتَرِمُ مُعَلِّمِينَا', 'we, the students, respect our teachers'], ['الصِّدْقَ الصِّدْقَ!', 'honesty, honesty! (urging)'], ['إِيَّاكَ وَالكَسَلَ!', 'beware of laziness!'], ['الطَّرِيقَ الطَّرِيقَ!', 'watch the road! (warning)']]]
      ],
      q: [
        ['c', 'Choose: نِعْمَ ____ الأَمَانَةُ', ['الخُلُقُ', 'الخُلُقَ', 'الخُلُقِ']],
        ['c', 'Which word is for BLAME?', ['بِئْسَ', 'نِعْمَ', 'حَبَّذَا', 'مَا أَجْمَلَ']],
        ['c', 'Choose: إِيَّاكَ وَ____!', ['الغِشَّ', 'الغِشُّ', 'الغِشِّ']],
        ['c', 'In نَحْنُ – المُسْلِمِينَ – نُحِبُّ السَّلَامَ, the word المُسْلِمِينَ is…', ['مَنْصُوبٌ عَلَى الاِخْتِصَاصِ', 'خَبَر', 'بَدَلٌ مَرْفُوعٌ', 'فَاعِل']],
        ['c', 'What style is الأَمَانَةَ الأَمَانَةَ!?', ['الإِغْرَاء (urging)', 'التَّحْذِير (warning)', 'التَّعَجُّب', 'النِّدَاء']],
        ['c', 'What style is إِيَّاكَ وَالتَّأَخُّرَ!?', ['التَّحْذِير (warning)', 'الإِغْرَاء (urging)', 'الاِخْتِصَاص', 'المَدْح']],
        ['c', 'In نِعْمَ الصَّدِيقُ الكِتَابُ, what is المَخْصُوصُ بِالمَدْحِ?', ['الكِتَابُ', 'الصَّدِيقُ', 'نِعْمَ']]
      ] },
    { id: 'u9l5', kind: 'grammar', glyph: 'كَاتِب', title: 'Derived nouns: المُشْتَقَّات', desc: 'Doer, done-to, place, tool and more, from one root.',
      teach: [
        ['Seven derived nouns', '<p>From one root Arabic builds many nouns with fixed patterns:</p><p><b>اِسْمُ الفَاعِلِ</b> (the doer) <span class="ar">فَاعِل</span>: <span class="ar">كَاتِب</span>; from longer verbs, <span class="ar">مُـ</span> + kasra before the last letter: <span class="ar">مُعَلِّم، مُسْتَخْدِم</span>.<br><b>اِسْمُ المَفْعُولِ</b> (done-to) <span class="ar">مَفْعُول</span>: <span class="ar">مَكْتُوب</span>; longer: <span class="ar">مُـ</span> + fatḥa: <span class="ar">مُسْتَخْدَم</span>.<br><b>الصِّفَةُ المُشَبَّهَةُ</b> (lasting quality): <span class="ar">جَمِيل، كَرِيم، عَطْشَان، أَحْمَر</span>.<br><b>صِيَغُ المُبَالَغَةِ</b> (doing a lot): <span class="ar">فَعَّال، مِفْعَال، فَعُول، فَعِيل، فَعِل</span>: <span class="ar">كَذَّاب، مِقْدَام، صَبُور، سَمِيع، حَذِر</span>.<br><b>اِسْمُ التَّفْضِيلِ</b> <span class="ar">أَفْعَل</span>: <span class="ar">أَكْبَر</span>.<br><b>اِسْمَا الزَّمَانِ وَالمَكَانِ</b> <span class="ar">مَفْعَل / مَفْعِل</span>: <span class="ar">مَكْتَب، مَلْعَب، مَوْعِد، مَغْرِب</span>.<br><b>اِسْمُ الآلَةِ</b> (tool) <span class="ar">مِفْعَل، مِفْعَال، مِفْعَلَة، فَعَّالَة</span>: <span class="ar">مِبْرَد، مِفْتَاح، مِكْنَسَة، ثَلَّاجَة</span>.</p>', [['كَاتِب / مَكْتُوب', 'writer / written'], ['مُعَلِّم / مُعَلَّم', 'teacher / taught'], ['صَبُور، عَلِيم', 'very patient, all-knowing'], ['مَلْعَب، مَطْبَخ', 'stadium, kitchen (place)'], ['مِفْتَاح، غَسَّالَة', 'key, washing machine (tool)']]]
      ],
      q: [
        ['c', 'What kind of derived noun is مَشْرُوب?', ['اِسْمُ مَفْعُولٍ', 'اِسْمُ فَاعِلٍ', 'اِسْمُ آلَةٍ', 'صِيغَةُ مُبَالَغَةٍ']],
        ['c', 'What kind of derived noun is مِنْشَار (saw)?', ['اِسْمُ آلَةٍ', 'اِسْمُ مَكَانٍ', 'اِسْمُ فَاعِلٍ', 'صِفَةٌ مُشَبَّهَةٌ']],
        ['c', 'What kind of derived noun is مَصْنَع (factory)?', ['اِسْمُ مَكَانٍ', 'اِسْمُ آلَةٍ', 'اِسْمُ مَفْعُولٍ', 'اِسْمُ تَفْضِيلٍ']],
        ['c', 'What kind of derived noun is غَفُور?', ['صِيغَةُ مُبَالَغَةٍ', 'اِسْمُ فَاعِلٍ', 'اِسْمُ مَفْعُولٍ', 'اِسْمُ مَكَانٍ']],
        ['c', 'The اِسْمُ فَاعِلٍ of اِسْتَقْبَلَ is…', ['مُسْتَقْبِل', 'مُسْتَقْبَل', 'مَقْبُول', 'قَابِل']],
        ['c', 'The اِسْمُ مَفْعُولٍ of اِحْتَرَمَ is…', ['مُحْتَرَم', 'مُحْتَرِم', 'مَحْرُوم', 'حَارِم']],
        ['c', 'The اِسْمُ فَاعِلٍ of سَمِعَ is…', ['سَامِع', 'مَسْمُوع', 'سَمِيع', 'مِسْمَع']],
        ['c', 'Which word is a صِفَةٌ مُشَبَّهَةٌ?', ['شُجَاع', 'كَاتِب', 'مَكْتُوب', 'مَكْتَب']],
        ['m', [['حَامِل', 'اِسْمُ فَاعِلٍ'], ['مَحْمُول', 'اِسْمُ مَفْعُولٍ'], ['مِحْمَل', 'اِسْمُ آلَةٍ'], ['حَمُول', 'صِيغَةُ مُبَالَغَةٍ']]]
      ] },
    { id: 'u9l6', kind: 'grammar', glyph: '٣–١٠', title: 'Rules of number', desc: 'العَدَدُ وَالمَعْدُودُ: gender agreement and reversal.',
      teach: [
        ['1 and 2 agree, 3–10 reverse', '<p><b>1 and 2</b> come <b>after</b> the noun and <b>agree</b> in gender: <span class="ar">كِتَابٌ وَاحِدٌ، بِنْتٌ وَاحِدَةٌ</span>.<br><b>3 to 10</b> take the <b>opposite</b> gender of the singular noun, and the noun is a <b>plural, مَجْرُور</b>: <span class="ar">ثَلَاثَةُ كُتُبٍ</span> (كِتَاب is masculine → number feminine), <span class="ar">ثَلَاثُ بَنَاتٍ</span>.</p>', [['خَمْسَةُ طُلَّابٍ', '5 students (m)'], ['خَمْسُ طَالِبَاتٍ', '5 students (f)'], ['سَبْعَةُ أَيَّامٍ', '7 days'], ['عَشْرُ سَنَوَاتٍ', '10 years']]],
        ['11 to 99', '<p><b>11–12</b> both parts agree: <span class="ar">أَحَدَ عَشَرَ كَوْكَبًا، إِحْدَى عَشْرَةَ سَيَّارَةً</span>.<br><b>13–19</b> the unit reverses, the ten agrees: <span class="ar">ثَلَاثَةَ عَشَرَ طَالِبًا، ثَلَاثَ عَشْرَةَ طَالِبَةً</span>.<br><b>20–99</b> the noun is a <b>singular مَنْصُوب</b> (تَمْيِيز): <span class="ar">عِشْرُونَ طَالِبًا</span>; the unit still reverses: <span class="ar">خَمْسٌ وَعِشْرُونَ طَالِبَةً</span>.<br><b>100, 1000</b>: singular مَجْرُور: <span class="ar">مِئَةُ كِتَابٍ، أَلْفُ رِيَالٍ</span>.</p>', [['أَحَدَ عَشَرَ لَاعِبًا', '11 players'], ['خَمْسَ عَشْرَةَ دَقِيقَةً', '15 minutes'], ['ثَلَاثُونَ يَوْمًا', '30 days'], ['مِئَةُ طَالِبٍ', '100 students']]]
      ],
      q: [
        ['c', 'Choose: فِي الأُسْبُوعِ ____ أَيَّامٍ', ['سَبْعَةُ', 'سَبْعُ', 'سَبْعَةَ']],
        ['c', 'Choose: قَرَأْتُ ____ قِصَصٍ', ['أَرْبَعَ', 'أَرْبَعَةَ', 'أَرْبَعُ قِصَّةٍ']],
        ['c', 'Choose: فِي الفَصْلِ ____ طَالِبَةً', ['ثَلَاثَ عَشْرَةَ', 'ثَلَاثَةَ عَشَرَ', 'ثَلَاثَ عَشَرَ', 'ثَلَاثَةَ عَشْرَةَ']],
        ['c', 'Choose: فِي الفَرِيقِ ____ لَاعِبًا', ['أَحَدَ عَشَرَ', 'إِحْدَى عَشْرَةَ', 'أَحَدَ عَشْرَةَ', 'وَاحِدَ عَشَرَ']],
        ['c', 'Choose: اِنْتَظَرْتُ عِشْرِينَ ____', ['دَقِيقَةً', 'دَقَائِقَ', 'دَقِيقَةٍ', 'دَقِيقَةٌ']],
        ['c', 'Choose: فِي المَكْتَبَةِ أَلْفُ ____', ['كِتَابٍ', 'كُتُبٍ', 'كِتَابًا', 'كِتَابٌ']],
        ['c', 'Choose: لِي ____ (one sister)', ['أُخْتٌ وَاحِدَةٌ', 'وَاحِدُ أُخْتٍ', 'أُخْتٌ وَاحِدٌ', 'وَاحِدَةُ أُخْتٍ']],
        ['c', 'With numbers 3–10, the counted noun is…', ['plural and مَجْرُور', 'singular and مَنْصُوب', 'singular and مَجْرُور', 'plural and مَنْصُوب']],
        ['c', 'With numbers 11–99, the counted noun is…', ['singular and مَنْصُوب', 'plural and مَجْرُور', 'singular and مَجْرُور', 'dual']]
      ] },
    { id: 'u9l7', kind: 'grammar', glyph: 'مَصْدَر', title: 'Maṣdars (verbal nouns)', desc: 'The noun of the action: patterns for every verb form.',
      teach: [
        ['Three-letter verbs', '<p>The maṣdar names the action: <span class="ar">كَتَبَ ← كِتَابَة</span> (writing). For three-letter verbs it must be <b>learned</b> (heard): <span class="ar">فَهْم، دِرَاسَة، خُرُوج، نَجَاح، صُعُود</span>.</p>', [['فَهِمَ ← فَهْم', 'understanding'], ['دَخَلَ ← دُخُول', 'entering'], ['نَجَحَ ← نَجَاح', 'success'], ['زَرَعَ ← زِرَاعَة', 'farming']]],
        ['Longer verbs follow a rule', '<p><span class="ar">أَفْعَلَ ← إِفْعَال</span>: <span class="ar">أَكْرَمَ ← إِكْرَام</span><br><span class="ar">فَعَّلَ ← تَفْعِيل</span>: <span class="ar">عَلَّمَ ← تَعْلِيم</span><br><span class="ar">فَاعَلَ ← مُفَاعَلَة</span>: <span class="ar">شَارَكَ ← مُشَارَكَة</span><br><span class="ar">تَفَعَّلَ ← تَفَعُّل</span>: <span class="ar">تَعَلَّمَ ← تَعَلُّم</span><br><span class="ar">تَفَاعَلَ ← تَفَاعُل</span>: <span class="ar">تَعَاوَنَ ← تَعَاوُن</span><br><span class="ar">اِنْفَعَلَ ← اِنْفِعَال</span>: <span class="ar">اِنْطَلَقَ ← اِنْطِلَاق</span><br><span class="ar">اِفْتَعَلَ ← اِفْتِعَال</span>: <span class="ar">اِجْتَهَدَ ← اِجْتِهَاد</span><br><span class="ar">اِسْتَفْعَلَ ← اِسْتِفْعَال</span>: <span class="ar">اِسْتَخْدَمَ ← اِسْتِخْدَام</span></p><div class="tip">Also: <b>مَصْدَرٌ مِيمِيٌّ</b> (<span class="ar">مَوْعِد، مَنْفَعَة</span>), <b>مَصْدَرُ المَرَّةِ</b> (one time: <span class="ar">جَلْسَة</span>), <b>مَصْدَرُ الهَيْئَةِ</b> (manner: <span class="ar">جِلْسَة</span>), <b>المَصْدَرُ الصِّنَاعِيُّ</b> (<span class="ar">إِنْسَانِيَّة، وَطَنِيَّة</span>).</div>', []]
      ],
      q: [
        ['c', 'The maṣdar of أَرْسَلَ is…', ['إِرْسَال', 'تَرْسِيل', 'رِسَالَة', 'مُرَاسَلَة']],
        ['c', 'The maṣdar of نَظَّمَ is…', ['تَنْظِيم', 'إِنْظَام', 'نِظَام', 'تَنَظُّم']],
        ['c', 'The maṣdar of نَاقَشَ is…', ['مُنَاقَشَة', 'تَنْقِيش', 'إِنْقَاش', 'تَنَقُّش']],
        ['c', 'The maṣdar of اِسْتَعْمَلَ is…', ['اِسْتِعْمَال', 'عَمَل', 'تَعْمِيل', 'مُسْتَعْمَل']],
        ['c', 'The maṣdar of اِحْتَفَلَ is…', ['اِحْتِفَال', 'تَحْفِيل', 'إِحْفَال', 'مُحْتَفَل']],
        ['c', 'The maṣdar of تَقَدَّمَ is…', ['تَقَدُّم', 'تَقْدِيم', 'إِقْدَام', 'قُدُوم']],
        ['c', 'Which is a مَصْدَرٌ صِنَاعِيٌّ?', ['الحُرِّيَّة', 'الحُرّ', 'تَحْرِير', 'مُحَرَّر']],
        ['c', 'Which is a مَصْدَرُ المَرَّةِ (one time)?', ['قَفْزَة', 'قَفْز', 'قِفْزَة', 'مَقْفَز']],
        ['m', [['أَحْسَنَ', 'إِحْسَان'], ['قَدَّمَ', 'تَقْدِيم'], ['سَاعَدَ', 'مُسَاعَدَة'], ['اِنْتَصَرَ', 'اِنْتِصَار'], ['اِسْتَقْبَلَ', 'اِسْتِقْبَال']]]
      ] },
    { id: 'u9l8', kind: 'read', title: 'Reading: poetry of Ahmad Shawqi', desc: 'Famous lines from the “Prince of Poets”, with explanation.',
      text: { title: 'مِنْ شِعْرِ أَحْمَدَ شَوْقِي', poem: true, by: 'أَحْمَدُ شَوْقِي (١٨٦٨–١٩٣٢)', lines: [
        ['قُمْ لِلْمُعَلِّمِ وَفِّهِ التَّبْجِيلَا ... كَادَ المُعَلِّمُ أَنْ يَكُونَ رَسُولَا', 'Stand for the teacher and give him full honour; the teacher is almost a messenger.'],
        ['أَعَلِمْتَ أَشْرَفَ أَوْ أَجَلَّ مِنَ الَّذِي ... يَبْنِي وَيُنْشِئُ أَنْفُسًا وَعُقُولَا', 'Do you know anyone nobler or greater than one who builds and raises souls and minds?'],
        ['وَإِنَّمَا الأُمَمُ الأَخْلَاقُ مَا بَقِيَتْ ... فَإِنْ هُمُ ذَهَبَتْ أَخْلَاقُهُمْ ذَهَبُوا', 'Nations are only their morals as long as they last; if their morals go, they go too.'],
        ['وَمَا نَيْلُ المَطَالِبِ بِالتَّمَنِّي ... وَلَكِنْ تُؤْخَذُ الدُّنْيَا غِلَابَا', 'Goals are not reached by wishing; the world is taken by effort and struggle.']
      ] },
      v: ['وَفِّهِ|waffihi|give him in full', 'التَّبْجِيل|at-tabjeel|honour, reverence', 'كَادَ|kaada|almost', 'يُنْشِئُ|yunshiʾu|raises, builds', 'الأُمَم|al-umam|nations', 'نَيْل|nayl|reaching, getting', 'التَّمَنِّي|at-tamannee|wishing', 'غِلَابًا|ghilaaban|by struggle, by force'],
      teach: [['About the poet', '<p><b>Ahmad Shawqi</b> (1868–1932) was an Egyptian poet called <span class="ar">أَمِيرُ الشُّعَرَاءِ</span> (the Prince of Poets). His poems are often studied in UAE schools. In Arabic poetry each line (<span class="ar">بَيْت</span>) has two halves: <span class="ar">الصَّدْر</span> and <span class="ar">العَجُز</span>.</p>', [['بَيْت', 'a line of poetry'], ['الصَّدْر / العَجُز', 'first half / second half'], ['القَافِيَة', 'the rhyme']]]],
      q: [
        ['c', 'What does the first line ask us to do?', ['stand up and honour the teacher', 'become a teacher', 'leave school', 'write a poem']],
        ['c', 'In the third line, what keeps a nation alive?', ['its morals', 'its money', 'its army', 'its buildings']],
        ['c', 'What is the message of the last line?', ['success comes by effort, not by wishing', 'wishing is enough', 'the world is unfair', 'do not have goals']],
        ['c', 'What is Shawqi called?', ['أَمِيرُ الشُّعَرَاءِ', 'شَاعِرُ النِّيلِ', 'المُتَنَبِّي', 'شَاعِرُ الرَّسُولِ']],
        ['c', 'In كَادَ المُعَلِّمُ أَنْ يَكُونَ رَسُولَا, the word كَادَ means…', ['almost', 'was', 'became', 'still']],
        ['c', 'In أَنْ يَكُونَ, why is يَكُونَ مَنْصُوب?', ['it comes after أَنْ', 'it comes after كَادَ', 'it is a command', 'it is past']],
        ['c', 'What derived noun is المُعَلِّم?', ['اِسْمُ فَاعِلٍ', 'اِسْمُ مَفْعُولٍ', 'اِسْمُ مَكَانٍ', 'صِيغَةُ مُبَالَغَةٍ']],
        ['c', 'Which word in the last line is a maṣdar meaning “wishing”?', ['التَّمَنِّي', 'المَطَالِب', 'الدُّنْيَا', 'تُؤْخَذُ']]
      ] },
    { id: 'u9r', kind: 'review', title: 'Revision: Grade 12 grammar', desc: 'All the Grade 12 rules, with the five verbs and the passive once more.', from: ['u8l1', 'u8l3', 'u9l1', 'u9l2', 'u9l3', 'u9l4', 'u9l5', 'u9l6', 'u9l7'] },
    { id: 'u9t', kind: 'test', title: 'Exam: the Grade 12 maze', desc: 'Diptotes, conditionals, wonder, praise and blame, derived nouns, numbers and maṣdars.', size: 14 }
  ]
});
