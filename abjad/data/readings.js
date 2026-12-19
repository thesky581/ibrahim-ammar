/* Extra reading stages: two or three per unit. Each text reuses the words of its own unit, so they come back again and again.
   They are placed just before the unit's revision stage. */
(function () {
  const R = (id, title, desc, ttl, lines, v, q) => ({ id, kind: 'read', title, desc, text: { title: ttl, lines }, v, q });
  const add = {
    u2: [
      R('u2x1', 'Reading: Our house', 'Short sentences with all the vowel signs.', 'بَيْتُنَا', [
        ['هَذَا بَيْتٌ كَبِيرٌ.', 'This is a big house.'],
        ['البَيْتُ جَمِيلٌ وَجَدِيدٌ.', 'The house is beautiful and new.'],
        ['فِي البَيْتِ بَابٌ كَبِيرٌ.', 'In the house there is a big door.'],
        ['وَفِيهِ نَافِذَةٌ صَغِيرَةٌ.', 'And in it there is a small window.'],
        ['الجَوُّ حَارٌّ، وَالمَاءُ بَارِدٌ.', 'The weather is hot, and the water is cold.'],
        ['أَنَا وَلَدٌ صَغِيرٌ، وَأَبِي رَجُلٌ طَوِيلٌ.', 'I am a small boy, and my father is a tall man.']
      ], ['بَاب|baab|door', 'نَافِذَة|naafidha|window', 'بَارِد|baarid|cold', 'وَلَد|walad|boy', 'رَجُل|rajul|man'], [
        ['c', 'Is the house big or small?', ['big', 'small', 'old', 'short']],
        ['c', 'What is small in the house?', ['the window', 'the door', 'the house', 'the father']],
        ['c', 'Who is tall?', ['the father', 'the boy', 'the door', 'the window']],
        ['l', 'بَيْتٌ جَدِيدٌ', ['بَيْتٌ جَدِيدٌ', 'بَيْتٌ كَبِيرٌ', 'بَابٌ جَدِيدٌ', 'بِنْتٌ جَمِيلَةٌ']],
        ['c', 'Which word ends in tanwīn -un?', ['كَبِيرٌ', 'البَيْتُ', 'أَبِي', 'فِي']]
      ])
    ],
    u3: [
      R('u3x1', 'Reading: My family', 'Maryam talks about her family. Words from Units 3 and 4.', 'أُسْرَتِي', [
        ['اِسْمِي مَرْيَمُ، وَأَنَا طَالِبَةٌ.', 'My name is Maryam, and I am a student.'],
        ['أَسْكُنُ فِي العَيْنِ مَعَ أُسْرَتِي.', 'I live in Al Ain with my family.'],
        ['أُسْرَتِي صَغِيرَةٌ: أَبِي وَأُمِّي وَأَخِي وَأَنَا.', 'My family is small: my father, my mother, my brother and me.'],
        ['أَبِي مُعَلِّمٌ، وَأُمِّي طَبِيبَةٌ.', 'My father is a teacher, and my mother is a doctor.'],
        ['أَخِي اسْمُهُ عُمَرُ، وَعُمْرُهُ عَشْرُ سَنَوَاتٍ.', 'My brother is called Omar, and he is ten years old.'],
        ['جَدِّي وَجَدَّتِي يَسْكُنَانِ فِي بَيْتٍ قَرِيبٍ.', 'My grandfather and grandmother live in a house nearby.'],
        ['يَوْمَ الجُمُعَةِ نَأْكُلُ الغَدَاءَ عِنْدَ جَدَّتِي.', 'On Friday we have lunch at my grandmother’s.'],
        ['أُحِبُّ أُسْرَتِي كَثِيرًا.', 'I love my family very much.']
      ], ['أُسْرَة|usra|family', 'مُعَلِّم|muʿallim|teacher (man)', 'جَدَّة|jadda|grandmother', 'غَدَاء|ghadaaʾ|lunch', 'أُحِبُّ|uḥibbu|I love / I like'], [
        ['c', 'Where does Maryam live?', ['in Al Ain', 'in Dubai', 'in Abu Dhabi', 'at her grandmother’s']],
        ['c', 'What is her mother’s job?', ['doctor', 'teacher', 'student', 'engineer']],
        ['c', 'How old is Omar?', ['ten', 'eight', 'twelve', 'three']],
        ['c', 'When do they have lunch at the grandmother’s?', ['on Friday', 'every day', 'on Monday', 'in the evening']],
        ['b', 'Build: my family is small', 'أُسْرَتِي صَغِيرَةٌ', 'كَبِيرَةٌ']
      ]),
      R('u3x2', 'Reading: Sunday at school', 'A school day with colours, food and school words.', 'يَوْمُ الأَحَدِ فِي المَدْرَسَةِ', [
        ['اليَوْمُ يَوْمُ الأَحَدِ، وَأَنَا فِي المَدْرَسَةِ.', 'Today is Sunday, and I am at school.'],
        ['فَصْلِي كَبِيرٌ وَنَظِيفٌ، وَفِيهِ سَبُّورَةٌ بَيْضَاءُ.', 'My classroom is big and clean, and it has a white board.'],
        ['فِي حَقِيبَتِي كِتَابٌ وَدَفْتَرٌ وَقَلَمٌ أَزْرَقُ.', 'In my bag there is a book, a notebook and a blue pen.'],
        ['المُعَلِّمَةُ تَسْأَلُ سُؤَالًا سَهْلًا.', 'The teacher asks an easy question.'],
        ['أَنَا أَعْرِفُ الجَوَابَ!', 'I know the answer!'],
        ['بَعْدَ الدَّرْسِ نَأْكُلُ الفَطُورَ: خُبْزًا وَبَيْضًا وَمَوْزًا.', 'After the lesson we eat breakfast: bread, eggs and bananas.'],
        ['اليَوْمُ جَمِيلٌ، وَالوَاجِبُ قَصِيرٌ.', 'The day is lovely, and the homework is short.']
      ], ['سَبُّورَة|sabboora|board', 'حَقِيبَة|ḥaqeeba|bag', 'سُؤَال|suʾaal|question', 'جَوَاب|jawaab|answer', 'وَاجِب|waajib|homework', 'سَهْل|sahl|easy'], [
        ['c', 'What day is it?', ['Sunday', 'Friday', 'Monday', 'Saturday']],
        ['c', 'What colour is the pen?', ['blue', 'red', 'white', 'green']],
        ['c', 'Is the question hard?', ['no, it is easy', 'yes, it is hard', 'there is no question', 'the text does not say']],
        ['c', 'What do they eat after the lesson?', ['bread, eggs and bananas', 'rice and chicken', 'fish and bread', 'dates and coffee']],
        ['l', 'سُؤَالٌ سَهْلٌ', ['سُؤَالٌ سَهْلٌ', 'سُؤَالٌ صَعْبٌ', 'جَوَابٌ سَهْلٌ', 'دَرْسٌ سَهْلٌ']]
      ])
    ],
    u4: [
      R('u4x1', 'Reading: My friend Salem', 'This, he, adjectives, “my” and the “of” phrase.', 'صَدِيقِي سَالِمٌ', [
        ['هَذَا صَدِيقِي سَالِمٌ.', 'This is my friend Salem.'],
        ['هُوَ طَالِبٌ مُجْتَهِدٌ فِي الصَّفِّ السَّابِعِ.', 'He is a hard-working student in Grade 7.'],
        ['بَيْتُ سَالِمٍ قَرِيبٌ مِنْ بَيْتِي.', 'Salem’s house is near my house.'],
        ['أُخْتُهُ فَاطِمَةُ طَالِبَةٌ فِي الجَامِعَةِ.', 'His sister Fatima is a student at university.'],
        ['سَيَّارَةُ أَبِيهِ بَيْضَاءُ وَكَبِيرَةٌ.', 'His father’s car is white and big.'],
        ['هَلْ سَالِمٌ طَوِيلٌ؟ لَا، هُوَ قَصِيرٌ، لَكِنَّهُ قَوِيٌّ.', 'Is Salem tall? No, he is short, but he is strong.'],
        ['نَحْنُ نَلْعَبُ مَعًا بَعْدَ المَدْرَسَةِ.', 'We play together after school.']
      ], ['صَدِيق|ṣadeeq|friend', 'مُجْتَهِد|mujtahid|hard-working', 'أُخْت|ukht|sister', 'قَوِيّ|qawiyy|strong', 'هَلْ|hal|yes/no question'], [
        ['c', 'Who is Salem?', ['my friend', 'my brother', 'my teacher', 'my father']],
        ['c', 'Where is Salem’s house?', ['near my house', 'far from school', 'in Dubai', 'next to the university']],
        ['c', 'What colour is his father’s car?', ['white', 'black', 'red', 'blue']],
        ['c', 'Is Salem tall?', ['no, he is short', 'yes, he is tall', 'the text does not say', 'he is very tall']],
        ['c', 'What kind of phrase is بَيْتُ سَالِمٍ?', ['an iḍāfa (“of” phrase)', 'a noun and its adjective', 'a question', 'a verb sentence']],
        ['b', 'Build: this is my friend', 'هَذَا صَدِيقِي', 'هَذِهِ']
      ]),
      R('u4x2', 'Reading: Where is the cat?', 'Questions and the words in, on, under, next to.', 'أَيْنَ القِطَّةُ؟', [
        ['أَيْنَ القِطَّةُ الصَّغِيرَةُ؟', 'Where is the little cat?'],
        ['هَلْ هِيَ تَحْتَ السَّرِيرِ؟ لَا.', 'Is she under the bed? No.'],
        ['هَلْ هِيَ عَلَى الكُرْسِيِّ؟ لَا.', 'Is she on the chair? No.'],
        ['هَلْ هِيَ فِي المَطْبَخِ بِجَانِبِ الثَّلَّاجَةِ؟ لَا.', 'Is she in the kitchen next to the fridge? No.'],
        ['مَنْ يَعْرِفُ؟ أُمِّي تَعْرِفُ!', 'Who knows? My mother knows!'],
        ['القِطَّةُ فِي الحَدِيقَةِ، تَحْتَ الشَّجَرَةِ الكَبِيرَةِ.', 'The cat is in the garden, under the big tree.'],
        ['هِيَ نَائِمَةٌ بَيْنَ الوُرُودِ.', 'She is asleep among the roses.']
      ], ['قِطَّة|qiṭṭa|cat', 'تَحْتَ|taḥta|under', 'عَلَى|ʿalaa|on', 'بِجَانِبِ|bi-jaanibi|next to', 'بَيْنَ|bayna|between', 'أَيْنَ|ayna|where'], [
        ['c', 'What are they looking for?', ['a little cat', 'a key', 'a book', 'a bird']],
        ['c', 'Is the cat under the bed?', ['no', 'yes', 'the text does not say', 'sometimes']],
        ['c', 'Who knows where the cat is?', ['my mother', 'my father', 'my brother', 'nobody']],
        ['c', 'Where is the cat?', ['in the garden, under the big tree', 'in the kitchen', 'on the chair', 'under the bed']],
        ['c', 'Which word means “next to”?', ['بِجَانِبِ', 'تَحْتَ', 'عَلَى', 'بَيْنَ']],
        ['b', 'Build: the cat is under the tree', 'القِطَّةُ تَحْتَ الشَّجَرَةِ', 'عَلَى']
      ])
    ],
    u5: [
      R('u5x1', 'Reading: My Saturday', 'A day told in the past, with one “not” and one future verb.', 'يَوْمُ السَّبْتِ', [
        ['فِي يَوْمِ السَّبْتِ اسْتَيْقَظْتُ فِي السَّاعَةِ الثَّامِنَةِ.', 'On Saturday I woke up at eight o’clock.'],
        ['أَكَلْتُ الفَطُورَ مَعَ أُسْرَتِي، وَشَرِبْتُ الشَّايَ.', 'I had breakfast with my family, and I drank tea.'],
        ['ثُمَّ خَرَجْتُ مَعَ أَخِي، وَلَعِبْنَا كُرَةَ القَدَمِ.', 'Then I went out with my brother, and we played football.'],
        ['بَعْدَ الظُّهْرِ قَرَأْتُ قِصَّةً جَمِيلَةً.', 'In the afternoon I read a lovely story.'],
        ['لَمْ أَدْرُسْ كَثِيرًا، لِأَنَّ اليَوْمَ عُطْلَةٌ.', 'I did not study much, because the day is a holiday.'],
        ['فِي المَسَاءِ زَارَنَا جَدِّي، وَجَلَسْنَا فِي الحَدِيقَةِ.', 'In the evening my grandfather visited us, and we sat in the garden.'],
        ['نِمْتُ مُبَكِّرًا، لِأَنِّي سَأَذْهَبُ إِلَى المَدْرَسَةِ غَدًا.', 'I went to bed early, because I will go to school tomorrow.']
      ], ['شَرِبَ - يَشْرَبُ|shariba – yashrabu|to drink', 'لَعِبَ - يَلْعَبُ|laʿiba – yalʿabu|to play', 'قَرَأَ - يَقْرَأُ|qaraʾa – yaqraʾu|to read', 'عُطْلَة|ʿuṭla|holiday', 'مُبَكِّرًا|mubakkiran|early'], [
        ['c', 'When did he wake up?', ['at eight o’clock', 'at six o’clock', 'at noon', 'at ten o’clock']],
        ['c', 'What did he play with his brother?', ['football', 'tennis', 'chess', 'basketball']],
        ['c', 'Why did he not study much?', ['because it is a holiday', 'because he was ill', 'because he was tired', 'because there was no homework']],
        ['c', 'Who visited them in the evening?', ['his grandfather', 'his uncle', 'his friend', 'his teacher']],
        ['c', 'Which verb is about the future?', ['سَأَذْهَبُ', 'ذَهَبْتُ', 'أَذْهَبُ', 'اِذْهَبْ']],
        ['c', 'In لَمْ أَدْرُسْ, what does لَمْ do?', ['it makes a past “did not”', 'it makes the future', 'it gives an order', 'it asks “why”']]
      ]),
      R('u5x2', 'Reading: The teacher’s advice', 'Commands and “don’t” before an exam.', 'نَصِيحَةُ المُعَلِّمِ', [
        ['قَالَ المُعَلِّمُ لِسَالِمٍ قَبْلَ الاِمْتِحَانِ:', 'Before the exam, the teacher said to Salem:'],
        ['«نَمْ مُبَكِّرًا، وَاسْتَيْقِظْ نَشِيطًا.', '“Go to bed early, and wake up full of energy.'],
        ['كُلْ فَطُورًا صِحِّيًّا، وَاشْرَبِ المَاءَ.', 'Eat a healthy breakfast, and drink water.'],
        ['اِقْرَأِ السُّؤَالَ جَيِّدًا قَبْلَ الجَوَابِ.', 'Read the question well before you answer.'],
        ['لَا تَتَأَخَّرْ، وَلَا تَخَفْ.', 'Don’t be late, and don’t be afraid.'],
        ['سَتَنْجَحُ إِنْ شَاءَ اللَّهُ.»', 'You will pass, God willing.”'],
        ['فَهِمَ سَالِمٌ النَّصِيحَةَ، وَشَكَرَ المُعَلِّمَ.', 'Salem understood the advice and thanked the teacher.']
      ], ['نَمْ|nam|sleep! (command)', 'كُلْ|kul|eat! (command)', 'لَا تَتَأَخَّرْ|laa tataʾakhkhar|don’t be late', 'سَتَنْجَحُ|sa-tanjaḥu|you will pass', 'اِمْتِحَان|imtiḥaan|exam'], [
        ['c', 'When did the teacher speak to Salem?', ['before the exam', 'after the exam', 'in the evening', 'on Friday']],
        ['c', 'What should Salem eat?', ['a healthy breakfast', 'sweets', 'nothing', 'a big dinner']],
        ['c', 'What should he do before answering?', ['read the question well', 'go to sleep', 'drink tea', 'ask a friend']],
        ['c', 'Which word is a command?', ['اِقْرَأْ', 'قَرَأَ', 'يَقْرَأُ', 'سَيَقْرَأُ']],
        ['c', 'How do you tell a boy “don’t be afraid”?', ['لَا تَخَفْ', 'لَا يَخَافُ', 'لَمْ يَخَفْ', 'لَنْ تَخَافَ']],
        ['c', 'What did Salem do at the end?', ['he thanked the teacher', 'he went home', 'he was late', 'he slept']]
      ])
    ],
    u6: [
      R('u6x1', 'Reading: Our school library', 'Numbers, plurals, the dual, “more than” and “which”.', 'مَكْتَبَةُ مَدْرَسَتِنَا', [
        ['فِي مَدْرَسَتِنَا مَكْتَبَةٌ كَبِيرَةٌ.', 'Our school has a big library.'],
        ['فِيهَا أَلْفُ كِتَابٍ وَخَمْسُونَ مَجَلَّةً.', 'In it there are a thousand books and fifty magazines.'],
        ['تَعْمَلُ فِيهَا مُعَلِّمَتَانِ نَشِيطَتَانِ.', 'Two hard-working teachers work there.'],
        ['يَزُورُهَا الطُّلَّابُ وَالطَّالِبَاتُ كُلَّ يَوْمٍ.', 'Boys and girls visit it every day.'],
        ['الكُتُبُ العَرَبِيَّةُ أَكْثَرُ مِنَ الكُتُبِ الإِنْجِلِيزِيَّةِ.', 'There are more Arabic books than English books.'],
        ['الكِتَابُ الَّذِي أَحْبَبْتُهُ قِصَّةٌ عَنِ البَحْرِ.', 'The book that I loved is a story about the sea.'],
        ['قَرَأْتُ هَذَا الشَّهْرَ ثَلَاثَةَ كُتُبٍ.', 'This month I read three books.']
      ], ['مَكْتَبَة|maktaba|library', 'أَلْف|alf|1000', 'خَمْسُونَ|khamsoona|50', 'كِتَاب ← كُتُب|kitaab → kutub|book → books', 'الَّذِي|alladhee|who, which (masc.)', 'أَكْثَرُ مِنْ|aktharu min|more than'], [
        ['c', 'How many books are in the library?', ['1000', '100', '50', '3']],
        ['c', 'Who works in the library?', ['two teachers', 'one teacher', 'three students', 'the headmaster']],
        ['c', 'Which books are there more of?', ['Arabic books', 'English books', 'magazines', 'they are equal']],
        ['c', 'What is the favourite book about?', ['the sea', 'the desert', 'animals', 'a city']],
        ['c', 'How many books did the writer read this month?', ['three', 'five', 'ten', 'one']],
        ['c', 'مُعَلِّمَتَانِ means…', ['two (women) teachers', 'many teachers', 'one teacher', 'men teachers']]
      ]),
      R('u6x2', 'Reading: Two lovely cities', 'Comparing two cities with the dual and “-est”.', 'مَدِينَتَانِ جَمِيلَتَانِ', [
        ['زُرْتُ فِي العُطْلَةِ مَدِينَتَيْنِ جَمِيلَتَيْنِ: أَبُوظَبْي وَدُبَيّ.', 'In the holiday I visited two lovely cities: Abu Dhabi and Dubai.'],
        ['أَبُوظَبْي هِيَ العَاصِمَةُ، وَفِيهَا جَامِعُ الشَّيْخِ زَايِدٍ الكَبِيرُ.', 'Abu Dhabi is the capital, and the Sheikh Zayed Grand Mosque is there.'],
        ['وَفِي دُبَيّ أَطْوَلُ بُرْجٍ فِي العَالَمِ.', 'And in Dubai is the tallest tower in the world.'],
        ['صَعِدْنَا إِلَى البُرْجِ، فَرَأَيْنَا البُيُوتَ وَالسَّيَّارَاتِ صَغِيرَةً جِدًّا.', 'We went up the tower, and the houses and cars looked very small.'],
        ['الجَوُّ فِي دُبَيّ أَكْثَرُ رُطُوبَةً مِنَ الجَوِّ فِي العَيْنِ.', 'The air in Dubai is more humid than in Al Ain.'],
        ['أُحِبُّ المَدِينَتَيْنِ، لَكِنَّ مَدِينَتِي العَيْنَ أَجْمَلُ عِنْدِي.', 'I love both cities, but my own city, Al Ain, is the most beautiful to me.']
      ], ['مَدِينَة ← مُدُن|madeena → mudun|city → cities', 'العَاصِمَة|al-ʿaaṣima|the capital', 'بُرْج|burj|tower', 'أَطْوَل|aṭwal|taller, tallest', 'أَجْمَل|ajmal|more beautiful'], [
        ['c', 'Which city is the capital?', ['Abu Dhabi', 'Dubai', 'Al Ain', 'Sharjah']],
        ['c', 'What is in Dubai?', ['the tallest tower in the world', 'the Sheikh Zayed Grand Mosque', 'Jebel Hafeet', 'the oasis']],
        ['c', 'How did the houses look from the tower?', ['very small', 'very big', 'old', 'new']],
        ['c', 'Where is the air more humid?', ['in Dubai', 'in Al Ain', 'the same in both', 'the text does not say']],
        ['c', 'Which city does the writer like best?', ['Al Ain', 'Dubai', 'Abu Dhabi', 'both the same']],
        ['c', 'مَدِينَتَيْنِ is…', ['a dual (two cities)', 'a plural', 'one city', 'a verb']]
      ])
    ],
    u6b: [
      R('u6bx1', 'Reading: At the market', 'Shopping words, prices and كَانَ.', 'فِي السُّوقِ', [
        ['ذَهَبْتُ مَعَ أُمِّي إِلَى السُّوقِ يَوْمَ الخَمِيسِ.', 'I went with my mother to the market on Thursday.'],
        ['أَرَدْتُ قَمِيصًا أَبْيَضَ لِلْمَدْرَسَةِ.', 'I wanted a white shirt for school.'],
        ['سَأَلَتْ أُمِّي البَائِعَ: «بِكَمْ هَذَا القَمِيصُ؟»', 'My mother asked the seller: “How much is this shirt?”'],
        ['قَالَ: «بِمِئَةِ دِرْهَمٍ.»', 'He said: “A hundred dirhams.”'],
        ['قَالَتْ أُمِّي: «السِّعْرُ غَالٍ!»', 'My mother said: “That price is expensive!”'],
        ['ثُمَّ وَجَدْنَا قَمِيصًا آخَرَ رَخِيصًا بِسِتِّينَ دِرْهَمًا.', 'Then we found another, cheap shirt for sixty dirhams.'],
        ['كَانَ المَقَاسُ مُنَاسِبًا، فَدَفَعَتْ أُمِّي، وَرَجَعْنَا سُعَدَاءَ.', 'The size was right, so my mother paid, and we came home happy.']
      ], ['بِكَمْ هَذَا؟|bikam haadhaa?|how much is this?', 'سِعْر|siʿr|price', 'غَالٍ|ghaalin|expensive', 'رَخِيص|rakheeṣ|cheap', 'دَفَعَ / يَدْفَعُ|dafaʿa / yadfaʿu|paid / pays', 'مَقَاس|maqaas|size'], [
        ['c', 'What did he want to buy?', ['a white shirt', 'shoes', 'a bag', 'dates']],
        ['c', 'How much was the first shirt?', ['100 dirhams', '60 dirhams', '50 dirhams', '16 dirhams']],
        ['c', 'What did the mother think of the price?', ['it was expensive', 'it was cheap', 'it was fine', 'she said nothing']],
        ['c', 'How much was the second shirt?', ['60 dirhams', '100 dirhams', '6 dirhams', '600 dirhams']],
        ['c', 'In كَانَ المَقَاسُ مُنَاسِبًا, why does مُنَاسِبًا end in -an?', ['because of كَانَ', 'because it is an object', 'because it is plural', 'because it follows a preposition']],
        ['b', 'Build: the price is expensive', 'السِّعْرُ غَالٍ', 'رَخِيصٌ']
      ]),
      R('u6bx2', 'Reading: My hobbies', 'Hobbies, sport, the seasons and the weather.', 'هِوَايَاتِي', [
        ['هِوَايَتِي المُفَضَّلَةُ السِّبَاحَةُ.', 'My favourite hobby is swimming.'],
        ['فِي الصَّيْفِ يَكُونُ الطَّقْسُ حَارًّا جِدًّا، فَأَسْبَحُ فِي البَحْرِ.', 'In summer the weather is very hot, so I swim in the sea.'],
        ['أَمَّا فِي الشِّتَاءِ فَأَلْعَبُ كُرَةَ القَدَمِ مَعَ فَرِيقِ المَدْرَسَةِ.', 'As for winter, I play football with the school team.'],
        ['أَمْسِ كَانَتْ عِنْدَنَا مُبَارَاةٌ مُهِمَّةٌ.', 'Yesterday we had an important match.'],
        ['كَانَ الجَوُّ غَائِمًا وَمُعْتَدِلًا.', 'The weather was cloudy and mild.'],
        ['لَعِبْنَا جَيِّدًا، وَفَازَ فَرِيقُنَا بِهَدَفَيْنِ.', 'We played well, and our team won by two goals.'],
        ['وَفِي وَقْتِ الفَرَاغِ أُحِبُّ القِرَاءَةَ وَالرَّسْمَ أَيْضًا.', 'In my free time I also like reading and drawing.']
      ], ['هِوَايَة|hiwaaya|hobby', 'السِّبَاحَة|as-sibaaḥa|swimming', 'فَرِيق|fareeq|team', 'مُبَارَاة|mubaaraa|match', 'فَازَ / يَفُوزُ|faaza / yafoozu|won / wins', 'وَقْتُ الفَرَاغِ|waqt al-faraagh|free time'], [
        ['c', 'What is the favourite hobby?', ['swimming', 'football', 'drawing', 'reading']],
        ['c', 'What does he do in winter?', ['plays football', 'swims in the sea', 'rides horses', 'cooks']],
        ['c', 'What was the weather like at the match?', ['cloudy and mild', 'hot and sunny', 'rainy', 'very cold']],
        ['c', 'Did the team win?', ['yes, by two goals', 'no, they lost', 'it was a draw', 'the text does not say']],
        ['c', 'Which word means “as for”?', ['أَمَّا', 'لَكِنَّ', 'ثُمَّ', 'لِأَنَّ']]
      ])
    ],
    u6c: [
      R('u6cx1', 'Reading: The new student', 'Listen for the last vowel: -u for the doer, -a for the object, -i after a preposition.', 'الطَّالِبُ الجَدِيدُ', [
        ['دَخَلَ الفَصْلَ طَالِبٌ جَدِيدٌ.', 'A new student came into the class.'],
        ['سَلَّمَ الطَّالِبُ عَلَى المُعَلِّمِ.', 'The student greeted the teacher.'],
        ['رَحَّبَ المُعَلِّمُ بِالطَّالِبِ الجَدِيدِ.', 'The teacher welcomed the new student.'],
        ['جَلَسَ الطَّالِبُ بِجَانِبِ نَافِذَةِ الفَصْلِ.', 'The student sat next to the classroom window.'],
        ['فَتَحَ الطَّالِبُ كِتَابًا، وَكَتَبَ اسْمَهُ عَلَى دَفْتَرٍ جَدِيدٍ.', 'The student opened a book and wrote his name on a new notebook.'],
        ['وَفِي الاِسْتِرَاحَةِ لَعِبَ الطُّلَّابُ مَعَ زَمِيلِهِمُ الجَدِيدِ.', 'At break, the students played with their new classmate.']
      ], ['جَدِيد|jadeed|new', 'رَحَّبَ بِـ|raḥḥaba bi-|welcomed', 'نَافِذَة|naafidha|window', 'الاِسْتِرَاحَة|al-istiraaḥa|break (at school)', 'زَمِيل|zameel|classmate'], [
        ['c', 'In دَخَلَ الفَصْلَ طَالِبٌ جَدِيدٌ, who is the doer?', ['طَالِبٌ', 'الفَصْلَ', 'جَدِيدٌ', 'دَخَلَ']],
        ['c', 'Why does الفَصْلَ end in -a in that sentence?', ['it is the object', 'it is the doer', 'it follows a preposition', 'it is the second noun of an iḍāfa']],
        ['c', 'Why does المُعَلِّمِ end in -i in عَلَى المُعَلِّمِ?', ['it follows a preposition', 'it is the doer', 'it is the object', 'it is a verb']],
        ['c', 'Where did the new student sit?', ['next to the classroom window', 'next to the teacher', 'by the door', 'in the library']],
        ['c', 'Why does كِتَابًا end in -an?', ['it is an object without ال', 'it is the doer', 'it follows a preposition', 'it is a dual']],
        ['c', 'In نَافِذَةِ الفَصْلِ, why does الفَصْلِ end in -i?', ['it is the second noun of an iḍāfa', 'it is the object', 'it is the doer', 'it comes after كَانَ']]
      ])
    ],
    u7: [
      R('u7x1', 'Reading: The palm tree', 'كَانَ, إِنَّ and the five nouns in a short text.', 'النَّخْلَةُ', [
        ['النَّخْلَةُ شَجَرَةٌ مُبَارَكَةٌ فِي بِلَادِنَا.', 'The palm is a blessed tree in our country.'],
        ['كَانَ أَجْدَادُنَا يَأْكُلُونَ التَّمْرَ، وَيَشْرَبُونَ الحَلِيبَ.', 'Our grandparents used to eat dates and drink milk.'],
        ['وَكَانُوا يَصْنَعُونَ مِنْ سَعَفِهَا البُيُوتَ وَالسِّلَالَ.', 'And they made houses and baskets from its fronds.'],
        ['إِنَّ النَّخْلَةَ قَوِيَّةٌ صَابِرَةٌ، فَهِيَ تَعِيشُ فِي الحَرِّ وَقِلَّةِ المَاءِ.', 'The palm is strong and patient: it lives in the heat with little water.'],
        ['زَرَعَ أَبُو مُحَمَّدٍ فِي مَزْرَعَتِهِ مِئَةَ نَخْلَةٍ.', 'Abu Mohammed planted a hundred palm trees on his farm.'],
        ['وَيَقُولُ دَائِمًا لِأَبْنَائِهِ: «أَكْرِمُوا النَّخْلَةَ كَمَا أَكْرَمَتْكُمْ.»', 'And he always tells his sons: “Honour the palm as it has honoured you.”']
      ], ['نَخْلَة|nakhla|palm tree', 'تَمْر|tamr|dates', 'أَجْدَاد|ajdaad|grandparents, ancestors', 'صَابِر|ṣaabir|patient', 'مَزْرَعَة|mazraʿa|farm'], [
        ['c', 'What does the text call the palm?', ['a blessed tree', 'a small tree', 'a new tree', 'a strange tree']],
        ['c', 'What did the ancestors make from the fronds?', ['houses and baskets', 'cars and boats', 'clothes', 'books']],
        ['c', 'Why is the palm called patient?', ['it lives in heat with little water', 'it grows quickly', 'it gives a lot of shade', 'it lives by the sea']],
        ['c', 'How many palm trees did Abu Mohammed plant?', ['100', '10', '1000', '50']],
        ['c', 'In إِنَّ النَّخْلَةَ قَوِيَّةٌ, النَّخْلَةَ is…', ['the noun of إِنَّ, with -a', 'the predicate of إِنَّ', 'a subject with -u', 'after a preposition']],
        ['c', 'Why أَبُو and not أَبَا in زَرَعَ أَبُو مُحَمَّدٍ?', ['it is the doer, so it takes و', 'it is the object', 'it follows a preposition', 'it comes after إِنَّ']]
      ])
    ],
    u7b: [
      R('u7bx1', 'Reading: The volunteers', 'Verbs with extra letters: find the pattern and the root.', 'المُتَطَوِّعُونَ', [
        ['تَطَوَّعَتْ مَجْمُوعَةٌ مِنَ الطُّلَّابِ فِي مَرْكَزٍ لِكِبَارِ السِّنِّ.', 'A group of students volunteered at a centre for older people.'],
        ['اِسْتَقْبَلَهُمُ المُدِيرُ، وَشَرَحَ لَهُمُ العَمَلَ.', 'The director welcomed them and explained the work.'],
        ['سَاعَدَ بَعْضُهُمْ فِي تَرْتِيبِ المَكْتَبَةِ.', 'Some of them helped tidy the library.'],
        ['وَعَلَّمَ آخَرُونَ الكِبَارَ اسْتِخْدَامَ الهَاتِفِ.', 'Others taught the older people how to use the phone.'],
        ['تَحَدَّثَ الطُّلَّابُ مَعَ الكِبَارِ، وَاسْتَمَعُوا إِلَى قِصَصِهِمْ.', 'The students talked with the older people and listened to their stories.'],
        ['وَفِي النِّهَايَةِ ابْتَسَمَ الجَمِيعُ، وَتَعَلَّمَ الطُّلَّابُ أَنَّ العَطَاءَ يُسْعِدُ القَلْبَ.', 'In the end everyone smiled, and the students learned that giving makes the heart happy.']
      ], ['تَطَوَّعَ|taṭawwaʿa|volunteered', 'اِسْتَقْبَلَ|istaqbala|welcomed', 'سَاعَدَ|saaʿada|helped', 'عَلَّمَ|ʿallama|taught', 'تَحَدَّثَ|taḥaddatha|talked', 'اِسْتَمَعَ إِلَى|istamaʿa ilaa|listened to'], [
        ['c', 'Where did the students volunteer?', ['at a centre for older people', 'at a hospital', 'at a school', 'at a mosque']],
        ['c', 'What did some of them tidy?', ['the library', 'the garden', 'the kitchen', 'the rooms']],
        ['c', 'What did others teach?', ['how to use the phone', 'how to read', 'how to cook', 'how to draw']],
        ['c', 'What is the root of اِسْتَقْبَلَ?', ['ق ب ل', 'س ت ق', 'س ق ل', 'ق ل ب']],
        ['c', 'Which pattern is عَلَّمَ?', ['فَعَّلَ', 'فَاعَلَ', 'أَفْعَلَ', 'تَفَعَّلَ']],
        ['c', 'Which pattern is تَطَوَّعَ?', ['تَفَعَّلَ', 'تَفَاعَلَ', 'اِفْتَعَلَ', 'اِسْتَفْعَلَ']]
      ])
    ],
    u8: [
      R('u8x1', 'Reading: Sport and health', 'The ḥāl, the tamyīz, the passive and the five verbs.', 'الرِّيَاضَةُ وَالصِّحَّةُ', [
        ['يُمَارِسُ كَثِيرٌ مِنَ الشَّبَابِ الرِّيَاضَةَ يَوْمِيًّا.', 'Many young people do sport every day.'],
        ['وَيَنْصَحُ الأَطِبَّاءُ بِالمَشْيِ نِصْفَ سَاعَةٍ كُلَّ يَوْمٍ.', 'And doctors advise walking for half an hour every day.'],
        ['فَالرِّيَاضَةُ تُقَوِّي القَلْبَ، وَتَزِيدُ الجِسْمَ نَشَاطًا.', 'Sport makes the heart stronger and gives the body more energy.'],
        ['وَقَدْ أُنْشِئَتْ فِي الإِمَارَاتِ حَدَائِقُ وَمَسَارَاتٌ كَثِيرَةٌ لِلْمَشْيِ.', 'Many parks and walking paths have been built in the Emirates.'],
        ['رَأَيْتُ جَدِّي يَمْشِي فِي الحَدِيقَةِ مُبْتَسِمًا.', 'I saw my grandfather walking in the park, smiling.'],
        ['أَيُّهَا الطُّلَّابُ، لَا تَجْلِسُوا أَمَامَ الشَّاشَاتِ طَوِيلًا، وَتَحَرَّكُوا!', 'Students, don’t sit in front of screens for long: get moving!']
      ], ['يُمَارِسُ|yumaarisu|does (a sport)', 'يَنْصَحُ|yanṣaḥu|advises', 'تُقَوِّي|tuqawwee|makes stronger', 'أُنْشِئَتْ|unshiʾat|were built', 'مُبْتَسِمًا|mubtasiman|smiling', 'الشَّاشَات|ash-shaashaat|screens'], [
        ['c', 'What do doctors advise?', ['walking half an hour every day', 'running for two hours', 'swimming once a week', 'sleeping more']],
        ['c', 'What does sport do for the heart?', ['makes it stronger', 'tires it', 'slows it down', 'nothing']],
        ['c', 'How was the grandfather walking?', ['smiling', 'running', 'tired', 'sad']],
        ['c', 'Which verb is passive?', ['أُنْشِئَتْ', 'يُمَارِسُ', 'رَأَيْتُ', 'تُقَوِّي']],
        ['c', 'In يَمْشِي … مُبْتَسِمًا, the word مُبْتَسِمًا is…', ['a ḥāl (how he walked)', 'a tamyīz', 'an object', 'a predicate']],
        ['c', 'In لَا تَجْلِسُوا, why has the ن gone?', ['لَا of forbidding puts the verb in jazm', 'it is in the past', 'it is a dual', 'it is passive']]
      ])
    ],
    u8b: [
      R('u8bx1', 'Reading: The desert', 'Find the main idea, the writer’s purpose, synonyms and opposites.', 'الصَّحْرَاءُ', [
        ['يَظُنُّ بَعْضُ النَّاسِ أَنَّ الصَّحْرَاءَ أَرْضٌ فَارِغَةٌ لَا حَيَاةَ فِيهَا.', 'Some people think the desert is an empty land with no life in it.'],
        ['غَيْرَ أَنَّ مَنْ يَتَأَمَّلُهَا يَجِدُ عَالَمًا غَنِيًّا.', 'However, whoever looks at it closely finds a rich world.'],
        ['فَفِيهَا الغِزْلَانُ وَالطُّيُورُ وَالنَّبَاتَاتُ الَّتِي تَصْبِرُ عَلَى العَطَشِ.', 'In it are gazelles, birds and plants that can bear thirst.'],
        ['وَقَدْ عَاشَ فِيهَا الآبَاءُ وَالأَجْدَادُ قُرُونًا، فَعَرَفُوا أَسْرَارَهَا.', 'Our fathers and grandfathers lived in it for centuries, and knew its secrets.'],
        ['وَتَعَلَّمُوا مِنْهَا الصَّبْرَ وَالكَرَمَ وَالشَّجَاعَةَ.', 'And from it they learned patience, generosity and courage.'],
        ['إِنَّ الصَّحْرَاءَ لَيْسَتْ فَقِيرَةً، بَلْ هِيَ كَنْزٌ مِنْ كُنُوزِ الوَطَنِ.', 'The desert is not poor; it is one of the treasures of the homeland.']
      ], ['يَتَأَمَّلُ|yataʾammalu|looks closely, reflects', 'غِزْلَان|ghizlaan|gazelles', 'العَطَش|al-ʿaṭash|thirst', 'أَسْرَار|asraar|secrets', 'كَنْز|kanz|treasure', 'بَلْ|bal|rather, but'], [
        ['c', 'What is the main idea of the text?', ['the desert is rich in life and values', 'the desert is empty', 'deserts are dangerous', 'gazelles live in the desert']],
        ['c', 'Which word means the same as يَتَأَمَّلُ?', ['يَنْظُرُ', 'يَنَامُ', 'يَبْتَعِدُ', 'يَهْدِمُ']],
        ['c', 'What is the opposite of فَقِيرَة?', ['غَنِيَّة', 'فَارِغَة', 'صَغِيرَة', 'قَدِيمَة']],
        ['c', 'What did the ancestors learn from the desert?', ['patience, generosity and courage', 'reading and writing', 'trade', 'only hunting']],
        ['c', 'What is the writer’s purpose?', ['to correct a wrong idea about the desert', 'to sell a desert trip', 'to warn people about the desert', 'to describe a city']],
        ['c', 'What is the singular of أَسْرَار?', ['سِرّ', 'سَرِير', 'سُرُور', 'أَسِير']]
      ])
    ],
    u9: [
      R('u9x1', 'Reading: How beautiful knowledge is', 'Wonder, a condition, diptotes and the rules of number.', 'مَا أَجْمَلَ العِلْمَ!', [
        ['مَا أَجْمَلَ أَنْ يَكُونَ الإِنْسَانُ عَالِمًا نَافِعًا!', 'How wonderful it is for a person to be a useful scholar!'],
        ['مَنْ يَطْلُبِ العِلْمَ يَجِدْ طَرِيقَهُ إِلَى النَّجَاحِ.', 'Whoever seeks knowledge will find the way to success.'],
        ['وَقَدْ أَسَّسَ العَرَبُ مَدَارِسَ كَثِيرَةً فِي بَغْدَادَ وَقُرْطُبَةَ.', 'The Arabs founded many schools in Baghdad and Córdoba.'],
        ['وَدَرَسَ فِيهَا آلَافُ الطُّلَّابِ مِنْ بِلَادٍ مُخْتَلِفَةٍ.', 'Thousands of students from different lands studied in them.'],
        ['وَكَانَ الكِتَابُ أَغْلَى هَدِيَّةٍ يُقَدِّمُهَا صَدِيقٌ لِصَدِيقِهِ.', 'A book was the most precious gift a friend could give a friend.'],
        ['فَإِنْ قَرَأْتَ كُلَّ يَوْمٍ عَشْرَ صَفَحَاتٍ، قَرَأْتَ فِي السَّنَةِ عَشَرَاتِ الكُتُبِ.', 'If you read ten pages every day, you will read dozens of books in a year.']
      ], ['عَالِم|ʿaalim|scholar', 'نَافِع|naafiʿ|useful', 'أَسَّسَ|assasa|founded', 'مُخْتَلِف|mukhtalif|different', 'أَغْلَى|aghlaa|most precious', 'صَفْحَة|ṣafḥa|page'], [
        ['c', 'What kind of sentence is مَا أَجْمَلَ …!?', ['wonder (taʿajjub)', 'a condition', 'a question', 'a command']],
        ['c', 'In مَنْ يَطْلُبِ العِلْمَ يَجِدْ, why is يَجِدْ in jazm?', ['it answers the condition', 'it follows لَنْ', 'it is a command', 'it is passive']],
        ['c', 'Why does بَغْدَادَ end in -a after فِي?', ['it is a diptote (mamnūʿ min aṣ-ṣarf)', 'it is an object', 'it is a ḥāl', 'it is a dual']],
        ['c', 'Where did the Arabs found schools?', ['Baghdad and Córdoba', 'Cairo and Dubai', 'Mecca and Medina', 'only in Damascus']],
        ['c', 'Why عَشْرَ and not عَشَرَةَ in عَشْرَ صَفَحَاتٍ?', ['صَفْحَة is feminine, so the number is the opposite', 'because it is plural', 'because of كَانَ', 'because it is a diptote']],
        ['c', 'What is the most precious gift in the text?', ['a book', 'gold', 'a pen', 'a horse']]
      ])
    ],
    u10: [
      R('u10x1', 'Reading: The sea', 'Find the simile, the metaphors and the metonymy.', 'البَحْرُ', [
        ['البَحْرُ فِي الصَّبَاحِ مِرْآةٌ زَرْقَاءُ صَافِيَةٌ.', 'In the morning the sea is a clear blue mirror.'],
        ['تَضْحَكُ الأَمْوَاجُ عَلَى الشَّاطِئِ، وَتُصَافِحُ أَقْدَامَ الأَطْفَالِ.', 'The waves laugh on the shore and shake hands with the children’s feet.'],
        ['وَيَخْرُجُ الصَّيَّادُ مَعَ الفَجْرِ كَأَنَّهُ جُنْدِيٌّ يَذْهَبُ إِلَى مَعْرَكَةٍ.', 'The fisherman goes out at dawn as if he were a soldier going into battle.'],
        ['وَهُوَ رَجُلٌ كَثِيرُ الرَّمَادِ، لَا يَرُدُّ ضَيْفًا عَنْ بَابِهِ.', 'He is a man “with much ash”: he never turns a guest away from his door.'],
        ['وَفِي المَسَاءِ يَنَامُ البَحْرُ، وَيُغَنِّي لِلنُّجُومِ أُغْنِيَةً هَادِئَةً.', 'In the evening the sea sleeps and sings the stars a quiet song.'],
        ['مَا أَعْظَمَ البَحْرَ! وَمَا أَصْغَرَنَا أَمَامَهُ!', 'How great the sea is! And how small we are before it!']
      ], ['مِرْآة|mirʾaa|mirror', 'الأَمْوَاج|al-amwaaj|the waves', 'الصَّيَّاد|aṣ-ṣayyaad|the fisherman', 'الفَجْر|al-fajr|dawn', 'كَثِيرُ الرَّمَادِ|katheer ar-ramaad|“much ash”: very generous', 'هَادِئ|haadiʾ|quiet, calm'], [
        ['c', 'What kind of image is البَحْرُ مِرْآةٌ?', ['تَشْبِيهٌ بَلِيغٌ', 'كِنَايَةٌ', 'اِسْتِعَارَةٌ', 'جِنَاسٌ']],
        ['c', 'In تَضْحَكُ الأَمْوَاجُ, the waves are shown as…', ['a person who laughs (a metaphor)', 'a mirror', 'a soldier', 'a guest']],
        ['c', 'Who is compared to a soldier?', ['the fisherman', 'the sea', 'a child', 'the guest']],
        ['c', 'كَثِيرُ الرَّمَادِ is a كِنَايَة for…', ['generosity', 'laziness', 'cooking', 'dirt']],
        ['c', 'مَا أَعْظَمَ البَحْرَ! is a sentence of…', ['إِنْشَاء (wonder)', 'خَبَر (a statement)', 'a condition', 'a question']],
        ['c', 'Which simile word is in the line about the fisherman?', ['كَأَنَّ', 'مِثْلُ', 'الكَاف', 'لَيْتَ']]
      ])
    ],
    u11: [
      R('u11x1', 'Reading: Time is precious', 'An exam-style text: main idea, purpose and linking words.', 'الوَقْتُ أَثْمَنُ مَا نَمْلِكُ', [
        ['الوَقْتُ أَثْمَنُ مَا يَمْلِكُ الإِنْسَانُ، فَهُوَ إِذَا مَضَى لَا يَعُودُ.', 'Time is the most precious thing a person owns: once it passes, it never comes back.'],
        ['وَقَدْ قِيلَ: «الوَقْتُ كَالسَّيْفِ، إِنْ لَمْ تَقْطَعْهُ قَطَعَكَ.»', 'It is said: “Time is like a sword: if you do not cut it, it cuts you.”'],
        ['لِذَلِكَ يَحْرِصُ النَّاجِحُونَ عَلَى تَنْظِيمِ أَوْقَاتِهِمْ.', 'That is why successful people take care to organise their time.'],
        ['فَهُمْ يَكْتُبُونَ أَهْدَافَهُمْ، وَيُقَسِّمُونَ يَوْمَهُمْ بَيْنَ العَمَلِ وَالرَّاحَةِ.', 'They write down their goals and divide their day between work and rest.'],
        ['وَعَلَى الرَّغْمِ مِنْ كَثْرَةِ المَشَاغِلِ، يَجِدُونَ وَقْتًا لِأُسَرِهِمْ.', 'Despite being very busy, they find time for their families.'],
        ['وَخُلَاصَةُ القَوْلِ: مَنْ نَظَّمَ وَقْتَهُ نَظَّمَ حَيَاتَهُ.', 'In conclusion: whoever organises his time organises his life.']
      ], ['أَثْمَن|athman|most precious', 'مَضَى|maḍaa|passed', 'يَحْرِصُ عَلَى|yaḥriṣu ʿalaa|takes care to', 'أَهْدَاف|ahdaaf|goals', 'لِذَلِكَ|li-dhaalika|therefore', 'عَلَى الرَّغْمِ مِنْ|ʿalaa ar-raghmi min|despite'], [
        ['c', 'What is the main idea?', ['organising time is the key to success', 'swords are dangerous', 'work is better than rest', 'families need money']],
        ['c', 'الوَقْتُ كَالسَّيْفِ is…', ['a simile', 'a metaphor', 'a metonymy', 'a question']],
        ['c', 'What do successful people write down?', ['their goals', 'stories', 'letters', 'poems']],
        ['c', 'Which linking word shows a result?', ['لِذَلِكَ', 'عَلَى الرَّغْمِ مِنْ', 'وَخُلَاصَةُ القَوْلِ', 'بَيْنَمَا']],
        ['c', 'Which linking word starts a conclusion?', ['وَخُلَاصَةُ القَوْلِ', 'لِذَلِكَ', 'أَوَّلًا', 'مَثَلًا']],
        ['c', 'What is the writer’s purpose?', ['to advise the reader to organise time', 'to tell a story', 'to describe a city', 'to sell a product']]
      ])
    ]
  };
  ABJAD.units.forEach(u => {
    const list = add[u.id]; if (!list) return;
    let at = u.lessons.findIndex(l => l.kind === 'review');
    if (at < 0) at = u.lessons.findIndex(l => l.kind === 'test');
    u.lessons.splice(at, 0, ...list);
  });
})();
