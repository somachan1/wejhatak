/* History and photos for the place details sheet, keyed by planner (PL) id.
   Text summarised from the English and Arabic Wikipedia articles on each place (checked 22 Dec 2026).
   img: a Wikimedia Commons file (show it through Special:FilePath); by: author and licence as Commons gives them.
   A place has no img when Commons has no clear, freely licensed photo of it. */
const HIST = {
  nabawi: {
    ar: "بناه النبي ﷺ بجوار بيته بعد هجرته إلى المدينة سنة 1 هـ (622م)، على أرض اشتراها من يتيمين هما سهل وسهيل. توسّع عبر عهود الخلفاء الراشدين والأمويين والعباسيين والعثمانيين، وكانت أكبر توسعاته في العهد السعودي. أُدخلت فيه حجرة عائشة في توسعة عمر بن عبد العزيز سنة 91 هـ، وفيها قبر النبي ﷺ وأبي بكر وعمر، وعليها القبة الخضراء.",
    en: "Built by the Prophet ﷺ beside his house after the Hijrah in 1 AH (622 CE), on land bought from two orphans, Sahl and Suhayl. It was enlarged under the Rashidun, Umayyad, Abbasid and Ottoman rulers, and most of all in the Saudi era. Aisha's room, where the Prophet, Abu Bakr and Umar are buried, was brought inside the mosque in Umar ibn Abd al-Aziz's expansion of 91 AH; the Green Dome stands over it.",
    img: "File:Masjid Nabawi The Prophet's Mosque, Madina.jpg", by: "Muhammad Mahdi Karim · GFDL 1.2"
  },
  quba: {
    ar: "أول مسجد بُني في الإسلام، أسّسه النبي ﷺ عند وصوله مهاجراً من مكة سنة 622م. جدّده عثمان بن عفان ثم عمر بن عبد العزيز، ووسّعه من بعدهم السلطان قايتباي والسلاطين العثمانيون. أُعيد بناؤه بالكامل في عهد الملك فهد بين 1405 و1407 هـ.",
    en: "The first mosque built in Islam, founded by the Prophet ﷺ when he arrived from Makkah on the Hijrah in 622 CE. It was renewed by Uthman ibn Affan and Umar ibn Abd al-Aziz, and later enlarged by Sultan Qaitbay and the Ottoman sultans. The present building replaced it completely under King Fahd in the 1980s.",
    img: "File:Quba Mosque (2024).jpg", by: "Kaliper1 · CC BY-SA 4.0"
  },
  qiblatain: {
    ar: "يُعرف أيضاً بمسجد بني سلمة، وبناه سواد بن غنم بن كعب سنة 2 هـ (623م). يؤمن المسلمون أن الأمر بتحويل القبلة من بيت المقدس إلى الكعبة نزل على النبي ﷺ فيه، ولذلك كان فيه محرابان في اتجاهين مختلفين.",
    en: "Also called the Mosque of Bani Salamah, it was built by Sawad ibn Ghanam ibn Ka'b in 2 AH (623 CE). Muslims believe the Prophet ﷺ received the command here to turn the qibla from Jerusalem to the Kaaba, which is why it once had two mihrabs facing different ways.",
    img: "File:Masjid al-Qiblatain.jpg", by: "Aiman titi · CC BY-SA 3.0"
  },
  uhud: {
    ar: "جبل يمتد نحو 7.5 كم شمال المدينة، وعنده وقعت غزوة أحد سنة 3 هـ (625م) بين المسلمين وقريش. في سفحه مقبرة شهداء أحد التي تضم سبعين صحابياً استُشهدوا في المعركة، منهم حمزة بن عبد المطلب عم النبي ومصعب بن عمير. وقال فيه النبي ﷺ: «أحد جبل يحبنا ونحبه».",
    en: "A mountain about 7.5 km long north of Madinah, where the Battle of Uhud was fought between the Muslims and Quraysh in 3 AH (625 CE). At its foot is the Uhud Martyrs' Cemetery, where seventy Companions killed in the battle are buried, among them the Prophet's uncle Hamza ibn Abd al-Muttalib and Mus'ab ibn Umayr. The Prophet ﷺ said of it: \"Uhud is a mountain that loves us and we love it.\"",
    img: "File:Mount Uhud.JPG", by: "Adiput · Public domain"
  },
  rumat: {
    ar: "جبل صغير بجانب جبل أحد ويُسمّى أيضاً جبل عينين. أمر النبي ﷺ خمسين رامياً بالتمركز عليه في غزوة أحد لحماية ظهور المسلمين، فلما نزل أكثرهم ظناً أن المعركة انتهت التفّ المشركون عليهم من خلفه.",
    en: "A small hill beside Mount Uhud, also called Jabal Aynayn. In the Battle of Uhud the Prophet ﷺ posted fifty archers on it to guard the Muslims' rear; when most of them came down thinking the battle was won, the Meccan cavalry rode round behind the Muslim lines.",
    img: "File:جبل الرماة.jpg", by: "Imam Khairul Annas · CC BY-SA 4.0"
  },
  sab3: {
    ar: "مجموعة مساجد صغيرة على الجانب الغربي من جبل سلع، في موقع غزوة الخندق سنة 5 هـ. عددها الحقيقي ستة، واشتهرت باسم السبعة لأن الزوار يضيفون إليها مسجد القبلتين في الرحلة نفسها.",
    en: "A group of small mosques on the western side of Mount Sal', on the ground of the Battle of the Trench in 5 AH. There are really six of them; they are called seven because visitors usually add Masjid al-Qiblatayn to the same trip.",
    img: "File:Sab'u Masajid.jpg", by: "Imam Khairul Annas · CC BY-SA 3.0"
  },
  ghamama: {
    ar: "يقوم في موضع المصلّى الذي صلّى فيه النبي ﷺ صلاة العيد، وكان آخر موضع صلّى فيه العيد سنة 631م. وفيه صلّى صلاة الغائب على النجاشي ملك الحبشة.",
    en: "It stands on the prayer ground where the Prophet ﷺ led the Eid prayers; the last Eid he prayed here was in 631 CE. He also prayed the funeral prayer in absentia for the Negus, King of Abyssinia, at this spot.",
    img: "File:مسجد الغمامة.png", by: "Khshoggi · CC BY-SA 4.0"
  },
  jumuah: {
    ar: "يُعرف أيضاً بمسجد بني سالم ومسجد الوادي. يقع في الموضع الذي صلّى فيه النبي ﷺ وأصحابه أول صلاة جمعة في طريق هجرته من قباء إلى المدينة.",
    en: "Also known as the Mosque of Bani Salim and Masjid al-Wadi. It marks where the Prophet ﷺ and his Companions prayed the first Friday prayer, on the way from Quba into Madinah during the Hijrah.",
    img: "File:Masjid Jum'ah.jpg", by: "Imam Khairul Annas · CC BY-SA 3.0"
  },
  saqifa: {
    ar: "المكان الذي اجتمع فيه الأنصار يوم 12 ربيع الأول 11 هـ (632م) بعد وفاة النبي ﷺ مباشرة للتشاور في أمر الخلافة، وانتهى الاجتماع ببيعة أبي بكر الصديق. كانت سقيفة لبني ساعدة من الخزرج شمال غرب المسجد النبوي، وهي اليوم حديقة تطل على سوره الغربي.",
    en: "The place where the Ansar gathered on 12 Rabi' al-Awwal 11 AH (632 CE), right after the Prophet ﷺ died, to decide who would lead the Muslims; the meeting ended with the oath to Abu Bakr as the first caliph. It was a covered hall of the Bani Sa'ida clan of the Khazraj, northwest of the Prophet's Mosque, and is now a garden facing its western wall.",
    img: "File:Saqifa Bani Saeda.jpg", by: "Mahmoudalrawi · CC0"
  },
  seerah: {
    ar: "متحف تشرف عليه رابطة العالم الإسلامي جنوب المسجد النبوي، يعرض سيرة النبي ﷺ وتفاصيل حياته اعتماداً على القرآن والسنة، بوسائل عرض تقنية وتفاعلية حديثة.",
    en: "A museum run by the Muslim World League just south of the Prophet's Mosque. It tells the life of the Prophet ﷺ from the Qur'an and Sunnah, using modern interactive displays.",
    img: "File:Sign of the museum, right above the visitor enterance, The International Fair and Museum of the Prophet's Biography and Islamic Civilization.jpg", by: "Oxorca · CC BY-SA 4.0"
  },
  darmadinah: {
    ar: "أول متحف متخصص في تاريخ المدينة المنورة الحضاري والعمراني، افتُتح سنة 1995م. أُنشئ لحفظ ما أمكن من تراث الأحياء المحيطة بالمسجد النبوي بعد أن هُدم كثير منها في توسعات الحرم، ويعرض مجسمات وقطعاً أثرية من المدينة القديمة.",
    en: "The first museum devoted to the history and architecture of Madinah, opened in 1995. It was set up to save what it could of the old quarters around the Prophet's Mosque as they were cleared for the Haram expansions, and shows models and objects from the old city.",
    img: "File:Dar al-Madinah Museum.JPG", by: "Imam Khairul Annas · CC BY-SA 4.0"
  },
  madmuseum: {
    ar: "متحف في مبنى محطة سكة حديد الحجاز يعرض تراث المدينة وتاريخها في نحو ألفي قطعة أثرية وصور نادرة. ومن أبرز أقسامه مراحل تطور المسجد النبوي من بناء صغير تجاوره حجرات أمهات المؤمنين إلى ما هو عليه اليوم.",
    en: "A museum in the old Hejaz Railway station showing Madinah's history through about 2,000 artefacts and rare photographs. One of its highlights traces how the Prophet's Mosque grew from a small building beside the rooms of the Prophet's wives into today's complex.",
    img: "File:Madinah Museum.JPG", by: "Imam Khairul Annas · CC BY-SA 4.0"
  },
  hejaz: {
    ar: "المحطة الأخيرة لسكة حديد الحجاز التي بناها السلطان عبد الحميد الثاني، على بعد 1320 كم من دمشق، وافتُتحت في 1 سبتمبر 1908م. تعطّلت مراراً في الحرب العالمية الأولى ثم توقفت نهائياً، ورُمّمت لتصبح متحف سكة الحجاز الذي افتُتح سنة 2006م.",
    en: "The terminus of the Hejaz Railway built by Sultan Abdulhamid II, 1,320 km from Damascus, opened on 1 September 1908. Service was cut again and again in the First World War and then stopped for good; the restored station became the Hejaz Railway Museum in 2006.",
    img: "File:Madinah-station.JPG", by: "Korkykorkson · CC BY-SA 3.0"
  },
  quranc: {
    ar: "أكبر مطبعة للمصحف في العالم، وضع الملك فهد حجر أساسها سنة 1403 هـ وافتتحها سنة 1405 هـ (1985م). أنتجت أكثر من 300 مليون نسخة حتى 2019، وترجمات معاني القرآن بعشرات اللغات، والمصحف الذي تطبعه بخط الخطاط عثمان طه.",
    en: "The world's largest Qur'an printing plant; King Fahd laid its foundation stone in 1403 AH and opened it in 1405 AH (1985). By 2019 it had produced over 300 million copies, plus translations of the Qur'an's meanings in dozens of languages. Its mushaf is written by the calligrapher Uthman Taha.",
    img: "File:King Fahd Complex for the Printing of the Holy Quran 04.jpg", by: "علاء · CC BY-SA 3.0"
  },
  baqi: {
    ar: "أقدم مقابر المدينة وأشهرها، يقابل الجهة الجنوبية الشرقية من المسجد النبوي، ولا يزال يُدفن فيه حتى اليوم. دُفن فيه عدد كبير من الصحابة، منهم عثمان بن عفان، وأمهات المؤمنين عدا خديجة وميمونة، وفاطمة الزهراء، وإبراهيم ابن النبي ﷺ، وعمّه العباس وعمّته صفية.",
    en: "The oldest cemetery of Madinah, facing the southeast side of the Prophet's Mosque, and still in use today. Many Companions are buried here, among them Uthman ibn Affan, the Prophet's wives except Khadija and Maymuna, his daughter Fatima, his son Ibrahim, and his uncle al-Abbas and aunt Safiyya.",
    img: "File:Al-Baqi Cemetery 2021.jpg", by: "Saleh Al Hussain · CC BY 4.0"
  },
  miqat: {
    ar: "ذو الحليفة (أبيار علي) هو ميقات أهل المدينة ومن مرّ بها، وهو من المواقيت التي حدّدها النبي ﷺ، ومنه يُحرم الحجاج والمعتمرون. وهو أبعد المواقيت عن مكة.",
    en: "Dhul Hulaifah (Abyar Ali) is the miqat for the people of Madinah and anyone passing through it, one of the points the Prophet ﷺ set for entering ihram for Hajj and Umrah. It is the farthest miqat from Makkah.",
    img: "File:Zu 'l-Hulafa.jpg", by: "Aiman titi · CC BY-SA 3.0"
  },
  abubakr: {
    ar: "من أقدم مساجد المدينة، جنوب غرب المسجد النبوي. يُروى أن النبي ﷺ كان يصلي العيد في موضعه، وأن أبا بكر الصديق واصل إقامة صلاة العيد فيه في خلافته، فسُمّي باسمه.",
    en: "One of the oldest mosques in Madinah, southwest of the Prophet's Mosque. It is said the Prophet ﷺ prayed the Eid prayer on this spot, and that Abu Bakr kept leading the Eid prayer here during his caliphate, which gave the mosque its name.",
    img: "File:Masjid Abu Bakr.jpg", by: "معتز توفيق اغبارية · CC BY-SA 3.0"
  },
  mustarah: {
    ar: "يُعرف أيضاً بمسجد بني حارثة. سُمّي المستراح لأن النبي ﷺ استراح في موضعه وهو عائد من غزوة أحد. جُدّد في عهد الملك فهد، وكانت حوله منازل بني حارثة.",
    en: "Also known as the Mosque of Bani Harithah. It is called al-Mustarah, \"the resting place\", because the Prophet ﷺ rested here on his way back from the Battle of Uhud. It was renovated under King Fahd; the Bani Harithah clan lived around it.",
  },
  ijabah: {
    ar: "يُعرف أيضاً بمسجد بني معاوية ومسجد المباهلة، وبُني في عهد النبي ﷺ. كان لبني معاوية بن مالك بن عوف من الأوس.",
    en: "Also known as the Mosque of Bani Mu'awiya, it dates from the Prophet's time ﷺ. It belonged to the Bani Mu'awiya ibn Malik ibn Awf clan of the Aws.",
    img: "File:Masjid Ijabah Imam Khairul Annas.JPG", by: "Imam Khairul Annas · CC BY-SA 3.0"
  },
  anbariya: {
    ar: "بناه السلطان العثماني عبد الحميد الثاني سنة 1326 هـ (1908م) جزءاً من مشروع محطة المدينة، آخر محطات سكة حديد الحجاز. بُني على الطراز العثماني بقبة كبيرة ومنارتين، وسُمّي باسم حي العنبرية وباب العنبرية.",
    en: "Built by the Ottoman Sultan Abdulhamid II in 1326 AH (1908) as part of Madinah's station, the last stop on the Hejaz Railway. It is in classic Ottoman style, with one large dome and two slender minarets, and takes its name from the Anbariya quarter and gate.",
    img: "File:Medine Ambariye mescidi.jpg", by: "Nacizane · CC BY 2.0"
  },
  ghars: {
    ar: "من الآبار التاريخية في المدينة، تقع في حي قربان شرق مسجد قباء. ارتبط ذكرها بالسيرة النبوية، ووردت عنها أخبار في كتب التاريخ والحديث.",
    en: "One of Madinah's historic wells, in the Qurban district east of Quba Mosque. It is linked to the life of the Prophet ﷺ and is mentioned in the books of history and hadith.",
    img: "File:بئر غرس.jpg", by: "Ayman dhū alghiná · CC BY-SA 4.0"
  },
  rumah: {
    ar: "بئر في منطقة العقيق شمال غرب المسجد النبوي، كانت لرجل من بني غفار يبيع ماءها. لما قدم المهاجرون واستنكروا الماء، اشتراها عثمان بن عفان وجعلها للمسلمين، ولذلك تُعرف ببئر عثمان.",
    en: "A well in the al-Aqiq area northwest of the Prophet's Mosque, once owned by a man of Bani Ghifar who sold its water. When the emigrants from Makkah found the city's water hard to bear, Uthman ibn Affan bought it and gave it to the Muslims for free, which is why it is also called Uthman's Well.",
  },
  banihara: {
    ar: "في سفح جبل سلع الغربي كانت منازل بني حرام، وفيها مسجدهم الذي صلّى فيه النبي ﷺ أثناء حفر الخندق. ويُروى أن النبي ﷺ بات ليالي في الكهف القريب في غزوة الخندق، وفي هذا الشعب كان بيت جابر بن عبد الله الذي وقعت فيه معجزة تكثير الطعام.",
    en: "The Bani Haram clan lived on the western slope of Mount Sal', and the Prophet ﷺ prayed at their mosque while the trench was being dug. He is said to have spent nights in the nearby cave during the Battle of the Trench, and the house of Jabir ibn Abdullah, where the food was miraculously multiplied, stood here.",
    img: "File:Madina trip 71.jpg", by: "Ashashyou · CC BY-SA 4.0"
  },
  urwa: {
    ar: "قصر على ضفاف وادي العقيق غرب المدينة، على الطريق إلى ميقات ذي الحليفة. بُني بتكليف من التابعي عروة بن الزبير، وما زالت بعض مبانيه قائمة.",
    en: "A palace on the banks of Wadi al-Aqiq west of Madinah, on the road to the Dhul Hulaifah miqat. It was built for Urwa ibn al-Zubayr, one of the great scholars of the generation after the Companions, and parts of it still stand.",
    img: "File:قصر عروة بن الزبير.jpg", by: "Heritage Commission · CC BY-SA 4.0"
  },
  sela: {
    ar: "جبل بازلتي داكن غرب المسجد النبوي، طوله نحو كيلومتر وارتفاعه 80 متراً. عند سفحه الغربي حُفر الخندق في غزوة الأحزاب سنة 5 هـ، وفيه كهف بني حرام.",
    en: "A dark basalt hill just west of the Prophet's Mosque, about a kilometre long and 80 m high. The trench of the Battle of the Confederates in 5 AH was dug along its western foot, where the Bani Haram cave is.",
    img: "File:Madina trip 71.jpg", by: "Ashashyou · CC BY-SA 4.0"
  },
  suqya: {
    ar: "بُني في موضع قبّة النبي ﷺ حين خرج إلى غزوة بدر واستعرض جيشه، وهو اليوم داخل محطة العنبرية. صلّى النبي ﷺ فيه ودعا لأهل المدينة بالبركة، وكان يتوضأ ويُستقى له من بئر السقيا القريبة.",
    en: "Built where the Prophet ﷺ pitched his tent and reviewed his army when setting out for the Battle of Badr; it now stands inside the Anbariya station grounds. He prayed here and asked God to bless Madinah, and water was drawn for him from the nearby Suqya well.",
    img: "File:مسجد السقيا.jpg", by: "Imam Khairul Annas · CC BY-SA 4.0"
  },
  fash: {
    ar: "مسجد صغير في سفح جبل أحد يُعرف أيضاً بمسجد أحد، على بعد نحو 4.5 كم من المسجد النبوي. يُروى أن النبي ﷺ صلّى فيه الظهر يوم غزوة أحد بعد المعركة. لم يبقَ منه إلا أجزاء من جدرانه ومحرابه، ويحيط به اليوم سياج حديدي.",
    en: "A small mosque at the foot of Mount Uhud, also called Masjid Uhud, about 4.5 km from the Prophet's Mosque. The Prophet ﷺ is said to have prayed the noon prayer here on the day of Uhud, after the battle. Only parts of its walls and mihrab remain, now behind an iron fence.",
  },
  usbah: {
    ar: "يُعرف أيضاً بمسجد التوبة ومسجد النور، بجوار بئر الهجيم. يُعدّ أول مسجد صلّى فيه المسلمون قبل وصول النبي ﷺ إلى المدينة، وصلّى فيه النبي ﷺ أيضاً.",
    en: "Also known as Masjid al-Tawbah and Masjid an-Nur, beside the al-Hujaym well. It is counted as the first mosque where the Muslims prayed before the Prophet ﷺ reached Madinah, and he prayed here too.",
    img: "File:مسجد العصبة الهُجَيم.jpg", by: "Ayman dhū alghiná · CC BY-SA 4.0"
  },
  khatam: {
    ar: "بئر أريس، غرب مسجد قباء. روى البخاري أن النبي ﷺ جلس على حافتها ودلّى رجليه فيها، وبشّر عندها أبا بكر وعمر وعثمان بالجنة. وسُمّيت بئر الخاتم لأن خاتم النبي ﷺ سقط فيها من يد عثمان بن عفان.",
    en: "The Well of Aris, just west of Quba Mosque. Al-Bukhari reports that the Prophet ﷺ sat on its rim with his feet hanging into it, and there gave Abu Bakr, Umar and Uthman the good news of Paradise. It is called the Well of the Ring because the Prophet's seal ring fell into it from Uthman's hand.",
    img: "File:Madina trip 68.jpg", by: "Ashashyou · CC BY-SA 4.0"
  },
  ihn: {
    ar: "من آبار المدينة القديمة على امتداد شارع قربان. كانت تُعرف ببئر العُسرة، فسمّاها النبي ﷺ «اليُسيرة».",
    en: "One of Madinah's old wells, along Qurban Street. It used to be called Bir al-Usra, \"the well of hardship\", and the Prophet ﷺ renamed it al-Yusayra, \"the easy one\".",
  },
  faqir: {
    ar: "بئر في العوالي تُنسب إلى سلمان الفارسي، وتُعرف أيضاً ببئر الميثب. كانت في البستان الذي عمل فيه سلمان عبداً، ويُروى أن النبي ﷺ أعانه فيه على أداء مكاتبته حتى نال حريته.",
    en: "A well in al-Awali linked to Salman al-Farsi, also called Bir al-Mithab. It was in the orchard where Salman worked as a slave, and the Prophet ﷺ is said to have helped him there to pay for his freedom.",
    img: "File:Madina trip 84.jpg", by: "Ashashyou · CC BY-SA 4.0"
  },
  mustazil: {
    ar: "بستان غرب مسجد قباء استقبل فيه الأنصار النبي ﷺ حين وصل مهاجراً. وسُمّي المستظل لأن أبا بكر الصديق ظلّل النبي ﷺ فيه بردائه.",
    en: "An orchard west of Quba Mosque where the Ansar welcomed the Prophet ﷺ when he arrived on the Hijrah. It is called al-Mustazil, \"the shaded place\", because Abu Bakr shaded the Prophet with his cloak here.",
  },
  ayr: {
    ar: "من أكبر جبال المدينة، على بعد نحو سبعة كيلومترات جنوب المسجد النبوي. جعله النبي ﷺ حدّ حرم المدينة من الجنوب، ففي الصحيحين: «المدينة حرم ما بين عير إلى ثور».",
    en: "One of the largest mountains of Madinah, about seven kilometres south of the Prophet's Mosque. The Prophet ﷺ made it the southern limit of the city's sanctuary; the hadith in al-Bukhari and Muslim says: \"Madinah is a sanctuary from Ayr to Thawr.\"",
  },
  anif: {
    ar: "يُعرف أيضاً بمسجد مُصبِح. ورد أن النبي ﷺ صلّى في موضعه حين كان يعود الصحابي طلحة بن البراء في مرضه، قرب حصن بني أنيف.",
    en: "Also known as Masjid Musbih. The Prophet ﷺ is reported to have prayed here while visiting the sick Companion Talha ibn al-Bara', near the fort of the Bani Unayf.",
    img: "File:مسجد بني أُنَيْف.jpg", by: "Ayman dhū alghiná · CC BY-SA 4.0"
  },
  manaratain: {
    ar: "يُعرف أيضاً بمسجد بني دينار، وسُمّي المنارتين لقربه من الجبلين المعروفين بهذا الاسم، على طريق مكة القديم. كان رضماً من الحجارة، وأُعيد بناؤه ووُسّع سنة 1424 هـ (2003م) لأهميته التاريخية.",
    en: "Also known as the Mosque of Bani Dinar; it is named after the two hills called al-Manaratayn, on the old Makkah road. It was once a simple pile of stones and was rebuilt and enlarged in 1424 AH (2003) for its historical importance.",
    img: "File:مسجد المنارتين.jpg", by: "Imam Khairul Annas · CC BY-SA 4.0"
  },
  ummibrahim: {
    ar: "في العوالي، في موضع المشربة (الغرفة العلوية) التي سكنتها مارية القبطية أم إبراهيم ابن النبي ﷺ. رُوي أن النبي ﷺ صلّى فيها.",
    en: "In al-Awali, on the site of the upper room where Maria al-Qibtiyya, mother of the Prophet's son Ibrahim, lived. The Prophet ﷺ is reported to have prayed here.",
  },
  waqif: {
    ar: "حصن تاريخي من حصون المدينة القديمة يحمل اسم بني واقف. يُروى أن النبي ﷺ صلّى عنده، فله قيمة دينية إلى جانب قيمته المعمارية.",
    en: "A historic fort from early Madinah, named after the Bani Waqif clan. The Prophet ﷺ is said to have prayed by it, which gives it religious as well as architectural value.",
  },
  ihab: {
    ar: "من آبار المدينة في الحرّة الغربية، وتُعرف ببئر زمزم تبرّكاً. كانت لسعد بن عثمان، وروى الإمام أحمد أن النبي ﷺ أتاها فقال: «يوشك أن يأتي البنيان هذا المكان».",
    en: "One of Madinah's wells on the western lava field, also called Bir Zamzam for its blessing. It belonged to Sa'd ibn Uthman; Imam Ahmad reports that the Prophet ﷺ came here and said: \"Buildings will soon reach this place.\"",
  },
  qubacastle: {
    ar: "من القلاع الأثرية في المدينة، تعود إلى أواخر العهد العثماني وزمن الثورة العربية الكبرى، حين حاصرت قوات الشريف حسين الحامية العثمانية بقيادة فخري باشا في المدينة.",
    en: "One of Madinah's historic forts, from the late Ottoman period and the Arab Revolt, when the forces of Sharif Hussein besieged the Ottoman garrison of Fakhri Pasha in the city.",
    img: "File:قلعة قباء المدينة.jpg", by: "Heritage Commission · CC BY-SA 4.0"
  },
  oyouncastle: {
    ar: "من القلاع الأثرية في المدينة، يعود بناؤها إلى أواخر العهد العثماني وزمن الثورة العربية الكبرى في الحجاز.",
    en: "One of Madinah's historic forts, built in the late Ottoman period, around the time of the Arab Revolt in the Hejaz.",
    img: "File:قلعة العيون.jpg", by: "Heritage Commission · CC BY-SA 4.0"
  },
  khandaq: {
    ar: "وقعت غزوة الخندق (الأحزاب) في شوال سنة 5 هـ (627م)، حين اجتمعت قريش وغطفان وحلفاؤهما لغزو المدينة. حفر المسلمون خندقاً شمال المدينة بمشورة سلمان الفارسي، فحاصرهم الأحزاب نحو أسبوعين ثم انصرفوا دون أن يقتحموها.",
    en: "The Battle of the Trench (the Confederates) was fought in Shawwal 5 AH (627 CE), when Quraysh, Ghatafan and their allies marched on Madinah. On Salman al-Farsi's advice the Muslims dug a trench across the north of the city; the Confederates besieged it for about two weeks and then withdrew without getting in.",
    img: "File:Madina trip 103.jpg", by: "Ashashyou · CC BY-SA 4.0"
  },
  callig: {
    ar: "مركز الأمير محمد بن سلمان العالمي للخط العربي، ويُعرف بدار القلم، مقرّه في المدينة المنورة وتشرف عليه وزارة الثقافة. يُعنى بتعليم الخط العربي ودراسته وتوثيقه وتنمية مهارات الخطاطين.",
    en: "The Prince Mohammed bin Salman Global Center for Arabic Calligraphy, also called Dar al-Qalam, is based in Madinah under the Ministry of Culture. It teaches, studies and documents Arabic calligraphy and trains calligraphers.",
  },
  shuhada: {
    ar: "يقوم بجوار مقبرة شهداء أحد عند سفح جبل أحد، ويحمل لقب حمزة بن عبد المطلب «سيد الشهداء»، عم النبي ﷺ الذي استُشهد في غزوة أحد سنة 3 هـ ودُفن هنا مع سبعين من الصحابة.",
    en: "It stands beside the Uhud Martyrs' Cemetery at the foot of Mount Uhud and bears the title of Hamza ibn Abd al-Muttalib, \"Master of the Martyrs\": the Prophet's uncle, killed in the Battle of Uhud in 3 AH and buried here with seventy Companions.",
  }
};
