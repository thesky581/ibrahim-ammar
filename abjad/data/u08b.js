ABJAD.units.push({
  id: 'u8b', title: 'Understanding texts', ar: 'فَهْمُ النُّصُوصِ', desc: 'The reading skills the exam tests: synonyms, opposites, singular and plural, the dictionary, main ideas, feelings and types of text.',
  lessons: [
    { id: 'u8bl1', kind: 'vocab', glyph: 'مُرَادِف', title: 'Words with the same meaning', desc: 'المُرَادِفُ: exam questions ask for a synonym.',
      v: ['سَعِيد = فَرِحٌ|saʿeed = fariḥ|happy', 'جَمِيل = حَسَنٌ|jameel = ḥasan|beautiful, good', 'كَبِير = عَظِيمٌ|kabeer = ʿaẓeem|big, great', 'بَدَأَ = شَرَعَ|badaʾa = sharaʿa|began', 'رَجَعَ = عَادَ|rajaʿa = ʿaada|came back', 'ذَهَبَ = مَضَى|dhahaba = maḍaa|went', 'الوَطَن = البِلَادُ|al-waṭan = al-bilaad|homeland', 'السُّرُور = البَهْجَةُ|as-suroor = al-bahja|joy', 'شُجَاع = جَرِيءٌ|shujaaʿ = jareeʾ|brave', 'سَرِيع = عَاجِلٌ|sareeʿ = ʿaajil|quick', 'نَظَرَ = تَأَمَّلَ|naẓara = taʾammala|looked, gazed', 'الجُهْد = السَّعْيُ|al-juhd = as-saʿy|effort'],
      teach: [['Synonyms (المُرَادِفُ)', '<p>Exam questions often say: <span class="ar">هَاتِ مُرَادِفَ كَلِمَةِ …</span> (give a synonym of …) or <span class="ar">مَا مَعْنَى …؟</span> (what does … mean?).</p><div class="tip">Give the synonym in the <b>same form</b> as the word: a past verb for a past verb, a plural for a plural, with or without <span class="ar">ال</span> as in the text.</div>', [['مُرَادِفُ «سَعِيد»: فَرِح', 'synonym of happy: joyful'], ['مُرَادِفُ «رَجَعَ»: عَادَ', 'synonym of came back: returned'], ['مُرَادِفُ «الأَوْطَان»: البُلْدَان', 'a plural for a plural']]]],
      q: [
        ['c', 'A synonym of سَعِيد is…', ['فَرِح', 'حَزِين', 'سَرِيع', 'كَبِير']],
        ['c', 'A synonym of رَجَعَ is…', ['عَادَ', 'ذَهَبَ', 'جَلَسَ', 'خَرَجَ']],
        ['c', 'A synonym of شُجَاع is…', ['جَرِيء', 'جَبَان', 'ضَعِيف', 'قَلِيل']],
        ['c', 'A synonym of بَدَأَ is…', ['شَرَعَ', 'اِنْتَهَى', 'تَوَقَّفَ', 'نَامَ']],
        ['c', 'A synonym of السُّرُور is…', ['البَهْجَة', 'الحُزْن', 'الخَوْف', 'التَّعَب']],
        ['c', 'What does هَاتِ مُرَادِفَ كَلِمَةِ … ask for?', ['a word with the same meaning', 'the opposite of a word', 'the plural of a word', 'the root of a word']],
        ['c', 'The word in the text is الأَوْطَانُ (plural). Which synonym fits best?', ['البُلْدَانُ', 'بَلَدٌ', 'البَلَدُ', 'بُلْدَانٌ']]
      ] },
    { id: 'u8bl2', kind: 'vocab', glyph: 'مُضَاد', title: 'Opposites', desc: 'المُضَادُّ: words with the opposite meaning.',
      v: ['قَوِيّ ≠ ضَعِيفٌ|qawiyy ≠ ḍaʿeef|strong / weak', 'غَنِيّ ≠ فَقِيرٌ|ghaniyy ≠ faqeer|rich / poor', 'شُجَاع ≠ جَبَانٌ|shujaaʿ ≠ jabaan|brave / coward', 'الحَرْب ≠ السِّلْمُ|al-ḥarb ≠ as-silm|war / peace', 'النَّجَاح ≠ الفَشَلُ|an-najaaḥ ≠ al-fashal|success / failure', 'الصِّدْق ≠ الكَذِبُ|aṣ-ṣidq ≠ al-kadhib|truth / lying', 'قَدِيم ≠ حَدِيثٌ|qadeem ≠ ḥadeeth|old / modern', 'صَعْب ≠ سَهْلٌ|ṣaʿb ≠ sahl|hard / easy', 'اِقْتَرَبَ ≠ اِبْتَعَدَ|iqtaraba ≠ ibtaʿada|came near / moved away', 'الأَمَل ≠ اليَأْسُ|al-amal ≠ al-yaʾs|hope / despair', 'الكَرَم ≠ البُخْلُ|al-karam ≠ al-bukhl|generosity / meanness', 'يَبْنِي ≠ يَهْدِمُ|yabnee ≠ yahdimu|builds / destroys'],
      teach: [['Opposites (المُضَادُّ)', '<p>The question reads <span class="ar">هَاتِ مُضَادَّ كَلِمَةِ …</span> or <span class="ar">مَا عَكْسُ …؟</span> As with synonyms, keep the <b>same form</b>: <span class="ar">النَّجَاحُ ← الفَشَلُ</span>, <span class="ar">يَبْنِي ← يَهْدِمُ</span>.</p><div class="tip">Opposites help you write well: <span class="ar">العِلْمُ يَبْنِي وَالجَهْلُ يَهْدِمُ</span>. This pairing of opposites is called <span class="ar">الطِّبَاقُ</span> in rhetoric.</div>', [['مُضَادُّ «الأَمَل»: اليَأْس', 'opposite of hope: despair'], ['مُضَادُّ «قَدِيم»: حَدِيث', 'opposite of old: modern'], ['العِلْمُ نُورٌ وَالجَهْلُ ظَلَامٌ', 'knowledge is light and ignorance is darkness']]]],
      q: [
        ['c', 'The opposite of غَنِيّ is…', ['فَقِير', 'كَرِيم', 'قَوِيّ', 'سَعِيد']],
        ['c', 'The opposite of النَّجَاح is…', ['الفَشَل', 'الفَوْز', 'التَّفَوُّق', 'العَمَل']],
        ['c', 'The opposite of الصِّدْق is…', ['الكَذِب', 'الحَقّ', 'الأَمَانَة', 'الوَفَاء']],
        ['c', 'The opposite of يَبْنِي is…', ['يَهْدِمُ', 'يَصْنَعُ', 'يَعْمَلُ', 'يَرْفَعُ']],
        ['c', 'The opposite of اِقْتَرَبَ is…', ['اِبْتَعَدَ', 'وَصَلَ', 'دَخَلَ', 'جَلَسَ']],
        ['c', 'The opposite of الأَمَل is…', ['اليَأْس', 'الرَّجَاء', 'الحُلْم', 'الفَرَح']],
        ['c', 'In العِلْمُ يَبْنِي وَالجَهْلُ يَهْدِمُ, which pairs are opposites?', ['العِلْم / الجَهْل and يَبْنِي / يَهْدِمُ', 'only العِلْم / يَبْنِي', 'there are no opposites', 'only يَبْنِي / الجَهْل']],
        ['m', [['قَوِيّ', 'ضَعِيف'], ['الحَرْب', 'السِّلْم'], ['صَعْب', 'سَهْل'], ['قَدِيم', 'حَدِيث'], ['الكَرَم', 'البُخْل']]]
      ] },
    { id: 'u8bl3', kind: 'vocab', glyph: 'مُفْرَد', title: 'Singular and plural of words', desc: 'هَاتِ مُفْرَدَ … / جَمْعَ …: plurals you meet in exam texts.',
      v: ['مَعْلَم ← مَعَالِمُ|maʿlam → maʿaalim|landmark → landmarks', 'سِرّ ← أَسْرَارٌ|sirr → asraar|secret → secrets', 'عَادَة ← عَادَاتٌ|ʿaada → ʿaadaat|custom → customs', 'تَقْلِيد ← تَقَالِيدُ|taqleed → taqaaleed|tradition → traditions', 'شَعْب ← شُعُوبٌ|shaʿb → shuʿoob|people → peoples', 'عَالِم ← عُلَمَاءُ|ʿaalim → ʿulamaaʾ|scholar → scholars', 'حَضَارَة ← حَضَارَاتٌ|ḥaḍaara → ḥaḍaaraat|civilisation → civilisations', 'فِكْرَة ← أَفْكَارٌ|fikra → afkaar|idea → ideas', 'قِيمَة ← قِيَمٌ|qeema → qiyam|value → values', 'جِيل ← أَجْيَالٌ|jeel → ajyaal|generation → generations', 'مَصْدَر ← مَصَادِرُ|maṣdar → maṣaadir|source → sources', 'أَثَر ← آثَارٌ|athar → aathaar|trace → ruins, traces'],
      teach: [['Singular and plural in the exam', '<p>The question <span class="ar">هَاتِ مُفْرَدَ «مَعَالِم»</span> asks for the singular; <span class="ar">هَاتِ جَمْعَ «فِكْرَة»</span> asks for the plural. Many exam plurals are broken, so learn them in pairs.</p><div class="tip">Patterns help: <span class="ar">مَفْعَل ← مَفَاعِل</span> (<span class="ar">مَعْلَم ← مَعَالِم، مَصْدَر ← مَصَادِر</span>), <span class="ar">فِعْلَة ← أَفْعَال</span> (<span class="ar">فِكْرَة ← أَفْكَار</span>), <span class="ar">فَاعِل ← فُعَلَاء</span> for people (<span class="ar">عَالِم ← عُلَمَاء</span>).</div>', [['زُرْنَا مَعَالِمَ المَدِينَةِ', 'we visited the city’s landmarks'], ['نَحْتَرِمُ عَادَاتِ الآبَاءِ وَتَقَالِيدَهُمْ', 'we respect the customs and traditions of our fathers'], ['تَنْتَقِلُ القِيَمُ مِنْ جِيلٍ إِلَى جِيلٍ', 'values pass from generation to generation']]]],
      q: [
        ['c', 'The singular of مَعَالِم is…', ['مَعْلَم', 'مَعْلُوم', 'عِلْم', 'مُعَلِّم']],
        ['c', 'The singular of أَسْرَار is…', ['سِرّ', 'سَرِير', 'سُرُور', 'أَسَر']],
        ['c', 'The singular of عُلَمَاء is…', ['عَالِم', 'عِلْم', 'مُعَلِّم', 'عَلَم']],
        ['c', 'The plural of فِكْرَة is…', ['أَفْكَار', 'فِكَر', 'فُكُور', 'فِكْرَات']],
        ['c', 'The plural of جِيل is…', ['أَجْيَال', 'جُيُول', 'جِيلَات', 'أَجْوَال']],
        ['c', 'The plural of مَصْدَر is…', ['مَصَادِر', 'مَصْدَرُونَ', 'صُدُور', 'مَصَادِير']],
        ['c', 'The singular of تَقَالِيد is…', ['تَقْلِيد', 'تَقَلُّد', 'قَلَادَة', 'تَقْلِيدَة']],
        ['b', 'Build: we visited the landmarks of the city', 'زُرْنَا مَعَالِمَ المَدِينَةِ', 'مَعْلَمَ']
      ] },
    { id: 'u8bl4', kind: 'grammar', glyph: 'مُعْجَم', title: 'Using the dictionary', desc: 'Find the root first, then look the word up.',
      teach: [['How a dictionary works', '<p>Arabic dictionaries (<span class="ar">المُعْجَم</span>) list words under their <b>root</b>. To look up <span class="ar">اِسْتِقْبَال</span>, find the root <span class="ar">ق ب ل</span> and go to the letter <span class="ar">ق</span>.</p><p>Weak letters: <b>return</b> an alif to its root letter: <span class="ar">قَالَ ← ق و ل</span>, <span class="ar">مِيزَان ← و ز ن</span>, <span class="ar">اِتَّصَلَ ← و ص ل</span>, <span class="ar">مُسْتَشْفَى ← ش ف ي</span>.</p><div class="tip">A doubled letter is two root letters: <span class="ar">مَدَّ ← م د د</span>. A hamza on alif is a root letter: <span class="ar">أَكَلَ ← أ ك ل</span>.</div>', [['اِسْتِقْبَال ← ق ب ل', 'reception: look under ق'], ['مِيعَاد ← و ع د', 'appointment: look under و'], ['اِتِّفَاق ← و ف ق', 'agreement: look under و'], ['قِيمَة ← ق و م', 'value: look under ق'], ['مُحَادَثَة ← ح د ث', 'conversation: look under ح']]]],
      q: [
        ['c', 'Under which root do you find اِسْتِقْبَال?', ['ق ب ل', 'س ق ب', 'ق ب ا', 'س ت ق']],
        ['c', 'Under which root do you find مِيزَان?', ['و ز ن', 'م ز ن', 'ي ز ن', 'م ي ز']],
        ['c', 'Under which root do you find اِتَّصَلَ?', ['و ص ل', 'ت ص ل', 'ا ت ص', 'ص ل ل']],
        ['c', 'Under which root do you find قِيمَة?', ['ق و م', 'ق ي م', 'ق م ة', 'ق ي ة']],
        ['c', 'Under which root do you find مُحَادَثَة?', ['ح د ث', 'م ح د', 'ح ا د', 'د ث ة']],
        ['c', 'Under which root do you find مَدَّ?', ['م د د', 'م د ا', 'م د', 'م ا د']],
        ['c', 'Under which root do you find مُسْتَشْفَى?', ['ش ف ي', 'س ت ش', 'ش ف ا', 'م ش ف']],
        ['c', 'Under which letter do you look for الاِسْتِعْمَال?', ['ع', 'ا', 'س', 'ت']]
      ] },
    { id: 'u8bl5', kind: 'grammar', glyph: 'فِكْرَة', title: 'Main idea and supporting ideas', desc: 'الفِكْرَةُ الرَّئِيسَةُ وَالأَفْكَارُ الفَرْعِيَّةُ.',
      teach: [['Finding the main idea', '<p>The <b>main idea</b> (<span class="ar">الفِكْرَةُ الرَّئِيسَةُ</span>) is what the whole paragraph is about. It is often in the first or the last sentence. <b>Supporting ideas</b> (<span class="ar">الأَفْكَارُ الفَرْعِيَّةُ</span>) give reasons, examples and details.</p><div class="tip">Test: if a sentence could be the <b>title</b> of the paragraph, it is the main idea. An example, a number or a name is usually a supporting detail. A title (<span class="ar">عُنْوَان</span>) is short and covers everything.</div>', [['لِلنَّخْلَةِ فَوَائِدُ كَثِيرَةٌ', 'the palm tree has many benefits: main idea'], ['نَأْكُلُ ثَمَرَهَا', 'we eat its fruit: support'], ['وَنَصْنَعُ مِنْ سَعَفِهَا السِّلَالَ', 'we make baskets from its fronds: support'], ['عُنْوَانٌ مُنَاسِبٌ: فَوَائِدُ النَّخْلَةِ', 'a good title: the benefits of the palm tree']]]],
      q: [
        ['c', 'Paragraph: لِلنَّخْلَةِ فَوَائِدُ كَثِيرَةٌ. نَأْكُلُ ثَمَرَهَا، وَنَسْتَظِلُّ بِظِلِّهَا، وَنَصْنَعُ مِنْ سَعَفِهَا السِّلَالَ. What is the main idea?', ['the palm tree has many benefits', 'we eat dates', 'baskets are made of fronds', 'the palm gives shade']],
        ['c', 'Which is the best title for the same paragraph?', ['فَوَائِدُ النَّخْلَةِ', 'السِّلَالُ', 'ظِلُّ الشَّجَرَةِ', 'أَكْلُ التَّمْرِ']],
        ['c', 'Paragraph: يَسْتَيْقِظُ سَعِيدٌ مُبَكِّرًا، وَيُرَتِّبُ سَرِيرَهُ، وَيُرَاجِعُ دُرُوسَهُ. إِنَّهُ طَالِبٌ مُنَظَّمٌ. The main idea is…', ['Saeed is an organised student', 'Saeed wakes up early', 'Saeed makes his bed', 'Saeed reviews his lessons']],
        ['c', 'Where is the main idea often found?', ['in the first or last sentence', 'always in the middle', 'in the longest word', 'in the title of the next paragraph']],
        ['c', 'A sentence that gives an example is usually…', ['a supporting idea', 'the main idea', 'the title', 'the conclusion of the book']],
        ['c', 'What does الأَفْكَارُ الفَرْعِيَّةُ mean?', ['supporting ideas', 'the main idea', 'the title', 'the writer’s feelings']]
      ] },
    { id: 'u8bl6', kind: 'grammar', glyph: 'سِيَاق', title: 'Meaning from context, feelings and purpose', desc: 'السِّيَاقُ، العَاطِفَةُ، الهَدَفُ.',
      teach: [
        ['Meaning from context (السِّيَاقُ)', '<p>When you do not know a word, read the words around it. In <span class="ar">كَانَ الطِّفْلُ جَائِعًا فَالْتَهَمَ الطَّعَامَ بِسُرْعَةٍ</span>, the child was hungry and ate fast, so <span class="ar">اِلْتَهَمَ</span> means “devoured”.</p><div class="tip">One word can change meaning with context: <span class="ar">عَيْن</span> is an eye, but <span class="ar">عَيْنُ المَاءِ</span> is a spring.</div>', [['فَالْتَهَمَ الطَّعَامَ بِسُرْعَةٍ', 'devoured: from “hungry” and “fast”'], ['شَرِبْنَا مِنْ عَيْنِ المَاءِ', 'we drank from the spring'], ['دَمَعَتْ عَيْنُهُ', 'his eye watered']]],
        ['Feelings and purpose (العَاطِفَةُ وَالهَدَفُ)', '<p>The writer’s <b>feeling</b> (<span class="ar">العَاطِفَة</span>) shows in strong words: <span class="ar">الحُبّ، الحُزْن، الفَخْر، الحَنِين، الإِعْجَاب، الغَضَب</span>. The <b>purpose</b> (<span class="ar">الهَدَف</span>) is why the text was written: to inform, to persuade, to describe or to tell a story.</p>', [['وَطَنِي أَنْتَ فَخْرِي وَعِزِّي', 'my homeland, you are my pride: فَخْر'], ['اِشْتَقْتُ إِلَى بَيْتِ جَدِّي', 'I missed my grandfather’s house: حَنِين'], ['حَافِظُوا عَلَى المَاءِ!', 'save water!: to persuade']]]
      ],
      q: [
        ['c', 'In كَانَ الطِّفْلُ جَائِعًا فَالْتَهَمَ الطَّعَامَ, the verb اِلْتَهَمَ means…', ['devoured', 'refused', 'cooked', 'bought']],
        ['c', 'In شَرِبْنَا مِنْ عَيْنِ المَاءِ, the word عَيْن means…', ['a spring', 'an eye', 'a cup', 'a river bank']],
        ['c', 'In كَانَ الجَوُّ قَائِظًا فَبَحَثْنَا عَنْ ظِلٍّ, the word قَائِظ means…', ['very hot', 'very cold', 'rainy', 'dark']],
        ['c', 'Which feeling is in وَطَنِي أَنْتَ فَخْرِي وَعِزِّي?', ['pride (الفَخْر)', 'sadness (الحُزْن)', 'anger (الغَضَب)', 'fear (الخَوْف)']],
        ['c', 'Which feeling is in اِشْتَقْتُ إِلَى بَيْتِ جَدِّي وَأَيَّامِ طُفُولَتِي?', ['longing (الحَنِين)', 'pride (الفَخْر)', 'anger (الغَضَب)', 'joy (الفَرَح)']],
        ['c', 'What is the purpose of حَافِظُوا عَلَى المَاءِ، فَهُوَ سِرُّ الحَيَاةِ?', ['to persuade', 'to tell a story', 'to describe a place', 'to complain']],
        ['c', 'What does العَاطِفَة mean in a text question?', ['the writer’s feeling', 'the main idea', 'the title', 'the type of text']]
      ] },
    { id: 'u8bl7', kind: 'grammar', glyph: 'نَصّ', title: 'Types of text', desc: 'Narrative, descriptive, persuasive and informative texts.',
      teach: [['Four types (أَنْمَاطُ النُّصُوصِ)', '<p><span class="ar">السَّرْدِيّ</span> narrative: tells events in order, many past verbs and time words (<span class="ar">ثُمَّ، بَعْدَ ذَلِكَ، فِي اليَوْمِ التَّالِي</span>).<br><span class="ar">الوَصْفِيّ</span> descriptive: paints a picture, many adjectives and similes.<br><span class="ar">الحِجَاجِيّ</span> persuasive: gives an opinion with reasons and evidence (<span class="ar">لِأَنَّ، لِذَلِكَ، إِذَنْ، الدَّلِيلُ عَلَى ذَلِكَ</span>).<br><span class="ar">التَّفْسِيرِيّ</span> informative: explains facts and numbers clearly.</p>', [['فِي صَبَاحِ يَوْمٍ مُشْمِسٍ خَرَجَ سَالِمٌ…', 'narrative'], ['البَحْرُ أَزْرَقُ صَافٍ كَالسَّمَاءِ', 'descriptive'], ['يَجِبُ أَنْ نَقْرَأَ لِأَنَّ القِرَاءَةَ تُوَسِّعُ العَقْلَ', 'persuasive'], ['يَتَكَوَّنُ المَاءُ مِنَ الهِيدْرُوجِينِ وَالأُكْسِجِينِ', 'informative']]]],
      q: [
        ['c', 'A text that tells events in order is…', ['سَرْدِيّ', 'وَصْفِيّ', 'حِجَاجِيّ', 'تَفْسِيرِيّ']],
        ['c', 'A text that gives an opinion with reasons is…', ['حِجَاجِيّ', 'سَرْدِيّ', 'وَصْفِيّ', 'تَفْسِيرِيّ']],
        ['c', 'Which text type is البَحْرُ أَزْرَقُ صَافٍ كَالسَّمَاءِ؟', ['وَصْفِيّ', 'سَرْدِيّ', 'حِجَاجِيّ', 'تَفْسِيرِيّ']],
        ['c', 'Which text type is يَتَكَوَّنُ المَاءُ مِنَ الهِيدْرُوجِينِ وَالأُكْسِجِينِ؟', ['تَفْسِيرِيّ', 'سَرْدِيّ', 'وَصْفِيّ', 'حِجَاجِيّ']],
        ['c', 'Which words are typical of a persuasive text?', ['لِأَنَّ، لِذَلِكَ، إِذَنْ', 'كَانَ يَا مَا كَانَ', 'أَزْرَقُ، جَمِيلٌ، وَاسِعٌ', 'وَاحِد، اِثْنَانِ، ثَلَاثَة']],
        ['c', 'A narrative text uses many…', ['past verbs and time words', 'numbers and facts', 'commands', 'questions']]
      ] },
    { id: 'u8bl8', kind: 'review', title: 'Revision: Grade 10 and 11', desc: 'Five verbs, naṣb and jazm, passive, ḥāl, tamyīz and the reading skills.', from: ['u8l1', 'u8l2', 'u8l3', 'u8l4', 'u8l5', 'u8bl1', 'u8bl2', 'u8bl4', 'u8bl5'] },
    { id: 'u8bl9', kind: 'read', title: 'Reading: Reading feeds the mind', desc: 'An exam-style article with full questions.',
      text: { title: 'القِرَاءَةُ غِذَاءُ العَقْلِ', lines: [
        ['القِرَاءَةُ نَافِذَةٌ يُطِلُّ مِنْهَا الإِنْسَانُ عَلَى العَالَمِ.', 'Reading is a window through which a person looks out on the world.'],
        ['فَهِيَ تَنْقُلُهُ إِلَى أَمَاكِنَ لَمْ يَزُرْهَا، وَتُعَرِّفُهُ بِشُعُوبٍ لَمْ يَلْتَقِ بِهَا.', 'It takes him to places he has not visited and introduces him to peoples he has not met.'],
        ['وَقَدْ أَثْبَتَتِ الدِّرَاسَاتُ أَنَّ القَارِئَ أَوْسَعُ خَيَالًا وَأَقْدَرُ عَلَى التَّعْبِيرِ.', 'Studies have shown that a reader has a wider imagination and is better at expressing himself.'],
        ['وَلِذَلِكَ أَطْلَقَتْ دَوْلَةُ الإِمَارَاتِ «تَحَدِّيَ القِرَاءَةِ العَرَبِيِّ»، فَشَارَكَ فِيهِ مَلَايِينُ الطُّلَّابِ.', 'That is why the UAE launched the “Arab Reading Challenge”, and millions of students took part.'],
        ['غَيْرَ أَنَّ بَعْضَ الشَّبَابِ يَنْشَغِلُونَ اليَوْمَ بِالهَوَاتِفِ عَنِ الكُتُبِ.', 'However, some young people today are busy with phones instead of books.'],
        ['فَلْنَجْعَلْ لِلْكِتَابِ مَكَانًا فِي يَوْمِنَا، وَلَوْ صَفَحَاتٍ قَلِيلَةً، فَأُمَّةٌ تَقْرَأُ أُمَّةٌ تَرْقَى.', 'So let us give the book a place in our day, even a few pages, for a nation that reads is a nation that rises.']
      ] },
      v: ['يُطِلُّ عَلَى|yuṭillu ʿalaa|looks out on', 'أَثْبَتَ|athbata|proved', 'خَيَال|khayaal|imagination', 'أَطْلَقَ|aṭlaqa|launched', 'غَيْرَ أَنَّ|ghayra anna|however', 'يَنْشَغِلُ|yanshaghilu|is busy', 'تَرْقَى|tarqaa|rises, progresses'],
      q: [
        ['c', 'What is the main idea of the text?', ['the value of reading and a call to read', 'phones are useful', 'the history of the UAE', 'how to write a book']],
        ['c', 'What type of text is it?', ['persuasive (حِجَاجِيّ)', 'narrative (سَرْدِيّ)', 'descriptive (وَصْفِيّ)', 'a poem']],
        ['c', 'Which evidence does the writer give?', ['studies and the Arab Reading Challenge', 'a story about his grandfather', 'a poem', 'no evidence']],
        ['c', 'A synonym of تَرْقَى is…', ['تَتَقَدَّمُ', 'تَتَأَخَّرُ', 'تَقْرَأُ', 'تَنَامُ']],
        ['c', 'The opposite of أَوْسَع is…', ['أَضْيَق', 'أَكْبَر', 'أَطْوَل', 'أَجْمَل']],
        ['c', 'The singular of شُعُوب is…', ['شَعْب', 'شِعْب', 'شُعْبَة', 'شَعَب']],
        ['c', 'In القِرَاءَةُ نَافِذَةٌ, what kind of image is نَافِذَة?', ['a simile without “like” (تَشْبِيهٌ بَلِيغٌ)', 'a real window', 'a number', 'an opposite']],
        ['c', 'In لَمْ يَزُرْهَا, why is it يَزُرْ and not يَزُورُ?', ['لَمْ gives a sukūn and the long و drops', 'it is a command', 'it is plural', 'it is passive']]
      ] },
    { id: 'u8bl10', kind: 'write', title: 'Writing: answer text questions', desc: 'Write full-sentence answers, the way the exam wants them.',
      write: { title: 'Answering in full sentences', task: 'Read the text “Reading feeds the mind” again. Answer in Arabic, in full sentences: 1) What is the main idea? 2) Give two benefits of reading from the text. 3) Give a synonym of يَنْشَغِلُ and the opposite of قَلِيلَة. 4) Do you agree with the writer? Give one reason.',
        hints: [['الفِكْرَةُ الرَّئِيسَةُ هِيَ …', 'the main idea is …'], ['مِنْ فَوَائِدِ القِرَاءَةِ …', 'among the benefits of reading …'], ['مُرَادِفُ … هُوَ …', 'a synonym of … is …'], ['أَتَّفِقُ مَعَ الكَاتِبِ لِأَنَّ …', 'I agree with the writer because …']],
        check: ['Every answer is a full sentence', 'I took the benefits from the text', 'My synonym and opposite have the same form as the word', 'I gave a reason with لِأَنَّ'],
        model: '١- الفِكْرَةُ الرَّئِيسَةُ هِيَ أَهَمِّيَّةُ القِرَاءَةِ وَالدَّعْوَةُ إِلَيْهَا.\n٢- مِنْ فَوَائِدِ القِرَاءَةِ أَنَّهَا تُوَسِّعُ الخَيَالَ، وَتُقَوِّي القُدْرَةَ عَلَى التَّعْبِيرِ.\n٣- مُرَادِفُ «يَنْشَغِلُ» يَنْصَرِفُ، وَمُضَادُّ «قَلِيلَة» كَثِيرَة.\n٤- أَتَّفِقُ مَعَ الكَاتِبِ لِأَنَّ الكِتَابَ يُعَلِّمُنَا مَا لَا نَجِدُهُ فِي الهَاتِفِ.',
        modelEn: '1) The main idea is the importance of reading and a call to read. 2) Reading widens the imagination and strengthens expression. 3) A synonym of “is busy” is “turns away”; the opposite of “few” is “many”. 4) I agree with the writer because a book teaches us what we do not find on a phone.' } },
    { id: 'u8bt', kind: 'test', title: 'Exam: the text maze', desc: 'Synonyms, opposites, singular and plural, roots and the dictionary, ideas, feelings and text types.' }
  ]
});
