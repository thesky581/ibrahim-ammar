ABJAD.units.push({
  id: 'u11', title: 'Writing, spelling and the final exam', ar: 'الكِتَابَةُ وَالإِمْلَاءُ', desc: 'Punctuation, hamza, tā’ and alif rules, linking words, essays, formal letters, summaries, then the final maze.',
  lessons: [
    { id: 'u11l1', kind: 'grammar', glyph: '،؛', title: 'Punctuation', desc: 'عَلَامَاتُ التَّرْقِيمِ and where each one goes.',
      teach: [['عَلَامَاتُ التَّرْقِيمِ', '<p>Arabic punctuation marks face the other way: <span class="ar">،</span> <span class="ar">؛</span> <span class="ar">؟</span></p><p><b><span class="ar">،</span> الفَاصِلَة</b>: between parts of one sentence and between listed items.<br><b><span class="ar">؛</span> الفَاصِلَةُ المَنْقُوطَةُ</b>: before a reason or result: <span class="ar">نَجَحَ؛ لِأَنَّهُ اجْتَهَدَ</span>.<br><b><span class="ar">.</span> النُّقْطَة</b>: at the end of a complete idea.<br><b><span class="ar">:</span> النُّقْطَتَان</b>: after قَالَ, before a list or an explanation.<br><b><span class="ar">؟</span> عَلَامَةُ الاِسْتِفْهَامِ</b>: after a question.<br><b><span class="ar">!</span> عَلَامَةُ التَّعَجُّبِ</b>: after wonder, joy, sadness, calling.<br><b><span class="ar">« »</span> عَلَامَتَا التَّنْصِيصِ</b>: around quoted words.<br><b><span class="ar">( )</span> القَوْسَان</b>: around an explanation.<br><b><span class="ar">–  –</span> الشَّرْطَتَان</b>: around a side comment.</p>', [['قَالَ المُعَلِّمُ: «اِجْتَهِدُوا»', 'colon after قَالَ, quotation marks'], ['اشْتَرَيْتُ تُفَّاحًا، وَمَوْزًا، وَعِنَبًا.', 'commas in a list'], ['مَا أَجْمَلَ البَحْرَ!', 'wonder'], ['تَأَخَّرَ؛ لِأَنَّ الطَّرِيقَ مُزْدَحِمٌ.', 'semicolon before a reason']]]],
      q: [
        ['c', 'Which mark goes after قَالَ before speech?', [':', '،', '؛', '.']],
        ['c', 'Which mark goes before a REASON (لِأَنَّ)?', ['؛', '،', ':', '!']],
        ['c', 'Which mark ends مَا أَرْوَعَ الإِمَارَاتِ?', ['!', '؟', '.', '،']],
        ['c', 'Which mark ends كَيْفَ حَالُكَ?', ['؟', '!', '.', '؛']],
        ['c', 'What separates items in a list?', ['،', '؛', ':', '!']],
        ['c', 'Choose the correctly punctuated sentence:', ['سَأَلَنِي أَبِي: هَلْ دَرَسْتَ؟', 'سَأَلَنِي أَبِي، هَلْ دَرَسْتَ!', 'سَأَلَنِي أَبِي؛ هَلْ دَرَسْتَ.', 'سَأَلَنِي أَبِي هَلْ دَرَسْتَ،']],
        ['c', 'Which marks go around quoted words?', ['« »', '( )', '– –', '؛ ؛']]
      ] },
    { id: 'u11l2', kind: 'grammar', glyph: 'ء', title: 'Writing the hamza', desc: 'Start, middle and end of the word.',
      teach: [
        ['Hamza at the start', '<p><b>هَمْزَةُ القَطْعِ</b> is written and always pronounced: <span class="ar">أَكَلَ، إِسْلَام، أَحْمَد، أُمّ</span>. It is on <b>past verbs of 3 or 4 letters</b> (<span class="ar">أَخَذَ، أَكْرَمَ</span>), their maṣdar (<span class="ar">إِكْرَام</span>), the “I” present verb (<span class="ar">أَكْتُبُ</span>), and most nouns.</p><p><b>هَمْزَةُ الوَصْلِ</b> is a plain alif, pronounced only at the very start of speech: <span class="ar">اسْم، ابْن، امْرَأَة، اثْنَان</span>; past verbs of 5 or 6 letters and their commands and maṣdars (<span class="ar">اِنْطَلَقَ، اِسْتَخْرَجَ، اِسْتِخْرَاج</span>); commands of 3-letter verbs (<span class="ar">اُكْتُبْ</span>); and ال.</p>', [['أَكْرَمَ / إِكْرَام', 'قَطْع (4-letter verb)'], ['اِسْتَقْبَلَ / اِسْتِقْبَال', 'وَصْل (6-letter verb)'], ['اُدْرُسْ', 'وَصْل (command of 3-letter verb)'], ['أَحْسِنْ', 'قَطْع (command of 4-letter verb)']]],
        ['Hamza in the middle and at the end', '<p><b>Middle</b>: compare the hamza’s vowel with the vowel before it; the <b>strongest</b> wins: kasra (ئ) &gt; ḍamma (ؤ) &gt; fatḥa (أ) &gt; sukūn (ء).<br><span class="ar">سُئِلَ</span> (kasra wins → ئ), <span class="ar">مُؤْمِن</span> (ḍamma → ؤ), <span class="ar">سَأَلَ</span> (fatḥa → أ), <span class="ar">بِئْر</span> (kasra → ئ).</p><p><b>End</b>: look only at the letter <b>before</b> it: <span class="ar">قَرَأَ</span> (fatḥa → أ), <span class="ar">تَبَاطُؤ</span> (ḍamma → ؤ), <span class="ar">شَاطِئ</span> (kasra → ئ), <span class="ar">جُزْء، سَمَاء</span> (sukūn or long vowel → ء alone).</p>', [['سُئِلَ، بِئْر، فِئَة', 'ئ (kasra wins)'], ['مُؤْمِن، رُؤُوس', 'ؤ'], ['سَأَلَ، رَأْس', 'أ'], ['قَرَأَ، شَاطِئ، تَبَاطُؤ، سَمَاء', 'end of word']]]
      ],
      q: [
        ['c', 'Which is spelled correctly?', ['اِسْتِخْرَاج', 'إِسْتِخْرَاج', 'أَسْتِخْرَاج', 'استِخْرَاأج']],
        ['c', 'Which is spelled correctly?', ['إِكْرَام', 'اِكْرَام', 'ئِكْرَام', 'اكرآم']],
        ['c', 'Which is spelled correctly (he was asked)?', ['سُئِلَ', 'سُأِلَ', 'سُؤِلَ', 'سُءِلَ']],
        ['c', 'Which is spelled correctly (believer)?', ['مُؤْمِن', 'مُأْمِن', 'مُئْمِن', 'مُءْمِن']],
        ['c', 'Which is spelled correctly (beach)?', ['شَاطِئ', 'شَاطِأ', 'شَاطِؤ', 'شَاطِء']],
        ['c', 'Which is spelled correctly (sky)?', ['سَمَاء', 'سَمَائ', 'سَمَاأ', 'سَمَاؤ']],
        ['c', 'Which is spelled correctly (he read)?', ['قَرَأَ', 'قَرَءَ', 'قَرَئَ', 'قَرَاَ']],
        ['c', 'Which word starts with هَمْزَةُ وَصْلٍ?', ['اِبْن', 'أُمّ', 'إِسْلَام', 'أَخْذ']],
        ['c', 'In the middle of a word, which vowel is strongest?', ['kasra', 'ḍamma', 'fatḥa', 'sukūn']],
        ['k', 'Type “question” (سُؤَال)', 'سؤال']
      ] },
    { id: 'u11l3', kind: 'grammar', glyph: 'ة ت', title: 'Tā’, alif and common spelling', desc: 'ة or ت? ى or ا? Letters written but not read, and the reverse.',
      teach: [
        ['ة or ت?', '<p><b>ة (التَّاءُ المَرْبُوطَةُ)</b>: at the end of <b>nouns</b>; you can say it as “h” when stopping: <span class="ar">مَدْرَسَة، فَاطِمَة، قُضَاة</span>.<br><b>ت (التَّاءُ المَفْتُوحَةُ)</b>: on <b>verbs</b> (<span class="ar">كَتَبَتْ، كَتَبْتُ</span>), feminine plurals (<span class="ar">طَالِبَات</span>), and nouns where it is part of the root (<span class="ar">بَيْت، صَوْت، وَقْت</span>).</p>', [['قَرَأَتِ الطَّالِبَةُ', 'verb ت, noun ة'], ['بِنْت، أُخْت', 'ت in the singular too'], ['قُضَاة، دُعَاة', 'plural with ة']]],
        ['ى or ا at the end?', '<p>In a three-letter word, look at the root: if it comes from <b>و</b> write <b>ا</b> (<span class="ar">دَعَا ← يَدْعُو</span>, <span class="ar">عَصَا</span>); if from <b>ي</b> write <b>ى</b> (<span class="ar">رَمَى ← يَرْمِي</span>, <span class="ar">هُدَى</span>).<br>In words of four or more letters write <b>ى</b> (<span class="ar">مُسْتَشْفَى، مُصْطَفَى</span>) unless a ي comes before it (<span class="ar">دُنْيَا، عُلْيَا</span>).</p><div class="tip">Written, not read: the alif in <span class="ar">كَتَبُوا</span>, the و in <span class="ar">عَمْرو</span>. Read, not written: the long ā in <span class="ar">هَذَا، لَكِنْ، اللَّه، ذَلِكَ</span>.</div>', [['دَعَا، سَمَا، عَصَا', 'from و → ا'], ['رَمَى، بَنَى، مَشَى', 'from ي → ى'], ['مُسْتَشْفَى، مُنْتَدَى', '4+ letters → ى'], ['دُنْيَا، قَضَايَا', 'ي before it → ا']]]
      ],
      q: [
        ['c', 'Which is spelled correctly (she wrote)?', ['كَتَبَتْ', 'كَتَبَةْ', 'كَتَبَهْ', 'كَتَبَطْ']],
        ['c', 'Which is spelled correctly (time)?', ['وَقْت', 'وَقْة', 'وَقْه', 'وَقْط']],
        ['c', 'Which is spelled correctly (he walked)?', ['مَشَى', 'مَشَا', 'مَشَيْ', 'مَشَأ']],
        ['c', 'Which is spelled correctly (he called)?', ['دَعَا', 'دَعَى', 'دَعَيْ', 'دَعَأ']],
        ['c', 'Which is spelled correctly (hospital)?', ['مُسْتَشْفَى', 'مُسْتَشْفَا', 'مُسْتَشْفِي', 'مُسْتَشْفَأ']],
        ['c', 'Which is spelled correctly (the world)?', ['دُنْيَا', 'دُنْيَى', 'دُنْيَه', 'دُنْيَة']],
        ['c', 'Which is spelled correctly (students, f)?', ['طَالِبَات', 'طَالِبَاة', 'طَالِبَاه', 'طَالِبَتْ']],
        ['c', 'In which word is a letter written but NOT read?', ['ذَهَبُوا', 'هَذَا', 'لَكِنْ', 'ذَلِكَ']],
        ['c', 'In which word is a long ā read but NOT written?', ['هَذَا', 'كَتَبُوا', 'دَعَا', 'قَالَ']]
      ] },
    { id: 'u11l4', kind: 'vocab', glyph: 'لِذَلِكَ', title: 'Linking words for essays', desc: 'Words that make your writing flow.',
      v: ['أَوَّلًا|awwalan|first', 'ثَانِيًا|thaaniyan|second', 'بِالإِضَافَةِ إِلَى|bil-iḍaafati ilaa|in addition to', 'كَمَا|kamaa|also, as well', 'لَكِنَّ|laakinna|but', 'بَيْنَمَا|baynamaa|while, whereas', 'عَلَى الرَّغْمِ مِنْ|ʿalaa r-raghmi min|despite', 'لِذَلِكَ|li-dhaalika|therefore', 'لِأَنَّ|li-anna|because', 'بِسَبَبِ|bi-sababi|because of', 'مَثَلًا|mathalan|for example', 'أَيْ|ay|that is', 'فِي النِّهَايَةِ|fi n-nihaaya|in the end', 'وَخُلَاصَةُ القَوْلِ|wa khulaaṣatu l-qawl|in conclusion', 'مِنْ نَاحِيَةٍ أُخْرَى|min naaḥiyatin ukhraa|on the other hand', 'إِذْ إِنَّ|idh inna|since, given that'],
      q: [
        ['c', 'Which word gives a RESULT?', ['لِذَلِكَ', 'لِأَنَّ', 'بَيْنَمَا', 'مَثَلًا']],
        ['c', 'Which word gives a REASON?', ['لِأَنَّ', 'لِذَلِكَ', 'وَخُلَاصَةُ القَوْلِ', 'أَوَّلًا']],
        ['c', 'Which phrase starts a CONCLUSION?', ['وَخُلَاصَةُ القَوْلِ', 'أَوَّلًا', 'بِالإِضَافَةِ إِلَى', 'مَثَلًا']],
        ['c', 'Which word shows CONTRAST?', ['بَيْنَمَا', 'كَمَا', 'أَيْضًا', 'ثَانِيًا']],
        ['c', 'Choose: نَجَحَ ____ ضِيقِ الوَقْتِ (despite)', ['عَلَى الرَّغْمِ مِنْ', 'لِأَنَّ', 'لِذَلِكَ', 'كَمَا']],
        ['c', 'Choose: تَأَخَّرْتُ ____ الزِّحَامِ (because of)', ['بِسَبَبِ', 'لِأَنَّ', 'لِذَلِكَ', 'بَيْنَمَا']],
        ['c', 'After لِأَنَّ, the noun is…', ['مَنْصُوب (it is a sister of إنّ)', 'مَرْفُوع', 'مَجْرُور', 'مَجْزُوم']]
      ] },
    { id: 'u11l5', kind: 'write', title: 'Writing: an essay (مَقَال)', desc: 'Introduction, body, conclusion.',
      teach: [['How to write a مَقَال', '<p>An essay has three parts:</p><p><b>المُقَدِّمَة</b> (introduction): 2 or 3 sentences that introduce the topic and why it matters.<br><b>العَرْض</b> (body): 2 or 3 paragraphs, each with one idea, an example, and linking words.<br><b>الخَاتِمَة</b> (conclusion): sum up and give your opinion or advice.</p><div class="tip">Exam tips: use a title, leave a margin, start each paragraph on a new line, check hamza and ة/ت, and use one Qur’ān verse, ḥadīth, poem line or proverb if you know it correctly.</div>', [['يُعَدُّ … مِنْ أَهَمِّ …', '… is one of the most important …'], ['وَمِنْ أَبْرَزِ فَوَائِدِ … أَنَّ …', 'one of the main benefits of … is that …'], ['وَفِي الخِتَامِ، …', 'in closing, …']]]],
      q: [
        ['c', 'What are the three parts of a مَقَال?', ['مُقَدِّمَةٌ، عَرْضٌ، خَاتِمَةٌ', 'عُنْوَانٌ، تَوْقِيعٌ، تَارِيخٌ', 'سُؤَالٌ، جَوَابٌ، مِثَالٌ', 'بَيْتٌ، صَدْرٌ، عَجُزٌ']],
        ['c', 'Where do you give your main ideas and examples?', ['العَرْض', 'المُقَدِّمَة', 'الخَاتِمَة', 'العُنْوَان']],
        ['c', 'Which sentence best starts a conclusion?', ['وَفِي الخِتَامِ، يَجِبُ أَنْ نَتَذَكَّرَ أَنَّ القِرَاءَةَ غِذَاءُ العَقْلِ.', 'أَوَّلًا، القِرَاءَةُ مُفِيدَةٌ.', 'مَثَلًا، قَرَأْتُ كِتَابًا.', 'القِرَاءَةُ هِيَ …']],
        ['b', 'Build: reading is one of the most important habits', 'تُعَدُّ القِرَاءَةُ مِنْ أَهَمِّ العَادَاتِ', 'أَهَمُّ']
      ],
      write: { title: 'The importance of reading', task: 'Write an essay of 3 paragraphs (about 150 words) on “أَهَمِّيَّةُ القِرَاءَةِ فِي حَيَاةِ الشَّبَابِ” (the importance of reading in young people’s lives). Use an introduction, a body with at least two benefits and examples, and a conclusion with advice.',
        hints: [['تُعَدُّ القِرَاءَةُ مِنْ أَهَمِّ …', 'reading is one of the most important …'], ['أَوَّلًا، تُوَسِّعُ القِرَاءَةُ …', 'first, reading broadens …'], ['ثَانِيًا، تُحَسِّنُ …', 'second, it improves …'], ['عَلَى الرَّغْمِ مِنْ …، فَإِنَّ …', 'despite …, …'], ['وَخُلَاصَةُ القَوْلِ …', 'in conclusion …']],
        check: ['My essay has an introduction, a body and a conclusion', 'Each body paragraph has one idea and an example', 'I used at least 5 linking words', 'I checked hamza, ة/ت and ى/ا', 'I used correct punctuation (، . ؛ :)'],
        model: 'أَهَمِّيَّةُ القِرَاءَةِ فِي حَيَاةِ الشَّبَابِ\nتُعَدُّ القِرَاءَةُ مِنْ أَهَمِّ العَادَاتِ الَّتِي تَبْنِي شَخْصِيَّةَ الإِنْسَانِ، وَقَدْ كَانَتْ أَوَّلُ كَلِمَةٍ نَزَلَتْ مِنَ القُرْآنِ الكَرِيمِ: ﴿اقْرَأْ﴾.\nأَوَّلًا، تُوَسِّعُ القِرَاءَةُ مَعَارِفَ الشَّابِّ؛ فَهُوَ يَتَعَرَّفُ إِلَى ثَقَافَاتٍ وَعُلُومٍ جَدِيدَةٍ دُونَ أَنْ يُسَافِرَ. ثَانِيًا، تُحَسِّنُ لُغَتَهُ وَأُسْلُوبَهُ فِي الكِتَابَةِ وَالحَدِيثِ، فَيَصِيرُ أَكْثَرَ ثِقَةً بِنَفْسِهِ. بِالإِضَافَةِ إِلَى ذَلِكَ، تُعَلِّمُهُ الصَّبْرَ وَالتَّرْكِيزَ فِي زَمَنٍ كَثُرَتْ فِيهِ الشَّاشَاتُ.\nوَخُلَاصَةُ القَوْلِ، إِنَّ القِرَاءَةَ غِذَاءُ العَقْلِ، لِذَلِكَ أَنْصَحُ كُلَّ شَابٍّ بِأَنْ يَقْرَأَ عِشْرِينَ دَقِيقَةً كُلَّ يَوْمٍ.',
        modelEn: 'Reading is one of the most important habits that build a person, and the first word revealed in the Qur’an was “Read”. First, reading widens a young person’s knowledge: they meet new cultures and sciences without travelling. Second, it improves their language and style, so they become more confident. In addition, it teaches patience and focus in an age of screens. In conclusion, reading is food for the mind, so I advise every young person to read twenty minutes a day.' } },
    { id: 'u11l6', kind: 'write', title: 'Writing: a formal letter', desc: 'A letter or email to a school principal or an official.',
      teach: [['Parts of a formal letter (رِسَالَة رَسْمِيَّة)', '<p>1. Place and date (top left in print): <span class="ar">العَيْن، ١٥ / ٣ / ٢٠٢٧</span>.<br>2. The person: <span class="ar">سَعَادَةَ مُدِيرِ المَدْرَسَةِ المُحْتَرَمِ</span>.<br>3. Greeting: <span class="ar">السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، وَبَعْدُ،</span><br>4. Subject: <span class="ar">المَوْضُوعُ: طَلَبُ …</span><br>5. The request, polite and short.<br>6. Thanks: <span class="ar">وَتَفَضَّلُوا بِقَبُولِ فَائِقِ الاِحْتِرَامِ وَالتَّقْدِيرِ.</span><br>7. Sender’s name and signature.</p>', [['سَعَادَةَ … المُحْتَرَمِ', 'Dear Mr …, (formal)'], ['أَتَقَدَّمُ إِلَى سَعَادَتِكُمْ بِطَلَبِ …', 'I submit to you a request for …'], ['رَاجِيًا مِنْكُمُ المُوَافَقَةَ', 'hoping for your approval'], ['وَتَفَضَّلُوا بِقَبُولِ فَائِقِ الاِحْتِرَامِ', 'yours faithfully']]]],
      q: [
        ['c', 'How do you start a formal letter to a principal?', ['سَعَادَةَ مُدِيرِ المَدْرَسَةِ المُحْتَرَمِ', 'هَلَا يَا مُدِيرُ', 'صَدِيقِي العَزِيزُ', 'يَا أَيُّهَا النَّاسُ']],
        ['c', 'Which line ends a formal letter?', ['وَتَفَضَّلُوا بِقَبُولِ فَائِقِ الاِحْتِرَامِ وَالتَّقْدِيرِ', 'مَعَ السَّلَامَة يَا صَدِيقِي', 'إِلَى اللِّقَاءِ', 'بَاي']],
        ['c', 'What comes right after the greeting?', ['المَوْضُوعُ (the subject line)', 'the signature', 'a poem', 'the date']],
        ['b', 'Build: I submit a request for leave', 'أَتَقَدَّمُ بِطَلَبِ إِجَازَةٍ', 'أَطْلُبُ']
      ],
      write: { title: 'A letter to the principal', task: 'Write a formal letter to your school principal asking to start a reading club at school. Include all 7 parts. Give two reasons and suggest a day and a place.',
        hints: [['سَعَادَةَ مُدِيرِ المَدْرَسَةِ المُحْتَرَمِ', 'Dear Principal'], ['المَوْضُوعُ: طَلَبُ تَأْسِيسِ نَادٍ لِلْقِرَاءَةِ', 'Subject: request to start a reading club'], ['وَذَلِكَ لِأَنَّ …', 'because …'], ['نَقْتَرِحُ أَنْ يَكُونَ اللِّقَاءُ يَوْمَ …', 'we suggest meeting on …'], ['رَاجِيًا مِنْكُمُ المُوَافَقَةَ', 'hoping for your approval']],
        check: ['I wrote the place and date', 'I used a formal greeting and subject line', 'I gave two reasons', 'I ended with a polite closing and my name', 'I used no slang (عَامِّيَّة)'],
        model: 'العَيْن، ١٠ / ١٠ / ٢٠٢٧\nسَعَادَةَ مُدِيرِ المَدْرَسَةِ المُحْتَرَمِ،\nالسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، وَبَعْدُ،\nالمَوْضُوعُ: طَلَبُ تَأْسِيسِ نَادٍ لِلْقِرَاءَةِ\nأَتَقَدَّمُ إِلَى سَعَادَتِكُمْ بِطَلَبِ تَأْسِيسِ نَادٍ لِلْقِرَاءَةِ فِي مَدْرَسَتِنَا؛ وَذَلِكَ لِأَنَّ القِرَاءَةَ تُحَسِّنُ لُغَةَ الطُّلَّابِ، وَتَمْلَأُ أَوْقَاتَ فَرَاغِهِمْ بِمَا يَنْفَعُ.\nوَنَقْتَرِحُ أَنْ يَكُونَ اللِّقَاءُ يَوْمَ الخَمِيسِ بَعْدَ الدَّوَامِ فِي مَكْتَبَةِ المَدْرَسَةِ.\nرَاجِيًا مِنْكُمُ المُوَافَقَةَ، وَتَفَضَّلُوا بِقَبُولِ فَائِقِ الاِحْتِرَامِ وَالتَّقْدِيرِ.\nالطَّالِبُ: …\nالصَّفُّ: الثَّانِيَ عَشَرَ',
        modelEn: 'Al Ain, 10/10/2027. Dear Principal, peace be upon you. Subject: request to start a reading club. I request starting a reading club at our school, because reading improves students’ language and fills their free time with useful things. We suggest meeting on Thursday after school in the school library. Hoping for your approval, yours faithfully. Student: … Grade 12.' } },
    { id: 'u11l7', kind: 'write', title: 'Writing: summary and story', desc: 'Summarise a text, then write a short story.',
      teach: [
        ['How to summarise (التَّلْخِيص)', '<p>1. Read the text twice. 2. Find the main idea of each paragraph. 3. Remove examples, repeats and details. 4. Write in <b>your own words</b>, about a third of the length. 5. Keep the order of ideas and add no opinion.</p>', []],
        ['Parts of a story (القِصَّة)', '<p><b>الشَّخْصِيَّات</b> characters · <b>الزَّمَان وَالمَكَان</b> time and place · <b>الأَحْدَاث</b> events · <b>العُقْدَة</b> the problem (climax) · <b>الحَلّ</b> the solution · and often a lesson (<b>العِبْرَة</b>).</p>', [['فِي صَبَاحِ يَوْمٍ مُشْمِسٍ…', 'one sunny morning…'], ['وَفَجْأَةً…', 'and suddenly…'], ['وَمُنْذُ ذَلِكَ اليَوْمِ…', 'and from that day on…']]]
      ],
      q: [
        ['c', 'What should a summary NOT include?', ['your own opinion', 'the main ideas', 'the order of ideas', 'your own words']],
        ['c', 'About how long should a summary be?', ['about a third of the text', 'the same length', 'twice as long', 'one word']],
        ['c', 'What is العُقْدَة in a story?', ['the main problem / climax', 'the title', 'the characters', 'the ending lesson']],
        ['c', 'Which phrase brings a sudden event?', ['وَفَجْأَةً', 'وَخُلَاصَةُ القَوْلِ', 'أَوَّلًا', 'مِنْ نَاحِيَةٍ أُخْرَى']]
      ],
      write: { title: 'A short story', task: 'Write a short story (8 to 12 sentences) called “الصَّدِيقُ وَقْتَ الضِّيقِ” (a friend in need). Include characters, a time and place, a problem, a solution and a lesson. Use past tense verbs and at least one حَال.',
        hints: [['فِي يَوْمٍ مِنَ الأَيَّامِ …', 'one day …'], ['كَانَ … يَعِيشُ فِي …', '… lived in …'], ['وَفَجْأَةً …', 'suddenly …'], ['أَسْرَعَ … مُتَلَهِّفًا', '… hurried, eager'], ['وَتَعَلَّمَ … أَنَّ …', '… learned that …']],
        check: ['My story has characters, a time and a place', 'There is a clear problem and a solution', 'I used the past tense correctly', 'I used one حَال', 'The story ends with a lesson'],
        model: 'فِي يَوْمٍ مِنْ أَيَّامِ الشِّتَاءِ، خَرَجَ سَالِمٌ وَصَدِيقُهُ حَمَدٌ فِي رِحْلَةٍ إِلَى جَبَلِ حَفِيتٍ.\nكَانَ الجَوُّ جَمِيلًا، وَالطَّرِيقُ هَادِئًا.\nوَفِي أَثْنَاءِ الصُّعُودِ، تَعَثَّرَ سَالِمٌ فَسَقَطَ، وَجُرِحَتْ قَدَمُهُ.\nجَلَسَ سَالِمٌ حَزِينًا لَا يَسْتَطِيعُ المَشْيَ.\nلَمْ يَتْرُكْهُ حَمَدٌ، بَلْ أَسْرَعَ إِلَيْهِ قَلِقًا، وَرَبَطَ قَدَمَهُ بِمِنْدِيلٍ.\nثُمَّ حَمَلَ حَقِيبَتَهُ، وَسَاعَدَهُ عَلَى النُّزُولِ خُطْوَةً خُطْوَةً.\nوَعِنْدَمَا وَصَلَا إِلَى السَّيَّارَةِ، شَكَرَ سَالِمٌ صَدِيقَهُ مُبْتَسِمًا.\nوَمُنْذُ ذَلِكَ اليَوْمِ، عَرَفَ سَالِمٌ أَنَّ الصَّدِيقَ الحَقِيقِيَّ يَظْهَرُ وَقْتَ الضِّيقِ.',
        modelEn: 'One winter day, Salem and his friend Hamad went on a trip to Jebel Hafeet. The weather was beautiful and the road was quiet. While climbing, Salem tripped and fell and hurt his foot. He sat sadly, unable to walk. Hamad did not leave him; he rushed to him worried and tied his foot with a cloth. Then he carried his bag and helped him down step by step. When they reached the car, Salem thanked his friend with a smile. From that day on, Salem knew that a true friend shows up in hard times.' } },
    { id: 'u11l8', kind: 'read', title: 'Reading: an exam-style text', desc: 'A longer text with the kind of questions the Grade 12 exam asks.',
      text: { title: 'الشَّبَابُ وَالتِّقْنِيَةُ', lines: [
        ['أَصْبَحَتِ التِّقْنِيَةُ جُزْءًا لَا يَتَجَزَّأُ مِنْ حَيَاةِ الشَّبَابِ؛ فَلَا يَكَادُ يَمُرُّ يَوْمٌ دُونَ أَنْ يَسْتَخْدِمُوا الهَاتِفَ الذَّكِيَّ أَوِ الحَاسُوبَ.', 'Technology has become an inseparable part of young people’s lives; hardly a day passes without them using a smartphone or a computer.'],
        ['وَلِلتِّقْنِيَةِ فَوَائِدُ كَثِيرَةٌ، مِنْهَا سُرْعَةُ الوُصُولِ إِلَى المَعْلُومَةِ، وَسُهُولَةُ التَّوَاصُلِ مَعَ الأَهْلِ وَالأَصْدِقَاءِ.', 'Technology has many benefits, including fast access to information and easy communication with family and friends.'],
        ['كَمَا فَتَحَتْ أَبْوَابًا جَدِيدَةً لِلتَّعَلُّمِ، فَصَارَ الطَّالِبُ يَتَعَلَّمُ لُغَةً أَوْ مَهَارَةً وَهُوَ فِي بَيْتِهِ.', 'It has also opened new doors to learning, so a student can learn a language or a skill while at home.'],
        ['غَيْرَ أَنَّ الإِسْرَافَ فِي اسْتِخْدَامِهَا يَجُرُّ أَضْرَارًا لَا تَخْفَى عَلَى أَحَدٍ.', 'However, overusing it brings harms that are clear to everyone.'],
        ['فَالجُلُوسُ سَاعَاتٍ طَوِيلَةً أَمَامَ الشَّاشَاتِ يُتْعِبُ العَيْنَيْنِ، وَيُضْعِفُ الجِسْمَ، وَيَسْرِقُ الوَقْتَ.', 'Sitting for long hours in front of screens tires the eyes, weakens the body and steals time.'],
        ['وَقَدْ يَعْزِلُ الشَّابَّ عَنْ أُسْرَتِهِ، فَيَعِيشُ بَيْنَهُمْ بِجَسَدِهِ، وَعَقْلُهُ فِي عَالَمٍ آخَرَ.', 'It may also isolate a young person from his family, so he lives among them with his body while his mind is in another world.'],
        ['إِنَّ التِّقْنِيَةَ سِلَاحٌ ذُو حَدَّيْنِ، وَالعَاقِلُ مَنْ يَأْخُذُ نَفْعَهَا وَيَتْرُكُ ضَرَرَهَا.', 'Technology is a double-edged sword, and the wise person takes its benefit and leaves its harm.'],
        ['فَلْنُنَظِّمْ أَوْقَاتَنَا، وَلْنَجْعَلْ لِلرِّيَاضَةِ وَالقِرَاءَةِ وَالأُسْرَةِ نَصِيبًا مِنْ يَوْمِنَا.', 'So let us organise our time, and give sport, reading and family a share of our day.']
      ] },
      v: ['لَا يَتَجَزَّأُ|laa yatajazzaʾu|inseparable', 'التَّوَاصُل|at-tawaaṣul|communication', 'غَيْرَ أَنَّ|ghayra anna|however', 'الإِسْرَاف|al-israaf|excess, overuse', 'يَعْزِلُ|yaʿzilu|isolates', 'سِلَاحٌ ذُو حَدَّيْنِ|silaaḥun dhoo ḥaddayn|a double-edged sword', 'نَصِيب|naṣeeb|share'],
      q: [
        ['c', 'What is the best title for the text?', ['Technology: benefits and harms', 'How to buy a phone', 'The history of computers', 'Sport is important']],
        ['c', 'Name one benefit of technology mentioned in the text.', ['fast access to information', 'stronger eyes', 'more time with family', 'better sleep']],
        ['c', 'What does the writer advise at the end?', ['organise our time and share it with sport, reading and family', 'stop using technology', 'use phones more', 'study computers']],
        ['c', 'سِلَاحٌ ذُو حَدَّيْنِ is used to show that technology…', ['has good and bad sides', 'is dangerous like a weapon', 'is very sharp', 'is only for soldiers']],
        ['c', 'In يَعِيشُ بَيْنَهُمْ بِجَسَدِهِ، وَعَقْلُهُ فِي عَالَمٍ آخَرَ, what is between جَسَدِهِ and عَقْلُهُ?', ['contrast (body / mind) that shows isolation', 'جِنَاسٌ تَامٌّ', 'سَجْع', 'تَشْبِيهٌ بَلِيغٌ']],
        ['c', 'In يَسْرِقُ الوَقْتَ (it steals time), what is there?', ['اِسْتِعَارَةٌ مَكْنِيَّةٌ', 'تَشْبِيهٌ مُرْسَلٌ', 'طِبَاق', 'كِنَايَةٌ عَنِ الكَرَمِ']],
        ['c', 'In إِنَّ التِّقْنِيَةَ سِلَاحٌ, the word التِّقْنِيَةَ is…', ['اِسْم إنّ مَنْصُوب', 'مُبْتَدَأ', 'خَبَر إنّ', 'مَفْعُولٌ بِهِ']],
        ['c', 'In أَصْبَحَتِ التِّقْنِيَةُ جُزْءًا, the word جُزْءًا is…', ['خَبَرُ أَصْبَحَ مَنْصُوبٌ', 'اِسْمُ أَصْبَحَ', 'حَال', 'تَمْيِيز']],
        ['c', 'In فَلْنُنَظِّمْ, why is the verb مَجْزُوم?', ['لَامُ الأَمْرِ', 'لم', 'لَا النَّاهِيَةُ', 'it is a past verb']],
        ['c', 'In وَهُوَ فِي بَيْتِهِ, this sentence is…', ['حَال (جُمْلَةٌ اسْمِيَّةٌ)', 'خَبَر', 'نَعْت', 'مَفْعُولٌ بِهِ']],
        ['c', 'What kind of derived noun is العَاقِل?', ['اِسْمُ فَاعِلٍ', 'اِسْمُ مَفْعُولٍ', 'صِيغَةُ مُبَالَغَةٍ', 'اِسْمُ آلَةٍ']],
        ['c', 'The maṣdar التَّوَاصُل comes from the verb…', ['تَوَاصَلَ', 'وَصَلَ', 'أَوْصَلَ', 'وَاصَلَ']]
      ] },
    { id: 'u11r', kind: 'review', title: 'Final revision', desc: 'The most important rules of the whole course before the great maze.', from: ['u6cl8', 'u7l3', 'u7l4', 'u7l6', 'u7l7', 'u7bl6', 'u8l1', 'u8l2', 'u8l3', 'u9l1', 'u9l2', 'u10l1', 'u10l2', 'u11l1', 'u11l2'] },
    { id: 'u11t', kind: 'test', title: 'Final exam: the great maze', desc: 'Questions from every unit after the alphabet and vowels. Escape the big maze to finish the course!', scope: 'all', from: 3, mw: 6, mh: 7 }
  ]
});
