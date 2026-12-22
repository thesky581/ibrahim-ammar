/* Unit "Your Grade 12 book": follows the UAE Grade 12 language-applications book (volume 1), with extra practice in
   reading a text and answering questions about it. Questions are in Arabic, as in the book, with a small English line
   below them; the last hard text has no English help. Modern stories and articles are only retold in our own words. */
(function () {
  ABJAD.asks = ABJAD.asks || {};
  // Q(question in Arabic, English help, [right answer first], why in Arabic, why in English)
  const Q = (ar, en, opts, why, whyEn) => { ABJAD.asks[ar] = en; return ['c', ar, opts, [why, whyEn]]; };
  const card = (h, p, en, enP, t) => [h, p, [], Object.assign({ en: [en, enP] }, t ? { try: t[0], tryEn: t[1] } : {})];

  ABJAD.units.push({
    id: 'u12', lookBack: true, title: 'Your Grade 12 book', ar: 'كِتَابُ الصَّفِّ الثَّانِيَ عَشَرَ', desc: 'Follows your school book: text types, two poems, two stories, an article and writing, with training in answering questions about any text.',
    lessons: [
/* ------------------------------------------------------------------ 1 */
    { id: 'u12l1', kind: 'grammar', glyph: 'نَصّ', title: 'The six text types', desc: 'Book pages 13 to 34: know the type of any text and prove it.',
      teach: [
        card('سِتَّةُ أَنْوَاعٍ وَسُؤَالٌ وَاحِدٌ',
          `<p>لِكَيْ تَعْرِفَ نَوْعَ النَّصِّ اسْأَلْ: <b>مَاذَا يُرِيدُ الكَاتِبُ مِنِّي؟</b></p>
           <ul><li>يُرِيدُ أَنْ يَحْكِيَ لِي حِكَايَةً: <b>سَرْدِيٌّ</b></li>
           <li>يُرِيدُ أَنْ أَتَخَيَّلَ صُورَةً: <b>وَصْفِيٌّ</b></li>
           <li>يُرِيدُ أَنْ أَعْرِفَ مَعْلُومَةً: <b>مَعْلُومَاتِيٌّ</b></li>
           <li>يُرِيدُ أَنْ أُوَافِقَهُ عَلَى رَأْيِهِ: <b>إِقْنَاعِيٌّ</b></li>
           <li>يُرِيدُ أَنْ أُنَفِّذَ خُطُوَاتٍ: <b>إِرْشَادِيٌّ</b></li>
           <li>يُرِيدُ أَنْ يُرْسِلَ إِلَيَّ رِسَالَةً أَوْ دَعْوَةً: <b>وَظِيفِيٌّ</b></li></ul>`,
          'Six types, one question', `<p>To find the type of a text, ask: <b>what does the writer want from me?</b></p>
           <ul><li>To tell me a story: narrative, <b>سَرْدِيّ</b></li><li>To make me picture something: descriptive, <b>وَصْفِيّ</b></li><li>To give me facts: informative, <b>مَعْلُومَاتِيّ</b></li><li>To win me over to an opinion: persuasive, <b>إِقْنَاعِيّ</b></li><li>To make me follow steps: instructions, <b>إِرْشَادِيّ</b></li><li>To send me a letter or an invitation: functional, <b>وَظِيفِيّ</b></li></ul>`),
        card('كَيْفَ تُثْبِتُ جَوَابَكَ؟',
          `<p>لَا يَكْفِي أَنْ تَقُولَ النَّوْعَ. اذْكُرْ <b>عَلَامَةً</b> مِنَ النَّصِّ:</p>
           <ul><li><b>السَّرْدِيُّ:</b> شَخْصِيَّاتٌ وَأَحْدَاثٌ وَزَمَانٌ وَمَكَانٌ، وَأَفْعَالٌ مَاضِيَةٌ.</li>
           <li><b>الوَصْفِيُّ:</b> صِفَاتٌ كَثِيرَةٌ وَتَشْبِيهَاتٌ وَخَيَالٌ.</li>
           <li><b>المَعْلُومَاتِيُّ:</b> حَقَائِقُ وَأَرْقَامٌ وَلُغَةٌ حِيَادِيَّةٌ بِلَا رَأْيٍ.</li>
           <li><b>الإِقْنَاعِيُّ:</b> رَأْيٌ وَحُجَجٌ وَأَدِلَّةٌ.</li>
           <li><b>الإِرْشَادِيُّ:</b> خُطُوَاتٌ مُرَتَّبَةٌ، وَأَفْعَالُ أَمْرٍ، وَلَا عَاطِفَةَ.</li>
           <li><b>الوَظِيفِيُّ:</b> مُرْسِلٌ وَمُسْتَقْبِلٌ وَلُغَةٌ وَاضِحَةٌ دَقِيقَةٌ.</li></ul>`,
          'How do you prove it?', `<p>Naming the type is not enough. Give one <b>sign</b> from the text:</p>
           <ul><li><b>Narrative:</b> characters, events, time and place, past verbs.</li><li><b>Descriptive:</b> many adjectives, similes, imagination.</li><li><b>Informative:</b> facts, numbers, neutral language with no opinion.</li><li><b>Persuasive:</b> an opinion, arguments, evidence.</li><li><b>Instructions:</b> ordered steps, command verbs, no emotion.</li><li><b>Functional:</b> a sender, a receiver, clear exact language.</li></ul>`,
          [['«اغْسِلِ الأَرُزَّ، ثُمَّ ضَعْهُ فِي المَاءِ». مَا النَّوْعُ؟ وَمَا الدَّلِيلُ؟', 'نَصٌّ <b>إِرْشَادِيٌّ</b>، وَالدَّلِيلُ: خُطُوَاتٌ مُرَتَّبَةٌ وَفِعْلَا أَمْرٍ: اغْسِلْ، ضَعْ.'],
           ['“Wash the rice, then put it in the water.” Which type, and what is the proof?', '<b>Instructions</b>. Proof: ordered steps and two command verbs, اغسل and ضع.']]),
        card('نَوْعَانِ يَتَشَابَهَانِ',
          `<p>يَخْلِطُ الطُّلَّابُ كَثِيرًا بَيْنَ <b>المَعْلُومَاتِيِّ</b> وَ<b>الإِقْنَاعِيِّ</b>، فَكِلَاهُمَا فِيهِ مَعْلُومَاتٌ.</p>
           <p>انْظُرْ إِلَى الهَدَفِ: «يَنَامُ الإِنْسَانُ ثُلُثَ عُمُرِهِ» مَعْلُومَةٌ فَقَطْ. أَمَّا «يَجِبُ أَنْ نَنَامَ مُبَكِّرًا لِأَنَّ النَّوْمَ يُقَوِّي الذَّاكِرَةَ» فَرَأْيٌ وَمَعَهُ حُجَّةٌ.</p>
           <div class="tip">كَلِمَاتُ الإِقْنَاعِ: يَجِبُ، يَنْبَغِي، لِأَنَّ، لَا شَكَّ أَنَّ، لِذَلِكَ. وَفِي بَعْضِ الكُتُبِ يُسَمَّى الإِقْنَاعِيُّ «حِجَاجِيًّا».</div>`,
          'Two types that look alike', `<p>Students often mix up <b>informative</b> and <b>persuasive</b> texts, because both contain information.</p>
           <p>Look at the goal. “People sleep a third of their lives” is only a fact. “We should sleep early because sleep strengthens memory” is an opinion with an argument.</p>
           <div class="tip">Persuasion words: يجب must, ينبغي should, لأنّ because, لا شكّ أنّ no doubt that, لذلك therefore. Some books call this type حجاجيّ.</div>`)
      ],
      q: [
        Q('«جَلَسَ سَالِمٌ عَلَى المَقْعَدِ، ثُمَّ فَتَحَ الرِّسَالَةَ وَبَكَى». مَا نَوْعُ النَّصِّ؟', 'Which text type is this?', ['سَرْدِيٌّ', 'إِرْشَادِيٌّ', 'مَعْلُومَاتِيٌّ', 'وَظِيفِيٌّ'], 'شَخْصِيَّةٌ وَأَحْدَاثٌ مُتَتَابِعَةٌ بِالمَاضِي: جَلَسَ، فَتَحَ، بَكَى.', 'A character and past events in order: he sat, opened, cried.'),
        Q('«كَانَ وَجْهُهُ هَادِئًا كَصَفْحَةِ المَاءِ، وَعَيْنَاهُ وَاسِعَتَيْنِ لَامِعَتَيْنِ». مَا نَوْعُ النَّصِّ؟', 'Which text type is this?', ['وَصْفِيٌّ', 'إِقْنَاعِيٌّ', 'إِرْشَادِيٌّ', 'مَعْلُومَاتِيٌّ'], 'صِفَاتٌ وَتَشْبِيهٌ يَرْسُمَانِ صُورَةَ الوَجْهِ.', 'Adjectives and a simile draw the face.'),
        Q('«حَدِّدْ هَدَفَكَ، ثُمَّ اكْتُبْ خُطَّتَكَ، وَرَاجِعْهَا كُلَّ أُسْبُوعٍ». مَا نَوْعُ النَّصِّ؟', 'Which text type is this?', ['إِرْشَادِيٌّ', 'سَرْدِيٌّ', 'وَصْفِيٌّ', 'وَظِيفِيٌّ'], 'خُطُوَاتٌ مُرَتَّبَةٌ وَأَفْعَالُ أَمْرٍ.', 'Ordered steps with command verbs.'),
        Q('«السَّادَةُ أَعْضَاءُ الفَرِيقِ: أَشْكُرُكُمْ عَلَى عَمَلِكُمْ. مُدِيرُ القِسْمِ». مَا نَوْعُ النَّصِّ؟', 'Which text type is this?', ['وَظِيفِيٌّ', 'سَرْدِيٌّ', 'وَصْفِيٌّ', 'إِرْشَادِيٌّ'], 'فِيهِ مُرْسِلٌ (المُدِيرُ) وَمُسْتَقْبِلٌ (الفَرِيقُ).', 'It has a sender (the manager) and a receiver (the team).'),
        Q('«لَا شَكَّ أَنَّ القِرَاءَةَ ضَرُورِيَّةٌ، لِأَنَّهَا تُنَمِّي العَقْلَ». مَا نَوْعُ النَّصِّ؟', 'Which text type is this?', ['إِقْنَاعِيٌّ', 'مَعْلُومَاتِيٌّ', 'سَرْدِيٌّ', 'وَظِيفِيٌّ'], 'رَأْيٌ (ضَرُورِيَّةٌ) وَحُجَّةٌ بَعْدَ «لِأَنَّ».', 'An opinion (necessary) and an argument after “because”.'),
        Q('«يَتَكَوَّنُ الدِّمَاغُ مِنْ مِلْيَارَاتِ الخَلَايَا العَصَبِيَّةِ». مَا نَوْعُ النَّصِّ؟', 'Which text type is this?', ['مَعْلُومَاتِيٌّ', 'إِقْنَاعِيٌّ', 'وَصْفِيٌّ', 'سَرْدِيٌّ'], 'حَقِيقَةٌ عِلْمِيَّةٌ بِلُغَةٍ حِيَادِيَّةٍ، بِلَا رَأْيٍ.', 'A scientific fact in neutral language, with no opinion.'),
        Q('مَا هَدَفُ النَّصِّ الإِقْنَاعِيِّ؟', 'What is the aim of a persuasive text?', ['التَّأْثِيرُ فِي القَارِئِ لِيَقْبَلَ رَأْيًا', 'تَقْدِيمُ خُطُوَاتٍ لِلتَّنْفِيذِ', 'حِكَايَةُ أَحْدَاثٍ مُشَوِّقَةٍ', 'رَسْمُ صُورَةٍ لِمَكَانٍ'], 'الإِقْنَاعُ أَنْ تَجْعَلَ القَارِئَ يَقْبَلُ وِجْهَةَ نَظَرِكَ.', 'To persuade is to make the reader accept your view.'),
        Q('أَيُّ عُنْصُرٍ لَا نَجِدُهُ فِي النَّصِّ الإِرْشَادِيِّ عَادَةً؟', 'Which of these is usually NOT found in instructions?', ['العَاطِفَةُ وَالخَيَالُ', 'الخُطُوَاتُ المُرَتَّبَةُ', 'أَفْعَالُ الأَمْرِ', 'اللُّغَةُ الوَاضِحَةُ'], 'الإِرْشَادَاتُ لِلتَّنْفِيذِ، فَلَا حَاجَةَ إِلَى العَاطِفَةِ وَالمَجَازِ.', 'Instructions are there to be followed; feelings and imagery are not needed.'),
        ['b', 'Build: the writer supports the opinion with evidence', 'يَدْعَمُ الكَاتِبُ رَأْيَهُ بِالأَدِلَّةِ', 'الصُّوَرُ', ['الفِعْلُ، ثُمَّ الفَاعِلُ، ثُمَّ المَفْعُولُ بِهِ، ثُمَّ الجَارُّ وَالمَجْرُورُ.', 'Verb, doer, object, then the preposition phrase.']]
      ] },

/* ------------------------------------------------------------------ 2 */
    { id: 'u12l2', kind: 'read', title: 'Reading skill 1: find the answer', desc: 'A clear method: main idea, details, reasons and proof from the text.',
      intro: [
        card('خُطَّةُ القِرَاءَةِ فِي أَرْبَعِ خُطُوَاتٍ',
          `<ol><li><b>اقْرَأِ العُنْوَانَ</b> وَالسُّؤَالَ الأَوَّلَ: عَمَّ يَتَحَدَّثُ النَّصُّ؟</li>
           <li><b>اقْرَأِ النَّصَّ كُلَّهُ مَرَّةً</b> بِلَا تَوَقُّفٍ. لَا تَخَفْ مِنَ الكَلِمَاتِ الصَّعْبَةِ.</li>
           <li><b>اقْرَأِ الأَسْئِلَةَ</b>، وَضَعْ خَطًّا تَحْتَ الكَلِمَةِ المُهِمَّةِ فِي كُلِّ سُؤَالٍ.</li>
           <li><b>عُدْ إِلَى النَّصِّ</b> وَابْحَثْ عَنْ تِلْكَ الكَلِمَةِ. الجَوَابُ قَرِيبٌ مِنْهَا.</li></ol>`,
          'A reading plan in four steps', `<ol><li><b>Read the title</b> and the first question: what is the text about?</li><li><b>Read the whole text once</b> without stopping. Do not fear hard words.</li><li><b>Read the questions</b> and underline the key word in each.</li><li><b>Go back to the text</b> and look for that word. The answer is near it.</li></ol>`),
        card('مَاذَا يُرِيدُ السُّؤَالُ؟',
          `<p>أَفْعَالُ الأَسْئِلَةِ فِي كِتَابِكَ:</p>
           <ul><li><b>مَا الفِكْرَةُ المِحْوَرِيَّةُ؟</b> المَوْضُوعُ الَّذِي تَدُورُ حَوْلَهُ كُلُّ الفِقْرَاتِ.</li>
           <li><b>اسْتَخْرِجْ:</b> انْقُلِ الكَلِمَاتِ مِنَ النَّصِّ كَمَا هِيَ.</li>
           <li><b>عَلِّلْ:</b> اذْكُرِ السَّبَبَ، وَابْدَأْ بِـ«لِأَنَّ».</li>
           <li><b>وَضِّحْ:</b> اشْرَحْ بِكَلِمَاتِكَ مَعَ مِثَالٍ.</li>
           <li><b>دَلِّلْ:</b> هَاتِ جُمْلَةً مِنَ النَّصِّ تُثْبِتُ الجَوَابَ.</li>
           <li><b>بِمَ يُوحِي؟</b> مَا الشُّعُورُ أَوِ المَعْنَى الخَفِيُّ وَرَاءَ الكَلِمَةِ؟</li></ul>`,
          'What does the question want?', `<p>The question words in your book:</p><ul><li><b>ما الفكرة المحورية؟</b> The central idea: what every paragraph turns around.</li><li><b>استخرج</b> Extract: copy the words from the text as they are.</li><li><b>علّل</b> Give the reason; start with لأنّ.</li><li><b>وضّح</b> Explain in your own words with an example.</li><li><b>دلّل</b> Prove it: quote a sentence from the text.</li><li><b>بم يوحي؟</b> What feeling or hidden meaning is behind the word?</li></ul>`),
        card('فَخُّ الفِكْرَةِ المِحْوَرِيَّةِ',
          `<p>فِي أَسْئِلَةِ الِاخْتِيَارِ تَجِدُ ثَلَاثَةَ فِخَاخٍ:</p>
           <ul><li>جَوَابٌ <b>صَحِيحٌ لَكِنَّهُ جُزْءٌ</b>: فِكْرَةُ فِقْرَةٍ وَاحِدَةٍ فَقَطْ.</li>
           <li>جَوَابٌ <b>وَاسِعٌ جِدًّا</b>: يَتَحَدَّثُ عَنْ أَكْثَرَ مِمَّا فِي النَّصِّ.</li>
           <li>جَوَابٌ <b>لَيْسَ فِي النَّصِّ</b>: رُبَّمَا كَانَ صَحِيحًا فِي الحَيَاةِ، لَكِنَّ الكَاتِبَ لَمْ يَقُلْهُ.</li></ul>
           <div class="tip">اسْأَلْ: هَلْ يُغَطِّي هَذَا الجَوَابُ أَوَّلَ النَّصِّ وَوَسَطَهُ وَآخِرَهُ؟</div>`,
          'The main-idea trap', `<p>Multiple-choice questions set three traps:</p><ul><li>An answer that is <b>true but only a part</b>: the idea of one paragraph.</li><li>An answer that is <b>too wide</b>: it says more than the text does.</li><li>An answer that is <b>not in the text</b>: maybe true in life, but the writer never said it.</li></ul><div class="tip">Ask: does this answer cover the beginning, the middle and the end?</div>`)
      ],
      text: { title: 'رِزْقٌ تَحْتَ المَاءِ', lines: [
        ['قَبْلَ النِّفْطِ، كَانَ البَحْرُ بَابَ الرِّزْقِ الأَوَّلَ لِكَثِيرٍ مِنْ أَهْلِ السَّاحِلِ فِي الإِمَارَاتِ.', 'Before oil, the sea was the first door to a living for many people of the UAE coast.'],
        ['فَفِي كُلِّ صَيْفٍ كَانَتِ السُّفُنُ تُبْحِرُ إِلَى مَغَاصَاتِ اللُّؤْلُؤِ، وَلَا تَعُودُ إِلَّا بَعْدَ شُهُورٍ.', 'Every summer the ships sailed to the pearl beds and returned only after months.'],
        ['وَكَانَ العَمَلُ عَلَى السَّفِينَةِ مُوَزَّعًا بِدِقَّةٍ؛ فَالغَوَّاصُ يَنْزِلُ إِلَى القَاعِ، وَالسَّيْبُ يُمْسِكُ الحَبْلَ لِيَسْحَبَهُ.', 'Work on board was divided carefully: the diver went down to the bottom, and the hauler held the rope to pull him up.'],
        ['لَمْ يَكُنْ بَيْنَهُمَا كَلَامٌ، بَلْ هَزَّةُ حَبْلٍ وَاحِدَةٌ، فَإِنْ غَفَلَ السَّيْبُ لَحْظَةً هَلَكَ صَاحِبُهُ.', 'No words passed between them, only one tug of a rope; if the hauler was careless for a moment, his companion died.'],
        ['لِذَلِكَ لَمْ يَكُنِ الغَوَّاصُ يَخْتَارُ أَقْوَى الرِّجَالِ لِيُمْسِكَ حَبْلَهُ، بَلْ أَوْثَقَهُمْ عِنْدَهُ.', 'That is why the diver did not choose the strongest man to hold his rope, but the one he trusted most.'],
        ['ثُمَّ ظَهَرَ اللُّؤْلُؤُ الصِّنَاعِيُّ فِي ثَلَاثِينِيَّاتِ القَرْنِ المَاضِي، فَرَخُصَتِ الأَسْعَارُ وَكَسَدَتِ التِّجَارَةُ.', 'Then cultured pearls spread in the 1930s, prices fell and the trade declined.'],
        ['غَابَتِ المِهْنَةُ، لَكِنَّ مَا عَلَّمَتْهُ لِلنَّاسِ لَمْ يَغِبْ: الصَّبْرُ، وَالتَّعَاوُنُ، وَحِفْظُ الأَمَانَةِ.', 'The trade disappeared, but what it taught people did not: patience, cooperation and keeping a trust.'],
        ['وَيُمْكِنُنَا اليَوْمَ أَنْ نَقُولَ عَمَّنْ نَثِقُ بِهِ: هَذَا رَجُلٌ يُسَلَّمُ لَهُ الحَبْلُ.', 'Today we can say of someone we trust: this is a man to hand the rope to.']
      ] },
      v: ['رِزْق|rizq|a living, what one earns', 'يُبْحِرُ|yubḥiru|sails', 'قَاع|qaaʿ|the bottom (of the sea)', 'غَفَلَ|ghafala|was careless, stopped paying attention', 'أَوْثَق|awthaq|most trusted', 'كَسَدَ|kasada|sold badly, declined (of trade)', 'أَمَانَة|amaana|trust, honesty'],
      q: [
        Q('مَا الفِكْرَةُ المِحْوَرِيَّةُ لِنَصِّ «رِزْقٌ تَحْتَ المَاءِ»؟', 'What is the central idea of the text?', ['الغَوْصُ مِهْنَةٌ قَامَتْ عَلَى الثِّقَةِ وَبَقِيَتْ قِيَمُهَا', 'ظُهُورُ اللُّؤْلُؤِ الصِّنَاعِيِّ', 'طَرِيقَةُ صُنْعِ السُّفُنِ القَدِيمَةِ', 'أَهَمِّيَّةُ البَحْرِ فِي كُلِّ بِلَادِ العَالَمِ'], 'يُغَطِّي هَذَا الجَوَابُ النَّصَّ كُلَّهُ. اللُّؤْلُؤُ الصِّنَاعِيُّ جُزْءٌ مِنْهُ فَقَطْ.', 'This covers the whole text. Cultured pearls are only one part of it.'),
        Q('مَا عَمَلُ السَّيْبِ عَلَى السَّفِينَةِ؟', 'What was the hauler’s job?', ['يُمْسِكُ الحَبْلَ وَيَسْحَبُ الغَوَّاصَ', 'يَنْزِلُ إِلَى القَاعِ', 'يَبِيعُ اللُّؤْلُؤَ', 'يَقُودُ السَّفِينَةَ'], 'قَالَ النَّصُّ: «السَّيْبُ يُمْسِكُ الحَبْلَ لِيَسْحَبَهُ».', 'The text says: the hauler holds the rope to pull him up.'),
        Q('عَلِّلْ: كَانَ الغَوَّاصُ يَخْتَارُ أَوْثَقَ الرِّجَالِ لَا أَقْوَاهُمْ.', 'Give the reason: the diver chose the most trusted man, not the strongest.', ['لِأَنَّ حَيَاتَهُ مُعَلَّقَةٌ بِانْتِبَاهِ صَاحِبِهِ', 'لِأَنَّ الحَبْلَ كَانَ خَفِيفًا', 'لِأَنَّ الأَقْوِيَاءَ كَانُوا يَغُوصُونَ', 'لِأَنَّ أَجْرَهُ كَانَ أَقَلَّ'], 'كَلِمَةُ «لِذَلِكَ» تَرُدُّنَا إِلَى الجُمْلَةِ قَبْلَهَا: إِنْ غَفَلَ السَّيْبُ هَلَكَ صَاحِبُهُ.', '“That is why” sends us back to the sentence before: if he was careless, the diver died.'),
        Q('مَا سَبَبُ تَرَاجُعِ تِجَارَةِ اللُّؤْلُؤِ حَسَبَ النَّصِّ؟', 'According to the text, why did the pearl trade decline?', ['ظُهُورُ اللُّؤْلُؤِ الصِّنَاعِيِّ', 'خَوْفُ الغَوَّاصِينَ مِنَ البَحْرِ', 'قِلَّةُ السُّفُنِ', 'طُولُ فَصْلِ الصَّيْفِ'], '«حَسَبَ النَّصِّ» تَعْنِي: لَا تَكْتُبْ مَا تَعْرِفُهُ، بَلْ مَا قَالَهُ الكَاتِبُ.', '“According to the text” means: not what you know, but what the writer said.'),
        Q('مَا مَعْنَى «كَسَدَتِ التِّجَارَةُ»؟', 'What does this phrase mean?', ['ضَعُفَتْ وَقَلَّ المُشْتَرُونَ', 'زَادَتْ أَرْبَاحُهَا', 'انْتَقَلَتْ إِلَى البَرِّ', 'صَارَتْ مَمْنُوعَةً'], 'قَبْلَهَا «رَخُصَتِ الأَسْعَارُ»، فَالمَعْنَى سَلْبِيٌّ: ضَعُفَتْ.', 'Before it: prices fell. So the meaning is negative: it weakened.'),
        Q('أَيُّ جُمْلَةٍ تَدُلُّ عَلَى خُطُورَةِ الغَوْصِ؟', 'Which sentence proves that the work was dangerous?', ['إِنْ غَفَلَ السَّيْبُ لَحْظَةً هَلَكَ صَاحِبُهُ', 'كَانَ العَمَلُ مُوَزَّعًا بِدِقَّةٍ', 'رَخُصَتِ الأَسْعَارُ', 'كَانَ البَحْرُ بَابَ الرِّزْقِ'], '«هَلَكَ» تَعْنِي مَاتَ، فَهِيَ دَلِيلٌ عَلَى الخَطَرِ.', '“هلك” means died, so it is proof of danger.'),
        Q('عَلَامَ يَدُلُّ قَوْلُنَا: «هَذَا رَجُلٌ يُسَلَّمُ لَهُ الحَبْلُ»؟', 'What does this expression show?', ['أَنَّهُ أَمِينٌ يُوثَقُ بِهِ', 'أَنَّهُ بَحَّارٌ مَاهِرٌ', 'أَنَّهُ قَوِيُّ الجِسْمِ', 'أَنَّهُ يَبِيعُ الحِبَالَ'], 'الحَبْلُ هُنَا رَمْزٌ لِلثِّقَةِ: كِنَايَةٌ عَنِ الأَمَانَةِ.', 'The rope stands for trust here: a metonymy for honesty.'),
        Q('مَا العَلَاقَةُ بَيْنَ «غَابَتِ المِهْنَةُ» وَ«لَكِنَّ مَا عَلَّمَتْهُ لَمْ يَغِبْ»؟', 'What is the relation between these two parts?', ['اسْتِدْرَاكٌ وَمُقَابَلَةٌ', 'سَبَبٌ وَنَتِيجَةٌ', 'سُؤَالٌ وَجَوَابٌ', 'تَفْصِيلٌ بَعْدَ إِجْمَالٍ'], '«لَكِنَّ» أَدَاةُ اسْتِدْرَاكٍ، وَ«غَابَ» يُقَابِلُ «لَمْ يَغِبْ».', '“But” corrects the idea before it, and “gone” is set against “not gone”.')
      ],
      write: { title: 'Two written answers', task: 'Answer in complete sentences, as in your book: (1) عَلِّلْ: لَمْ يَخْتَرِ الغَوَّاصُ أَقْوَى الرِّجَالِ. (2) اذْكُرْ قِيمَةً تَعَلَّمَهَا النَّاسُ مِنَ الغَوْصِ، وَدَلِّلْ عَلَيْهَا مِنَ النَّصِّ.',
        hints: [['لِأَنَّ …', 'because …'], ['مِنَ القِيَمِ الَّتِي …', 'one of the values that …'], ['وَالدَّلِيلُ عَلَى ذَلِكَ قَوْلُ الكَاتِبِ: «…»', 'the proof is the writer’s words: “…”']],
        check: ['I began each answer with words from the question', 'I gave a reason after لِأَنَّ', 'I copied one sentence from the text as proof', 'I wrote complete sentences, not single words'],
        model: 'لَمْ يَخْتَرِ الغَوَّاصُ أَقْوَى الرِّجَالِ لِأَنَّ حَيَاتَهُ كَانَتْ بِيَدِ مَنْ يُمْسِكُ الحَبْلَ، فَهُوَ يَحْتَاجُ إِلَى رَجُلٍ مُنْتَبِهٍ أَمِينٍ.\nمِنَ القِيَمِ الَّتِي تَعَلَّمَهَا النَّاسُ مِنَ الغَوْصِ التَّعَاوُنُ، وَالدَّلِيلُ عَلَى ذَلِكَ قَوْلُ الكَاتِبِ: «وَكَانَ العَمَلُ عَلَى السَّفِينَةِ مُوَزَّعًا بِدِقَّةٍ».',
        modelEn: 'The diver did not choose the strongest man because his life was in the hands of the one holding the rope, so he needed someone attentive and honest. One value people learned from diving is cooperation; the proof is the writer’s sentence: “Work on board was divided carefully.”' } },

/* ------------------------------------------------------------------ 3 */
    { id: 'u12l3', kind: 'read', title: 'Al-Mutanabbi: love and wisdom', desc: 'Book pages 40 to 49, lines 1 to 9 of the poem “Araqun ʿalā araq”.',
      intro: [
        card('مَنْ هُوَ المُتَنَبِّي؟',
          `<p>أَبُو الطَّيِّبِ المُتَنَبِّي (٩١٥–٩٦٥م) شَاعِرٌ مِنَ <b>العَصْرِ العَبَّاسِيِّ</b>، وُلِدَ فِي الكُوفَةِ. نَظَمَ الشِّعْرَ صَغِيرًا، وَكَانَ طَمُوحًا مُعْتَزًّا بِنَفْسِهِ.</p>
           <ul><li>مَدَحَ <b>سَيْفَ الدَّوْلَةِ</b> فِي حَلَبَ، وَهِيَ أَجْمَلُ سَنَوَاتِ شِعْرِهِ.</li>
           <li>ثُمَّ سَافَرَ إِلَى <b>كَافُورٍ الإِخْشِيدِيِّ</b> فِي مِصْرَ طَمَعًا فِي إِمَارَةٍ، فَلَمْ يَنَلْهَا.</li></ul>
           <p>أَغْرَاضُ شِعْرِهِ: المَدْحُ، وَالفَخْرُ، وَالحِكْمَةُ، وَالهِجَاءُ، وَالغَزَلُ، وَالوَصْفُ.</p>`,
          'Who is Al-Mutanabbi?', `<p>Abu al-Tayyib al-Mutanabbi (915 to 965 CE) is a poet of the <b>Abbasid age</b>, born in Kufa. He wrote poetry very young, was ambitious and proud of himself.</p><ul><li>He praised <b>Sayf al-Dawla</b> in Aleppo; those were the best years of his poetry.</li><li>Then he went to <b>Kafur</b> in Egypt hoping to be made a governor, but did not get it.</li></ul><p>His themes: praise, pride, wisdom, satire, love and description.</p>`),
        card('خَرِيطَةُ القَصِيدَةِ',
          `<p>غَرَضُ القَصِيدَةِ الأَسَاسِيُّ <b>المَدْحُ</b>، لَكِنَّ الشَّاعِرَ لَا يَبْدَأُ بِهِ:</p>
           <ul><li>الأَبْيَاتُ ١–٥: <b>غَزَلٌ</b>. أَلَمُ الحُبِّ وَالسَّهَرُ.</li>
           <li>الأَبْيَاتُ ٦–٩: <b>حِكْمَةٌ</b>. الدُّنْيَا تُفَرِّقُ النَّاسَ، وَالمَوْتُ آتٍ.</li>
           <li>الأَبْيَاتُ ١٠–١٧: <b>مَدْحٌ</b>. كَرَمُ المَمْدُوحِ وَقَوْمِهِ. وَهِيَ دَرْسُنَا القَادِمُ.</li></ul>
           <p><b>لِمَاذَا بَدَأَ بِالغَزَلِ؟</b> سَارَ عَلَى عَادَةِ الشُّعَرَاءِ القُدَمَاءِ مُنْذُ العَصْرِ الجَاهِلِيِّ، لِيَجْذِبَ السَّامِعَ وَيُثِيرَ مَشَاعِرَهُ قَبْلَ المَدْحِ.</p>`,
          'A map of the poem', `<p>The main theme is <b>praise</b>, but the poet does not begin with it:</p><ul><li>Lines 1 to 5: <b>love</b>. Its pain and sleepless nights.</li><li>Lines 6 to 9: <b>wisdom</b>. The world separates people and death is coming.</li><li>Lines 10 to 17: <b>praise</b> of a generous man and his people. That is the next stage.</li></ul><p><b>Why start with love?</b> He follows the custom of the old poets since pre-Islamic times, to draw the listener in and stir feelings before the praise.</p>`)
      ],
      text: { title: 'أَرَقٌ عَلَى أَرَقٍ (١)', poem: true, full: true, by: 'أَبُو الطَّيِّبِ المُتَنَبِّي', lines: [
        ['أَرَقٌ عَلَى أَرَقٍ وَمِثْلِيَ يَأْرَقُ ... وَجَوًى يَزِيدُ وَعَبْرَةٌ تَتَرَقْرَقُ', 'Sleeplessness upon sleeplessness, and one like me lies awake; a burning love that grows and a tear that trembles.'],
        ['جُهْدُ الصَّبَابَةِ أَنْ تَكُونَ كَمَا أُرَى ... عَيْنٌ مُسَهَّدَةٌ وَقَلْبٌ يَخْفِقُ', 'The utmost of longing is to be as I am seen: a sleepless eye and a pounding heart.'],
        ['مَا لَاحَ بَرْقٌ أَوْ تَرَنَّمَ طَائِرٌ ... إِلَّا انْثَنَيْتُ وَلِي فُؤَادٌ شَيِّقُ', 'No lightning flashes and no bird sings but I turn away with a yearning heart.'],
        ['جَرَّبْتُ مِنْ نَارِ الهَوَى مَا تَنْطَفِي ... نَارُ الغَضَا وَتَكِلُّ عَمَّا تُحْرِقُ', 'I have tried a fire of love beside which the fire of ghaḍā wood dies out, too weak to burn what love burns.'],
        ['وَعَذَلْتُ أَهْلَ العِشْقِ حَتَّى ذُقْتُهُ ... فَعَجِبْتُ كَيْفَ يَمُوتُ مَنْ لَا يَعْشَقُ', 'I used to blame lovers until I tasted love; then I wondered how anyone dies who does not love.'],
        ['أَبَنِي أَبِينَا نَحْنُ أَهْلُ مَنَازِلٍ ... أَبَدًا غُرَابُ البَيْنِ فِيهَا يَنْعِقُ', 'Sons of our father, we are people of dwellings where the crow of separation always caws.'],
        ['نَبْكِي عَلَى الدُّنْيَا وَمَا مِنْ مَعْشَرٍ ... جَمَعَتْهُمُ الدُّنْيَا فَلَمْ يَتَفَرَّقُوا', 'We weep over this world, yet there is no group the world gathered that did not part.'],
        ['أَيْنَ الأَكَاسِرَةُ الجَبَابِرَةُ الأُلَى ... كَنَزُوا الكُنُوزَ فَمَا بَقِينَ وَلَا بَقُوا', 'Where are the mighty Persian kings who hoarded treasures? The treasures did not last, nor did they.'],
        ['فَالمَوْتُ آتٍ وَالنُّفُوسُ نَفَائِسٌ ... وَالمُسْتَعِزُّ بِمَا لَدَيْهِ الأَحْمَقُ', 'Death is coming, and souls are precious; the one who boasts of what he owns is the fool.']
      ] },
      v: ['أَرَق|araq|sleeplessness', 'جَوًى|jawan|burning love and its grief', 'عَبْرَة|ʿabra|a tear', 'مُسَهَّدَة|musahhada|kept awake (an eye)', 'شَيِّق|shayyiq|full of longing (in old Arabic)', 'عَذَلَ|ʿadhala|blamed', 'البَيْن|al-bayn|separation, parting', 'الأُلَى|al-ulaa|those who (= الَّذِينَ)'],
      q: [
        Q('مَا غَرَضُ الأَبْيَاتِ ١–٥ مِنْ قَصِيدَةِ «أَرَقٌ عَلَى أَرَقٍ»؟', 'What is the theme of lines 1 to 5?', ['الغَزَلُ', 'المَدْحُ', 'الهِجَاءُ', 'الرِّثَاءُ'], 'فِيهَا حُبٌّ وَسَهَرٌ وَدَمْعٌ: جَوًى، صَبَابَةٌ، هَوًى، عِشْقٌ.', 'Love, sleeplessness and tears: جوى، صبابة، هوى، عشق.'),
        Q('عَلِّلْ: بَدَأَ المُتَنَبِّي قَصِيدَةَ المَدْحِ بِالغَزَلِ.', 'Give the reason: he began a praise poem with love.', ['سَارَ عَلَى عَادَةِ الشُّعَرَاءِ القُدَمَاءِ لِيَجْذِبَ السَّامِعَ', 'لِأَنَّهُ نَسِيَ اسْمَ المَمْدُوحِ', 'لِأَنَّ المَدْحَ كَانَ مَمْنُوعًا', 'لِأَنَّهُ يَكْرَهُ المَمْدُوحَ'], 'المُقَدِّمَةُ الغَزَلِيَّةُ تَقْلِيدٌ قَدِيمٌ مُنْذُ العَصْرِ الجَاهِلِيِّ.', 'The love opening is an old custom from pre-Islamic poetry.'),
        Q('مَا مُرَادِفُ «عَبْرَةٌ» فِي البَيْتِ الأَوَّلِ؟', 'What is a synonym of this word in line 1?', ['دَمْعَةٌ', 'دَرْسٌ', 'رِحْلَةٌ', 'كَلِمَةٌ'], 'عَبْرَةٌ بِفَتْحِ العَيْنِ: دَمْعَةٌ. أَمَّا عِبْرَةٌ بِكَسْرِهَا فَهِيَ الدَّرْسُ وَالمَوْعِظَةُ.', 'With fatḥa, عَبرة is a tear. With kasra, عِبرة is a lesson. Do not mix them.'),
        Q('مَا مُفْرَدُ «الأَكَاسِرَةُ»؟', 'What is the singular of this word?', ['كِسْرَى', 'كَسْرٌ', 'كَاسِرٌ', 'إِكْسِيرٌ'], 'كِسْرَى لَقَبُ مُلُوكِ الفُرْسِ، وَجَمْعُهُ أَكَاسِرَةٌ.', 'كسرى (Khosrow) was the title of Persian kings; the plural is أكاسرة.'),
        Q('مَا مَعْنَى «شَيِّقُ» فِي قَوْلِهِ: «وَلِي فُؤَادٌ شَيِّقُ»؟', 'What does this word mean in the line?', ['مُشْتَاقٌ', 'مُمْتِعٌ', 'سَرِيعٌ', 'ضَيِّقٌ'], 'فِي القَدِيمِ: مُشْتَاقٌ. وَاليَوْمَ يَقُولُ النَّاسُ «بَرْنَامَجٌ شَيِّقٌ» بِمَعْنَى مُمْتِعٍ.', 'In old Arabic: full of longing. Today people say برنامج شيّق for “an interesting show”.'),
        Q('إِلَامَ يَرْمُزُ الغُرَابُ فِي قَوْلِهِ: «غُرَابُ البَيْنِ فِيهَا يَنْعِقُ»؟', 'What does the crow stand for in line 6?', ['الفِرَاقُ وَالشُّؤْمُ', 'الحُرِّيَّةُ', 'الكَرَمُ', 'النَّصْرُ'], 'كَانَ العَرَبُ القُدَمَاءُ يَتَشَاءَمُونَ بِالغُرَابِ، وَيَرْبِطُونَهُ بِالفِرَاقِ (البَيْنِ).', 'The old Arabs saw the crow as a bad omen and tied it to parting.'),
        Q('مَا غَرَضُ الِاسْتِفْهَامِ فِي قَوْلِهِ: «أَيْنَ الأَكَاسِرَةُ الجَبَابِرَةُ»؟', 'Why does the poet ask this question?', ['التَّذْكِيرُ وَأَخْذُ العِبْرَةِ', 'مَعْرِفَةُ مَكَانِهِمْ', 'طَلَبُ المُسَاعَدَةِ', 'السُّخْرِيَةُ مِنَ السَّامِعِ'], 'هُوَ لَا يَنْتَظِرُ جَوَابًا، بَلْ يُذَكِّرُنَا بِأَنَّهُمْ مَاتُوا وَضَاعَتْ كُنُوزُهُمْ.', 'He expects no answer: he reminds us they died and their treasures are gone.'),
        Q('مَا المُحَسِّنُ البَدِيعِيُّ بَيْنَ «النُّفُوسُ» وَ«نَفَائِسٌ»؟', 'Which sound effect joins these two words?', ['جِنَاسٌ', 'طِبَاقٌ', 'سَجْعٌ', 'مُقَابَلَةٌ'], 'تَشَابَهَ اللَّفْظَانِ فِي الحُرُوفِ (ن ف س) وَاخْتَلَفَ المَعْنَى: أَرْوَاحٌ، وَأَشْيَاءُ ثَمِينَةٌ.', 'The letters are alike (ن ف س) but the meanings differ: souls, and precious things.'),
        Q('أَيُّ بَيْتٍ يُوَافِقُ مَعْنَى: لَا يَدُومُ اجْتِمَاعُ النَّاسِ؟', 'Which line agrees with this meaning: people’s being together does not last?', ['نَبْكِي عَلَى الدُّنْيَا وَمَا مِنْ مَعْشَرٍ', 'مَا لَاحَ بَرْقٌ أَوْ تَرَنَّمَ طَائِرٌ', 'جُهْدُ الصَّبَابَةِ أَنْ تَكُونَ كَمَا أُرَى', 'جَرَّبْتُ مِنْ نَارِ الهَوَى مَا تَنْطَفِي'], 'تَمَامُ البَيْتِ: «جَمَعَتْهُمُ الدُّنْيَا فَلَمْ يَتَفَرَّقُوا»، أَيْ: كُلُّ جَمَاعَةٍ تَتَفَرَّقُ.', 'The line ends: “that the world gathered and did not part”, so every group parts.')
      ] },

/* ------------------------------------------------------------------ 4 */
    { id: 'u12l4', kind: 'read', title: 'Al-Mutanabbi: the praise', desc: 'Lines 10 to 17, and how to explain the beauty of an image in the exam.',
      intro: [
        card('كَيْفَ تَشْرَحُ جَمَالَ الصُّورَةِ؟',
          `<p>سُؤَالٌ يَتَكَرَّرُ كَثِيرًا: «وَضِّحْ جَمَالَ الصُّورَةِ». جَوَابُهُ أَرْبَعُ جُمَلٍ:</p>
           <ol><li><b>شَبَّهَ</b> الشَّاعِرُ (كَذَا) بِـ(كَذَا).</li>
           <li><b>النَّوْعُ:</b> تَشْبِيهٌ، أَوِ اسْتِعَارَةٌ تَصْرِيحِيَّةٌ، أَوْ مَكْنِيَّةٌ.</li>
           <li><b>السَّبَبُ:</b> ذَكَرَ المُشَبَّهَ بِهِ وَحَذَفَ المُشَبَّهَ، أَوِ العَكْسُ.</li>
           <li><b>الأَثَرُ:</b> وَهَذَا يُوحِي بِـ(الكَرَمِ، الجَمَالِ، الحُزْنِ …).</li></ol>`,
          'How do you explain an image?', `<p>A question that comes again and again: “explain the beauty of the image”. Answer in four sentences:</p><ol><li>The poet <b>compared</b> (this) to (that): شبّه … بـ …</li><li><b>Type:</b> simile تشبيه, explicit metaphor استعارة تصريحية, or implied metaphor استعارة مكنية.</li><li><b>Reason:</b> he kept the image and deleted the real thing, or the opposite.</li><li><b>Effect:</b> this suggests (generosity, beauty, sadness …): وهذا يوحي بـ …</li></ol>`),
        card('مِثَالٌ مَحْلُولٌ',
          `<p>«بَدَتْ مِنْهَا <b>الشُّمُوسُ</b> وَلَيْسَ فِيهَا المَشْرِقُ»</p>
           <p>شَبَّهَ الشَّاعِرُ المَمْدُوحِينَ بِالشُّمُوسِ. وَهِيَ <b>اسْتِعَارَةٌ تَصْرِيحِيَّةٌ</b>، لِأَنَّهُ حَذَفَ المُشَبَّهَ (القَوْمَ) وَصَرَّحَ بِالمُشَبَّهِ بِهِ (الشُّمُوسِ). وَهَذَا يُوحِي بِجَمَالِهِمْ وَعُلُوِّ مَكَانَتِهِمْ.</p>
           <div class="tip">كَيْفَ عَرَفْنَا أَنَّهَا لَيْسَتِ الشَّمْسَ الحَقِيقِيَّةَ؟ جَمَعَ الشَّمْسَ، وَقَالَ إِنَّهَا تَطْلُعُ مِنَ الدِّيَارِ لَا مِنَ المَشْرِقِ.</div>`,
          'A worked example', `<p>“From them the <b>suns</b> appeared, though the east is not there.”</p><p>He compared the people he praises to suns. It is an <b>explicit metaphor</b>, because he deleted the real thing (the people) and stated the image (suns). It suggests their beauty and high rank.</p><div class="tip">How do we know it is not the real sun? He says “suns”, and they rise from the houses, not from the east.</div>`,
          [['مَا الصُّورَةُ فِي «سَحَابُ أَكُفِّهِمْ»؟', 'شَبَّهَ الأَكُفَّ بِالسَّحَابِ: <b>تَشْبِيهٌ بَلِيغٌ</b>، لِأَنَّ الطَّرَفَيْنِ مَذْكُورَانِ. وَيُوحِي بِكَثْرَةِ العَطَاءِ.'],
           ['What is the image in “the clouds of their palms”?', 'Palms are compared to clouds. Both sides are mentioned, so it is an <b>eloquent simile</b>. It suggests constant giving.']])
      ],
      text: { title: 'أَرَقٌ عَلَى أَرَقٍ (٢)', poem: true, full: true, by: 'أَبُو الطَّيِّبِ المُتَنَبِّي', lines: [
        ['أَمَّا بَنُو أَوْسِ بْنِ مَعْنِ بْنِ الرِّضَا ... فَأَعَزُّ مَنْ تُحْدَى إِلَيْهِ الأَيْنُقُ', 'As for the sons of Aws ibn Maʿn ibn al-Riḍā, they are the noblest to whom camels are driven.'],
        ['كَبَّرْتُ حَوْلَ دِيَارِهِمْ لَمَّا بَدَتْ ... مِنْهَا الشُّمُوسُ وَلَيْسَ فِيهَا المَشْرِقُ', 'I cried “God is great” around their homes when suns appeared from them, though the east is not there.'],
        ['وَعَجِبْتُ مِنْ أَرْضٍ سَحَابُ أَكُفِّهِمْ ... مِنْ فَوْقِهَا وَصُخُورُهَا لَا تُورِقُ', 'I marvelled at a land with the clouds of their palms above it, whose rocks do not put out leaves.'],
        ['وَتَفُوحُ مِنْ طِيبِ الثَّنَاءِ رَوَائِحٌ ... لَهُمُ بِكُلِّ مَكَانَةٍ تُسْتَنْشَقُ', 'From the perfume of praise come scents of theirs that are breathed in every place.'],
        ['مِسْكِيَّةُ النَّفَحَاتِ إِلَّا أَنَّهَا ... وَحْشِيَّةٌ بِسِوَاهُمُ لَا تَعْبَقُ', 'Breaths of musk, except that they are wild and will not cling to anyone but them.'],
        ['أَمُرِيدَ مِثْلِ مُحَمَّدٍ فِي عَصْرِنَا ... لَا تَبْلُنَا بِطِلَابِ مَا لَا يُلْحَقُ', 'You who want the like of Muhammad in our age, do not try us with seeking what cannot be reached.'],
        ['يَا ذَا الَّذِي يَهَبُ الكَثِيرَ وَعِنْدَهُ ... أَنِّي عَلَيْهِ بِأَخْذِهِ أَتَصَدَّقُ', 'You who give so much and feel that by taking it I am the one giving charity to you.'],
        ['أَمْطِرْ عَلَيَّ سَحَابَ جُودِكَ ثَرَّةً ... وَانْظُرْ إِلَيَّ بِرَحْمَةٍ لَا أَغْرَقُ', 'Rain the clouds of your generosity on me in plenty, and look at me with mercy so that I do not drown.']
      ] },
      v: ['الأَيْنُق|al-aynuq|she-camels', 'أَكُفّ|akuff|palms (of the hands)', 'تُورِقُ|tuuriqu|puts out leaves', 'الثَّنَاء|ath-thanaaʾ|praise', 'يَهَبُ|yahabu|gives freely', 'جُود|juud|generosity', 'ثَرَّة|tharra|plentiful'],
      q: [
        Q('مَا غَرَضُ الأَبْيَاتِ ١٠–١٧ مِنْ قَصِيدَةِ «أَرَقٌ عَلَى أَرَقٍ»؟', 'What is the theme of these lines?', ['المَدْحُ', 'الغَزَلُ', 'الرِّثَاءُ', 'الهِجَاءُ'], 'يَذْكُرُ كَرَمَ القَوْمِ وَمَكَانَتَهُمْ وَطِيبَ سُمْعَتِهِمْ.', 'He speaks of their generosity, rank and good name.'),
        Q('مَا المَقْصُودُ بِالشُّمُوسِ فِي قَوْلِ المُتَنَبِّي: «بَدَتْ مِنْهَا الشُّمُوسُ»؟', 'What is meant by the “suns” in line 11?', ['قَوْمُ المَمْدُوحِ', 'شَمْسُ الصَّبَاحِ', 'النُّجُومُ', 'الكُنُوزُ'], 'تَطْلُعُ مِنَ الدِّيَارِ لَا مِنَ المَشْرِقِ، فَهِيَ وُجُوهُ القَوْمِ.', 'They rise from the houses, not the east, so they are the people.'),
        Q('مَا نَوْعُ الصُّورَةِ فِي «بَدَتْ مِنْهَا الشُّمُوسُ» وَهُوَ يَقْصِدُ القَوْمَ؟', 'What kind of image is this word?', ['اسْتِعَارَةٌ تَصْرِيحِيَّةٌ', 'اسْتِعَارَةٌ مَكْنِيَّةٌ', 'تَشْبِيهٌ بَلِيغٌ', 'كِنَايَةٌ'], 'حُذِفَ المُشَبَّهُ (القَوْمُ) وَذُكِرَ المُشَبَّهُ بِهِ (الشُّمُوسُ).', 'The real thing (the people) is deleted and the image (suns) is stated.'),
        Q('مَاذَا تُوحِي كَلِمَةُ «سَحَابُ» مَعَ «أَكُفِّهِمْ»؟', 'What does “clouds” suggest beside “their palms”?', ['كَثْرَةُ العَطَاءِ', 'شِدَّةُ الغَضَبِ', 'سُرْعَةُ السَّفَرِ', 'كَثْرَةُ الحُزْنِ'], 'السَّحَابُ يُعْطِي المَطَرَ لِلْجَمِيعِ، وَأَيْدِيهِمْ تُعْطِي النَّاسَ.', 'Clouds give rain to all, and their hands give to people.'),
        Q('شَبَّهَ الشَّاعِرُ ثَنَاءَ النَّاسِ عَلَى القَوْمِ بِـ…', 'The poet compares people’s praise of them to…', ['رَائِحَةِ المِسْكِ', 'صَوْتِ الطُّيُورِ', 'ضَوْءِ القَمَرِ', 'مَاءِ البَحْرِ'], 'الدَّلِيلُ: تَفُوحُ، رَوَائِحُ، تُسْتَنْشَقُ، مِسْكِيَّةٌ.', 'Proof: spreads as scent, scents, breathed in, of musk.'),
        Q('عَمَّ يُكَنِّي البَيْتُ السَّادِسَ عَشَرَ: «عِنْدَهُ أَنِّي عَلَيْهِ بِأَخْذِهِ أَتَصَدَّقُ»؟', 'What does line 16 hint at?', ['شِدَّةُ الكَرَمِ وَحُبُّ العَطَاءِ', 'فَقْرُ المَمْدُوحِ', 'بُخْلُ الشَّاعِرِ', 'الخَوْفُ مِنَ السُّؤَالِ'], 'يَفْرَحُ بِالعَطَاءِ كَأَنَّ الآخِذَ هُوَ الَّذِي يَتَصَدَّقُ عَلَيْهِ.', 'He is so glad to give that it seems the taker is doing him a kindness.'),
        Q('«أَمْطِرْ عَلَيَّ سَحَابَ جُودِكَ»: مَا نَوْعُ الأُسْلُوبِ وَمَا غَرَضُهُ؟', 'What style is this, and what is its purpose?', ['إِنْشَائِيٌّ (أَمْرٌ) لِلِاسْتِعْطَافِ', 'خَبَرِيٌّ لِلْفَخْرِ', 'إِنْشَائِيٌّ (نَهْيٌ) لِلتَّهْدِيدِ', 'خَبَرِيٌّ لِلْحُزْنِ'], '«أَمْطِرْ» فِعْلُ أَمْرٍ، وَالشَّاعِرُ يَطْلُبُ العَطَاءَ وَالرَّحْمَةَ بِلُطْفٍ.', '“Rain!” is a command verb, used to ask gently for kindness.'),
        Q('عَلِّلْ: خَافَ المُتَنَبِّي أَنْ يَغْرَقَ فِي قَوْلِهِ: «وَانْظُرْ إِلَيَّ بِرَحْمَةٍ لَا أَغْرَقُ».', 'Give the reason: the poet feared drowning in the last line.', ['لِأَنَّ عَطَاءَ المَمْدُوحِ كَثِيرٌ كَالمَطَرِ', 'لِأَنَّهُ يُسَافِرُ فِي البَحْرِ', 'لِأَنَّهُ لَا يَعْرِفُ السِّبَاحَةَ', 'لِأَنَّ الشِّتَاءَ قَرِيبٌ'], 'أَكْمَلَ الصُّورَةَ: إِذَا كَانَ الجُودُ مَطَرًا غَزِيرًا فَقَدْ يُغْرِقُ مَنْ تَحْتَهُ.', 'He completes the image: if generosity is heavy rain, it could drown the one below.')
      ] },

/* ------------------------------------------------------------------ 5 */
    { id: 'u12l5', kind: 'read', title: 'Al-Buhturi: the pool (1)', desc: 'Book pages 50 to 59, lines 1 to 9: describing with similes.',
      intro: [
        card('البُحْتُرِيُّ وَبِرْكَةُ المُتَوَكِّلِ',
          `<p>البُحْتُرِيُّ هُوَ الوَلِيدُ بْنُ عُبَيْدٍ الطَّائِيُّ (٢٠٥–٢٨٤هـ)، وُلِدَ فِي مَنْبِجَ، وَهُوَ مِنْ أَشْهَرِ شُعَرَاءِ العَصْرِ العَبَّاسِيِّ. سُمِّيَ شِعْرُهُ «<b>سَلَاسِلَ الذَّهَبِ</b>» لِجَمَالِهِ.</p>
           <p>يَصِفُ هُنَا بِرْكَةَ مَاءٍ فِي قَصْرِ الخَلِيفَةِ <b>المُتَوَكِّلِ</b>. فَالغَرَضُ <b>الوَصْفُ</b>، وَفِي آخِرِهِ <b>مَدْحٌ</b> لِلْخَلِيفَةِ.</p>`,
          'Al-Buhturi and the caliph’s pool', `<p>Al-Buhturi is al-Walid ibn ʿUbayd al-Taʾi (205 to 284 AH), born in Manbij, one of the most famous Abbasid poets. His poetry was called “<b>chains of gold</b>” for its beauty.</p><p>Here he describes a pool in the palace of the caliph <b>al-Mutawakkil</b>. The theme is <b>description</b>, with <b>praise</b> of the caliph near the end.</p>`),
        card('كَيْفَ تَقْرَأُ بَيْتًا صَعْبًا؟',
          `<ol><li>ابْحَثْ عَنِ <b>الفِعْلِ</b>، ثُمَّ اسْأَلْ: مَنِ الفَاعِلُ؟</li>
           <li>ابْحَثْ عَنْ مَرْجِعِ <b>الضَّمِيرِ</b>: «ـهَا» فِي آخِرِ كُلِّ بَيْتٍ تَعُودُ غَالِبًا إِلَى البِرْكَةِ.</li>
           <li>ابْحَثْ عَنْ <b>أَدَاةِ التَّشْبِيهِ</b>: كَـ، كَأَنَّ، كَأَنَّمَا، مِثْلَ. وَسَتَجِدُهَا هُنَا كَثِيرًا.</li></ol>
           <p><b>لِمَاذَا كَثُرَ التَّشْبِيهُ؟</b> لِأَنَّ القَصِيدَةَ وَصْفٌ، وَالتَّشْبِيهُ يَجْعَلُ القَارِئَ يَرَى البِرْكَةَ أَمَامَهُ.</p>`,
          'How do you read a hard line?', `<ol><li>Find the <b>verb</b>, then ask who does it.</li><li>Find what the <b>pronoun</b> points to: ـها at the end of each line usually means the pool.</li><li>Find the <b>simile word</b>: كَـ, كأنّ, كأنّما, مثل. There are many here.</li></ol><p><b>Why so many similes?</b> Because the poem is a description, and similes let the reader see the pool.</p>`)
      ],
      text: { title: 'البِرْكَةُ (١)', poem: true, full: true, by: 'البُحْتُرِيُّ', lines: [
        ['يَا مَنْ رَأَى البِرْكَةَ الحَسْنَاءَ رُؤْيَتُهَا ... وَالآنِسَاتِ إِذَا لَاحَتْ مَغَانِيهَا', 'You who have seen the pool, lovely to look at, and the fair ladies when its places come into view:'],
        ['بِحَسْبِهَا أَنَّهَا مِنْ فَضْلِ رُتْبَتِهَا ... تُعَدُّ وَاحِدَةً وَالبَحْرُ ثَانِيهَا', 'it is enough for it that, so high is its rank, it is counted first and the sea second.'],
        ['مَا بَالُ دِجْلَةَ كَالغَيْرَى تُنَافِسُهَا ... فِي الحُسْنِ طَوْرًا وَأَطْوَارًا تُبَاهِيهَا', 'What is wrong with the Tigris, competing with it in beauty like a jealous woman at times, and boasting at others?'],
        ['كَأَنَّ جِنَّ سُلَيْمَانَ الَّذِينَ وَلُوا ... إِبْدَاعَهَا فَأَدَقُّوا فِي مَعَانِيهَا', 'As if Solomon’s jinn were the ones who made it, and perfected its details.'],
        ['فَلَوْ تَمُرُّ بِهَا بَلْقِيسُ عَنْ عُرُضٍ ... قَالَتْ هِيَ الصَّرْحُ تَمْثِيلًا وَتَشْبِيهَا', 'If Bilqis passed it by chance, she would say: this is the glass palace, so alike are they.'],
        ['تَنْحَطُّ فِيهَا وُفُودُ المَاءِ مُعْجَلَةً ... كَالخَيْلِ خَارِجَةً مِنْ حَبْلِ مُجْرِيهَا', 'Streams of water rush down into it like horses let loose from their driver’s rope.'],
        ['كَأَنَّمَا الفِضَّةُ البَيْضَاءُ سَائِلَةً ... مِنَ السَّبَائِكِ تَجْرِي فِي مَجَارِيهَا', 'As if white silver, melted from its ingots, were running in its channels.'],
        ['إِذَا عَلَتْهَا الصَّبَا أَبْدَتْ لَهَا حُبُكًا ... مِثْلَ الجَوَاشِنِ مَصْقُولًا حَوَاشِيهَا', 'When the east breeze passes over it, it shows ripples like coats of mail with polished edges.'],
        ['فَرَوْنَقُ الشَّمْسِ أَحْيَانًا يُضَاحِكُهَا ... وَرَيِّقُ الغَيْثِ أَحْيَانًا يُبَاكِيهَا', 'At times the splendour of the sun laughs with it, and at times the first rain weeps with it.']
      ] },
      v: ['بِرْكَة|birka|pool', 'رُتْبَة|rutba|rank', 'طَوْرًا|ṭawran|at times', 'السَّبَائِك|as-sabaaʾik|ingots, bars of metal', 'الصَّبَا|aṣ-ṣabaa|the gentle east breeze', 'حُبُك|ḥubuk|ripples', 'الجَوَاشِن|al-jawaashin|coats of mail, armour', 'رَيِّقُ الغَيْثِ|rayyiq al-ghayth|the first and best of the rain'],
      q: [
        Q('مَا الغَرَضُ الأَسَاسِيُّ لِقَصِيدَةِ «البِرْكَةُ»؟', 'What is the main theme of the poem?', ['الوَصْفُ', 'الغَزَلُ', 'الرِّثَاءُ', 'الهِجَاءُ'], 'يَرْسُمُ الشَّاعِرُ صُورَةَ البِرْكَةِ: مَاؤُهَا وَحَجْمُهَا وَرِيَاضُهَا.', 'He paints the pool: its water, size and gardens.'),
        Q('أَيُّهُمَا أَعْلَى رُتْبَةً عِنْدَ الشَّاعِرِ: البِرْكَةُ أَمِ البَحْرُ؟', 'Which ranks higher for the poet, the pool or the sea?', ['البِرْكَةُ أَوَّلًا وَالبَحْرُ ثَانِيًا', 'البَحْرُ أَوَّلًا وَالبِرْكَةُ ثَانِيًا', 'هُمَا فِي رُتْبَةٍ وَاحِدَةٍ', 'لَمْ يَذْكُرِ الشَّاعِرُ البَحْرَ'], '«تُعَدُّ وَاحِدَةً وَالبَحْرُ ثَانِيهَا»: مُبَالَغَةٌ لِبَيَانِ جَمَالِهَا.', '“It is counted first and the sea second”: an exaggeration to show its beauty.'),
        Q('بِمَ شَبَّهَ الشَّاعِرُ نَهْرَ دِجْلَةَ؟', 'What does he compare the Tigris to?', ['بِامْرَأَةٍ غَيُورٍ', 'بِخَيْلٍ سَرِيعَةٍ', 'بِفِضَّةٍ سَائِلَةٍ', 'بِطَاوُوسٍ جَمِيلٍ'], '«كَالغَيْرَى»: كَامْرَأَةٍ تَغَارُ مِنْ جَمَالِ غَيْرِهَا.', '“Like a jealous woman” envious of another’s beauty.'),
        Q('مَا وَجْهُ الشَّبَهِ بَيْنَ المَاءِ وَالخَيْلِ فِي وَصْفِ البِرْكَةِ؟', 'What do the water and the horses share in line 6?', ['السُّرْعَةُ وَالِانْدِفَاعُ', 'اللَّوْنُ الأَسْوَدُ', 'الهُدُوءُ وَالسُّكُونُ', 'الصَّوْتُ الحَزِينُ'], '«مُعْجَلَةً» تَدُلُّ عَلَى السُّرْعَةِ، وَالخَيْلُ انْطَلَقَتْ مِنَ الحَبْلِ.', '“In a hurry” shows speed, and the horses are set free.'),
        Q('مَا وَظِيفَةُ «مُعْجَلَةً» النَّحْوِيَّةُ فِي قَوْلِهِ: «تَنْحَطُّ فِيهَا وُفُودُ المَاءِ مُعْجَلَةً»؟', 'What is the grammatical role of this word?', ['حَالٌ مَنْصُوبَةٌ', 'خَبَرٌ مَرْفُوعٌ', 'فَاعِلٌ مَرْفُوعٌ', 'مُضَافٌ إِلَيْهِ'], 'تُجِيبُ عَنْ سُؤَالِ «كَيْفَ يَنْزِلُ المَاءُ؟»، فَهِيَ حَالٌ تَزِيدُ الصُّورَةَ حَرَكَةً.', 'It answers “how does the water come down?”, so it is a ḥāl, and it adds movement.'),
        Q('مَا المُحَسِّنُ البَدِيعِيُّ بَيْنَ «يُضَاحِكُهَا» وَ«يُبَاكِيهَا»؟', 'Which effect joins these two verbs?', ['طِبَاقٌ', 'جِنَاسٌ تَامٌّ', 'سَجْعٌ', 'تَوْرِيَةٌ'], 'الضَّحِكُ ضِدُّ البُكَاءِ. وَيُوحِي بِأَنَّ البِرْكَةَ جَمِيلَةٌ فِي كُلِّ حَالٍ.', 'Laughing is the opposite of weeping. It suggests the pool is lovely in every weather.'),
        Q('اشْرَحِ الصُّورَةَ: «رَوْنَقُ الشَّمْسِ أَحْيَانًا يُضَاحِكُهَا».', 'Explain the image.', ['شَبَّهَ الشَّمْسَ بِإِنْسَانٍ يَضْحَكُ: اسْتِعَارَةٌ مَكْنِيَّةٌ', 'شَبَّهَ الشَّمْسَ بِالفِضَّةِ: تَشْبِيهٌ بَلِيغٌ', 'شَبَّهَ البِرْكَةَ بِالشَّمْسِ: تَشْبِيهٌ تَامٌّ', 'شَبَّهَ الإِنْسَانَ بِالشَّمْسِ: اسْتِعَارَةٌ تَصْرِيحِيَّةٌ'], 'حُذِفَ المُشَبَّهُ بِهِ (الإِنْسَانُ) وَبَقِيَ شَيْءٌ مِنْ صِفَاتِهِ: الضَّحِكُ.', 'The image (a person) is deleted and one of its traits stays: laughing.'),
        Q('مَا مَعْنَى «رُتْبَتِهَا» فِي قَوْلِهِ: «مِنْ فَضْلِ رُتْبَتِهَا»؟', 'What does this word mean here?', ['مَنْزِلَتُهَا وَمَكَانَتُهَا', 'تَرْتِيبُ غُرَفِهَا', 'عُمْقُ مَائِهَا', 'لَوْنُ مَائِهَا'], 'السِّيَاقُ مُقَارَنَةٌ فِي الفَضْلِ: أَوَّلُ وَثَانٍ. فَالمَعْنَى المَنْزِلَةُ.', 'The context compares merit, first and second, so it means rank.')
      ] },

/* ------------------------------------------------------------------ 6 */
    { id: 'u12l6', kind: 'read', title: 'Al-Buhturi: the pool (2)', desc: 'Lines 10 to 18: the fish, the gardens and the caliph’s hand.',
      intro: [
        card('مَا الجَدِيدُ فِي هَذَا الجُزْءِ؟',
          `<ul><li>البَيْتُ ١٠: <b>النُّجُومُ</b> تَنْعَكِسُ عَلَى المَاءِ، دَلِيلٌ عَلَى صَفَائِهِ.</li>
           <li>الأَبْيَاتُ ١١–١٤: <b>السَّمَكُ</b> فِي بِرْكَةٍ وَاسِعَةٍ، وَصُورَةُ دُلْفِينٍ.</li>
           <li>البَيْتُ ١٥ وَالبَيْتُ ١٨: <b>البَسَاتِينُ</b> وَالرِّيَاضُ حَوْلَهَا.</li>
           <li>البَيْتَانِ ١٦ وَ١٧: <b>مَدْحُ الخَلِيفَةِ</b>، فَهُوَ مِثْلُ البِرْكَةِ فِي العَطَاءِ.</li></ul>`,
          'What is new in this part?', `<ul><li>Line 10: the <b>stars</b> reflected in the water show how clear it is.</li><li>Lines 11 to 14: the <b>fish</b> in a wide pool, and the figure of a dolphin.</li><li>Lines 15 and 18: the <b>gardens</b> around it.</li><li>Lines 16 and 17: <b>praise of the caliph</b>, who gives as the pool does.</li></ul>`),
        card('سُؤَالُ «اسْتَخْرِجِ البَيْتَ الدَّالَّ عَلَى …»',
          `<p>يُعْطِيكَ الكِتَابُ مَعْنًى بِلُغَةٍ سَهْلَةٍ، وَيَطْلُبُ البَيْتَ. لَا تَبْحَثْ عَنِ الكَلِمَةِ نَفْسِهَا، بَلْ عَنْ <b>كَلِمَةٍ مِنْ عَائِلَتِهَا</b>:</p>
           <ul><li>«غَيْرَةُ النَّهْرِ» ← دِجْلَةُ، الغَيْرَى</li><li>«زَعَانِفُ السَّمَكِ» ← مُجَنَّحَةٌ</li><li>«اتِّسَاعُ البِرْكَةِ» ← قَاصِيهَا وَدَانِيهَا</li><li>«الأَلْوَانُ» ← رِيشُ الطَّوَاوِيسِ</li></ul>`,
          'The question “find the line that shows …”', `<p>The book gives a meaning in easy words and asks for the line. Do not look for the same word; look for <b>a word from its family</b>:</p><ul><li>“the river’s jealousy”: دجلة، الغيرى</li><li>“the fins of the fish”: مجنّحة (winged)</li><li>“how wide the pool is”: قاصيها ودانيها (its far and near)</li><li>“the colours”: ريش الطواويس (peacock feathers)</li></ul>`)
      ],
      text: { title: 'البِرْكَةُ (٢)', poem: true, full: true, by: 'البُحْتُرِيُّ', lines: [
        ['إِذَا النُّجُومُ تَرَاءَتْ فِي جَوَانِبِهَا ... لَيْلًا حَسِبْتَ سَمَاءً رُكِّبَتْ فِيهَا', 'When the stars appear along its sides at night, you would think a sky had been set in it.'],
        ['لَا يَبْلُغُ السَّمَكُ المَحْصُورُ غَايَتَهَا ... لِبُعْدِ مَا بَيْنَ قَاصِيهَا وَدَانِيهَا', 'The fish kept in it never reach its end, so far apart are its far and near sides.'],
        ['يَعُمْنَ فِيهَا بِأَوْسَاطٍ مُجَنَّحَةٍ ... كَالطَّيْرِ تَنْفُضُ فِي جَوٍّ خَوَافِيهَا', 'They swim in it with winged middles, like birds shaking their hidden feathers in the air.'],
        ['لَهُنَّ صَحْنٌ رَحِيبٌ فِي أَسَافِلِهَا ... إِذَا انْحَطَطْنَ وَبَهْوٌ فِي أَعَالِيهَا', 'They have a wide court in its depths when they go down, and a hall in its heights.'],
        ['صُورٌ إِلَى صُورَةِ الدُّلْفِينِ يُؤْنِسُهَا ... مِنْهُ انْزِوَاءٌ بِعَيْنَيْهِ يُوَازِيهَا', 'They lean towards the figure of the dolphin; a sidelong look of its eyes keeps them company.'],
        ['تَغْنَى بَسَاتِينُهَا القُصْوَى بِرُؤْيَتِهَا ... عَنِ السَّحَائِبِ مُنْحَلًّا عَزَالِيهَا', 'Its farthest gardens, seeing it, have no need of clouds pouring down their rain.'],
        ['كَأَنَّهَا حِينَ لَجَّتْ فِي تَدَفُّقِهَا ... يَدُ الخَلِيفَةِ لَمَّا سَالَ وَادِيهَا', 'When it keeps on pouring, it is like the caliph’s hand when its valley flows.'],
        ['وَزَادَهَا زِينَةً مِنْ بَعْدِ زِينَتِهَا ... أَنَّ اسْمَهُ حِينَ يُدْعَى مِنْ أَسَامِيهَا', 'And what adds beauty to its beauty is that his name is one of its names.'],
        ['مَحْفُوفَةٌ بِرِيَاضٍ لَا تَزَالُ تَرَى ... رِيشَ الطَّوَاوِيسِ تَحْكِيهِ وَيَحْكِيهَا', 'It is ringed by gardens in which you always see peacock feathers: the gardens look like them, and they look like the gardens.']
      ] },
      v: ['تَرَاءَتْ|taraaʾat|appeared', 'غَايَة|ghaaya|the end, the limit', 'مُجَنَّحَة|mujannaḥa|winged', 'رَحِيب|raḥiib|wide', 'السَّحَائِب|as-saḥaaʾib|clouds', 'تَدَفُّق|tadaffuq|pouring, strong flow', 'مَحْفُوفَة|maḥfuufa|surrounded, ringed', 'رِيَاض|riyaaḍ|gardens'],
      q: [
        Q('عَلَامَ يَدُلُّ ظُهُورُ النُّجُومِ فِي جَوَانِبِ البِرْكَةِ؟', 'What does the appearance of stars in the pool show?', ['صَفَاءُ المَاءِ', 'عُمْقُ المَاءِ', 'بُرُودَةُ المَاءِ', 'قِلَّةُ المَاءِ'], 'المَاءُ الصَّافِي يَعْكِسُ السَّمَاءَ كَالمِرْآةِ.', 'Clear water reflects the sky like a mirror.'),
        Q('«لَا يَبْلُغُ السَّمَكُ المَحْصُورُ غَايَتَهَا» كِنَايَةٌ عَنْ…', 'This line hints at…', ['اتِّسَاعِ البِرْكَةِ', 'ضَعْفِ السَّمَكِ', 'قِلَّةِ السَّمَكِ', 'بُرُودَةِ المَاءِ'], 'لَا يَصِلُ السَّمَكُ إِلَى آخِرِهَا لِأَنَّهَا وَاسِعَةٌ جِدًّا.', 'The fish cannot reach its end because it is so wide.'),
        Q('مَا جَمَالُ التَّشْبِيهِ فِي: «يَعُمْنَ فِيهَا بِأَوْسَاطٍ مُجَنَّحَةٍ كَالطَّيْرِ»؟', 'What is beautiful in the simile of line 12?', ['صَوَّرَ السَّمَكَ بِزَعَانِفِهِ كَطَيْرٍ يُحَرِّكُ جَنَاحَيْهِ', 'صَوَّرَ المَاءَ كَالفِضَّةِ', 'صَوَّرَ البِرْكَةَ كَالسَّمَاءِ', 'صَوَّرَ الرِّيحَ كَالخَيْلِ'], '«مُجَنَّحَةٍ» وَ«كَالطَّيْرِ»: يَسْبَحُ السَّمَكُ فِي المَاءِ كَمَا يَطِيرُ الطَّيْرُ فِي الجَوِّ.', '“Winged” and “like birds”: fish swim in water as birds fly in the air.'),
        Q('لِمَاذَا تَسْتَغْنِي بَسَاتِينُ البِرْكَةِ عَنِ السَّحَائِبِ؟', 'Why do the gardens not need the clouds?', ['لِأَنَّ مَاءَ البِرْكَةِ يَكْفِيهَا', 'لِأَنَّ الشِّتَاءَ طَوِيلٌ', 'لِأَنَّ أَشْجَارَهَا يَابِسَةٌ', 'لِأَنَّهَا بَعِيدَةٌ عَنِ القَصْرِ'], '«تَغْنَى … عَنِ السَّحَائِبِ»: تَكْتَفِي بِالبِرْكَةِ فَلَا تَحْتَاجُ إِلَى المَطَرِ.', 'They have enough with the pool and need no rain.'),
        Q('مَا البُعْدُ السِّيَاسِيُّ فِي قَوْلِهِ: «يَدُ الخَلِيفَةِ لَمَّا سَالَ وَادِيهَا»؟', 'What is the political side of this line?', ['مَدْحُ كَرَمِ الخَلِيفَةِ', 'نَقْدُ سِيَاسَةِ الخَلِيفَةِ', 'وَصْفُ حُدُودِ الدَّوْلَةِ', 'الدَّعْوَةُ إِلَى الحَرْبِ'], 'شَبَّهَ تَدَفُّقَ المَاءِ بِعَطَاءِ الخَلِيفَةِ، فَصَارَ الوَصْفُ مَدْحًا.', 'He compares the flow of water to the caliph’s giving, so the description becomes praise.'),
        Q('أَيُّ بَيْتٍ يَدُلُّ عَلَى تَشَابُهِ الرِّيَاضِ وَالطَّوَاوِيسِ المُلَوَّنَةِ؟', 'Which line shows that the gardens and coloured peacocks are alike?', ['مَحْفُوفَةٌ بِرِيَاضٍ لَا تَزَالُ تَرَى', 'وَزَادَهَا زِينَةً مِنْ بَعْدِ زِينَتِهَا', 'لَهُنَّ صَحْنٌ رَحِيبٌ فِي أَسَافِلِهَا', 'إِذَا النُّجُومُ تَرَاءَتْ فِي جَوَانِبِهَا'], 'تَمَامُهُ: «رِيشَ الطَّوَاوِيسِ تَحْكِيهِ وَيَحْكِيهَا»، وَتَحْكِيهِ هُنَا: تُشْبِهُهُ.', 'It ends with “peacock feathers …”; تحكيه here means “resembles”, not “tells”.'),
        Q('مَا مَعْنَى «تَحْكِيهِ» فِي: «رِيشَ الطَّوَاوِيسِ تَحْكِيهِ وَيَحْكِيهَا»؟', 'What does this verb mean in the last line?', ['تُشْبِهُهُ', 'تَرْوِي قِصَّتَهُ', 'تَسْأَلُهُ', 'تُخْفِيهِ'], 'الرِّيَاضُ لَا تَتَكَلَّمُ، فَالمَعْنَى حَسَبَ السِّيَاقِ: تُشْبِهُ الرِّيشَ.', 'Gardens do not speak; from the context it means “resembles”.'),
        Q('مَا العَاطِفَةُ المُسَيْطِرَةُ عَلَى البُحْتُرِيِّ فِي قَصِيدَةِ «البِرْكَةُ»؟', 'Which feeling rules the poem?', ['الإِعْجَابُ وَالِانْبِهَارُ', 'الحُزْنُ وَالأَسَى', 'الغَضَبُ', 'الخَوْفُ'], 'كَثْرَةُ التَّشْبِيهِ وَالمُبَالَغَةِ تَدُلُّ عَلَى انْبِهَارِهِ بِجَمَالِ البِرْكَةِ.', 'So many similes and exaggerations show how dazzled he is.')
      ] },

/* ------------------------------------------------------------------ 7 */
    { id: 'u12l7', kind: 'read', title: 'Reading skill 2: between the lines', desc: 'Feelings, hints and symbols: what the writer means but does not say.',
      intro: [
        card('مَا الِاسْتِنْتَاجُ؟',
          `<p>بَعْضُ الأَجْوِبَةِ مَكْتُوبٌ فِي النَّصِّ، وَبَعْضُهَا <b>خَلْفَ</b> النَّصِّ. الِاسْتِنْتَاجُ أَنْ تَجْمَعَ:</p>
           <p><b>دَلِيلٌ مِنَ النَّصِّ + مَا تَعْرِفُهُ عَنِ الحَيَاةِ = اسْتِنْتَاجٌ</b></p>
           <p>مِثَالٌ: «نَظَرَتْ إِلَى السَّاعَةِ لِلْمَرَّةِ العَاشِرَةِ». لَمْ يَقُلِ الكَاتِبُ إِنَّهَا قَلِقَةٌ، لَكِنَّنَا نَفْهَمُ ذَلِكَ مِنْ تَكْرَارِ النَّظَرِ.</p>`,
          'What is inference?', `<p>Some answers are written in the text and some are <b>behind</b> it. To infer, add up:</p><p><b>a clue from the text + what you know about life = an inference</b></p><p>Example: “She looked at the clock for the tenth time.” The writer did not say she was worried, but the repeated look tells us.</p>`,
          [['«أَغْلَقَ البَابَ بِقُوَّةٍ وَلَمْ يَنْظُرْ إِلَى أَحَدٍ». بِمَ يَشْعُرُ؟ وَمَا الدَّلِيلُ؟', 'يَشْعُرُ بِـ<b>الغَضَبِ</b>، وَالدَّلِيلُ أَنَّهُ أَغْلَقَ البَابَ بِقُوَّةٍ.'],
           ['“He shut the door hard and looked at no one.” How does he feel, and what is the proof?', 'He is <b>angry</b>. The proof: he shut the door hard.']]),
        card('كَيْفَ تَعْرِفُ مَعْنَى كَلِمَةٍ صَعْبَةٍ؟',
          `<ol><li>اقْرَأِ الجُمْلَةَ <b>قَبْلَهَا وَبَعْدَهَا</b>.</li>
           <li>اسْأَلْ: هَلْ مَعْنَاهَا <b>جَمِيلٌ أَمْ حَزِينٌ</b>؟</li>
           <li>ابْحَثْ عَنِ <b>الجَذْرِ</b>: مُقْفِرٌ مِنْ (ق ف ر)، وَالقَفْرُ الأَرْضُ الخَالِيَةُ.</li>
           <li>ضَعْ كُلَّ اخْتِيَارٍ <b>مَكَانَ الكَلِمَةِ</b>، وَاخْتَرْ مَا لَا يُفْسِدُ الجُمْلَةَ.</li></ol>`,
          'How do you guess a hard word?', `<ol><li>Read the sentence <b>before and after</b> it.</li><li>Ask: is the meaning <b>happy or sad</b>?</li><li>Look for the <b>root</b>: مقفر is from ق ف ر, and قفر is empty land.</li><li>Put each choice <b>in its place</b> and keep the one that fits.</li></ol>`),
        card('الرَّمْزُ',
          `<p>قَدْ يَتَكَرَّرُ <b>شَيْءٌ</b> فِي القِصَّةِ: كُرْسِيٌّ، مِفْتَاحٌ، نَافِذَةٌ. إِذَا اهْتَمَّ بِهِ الكَاتِبُ كَثِيرًا فَهُوَ غَالِبًا <b>رَمْزٌ</b>، أَيْ يَدُلُّ عَلَى مَعْنًى أَكْبَرَ مِنْهُ.</p>
           <p>اقْرَأِ القِصَّةَ الآنَ، وَاسْأَلْ نَفْسَكَ: مَاذَا يَعْنِي الكُرْسِيُّ لِلْحَفِيدَةِ؟</p>`,
          'Symbols', `<p>An <b>object</b> may keep coming back in a story: a chair, a key, a window. If the writer cares about it that much, it is probably a <b>symbol</b>: it stands for something bigger.</p><p>Now read the story and ask yourself: what does the chair mean to the granddaughter?</p>`)
      ],
      text: { title: 'كُرْسِيٌّ عِنْدَ النَّافِذَةِ', lines: [
        ['لَمْ يَجْلِسْ أَحَدٌ عَلَى كُرْسِيِّ جَدِّي مُنْذُ الشِّتَاءِ.', 'No one has sat on my grandfather’s chair since winter.'],
        ['كُنَّا نَمُرُّ بِهِ كَمَا نَمُرُّ بِنَائِمٍ، نُخَفِّفُ خُطَانَا وَنَخْفِضُ أَصْوَاتَنَا.', 'We passed it as we pass someone asleep, softening our steps and lowering our voices.'],
        ['قَالَتْ أُمِّي ذَاتَ صَبَاحٍ وَهِيَ تَمْسَحُ الغُبَارَ عَنْهُ: «عَلَيْنَا أَنْ نُعْطِيَهُ لِمَنْ يَحْتَاجُ إِلَيْهِ».', 'One morning my mother said, wiping the dust off it: “We should give it to someone who needs it.”'],
        ['مَسَحَتِ الذِّرَاعَ اليُمْنَى مَرَّتَيْنِ، ثُمَّ عَادَتْ فَمَسَحَتْهَا ثَالِثَةً، مَعَ أَنَّهَا كَانَتْ تَلْمَعُ.', 'She wiped the right arm twice, then went back and wiped it a third time, although it was shining.'],
        ['لَمْ أَقُلْ شَيْئًا. نَظَرْتُ إِلَى الحَدِيقَةِ الَّتِي كَانَ يُرَاقِبُهَا، فَوَجَدْتُهَا مُقْفِرَةً، لَا طَيْرَ فِيهَا وَلَا زَهْرَ.', 'I said nothing. I looked at the garden he used to watch and found it desolate, with no bird and no flower.'],
        ['فِي المَسَاءِ جَاءَ الرَّجُلُ لِيَأْخُذَ الكُرْسِيَّ، فَسَأَلَتْهُ أُمِّي عَنْ بَيْتِهِ، وَعَنْ نَوَافِذِهِ، وَعَنْ أَيِّهَا يَرَى الشَّمْسَ.', 'In the evening the man came to take the chair, and my mother asked him about his house, his windows, and which of them saw the sun.'],
        ['ابْتَسَمَ الرَّجُلُ وَقَالَ: «سَيَجْلِسُ أَبِي عِنْدَ نَافِذَةٍ تُطِلُّ عَلَى شَجَرَةِ لَيْمُونٍ».', 'The man smiled and said: “My father will sit at a window that looks out on a lemon tree.”'],
        ['عِنْدَهَا فَقَطْ أَرْخَتْ أُمِّي يَدَهَا عَنِ الكُرْسِيِّ.', 'Only then did my mother loosen her hand from the chair.'],
        ['وَفِي الصَّبَاحِ كَانَ مَكَانُهُ فَارِغًا، وَعَلَى الأَرْضِ أَرْبَعُ دَوَائِرَ صَغِيرَةٍ لَمْ يَمْسَحْهَا أَحَدٌ.', 'In the morning its place was empty, and on the floor were four small circles that no one wiped away.']
      ] },
      v: ['غُبَار|ghubaar|dust', 'خَفَضَ|khafaḍa|lowered', 'يَلْمَعُ|yalmaʿu|shines', 'مُقْفِر|muqfir|desolate, empty', 'يُطِلُّ عَلَى|yuṭillu ʿalaa|looks out on', 'أَرْخَى|arkhaa|loosened, let go'],
      q: [
        Q('مَاذَا نَسْتَنْتِجُ عَنِ الجَدِّ فِي قِصَّةِ «كُرْسِيٌّ عِنْدَ النَّافِذَةِ»؟', 'What do we infer about the grandfather?', ['أَنَّهُ تُوُفِّيَ فِي الشِّتَاءِ', 'أَنَّهُ سَافَرَ لِلْعِلَاجِ', 'أَنَّهُ نَائِمٌ فِي غُرْفَتِهِ', 'أَنَّهُ بَاعَ الكُرْسِيَّ'], 'لَمْ يَقُلِ النَّصُّ ذَلِكَ صَرَاحَةً، لَكِنْ: لَمْ يَجْلِسْ أَحَدٌ مُنْذُ الشِّتَاءِ، وَتُعْطِي الأُمُّ كُرْسِيَّهُ.', 'The text does not say it openly, but no one has sat there since winter and his chair is given away.'),
        Q('بِمَ يُوحِي مَسْحُ الأُمِّ لِلذِّرَاعِ ثَلَاثَ مَرَّاتٍ وَهِيَ تَلْمَعُ؟', 'What does wiping the shining arm three times suggest?', ['أَنَّهَا مُتَعَلِّقَةٌ بِالكُرْسِيِّ وَلَا تُرِيدُ فِرَاقَهُ', 'أَنَّ الكُرْسِيَّ شَدِيدُ الِاتِّسَاخِ', 'أَنَّهَا نَسِيَتْ أَنَّهَا مَسَحَتْهُ', 'أَنَّهَا تُحِبُّ التَّنْظِيفَ'], 'كَانَتْ تَلْمَعُ، فَلَا حَاجَةَ إِلَى المَسْحِ. هِيَ تُوَدِّعُهُ.', 'It was already shining, so no wiping was needed. She is saying goodbye.'),
        Q('عَلِّلْ: سَأَلَتِ الأُمُّ الرَّجُلَ عَنْ نَوَافِذِ بَيْتِهِ.', 'Give the reason: she asked the man about his windows.', ['لِتَطْمَئِنَّ إِلَى أَنَّ الكُرْسِيَّ سَيَبْقَى فِي مَكَانٍ يُشْبِهُ مَكَانَهُ', 'لِأَنَّهَا تُرِيدُ شِرَاءَ البَيْتِ', 'لِأَنَّ الكُرْسِيَّ كَبِيرٌ', 'لِأَنَّهَا تَعْمَلُ فِي صُنْعِ النَّوَافِذِ'], 'عُنْوَانُ القِصَّةِ «كُرْسِيٌّ عِنْدَ النَّافِذَةِ»: كَانَ الجَدُّ يُرَاقِبُ الحَدِيقَةَ.', 'The title is “a chair at the window”: the grandfather used to watch the garden.'),
        Q('مَا مَعْنَى «مُقْفِرَةً» مِنْ سِيَاقِ القِصَّةِ؟', 'What does this word mean from the context?', ['خَالِيَةً', 'مُزْهِرَةً', 'بَعِيدَةً', 'وَاسِعَةً'], 'شَرَحَهَا الكَاتِبُ بَعْدَهَا: «لَا طَيْرَ فِيهَا وَلَا زَهْرَ».', 'The writer explains it right after: no bird and no flower.'),
        Q('إِلَامَ يَرْمُزُ كُرْسِيُّ الجَدِّ فِي القِصَّةِ؟', 'What does the chair stand for?', ['حُضُورُ الجَدِّ وَذِكْرَاهُ', 'الغِنَى وَالمَالُ', 'السُّلْطَةُ', 'التَّعَبُ'], 'يُعَامِلُونَهُ كَأَنَّهُ الجَدُّ نَفْسُهُ: «كَمَا نَمُرُّ بِنَائِمٍ».', 'They treat it as if it were him: “as we pass someone asleep”.'),
        Q('مَا دَلَالَةُ كَلِمَةِ «فَقَطْ» فِي قَوْلِهَا: «عِنْدَهَا فَقَطْ أَرْخَتْ أُمِّي يَدَهَا»؟', 'What does the word “only” show here?', ['أَنَّ الأُمَّ لَمْ تَقْبَلْ حَتَّى اطْمَأَنَّتْ', 'أَنَّ الأُمَّ كَانَتْ وَحْدَهَا', 'أَنَّ الكُرْسِيَّ خَفِيفٌ', 'أَنَّ الرَّجُلَ تَأَخَّرَ'], 'لَمْ تَتْرُكِ الكُرْسِيَّ إِلَّا بَعْدَ أَنْ سَمِعَتْ عَنِ النَّافِذَةِ وَالشَّجَرَةِ.', 'She let go only after hearing about the window and the tree.'),
        Q('بِمَ تُوحِي الدَّوَائِرُ الأَرْبَعُ الَّتِي لَمْ يَمْسَحْهَا أَحَدٌ؟', 'What do the four circles no one wiped suggest?', ['أَنَّ أَثَرَ الجَدِّ بَاقٍ وَالأُسْرَةُ تُرِيدُ بَقَاءَهُ', 'أَنَّ البَيْتَ مُهْمَلٌ', 'أَنَّ الأُسْرَةَ كَسُولَةٌ', 'أَنَّ الأَرْضَ قَدِيمَةٌ'], 'الأُمُّ مَسَحَتِ الغُبَارَ مِنْ قَبْلُ، فَتَرْكُ الدَّوَائِرِ مَقْصُودٌ.', 'The mother cleaned the dust before, so leaving the circles is on purpose.'),
        Q('مَنِ الرَّاوِي فِي قِصَّةِ «كُرْسِيٌّ عِنْدَ النَّافِذَةِ»؟', 'Who tells this story?', ['شَخْصِيَّةٌ دَاخِلَ القِصَّةِ', 'رَاوٍ خَارِجَ القِصَّةِ', 'الرَّجُلُ الَّذِي أَخَذَ الكُرْسِيَّ', 'الجَدُّ'], 'يَقُولُ: جَدِّي، أُمِّي، نَظَرْتُ. فَهُوَ رَاوٍ دَاخِلِيٌّ يَرْوِي بِضَمِيرِ المُتَكَلِّمِ.', '“My grandfather, my mother, I looked”: an inside narrator speaking as “I”.')
      ],
      write: { title: 'Infer and prove', task: 'Answer in 3 or 4 sentences: كَيْفَ كَانَتْ مَشَاعِرُ الأُمِّ وَهِيَ تُعْطِي الكُرْسِيَّ؟ اسْتَخْدِمْ دَلِيلَيْنِ مِنَ القِصَّةِ.',
        hints: [['كَانَتِ الأُمُّ تَشْعُرُ بِـ …', 'the mother felt …'], ['وَالدَّلِيلُ عَلَى ذَلِكَ أَنَّهَا …', 'the proof is that she …'], ['كَمَا أَنَّهَا …', 'also, she …'], ['وَهَذَا يُوحِي بِـ …', 'and this suggests …']],
        check: ['I named a feeling', 'I gave two clues from the story', 'I explained what each clue suggests', 'I did not retell the whole story'],
        model: 'كَانَتِ الأُمُّ تَشْعُرُ بِالحُزْنِ وَالتَّرَدُّدِ، فَهِيَ تُرِيدُ أَنْ تَنْفَعَ المُحْتَاجَ لَكِنَّهَا مُتَعَلِّقَةٌ بِذِكْرَى الجَدِّ. وَالدَّلِيلُ عَلَى ذَلِكَ أَنَّهَا مَسَحَتْ ذِرَاعَ الكُرْسِيِّ ثَلَاثَ مَرَّاتٍ وَهِيَ تَلْمَعُ. كَمَا أَنَّهَا لَمْ تُرْخِ يَدَهَا حَتَّى عَرَفَتْ أَنَّهُ سَيُوضَعُ عِنْدَ نَافِذَةٍ، وَهَذَا يُوحِي بِأَنَّهَا تُرِيدُ لَهُ مَكَانًا يُشْبِهُ مَكَانَهُ.',
        modelEn: 'The mother felt sad and hesitant: she wanted to help someone in need, but she was attached to the grandfather’s memory. The proof is that she wiped the arm of the chair three times while it was shining. Also, she did not let go until she knew it would stand by a window, which suggests she wanted a place for it like its own.' } },

/* ------------------------------------------------------------------ 8 */
    { id: 'u12l8', kind: 'read', title: 'Story: “An exclamation mark”', desc: 'Book pages 69 to 79 by Fatima Al Kaabi: character, narrator and flashback. Read the full story in your book.',
      intro: [
        card('أَدَوَاتُ القِصَّةِ القَصِيرَةِ',
          `<ul><li><b>الشَّخْصِيَّةُ:</b> مَنْ تَدُورُ حَوْلَهُ الأَحْدَاثُ. نَعْرِفُهَا مِنْ كَلَامِهَا وَأَفْعَالِهَا وَأَفْكَارِهَا.</li>
           <li><b>الرَّاوِي الدَّاخِلِيُّ:</b> شَخْصِيَّةٌ فِي القِصَّةِ تَقُولُ «أَنَا». نَسْمَعُ مَشَاعِرَهَا مِنْ قُرْبٍ.</li>
           <li><b>الرَّاوِي الخَارِجِيُّ:</b> يَحْكِي مِنْ بَعِيدٍ: «هُوَ، هِيَ».</li>
           <li><b>الِاسْتِرْجَاعُ:</b> تَتْرُكُ القِصَّةُ الحَاضِرَ وَتَعُودُ إِلَى المَاضِي، لِنَفْهَمَ سَبَبَ مَا نَرَاهُ الآنَ.</li>
           <li><b>الحِوَارُ:</b> خَارِجِيٌّ بَيْنَ شَخْصَيْنِ، أَوْ دَاخِلِيٌّ مَعَ النَّفْسِ.</li></ul>`,
          'Tools of the short story', `<ul><li><b>Character</b> الشخصية: who the events turn around. We know them by their words, actions and thoughts.</li><li><b>Inside narrator</b> الراوي الداخلي: a character who says “I”. We hear the feelings up close.</li><li><b>Outside narrator</b> الراوي الخارجي: tells it from a distance, “he, she”.</li><li><b>Flashback</b> الاسترجاع: the story leaves the present and goes back to the past to explain what we see now.</li><li><b>Dialogue</b> الحوار: outer between two people, or inner with oneself.</li></ul>`)
      ],
      text: { title: 'مُلَخَّصُ قِصَّةِ «عَلَامَةُ تَعَجُّبٍ»', by: 'القِصَّةُ لِفَاطِمَةَ الكَعْبِيِّ، وَالمُلَخَّصُ بِأُسْلُوبِنَا', lines: [
        ['تَنْتَظِرُ امْرَأَةٌ حَامِلٌ دَوْرَهَا عِنْدَ صَيْدَلِيَّةِ المُسْتَشْفَى، وَهِيَ وَحْدَهَا.', 'A pregnant woman waits for her turn at the hospital pharmacy, alone.'],
        ['الوَقْتُ بَطِيءٌ عَلَيْهَا، وَالتَّعَبُ شَدِيدٌ.', 'Time drags for her and she is very tired.'],
        ['تَجْلِسُ بِجَانِبِهَا عَجُوزٌ كَثِيرَةُ الشَّكْوَى وَالأَسْئِلَةِ، فَيَزِيدُ ضِيقُهَا.', 'An old woman full of complaints and questions sits beside her, and her distress grows.'],
        ['تَرَى الرِّجَالَ يُرَافِقُونَ زَوْجَاتِهِمْ، فَتَتَمَنَّى لَوْ كَانَ زَوْجُهَا مَعَهَا.', 'She sees men accompanying their wives and wishes her husband were with her.'],
        ['ثُمَّ تَعُودُ بِذَاكِرَتِهَا إِلَى حِوَارٍ قَصِيرٍ: طَلَبَتْ مِنْهُ أَنْ يُرَافِقَهَا، فَلَمْ يَرْفَعْ عَيْنَيْهِ عَنْ صَحِيفَتِهِ.', 'Then her memory returns to a short talk: she had asked him to come, and he did not raise his eyes from his newspaper.'],
        ['اعْتَذَرَ بِضِيقِ الوَقْتِ، وَذَكَّرَهَا بِأَنَّ لَدَيْهَا سَائِقًا.', 'He gave lack of time as his excuse and reminded her that she had a driver.'],
        ['وَفِي النِّهَايَةِ تُشِيرُ العَجُوزُ إِلَى زَوْجَيْنِ يَسِيرَانِ مَعًا، فَتَشْعُرُ المَرْأَةُ بِالغَيْرَةِ وَتَتَنَهَّدُ طَوِيلًا.', 'At the end the old woman points at a couple walking together, and the woman feels jealous and gives a long sigh.']
      ] },
      v: ['حَامِل|ḥaamil|pregnant', 'يُرَافِقُ|yuraafiqu|goes along with', 'ضِيق|ḍiiq|distress; tightness', 'إِقْصَاء|iqṣaaʾ|pushing away, keeping out', 'تَبَرَّمَ|tabarrama|grumbled, was fed up', 'لَاذِع|laadhiʿ|biting, sharp (words)', 'حَفْنَة|ḥafna|a handful', 'يَتَنَهَّدُ|yatanahhadu|sighs'],
      q: [
        Q('مَا المُشْكِلَةُ الأَسَاسِيَّةُ لِلْمَرْأَةِ فِي قِصَّةِ «عَلَامَةُ تَعَجُّبٍ»؟', 'What is the woman’s main problem?', ['وَحْدَتُهَا وَإِهْمَالُ زَوْجِهَا لَهَا', 'غَلَاءُ الدَّوَاءِ', 'نِظَامُ الأَرْقَامِ الجَدِيدُ', 'مَرَضُ العَجُوزِ'], 'التَّعَبُ وَالِانْتِظَارُ فِي الظَّاهِرِ، لَكِنَّ الأَلَمَ الحَقِيقِيَّ غِيَابُ الزَّوْجِ.', 'Tiredness and waiting are on the surface; the real pain is the absent husband.'),
        Q('أَيْنَ جَاءَ الِاسْتِرْجَاعُ فِي قِصَّةِ «عَلَامَةُ تَعَجُّبٍ»؟', 'Where does the writer use a flashback?', ['عِنْدَ تَذَكُّرِ الحِوَارِ مَعَ الزَّوْجِ', 'عِنْدَ وَصْفِ الصَّيْدَلِيَّةِ', 'عِنْدَ جُلُوسِ العَجُوزِ', 'عِنْدَ ظُهُورِ الرَّقْمِ'], 'تَرَكَتِ القِصَّةُ المُسْتَشْفَى وَعَادَتْ إِلَى حِوَارٍ حَدَثَ قَبْلَ ذَلِكَ.', 'The story leaves the hospital and goes back to an earlier talk.'),
        Q('مَا دَوْرُ الِاسْتِرْجَاعِ فِي قِصَّةِ «عَلَامَةُ تَعَجُّبٍ»؟', 'What does the flashback do in this story?', ['يَكْشِفُ سَبَبَ حُزْنِ المَرْأَةِ', 'يُضْحِكُ القَارِئَ', 'يَصِفُ المَدِينَةَ', 'يُنْهِي القِصَّةَ'], 'نَفْهَمُ مِنَ المَاضِي لِمَاذَا هِيَ وَحْدَهَا الآنَ.', 'The past tells us why she is alone now.'),
        Q('مَا نَوْعُ الرَّاوِي فِي قِصَّةِ «عَلَامَةُ تَعَجُّبٍ»، وَمَا أَثَرُهُ؟', 'What kind of narrator does the story have, and to what effect?', ['دَاخِلِيٌّ يُقَرِّبُ مَشَاعِرَ الشَّخْصِيَّةِ', 'خَارِجِيٌّ يَعْرِفُ كُلَّ شَيْءٍ', 'العَجُوزُ تَحْكِي عَنْ نَفْسِهَا', 'الزَّوْجُ يُدَافِعُ عَنْ نَفْسِهِ'], 'فِي الكِتَابِ تَتَكَلَّمُ المَرْأَةُ بِـ«أَنَا»، فَنَشْعُرُ بِأَلَمِهَا كَأَنَّنَا مَعَهَا.', 'In the book the woman speaks as “I”, so we feel her pain from inside.'),
        Q('فِي القِصَّةِ «كَانَتِ الصَّحِيفَةُ حَائِطًا بَيْنَنَا». بِمَ تُوحِي هَذِهِ الصُّورَةُ؟', 'In the story “the newspaper was a wall between us”. What does this image suggest?', ['غِيَابُ التَّوَاصُلِ بَيْنَ الزَّوْجَيْنِ', 'حُبُّ الزَّوْجِ لِلْقِرَاءَةِ', 'ضِيقُ الغُرْفَةِ', 'كِبَرُ حَجْمِ الصَّحِيفَةِ'], 'الحَائِطُ يَفْصِلُ بَيْنَ شَخْصَيْنِ، فَالصَّحِيفَةُ مَنَعَتِ الكَلَامَ وَالنَّظَرَ.', 'A wall separates two people: the paper blocked both talk and looks.'),
        Q('شُبِّهَ الوَقْتُ فِي القِصَّةِ بِسُلَحْفَاةٍ تَحْبُو بِكَسَلٍ. عَلَامَ يَدُلُّ ذَلِكَ؟', 'Time is compared to a tortoise crawling lazily. What does that show?', ['بُطْءُ الوَقْتِ وَمَلَلُ الِانْتِظَارِ', 'جَمَالُ الحَيَوَانَاتِ', 'سُرْعَةُ مُرُورِ اليَوْمِ', 'صِغَرُ المَكَانِ'], 'السُّلَحْفَاةُ مَشْهُورَةٌ بِالبُطْءِ، فَالوَقْتُ لَا يَمُرُّ عِنْدَ المُتْعَبِ.', 'A tortoise is known for slowness: time does not pass for a tired person.'),
        Q('مَا مُرَادِفُ «تَبَرُّمٌ»؟', 'What is a synonym of this word?', ['ضَجَرٌ', 'فَرَحٌ', 'كَرَمٌ', 'هُدُوءٌ'], 'التَّبَرُّمُ: الضَّجَرُ وَالضِّيقُ مِنْ شَيْءٍ.', 'It means boredom and annoyance with something.'),
        Q('كَيْفَ سَاعَدَتْ شَخْصِيَّةُ العَجُوزِ عَلَى إِظْهَارِ وَحْدَةِ المَرْأَةِ؟', 'How does the old woman help to show the woman’s loneliness?', ['لَفَتَتْ نَظَرَهَا إِلَى زَوْجَيْنِ يَسِيرَانِ مَعًا', 'أَعْطَتْهَا دَوَاءَهَا', 'اتَّصَلَتْ بِزَوْجِهَا', 'رَوَتْ لَهَا قِصَّةً مُضْحِكَةً'], 'حِينَ أَشَارَتْ إِلَى الزَّوْجَيْنِ شَعَرَتِ المَرْأَةُ بِمَا يَنْقُصُهَا.', 'When she points at the couple, the woman feels what is missing.')
      ] },

/* ------------------------------------------------------------------ 9 */
    { id: 'u12l9', kind: 'read', title: 'Story: “Memories and wishes”', desc: 'Book pages 91 to 103 by Muzaffar Al Hajj Muzaffar: description, exaggeration and the sea. Read the full story in your book.',
      intro: [
        card('المُبَالَغَةُ فِي الوَصْفِ',
          `<p>المُبَالَغَةُ أَنْ يُكَبِّرَ الكَاتِبُ الصُّورَةَ لِيَهُزَّ مَشَاعِرَكَ. هِيَ كَالرَّسْمِ الكَارِيكَاتِيرِيِّ: يُضَخِّمُ جُزْءًا لِتَنْتَبِهَ إِلَيْهِ.</p>
           <p>«أَمْوَاجٌ <b>كَالجِبَالِ</b>»: لَا مَوْجَ بِارْتِفَاعِ الجَبَلِ حَقًّا، لَكِنَّ الخَائِفَ يَرَاهُ كَذَلِكَ.</p>
           <div class="tip">إِذَا سُئِلْتَ عَنْ أَثَرِ المُبَالَغَةِ فَقُلْ: تُعَمِّقُ الإِحْسَاسَ بِـ(الخَوْفِ، الخَطَرِ، الحُزْنِ) وَتَجْعَلُ المَشْهَدَ حَيًّا.</div>`,
          'Exaggeration in description', `<p>Exaggeration enlarges the picture to shake your feelings, as a caricature enlarges one part so you notice it.</p><p>“Waves <b>like mountains</b>”: no wave is really as high as a mountain, but a frightened person sees it that way.</p><div class="tip">If asked about its effect, say: it deepens the sense of (fear, danger, sadness) and brings the scene to life.</div>`),
        card('وَظِيفَةُ النَّعْتِ',
          `<p>يَسْأَلُ الكِتَابُ: احْذِفِ النُّعُوتَ، ثُمَّ قُلْ مَاذَا تَغَيَّرَ.</p>
           <p>«هَبَّتِ العَاصِفَةُ» خَبَرٌ عَادِيٌّ. «هَبَّتِ العَاصِفَةُ <b>الحَمْرَاءُ</b>» صُورَةٌ فِيهَا دَمٌ وَخَطَرٌ.</p>
           <p>الجَوَابُ: <b>النَّعْتُ يُحَدِّدُ المَنْعُوتَ وَيُوَضِّحُ الصُّورَةَ وَيُظْهِرُ مَشَاعِرَ الكَاتِبِ. وَبِحَذْفِهِ يَضْعُفُ الوَصْفُ وَالتَّأْثِيرُ.</b></p>`,
          'What an adjective does', `<p>The book asks you to delete the adjectives and say what changed.</p><p>“The storm blew” is plain news. “The <b>red</b> storm blew” is a picture with blood and danger.</p><p>The answer: <b>the adjective makes the noun exact, clears the picture and shows the writer’s feelings. Without it the description and its effect grow weak.</b></p>`)
      ],
      text: { title: 'مُلَخَّصُ قِصَّةِ «ذِكْرَيَاتٌ وَأَمَانِيُّ»', by: 'القِصَّةُ لِمُظَفَّرٍ الحَاجِّ مُظَفَّرٍ (١٩٧١)، وَالمُلَخَّصُ بِأُسْلُوبِنَا', lines: [
        ['يَجْلِسُ الرَّاوِي أَمَامَ البَحْرِ عِنْدَ الغُرُوبِ، فَتَعُودُ إِلَيْهِ ذِكْرَى حَزِينَةٌ.', 'The narrator sits before the sea at sunset, and a sad memory comes back to him.'],
        ['قَبْلَ عَشْرِ سَنَوَاتٍ سَافَرَ مَعَ وَالِدِهِ عَلَى سَفِينَتِهِ التِّجَارِيَّةِ، وَمَعَهُمَا بَحَّارَةٌ مُخْلِصُونَ.', 'Ten years ago he travelled with his father on his trading ship, with loyal sailors.'],
        ['كَانَ البَحْرُ هَادِئًا، وَكَانَ الأَبُ يُحَدِّثُ ابْنَهُ عَنْ أُمْنِيَّتِهِ: أَنْ يَرَاهُ مُتَزَوِّجًا وَلَهُ أَوْلَادٌ.', 'The sea was calm, and the father told his son his wish: to see him married with children.'],
        ['وَكَانَ يَأْكُلُ مَعَ البَحَّارَةِ وَلَا يُمَيِّزُ نَفْسَهُ عَنْهُمْ، فَأَحَبُّوهُ.', 'He ate with the sailors and did not set himself apart, so they loved him.'],
        ['وَفِي فَجْرِ اليَوْمِ الثَّالِثِ هَبَّتْ عَاصِفَةٌ لَمْ يَتَوَقَّعُوهَا، فَانْقَلَبَتِ السَّفِينَةُ وَتَفَرَّقَ مَنْ عَلَيْهَا.', 'At dawn on the third day an unexpected storm blew; the ship overturned and those on it were scattered.'],
        ['تَمَسَّكَ الرَّاوِي بِقِطْعَةٍ مِنَ الحُطَامِ حَتَّى أَنْقَذَهُ صَيَّادٌ.', 'The narrator clung to a piece of wreckage until a fisherman rescued him.'],
        ['نَجَا هُوَ، وَلَمْ يَعُدْ أَبُوهُ، فَصَارَ يَكْرَهُ البَحْرَ عَلَى هُدُوئِهِ.', 'He survived, but his father never returned, and he came to hate the sea for all its calm.'],
        ['تَحَقَّقَتْ أُمْنِيَّةُ الأَبِ، فَلِلرَّاوِي اليَوْمَ أَوْلَادٌ، لَكِنَّ الأَبَ لَيْسَ فِي البَيْتِ لِيَرَاهُمْ.', 'The father’s wish came true: the narrator has children today, but the father is not at home to see them.']
      ] },
      v: ['عُبَاب|ʿubaab|the high waves of the sea', 'أَحْدَقَ بِـ|aḥdaqa bi-|surrounded on all sides', 'عِنَان|ʿinaan|rein, bridle', 'يَشُوبُ|yashuubu|mars, spoils the purity of', 'غِمَار|ghimaar|the depths, the thick of', 'وَشِيكَة|washiika|about to happen, near', 'حُطَام|ḥuṭaam|wreckage', 'أُمْنِيَّة|umniyya|a wish'],
      q: [
        Q('مَا الفِكْرَةُ المِحْوَرِيَّةُ لِقِصَّةِ «ذِكْرَيَاتٌ وَأَمَانِيُّ»؟', 'What is the central idea of the story?', ['أَلَمُ فَقْدِ الأَبِ فِي البَحْرِ وَبَقَاءُ ذِكْرَاهُ', 'تِجَارَةُ السُّفُنِ وَأَرْبَاحُهَا', 'جَمَالُ الغُرُوبِ عَلَى الشَّاطِئِ', 'مَهَارَةُ الصَّيَّادِينَ'], 'الغُرُوبُ وَالتِّجَارَةُ جُزْءَانِ مِنَ القِصَّةِ، أَمَّا الفَقْدُ فَيَبْدَأُ بِهِ النَّصُّ وَيَنْتَهِي.', 'Sunset and trade are parts; loss is where the story begins and ends.'),
        Q('مَا وَظِيفَةُ وَصْفِ الغُرُوبِ فِي بِدَايَةِ «ذِكْرَيَاتٌ وَأَمَانِيُّ»؟', 'What does the sunset at the start do?', ['يُمَهِّدُ لِجَوِّ الحُزْنِ وَالذِّكْرَى', 'يُحَدِّدُ ثَمَنَ السَّفِينَةِ', 'يَشْرَحُ عَمَلَ البَحَّارَةِ', 'يُضْحِكُ القَارِئَ'], 'الغُرُوبُ نِهَايَةُ النَّهَارِ، فَهُوَ يُنَاسِبُ قِصَّةً عَنِ النِّهَايَةِ وَالفَقْدِ.', 'Sunset is the end of the day, which suits a story about endings and loss.'),
        Q('عَلِّلْ: أَحَبَّ البَحَّارَةُ وَالِدَ الرَّاوِي.', 'Give the reason: the sailors loved the narrator’s father.', ['لِأَنَّهُ كَانَ يُسَاوِي نَفْسَهُ بِهِمْ', 'لِأَنَّهُ كَانَ أَغْنَاهُمْ', 'لِأَنَّهُ كَانَ يُخِيفُهُمْ', 'لِأَنَّهُ أَعْطَاهُمُ السَّفِينَةَ'], 'كَانَ يَأْكُلُ مَعَهُمْ وَلَا يُمَيِّزُ نَفْسَهُ، وَهَذَا تَوَاضُعٌ.', 'He ate with them and did not set himself apart: that is humility.'),
        Q('بِمَ تُوحِي كَلِمَةُ «الحَمْرَاءُ» فِي وَصْفِ العَاصِفَةِ؟', 'What does “red” suggest about the storm?', ['الخَطَرُ وَالمَوْتُ', 'الجَمَالُ وَالفَرَحُ', 'الدِّفْءُ', 'الهُدُوءُ'], 'الأَحْمَرُ لَوْنُ الدَّمِ وَالخَطَرِ، وَقَدِ انْتَهَتِ العَاصِفَةُ بِمَوْتِ الأَبِ.', 'Red is the colour of blood and danger, and the storm ended in the father’s death.'),
        Q('«هَبَّتْ مَصْحُوبَةً بِأَمْوَاجٍ كَالجِبَالِ». مَا نَوْعُ الصُّورَةِ وَمَا أَثَرُهَا؟', 'What kind of image is this, and what is its effect?', ['تَشْبِيهٌ يُظْهِرُ ضَخَامَةَ الأَمْوَاجِ وَالخَوْفَ', 'اسْتِعَارَةٌ تُظْهِرُ جَمَالَ الجِبَالِ', 'كِنَايَةٌ عَنِ الكَرَمِ', 'طِبَاقٌ يُظْهِرُ الهُدُوءَ'], 'المُشَبَّهُ الأَمْوَاجُ، وَالمُشَبَّهُ بِهِ الجِبَالُ، وَالأَدَاةُ الكَافُ.', 'Waves are compared to mountains with the word كَـ, so it is a simile.'),
        Q('السَّفِينَةُ «مَرْفُوعَةُ الصَّدْرِ وَالرَّأْسِ». مَا المَعْنَى الخَفِيُّ لِهَذَا الوَصْفِ؟', 'The ship has “its chest and head held high”. What is the hidden meaning?', ['شُعُورُ أَصْحَابِهَا بِالثِّقَةِ وَالأَمَانِ قَبْلَ الكَارِثَةِ', 'كِبَرُ حَجْمِ السَّفِينَةِ', 'سُوءُ صُنْعِ السَّفِينَةِ', 'كَثْرَةُ البَضَائِعِ'], 'أَعْطَى السَّفِينَةَ صِفَةَ إِنْسَانٍ مُتَكَبِّرٍ، ثُمَّ كَسَرَتْهَا العَاصِفَةُ.', 'He gives the ship the pride of a person, and then the storm breaks it.'),
        Q('كَيْفَ تَغَيَّرَتْ عَلَاقَةُ الرَّاوِي بِالبَحْرِ فِي «ذِكْرَيَاتٌ وَأَمَانِيُّ»؟', 'How did the narrator’s relation with the sea change?', ['مِنَ الأُلْفَةِ إِلَى الكُرْهِ', 'مِنَ الكُرْهِ إِلَى الحُبِّ', 'مِنَ الخَوْفِ إِلَى الأُلْفَةِ', 'لَمْ تَتَغَيَّرْ'], 'كَانَ يُسَافِرُ فِيهِ مَعَ أَبِيهِ، ثُمَّ أَخَذَ البَحْرُ أَبَاهُ.', 'He used to sail with his father, then the sea took his father.'),
        Q('مَا المُفَارَقَةُ فِي نِهَايَةِ «ذِكْرَيَاتٌ وَأَمَانِيُّ»؟', 'What is the irony at the end?', ['تَحَقَّقَتْ أُمْنِيَّةُ الأَبِ بَعْدَ مَوْتِهِ', 'عَادَ الأَبُ إِلَى البَيْتِ', 'اشْتَرَى الرَّاوِي سَفِينَةً', 'نَسِيَ الرَّاوِي مَا حَدَثَ'], 'تَمَنَّى الأَبُ أَنْ يَرَى أَحْفَادَهُ، فَجَاؤُوا وَهُوَ غَائِبٌ.', 'He wished to see grandchildren; they came when he was gone.')
      ] },

/* ------------------------------------------------------------------ 10 */
    { id: 'u12l10', kind: 'read', title: 'Article: can AI be a doctor?', desc: 'Book pages 115 to 123: arguments, and how one sentence relates to another. Read the full article in your book.',
      intro: [
        card('العَلَاقَةُ بَيْنَ الجُمَلِ',
          `<p>سُؤَالٌ ثَابِتٌ فِي هَذَا الدَّرْسِ: مَا العَلَاقَةُ بَيْنَ العِبَارَتَيْنِ؟ ابْحَثْ عَنِ <b>الأَدَاةِ</b>:</p>
           <ul><li><b>تَعْلِيلٌ:</b> لِأَنَّ، إِذْ، لِكَيْ. الثَّانِيَةُ سَبَبُ الأُولَى.</li>
           <li><b>نَتِيجَةٌ:</b> لِذَلِكَ، فَـ، وَمِنْ ثَمَّ.</li>
           <li><b>اسْتِدْرَاكٌ:</b> لَكِنَّ، غَيْرَ أَنَّ، إِلَّا أَنَّ. الثَّانِيَةُ تُصَحِّحُ مَا فَهِمْتَهُ.</li>
           <li><b>تَفْصِيلٌ بَعْدَ إِجْمَالٍ:</b> مِنْهَا، مِثْلُ، أَوَّلًا وَثَانِيًا.</li>
           <li><b>تَأْكِيدٌ:</b> الثَّانِيَةُ تُعِيدُ المَعْنَى بِدَلِيلٍ أَقْوَى.</li></ul>`,
          'How sentences relate', `<p>A fixed question in this lesson: what is the relation between the two sentences? Look for the <b>linking word</b>:</p><ul><li><b>Reason</b> تعليل: لأنّ, إذ. The second is the cause of the first.</li><li><b>Result</b> نتيجة: لذلك, فـ.</li><li><b>Correction</b> استدراك: لكنّ, غير أنّ, إلّا أنّ. The second corrects what you understood.</li><li><b>Details after a summary</b> تفصيل بعد إجمال: منها, مثل, أوّلًا.</li><li><b>Confirmation</b> تأكيد: the second repeats the meaning with stronger proof.</li></ul>`,
          [['«الطَّبِيبُ ضَرُورِيٌّ؛ إِذْ إِنَّ المَرِيضَ يَحْتَاجُ إِلَى مَنْ يُطَمْئِنُهُ». مَا العَلَاقَةُ؟', '<b>تَعْلِيلٌ</b>، وَالأَدَاةُ «إِذْ».'], ['“The doctor is necessary, since the patient needs someone to reassure him.” What is the relation?', '<b>Reason</b>; the linking word is إذ.']]),
        card('هَلِ الحُجَّةُ قَوِيَّةٌ؟',
          `<p>«قَيِّمْ حُجَجَ الكَاتِبِ» يَعْنِي: احْكُمْ عَلَيْهَا، وَاذْكُرِ السَّبَبَ.</p>
           <ul><li>حُجَّةٌ <b>قَوِيَّةٌ</b>: مَعَهَا مِثَالٌ أَوْ حَقِيقَةٌ أَوْ سَبَبٌ مَنْطِقِيٌّ.</li>
           <li>حُجَّةٌ <b>ضَعِيفَةٌ</b>: كَلَامٌ عَامٌّ بِلَا دَلِيلٍ، أَوْ مَثَلٌ وَاحِدٌ لَا يَكْفِي.</li></ul>`,
          'Is the argument strong?', `<p>“Evaluate the writer’s arguments” means: judge them and say why.</p><ul><li>A <b>strong</b> argument comes with an example, a fact or a logical reason.</li><li>A <b>weak</b> one is a general claim with no proof, or one example that is not enough.</li></ul>`)
      ],
      text: { title: 'هَلْ يُمْكِنُ أَنْ يَكُونَ الذَّكَاءُ الِاصْطِنَاعِيُّ طَبِيبًا؟ (مُلَخَّصٌ)', by: 'مُلَخَّصٌ بِأُسْلُوبِنَا لِمَقَالِ الكِتَابِ', lines: [
        ['يَجْمَعُ الطَّبِيبُ بَيْنَ العِلْمِ وَالمَهَارَةِ وَالأَخْلَاقِ، فَهَلْ يَأْتِي يَوْمٌ نَسْتَغْنِي فِيهِ عَنْهُ بِالآلَةِ؟', 'A doctor joins knowledge, skill and ethics. Will a day come when a machine makes us do without them?'],
        ['بَدَأَ الطِّبُّ قَدِيمًا بِالخِبْرَةِ وَالظَّنِّ وَالأَعْشَابِ، ثُمَّ صَارَ عِلْمًا يَقُومُ عَلَى المُلَاحَظَةِ وَالتَّجْرِبَةِ.', 'Medicine began long ago with experience, guesswork and herbs, then became a science based on observation and experiment.'],
        ['وَكَانَ لِعُلَمَاءِ الحَضَارَةِ الإِسْلَامِيَّةِ، كَالرَّازِيِّ وَابْنِ سِينَا وَالزَّهْرَاوِيِّ، دَوْرٌ كَبِيرٌ فِي تَنْظِيمِهِ.', 'Scholars of Islamic civilisation such as al-Razi, Ibn Sina and al-Zahrawi had a great part in organising it.'],
        ['وَاليَوْمَ يُحَلِّلُ الذَّكَاءُ الِاصْطِنَاعِيُّ البَيَانَاتِ بِسُرْعَةٍ، وَيَقْرَأُ الصُّوَرَ الشُّعَاعِيَّةَ، وَيُسَاعِدُ عَلَى كَشْفِ بَعْضِ الأَمْرَاضِ مُبَكِّرًا.', 'Today AI analyses data quickly, reads scans and helps detect some diseases early.'],
        ['لَكِنَّهُ يَبْقَى أَدَاةً مُسَاعِدَةً؛ فَهُوَ لَا يَفْحَصُ المَرِيضَ بِحَوَاسِّهِ، وَلَا يَتَحَمَّلُ مَسْؤُولِيَّةَ الخَطَأِ.', 'But it remains a helping tool: it does not examine the patient with senses, nor carry responsibility for a mistake.'],
        ['ثُمَّ إِنَّ الشِّفَاءَ يَبْدَأُ كَثِيرًا مِنَ الطُّمَأْنِينَةِ، وَالآلَةُ لَا تُصْغِي إِلَى خَوْفِ المَرِيضِ وَقَلَقِهِ.', 'Besides, healing often starts from reassurance, and a machine does not listen to a patient’s fear and worry.'],
        ['لِذَلِكَ سَيَعْمَلُ الِاثْنَانِ جَنْبًا إِلَى جَنْبٍ: سُرْعَةُ الآلَةِ فِي خِدْمَةِ ضَمِيرِ الإِنْسَانِ.', 'So the two will work side by side: the speed of the machine in the service of a human conscience.']
      ] },
      v: ['تَشْخِيص|tashkhiiṣ|diagnosis', 'بَيَانَات|bayaanaat|data', 'خُوَارِزْمِيَّة|khuwaarizmiyya|algorithm', 'بِيمَارِسْتَان|biimaaristaan|an old Islamic hospital', 'اخْتِزَال|ikhtizaal|reducing, cutting down', 'حَوَاسّ|ḥawaass|the senses', 'طُمَأْنِينَة|ṭumaʾniina|calm, reassurance', 'ضَمِير|ḍamiir|conscience'],
      q: [
        Q('مَا الفِكْرَةُ المِحْوَرِيَّةُ لِمَقَالِ «هَلْ يُمْكِنُ أَنْ يَكُونَ الذَّكَاءُ الِاصْطِنَاعِيُّ طَبِيبًا؟»', 'What is the central idea of the article?', ['حُدُودُ الذَّكَاءِ الِاصْطِنَاعِيِّ مُقَارَنَةً بِالطَّبِيبِ', 'تَطَوُّرُ الطِّبِّ عَبْرَ التَّارِيخِ', 'حَيَاةُ ابْنِ سِينَا', 'أَسْعَارُ الأَجْهِزَةِ الطِّبِّيَّةِ'], 'تَارِيخُ الطِّبِّ تَمْهِيدٌ فَقَطْ. السُّؤَالُ فِي العُنْوَانِ هُوَ المِحْوَرُ.', 'The history is only an introduction. The question in the title is the centre.'),
        Q('مَا وَظِيفَةُ الحَدِيثِ عَنْ تَارِيخِ الطِّبِّ فِي مَقَالِ الذَّكَاءِ الِاصْطِنَاعِيِّ؟', 'What does the history paragraph do in the article?', ['تَمْهِيدٌ لِلْفِكْرَةِ وَدَعْمٌ لَهَا', 'تَغْيِيرٌ لِلْمَوْضُوعِ', 'خَاتِمَةٌ لِلنَّصِّ', 'رَدٌّ عَلَى سُؤَالِ القَارِئِ'], 'تُبَيِّنُ أَنَّ جَوْهَرَ الطِّبِّ إِنْسَانِيٌّ مُنْذُ القِدَمِ، ثُمَّ تَنْتَقِلُ إِلَى الآلَةِ.', 'It shows that the heart of medicine has always been human, then moves on to the machine.'),
        Q('«يُحَلِّلُ البَيَانَاتِ بِسُرْعَةٍ» وَ«لَكِنَّهُ لَا يَفْحَصُ المَرِيضَ بِحَوَاسِّهِ». مَا العَلَاقَةُ؟', 'What is the relation between these two sentences?', ['اسْتِدْرَاكٌ', 'تَعْلِيلٌ', 'نَتِيجَةٌ', 'تَفْصِيلٌ بَعْدَ إِجْمَالٍ'], 'الأَدَاةُ «لَكِنَّ»: ذَكَرَ مِيزَةً ثُمَّ بَيَّنَ حَدَّهَا.', 'The linking word is “but”: he gives a strength, then its limit.'),
        Q('«هُنَاكَ عَوَائِقُ كَثِيرَةٌ» وَ«مِنْهَا الثِّقَةُ وَالمَسْؤُولِيَّةُ». مَا العَلَاقَةُ؟', 'What is the relation between these two sentences?', ['تَفْصِيلٌ بَعْدَ إِجْمَالٍ', 'اسْتِدْرَاكٌ', 'تَضَادٌّ', 'تَعْلِيلٌ'], '«عَوَائِقُ» كَلَامٌ عَامٌّ، ثُمَّ جَاءَتْ «مِنْهَا» بِالتَّفْصِيلِ.', '“Obstacles” is general; “among them” brings the details.'),
        Q('مَا مَعْنَى «اخْتِزَالُهَا» فِي: «لَا يُمْكِنُ اخْتِزَالُهَا فِي خُوَارِزْمِيَّةٍ»؟', 'What does this word mean in the sentence?', ['تَقْلِيلُهَا وَحَصْرُهَا', 'شَرْحُهَا', 'تَكْرَارُهَا', 'شِرَاؤُهَا'], 'المَعْنَى: مَشَاعِرُ الإِنْسَانِ أَوْسَعُ مِنْ أَنْ تُحْصَرَ فِي بَرْنَامَجٍ.', 'Human feelings are too wide to be squeezed into a program.'),
        Q('مَاذَا تَعْنِي عِبَارَةُ «يُقِرُّ بِحُدُودِهِ»؟', 'What does this phrase mean?', ['يَعْتَرِفُ بِأَنَّهُ لَا يَسْتَطِيعُ كُلَّ شَيْءٍ', 'يَرْسُمُ خَرِيطَةً', 'يَرْفُضُ العَمَلَ', 'يَتَفَوَّقُ عَلَى الجَمِيعِ'], 'أَقَرَّ: اعْتَرَفَ. وَحُدُودُهُ: مَا لَا يَقْدِرُ عَلَيْهِ.', 'أقرّ means admitted; “its limits” are what it cannot do.'),
        Q('مَا الفَرْقُ الجَوْهَرِيُّ بَيْنَ الطَّبِيبِ وَالآلَةِ عِنْدَ الكَاتِبِ؟', 'For the writer, what is the essential difference between doctor and machine?', ['المَسْؤُولِيَّةُ الإِنْسَانِيَّةُ', 'السُّرْعَةُ', 'حَجْمُ البَيَانَاتِ', 'اسْتِخْدَامُ الأَجْهِزَةِ'], 'السُّرْعَةُ وَالبَيَانَاتُ مِيزَتَانِ لِلآلَةِ، أَمَّا المَسْؤُولِيَّةُ وَالرَّحْمَةُ فَلِلْإِنْسَانِ.', 'Speed and data favour the machine; responsibility and mercy belong to people.'),
        Q('مَا مَوْقِفُ الكَاتِبِ مِنَ الذَّكَاءِ الِاصْطِنَاعِيِّ فِي الطِّبِّ؟', 'What is the writer’s position on AI in medicine?', ['يَقْبَلُهُ مُسَاعِدًا لِلطَّبِيبِ لَا بَدِيلًا عَنْهُ', 'يَرْفُضُهُ تَمَامًا', 'يَرَاهُ أَفْضَلَ مِنَ الطَّبِيبِ', 'لَا يَذْكُرُ رَأْيَهُ'], '«أَدَاةً مُسَاعِدَةً» وَ«جَنْبًا إِلَى جَنْبٍ» تَدُلَّانِ عَلَى مَوْقِفٍ وَسَطٍ.', '“A helping tool” and “side by side” show a middle position.'),
        Q('طِفْلٌ ظَهَرَ عَلَى جِلْدِهِ طَفَحٌ غَرِيبٌ لَمْ يَظْهَرْ مِنْ قَبْلُ. مَا الأَفْضَلُ حَسَبَ المَقَالِ؟', 'A child has a strange new rash. What is best, according to the article?', ['اسْتِشَارَةُ الطَّبِيبِ مُبَاشَرَةً', 'سُؤَالُ البَرْنَامَجِ فَقَطْ', 'انْتِظَارُ شَهْرٍ كَامِلٍ', 'شِرَاءُ أَيِّ دَوَاءٍ'], 'الحَالَةُ جَدِيدَةٌ وَتَحْتَاجُ إِلَى فَحْصٍ مُبَاشِرٍ بِالحَوَاسِّ.', 'The case is new and needs a direct examination.')
      ] },

/* ------------------------------------------------------------------ 11 */
    { id: 'u12l11', kind: 'write', title: 'Writing: a persuasive text', desc: 'Book pages 149 and 150: opinion, arguments, the other view and your reply.',
      teach: [
        card('خُطَّةٌ مِنْ خَمْسِ جُمَلٍ',
          `<p>قَبْلَ أَنْ تَكْتُبَ المَقَالَ اكْتُبْ خَمْسَ جُمَلٍ فَقَطْ:</p>
           <ol><li><b>رَأْيِي:</b> أَرَى أَنَّ …</li>
           <li><b>الحُجَّةُ الأُولَى</b> وَمَعَهَا مِثَالٌ: أَوَّلًا، …</li>
           <li><b>الحُجَّةُ الثَّانِيَةُ</b> وَمَعَهَا مِثَالٌ: ثَانِيًا، …</li>
           <li><b>الرَّأْيُ المُخَالِفُ وَالرَّدُّ:</b> قَدْ يَقُولُ بَعْضُهُمْ …، لَكِنَّ …</li>
           <li><b>الخَاتِمَةُ:</b> لِذَلِكَ أَدْعُو إِلَى …</li></ol>
           <p>ثُمَّ حَوِّلْ كُلَّ جُمْلَةٍ إِلَى فِقْرَةٍ قَصِيرَةٍ. هَكَذَا لَا تَبْدَأُ مِنْ صَفْحَةٍ بَيْضَاءَ.</p>`,
          'A plan of five sentences', `<p>Before writing the essay, write only five sentences:</p><ol><li><b>My opinion:</b> أرى أنّ … (I think that)</li><li><b>First argument</b> with an example: أوّلًا</li><li><b>Second argument</b> with an example: ثانيًا</li><li><b>The other view and your reply:</b> قد يقول بعضهم … لكنّ … (some may say … but …)</li><li><b>Conclusion:</b> لذلك أدعو إلى … (so I call for)</li></ol><p>Then turn each sentence into a short paragraph. That way you never start from a blank page.</p>`),
        card('لِمَاذَا نَذْكُرُ الرَّأْيَ المُخَالِفَ؟',
          `<p>يَظُنُّ بَعْضُ الطُّلَّابِ أَنَّ ذِكْرَ الرَّأْيِ الآخَرِ يُضْعِفُ المَقَالَ. وَالصَّحِيحُ أَنَّهُ <b>يُقَوِّيهِ</b>: القَارِئُ يَرَى أَنَّكَ فَكَّرْتَ فِي الجَانِبَيْنِ، ثُمَّ اخْتَرْتَ.</p>
           <p>ضَعِيفٌ: «الهَوَاتِفُ سَيِّئَةٌ». قَوِيٌّ: «قَدْ يَقُولُ بَعْضُهُمْ إِنَّ الهَاتِفَ يُقَرِّبُ البَعِيدَ، لَكِنَّهُ عَلَى مَائِدَةِ الطَّعَامِ يُبْعِدُ القَرِيبَ».</p>`,
          'Why mention the other view?', `<p>Some students think the other opinion weakens the essay. In fact it <b>strengthens</b> it: the reader sees that you thought about both sides and then chose.</p><p>Weak: “Phones are bad.” Strong: “Some may say the phone brings the distant near, but at the dinner table it pushes the near away.”</p>`)
      ],
      q: [
        Q('أَيُّ جُمْلَةٍ تَصْلُحُ لِعَرْضِ الرَّأْيِ المُخَالِفِ وَالرَّدِّ عَلَيْهِ؟', 'Which sentence gives the other view and answers it?', ['قَدْ يَقُولُ بَعْضُهُمْ إِنَّ العَمَلَ التَّطَوُّعِيَّ مُتْعِبٌ، لَكِنَّهُ يُعَلِّمُنَا الصَّبْرَ', 'العَمَلُ التَّطَوُّعِيُّ جَمِيلٌ جِدًّا', 'ذَهَبْتُ أَمْسِ إِلَى العَمَلِ التَّطَوُّعِيِّ', 'مَا العَمَلُ التَّطَوُّعِيُّ؟'], '«قَدْ يَقُولُ بَعْضُهُمْ» تَعْرِضُ الرَّأْيَ، وَ«لَكِنَّهُ» تَرُدُّ عَلَيْهِ.', '“Some may say” states the view, and “but” replies to it.'),
        Q('أَيُّ حُجَّةٍ أَقْوَى لِفِكْرَةِ «لَا هَوَاتِفَ وَقْتَ الطَّعَامِ»؟', 'Which argument is stronger for “no phones at meals”?', ['لِأَنَّ المَائِدَةَ قَدْ تَكُونُ الوَقْتَ الوَحِيدَ لِحَدِيثِ الأُسْرَةِ', 'لِأَنَّ الهَوَاتِفَ سَيِّئَةٌ', 'لِأَنَّ كُلَّ النَّاسِ يَعْرِفُونَ ذَلِكَ', 'لِأَنَّ الطَّعَامَ لَذِيذٌ'], 'أَعْطَتْ سَبَبًا مَنْطِقِيًّا مُحَدَّدًا، وَالبَاقِي كَلَامٌ عَامٌّ.', 'It gives a specific logical reason; the rest are general claims.'),
        Q('مَاذَا تَفْعَلُ قَبْلَ كِتَابَةِ النَّصِّ الإِقْنَاعِيِّ؟', 'What do you do before writing a persuasive text?', ['أَجْمَعُ الأَدِلَّةَ وَأَضَعُ خُطَّةً', 'أَكْتُبُ الخَاتِمَةَ مُبَاشَرَةً', 'أَخْتَارُ لَوْنَ القَلَمِ', 'أَنْقُلُ مَقَالًا كَامِلًا'], 'قَالَ الكِتَابُ إِنَّ هَذَا النَّوْعَ يَتَطَلَّبُ القِرَاءَةَ وَالبَحْثَ أَوَّلًا.', 'The book says this type needs reading and research first.'),
        ['b', 'Build: therefore I call for reading every day', 'لِذَلِكَ أَدْعُو إِلَى القِرَاءَةِ كُلَّ يَوْمٍ', 'لِأَنَّ', ['«لِذَلِكَ» لِلنَّتِيجَةِ، وَ«أَدْعُو إِلَى» لِلدَّعْوَةِ فِي الخَاتِمَةِ.', '“Therefore” gives the result, and “I call for” closes the essay.']]
      ],
      write: { title: 'No phones at meals', task: 'Choose one topic from your book: لَا هَوَاتِفَ وَقْتَ تَنَاوُلِ الطَّعَامِ فِي البَيْتِ, or العَمَلُ التَّطَوُّعِيُّ يُسَاعِدُ فِي حَلِّ مُشْكِلَاتِكَ. Write four short paragraphs (about 120 words) using the five-sentence plan.',
        hints: [['أَرَى أَنَّ …', 'I think that …'], ['أَوَّلًا، … وَالدَّلِيلُ عَلَى ذَلِكَ …', 'first, … and the proof is …'], ['وَمِنْ جِهَةٍ أُخْرَى، …', 'on the other hand, also …'], ['قَدْ يَقُولُ بَعْضُهُمْ …، لَكِنَّ …', 'some may say …, but …'], ['لِذَلِكَ أَدْعُو كُلَّ … إِلَى …', 'so I call on every … to …']],
        check: ['My opinion is clear in the first paragraph', 'Each argument has a reason or an example', 'I gave the other view and replied to it', 'I ended with a call to action', 'I used at least five linking words'],
        model: 'أَرَى أَنَّ الهَاتِفَ يَجِبُ أَلَّا يَجْلِسَ مَعَنَا إِلَى مَائِدَةِ الطَّعَامِ، فَهَذَا الوَقْتُ القَصِيرُ مِلْكٌ لِلْأُسْرَةِ.\nأَوَّلًا، المَائِدَةُ هِيَ المَكَانُ الَّذِي نَلْتَقِي فِيهِ جَمِيعًا. فَإِذَا نَظَرَ كُلُّ وَاحِدٍ إِلَى شَاشَتِهِ جَلَسْنَا مَعًا وَنَحْنُ مُتَفَرِّقُونَ. ثَانِيًا، الِانْشِغَالُ بِالشَّاشَةِ يَجْعَلُنَا نَأْكُلُ دُونَ انْتِبَاهٍ، فَلَا نَشْعُرُ بِالشِّبَعِ وَلَا بِلَذَّةِ الطَّعَامِ.\nقَدْ يَقُولُ بَعْضُهُمْ إِنَّ الهَاتِفَ ضَرُورِيٌّ لِلْحَالَاتِ الطَّارِئَةِ، لَكِنَّ نِصْفَ سَاعَةٍ لَا تَمْنَعُنَا مِنْ سَمَاعِ رَنِينِهِ فِي الغُرْفَةِ المُجَاوِرَةِ.\nلِذَلِكَ أَدْعُو كُلَّ أُسْرَةٍ إِلَى أَنْ تَضَعَ هَوَاتِفَهَا بَعِيدًا قَبْلَ الطَّعَامِ، فَرُبَّ حَدِيثٍ قَصِيرٍ عَلَى المَائِدَةِ أَنْفَعُ مِنْ مِئَةِ رِسَالَةٍ.',
        modelEn: 'I think the phone should not sit with us at the dinner table; this short time belongs to the family. First, the table is where we all meet. If everyone looks at a screen, we sit together yet apart. Second, being busy with a screen makes us eat without attention, so we neither feel full nor enjoy the food. Some may say the phone is needed for emergencies, but half an hour does not stop us hearing it ring in the next room. So I call on every family to put phones away before meals; a short talk at the table may do more good than a hundred messages.' } },

/* ------------------------------------------------------------------ 12 */
    { id: 'u12l12', kind: 'write', title: 'Writing: responding to a story', desc: 'Book pages 145 to 148: analyse a story, or write a reflection about yourself.',
      teach: [
        card('الِاسْتِجَابَةُ لِنَصٍّ أَدَبِيٍّ',
          `<p>لَيْسَتْ تَلْخِيصًا. التَّلْخِيصُ يَقُولُ <b>مَاذَا حَدَثَ</b>، وَالِاسْتِجَابَةُ تَقُولُ <b>كَيْفَ كَتَبَ الكَاتِبُ، وَمَاذَا شَعَرْتَ</b>.</p>
           <ol><li><b>التَّعْرِيفُ:</b> اسْمُ القِصَّةِ وَالكَاتِبِ وَالفِكْرَةُ فِي جُمْلَتَيْنِ.</li>
           <li><b>التِّقْنِيَاتُ:</b> اخْتَرِ اثْنَتَيْنِ فَقَطْ (الِاسْتِرْجَاعُ، الوَصْفُ، المُبَالَغَةُ، الرَّاوِي) مَعَ مِثَالٍ لِكُلٍّ.</li>
           <li><b>رَأْيُكَ:</b> مَاذَا أَثَّرَ فِيكَ؟ وَلِمَاذَا؟</li></ol>`,
          'Responding to a story', `<p>It is not a summary. A summary says <b>what happened</b>; a response says <b>how the writer wrote it and what you felt</b>.</p><ol><li><b>Introduce:</b> the story, the writer and the idea in two sentences.</li><li><b>Techniques:</b> choose only two (flashback, description, exaggeration, narrator) with one example each.</li><li><b>Your view:</b> what moved you, and why?</li></ol>`),
        card('النَّصُّ التَّأَمُّلِيُّ',
          `<p>قَدْ يَطْلُبُ الكِتَابُ أَنْ تَكْتُبَ عَنْ <b>نَفْسِكَ</b>: عَلَاقَتِكَ بِأُسْرَتِكَ، أَوْ مَا تُحِبُّ، أَوْ كَيْفَ يَمْضِي وَقْتُكَ.</p>
           <p>لَا تَكْتُبْ عَنْ كُلِّ شَيْءٍ. اخْتَرْ <b>لَحْظَةً وَاحِدَةً</b> صَغِيرَةً: مَاذَا حَدَثَ؟ مَاذَا شَعَرْتَ؟ مَاذَا فَهِمْتَ بَعْدَ ذَلِكَ؟</p>
           <p>مِثَالٌ: «كُنْتُ أَظُنُّ أَنَّ أَبِي قَلِيلُ الكَلَامِ، حَتَّى رَأَيْتُهُ يَنْتَظِرُنِي فِي المَطَرِ بِلَا كَلِمَةٍ».</p>`,
          'The reflective text', `<p>The book may ask you to write about <b>yourself</b>: your family, what you love, or how your time passes.</p><p>Do not write about everything. Pick <b>one small moment</b>: what happened, what you felt, and what you understood later.</p><p>Example: “I used to think my father was a man of few words, until I saw him waiting for me in the rain without a word.”</p>`)
      ],
      q: [
        Q('أَيُّ جُمْلَةٍ تُنَاسِبُ الِاسْتِجَابَةَ الأَدَبِيَّةَ لَا التَّلْخِيصَ؟', 'Which sentence belongs to a response, not a summary?', ['وَصَفَ الكَاتِبُ البَحْرَ هَادِئًا لِيَكُونَ وَقْعُ العَاصِفَةِ أَشَدَّ', 'سَافَرَ الرَّاوِي مَعَ أَبِيهِ', 'هَبَّتْ عَاصِفَةٌ فِي اليَوْمِ الثَّالِثِ', 'أَنْقَذَ الصَّيَّادُ الرَّاوِيَ'], 'تَتَحَدَّثُ عَنْ طَرِيقَةِ الكَاتِبِ وَهَدَفِهِ، وَالبَاقِي أَحْدَاثٌ.', 'It speaks about the writer’s method and aim; the rest are events.'),
        Q('مَا أَفْضَلُ بِدَايَةٍ لِنَصٍّ تَأَمُّلِيٍّ؟', 'What is the best start for a reflective text?', ['لَمْ أَفْهَمْ صَمْتَ أَبِي إِلَّا يَوْمَ انْتَظَرَنِي فِي المَطَرِ', 'الأُسْرَةُ مُهِمَّةٌ جِدًّا فِي الحَيَاةِ', 'سَأَكْتُبُ لَكُمْ عَنْ كُلِّ أُسْرَتِي', 'تَتَكَوَّنُ أُسْرَتِي مِنْ خَمْسَةِ أَفْرَادٍ'], 'بَدَأَتْ بِلَحْظَةٍ وَاحِدَةٍ وَشُعُورٍ خَاصٍّ يَجْذِبُ القَارِئَ.', 'It opens with one moment and a personal feeling that draws the reader.'),
        ['b', 'Build: the writer used flashback to show the character’s pain', 'اسْتَخْدَمَ الكَاتِبُ الِاسْتِرْجَاعَ لِيُظْهِرَ أَلَمَ الشَّخْصِيَّةِ', 'المَكَانُ', ['اذْكُرِ التِّقْنِيَةَ ثُمَّ هَدَفَهَا بَعْدَ لَامِ التَّعْلِيلِ.', 'Name the technique, then its aim after لِـ.']]
      ],
      write: { title: 'My response to a story', task: 'Write a response of about 100 words to “ذِكْرَيَاتٌ وَأَمَانِيُّ” or “عَلَامَةُ تَعَجُّبٍ”. Introduce the story, explain two techniques with examples, and say how it affected you.',
        hints: [['تَدُورُ القِصَّةُ حَوْلَ …', 'the story is about …'], ['اسْتَخْدَمَ الكَاتِبُ … لِيُظْهِرَ …', 'the writer used … to show …'], ['وَمِنْ ذَلِكَ قَوْلُهُ: «…»', 'for example, the words “…”'], ['أَكْثَرُ مَا أَثَّرَ فِيَّ …', 'what moved me most is …'], ['لِأَنَّهُ جَعَلَنِي أُفَكِّرُ فِي …', 'because it made me think about …']],
        check: ['I named the story and the writer', 'I explained two techniques, each with an example', 'I gave my opinion and its reason', 'I did not only retell the events'],
        model: 'تَدُورُ قِصَّةُ «ذِكْرَيَاتٌ وَأَمَانِيُّ» لِمُظَفَّرٍ الحَاجِّ مُظَفَّرٍ حَوْلَ رَجُلٍ فَقَدَ أَبَاهُ فِي البَحْرِ وَلَمْ يَسْتَطِعْ نِسْيَانَهُ.\nاسْتَخْدَمَ الكَاتِبُ الِاسْتِرْجَاعَ، فَبَدَأَ مِنَ الشَّاطِئِ ثُمَّ عَادَ بِنَا عَشْرَ سَنَوَاتٍ، لِنَعْرِفَ لِمَاذَا يَحْزَنُ الرَّاوِي أَمَامَ بَحْرٍ جَمِيلٍ. وَاسْتَخْدَمَ التَّشْبِيهَ وَالمُبَالَغَةَ حِينَ جَعَلَ الأَمْوَاجَ كَالجِبَالِ، فَشَعَرْتُ بِصِغَرِ السَّفِينَةِ وَخَوْفِ مَنْ عَلَيْهَا.\nأَكْثَرُ مَا أَثَّرَ فِيَّ أَنَّ أُمْنِيَّةَ الأَبِ تَحَقَّقَتْ وَهُوَ غَائِبٌ، لِأَنَّ ذَلِكَ جَعَلَنِي أُفَكِّرُ فِي كَلَامٍ أُؤَجِّلُهُ مَعَ أَبِي، وَقَدْ لَا يَبْقَى لَهُ وَقْتٌ.',
        modelEn: 'The story “Memories and wishes” by Muzaffar Al Hajj Muzaffar is about a man who lost his father at sea and could not forget him. The writer used flashback: he began on the shore, then took us back ten years, so we learn why the narrator grieves before a beautiful sea. He used simile and exaggeration when he made the waves like mountains, so I felt how small the ship was and how afraid its people were. What moved me most is that the father’s wish came true while he was gone, because it made me think of words I keep putting off with my own father, for which there may be no time left.' } },

    { id: 'u12r', kind: 'review', title: 'Revision: your Grade 12 book', desc: 'Text types, the two poems, the two stories and the article, before the hard text.', from: ['u12l1', 'u12l2', 'u12l3', 'u12l4', 'u12l5', 'u12l6', 'u12l7', 'u12l8', 'u12l9', 'u12l10'], size: 16 },

/* ------------------------------------------------------------------ final hard text */
    { id: 'u12l13', kind: 'read', title: 'The deep text: an exam like your book', desc: 'A long, difficult text with exam questions and no English help in the questions. Take 40 minutes.',
      intro: [
        card('قَبْلَ أَنْ تَبْدَأَ',
          `<p>هَذَا نَصٌّ جَدِيدٌ لَمْ تَرَهُ مِنْ قَبْلُ، كَمَا يَحْدُثُ فِي الِامْتِحَانِ. فِيهِ كَلِمَاتٌ صَعْبَةٌ، وَهَذَا مَقْصُودٌ.</p>
           <ul><li>اقْرَأْهُ مَرَّةً كَامِلَةً، وَلَا تَفْتَحِ التَّرْجَمَةَ إِلَّا إِذَا احْتَجْتَ إِلَيْهَا.</li>
           <li>بَعْدَ كُلِّ فِقْرَةٍ قُلْ لِنَفْسِكَ: <b>مَاذَا أَضَافَ الكَاتِبُ؟</b></li>
           <li>انْتَبِهْ إِلَى: لَكِنَّ، غَيْرَ أَنَّ، إِذَنْ. عِنْدَهَا يَتَغَيَّرُ اتِّجَاهُ الفِكْرَةِ.</li>
           <li>السُّؤَالُ الأَخِيرُ كِتَابَةٌ: أَجِبْ عَنْهُ وَحْدَكَ، ثُمَّ قَارِنْ بِالنَّمُوذَجِ.</li></ul>`,
          'Before you begin', `<p>This is a new text you have never seen, as in the exam. It has hard words on purpose.</p><ul><li>Read it once in full, and open the translation only if you need it.</li><li>After each paragraph ask yourself: <b>what did the writer add?</b></li><li>Watch for لكنّ, غير أنّ, إذن. That is where the idea turns.</li><li>The last question is written: answer alone, then compare with the model.</li></ul>`)
      ],
      text: { title: 'فَضِيلَةُ النِّسْيَانِ', lines: [
        ['احْتَفَظَ جَدِّي طَوَالَ عُمُرِهِ بِثَلَاثِ صُوَرٍ لَا غَيْرَ، وَأَحْتَفِظُ أَنَا فِي هَاتِفِي بِأَحَدَ عَشَرَ أَلْفًا.', 'My grandfather kept only three photographs all his life, and I keep eleven thousand on my phone.'],
        ['وَمَعَ ذَلِكَ، كَانَ إِذَا أَخْرَجَ إِحْدَى صُوَرِهِ حَكَى سَاعَةً، وَإِذَا قَلَّبْتُ صُوَرِي لَمْ أَجِدْ مَا أَقُولُهُ.', 'Even so, when he took out one of his, he would talk for an hour; when I scroll through mine, I find nothing to say.'],
        ['نَحْنُ أَوَّلُ جِيلٍ يَكَادُ لَا يَفْقِدُ شَيْئًا مِمَّا يَمُرُّ بِهِ: كُلُّ رِحْلَةٍ مَحْفُوظَةٌ، وَكُلُّ كَلِمَةٍ مَكْتُوبَةٌ، وَكُلُّ خَطَإٍ مُوَثَّقٌ.', 'We are the first generation that loses almost nothing of what it goes through: every trip saved, every word written, every mistake on record.'],
        ['وَقَدْ حَسِبْنَا ذَلِكَ نَصْرًا عَلَى الزَّمَنِ، وَظَنَنَّا أَنَّ مَنْ يَحْفَظُ كُلَّ شَيْءٍ يَمْلِكُ كُلَّ شَيْءٍ.', 'We took this for a victory over time, and thought that whoever saves everything owns everything.'],
        ['غَيْرَ أَنَّ الحِفْظَ شَيْءٌ، وَالتَّذَكُّرَ شَيْءٌ آخَرُ؛ فَالمَخْزَنُ يَحْفَظُ، وَالقَلْبُ يَتَذَكَّرُ.', 'Yet storing is one thing and remembering another: a warehouse stores, a heart remembers.'],
        ['المَخْزَنُ لَا يَخْتَارُ، فَيَضَعُ التَّافِهَ إِلَى جَانِبِ النَّفِيسِ، أَمَّا الذَّاكِرَةُ فَنَحَّاتٌ صَبُورٌ، لَا يَخْلُقُ التِّمْثَالَ بِمَا يُضِيفُ إِلَى الصَّخْرِ، بَلْ بِمَا يُزِيلُ عَنْهُ.', 'A warehouse does not choose; it puts the trivial beside the precious. Memory is a patient sculptor who makes the statue not by what he adds to the rock but by what he takes away.'],
        ['وَلَوْ لَمْ نَنْسَ لَمَا سَامَحَ أَحَدٌ أَحَدًا، وَلَظَلَّتْ كُلُّ إِسَاءَةٍ طَازَجَةً كَيَوْمِ وُلِدَتْ.', 'If we did not forget, no one would forgive anyone, and every hurt would stay as fresh as the day it was born.'],
        ['قَدْ يَعْتَرِضُ مُعْتَرِضٌ: أَلَيْسَ النِّسْيَانُ ظُلْمًا لِمَنْ رَحَلُوا، وَتَفْرِيطًا فِي دُرُوسِ المَاضِي؟', 'Someone may object: is forgetting not unjust to those who are gone, and a waste of the lessons of the past?'],
        ['وَهُوَ اعْتِرَاضٌ وَجِيهٌ، فَالأُمَمُ الَّتِي تَنْسَى أَخْطَاءَهَا تُكَرِّرُهَا.', 'It is a sound objection, for nations that forget their mistakes repeat them.'],
        ['لَكِنَّنِي لَا أَدْعُو إِلَى مَحْوِ المَاضِي، بَلْ إِلَى أَنْ نَخْتَارَ مِنْهُ مَا نَحْمِلُهُ؛ فَالمُسَافِرُ الَّذِي يَحْمِلُ بَيْتَهُ كُلَّهُ لَا يَصِلُ.', 'But I do not call for erasing the past; I call for choosing what we carry of it. The traveller who carries the whole house never arrives.'],
        ['حِينَ مَاتَ جَدِّي وَرِثْتُ الصُّوَرَ الثَّلَاثَ، وَوَجَدْتُ عَلَى ظَهْرِ كُلٍّ مِنْهَا سَطْرًا وَاحِدًا بِخَطِّهِ.', 'When my grandfather died I inherited the three pictures, and on the back of each I found one line in his handwriting.'],
        ['لَمْ يَكُنِ السَّطْرُ وَصْفًا لِلصُّورَةِ، بَلْ سَبَبًا لِبَقَائِهَا.', 'The line was not a description of the picture but a reason for keeping it.'],
        ['فَتَحْتُ هَاتِفِي تِلْكَ اللَّيْلَةَ، وَسَأَلْتُ نَفْسِي أَمَامَ كُلِّ صُورَةٍ: لَوْ كَانَ لَكِ ظَهْرٌ، فَمَاذَا كُنْتُ أَكْتُبُ عَلَيْهِ؟', 'I opened my phone that night, and before each picture I asked: if you had a back, what would I write on it?'],
        ['وَقُبَيْلَ الفَجْرِ كَانَ فِي الهَاتِفِ تِسْعُ صُوَرٍ.', 'Just before dawn there were nine pictures on the phone.']
      ] },
      v: ['مُوَثَّق|muwaththaq|on record, documented', 'تَافِه|taafih|trivial', 'نَفِيس|nafiis|precious', 'نَحَّات|naḥḥaat|sculptor', 'إِسَاءَة|isaaʾa|a hurt, an offence', 'تَفْرِيط|tafriiṭ|neglecting, wasting', 'وَجِيه|wajiih|sound, reasonable', 'وَرِثَ|waritha|inherited'],
      q: [
        Q('مَا الفِكْرَةُ المِحْوَرِيَّةُ الَّتِي يَدُورُ حَوْلَهَا نَصُّ «فَضِيلَةُ النِّسْيَانِ»؟', '', ['قِيمَةُ الذِّكْرَى فِي اخْتِيَارِهَا لَا فِي كَثْرَتِهَا', 'الهَوَاتِفُ تُفْسِدُ العَلَاقَاتِ الأُسَرِيَّةَ', 'الصُّوَرُ القَدِيمَةُ أَجْمَلُ مِنَ الجَدِيدَةِ', 'يَجِبُ مَحْوُ المَاضِي لِنَعِيشَ سُعَدَاءَ'], 'الجُمْلَةُ المِفْتَاحُ: «نَخْتَارَ مِنْهُ مَا نَحْمِلُهُ». وَالكَاتِبُ نَفَى صَرَاحَةً أَنَّهُ يَدْعُو إِلَى المَحْوِ.', 'The key sentence is “choosing what we carry of it”. The writer clearly denies calling for erasing the past.'),
        Q('مَا نَوْعُ نَصِّ «فَضِيلَةُ النِّسْيَانِ» فِي مُجْمَلِهِ؟', '', ['إِقْنَاعِيٌّ يَسْتَعِينُ بِالسَّرْدِ', 'مَعْلُومَاتِيٌّ حِيَادِيٌّ', 'إِرْشَادِيٌّ ذُو خُطُوَاتٍ', 'وَظِيفِيٌّ بَيْنَ مُرْسِلٍ وَمُسْتَقْبِلٍ'], 'فِيهِ رَأْيٌ وَحُجَجٌ وَاعْتِرَاضٌ وَرَدٌّ، وَقِصَّةُ الجَدِّ فِي خِدْمَةِ الرَّأْيِ.', 'It has an opinion, arguments, an objection and a reply; the grandfather’s story serves the opinion.'),
        Q('مَا وَظِيفَةُ المُقَارَنَةِ بَيْنَ صُوَرِ الجَدِّ وَصُوَرِ الكَاتِبِ فِي بِدَايَةِ النَّصِّ؟', '', ['إِثَارَةُ مُفَارَقَةٍ: القَلِيلُ أَغْنَى مِنَ الكَثِيرِ', 'بَيَانُ تَطَوُّرِ آلَاتِ التَّصْوِيرِ', 'السُّخْرِيَةُ مِنْ فَقْرِ الجَدِّ', 'الِافْتِخَارُ بِعَدَدِ الصُّوَرِ'], 'ثَلَاثُ صُوَرٍ تَكْفِي لِحَدِيثِ سَاعَةٍ، وَأَحَدَ عَشَرَ أَلْفًا بِلَا كَلَامٍ.', 'Three pictures feed an hour of talk; eleven thousand give nothing to say.'),
        Q('مَا العَلَاقَةُ بَيْنَ «حَسِبْنَا ذَلِكَ نَصْرًا عَلَى الزَّمَنِ» وَ«غَيْرَ أَنَّ الحِفْظَ شَيْءٌ وَالتَّذَكُّرَ شَيْءٌ آخَرُ»؟', '', ['اسْتِدْرَاكٌ يُصَحِّحُ الظَّنَّ السَّابِقَ', 'تَعْلِيلٌ لِمَا قَبْلَهُ', 'تَفْصِيلٌ بَعْدَ إِجْمَالٍ', 'تَأْكِيدٌ لِلْفِكْرَةِ نَفْسِهَا'], '«غَيْرَ أَنَّ» بِمَعْنَى «لَكِنَّ»، وَ«حَسِبْنَا» تَدُلُّ عَلَى ظَنٍّ غَيْرِ صَحِيحٍ.', '“غير أنّ” means “but”, and “we took it for” points to a mistaken belief.'),
        Q('شَبَّهَ الكَاتِبُ الذَّاكِرَةَ بِنَحَّاتٍ. مَا وَجْهُ الشَّبَهِ؟', '', ['كِلَاهُمَا يَصْنَعُ الجَمَالَ بِالحَذْفِ', 'كِلَاهُمَا يَعْمَلُ بِسُرْعَةٍ', 'كِلَاهُمَا يَجْمَعُ كُلَّ شَيْءٍ', 'كِلَاهُمَا يُقَلِّدُ غَيْرَهُ'], 'شَرَحَهُ الكَاتِبُ: «لَا … بِمَا يُضِيفُ إِلَى الصَّخْرِ، بَلْ بِمَا يُزِيلُ عَنْهُ».', 'He explains it: not by what he adds to the rock but by what he removes.'),
        Q('مَا دَلَالَةُ وَصْفِ الإِسَاءَةِ بِأَنَّهَا «طَازَجَةٌ كَيَوْمِ وُلِدَتْ»؟', '', ['بَقَاءُ الأَلَمِ قَوِيًّا لَا يَضْعُفُ', 'حُبُّ النَّاسِ لِلطَّعَامِ', 'سُرْعَةُ انْتِهَاءِ الخِلَافِ', 'صِغَرُ عُمُرِ المُسِيءِ'], 'الطَّازَجُ لَمْ يُغَيِّرْهُ الوَقْتُ، فَلَوْلَا النِّسْيَانُ مَا خَفَّ الأَلَمُ.', 'What is fresh has not been changed by time: without forgetting, pain would never fade.'),
        Q('مَا مَعْنَى كَلِمَةِ «وَجِيهٌ» فِي قَوْلِهِ: «وَهُوَ اعْتِرَاضٌ وَجِيهٌ»؟', '', ['مَعْقُولٌ لَهُ مَا يُبَرِّرُهُ', 'جَمِيلُ الوَجْهِ', 'ضَعِيفٌ لَا قِيمَةَ لَهُ', 'غَامِضٌ غَيْرُ مَفْهُومٍ'], 'بَعْدَهَا مُبَاشَرَةً دَلِيلٌ يُؤَيِّدُ الِاعْتِرَاضَ: «فَالأُمَمُ الَّتِي تَنْسَى …». فَهُوَ يَرَاهُ مَعْقُولًا.', 'Right after it comes support for the objection, so he finds it reasonable.'),
        Q('لِمَاذَا عَرَضَ كَاتِبُ «فَضِيلَةُ النِّسْيَانِ» رَأْيَ المُعْتَرِضِ وَقَبِلَ جُزْءًا مِنْهُ؟', '', ['لِيَزِيدَ ثِقَةَ القَارِئِ ثُمَّ يُحَدِّدَ مَا يَقْصِدُهُ', 'لِأَنَّهُ غَيَّرَ رَأْيَهُ تَمَامًا', 'لِأَنَّهُ لَا يَمْلِكُ حُجَجًا', 'لِيُطِيلَ المَقَالَ'], 'أَنْصَفَ الرَّأْيَ الآخَرَ، ثُمَّ قَالَ: «لَكِنَّنِي لَا أَدْعُو إِلَى مَحْوِ المَاضِي».', 'He is fair to the other view, then makes his own exact: “But I do not call for erasing the past”.'),
        Q('«المُسَافِرُ الَّذِي يَحْمِلُ بَيْتَهُ كُلَّهُ لَا يَصِلُ». مَا المَقْصُودُ؟', '', ['مَنْ يَتَمَسَّكُ بِكُلِّ مَاضِيهِ لَا يَتَقَدَّمُ', 'السَّفَرُ يَحْتَاجُ إِلَى حَقِيبَةٍ كَبِيرَةٍ', 'البَيْتُ أَفْضَلُ مِنَ السَّفَرِ', 'المُسَافِرُ يَجِبُ أَنْ يَبِيعَ بَيْتَهُ'], 'المُسَافِرُ هُوَ الإِنْسَانُ فِي حَيَاتِهِ، وَالبَيْتُ كُلُّهُ هُوَ المَاضِي بِكُلِّ مَا فِيهِ.', 'The traveller is a person going through life; the whole house is the whole past.'),
        Q('مَاذَا نَسْتَنْتِجُ مِنْ أَنَّ السَّطْرَ كَانَ «سَبَبًا لِبَقَائِهَا» لَا وَصْفًا لَهَا؟', '', ['أَنَّ الجَدَّ كَانَ يَخْتَارُ ذِكْرَيَاتِهِ عَنْ وَعْيٍ', 'أَنَّ الجَدَّ كَانَ ضَعِيفَ الذَّاكِرَةِ', 'أَنَّ الصُّوَرَ كَانَتْ غَيْرَ وَاضِحَةٍ', 'أَنَّ الجَدَّ أَرَادَ بَيْعَهَا'], 'مَنْ يَكْتُبُ السَّبَبَ فَقَدْ فَكَّرَ: لِمَاذَا أَحْتَفِظُ بِهَذِهِ دُونَ غَيْرِهَا؟', 'Whoever writes the reason has thought: why do I keep this one and not another?'),
        Q('عَلَامَ تَدُلُّ الجُمْلَةُ الأَخِيرَةُ: «كَانَ فِي الهَاتِفِ تِسْعُ صُوَرٍ»؟', '', ['طَبَّقَ الكَاتِبُ عَلَى نَفْسِهِ مَا يَدْعُو إِلَيْهِ', 'تَعَطَّلَ الهَاتِفُ وَضَاعَتِ الصُّوَرُ', 'لَمْ يَلْتَقِطِ الكَاتِبُ صُوَرًا كَثِيرَةً', 'نَدِمَ الكَاتِبُ عَلَى مَا فَعَلَ'], 'سَهِرَ إِلَى الفَجْرِ يَخْتَارُ، فَبَقِيَ مَا لَهُ سَبَبٌ. نِهَايَةٌ تُرِينَا الفِكْرَةَ بَدَلَ أَنْ تَشْرَحَهَا.', 'He stayed up choosing, and only pictures with a reason remained. The ending shows the idea instead of explaining it.'),
        Q('مَا إِعْرَابُ «صَبُورٌ» فِي: «الذَّاكِرَةُ نَحَّاتٌ صَبُورٌ»؟', '', ['نَعْتٌ مَرْفُوعٌ', 'خَبَرٌ مَرْفُوعٌ', 'مُضَافٌ إِلَيْهِ مَجْرُورٌ', 'حَالٌ مَنْصُوبَةٌ'], 'الذَّاكِرَةُ مُبْتَدَأٌ، وَنَحَّاتٌ خَبَرٌ، وَصَبُورٌ نَعْتٌ يَتْبَعُ الخَبَرَ فِي الرَّفْعِ.', 'الذاكرة is the subject, نحّات the predicate, and صبور an adjective that follows it.'),
        Q('مَا المُحَسِّنُ البَدِيعِيُّ بَيْنَ «التَّافِهَ» وَ«النَّفِيسِ»؟', '', ['طِبَاقٌ', 'جِنَاسٌ', 'سَجْعٌ', 'تَصْرِيعٌ'], 'التَّافِهُ مَا لَا قِيمَةَ لَهُ، وَالنَّفِيسُ الثَّمِينُ: كَلِمَتَانِ مُتَضَادَّتَانِ.', 'Trivial and precious are opposites.')
      ],
      write: { title: 'Your answer to the deep text', task: 'Answer as in the exam, in 5 to 7 sentences: هَلْ تَرَى أَنَّ الكَاتِبَ كَانَ مُوَفَّقًا فِي دَعْوَتِهِ إِلَى النِّسْيَانِ؟ ادْعَمْ رَأْيَكَ بِأَدِلَّةٍ مِنَ النَّصِّ، وَقَيِّمْ قُوَّةَ حُجَجِهِ.',
        hints: [['أَرَى أَنَّ الكَاتِبَ كَانَ مُوَفَّقًا إِلَى حَدٍّ …', 'I think the writer succeeded to a … degree'], ['وَمِنْ أَقْوَى حُجَجِهِ …', 'one of his strongest arguments is …'], ['لِأَنَّهَا تَسْتَنِدُ إِلَى …', 'because it rests on …'], ['غَيْرَ أَنَّ …', 'however …'], ['وَمَعَ ذَلِكَ أَتَّفِقُ مَعَهُ فِي …', 'still, I agree with him that …']],
        check: ['I gave a clear opinion in the first sentence', 'I used at least two proofs from the text', 'I judged one argument as strong or weak and said why', 'I used three linking words or more', 'I checked my spelling and punctuation'],
        model: 'أَرَى أَنَّ الكَاتِبَ كَانَ مُوَفَّقًا إِلَى حَدٍّ كَبِيرٍ فِي دَعْوَتِهِ. فَهُوَ لَمْ يَطْلُبْ مَحْوَ المَاضِي، بَلْ دَعَا إِلَى أَنْ «نَخْتَارَ مِنْهُ مَا نَحْمِلُهُ»، وَهَذِهِ فِكْرَةٌ مُعْتَدِلَةٌ. وَمِنْ أَقْوَى حُجَجِهِ قَوْلُهُ إِنَّ النِّسْيَانَ يُسَاعِدُ عَلَى المُسَامَحَةِ، لِأَنَّهَا تَسْتَنِدُ إِلَى تَجْرِبَةٍ يَعْرِفُهَا كُلُّ إِنْسَانٍ. كَمَا أَنَّهُ عَرَضَ الرَّأْيَ المُخَالِفَ بِإِنْصَافٍ وَوَصَفَهُ بِأَنَّهُ وَجِيهٌ. غَيْرَ أَنَّهُ اعْتَمَدَ عَلَى قِصَّةِ جَدِّهِ وَحْدَهَا، وَتَجْرِبَةُ شَخْصٍ وَاحِدٍ لَا تَكْفِي دَلِيلًا عَلَى جِيلٍ كَامِلٍ. وَمَعَ ذَلِكَ أَتَّفِقُ مَعَهُ فِي أَنَّ الصُّورَةَ الَّتِي لَا نَعْرِفُ لِمَاذَا نَحْفَظُهَا لَيْسَتْ ذِكْرَى.',
        modelEn: 'I think the writer succeeded to a large degree. He did not ask us to erase the past but to “choose what we carry of it”, which is a balanced idea. One of his strongest arguments is that forgetting helps forgiveness, because it rests on something everyone has lived. He also presented the other view fairly and called it sound. However, he relied on his grandfather’s story alone, and one person’s experience is not enough proof about a whole generation. Still, I agree with him that a picture we cannot say why we keep is not a memory.' } },

    { id: 'u12t', kind: 'test', title: 'Exam: the Grade 12 book maze', desc: 'Questions from the whole unit. Prove you can read, infer and explain.', mw: 5, mh: 7 }
    ]
  });
})();
