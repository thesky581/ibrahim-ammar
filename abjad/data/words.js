/* Vocabulary sets with a picture for every word: [picture, Arabic, transliteration, English].
   Not tied to the units: open a set any time and learn the words with their pictures. */
ABJAD.wordSets = [
  { id: 'w1', title: 'Fruit', ar: 'الفَوَاكِهُ', pic: '🍎', words: [
    ['🍎', 'تُفَّاحَة', 'tuffaaḥa', 'apple'], ['🍌', 'مَوْزَة', 'mawza', 'banana'], ['🍊', 'بُرْتُقَالَة', 'burtuqaala', 'orange'],
    ['🍇', 'عِنَب', 'ʿinab', 'grapes'], ['🍉', 'بِطِّيخ', 'biṭṭeekh', 'watermelon'], ['🍓', 'فَرَاوِلَة', 'faraawila', 'strawberry'],
    ['🍋', 'لَيْمُون', 'laymoon', 'lemon'], ['🥭', 'مَانْجُو', 'maanjoo', 'mango'], ['🍑', 'خَوْخ', 'khawkh', 'peach'],
    ['🍐', 'كُمَّثْرَى', 'kummathraa', 'pear'], ['🍍', 'أَنَانَاس', 'anaanaas', 'pineapple'], ['🥥', 'جَوْزُ الهِنْدِ', 'jawz al-hind', 'coconut'],
    ['🍒', 'كَرَز', 'karaz', 'cherries']] },
  { id: 'w2', title: 'Vegetables', ar: 'الخُضْرَوَاتُ', pic: '🥕', words: [
    ['🥕', 'جَزَر', 'jazar', 'carrots'], ['🍅', 'طَمَاطِم', 'ṭamaaṭim', 'tomatoes'], ['🥔', 'بَطَاطِس', 'baṭaaṭis', 'potatoes'],
    ['🥒', 'خِيَار', 'khiyaar', 'cucumber'], ['🧅', 'بَصَل', 'baṣal', 'onion'], ['🧄', 'ثُوم', 'thoom', 'garlic'],
    ['🌶️', 'فُلْفُل', 'fulful', 'pepper'], ['🥬', 'خَسّ', 'khass', 'lettuce'], ['🌽', 'ذُرَة', 'dhura', 'corn'],
    ['🍆', 'بَاذِنْجَان', 'baadhinjaan', 'aubergine'], ['🍄', 'فُطْر', 'fuṭr', 'mushroom'], ['🫛', 'بَازِلَّاء', 'baazillaaʾ', 'peas']] },
  { id: 'w3', title: 'At the table', ar: 'عَلَى المَائِدَةِ', pic: '🍽️', words: [
    ['🍞', 'خُبْز', 'khubz', 'bread'], ['🧀', 'جُبْن', 'jubn', 'cheese'], ['🥚', 'بَيْضَة', 'bayḍa', 'egg'],
    ['🍚', 'أَرُزّ', 'aruzz', 'rice'], ['🍗', 'دَجَاج', 'dajaaj', 'chicken'], ['🐟', 'سَمَك', 'samak', 'fish'],
    ['🥛', 'حَلِيب', 'ḥaleeb', 'milk'], ['💧', 'مَاء', 'maaʾ', 'water'], ['☕', 'قَهْوَة', 'qahwa', 'coffee'],
    ['🍵', 'شَاي', 'shaay', 'tea'], ['🧃', 'عَصِير', 'ʿaṣeer', 'juice'], ['🍯', 'عَسَل', 'ʿasal', 'honey'],
    ['🧂', 'مِلْح', 'milḥ', 'salt'], ['🍰', 'كَعْكَة', 'kaʿka', 'cake'], ['🍦', 'مُثَلَّجَات', 'muthallajaat', 'ice cream'],
    ['🥗', 'سَلَطَة', 'salaṭa', 'salad']] },
  { id: 'w4', title: 'Farm animals', ar: 'حَيَوَانَاتُ المَزْرَعَةِ', pic: '🐄', words: [
    ['🐪', 'جَمَل', 'jamal', 'camel'], ['🐄', 'بَقَرَة', 'baqara', 'cow'], ['🐑', 'خَرُوف', 'kharoof', 'sheep'],
    ['🐐', 'مَاعِز', 'maaʿiz', 'goat'], ['🐎', 'حِصَان', 'ḥiṣaan', 'horse'], ['🐓', 'دِيك', 'deek', 'rooster'],
    ['🐔', 'دَجَاجَة', 'dajaaja', 'hen'], ['🐈', 'قِطَّة', 'qiṭṭa', 'cat'], ['🐕', 'كَلْب', 'kalb', 'dog'],
    ['🐇', 'أَرْنَب', 'arnab', 'rabbit'], ['🦆', 'بَطَّة', 'baṭṭa', 'duck'], ['🫏', 'حِمَار', 'ḥimaar', 'donkey']] },
  { id: 'w5', title: 'Wild animals', ar: 'الحَيَوَانَاتُ البَرِّيَّةُ', pic: '🦁', words: [
    ['🦁', 'أَسَد', 'asad', 'lion'], ['🐯', 'نَمِر', 'namir', 'tiger'], ['🐘', 'فِيل', 'feel', 'elephant'],
    ['🦒', 'زَرَافَة', 'zaraafa', 'giraffe'], ['🐒', 'قِرْد', 'qird', 'monkey'], ['🐻', 'دُبّ', 'dubb', 'bear'],
    ['🐺', 'ذِئْب', 'dhiʾb', 'wolf'], ['🦊', 'ثَعْلَب', 'thaʿlab', 'fox'], ['🐍', 'ثُعْبَان', 'thuʿbaan', 'snake'],
    ['🐢', 'سُلَحْفَاة', 'sulaḥfaa', 'tortoise'], ['🦌', 'غَزَال', 'ghazaal', 'gazelle'], ['🐊', 'تِمْسَاح', 'timsaaḥ', 'crocodile'],
    ['🦓', 'حِمَارٌ وَحْشِيٌّ', 'ḥimaar waḥshiyy', 'zebra']] },
  { id: 'w6', title: 'Birds and sea life', ar: 'الطُّيُورُ وَحَيَوَانَاتُ البَحْرِ', pic: '🦅', words: [
    ['🦅', 'صَقْر', 'ṣaqr', 'falcon'], ['🕊️', 'حَمَامَة', 'ḥamaama', 'dove'], ['🦉', 'بُومَة', 'booma', 'owl'],
    ['🦜', 'بَبَّغَاء', 'babbaghaaʾ', 'parrot'], ['🐧', 'بِطْرِيق', 'biṭreeq', 'penguin'], ['🐦', 'عُصْفُور', 'ʿuṣfoor', 'small bird'],
    ['🐠', 'سَمَكَة', 'samaka', 'a fish'], ['🐬', 'دُلْفِين', 'dulfeen', 'dolphin'], ['🐋', 'حُوت', 'ḥoot', 'whale'],
    ['🦈', 'قِرْش', 'qirsh', 'shark'], ['🐙', 'أُخْطُبُوط', 'ukhṭubooṭ', 'octopus'], ['🦀', 'سَرَطَانُ البَحْرِ', 'saraṭaan al-baḥr', 'crab'],
    ['🐚', 'صَدَفَة', 'ṣadafa', 'shell']] },
  { id: 'w7', title: 'Around the house', ar: 'فِي البَيْتِ', pic: '🏠', words: [
    ['🚪', 'بَاب', 'baab', 'door'], ['🪟', 'نَافِذَة', 'naafidha', 'window'], ['🛏️', 'سَرِير', 'sareer', 'bed'],
    ['🪑', 'كُرْسِيّ', 'kursiyy', 'chair'], ['🛋️', 'أَرِيكَة', 'areeka', 'sofa'], ['📺', 'تِلْفَاز', 'tilfaaz', 'television'],
    ['🔑', 'مِفْتَاح', 'miftaaḥ', 'key'], ['💡', 'مِصْبَاح', 'miṣbaaḥ', 'lamp'], ['⏰', 'مُنَبِّه', 'munabbih', 'alarm clock'],
    ['🪞', 'مِرْآة', 'mirʾaa', 'mirror'], ['🚿', 'دُشّ', 'dushsh', 'shower'], ['🧹', 'مِكْنَسَة', 'miknasa', 'broom'],
    ['🧺', 'سَلَّة', 'salla', 'basket'], ['🕯️', 'شَمْعَة', 'shamʿa', 'candle'], ['🖼️', 'صُورَة', 'ṣoora', 'picture']] },
  { id: 'w8', title: 'Clothes', ar: 'المَلَابِسُ', pic: '👕', words: [
    ['👕', 'قَمِيص', 'qameeṣ', 'shirt'], ['👖', 'بِنْطَال', 'binṭaal', 'trousers'], ['👗', 'فُسْتَان', 'fustaan', 'dress'],
    ['🧥', 'مِعْطَف', 'miʿṭaf', 'coat'], ['👟', 'حِذَاء', 'ḥidhaaʾ', 'shoe'], ['🧦', 'جَوَارِب', 'jawaarib', 'socks'],
    ['🧢', 'قُبَّعَة', 'qubbaʿa', 'cap, hat'], ['🧣', 'وِشَاح', 'wishaaḥ', 'scarf'], ['🧤', 'قُفَّاز', 'quffaaz', 'glove'],
    ['👜', 'حَقِيبَةُ يَدٍ', 'ḥaqeebat yad', 'handbag'], ['⌚', 'سَاعَة', 'saaʿa', 'watch'], ['👓', 'نَظَّارَة', 'naẓẓaara', 'glasses'],
    ['💍', 'خَاتَم', 'khaatam', 'ring']] },
  { id: 'w9', title: 'Body and health', ar: 'الجِسْمُ وَالصِّحَّةُ', pic: '💪', words: [
    ['👁️', 'عَيْن', 'ʿayn', 'eye'], ['👂', 'أُذُن', 'udhun', 'ear'], ['👃', 'أَنْف', 'anf', 'nose'],
    ['👄', 'فَم', 'fam', 'mouth'], ['🦷', 'سِنّ', 'sinn', 'tooth'], ['✋', 'يَد', 'yad', 'hand'],
    ['🦶', 'قَدَم', 'qadam', 'foot'], ['🦵', 'رِجْل', 'rijl', 'leg'], ['💪', 'ذِرَاع', 'dhiraaʿ', 'arm'],
    ['🧠', 'دِمَاغ', 'dimaagh', 'brain'], ['❤️', 'قَلْب', 'qalb', 'heart'], ['🤒', 'مَرِيض', 'mareeḍ', 'ill'],
    ['💊', 'دَوَاء', 'dawaaʾ', 'medicine'], ['🩹', 'ضِمَادَة', 'ḍimaada', 'bandage'], ['🌡️', 'حُمَّى', 'ḥummaa', 'fever']] },
  { id: 'w10', title: 'Jobs', ar: 'المِهَنُ', pic: '🧑‍⚕️', words: [
    ['🧑‍⚕️', 'طَبِيب', 'ṭabeeb', 'doctor'], ['👩‍⚕️', 'مُمَرِّضَة', 'mumarriḍa', 'nurse (woman)'], ['🧑‍🏫', 'مُعَلِّم', 'muʿallim', 'teacher'],
    ['🧑‍🍳', 'طَبَّاخ', 'ṭabbaakh', 'cook, chef'], ['👮', 'شُرْطِيّ', 'shurṭiyy', 'police officer'], ['🧑‍🚒', 'رَجُلُ إِطْفَاءٍ', 'rajul iṭfaaʾ', 'firefighter'],
    ['🧑‍🌾', 'مُزَارِع', 'muzaariʿ', 'farmer'], ['🧑‍✈️', 'طَيَّار', 'ṭayyaar', 'pilot'], ['🧑‍🔧', 'مِيكَانِيكِيّ', 'meekaaneekiyy', 'mechanic'],
    ['👩‍💻', 'مُبَرْمِجَة', 'mubarmija', 'programmer (woman)'], ['🧑‍🎨', 'رَسَّام', 'rassaam', 'artist'], ['🧑‍⚖️', 'قَاضٍ', 'qaaḍin', 'judge'],
    ['👷', 'عَامِل', 'ʿaamil', 'worker'], ['🧑‍🔬', 'عَالِم', 'ʿaalim', 'scientist'], ['🧑‍💼', 'مُوَظَّف', 'muwaẓẓaf', 'office worker']] },
  { id: 'w11', title: 'Getting around', ar: 'المُوَاصَلَاتُ', pic: '🚗', words: [
    ['🚗', 'سَيَّارَة', 'sayyaara', 'car'], ['🚌', 'حَافِلَة', 'ḥaafila', 'bus'], ['🚕', 'سَيَّارَةُ أُجْرَةٍ', 'sayyaarat ujra', 'taxi'],
    ['🚲', 'دَرَّاجَة', 'darraaja', 'bicycle'], ['🏍️', 'دَرَّاجَةٌ نَارِيَّةٌ', 'darraaja naariyya', 'motorbike'], ['✈️', 'طَائِرَة', 'ṭaaʾira', 'plane'],
    ['🚆', 'قِطَار', 'qiṭaar', 'train'], ['🚇', 'مِتْرُو', 'mitroo', 'metro'], ['🚢', 'سَفِينَة', 'safeena', 'ship'],
    ['🛶', 'قَارِب', 'qaarib', 'boat'], ['🚁', 'طَائِرَةٌ مَرْوَحِيَّةٌ', 'ṭaaʾira marwaḥiyya', 'helicopter'], ['🚑', 'سَيَّارَةُ إِسْعَافٍ', 'sayyaarat isʿaaf', 'ambulance'],
    ['🚦', 'إِشَارَةُ المُرُورِ', 'ishaarat al-muroor', 'traffic light'], ['⛽', 'مَحَطَّةُ وَقُودٍ', 'maḥaṭṭat waqood', 'petrol station']] },
  { id: 'w12', title: 'Places in town', ar: 'أَمَاكِنُ فِي المَدِينَةِ', pic: '🏙️', words: [
    ['🏠', 'بَيْت', 'bayt', 'house'], ['🏫', 'مَدْرَسَة', 'madrasa', 'school'], ['🏥', 'مُسْتَشْفَى', 'mustashfaa', 'hospital'],
    ['🕌', 'مَسْجِد', 'masjid', 'mosque'], ['🏦', 'بَنْك', 'bank', 'bank'], ['🏪', 'دُكَّان', 'dukkaan', 'shop'],
    ['🏨', 'فُنْدُق', 'funduq', 'hotel'], ['🏛️', 'مَتْحَف', 'matḥaf', 'museum'], ['🏟️', 'مَلْعَب', 'malʿab', 'stadium'],
    ['🏞️', 'حَدِيقَة', 'ḥadeeqa', 'park'], ['🛒', 'سُوق', 'sooq', 'market'], ['🛫', 'مَطَار', 'maṭaar', 'airport'],
    ['📮', 'مَكْتَبُ البَرِيدِ', 'maktab al-bareed', 'post office'], ['🏢', 'مَبْنَى', 'mabnaa', 'building'], ['🏖️', 'شَاطِئ', 'shaaṭiʾ', 'beach']] },
  { id: 'w13', title: 'Nature and weather', ar: 'الطَّبِيعَةُ وَالطَّقْسُ', pic: '🌤️', words: [
    ['☀️', 'شَمْس', 'shams', 'sun'], ['🌙', 'قَمَر', 'qamar', 'moon'], ['⭐', 'نَجْمَة', 'najma', 'star'],
    ['☁️', 'سَحَابَة', 'saḥaaba', 'cloud'], ['🌧️', 'مَطَر', 'maṭar', 'rain'], ['🌈', 'قَوْسُ قُزَحَ', 'qaws quzaḥ', 'rainbow'],
    ['⚡', 'بَرْق', 'barq', 'lightning'], ['❄️', 'ثَلْج', 'thalj', 'snow'], ['🌬️', 'رِيح', 'reeḥ', 'wind'],
    ['🌊', 'بَحْر', 'baḥr', 'sea'], ['⛰️', 'جَبَل', 'jabal', 'mountain'], ['🏜️', 'صَحْرَاء', 'ṣaḥraaʾ', 'desert'],
    ['🌳', 'شَجَرَة', 'shajara', 'tree'], ['🌹', 'وَرْدَة', 'warda', 'rose, flower'], ['🔥', 'نَار', 'naar', 'fire'],
    ['🏝️', 'جَزِيرَة', 'jazeera', 'island']] },
  { id: 'w14', title: 'Sport and games', ar: 'الرِّيَاضَةُ وَالأَلْعَابُ', pic: '⚽', words: [
    ['⚽', 'كُرَةُ القَدَمِ', 'kurat al-qadam', 'football'], ['🏀', 'كُرَةُ السَّلَّةِ', 'kurat as-salla', 'basketball'], ['🎾', 'التِّنِس', 'at-tinis', 'tennis'],
    ['🏊', 'السِّبَاحَة', 'as-sibaaḥa', 'swimming'], ['🏃', 'الجَرْي', 'al-jary', 'running'], ['🚴', 'رُكُوبُ الدَّرَّاجَاتِ', 'rukoob ad-darraajaat', 'cycling'],
    ['🏇', 'رُكُوبُ الخَيْلِ', 'rukoob al-khayl', 'horse riding'], ['🥋', 'الكَارَاتِيه', 'al-kaaraateeh', 'karate'], ['🏐', 'الكُرَةُ الطَّائِرَةُ', 'al-kura aṭ-ṭaaʾira', 'volleyball'],
    ['♟️', 'الشِّطْرَنْج', 'ash-shiṭranj', 'chess'], ['🏆', 'كَأْس', 'kaʾs', 'cup, trophy'], ['🥇', 'مِيدَالِيَّة', 'meedaaliyya', 'medal'],
    ['🎣', 'صَيْدُ السَّمَكِ', 'ṣayd as-samak', 'fishing']] },
  { id: 'w15', title: 'School things', ar: 'أَدَوَاتُ المَدْرَسَةِ', pic: '🎒', words: [
    ['🎒', 'حَقِيبَة', 'ḥaqeeba', 'school bag'], ['📚', 'كُتُب', 'kutub', 'books'], ['📓', 'دَفْتَر', 'daftar', 'notebook'],
    ['✏️', 'قَلَمُ رَصَاصٍ', 'qalam raṣaaṣ', 'pencil'], ['🖊️', 'قَلَم', 'qalam', 'pen'], ['📏', 'مِسْطَرَة', 'misṭara', 'ruler'],
    ['✂️', 'مِقَصّ', 'miqaṣṣ', 'scissors'], ['🖍️', 'أَلْوَان', 'alwaan', 'crayons'], ['🗺️', 'خَرِيطَة', 'khareeṭa', 'map'],
    ['🌍', 'كُرَةٌ أَرْضِيَّةٌ', 'kura arḍiyya', 'globe'], ['🔬', 'مِجْهَر', 'mijhar', 'microscope'], ['📎', 'مِشْبَك', 'mishbak', 'paper clip'],
    ['💻', 'حَاسُوب', 'ḥaasoob', 'computer']] },
  { id: 'w16', title: 'Feelings', ar: 'المَشَاعِرُ', pic: '😊', words: [
    ['😊', 'سَعِيد', 'saʿeed', 'happy'], ['😢', 'حَزِين', 'ḥazeen', 'sad'], ['😠', 'غَاضِب', 'ghaaḍib', 'angry'],
    ['😨', 'خَائِف', 'khaaʾif', 'afraid'], ['😴', 'نَعْسَان', 'naʿsaan', 'sleepy'], ['😲', 'مُنْدَهِش', 'mundahish', 'surprised'],
    ['😩', 'مُتْعَب', 'mutʿab', 'tired'], ['🤔', 'مُفَكِّر', 'mufakkir', 'thinking'], ['😋', 'جَائِع', 'jaaʾiʿ', 'hungry'],
    ['🥤', 'عَطْشَان', 'ʿaṭshaan', 'thirsty'], ['😌', 'هَادِئ', 'haadiʾ', 'calm'], ['🤩', 'مُتَحَمِّس', 'mutaḥammis', 'excited'],
    ['😳', 'خَجُول', 'khajool', 'shy']] },
  { id: 'w17', title: 'Everyday actions', ar: 'أَفْعَالٌ يَوْمِيَّةٌ', pic: '🏃', words: [
    ['🏃', 'يَجْرِي', 'yajree', 'runs'], ['🚶', 'يَمْشِي', 'yamshee', 'walks'], ['🏊', 'يَسْبَحُ', 'yasbaḥu', 'swims'],
    ['✍️', 'يَكْتُبُ', 'yaktubu', 'writes'], ['📖', 'يَقْرَأُ', 'yaqraʾu', 'reads'], ['😴', 'يَنَامُ', 'yanaamu', 'sleeps'],
    ['🍽️', 'يَأْكُلُ', 'yaʾkulu', 'eats'], ['🥤', 'يَشْرَبُ', 'yashrabu', 'drinks'], ['🗣️', 'يَتَكَلَّمُ', 'yatakallamu', 'speaks'],
    ['👂', 'يَسْمَعُ', 'yasmaʿu', 'hears'], ['🧑‍🍳', 'يَطْبُخُ', 'yaṭbukhu', 'cooks'], ['🧹', 'يُنَظِّفُ', 'yunaẓẓifu', 'cleans'],
    ['🎨', 'يَرْسُمُ', 'yarsumu', 'draws'], ['🎤', 'يُغَنِّي', 'yughannee', 'sings'], ['🛍️', 'يَشْتَرِي', 'yashtaree', 'buys'],
    ['🧗', 'يَتَسَلَّقُ', 'yatasallaqu', 'climbs'], ['🙋', 'يَسْأَلُ', 'yasʾalu', 'asks']] },
  { id: 'w18', title: 'Colours and shapes', ar: 'الأَلْوَانُ وَالأَشْكَالُ', pic: '🎨', words: [
    ['🔴', 'أَحْمَر', 'aḥmar', 'red'], ['🔵', 'أَزْرَق', 'azraq', 'blue'], ['🟢', 'أَخْضَر', 'akhḍar', 'green'],
    ['🟡', 'أَصْفَر', 'aṣfar', 'yellow'], ['🟠', 'بُرْتُقَالِيّ', 'burtuqaaliyy', 'orange (colour)'], ['🟣', 'بَنَفْسَجِيّ', 'banafsajiyy', 'purple'],
    ['🟤', 'بُنِّيّ', 'bunniyy', 'brown'], ['⚫', 'أَسْوَد', 'aswad', 'black'], ['⚪', 'أَبْيَض', 'abyaḍ', 'white'],
    ['🩷', 'وَرْدِيّ', 'wardiyy', 'pink'], ['🟥', 'مُرَبَّع', 'murabbaʿ', 'square'], ['🔺', 'مُثَلَّث', 'muthallath', 'triangle'],
    ['⭕', 'دَائِرَة', 'daaʾira', 'circle']] },
  { id: 'w19', title: 'From the Emirates', ar: 'مِنَ الإِمَارَاتِ', pic: '🌴', words: [
    ['🌴', 'نَخْلَة', 'nakhla', 'palm tree'], ['🐪', 'نَاقَة', 'naaqa', 'she-camel'], ['🏜️', 'كُثْبَانٌ رَمْلِيَّةٌ', 'kuthbaan ramliyya', 'sand dunes'],
    ['⛵', 'مَرْكَب', 'markab', 'boat (dhow)'], ['🦪', 'لُؤْلُؤ', 'luʾluʾ', 'pearls'], ['☕', 'دَلَّة', 'dalla', 'coffee pot'],
    ['🏰', 'حِصْن', 'ḥiṣn', 'fort'], ['🕌', 'جَامِع', 'jaamiʿ', 'grand mosque'], ['🏙️', 'بُرْج', 'burj', 'tower'],
    ['🌊', 'خَلِيج', 'khaleej', 'gulf'], ['🐎', 'خَيْلٌ عَرَبِيَّةٌ', 'khayl ʿarabiyya', 'Arabian horses'], ['🎉', 'العِيد', 'al-ʿeed', 'Eid'],
    ['🌙', 'رَمَضَان', 'ramaḍaan', 'Ramadan'], ['🇦🇪', 'عَلَمُ الإِمَارَاتِ', 'ʿalam al-imaaraat', 'the UAE flag']] },
  { id: 'w20', title: 'Technology', ar: 'التِّقْنِيَةُ', pic: '📱', words: [
    ['📱', 'هَاتِف', 'haatif', 'phone'], ['💻', 'حَاسُوبٌ مَحْمُولٌ', 'ḥaasoob maḥmool', 'laptop'], ['⌨️', 'لَوْحَةُ المَفَاتِيحِ', 'lawḥat al-mafaateeḥ', 'keyboard'],
    ['🖱️', 'فَأْرَة', 'faʾra', 'mouse'], ['🖨️', 'طَابِعَة', 'ṭaabiʿa', 'printer'], ['📷', 'كَامِيرَا', 'kaameeraa', 'camera'],
    ['🎧', 'سَمَّاعَة', 'sammaaʿa', 'headphones'], ['🔋', 'بَطَّارِيَّة', 'baṭṭaariyya', 'battery'], ['🔌', 'شَاحِن', 'shaaḥin', 'charger'],
    ['📧', 'بَرِيدٌ إِلِكْتْرُونِيٌّ', 'bareed iliktrooniyy', 'email'], ['🌐', 'الإِنْتَرْنِت', 'al-internet', 'the internet'], ['🤖', 'رُوبُوت', 'roboot', 'robot'],
    ['🖥️', 'شَاشَة', 'shaasha', 'screen'], ['🎮', 'لُعْبَةُ فِيدْيُو', 'luʿbat feedyoo', 'video game']] }
];
