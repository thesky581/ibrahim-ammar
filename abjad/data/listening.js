/* Listening stages: one longer text per unit from Unit 4 on, longer and harder as the units go up.
   The student listens first without the words, answers questions, then reads what they heard.
   Placed just before the unit's revision stage, after its readings. */
(function () {
  const L = (id, title, desc, ttl, lines, v, q) => ({ id, kind: 'listen', title, desc, text: { title: ttl, lines }, v, q, keepOrder: true });
  const add = {
    u4: [
      L('u4z1', 'Listening: At the shop', 'A short talk between a girl and a shopkeeper.', 'فِي الدُّكَّانِ', [
        ['البَائِعُ: مَرْحَبًا، تَفَضَّلِي.', 'Shopkeeper: Hello, come in.'],
        ['سَلْمَى: مَرْحَبًا. هَلْ عِنْدَكَ حَلِيبٌ؟', 'Salma: Hello. Do you have milk?'],
        ['البَائِعُ: نَعَمْ، الحَلِيبُ هُنَاكَ، قُرْبَ البَابِ.', 'Shopkeeper: Yes, the milk is over there, near the door.'],
        ['سَلْمَى: شُكْرًا. وَهَلْ عِنْدَكَ خُبْزٌ؟', 'Salma: Thank you. And do you have bread?'],
        ['البَائِعُ: الخُبْزُ جَدِيدٌ وَسَاخِنٌ.', 'Shopkeeper: The bread is fresh and warm.'],
        ['سَلْمَى: كَمِ الحَلِيبُ وَالخُبْزُ؟', 'Salma: How much are the milk and the bread?'],
        ['البَائِعُ: عَشَرَةُ دَرَاهِمَ.', 'Shopkeeper: Ten dirhams.'],
        ['سَلْمَى: تَفَضَّلْ. مَعَ السَّلَامَةِ.', 'Salma: Here you are. Goodbye.']
      ], ['دُكَّان|dukkaan|small shop', 'بَائِع|baaʾiʿ|seller', 'حَلِيب|ḥaliib|milk', 'خُبْز|khubz|bread', 'سَاخِن|saakhin|hot, warm'], [
        ['c', 'What does Salma ask for first?', ['milk', 'bread', 'water', 'rice']],
        ['c', 'Where is the milk?', ['near the door', 'on the table', 'in the car', 'at home']],
        ['c', 'How is the bread?', ['fresh and warm', 'old and cold', 'small and dry', 'big and sweet']],
        ['c', 'How much does she pay?', ['ten dirhams', 'five dirhams', 'twenty dirhams', 'one dirham']],
        ['l', 'الخُبْزُ جَدِيدٌ', ['الخُبْزُ جَدِيدٌ', 'الحَلِيبُ جَدِيدٌ', 'البَابُ جَدِيدٌ', 'الخُبْزُ سَاخِنٌ']]
      ])
    ],
    u5: [
      L('u5z1', 'Listening: My day', 'Khalid tells us about his day, with verbs in the present.', 'يَوْمِي', [
        ['أَنَا خَالِدٌ، وَأَنَا طَالِبٌ فِي الصَّفِّ العَاشِرِ.', 'I am Khalid, and I am a student in Grade 10.'],
        ['أَسْتَيْقِظُ فِي السَّاعَةِ السَّادِسَةِ صَبَاحًا.', 'I wake up at six in the morning.'],
        ['أَغْسِلُ وَجْهِي، ثُمَّ أُصَلِّي.', 'I wash my face, then I pray.'],
        ['أَشْرَبُ الحَلِيبَ وَآكُلُ الخُبْزَ مَعَ الجُبْنِ.', 'I drink milk and eat bread with cheese.'],
        ['أَذْهَبُ إِلَى المَدْرَسَةِ بِالحَافِلَةِ.', 'I go to school by bus.'],
        ['أَدْرُسُ الرِّيَاضِيَّاتِ وَالعُلُومَ وَاللُّغَةَ العَرَبِيَّةَ.', 'I study maths, science and Arabic.'],
        ['أَرْجِعُ إِلَى البَيْتِ فِي السَّاعَةِ الثَّانِيَةِ.', 'I come back home at two o’clock.'],
        ['بَعْدَ الغَدَاءِ أَلْعَبُ كُرَةَ القَدَمِ مَعَ أَصْدِقَائِي.', 'After lunch I play football with my friends.'],
        ['وَفِي اللَّيْلِ أَقْرَأُ قِصَّةً، ثُمَّ أَنَامُ.', 'At night I read a story, then I sleep.']
      ], ['أَسْتَيْقِظُ|astayqiẓu|I wake up', 'حَافِلَة|ḥaafila|bus', 'أَدْرُسُ|adrusu|I study', 'أَرْجِعُ|arjiʿu|I come back', 'أَنَامُ|anaamu|I sleep'], [
        ['c', 'When does Khalid wake up?', ['at six', 'at seven', 'at two', 'at eight']],
        ['c', 'How does he go to school?', ['by bus', 'on foot', 'by car', 'by bike']],
        ['c', 'What does he eat in the morning?', ['bread with cheese', 'rice with chicken', 'fruit', 'nothing']],
        ['c', 'What does he do after lunch?', ['plays football', 'reads a story', 'sleeps', 'studies maths']],
        ['c', 'What does he do at night before sleeping?', ['reads a story', 'plays football', 'watches TV', 'goes to the shop']]
      ])
    ],
    u6: [
      L('u6z1', 'Listening: A trip to the park', 'A family day out, with plurals and the dual.', 'رِحْلَةٌ إِلَى الحَدِيقَةِ', [
        ['فِي يَوْمِ السَّبْتِ ذَهَبَتْ أُسْرَتِي إِلَى الحَدِيقَةِ.', 'On Saturday my family went to the park.'],
        ['كَانَ الجَوُّ جَمِيلًا، وَالشَّمْسُ غَيْرَ حَارَّةٍ.', 'The weather was lovely, and the sun was not hot.'],
        ['حَمَلَ أَبِي سَلَّتَيْنِ كَبِيرَتَيْنِ فِيهِمَا طَعَامٌ.', 'My father carried two big baskets with food in them.'],
        ['وَحَمَلَتْ أُمِّي المَاءَ وَالعَصِيرَ.', 'And my mother carried the water and the juice.'],
        ['فِي الحَدِيقَةِ أَشْجَارٌ عَالِيَةٌ وَأَزْهَارٌ مُلَوَّنَةٌ.', 'In the park there are tall trees and colourful flowers.'],
        ['لَعِبَ أَخَوَايَ الصَّغِيرَانِ بِالكُرَةِ.', 'My two little brothers played with the ball.'],
        ['وَجَلَسَتْ أُخْتِي تَحْتَ شَجَرَةٍ وَرَسَمَتِ الطُّيُورَ.', 'My sister sat under a tree and drew the birds.'],
        ['أَكَلْنَا الطَّعَامَ مَعًا، وَتَحَدَّثْنَا وَضَحِكْنَا.', 'We ate the food together, talked and laughed.'],
        ['قَبْلَ المَغْرِبِ جَمَعْنَا الأَوْرَاقَ وَالقَوَارِيرَ.', 'Before sunset we picked up the papers and the bottles.'],
        ['وَرَجَعْنَا إِلَى البَيْتِ سُعَدَاءَ.', 'And we went back home happy.']
      ], ['حَدِيقَة|ḥadiiqa|park, garden', 'سَلَّة|salla|basket', 'أَزْهَار|azhaar|flowers', 'طُيُور|ṭuyuur|birds', 'قَوَارِير|qawaariir|bottles'], [
        ['c', 'When did the family go to the park?', ['on Saturday', 'on Friday', 'on Monday', 'at night']],
        ['c', 'What did the father carry?', ['two big baskets', 'the water', 'a ball', 'the juice']],
        ['c', 'What did the sister do?', ['drew the birds', 'played football', 'slept', 'cooked']],
        ['c', 'How many little brothers played with the ball?', ['two', 'one', 'three', 'four']],
        ['c', 'What did they do before sunset?', ['picked up the rubbish', 'swam', 'bought food', 'went to the shop']]
      ])
    ],
    u6b: [
      L('u6bz1', 'Listening: At the restaurant', 'Ordering food and asking for the bill.', 'فِي المَطْعَمِ', [
        ['النَّادِلُ: أَهْلًا وَسَهْلًا! كَمْ شَخْصًا أَنْتُمْ؟', 'Waiter: Welcome! How many people are you?'],
        ['يُوسُفُ: نَحْنُ ثَلَاثَةٌ، أَنَا وَأَبِي وَأُخْتِي.', 'Yusuf: We are three, my father, my sister and me.'],
        ['النَّادِلُ: تَفَضَّلُوا، هَذِهِ طَاوِلَةٌ قُرْبَ النَّافِذَةِ.', 'Waiter: Please, here is a table near the window.'],
        ['الأَبُ: مَاذَا عِنْدَكُمْ اليَوْمَ؟', 'Father: What do you have today?'],
        ['النَّادِلُ: عِنْدَنَا سَمَكٌ مَشْوِيٌّ، وَدَجَاجٌ مَعَ الأَرُزِّ، وَشُورْبَةُ عَدَسٍ.', 'Waiter: We have grilled fish, chicken with rice, and lentil soup.'],
        ['يُوسُفُ: أُرِيدُ الدَّجَاجَ مَعَ الأَرُزِّ، مِنْ فَضْلِكَ.', 'Yusuf: I would like the chicken with rice, please.'],
        ['الأُخْتُ: وَأَنَا أُرِيدُ شُورْبَةَ العَدَسِ.', 'Sister: And I would like the lentil soup.'],
        ['الأَبُ: وَأَنَا آخُذُ السَّمَكَ، وَثَلَاثَةَ عَصِيرِ بُرْتُقَالٍ.', 'Father: And I will have the fish, and three orange juices.'],
        ['بَعْدَ الطَّعَامِ قَالَ الأَبُ: الحِسَابَ، مِنْ فَضْلِكَ.', 'After the meal the father said: The bill, please.'],
        ['النَّادِلُ: مِئَةٌ وَعِشْرُونَ دِرْهَمًا. شُكْرًا لِزِيَارَتِكُمْ!', 'Waiter: One hundred and twenty dirhams. Thank you for coming!']
      ], ['نَادِل|naadil|waiter', 'طَاوِلَة|ṭaawila|table', 'مَشْوِيّ|mashwiyy|grilled', 'عَدَس|ʿadas|lentils', 'الحِسَاب|al-ḥisaab|the bill'], [
        ['c', 'How many people are eating?', ['three', 'two', 'four', 'five']],
        ['c', 'Where is their table?', ['near the window', 'near the door', 'outside', 'upstairs']],
        ['c', 'What does Yusuf order?', ['chicken with rice', 'grilled fish', 'lentil soup', 'only juice']],
        ['c', 'What do they drink?', ['orange juice', 'tea', 'milk', 'water']],
        ['c', 'How much is the bill?', ['120 dirhams', '100 dirhams', '20 dirhams', '200 dirhams']]
      ])
    ],
    u6c: [
      L('u6cz1', 'Listening: The weather in the Emirates', 'A short report about the seasons.', 'الطَّقْسُ فِي الإِمَارَاتِ', [
        ['يَخْتَلِفُ الطَّقْسُ فِي الإِمَارَاتِ مِنْ فَصْلٍ إِلَى فَصْلٍ.', 'The weather in the Emirates changes from season to season.'],
        ['فِي الصَّيْفِ يَكُونُ الجَوُّ حَارًّا جِدًّا وَرَطْبًا.', 'In summer the weather is very hot and humid.'],
        ['قَدْ تَصِلُ الحَرَارَةُ إِلَى خَمْسِينَ دَرَجَةً.', 'The temperature can reach fifty degrees.'],
        ['لِذَلِكَ يَبْقَى النَّاسُ فِي البُيُوتِ وَالمَرَاكِزِ المُكَيَّفَةِ.', 'So people stay in homes and air-conditioned centres.'],
        ['أَمَّا فِي الشِّتَاءِ فَالجَوُّ لَطِيفٌ وَمُعْتَدِلٌ.', 'In winter, however, the weather is pleasant and mild.'],
        ['يَخْرُجُ النَّاسُ إِلَى البَحْرِ وَالصَّحْرَاءِ وَالحَدَائِقِ.', 'People go out to the sea, the desert and the parks.'],
        ['وَيَنْزِلُ المَطَرُ قَلِيلًا فِي بَعْضِ الأَيَّامِ.', 'And a little rain falls on some days.'],
        ['وَفِي الجِبَالِ قَدْ يَكُونُ اللَّيْلُ بَارِدًا.', 'In the mountains the night can be cold.'],
        ['الطَّقْسُ الجَمِيلُ يَجْذِبُ السُّيَّاحَ فِي الشِّتَاءِ.', 'The lovely weather draws tourists in winter.'],
        ['فَالشِّتَاءُ هُوَ أَجْمَلُ فُصُولِ السَّنَةِ عِنْدَ كَثِيرٍ مِنَ النَّاسِ.', 'So winter is the most beautiful season of the year for many people.']
      ], ['طَقْس|ṭaqs|weather', 'رَطْب|raṭb|humid', 'مُكَيَّف|mukayyaf|air-conditioned', 'مُعْتَدِل|muʿtadil|mild', 'سُيَّاح|suyyaaḥ|tourists'], [
        ['c', 'How is summer in the Emirates?', ['very hot and humid', 'cold and rainy', 'mild', 'windy and cold']],
        ['c', 'How hot can it get?', ['fifty degrees', 'thirty degrees', 'forty degrees', 'sixty degrees']],
        ['c', 'Where can the night be cold?', ['in the mountains', 'by the sea', 'in the city', 'in the malls']],
        ['c', 'What draws tourists in winter?', ['the lovely weather', 'the rain', 'the heat', 'the schools']],
        ['c', 'In the sentence «يَنْزِلُ المَطَرُ», المَطَرُ is…', ['the doer (فَاعِل), مَرْفُوع', 'the object, مَنْصُوب', 'after a preposition, مَجْرُور', 'a verb']]
      ])
    ],
    u7: [
      L('u7z1', 'Listening: A visit to the museum', 'A school trip to a history museum.', 'زِيَارَةٌ إِلَى المَتْحَفِ', [
        ['زَارَ طُلَّابُ الصَّفِّ الحَادِي عَشَرَ مَتْحَفَ اللُّوفَرِ فِي أَبُوظَبِي.', 'The Grade 11 students visited the Louvre museum in Abu Dhabi.'],
        ['اسْتَقْبَلَتْهُمْ مُرْشِدَةٌ لَطِيفَةٌ عِنْدَ البَابِ.', 'A kind guide welcomed them at the door.'],
        ['قَالَتِ المُرْشِدَةُ: «فِي هَذَا المَتْحَفِ قِطَعٌ مِنْ حَضَارَاتٍ كَثِيرَةٍ.»', 'The guide said: “In this museum there are pieces from many civilisations.”'],
        ['رَأَى الطُّلَّابُ تَمَاثِيلَ قَدِيمَةً مِنْ مِصْرَ وَاليُونَانِ.', 'The students saw old statues from Egypt and Greece.'],
        ['وَشَاهَدُوا مَخْطُوطَاتٍ عَرَبِيَّةً جَمِيلَةً كُتِبَتْ بِخَطٍّ رَائِعٍ.', 'They saw beautiful Arabic manuscripts written in wonderful handwriting.'],
        ['سَأَلَ أَحْمَدُ: «كَمْ عُمْرُ هَذِهِ المَخْطُوطَةِ؟»', 'Ahmad asked: “How old is this manuscript?”'],
        ['أَجَابَتِ المُرْشِدَةُ: «عُمْرُهَا أَكْثَرُ مِنْ سَبْعِمِئَةِ سَنَةٍ.»', 'The guide answered: “It is more than seven hundred years old.”'],
        ['تَعَجَّبَ الطُّلَّابُ، وَالْتَقَطُوا صُوَرًا كَثِيرَةً.', 'The students were amazed and took many photos.'],
        ['ثُمَّ جَلَسُوا تَحْتَ القُبَّةِ الكَبِيرَةِ، وَشَاهَدُوا الضَّوْءَ يَمُرُّ مِنْ ثُقُوبِهَا.', 'Then they sat under the big dome and watched the light pass through its holes.'],
        ['قَالَتِ المُعَلِّمَةُ: «المَتْحَفُ يُعَلِّمُنَا أَنَّ النَّاسَ يَتَعَلَّمُونَ مِنْ بَعْضِهِمْ.»', 'The teacher said: “The museum teaches us that people learn from one another.”'],
        ['رَجَعَ الطُّلَّابُ إِلَى المَدْرَسَةِ، وَكَتَبَ كُلُّ وَاحِدٍ تَقْرِيرًا عَنِ الزِّيَارَةِ.', 'The students went back to school, and each one wrote a report about the visit.']
      ], ['مَتْحَف|matḥaf|museum', 'مُرْشِدَة|murshida|guide (woman)', 'حَضَارَة|ḥaḍaara|civilisation', 'مَخْطُوطَة|makhṭuuṭa|manuscript', 'قُبَّة|qubba|dome'], [
        ['c', 'Which museum did they visit?', ['the Louvre Abu Dhabi', 'a science museum', 'a car museum', 'a museum in Cairo']],
        ['c', 'Who welcomed them?', ['a guide', 'the head teacher', 'a policeman', 'Ahmad']],
        ['c', 'How old is the manuscript?', ['more than 700 years', '70 years', '100 years', '2000 years']],
        ['c', 'What did they watch under the dome?', ['the light passing through holes', 'a film', 'the rain', 'a show']],
        ['c', 'What did each student write afterwards?', ['a report', 'a poem', 'a letter', 'a story']]
      ])
    ],
    u7b: [
      L('u7bz1', 'Listening: The fisherman and the pearl', 'An old story from the Gulf, told in the past tense.', 'الصَّيَّادُ وَاللُّؤْلُؤَةُ', [
        ['كَانَ فِي قَرْيَةٍ عَلَى شَاطِئِ الخَلِيجِ صَيَّادٌ فَقِيرٌ اسْمُهُ سَالِمٌ.', 'In a village on the Gulf shore there was a poor fisherman called Salim.'],
        ['كَانَ يَخْرُجُ كُلَّ صَبَاحٍ بِقَارِبِهِ الصَّغِيرِ، وَيَرْجِعُ فِي المَسَاءِ.', 'Every morning he went out in his small boat and came back in the evening.'],
        ['وَفِي يَوْمٍ مِنَ الأَيَّامِ غَاصَ فِي البَحْرِ، فَوَجَدَ مَحَارَةً كَبِيرَةً.', 'One day he dived into the sea and found a big oyster.'],
        ['فَتَحَهَا، فَرَأَى فِيهَا لُؤْلُؤَةً بَيْضَاءَ تَلْمَعُ كَالقَمَرِ.', 'He opened it and saw in it a white pearl shining like the moon.'],
        ['فَرِحَ سَالِمٌ فَرَحًا شَدِيدًا، وَذَهَبَ إِلَى التَّاجِرِ فِي السُّوقِ.', 'Salim was overjoyed and went to the merchant in the market.'],
        ['قَالَ التَّاجِرُ: «هَذِهِ لُؤْلُؤَةٌ صَغِيرَةٌ، أُعْطِيكَ بِهَا عَشَرَةَ دَنَانِيرَ.»', 'The merchant said: “This is a small pearl; I’ll give you ten dinars for it.”'],
        ['عَرَفَ سَالِمٌ أَنَّ التَّاجِرَ يَكْذِبُ، فَلَمْ يَبِعْهَا.', 'Salim knew the merchant was lying, so he did not sell it.'],
        ['ذَهَبَ إِلَى تَاجِرٍ آخَرَ مَعْرُوفٍ بِالأَمَانَةِ.', 'He went to another merchant known for his honesty.'],
        ['نَظَرَ التَّاجِرُ الأَمِينُ إِلَيْهَا طَوِيلًا، ثُمَّ قَالَ: «هَذِهِ أَجْمَلُ لُؤْلُؤَةٍ رَأَيْتُهَا!»', 'The honest merchant looked at it for a long time, then said: “This is the most beautiful pearl I have seen!”'],
        ['وَاشْتَرَاهَا بِأَلْفِ دِينَارٍ.', 'And he bought it for a thousand dinars.'],
        ['اشْتَرَى سَالِمٌ قَارِبًا جَدِيدًا، وَسَاعَدَ جِيرَانَهُ الفُقَرَاءَ.', 'Salim bought a new boat and helped his poor neighbours.'],
        ['وَكَانَ يَقُولُ دَائِمًا: «الأَمَانَةُ أَغْلَى مِنَ اللُّؤْلُؤِ.»', 'And he always used to say: “Honesty is more precious than pearls.”']
      ], ['صَيَّاد|ṣayyaad|fisherman', 'غَاصَ|ghaaṣa|he dived', 'مَحَارَة|maḥaara|oyster', 'تَاجِر|taajir|merchant', 'أَمَانَة|amaana|honesty'], [
        ['c', 'Who was Salim?', ['a poor fisherman', 'a rich merchant', 'a teacher', 'a sailor from far away']],
        ['c', 'What did he find in the oyster?', ['a white pearl', 'gold', 'a small fish', 'nothing']],
        ['c', 'Why did Salim not sell to the first merchant?', ['the merchant was lying', 'the price was too high', 'the market was closed', 'he wanted to keep it']],
        ['c', 'How much did the honest merchant pay?', ['a thousand dinars', 'ten dinars', 'a hundred dinars', 'nothing']],
        ['c', 'تَلْمَعُ كَالقَمَرِ is…', ['a simile', 'a question', 'a command', 'a number']],
        ['c', 'What is the lesson of the story?', ['honesty is worth more than wealth', 'the sea is dangerous', 'markets are noisy', 'boats are expensive']]
      ])
    ],
    u8: [
      L('u8z1', 'Listening: Sport and health', 'A short school radio talk about exercise.', 'الرِّيَاضَةُ وَالصِّحَّةُ', [
        ['صَبَاحُ الخَيْرِ أَيُّهَا الطُّلَّابُ، وَأَهْلًا بِكُمْ فِي الإِذَاعَةِ المَدْرَسِيَّةِ.', 'Good morning, students, and welcome to the school radio.'],
        ['مَوْضُوعُنَا اليَوْمَ هُوَ الرِّيَاضَةُ وَأَثَرُهَا فِي صِحَّةِ الإِنْسَانِ.', 'Our topic today is sport and its effect on human health.'],
        ['يَقُولُ الأَطِبَّاءُ إِنَّ الحَرَكَةَ ضَرُورِيَّةٌ لِلْجِسْمِ كَالطَّعَامِ وَالمَاءِ.', 'Doctors say that movement is as necessary for the body as food and water.'],
        ['فَالرِّيَاضَةُ تُقَوِّي القَلْبَ، وَتُنَشِّطُ الدَّوْرَةَ الدَّمَوِيَّةَ.', 'Sport strengthens the heart and boosts the blood circulation.'],
        ['وَهِيَ تُسَاعِدُ عَلَى النَّوْمِ الجَيِّدِ، وَتُخَفِّفُ القَلَقَ.', 'It helps you sleep well and eases worry.'],
        ['وَلَا يَحْتَاجُ الأَمْرُ إِلَى نَادٍ غَالٍ أَوْ أَجْهِزَةٍ كَثِيرَةٍ.', 'And you do not need an expensive club or a lot of equipment.'],
        ['يَكْفِي أَنْ تَمْشِيَ نِصْفَ سَاعَةٍ كُلَّ يَوْمٍ مَشْيًا سَرِيعًا.', 'It is enough to walk briskly for half an hour every day.'],
        ['وَيُمْكِنُكَ أَنْ تَصْعَدَ الدَّرَجَ بَدَلًا مِنَ المِصْعَدِ.', 'And you can take the stairs instead of the lift.'],
        ['لَكِنْ لَا تَنْسَ أَنْ تَشْرَبَ المَاءَ قَبْلَ التَّمْرِينِ وَبَعْدَهُ.', 'But do not forget to drink water before and after exercise.'],
        ['وَلَا تَتَمَرَّنْ فِي الشَّمْسِ القَوِيَّةِ وَقْتَ الظُّهْرِ.', 'And do not exercise in the strong sun at midday.'],
        ['وَتَذَكَّرُوا أَنَّ العَقْلَ السَّلِيمَ فِي الجِسْمِ السَّلِيمِ.', 'And remember: a healthy mind lives in a healthy body.'],
        ['هَذَا مَا عِنْدَنَا اليَوْمَ، وَإِلَى اللِّقَاءِ فِي حَلْقَةِ الغَدِ.', 'That is all for today; see you in tomorrow’s episode.']
      ], ['إِذَاعَة|idhaaʿa|radio broadcast', 'أَثَر|athar|effect', 'تُقَوِّي|tuqawwii|strengthens', 'قَلَق|qalaq|worry', 'مِصْعَد|miṣʿad|lift, elevator'], [
        ['c', 'Where is this talk?', ['on the school radio', 'in a hospital', 'at a sports club', 'on TV']],
        ['c', 'According to doctors, movement is as necessary as…', ['food and water', 'money', 'school', 'sleep only']],
        ['c', 'How long should you walk every day?', ['half an hour', 'two hours', 'ten minutes', 'one hour']],
        ['c', 'When should you not exercise?', ['in the strong sun at midday', 'in the morning', 'after school', 'at the weekend']],
        ['c', 'In «لَا تَتَمَرَّنْ», the verb ends in sukūn because…', ['لَا here forbids (جَزْم)', 'it is in the past', 'it is a noun', 'it is plural']]
      ])
    ],
    u8b: [
      L('u8bz1', 'Listening: News from the book fair', 'A news report. Listen for the facts: who, where, when and how many.', 'مَعْرِضُ الكِتَابِ', [
        ['افْتُتِحَ صَبَاحَ اليَوْمِ مَعْرِضُ أَبُوظَبِي الدَّوْلِيُّ لِلْكِتَابِ.', 'The Abu Dhabi International Book Fair opened this morning.'],
        ['وَيُشَارِكُ فِي المَعْرِضِ هَذَا العَامَ أَكْثَرُ مِنْ أَلْفِ دَارِ نَشْرٍ.', 'More than a thousand publishers are taking part in the fair this year.'],
        ['وَتَأْتِي دُورُ النَّشْرِ مِنْ تِسْعِينَ دَوْلَةً.', 'The publishers come from ninety countries.'],
        ['وَيَسْتَمِرُّ المَعْرِضُ سَبْعَةَ أَيَّامٍ، مِنَ العَاشِرَةِ صَبَاحًا حَتَّى العَاشِرَةِ لَيْلًا.', 'The fair runs for seven days, from ten in the morning until ten at night.'],
        ['وَخُصِّصَ جَنَاحٌ كَبِيرٌ لِكُتُبِ الأَطْفَالِ وَالقِصَصِ المُصَوَّرَةِ.', 'A large hall has been set aside for children’s books and picture stories.'],
        ['كَمَا تُقَامُ نَدَوَاتٌ يَوْمِيَّةٌ يَتَحَدَّثُ فِيهَا كُتَّابٌ وَشُعَرَاءُ.', 'Daily talks are also held, where writers and poets speak.'],
        ['وَقَالَ مُدِيرُ المَعْرِضِ: «هَدَفُنَا أَنْ يَعُودَ الكِتَابُ صَدِيقًا لِكُلِّ بَيْتٍ.»', 'The director of the fair said: “Our aim is for the book to be a friend of every home again.”'],
        ['وَأَضَافَ أَنَّ عَدَدَ الزُّوَّارِ فِي العَامِ المَاضِي تَجَاوَزَ ثَلَاثَمِئَةِ أَلْفِ زَائِرٍ.', 'He added that last year the number of visitors passed three hundred thousand.'],
        ['وَيَحْصُلُ طُلَّابُ المَدَارِسِ عَلَى خَصْمٍ خَاصٍّ عِنْدَ شِرَاءِ الكُتُبِ.', 'School students get a special discount when buying books.'],
        ['وَيُمْكِنُ لِلزُّوَّارِ الوُصُولُ إِلَى المَعْرِضِ بِالحَافِلَاتِ المَجَّانِيَّةِ.', 'Visitors can reach the fair by free buses.'],
        ['وَيُتَوَقَّعُ أَنْ يَزِيدَ عَدَدُ الزُّوَّارِ هَذَا العَامَ.', 'The number of visitors is expected to rise this year.'],
        ['وَالدُّخُولُ إِلَى المَعْرِضِ مَجَّانِيٌّ لِلْجَمِيعِ.', 'Entry to the fair is free for everyone.']
      ], ['مَعْرِض|maʿriḍ|fair, exhibition', 'دَار نَشْر|daar nashr|publishing house', 'نَدْوَة|nadwa|talk, seminar', 'زُوَّار|zuwwaar|visitors', 'خَصْم|khaṣm|discount'], [
        ['c', 'How many publishers are taking part?', ['more than a thousand', 'ninety', 'three hundred', 'seven']],
        ['c', 'How long does the fair run?', ['seven days', 'ten days', 'one month', 'two days']],
        ['c', 'Who gets a special discount?', ['school students', 'writers', 'tourists', 'teachers']],
        ['c', 'How much does entry cost?', ['it is free', '10 dirhams', '50 dirhams', 'only children pay']],
        ['c', 'What is the director’s aim?', ['that books become a friend of every home', 'to sell more buses', 'to have more poets', 'to close early']],
        ['c', '«افْتُتِحَ المَعْرِضُ» is…', ['a passive verb (مَبْنِيّ لِلْمَجْهُول)', 'a command', 'a question', 'a present verb']]
      ])
    ],
    u9: [
      L('u9z1', 'Listening: The good neighbour', 'A story about kindness, with longer sentences.', 'الجَارُ الطَّيِّبُ', [
        ['انْتَقَلَتْ أُسْرَةُ عَلِيٍّ إِلَى حَيٍّ جَدِيدٍ لَا يَعْرِفُونَ فِيهِ أَحَدًا.', 'Ali’s family moved to a new neighbourhood where they knew no one.'],
        ['وَفِي اللَّيْلَةِ الأُولَى انْقَطَعَتِ الكَهْرُبَاءُ عَنِ البَيْتِ، وَكَانَ الجَوُّ شَدِيدَ الحَرَارَةِ.', 'On the first night the electricity in the house went off, and the weather was very hot.'],
        ['لَمْ يَعْرِفِ الأَبُ مَاذَا يَفْعَلُ، فَالأَطْفَالُ يَبْكُونَ، وَالمَحَلَّاتُ مُغْلَقَةٌ.', 'The father did not know what to do: the children were crying and the shops were closed.'],
        ['وَإِذَا بِالبَابِ يُطْرَقُ، فَفَتَحَهُ، فَوَجَدَ رَجُلًا مُسِنًّا يَحْمِلُ مِصْبَاحًا.', 'Then there was a knock at the door; he opened it and found an old man carrying a lamp.'],
        ['قَالَ الرَّجُلُ: «أَنَا جَارُكُمْ أَبُو سَعِيدٍ، رَأَيْتُ بَيْتَكُمْ مُظْلِمًا فَجِئْتُ.»', 'The man said: “I am your neighbour Abu Saeed; I saw your house dark, so I came.”'],
        ['وَلَمْ يَكْتَفِ بِذَلِكَ، بَلْ أَصْلَحَ السِّلْكَ المَقْطُوعَ فِي دَقَائِقَ.', 'And that was not all: he fixed the cut wire in minutes.'],
        ['عَادَتِ الكَهْرُبَاءُ، وَهَدَأَ الأَطْفَالُ، وَشَكَرَهُ الأَبُ شُكْرًا كَبِيرًا.', 'The electricity came back, the children calmed down, and the father thanked him warmly.'],
        ['فَقَالَ أَبُو سَعِيدٍ: «لَا شُكْرَ عَلَى وَاجِبٍ، فَالجَارُ لِلْجَارِ.»', 'Abu Saeed said: “No thanks are needed for a duty; a neighbour is there for his neighbour.”'],
        ['وَمُنْذُ ذَلِكَ اليَوْمِ صَارَتِ الأُسْرَتَانِ كَأُسْرَةٍ وَاحِدَةٍ.', 'From that day the two families became like one family.'],
        ['يَزُورُ عَلِيٌّ جَارَهُ كُلَّ أُسْبُوعٍ، وَيَقْرَأُ لَهُ الصُّحُفَ لِأَنَّ بَصَرَهُ ضَعُفَ.', 'Ali visits his neighbour every week and reads him the newspapers, because his eyesight has weakened.'],
        ['وَتُرْسِلُ أُمُّ عَلِيٍّ إِلَيْهِ طَبَقًا مِنْ طَعَامِهَا كُلَّمَا طَبَخَتْ شَيْئًا جَدِيدًا.', 'Ali’s mother sends him a plate of her food whenever she cooks something new.'],
        ['تَعَلَّمَ عَلِيٌّ أَنَّ الإِحْسَانَ يَبْدَأُ بِخُطْوَةٍ صَغِيرَةٍ، ثُمَّ يَكْبَرُ.', 'Ali learned that kindness begins with a small step, then grows.'],
        ['وَأَنَّ أَجْمَلَ مَا فِي البَيْتِ لَيْسَ جُدْرَانَهُ، بَلْ مَنْ يَسْكُنُ حَوْلَهُ.', 'And that the most beautiful thing about a home is not its walls, but who lives around it.']
      ], ['حَيّ|ḥayy|neighbourhood', 'انْقَطَعَت|inqaṭaʿat|was cut off', 'مُسِنّ|musinn|elderly', 'مِصْبَاح|miṣbaaḥ|lamp', 'إِحْسَان|iḥsaan|kindness'], [
        ['c', 'What happened on the first night?', ['the electricity went off', 'it rained', 'a child got lost', 'the car broke down']],
        ['c', 'Who knocked at the door?', ['an old neighbour with a lamp', 'a policeman', 'an electrician', 'Ali’s uncle']],
        ['c', 'What did Abu Saeed fix?', ['a cut wire', 'the door', 'the car', 'the window']],
        ['c', 'Why does Ali read the newspapers to him?', ['his eyesight has weakened', 'he cannot read Arabic', 'he is busy', 'he is very young']],
        ['c', '«لَمْ يَعْرِفِ الأَبُ»: why the kasra on يَعْرِفِ?', ['to join it to the next word after جَزْم', 'it is مَجْرُور', 'it is a noun', 'it is a mistake']],
        ['c', 'What did Ali learn?', ['kindness starts with a small step', 'new houses are dark', 'neighbours are noisy', 'electricity is expensive']]
      ])
    ],
    u9b: [
      L('u9bz1', 'Listening: Water is the secret of life', 'A talk with facts, reasons and advice.', 'المَاءُ سِرُّ الحَيَاةِ', [
        ['قَالَ اللهُ تَعَالَى: ﴿وَجَعَلْنَا مِنَ المَاءِ كُلَّ شَيْءٍ حَيٍّ﴾.', 'God the Exalted said: “And We made from water every living thing.”'],
        ['فَالمَاءُ أَصْلُ الحَيَاةِ، وَلَا يَسْتَطِيعُ إِنْسَانٌ وَلَا حَيَوَانٌ وَلَا نَبَاتٌ أَنْ يَعِيشَ بِدُونِهِ.', 'Water is the origin of life; no person, animal or plant can live without it.'],
        ['وَمَعَ أَنَّ المَاءَ يُغَطِّي أَكْثَرَ مِنْ سَبْعِينَ فِي المِئَةِ مِنَ الأَرْضِ، فَإِنَّ أَغْلَبَهُ مَالِحٌ.', 'Although water covers more than seventy percent of the earth, most of it is salty.'],
        ['أَمَّا المَاءُ العَذْبُ الَّذِي نَشْرَبُهُ فَقَلِيلٌ جِدًّا.', 'As for the fresh water we drink, there is very little of it.'],
        ['وَفِي بِلَادِنَا تَقِلُّ الأَمْطَارُ، لِذَلِكَ نَعْتَمِدُ عَلَى تَحْلِيَةِ مِيَاهِ البَحْرِ.', 'In our country rain is scarce, so we rely on desalinating seawater.'],
        ['وَهَذِهِ العَمَلِيَّةُ تَحْتَاجُ إِلَى طَاقَةٍ كَبِيرَةٍ وَأَمْوَالٍ كَثِيرَةٍ.', 'This process needs a lot of energy and a lot of money.'],
        ['لِذَا فَإِنَّ كُلَّ قَطْرَةٍ نُهْدِرُهَا خَسَارَةٌ لَنَا جَمِيعًا.', 'So every drop we waste is a loss for all of us.'],
        ['وَيُمْكِنُ لِكُلِّ فَرْدٍ أَنْ يُسَاهِمَ فِي التَّرْشِيدِ بِخُطُوَاتٍ سَهْلَةٍ.', 'Every person can help save water with easy steps.'],
        ['أَوَّلًا: أَغْلِقِ الصُّنْبُورَ وَأَنْتَ تُنَظِّفُ أَسْنَانَكَ.', 'First: turn off the tap while you brush your teeth.'],
        ['ثَانِيًا: أَصْلِحِ التَّسْرِيبَ فِي البَيْتِ فَوْرًا.', 'Second: fix leaks at home straight away.'],
        ['ثَالِثًا: اسْقِ النَّبَاتَاتِ فِي الصَّبَاحِ البَاكِرِ أَوْ فِي المَسَاءِ، حَتَّى لَا يَتَبَخَّرَ المَاءُ.', 'Third: water plants early in the morning or in the evening, so the water does not evaporate.'],
        ['إِنَّ المُحَافَظَةَ عَلَى المَاءِ لَيْسَتْ عَادَةً حَسَنَةً فَقَطْ، بَلْ هِيَ مَسْؤُولِيَّةٌ.', 'Saving water is not just a good habit; it is a responsibility.'],
        ['فَلْنَجْعَلْ كُلَّ قَطْرَةٍ تَحْكِي قِصَّةَ وَعْيِنَا.', 'So let every drop tell the story of our awareness.']
      ], ['عَذْب|ʿadhb|fresh (water)', 'تَحْلِيَة|taḥliya|desalination', 'نُهْدِرُ|nuhdiru|we waste', 'تَرْشِيد|tarshiid|saving, careful use', 'صُنْبُور|ṣunbuur|tap'], [
        ['c', 'How much of the earth does water cover?', ['more than 70%', 'about 50%', 'less than 30%', 'all of it']],
        ['c', 'Why does our country rely on desalination?', ['rain is scarce', 'the sea is near', 'it is cheap', 'there are many rivers']],
        ['c', 'What does desalination need?', ['a lot of energy and money', 'only sunlight', 'nothing special', 'rain']],
        ['c', 'When should you water plants?', ['early morning or evening', 'at midday', 'only at night', 'once a month']],
        ['c', 'In «إِنَّ المُحَافَظَةَ», why المُحَافَظَةَ with fatḥa?', ['it is the noun of إِنَّ (مَنْصُوب)', 'it is a doer', 'it is after a preposition', 'it is a verb']],
        ['c', 'What is the speaker’s purpose?', ['to persuade us to save water', 'to tell a story', 'to describe the sea', 'to advertise a product']]
      ])
    ],
    u10: [
      L('u10z1', 'Listening: The desert at night', 'A descriptive passage full of images. Notice the similes and metaphors.', 'الصَّحْرَاءُ لَيْلًا', [
        ['حِينَ تَغِيبُ الشَّمْسُ عَنِ الصَّحْرَاءِ، تَتَغَيَّرُ الدُّنْيَا كُلُّهَا.', 'When the sun sets over the desert, the whole world changes.'],
        ['تَخْلَعُ الرِّمَالُ ثَوْبَهَا الذَّهَبِيَّ، وَتَلْبَسُ ثَوْبًا فِضِّيًّا هَادِئًا.', 'The sands take off their golden dress and put on a calm silver one.'],
        ['وَتَهُبُّ نَسْمَةٌ بَارِدَةٌ كَأَنَّهَا يَدُ أُمٍّ تَمْسَحُ عَلَى جَبِينِ طِفْلِهَا.', 'A cool breeze blows, as if it were a mother’s hand stroking her child’s forehead.'],
        ['ثُمَّ تَخْرُجُ النُّجُومُ وَاحِدَةً بَعْدَ أُخْرَى، حَتَّى تَمْتَلِئَ السَّمَاءُ.', 'Then the stars come out one after another, until the sky is full.'],
        ['وَالقَمَرُ يَطِلُّ مِنْ خَلْفِ الكُثْبَانِ كَوَجْهٍ خَجُولٍ.', 'And the moon peeps from behind the dunes like a shy face.'],
        ['يَجْلِسُ البَدْوُ حَوْلَ النَّارِ، وَيَتَصَاعَدُ دُخَانُ القَهْوَةِ.', 'The Bedouins sit around the fire, and the smoke of the coffee rises.'],
        ['وَيَحْكِي الشَّيْخُ قِصَصَ الأَجْدَادِ الَّذِينَ قَطَعُوا هَذِهِ الرِّمَالَ عَلَى ظُهُورِ الإِبِلِ.', 'The old man tells stories of the ancestors who crossed these sands on camelback.'],
        ['كَانُوا يَهْتَدُونَ بِالنُّجُومِ، فَهِيَ خَرِيطَتُهُمُ المُعَلَّقَةُ فِي السَّمَاءِ.', 'They found their way by the stars: these were their map hanging in the sky.'],
        ['وَيَسُودُ صَمْتٌ عَمِيقٌ، لَا تَسْمَعُ فِيهِ إِلَّا صَوْتَ الرِّيحِ.', 'A deep silence falls, in which you hear nothing but the sound of the wind.'],
        ['هُنَا يَشْعُرُ الإِنْسَانُ بِصِغَرِهِ أَمَامَ هَذَا الكَوْنِ الوَاسِعِ.', 'Here a person feels how small he is before this vast universe.'],
        ['وَيَشْعُرُ أَيْضًا بِسَلَامٍ لَا تَعْرِفُهُ المُدُنُ المُزْدَحِمَةُ.', 'And he also feels a peace that crowded cities do not know.'],
        ['مَا أَجْمَلَ لَيْلَ الصَّحْرَاءِ!', 'How beautiful the desert night is!'],
        ['إِنَّهُ كِتَابٌ مَفْتُوحٌ، لَا يَقْرَؤُهُ إِلَّا مَنْ سَكَتَ وَتَأَمَّلَ.', 'It is an open book, read only by those who fall silent and reflect.'],
        ['فَإِذَا زُرْتَ الصَّحْرَاءَ يَوْمًا، فَلَا تَنَمْ مُبَكِّرًا.', 'So if you visit the desert one day, do not go to sleep early.']
      ], ['تَخْلَعُ|takhlaʿu|takes off', 'نَسْمَة|nasma|breeze', 'كُثْبَان|kuthbaan|dunes', 'يَهْتَدُونَ|yahtaduuna|they find their way', 'تَأَمَّلَ|taʾammala|he reflected'], [
        ['c', '«تَخْلَعُ الرِّمَالُ ثَوْبَهَا الذَّهَبِيَّ» is…', ['a metaphor (اِسْتِعَارَة)', 'a simile with a tool', 'a question', 'a plain fact']],
        ['c', 'The breeze is compared to…', ['a mother’s hand', 'a fire', 'a map', 'a book']],
        ['c', 'How did the ancestors find their way?', ['by the stars', 'by the moon only', 'with a phone', 'by following the wind']],
        ['c', 'What can you hear in the deep silence?', ['only the wind', 'cars', 'music', 'nothing at all']],
        ['c', '«مَا أَجْمَلَ لَيْلَ الصَّحْرَاءِ!» is a sentence of…', ['wonder (تَعَجُّب)', 'a question', 'a command', 'a condition']],
        ['c', 'What does the writer advise?', ['not to sleep early in the desert', 'not to visit the desert', 'to bring a map', 'to stay in the city']]
      ])
    ],
    u11: [
      L('u11z1', 'Listening: A word on graduation day', 'A speech to students finishing school. Listen for the main idea and the advice.', 'كَلِمَةٌ فِي يَوْمِ التَّخَرُّجِ', [
        ['أَيُّهَا الخِرِّيجُونَ الأَعِزَّاءُ، أَيُّهَا الآبَاءُ وَالأُمَّهَاتُ الكِرَامُ:', 'Dear graduates, honoured fathers and mothers:'],
        ['السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ.', 'Peace be upon you, and God’s mercy and blessings.'],
        ['نَجْتَمِعُ اليَوْمَ لِنَحْتَفِلَ بِثَمَرَةِ سَنَوَاتٍ مِنَ التَّعَبِ وَالسَّهَرِ.', 'We gather today to celebrate the fruit of years of hard work and late nights.'],
        ['لَقَدْ وَصَلْتُمْ إِلَى نِهَايَةِ مَرْحَلَةٍ، لَكِنَّكُمْ عَلَى بَابِ مَرْحَلَةٍ أَكْبَرَ.', 'You have reached the end of one stage, but you stand at the door of a bigger one.'],
        ['فَالشَّهَادَةُ الَّتِي تَحْمِلُونَهَا لَيْسَتْ نِهَايَةَ الطَّرِيقِ، بَلْ هِيَ مِفْتَاحُهُ.', 'The certificate you hold is not the end of the road; it is its key.'],
        ['وَأُرِيدُ أَنْ أُوصِيَكُمْ بِثَلَاثٍ تَحْمِلُونَهَا مَعَكُمْ أَيْنَمَا ذَهَبْتُمْ.', 'I want to leave you with three things to carry wherever you go.'],
        ['الأُولَى: لَا تَتَوَقَّفُوا عَنِ التَّعَلُّمِ، فَالعَالَمُ يَتَغَيَّرُ كُلَّ يَوْمٍ.', 'The first: never stop learning, for the world changes every day.'],
        ['الثَّانِيَةُ: اجْعَلُوا الأَخْلَاقَ قَبْلَ الشَّهَادَاتِ، فَالعِلْمُ بِلَا خُلُقٍ كَشَجَرَةٍ بِلَا ثَمَرٍ.', 'The second: put good character before certificates, for knowledge without character is like a tree without fruit.'],
        ['الثَّالِثَةُ: لَا تَخَافُوا مِنَ الفَشَلِ، فَمَنْ لَمْ يَسْقُطْ لَمْ يَتَعَلَّمِ النُّهُوضَ.', 'The third: do not fear failure, for whoever has not fallen has not learned to rise.'],
        ['وَتَذَكَّرُوا دَائِمًا مَنْ سَهِرَ عَلَيْكُمْ: آبَاءَكُمْ وَأُمَّهَاتِكُمْ وَمُعَلِّمِيكُمْ.', 'And always remember those who stayed up for you: your fathers, mothers and teachers.'],
        ['فَلَوْلَا صَبْرُهُمْ مَا وَقَفْتُمُ اليَوْمَ عَلَى هَذَا المَسْرَحِ.', 'Were it not for their patience, you would not be standing on this stage today.'],
        ['إِنَّ الوَطَنَ يَنْتَظِرُ مِنْكُمُ الكَثِيرَ، وَنَحْنُ وَاثِقُونَ أَنَّكُمْ أَهْلٌ لِذَلِكَ.', 'The country expects a great deal from you, and we are confident you are worthy of it.'],
        ['فَامْضُوا بِثِقَةٍ، وَاجْعَلُوا أَحْلَامَكُمْ أَكْبَرَ مِنْ مَخَاوِفِكُمْ.', 'So go forward with confidence, and make your dreams bigger than your fears.'],
        ['مُبَارَكٌ لَكُمُ النَّجَاحُ، وَإِلَى الأَمَامِ دَائِمًا.', 'Congratulations on your success, and always onwards.']
      ], ['خِرِّيج|khirriij|graduate', 'ثَمَرَة|thamara|fruit, result', 'أُوصِيَ|uuṣiya|to advise', 'النُّهُوض|an-nuhuuḍ|rising up', 'وَاثِقُون|waathiquun|confident'], [
        ['c', 'What is the main idea of the speech?', ['graduation is a start, not an end', 'exams are hard', 'parents are strict', 'the school is old']],
        ['c', 'The certificate is described as…', ['the key of the road', 'the end of the road', 'a heavy load', 'a small paper']],
        ['c', 'What is the second piece of advice?', ['put character before certificates', 'never stop learning', 'do not fear failure', 'travel abroad']],
        ['c', '«العِلْمُ بِلَا خُلُقٍ كَشَجَرَةٍ بِلَا ثَمَرٍ» is…', ['a simile (تَشْبِيه)', 'a metonymy', 'a question', 'a command']],
        ['c', 'Who stayed up for the students?', ['parents and teachers', 'their friends', 'the speaker only', 'nobody']],
        ['c', 'What kind of text is this?', ['a speech (خُطْبَة / كَلِمَة)', 'a news report', 'a poem', 'a story']]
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
