/* Intensive sessions: 90-minute lesson plans for a teacher sitting with the student.
   Rules, drills, readings and writing tasks come from the course itself; warm-ups and speaking prompts are written for the session. */
ABJAD.sessions = [
  { id: 's1', title: 'Letters and vowels', ar: 'الحُرُوفُ وَالحَرَكَاتُ', units: ['u1', 'u2'],
    goal: 'Read any vowelled word letter by letter, then smoothly. Know the long vowels, shadda, tanwīn and the sun and moon letters.',
    parts: [
      { min: 10, kind: 'warm', title: 'Warm-up: letter flash', steps: ['Open Notes › The alphabet chart. Point at ten letters at random; the student says each name and sound.', 'Dictate six letters. The student writes each one in its start, middle and end forms.'] },
      { min: 15, kind: 'rules', title: 'On the board: vowels and signs', from: ['u2l1', 'u2l2', 'u2l3', 'u2l4', 'u2l5', 'u2l8'] },
      { min: 20, kind: 'drill', title: 'Drill: read and choose', from: ['u1l8', 'u1l9', 'u2l1', 'u2l2', 'u2l3', 'u2l4', 'u2l5', 'u2l6', 'u2l7', 'u2l8'] },
      { min: 15, kind: 'read', title: 'Reading aloud', from: ['u2l9', 'u2x1'] },
      { min: 10, kind: 'speak', title: 'Build the word', steps: ['The student reads each step aloud, faster each time.'], items: [
        ['كَ، كِ، كُ، كِتَابٌ', 'ka, ki, ku, kitaab (book)'], ['دَ، دَا، دَارٌ', 'da, daa, daar (house)'], ['قَ، قَلَ، قَلَمٌ', 'qa, qala, qalam (pen)'],
        ['شَمْسٌ، الشَّمْسُ', 'shams, ash-shams: a sun letter'], ['قَمَرٌ، القَمَرُ', 'qamar, al-qamar: a moon letter'], ['مُعَلِّمٌ، مُعَلِّمَةٌ', 'muʿallim, muʿallima'],
        ['بَيْتٌ، بَيْتًا، بَيْتٍ', 'baytun, baytan, baytin']] },
      { min: 15, kind: 'write', title: 'Dictation', task: 'The teacher reads each word twice. The student writes it with every vowel mark, then reads it back.', items: [
        ['كَتَبَ', 'he wrote'], ['مَدْرَسَةٌ', 'a school'], ['الشَّمْسُ', 'the sun'], ['القَمَرُ', 'the moon'], ['سَيَّارَةٌ', 'a car'], ['مُعَلِّمٌ', 'a teacher'], ['سَمَاءٌ', 'a sky'], ['نُورٌ', 'light']] },
      { min: 5, kind: 'quiz', title: 'Quick check on screen', lesson: 'u2r' }
    ], hw: 'Finish any Unit 1 and 2 stages still open. Open Vocabulary 1 (Fruit) and do the flashcards.' },

  { id: 's2', title: 'First words and sentences', ar: 'الكَلِمَاتُ وَالجُمَلُ الأُولَى', units: ['u3', 'u4'],
    goal: 'Introduce yourself, talk about family, school and home, and build correct sentences with adjectives, “my / your” and the iḍāfa.',
    parts: [
      { min: 10, kind: 'warm', title: 'Warm-up: questions and answers', steps: ['Greet each other: السَّلَامُ عَلَيْكُمْ، كَيْفَ حَالُكَ؟', 'Ask the questions below. The student answers each one in a full sentence.'], items: [
        ['مَا اسْمُكَ؟', 'What is your name?'], ['كَمْ عُمْرُكَ؟', 'How old are you?'], ['أَيْنَ تَسْكُنُ؟', 'Where do you live?'],
        ['كَمْ أَخًا عِنْدَكَ؟', 'How many brothers do you have?'], ['مَا لَوْنُ حَقِيبَتِكَ؟', 'What colour is your bag?'], ['مَاذَا تُحِبُّ أَنْ تَأْكُلَ؟', 'What do you like to eat?']] },
      { min: 15, kind: 'rules', title: 'On the board: building sentences', from: ['u4l2', 'u4l4', 'u4l5', 'u4l6', 'u4l7', 'u4l9'] },
      { min: 20, kind: 'drill', title: 'Drill', from: ['u3l1', 'u3l2', 'u3l4', 'u3l5', 'u4l1', 'u4l2', 'u4l3', 'u4l4', 'u4l5', 'u4l6', 'u4l7', 'u4l8', 'u4l9'] },
      { min: 15, kind: 'read', title: 'Reading', from: ['u4l10', 'u4x1'] },
      { min: 10, kind: 'speak', title: 'Speaking: describe it', items: [
        ['صِفْ غُرْفَتَكَ: مَاذَا فِيهَا؟', 'Describe your room: what is in it?'], ['صِفْ صَدِيقَكَ: مَا اسْمُهُ؟ كَيْفَ هُوَ؟', 'Describe your friend: his name and what he is like.'],
        ['أَيْنَ المِفْتَاحُ؟ اِسْتَعْمِلْ: عَلَى، تَحْتَ، بِجَانِبِ', 'Where is the key? Use on, under, next to.'], ['قَدِّمْ أُسْرَتَكَ فِي خَمْسِ جُمَلٍ.', 'Introduce your family in five sentences.']] },
      { min: 15, kind: 'write', title: 'Writing', lesson: 'u4l11' },
      { min: 5, kind: 'quiz', title: 'Quick check on screen', lesson: 'u4r' }
    ], hw: 'Finish the Unit 3 and 4 stages. Open Vocabulary 7 (Around the house) and 15 (School things).' },

  { id: 's3', title: 'Verbs in every tense', ar: 'الفِعْلُ فِي كُلِّ الأَزْمِنَةِ', units: ['u5'],
    goal: 'Use past, present and future verbs with every person, say “not” in each tense, and give commands.',
    parts: [
      { min: 10, kind: 'warm', title: 'Warm-up: past, present, command', steps: ['The teacher says the past verb. The student gives the present and the command. Then swap roles.'], items: [
        ['ذَهَبَ، يَذْهَبُ، اِذْهَبْ', 'go'], ['كَتَبَ، يَكْتُبُ، اُكْتُبْ', 'write'], ['جَلَسَ، يَجْلِسُ، اِجْلِسْ', 'sit'], ['فَتَحَ، يَفْتَحُ، اِفْتَحْ', 'open'],
        ['شَرِبَ، يَشْرَبُ، اِشْرَبْ', 'drink'], ['دَخَلَ، يَدْخُلُ، اُدْخُلْ', 'enter'], ['لَعِبَ، يَلْعَبُ، اِلْعَبْ', 'play'], ['فَهِمَ، يَفْهَمُ، اِفْهَمْ', 'understand']] },
      { min: 15, kind: 'rules', title: 'On the board: the verb', from: ['u5l1', 'u5l2', 'u5l3', 'u5l5', 'u5l6', 'u5l7'] },
      { min: 20, kind: 'drill', title: 'Drill', from: ['u5l1', 'u5l2', 'u5l3', 'u5l5', 'u5l6', 'u5l7', 'u5l8'] },
      { min: 15, kind: 'read', title: 'Reading', from: ['u5x1', 'u5x2'] },
      { min: 10, kind: 'speak', title: 'Speaking: my day', items: [
        ['مَاذَا فَعَلْتَ أَمْسِ؟ قُلْ خَمْسَ جُمَلٍ.', 'What did you do yesterday? Say five sentences.'], ['مَاذَا تَفْعَلُ كُلَّ صَبَاحٍ؟', 'What do you do every morning?'],
        ['مَاذَا سَتَفْعَلُ فِي العُطْلَةِ؟', 'What will you do in the holiday?'], ['أَعْطِ صَدِيقَكَ ثَلَاثَ نَصَائِحَ قَبْلَ الاِمْتِحَانِ.', 'Give a friend three pieces of advice before an exam.']] },
      { min: 15, kind: 'write', title: 'Writing', lesson: 'u5l11' },
      { min: 5, kind: 'quiz', title: 'Quick check on screen', lesson: 'u5r' }
    ], hw: 'Finish the Unit 5 stages. Open Vocabulary 17 (Everyday actions).' },

  { id: 's4', title: 'Nouns, numbers and everyday Arabic', ar: 'الأَسْمَاءُ وَالأَعْدَادُ وَالحَيَاةُ اليَوْمِيَّةُ', units: ['u6', 'u6b'],
    goal: 'Use the dual and the plurals, count to 1000, compare things, and handle directions, shopping and the weather.',
    parts: [
      { min: 10, kind: 'warm', title: 'Warm-up: plural ping-pong', steps: ['The teacher says a singular; the student says the plural. Then swap.'], items: [
        ['كِتَابٌ، كُتُبٌ', 'book'], ['وَلَدٌ، أَوْلَادٌ', 'boy'], ['مَدِينَةٌ، مُدُنٌ', 'city'], ['صَدِيقٌ، أَصْدِقَاءُ', 'friend'],
        ['يَوْمٌ، أَيَّامٌ', 'day'], ['شَجَرَةٌ، أَشْجَارٌ', 'tree'], ['مُعَلِّمٌ، مُعَلِّمُونَ', 'teacher'], ['طَالِبَةٌ، طَالِبَاتٌ', 'student (girl)']] },
      { min: 15, kind: 'rules', title: 'On the board', from: ['u6l1', 'u6l2', 'u6l3', 'u6l6', 'u6l7', 'u6bl2', 'u6bl6'] },
      { min: 20, kind: 'drill', title: 'Drill', from: ['u6l1', 'u6l2', 'u6l3', 'u6l6', 'u6l7', 'u6bl2', 'u6bl5', 'u6bl6', 'u6bl8'] },
      { min: 15, kind: 'read', title: 'Reading', from: ['u6x2', 'u6bx1'] },
      { min: 10, kind: 'speak', title: 'Speaking: role play', items: [
        ['أَنْتَ فِي السُّوقِ: اِسْأَلْ عَنِ السِّعْرِ، وَاشْتَرِ شَيْئًا.', 'At the market: ask the price and buy something.'], ['اِسْأَلْ عَنِ الطَّرِيقِ إِلَى المُسْتَشْفَى، ثُمَّ اشْرَحِ الطَّرِيقَ إِلَى المَدْرَسَةِ.', 'Ask the way to the hospital, then explain the way to your school.'],
        ['قَارِنْ بَيْنَ الصَّيْفِ وَالشِّتَاءِ فِي الإِمَارَاتِ.', 'Compare summer and winter in the UAE.'], ['كَيْفَ كَانَ الطَّقْسُ أَمْسِ؟', 'What was the weather like yesterday?']] },
      { min: 15, kind: 'write', title: 'Writing', lesson: 'u6l9' },
      { min: 5, kind: 'quiz', title: 'Quick check on screen', lesson: 'u6bl9' }
    ], hw: 'Finish the Unit 6 and 7 stages. Open Vocabulary 12 (Places in town) and 13 (Nature and weather).' },

  { id: 's5', title: 'The endings: iʿrāb', ar: 'الإِعْرَابُ', units: ['u6c', 'u7'],
    goal: 'Hear and say the right last vowel for the subject, the object, after a preposition and in the iḍāfa, then parse sentences with كَانَ, إِنَّ and the five nouns.',
    parts: [
      { min: 10, kind: 'warm', title: 'Warm-up: say the endings', steps: ['Write each sentence on the board without its last vowels. The student reads it with the right endings and says why.'], items: [
        ['ذَهَبَ الوَلَدُ إِلَى المَدْرَسَةِ.', 'The boy went to school.'], ['قَرَأَتْ فَاطِمَةُ القِصَّةَ.', 'Fatima read the story.'], ['بَابُ البَيْتِ كَبِيرٌ.', 'The door of the house is big.'],
        ['كَانَ الجَوُّ جَمِيلًا.', 'The weather was lovely.'], ['إِنَّ العِلْمَ نُورٌ.', 'Knowledge is light.'], ['جَاءَ أَبُو سَالِمٍ.', 'Abu Salem came.']] },
      { min: 15, kind: 'rules', title: 'On the board', from: ['u6cl2', 'u6cl3', 'u6cl4', 'u6cl5', 'u7l3', 'u7l4', 'u7l6', 'u7l7', 'u7l8'] },
      { min: 20, kind: 'drill', title: 'Drill', from: ['u6cl2', 'u6cl3', 'u6cl4', 'u6cl5', 'u6cl6', 'u6cl8', 'u7l3', 'u7l4', 'u7l5', 'u7l6', 'u7l7', 'u7l8', 'u7l9'] },
      { min: 15, kind: 'read', title: 'Reading', from: ['u6cx1', 'u7x1'] },
      { min: 10, kind: 'speak', title: 'Parse it aloud', items: [
        ['أَكَلَ الطِّفْلُ التُّفَّاحَةَ.', 'Name the verb, the doer and the object.'], ['المُعَلِّمُ فِي الفَصْلِ.', 'Name the subject and the predicate.'],
        ['أَصْبَحَ الجَوُّ بَارِدًا.', 'Name أَصْبَحَ, its noun and its predicate.'], ['لَعَلَّ المَطَرَ قَرِيبٌ.', 'Name لَعَلَّ, its noun and its predicate.'],
        ['سَلَّمْتُ عَلَى أَخِيكَ.', 'Why أَخِيكَ and not أَخُوكَ? (after a preposition)']] },
      { min: 15, kind: 'write', title: 'Writing with endings', task: 'Write six sentences about your school day with every last vowel. Under each one, mark the doer (فَاعِل), the object (مَفْعُول بِهِ) and any word after a preposition.', model: 'دَخَلَ المُعَلِّمُ الفَصْلَ.\nكَتَبَ الطُّلَّابُ الدَّرْسَ.\nجَلَسْتُ بِجَانِبِ صَدِيقِي.\nكَانَ الدَّرْسُ مُمْتِعًا.\nإِنَّ مُعَلِّمَنَا صَبُورٌ.\nرَجَعْتُ إِلَى البَيْتِ سَعِيدًا.' },
      { min: 5, kind: 'quiz', title: 'Quick check on screen', lesson: 'u6cl9' }
    ], hw: 'Finish the Unit 8 and 9 stages. Read the notes for Unit 9 once more.' },

  { id: 's6', title: 'Verb patterns and Grade 10–11 grammar', ar: 'أَوْزَانُ الفِعْلِ وَقَوَاعِدُ الصَّفِّ العَاشِرِ', units: ['u7b', 'u8'],
    goal: 'Find roots and patterns, handle weak verbs, and use the five verbs, naṣb and jazm, the passive, the ḥāl and the tamyīz.',
    parts: [
      { min: 10, kind: 'warm', title: 'Warm-up: root hunt', steps: ['For each word, the student finds the root and the pattern.'], items: [
        ['اِسْتَخْدَمَ', 'root خ د م, pattern اِسْتَفْعَلَ'], ['تَعَاوَنَ', 'root ع و ن, pattern تَفَاعَلَ'], ['أَرْسَلَ', 'root ر س ل, pattern أَفْعَلَ'],
        ['اِجْتَمَعَ', 'root ج م ع, pattern اِفْتَعَلَ'], ['دَرَّسَ', 'root د ر س, pattern فَعَّلَ'], ['مَكْتَبَةٌ', 'root ك ت ب, a place word']] },
      { min: 15, kind: 'rules', title: 'On the board', from: ['u7bl3', 'u7bl4', 'u7bl6', 'u8l1', 'u8l2', 'u8l3', 'u8l4', 'u8l5'] },
      { min: 20, kind: 'drill', title: 'Drill', from: ['u7bl2', 'u7bl3', 'u7bl4', 'u7bl6', 'u7bl7', 'u8l1', 'u8l2', 'u8l3', 'u8l4', 'u8l5', 'u8l6'] },
      { min: 15, kind: 'read', title: 'Reading', from: ['u7bx1', 'u8x1'] },
      { min: 10, kind: 'speak', title: 'Change the sentence', items: [
        ['كَتَبَ الطَّالِبُ الدَّرْسَ.', 'Make it passive. Answer: كُتِبَ الدَّرْسُ'], ['يَلْعَبُونَ', 'Put لَنْ before it. Answer: لَنْ يَلْعَبُوا'],
        ['يَقُولُ', 'Put لَمْ before it. Answer: لَمْ يَقُلْ'], ['رَجَعْتُ مِنَ المَدْرَسَةِ …', 'Finish with a ḥāl. Example: رَجَعْتُ مِنَ المَدْرَسَةِ مُتْعَبًا'],
        ['اِشْتَرَيْتُ كِيلُو …', 'Finish with a tamyīz. Example: اِشْتَرَيْتُ كِيلُو بُرْتُقَالًا']] },
      { min: 15, kind: 'write', title: 'Writing', lesson: 'u8l10' },
      { min: 5, kind: 'quiz', title: 'Quick check on screen', lesson: 'u8r' }
    ], hw: 'Finish the Unit 10 and 11 stages. Open Vocabulary 9 (Body and health) and 10 (Jobs).' },

  { id: 's7', title: 'Reading texts and Grade 12 grammar', ar: 'فَهْمُ النُّصُوصِ وَقَوَاعِدُ الصَّفِّ الثَّانِي عَشَرَ', units: ['u8b', 'u9'],
    goal: 'Read an unseen text like an exam: main idea, meaning from context, synonyms and opposites. Then the Grade 12 rules: diptotes, conditions, wonder, derived nouns and numbers.',
    parts: [
      { min: 10, kind: 'warm', title: 'Warm-up: same and opposite', steps: ['The teacher says a word; the student gives a synonym or an opposite, as asked.'], items: [
        ['سَعِيدٌ', 'synonym: فَرِحٌ'], ['قَوِيٌّ', 'opposite: ضَعِيفٌ'], ['بَدَأَ', 'synonym: شَرَعَ'], ['النَّجَاحُ', 'opposite: الفَشَلُ'], ['شُجَاعٌ', 'opposite: جَبَانٌ'], ['نَظَرَ', 'synonym: تَأَمَّلَ']] },
      { min: 15, kind: 'rules', title: 'On the board', from: ['u8bl5', 'u8bl6', 'u9l1', 'u9l2', 'u9l3', 'u9l5', 'u9l6'] },
      { min: 20, kind: 'drill', title: 'Drill', from: ['u8bl1', 'u8bl2', 'u8bl3', 'u8bl5', 'u8bl6', 'u9l1', 'u9l2', 'u9l3', 'u9l4', 'u9l5', 'u9l6', 'u9l7'] },
      { min: 15, kind: 'read', title: 'Reading', from: ['u8bx1', 'u9x1'] },
      { min: 10, kind: 'speak', title: 'Speaking', items: [
        ['مَا الفِكْرَةُ الرَّئِيسَةُ لِنَصِّ «الصَّحْرَاءُ»؟', 'What is the main idea of “The desert”?'], ['تَعَجَّبْ مِنْ جَمَالِ البَحْرِ.', 'Express wonder at the sea. Example: مَا أَجْمَلَ البَحْرَ!'],
        ['كَوِّنْ جُمْلَةَ شَرْطٍ بِـ«مَنْ» وَأُخْرَى بِـ«إِنْ».', 'Make one condition with مَنْ and one with إِنْ.'], ['فِي الفَصْلِ ١٥ طَالِبًا وَ٣ طَالِبَاتٍ.', 'Read the numbers aloud. Answer: خَمْسَةَ عَشَرَ طَالِبًا وَثَلَاثُ طَالِبَاتٍ'],
        ['كَتَبَ', 'Give the doer noun and the done-to noun. Answer: كَاتِبٌ، مَكْتُوبٌ']] },
      { min: 15, kind: 'write', title: 'Writing', lesson: 'u8bl10' },
      { min: 5, kind: 'quiz', title: 'Quick check on screen', lesson: 'u9r' }
    ], hw: 'Finish the Unit 12 and 13 stages. Read one text in the Read tab every day this week.' },

  { id: 's8', title: 'Rhetoric, writing and the final exam', ar: 'البَلَاغَةُ وَالكِتَابَةُ وَالاِمْتِحَانُ', units: ['u10', 'u11'],
    goal: 'Spot and explain simile, metaphor and metonymy, plan and write an essay, spell the hamza correctly, and practise exam timing.',
    parts: [
      { min: 10, kind: 'warm', title: 'Warm-up: what kind of image?', steps: ['The student names the image in each line and explains it in a few words.'], items: [
        ['العِلْمُ نُورٌ', 'تَشْبِيهٌ بَلِيغٌ: knowledge is like light'], ['رَأَيْتُ أَسَدًا يَخْطُبُ', 'اِسْتِعَارَةٌ: a brave man is called a lion'],
        ['فُلَانٌ كَثِيرُ الرَّمَادِ', 'كِنَايَةٌ عَنِ الكَرَمِ: he is generous'], ['الطَّالِبُ كَالنَّحْلَةِ فِي نَشَاطِهِ', 'تَشْبِيهٌ: the student is like a bee'],
        ['ضَحِكَتِ الأَزْهَارُ', 'اِسْتِعَارَةٌ: flowers do not really laugh'], ['هُوَ نَظِيفُ اليَدِ', 'كِنَايَةٌ عَنِ الأَمَانَةِ: he is honest']] },
      { min: 15, kind: 'rules', title: 'On the board', from: ['u10l1', 'u10l2', 'u10l3', 'u10l5', 'u11l1', 'u11l2', 'u11l3'] },
      { min: 20, kind: 'drill', title: 'Drill', from: ['u10l1', 'u10l2', 'u10l3', 'u10l4', 'u10l5', 'u11l1', 'u11l2', 'u11l3', 'u11l4'] },
      { min: 15, kind: 'read', title: 'Reading', from: ['u10x1', 'u11x1'] },
      { min: 10, kind: 'speak', title: 'Speaking: plan before you write', items: [
        ['اُذْكُرْ ثَلَاثَ أَفْكَارٍ لِمَقَالٍ عَنِ الوَقْتِ.', 'Give three ideas for an essay about time.'], ['اِشْرَحْ: «الوَقْتُ كَالسَّيْفِ».', 'Explain the saying “Time is like a sword”.'],
        ['مَا الفَرْقُ بَيْنَ الخَبَرِ وَالإِنْشَاءِ؟', 'What is the difference between a statement and a request? Give an example of each.'],
        ['سُؤَالٌ، يَقْرَأُ، شَيْءٌ، مَسْؤُولٌ', 'Write these on the board and explain how each hamza is written.']] },
      { min: 15, kind: 'write', title: 'Writing', lesson: 'u11l5' },
      { min: 5, kind: 'quiz', title: 'Quick check on screen', lesson: 'u10r' }
    ], hw: 'Do the Final revision stage, then try the final exam maze.' }
];
