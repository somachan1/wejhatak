/* وجهتك — دليل الأماكن والأماكن القريبة | Wjhatk — places guide and "nearby" */
/* Ratings, review counts and locations from Google Maps, 21 December 2026; they change over time.
   category, English name, Arabic name, rating, reviews, Google Maps id (cid, decimal or 0x hex), note en, note ar, cuisine (restaurants) */
const GC=[['holy','مساجد ومواقع مقدسة','Holy mosques & sacred sites'],['history','مواقع من السيرة والتاريخ','Islamic history sites'],['museum','متاحف وثقافة','Museums & culture'],['walk','معالم وممشيات','Landmarks & walkways'],['nature','طبيعة ومتنزهات','Nature & outdoors'],['farm','تمور ومزارع','Dates: farms & shops'],['family','حدائق وترفيه عائلي','Parks & family fun'],['shop','تسوق وأسواق','Shopping & markets'],['food','مطاعم حسب المطبخ','Restaurants by cuisine'],['cafe','مقاهٍ مختصة','Cafés & specialty coffee'],['trip','رحلات اليوم الواحد','Day trips']];
const GU=[['mixed','قوائم متنوعة مشهورة','Popular mixed menus'],['pak','باكستاني وهندي','Pakistani & Indian'],['saudi','سعودي وحجازي','Saudi & Hijazi'],['rice','مندي وكبسة وبخاري','Mandi, kabsa & bukhari'],['yemeni','يمني','Yemeni'],['turkish','تركي','Turkish'],['levant','لبناني وشامي','Lebanese & Levantine'],['grill','مشويات عربية','Arabic grills'],['egypt','مصري','Egyptian'],['bfast','فطور: فول ومطبق','Breakfast: foul & mutabbaq'],['sea','مأكولات بحرية','Seafood'],['steak','ستيك ومشويات أمريكية','Steak & American grill'],['burger','برجر','Burgers'],['shawarma','شاورما','Shawarma'],['italian','إيطالي وبيتزا','Italian & pizza'],['chinese','صيني','Chinese'],['indo','إندونيسي وماليزي','Indonesian & Malaysian'],['japan','ياباني وسوشي','Japanese & sushi'],['dessert','حلويات وكنافة','Desserts & kunafa']];
const G=[
['holy','Al-Masjid an-Nabawi','المسجد النبوي',4.9,410279,'4164084360606748207','The Prophet\'s Mosque and the Green Dome. Open 24 hours; the Rawdah needs a booking in the Nusuk app.','مسجد النبي ﷺ والقبة الخضراء، مفتوح طوال اليوم، وزيارة الروضة تحتاج حجزاً عبر تطبيق نسك.'],
['holy','Masjid Quba','مسجد قباء',4.9,201691,'7550015683493755470','The first mosque built in Islam; many walk here along Quba Avenue.','أول مسجد بُني في الإسلام، ويصل إليه كثيرون مشياً عبر ممشى قباء.'],
['holy','Masjid al-Qiblatayn','مسجد القبلتين',4.9,22798,'15727014482807593534','Where the qibla changed from Jerusalem to Makkah.','المسجد الذي تحولت فيه القبلة من بيت المقدس إلى مكة.'],
['holy','Mosque of Al-Ghamama','مسجد الغمامة',4.9,7648,'9906442453783030358','Where the Prophet led the Eid and rain prayers, near the Haram.','موضع صلاة العيد والاستسقاء، قريب من الحرم.'],
['holy','Masjid Sayyid al-Shuhada','مسجد سيد الشهداء',4.9,4782,'13143286140117924360','Large mosque at Uhud beside the martyrs\' cemetery.','مسجد كبير عند أحد بجوار مقبرة الشهداء.'],
['holy','Masjid Al-Jumu\'ah','مسجد الجمعة',4.9,2748,'1054591198533393633','Where the first Friday prayer was held.','موضع أول صلاة جمعة صلاها النبي ﷺ.'],
['holy','Masjid Abu Bakr as-Siddiq','مسجد أبي بكر الصديق',4.9,2011,'0x92b897c785c56268','Small historic mosque beside Al-Ghamama.','مسجد تاريخي صغير بجوار مسجد الغمامة.'],
['holy','Dhul Hulaifah Miqat Mosque','مسجد ذي الحليفة (أبيار علي)',4.8,72095,'9719415699979863635','The miqat for pilgrims heading to Makkah from Madinah.','ميقات من يتجه من المدينة إلى مكة.'],
['holy','The Seven Mosques','المساجد السبعة',4.8,15051,'16434854115162004954','Small mosques at the site of the Battle of the Trench.','مساجد صغيرة في موقع غزوة الخندق.'],
['holy','Al-Baqi Cemetery','بقيع الغرقد',4.8,1939,'3189697597700625474','Resting place of many Companions; men may visit at set times, usually after Fajr and Asr.','مدفن كثير من الصحابة وآل البيت؛ زيارة الرجال في أوقات محددة غالباً بعد الفجر والعصر.'],
['holy','Masjid Ali ibn Abi Talib','مسجد علي بن أبي طالب',4.8,604,'0xc393df9da1d9f1c6','Small historic mosque near Al-Ghamama.','مسجد تاريخي صغير قرب مسجد الغمامة.'],
['holy','Masjid al-Mustarah','مسجد المستراح',4.8,375,'0x420473f6a9d826ff','On Al-Shuhada Street, where by tradition the Prophet rested on the way back from Uhud.','في شارع سيد الشهداء، ويُروى أن النبي ﷺ استراح فيه عند عودته من أحد.'],
['holy','Masjid al-Ijabah','مسجد الإجابة',4.7,630,'0x12cb041cb805f90c','North-east of the Haram.','شمال شرق الحرم.'],
['history','Jabal al-Rumah (Archers\' Hill)','جبل الرماة',4.9,32021,'9926883612078003154','Where the archers stood in the Battle of Uhud.','موقع الرماة في غزوة أحد.'],
['history','Uhud Mountain','جبل أحد',4.8,7772,'5498450492024269087','Site of the Battle of Uhud (3 AH).','موقع غزوة أحد سنة 3 هـ.'],
['history','Shuhada Uhud Cemetery','مقبرة شهداء أحد',4.8,1926,'16059550309803919578','Resting place of Hamza and the martyrs of Uhud.','مدفن حمزة بن عبدالمطلب وشهداء أحد.'],
['history','Al-Anbariya Mosque','مسجد العنبرية',4.8,2083,'0x392cbcd691acf324','Ottoman-era mosque beside the Hejaz Railway station.','مسجد من العهد العثماني بجوار محطة سكة حديد الحجاز.'],
['history','Ghars Well','بئر غرس',4.7,12673,'0xdfed1dd10f44ce20','A well the Prophet drank from; now a visitor site.','بئر شرب منها النبي ﷺ، وهي اليوم موقع للزوار.'],
['history','Cave of Bani Haram','كهف بني حرام',4.7,990,'18140456046586671421','Small cave on Mount Sal\', linked to the Battle of the Trench.','كهف صغير في جبل سلع مرتبط بغزوة الخندق.'],
['history','Saqifah Bani Sa\'idah','سقيفة بني ساعدة',4.6,1056,'7295829937512191148','Where Abu Bakr was chosen as the first caliph.','موضع مبايعة أبي بكر الصديق خليفةً.'],
['history','Qasr Urwa ibn al-Zubayr','قصر عروة بن الزبير',4.5,757,'17931601487524715945','Ruins of a first-century AH palace in Wadi al-Aqiq.','أطلال قصر من القرن الأول الهجري في وادي العقيق.'],
['history','Well of Uthman (Bir Rumah)','بئر رومة',4.4,2924,'13557296999734285270','The well Uthman bought and gave to the people of Madinah.','البئر التي اشتراها عثمان بن عفان وأوقفها لأهل المدينة.'],
['museum','King Fahd Quran Printing Complex','مجمع الملك فهد لطباعة المصحف الشريف',4.8,4883,'8473997865014230579','Tours of the printing halls; check visiting times first.','جولات في قاعات الطباعة؛ تحقق من مواعيد الزيارة.'],
['museum','AL SIRAH','السِيرَة',4.8,2400,'9992742233621557953','Seerah attraction on Hijrah Road near Quba Mosque.','معلم عن السيرة النبوية على طريق الهجرة قرب مسجد قباء.'],
['museum','Creation Story Museum','متحف قصة الخلق',4.7,2465,'7550895240201196974','Immersive museum inside As Safiyyah Museum & Park.','متحف تفاعلي داخل حديقة ومتحف الصافية.'],
['museum','Khair Al-Khalq Museum','متحف خير الخلق',4.7,409,'349710422241469712','Museum about the Prophet\'s life.','متحف عن سيرة النبي ﷺ.'],
['museum','As Safiyyah Museum & Park','حديقة ومتحف الصافية',4.6,7321,'6344167218659000155','Museum, garden and restaurants a short walk from the Haram.','متحف وحديقة ومطاعم على بعد خطوات من الحرم.'],
['museum','International Fair & Museum of the Prophet\'s Biography','المعرض والمتحف الدولي للسيرة النبوية',4.6,6829,'16987222150058120948','Interactive exhibits on the Seerah, near the Haram.','معروضات تفاعلية عن السيرة قرب الحرم.'],
['museum','Dar Al Madinah Museum','متحف دار المدينة',4.6,6556,'10144107613328840979','Models and artefacts on the history of Madinah.','مجسمات ومقتنيات عن تاريخ المدينة.'],
['museum','Hejaz Railway Museum','متحف سكة حديد الحجاز',4.4,8236,'18002810918518369525','The Ottoman railway station with locomotives.','محطة القطار العثمانية مع قاطراتها.'],
['walk','Qubaa Square','ساحة قباء',4.8,188,'0xfd53927319f04c95','Open square in front of Quba Mosque.','ساحة مفتوحة أمام مسجد قباء.'],
['walk','Quba Front','واجهة قباء',4.7,8250,'445775517029381083','Dining and shopping strip on Quba Road.','واجهة مطاعم ومحلات على طريق قباء.'],
['walk','Quba Avenue','ممشى قباء',4.7,4066,'3506170333292675420','About 3 km walkway from the Haram area to Quba Mosque.','ممشى بطول 3 كم تقريباً من منطقة الحرم إلى مسجد قباء.'],
['walk','Quba Walkway Park','حديقة ممشى قباء',4.7,800,'0xb9be3cfbd334e386','Green stretch along the walkway with seating.','مساحة خضراء على الممشى مع جلسات.'],
['walk','Al Markaziah (Madinah Central)','المنطقة المركزية',4.7,469,'0xf20f5884512e0f3b','The central area around the Haram.','المنطقة المحيطة بالحرم.'],
['walk','Madinah Photo Frame','برواز المدينة',4.7,173,'14957868576259764903','Giant frame for photos.','برواز كبير للتصوير.'],
['nature','Wadi al-Jinn (Al-Baydaa)','وادي الجن (البيضاء)',4.5,2724,'282433822745633551','North-west valley known for its \'magnetic hill\'.','وادٍ شمال غرب المدينة يشتهر بظاهرة صعود السيارات.'],
['nature','Albaidha Public Park','منتزه البيضاء',4.3,11306,'8697821913608094895','Large park among volcanic hills; popular for picnics.','منتزه واسع بين الجبال البركانية للنزهات.'],
['nature','Wadi al-Aqiq','وادي العقيق',4.2,1092,'9634829646053658592','The \'blessed valley\'; water flows after rain.','الوادي المبارك، تجري فيه السيول بعد المطر.'],
['nature','Al Fiqra Viewpoint','إطلالة الفقرة',4.2,30,'357012766932563627','Mountain viewpoint west of the city; few reviews.','إطلالة جبلية غرب المدينة؛ تقييمات قليلة.'],
['farm','Castle Farms','مزارع القلعة',4.8,255,'12766727145174012598','Dates shop near the Haram; taste and buy Ajwa.','متجر تمور قرب الحرم لتذوق العجوة وشرائها.'],
['farm','Salman al-Farsi Farm','مزرعة سلمان الفارسي',4.5,728,'14790943225045825915','Date farm linked to the palms Salman planted.','مزرعة نخل مرتبطة بقصة سلمان الفارسي.'],
['family','Funday','فن داي',4.8,963,'18277309753568885072','Indoor amusement centre for children.','مركز ألعاب داخلي للأطفال.'],
['family','Qisat Al-Makan VR','قصة المكان VR',4.9,233,'8507937899561926818','Virtual reality show about Madinah\'s history.','عرض بالواقع الافتراضي عن تاريخ المدينة.'],
['family','King Fahad Central Park','حديقة الملك فهد المركزية',4.2,25895,'4337791356463799228','The city\'s biggest park, with play areas.','أكبر حدائق المدينة مع ألعاب للأطفال.'],
['family','Prince Mohammed bin Abdulaziz Park','حديقة الأمير محمد بن عبدالعزيز',4.2,6585,'12332052506923830559','Family park in the north of the city.','حديقة عائلية شمال المدينة.'],
['shop','Madinah Dates Market','سوق التمور',4.4,1072,'7372467700484152022','Ajwa, Safawi, Sukkari and more; taste before buying.','عجوة وصفاوي وسكري وغيرها، مع التذوق قبل الشراء.'],
['shop','Al-Rashid Mega Mall','الراشد ميجا مول',4.3,31431,'17930843216312576989','The city\'s largest mall.','أكبر مراكز التسوق في المدينة.'],
['shop','Al Noor Mall','النور مول',4.3,29362,'3804413286064079198','Large mall with shops and food court.','مركز تسوق كبير مع مطاعم.'],
['shop','Al Majidi Commercial Center','مركز المجيدي التجاري',4.3,694,'6302325392619374527','Next to the Haram: abayas, perfume and gifts.','بجوار الحرم: عبايات وعطور وهدايا.'],
['food','Jamil\'s Restaurant','مطعم الجميل',4.8,14103,'623829690826892116','On Al-Shuhada Street, on the way to Uhud.','في شارع سيد الشهداء على طريق أحد.','mixed'],
['food','Memaz Restaurant & Cafe','مطعم ومقهى ميماز',4.7,11310,'7126595252858059149','On King Abdullah Branch Road.','على طريق الملك عبدالله الفرعي.','mixed'],
['food','Al Rawi Restaurant','مطعم الراوي',4.9,419,'8048031603341615991','Small, highly rated.','مطعم صغير بتقييم مرتفع.','mixed'],
['food','Zaitoon Restaurant','مطعم زيتون',4.8,39875,'3600364059637964385','The most-reviewed restaurant in Madinah, by the Haram.','أكثر مطاعم المدينة تقييماً، قرب الحرم.','pak'],
['food','Desi Hut','مطعم ديسي هت',4.8,5908,'0x8bfc200fe1d0da1','','','pak'],
['food','Al Khan Restaurant','مطعم الخان',4.7,1346,'0xd9f0f915bfa1e11d','','','pak'],
['food','Rukn Rihab Multani','مطعم ركن رحاب الملتاني',4.8,613,'0x6dcb91d849c0ad0d','','','pak'],
['food','Maqat Al Hijaz','مقعد الحجاز',4.8,216,'0xe96414244052be6e','Hijazi home-style dishes.','أكلات حجازية بيتية.','saudi'],
['food','Ala Keifak','مطعم على كيفك',4.4,108,'0xb4794d15ddeba4f2','','','saudi'],
['food','Kadi Al Hijaz','مطعم كادي الحجاز',4.2,159,'0xbc55da52841746bd','','','saudi'],
['food','Hijazi Rice Restaurant','مطعم الرز الحجازي',4.1,180,'0x239abd6282e7f830','','','saudi'],
['food','Marina Bukhari','مطعم مارينا البخاري',4.4,1291,'0xc2b46e39fd09c2bb','','','rice'],
['food','Al Kabsa Al Nathriya','مطعم الكبسة النثرية',4.5,262,'0xe2d8e61da39bbf1b','','','rice'],
['food','Bakran Restaurant','مطعم بكران',4.3,2129,'0x61b23aaa292f0e81','','','rice'],
['food','Kabsat Al Arab','كبسات العرب',4.3,392,'0xf4f86c91d91f03f9','','','rice'],
['food','Marasim Yemeni Restaurant','مطاعم مراسيم المدينة للأكلات الشعبية اليمنية',4.8,3490,'6617437969596507250','','','yemeni'],
['food','Dar Al Yemeni','مطعم دار اليمني',4.7,3221,'0x4cb6b936c687c72d','','','yemeni'],
['food','Saba Restaurant','مطعم سبأ',4.5,454,'0x5229c119da08a260','','','yemeni'],
['food','Al Bawaba Al Yamaniya','مطعم البوابة اليمنية',4.4,5026,'0x57a41563d0569344','','','yemeni'],
['food','Ulus Turkish Restaurant','مطعم أولوس التركي',4.8,12714,'0x9670eb28853dc1e9','','','turkish'],
['food','Chef Burak Gurme','الشيف بوراك',4.7,4051,'0xb7552109a51ed167','','','turkish'],
['food','Grape Leaves','ورق عنب',4.7,2509,'0xdd78ff54334a7ed1','','','turkish'],
['food','Khayal Al Diwan','مطاعم خيال الديوان',4.6,897,'0x798fd9090606ec62','','','turkish'],
['food','Zaytouna Terrace','زيتونة تراس',4.6,7547,'0x77a7941718eb5951','','','levant'],
['food','Beiruti Express','بيروتي إكسبرس',4.4,735,'0x9d57851b8c56f047','','','levant'],
['food','Kabab & Kubba','كباب وكبة',4.2,928,'0xdd1b1dd07a80c7f7','','','levant'],
['food','Kababreel','كبابريل',4.6,639,'0xbf4f065bc6297fb3','','','grill'],
['food','Mashwi Beatnah','مشوي بيتنا',4.3,1033,'0xd3dc9d2526fa8d19','','','grill'],
['food','Lebanese Grill (Khalidiya)','المشويات اللبنانية (الخالدية)',4.1,728,'0xc71bcc681d87b60e','','','grill'],
['food','Qasr Al Rayhan','مطعم قصر الريحان',4.6,4456,'0x601c89ea20895bf9','','','egypt'],
['food','Hadutat Al Kababgi','حدوتة الكبابجي',4.6,1699,'0xb7e67e9f50980aa9','','','egypt'],
['food','Seikh & Tajen','سيخ و طاجن',4.5,246,'0xc817f1f40dd8e020','','','egypt'],
['food','Tallah Masriya','مطعم طلة مصرية',4.4,613,'0x4157b0dd582a162a','','','egypt'],
['food','Shuaib (Al-Mughaisila)','شعيب (المغيسلة)',4.7,2002,'0x86219b881c1cef50','Local chain for foul, tamees and breakfast.','سلسلة محلية للفول والتميس والفطور.','bfast'],
['food','Shuaib (Sultana)','شعيب (سلطانة)',4.6,10956,'0x253ab2ddd47f6380','Another branch of the same chain.','فرع آخر للسلسلة نفسها.','bfast'],
['food','Saj w Tabaq','صاج و طبق',4.2,1149,'0x840ceb96feb7df11','','','bfast'],
['food','Mukalla Pastries & Mutabbaq','معجنات ومطبق المكلا',4.2,928,'0x3d5658d405840cf8','','','bfast'],
['food','Habbar Seafood','مطعم هبار للمأكولات البحرية',4.8,1985,'0x83ab19625a8bcd35','','','sea'],
['food','Sea Spice Restaurant','مطعم سي سبايس',4.6,2262,'0xff5235a418924658','In Taiba shopping centre by the Haram.','في مركز طيبة التجاري قرب الحرم.','sea'],
['food','Bangla Fish Restaurant','مطعم بنغلا للأسماك',4.6,1823,'0x1b300d76edd4441a','','','sea'],
['food','Bahriyat Seafood','مطعم بحريات',4.6,622,'0x93b7513f7a93eea','','','sea'],
['food','Cow Ribs','كاو ريبز',4.8,7406,'0xa3bd980b6def804d','','','steak'],
['food','Redston','ريدستون',4.7,3734,'0xf88804238e6d31bd','','','steak'],
['food','Swiss Butter (Al Oroba Mall)','سويس بتر (العروبة مول)',4.7,3236,'0xa003b1e9d39ee1a','','','steak'],
['food','Toro\'s Steakhouse','تورو ستيك هاوس',4.9,379,'17951902196358640855','','','steak'],
['food','Sky Bite Burger','سكاي بايت برجر',4.6,1990,'0x8c533b416d1fba85','','','burger'],
['food','Bunzos Burgers','بونزوس بيرجرز',4.7,290,'0xcde7e1b8d4169d4f','','','burger'],
['food','Bun n\' Out','بن ان اوت',4.4,719,'0x11a0f44057f5e3e0','','','burger'],
['food','Offset','أوفست',4.7,112,'0xc322f928112f12cc','','','burger'],
['food','Shawarma Ayed','شاورما عايض',4.3,5390,'0x798f160cdfe73d8d','','','shawarma'],
['food','Shawarma Grills','شاورما جريلز',4.1,825,'0x7a5c72586e2758e5','','','shawarma'],
['food','Dawany Shawarma','شاورما دواني',4.0,1432,'0x830a83765e2bbe91','','','shawarma'],
['food','Pino','بينو',4.7,7959,'17790009385814179436','','','italian'],
['food','Ramo','رامو',5.0,175,'0xd6ed10db6c62a09d','','','italian'],
['food','Maestro Pizza','مايسترو بيتزا',4.6,447,'0x29f76542cbe1ab9e','','','italian'],
['food','Luna Piena','لونا بيينا',4.3,1454,'0x6e1ad08657d130fe','','','italian'],
['food','WokTime','ووك تايم',4.8,4978,'0xdfd9c2f056d10265','','','chinese'],
['food','Shing Yang','مطعم شينغ يانغ',4.5,1605,'0x558c12c1f042dfba','','','chinese'],
['food','Chinese Dragon','التنين الصيني',4.3,4436,'0xf028fde88195d42d','','','chinese'],
['food','Sunda Restaurant Al Ansar','مطعم سوندا الأنصار',4.7,1829,'0xfcae0fd8279c140c','','','indo'],
['food','Tuuu... Dia Pak Tam','مطعم باك تام',4.5,289,'0x7db3a5e847a34c5a','','','indo'],
['food','Denden Indonesian Food','دندن للمأكولات الإندونيسية',4.4,561,'0x23614f1839e006df','','','indo'],
['food','Maki House','ماكي هاوس',4.8,772,'0x3c803fe32957b17f','','','japan'],
['food','Into Sushi','إنتو سوشي',4.5,1006,'0xb62b9f2fa324bd84','','','japan'],
['food','Yaki Ya! (Aliat Mall)','ياكي يا (العالية مول)',4.6,184,'0x4c025376ab8b7baf','','','japan'],
['food','Kunafa Al-Mohammadiyah','كنافة المحمدية',4.8,1495,'0x372a4fb46fb9165e','','','dessert'],
['food','Taarak','تارك',4.6,1410,'0x59fcb11c4d06f8c3','','','dessert'],
['food','Kunafa Faris Al Sham','كنافة فارس الشام',4.7,271,'0x20670b3460bb44e9','','','dessert'],
['food','Kunafa Taiba Al Nabulsiya','كنافة طيبة النابلسية',4.7,207,'0xb9e4237a304cc812','','','dessert'],
['cafe','Qissat Hijaz','قصة حجاز',4.8,411,'17546265389996716056','Specialty coffee and tea.','قهوة مختصة وشاي.'],
['cafe','Dabiat Alban','ضبية البان',4.8,403,'7719616967980151959','',''],
['cafe','Noon Specialty Coffee','مقهى نوون',4.5,3314,'2322022515324311525','',''],
['cafe','44x Coffee','44x كوفي',4.4,1612,'17602225913252390359','Near King Fahad Central Park.','قرب حديقة الملك فهد المركزية.'],
['trip','Battle of Badr site','موقع غزوة بدر',4.9,1791,'11046553732180094308','About 150 km south-west of Madinah.','على بعد 150 كم تقريباً جنوب غرب المدينة.'],
['trip','Khaybar Fort','قلعة خيبر',4.4,925,'10411120328873516816','About 170 km north of Madinah.','على بعد 170 كم تقريباً شمال المدينة.']];

/* ---------- more places, found neighbourhood by neighbourhood (Google Maps, 21 Dec 2026) ----------
   same columns, then lat, lng for places without a Google Maps id */
G.push(
['walk','Quba Front Fountain','نافورة واجهة قباء',4.6,139,'0x5312e888714a653','',''],
['food','Zaitoon Restaurant (As Safiyyah)','مطعم زيتون (فرع الصافية)',4.9,22005,'0x3b0f6c9c6d5e3749','Second branch, beside As Safiyyah Museum.','الفرع الثاني بجوار متحف الصافية.','pak'],
['food','Sigdi Madinah Restaurant','مطعم سيجدي',4.8,772,'0xc25c26ee7dde19c5','Indian.','هندي.','pak'],
['food','Haadi Restaurant','مطعم هادي',4.8,82,'0xeae011e2c73ad194','','','pak'],
['food','Arwa Taiba Restaurant','مطعم أروى طيبة',4.7,1167,'0x206cf4bcba3109f1','','','pak'],
['food','House of Taste','مطعم هاوس أوف تيست',4.7,200,'0xab9a8dc18958b6b0','Pakistani.','باكستاني.','pak'],
['food','Inam Taibah Restaurant','مطعم إنعام طيبة',4.7,328,'0xe257c1f50ddc53a','Pakistani, near Quba.','باكستاني قرب قباء.','pak'],
['food','Peshawari Lounge','مطعم بيشاوري لاونج',4.7,580,'0x486900123eb54786','Near Quba Mosque.','قرب مسجد قباء.','pak'],
['food','Restaurant Tilal Lahore','مطعم تلال لاهور',4.9,144,'0x44df1869ff15cc22','On the way to Uhud.','على طريق أحد.','pak'],
['food','Al Marjan Restaurant','مطعم المرجان',4.6,244,'0xc68749020b6dd2c9','Near Sayyid al-Shuhada Mosque.','قرب مسجد سيد الشهداء.','pak'],
['food','Noor Mohammadi Restaurant','مطعم نور محمدي',4.3,331,'0xcfe978373833ca4c','','','pak'],
['food','Mehran Restaurant','مطعم مهران',4.6,291,'0xf043cdd34c35b02f','','','pak'],
['food','Hyderabadi Bites','هايدرابادي بايتس',4.8,916,'0x9056c7059124716d','Indian.','هندي.','pak'],
['food','Indese Restaurant','مطعم إنديز',4.8,14061,'0x30c2f3ac54e5a117','Indian and Chinese dishes.','أطباق هندية وصينية.','pak'],
['food','Abu Usaid Restaurants','مطاعم أبو أسيد',4.6,6857,'','Near Quba.','قرب قباء.','mixed',24.44177,39.62829],
['food','Saraya Ward Restaurant','مطعم سرايا ورد',4.6,5333,'','Near Quba.','قرب قباء.','mixed',24.44228,39.62816],
['food','Al-Fursan Restaurant','مطعم الفرسان',4.7,1735,'','Near Quba.','قرب قباء.','mixed',24.44378,39.62403],
['food','Golden Hills Restaurant','مطعم جولدن هيلز',4.8,2766,'0x53d5a976fa2dec11','On the way to Uhud.','على طريق أحد.','mixed'],
['food','Moon Restaurant','مطعم مون',4.9,85,'0x5e5060b7a6e8496','','','mixed'],
['food','Milvero Cafe & Restaurant','ميلفيرو',4.8,147,'0x4267a51161043375','','','mixed'],
['food','Maqimah (Nigerian food)','مطعم مقيمة (أكل نيجيري)',4.7,63,'0x8ee017e596b2460f','West African dishes.','أطباق من غرب أفريقيا.','mixed'],
['food','Zaman Stee','مطعم زمان ستي',4.5,1677,'0x35baf0fff994912a','Home-style Saudi dishes.','أكلات سعودية بيتية.','saudi'],
['food','Samarkand Restaurants','مطاعم سمرقند',4.5,792,'0xd2c2cb6bc65da8be','Uzbek rice and grills.','رز ومشويات أوزبكية.','rice'],
['food','Shawaya Al-Hana Biladi','مطعم شواية الهناء بلادي',4.6,106,'0xd0a6bcb22f350aa6','','','grill'],
['food','Steak House','ستيك هاوس',4.7,3092,'0x844fa20965ae55f6','','','steak'],
['food','Grillin\'','جريلن',4.6,2112,'0xb93678570a226eea','','','steak'],
['food','Mr. Broast','مستر بروست',4.7,5444,'0x3cb555b21880b396','Fried chicken.','دجاج مقلي.','burger'],
['food','Broast Fry Baz','بروست فراي باز',4.7,587,'0x3350350caa8ae6ca','Fried chicken.','دجاج مقلي.','burger'],
['food','Mumbo Chicken & Tender','مامبو تشكن',4.5,770,'0x1f88cee7c974cdca','','','burger'],
['food','Wingstop (Aliat Mall)','وينغ ستوب (العالية مول)',4.8,1791,'0x2b60e506b09a28a0','','','burger'],
['food','Noodon','نودن',4.5,571,'0x4457c7f046b2474e','Asian noodles.','نودلز آسيوية.','chinese'],
['food','Ana Almedina Sweets','حلويات أنا المدينة',4.6,4691,'0xf69d629624f779d3','','','dessert'],
['food','Kaki Bakeries & Sweets (central)','مخابز وحلويات الكعكي (المركزية)',4.4,5786,'0x7d19335f1c2da6f0','Madinah bakery known for sweets and baked goods.','مخبز مديني معروف بالحلويات والمخبوزات.','dessert'],
['food','Kaki Bakeries & Sweets (Al-Awali)','مخابز وحلويات الكعكي (العوالي)',4.4,4627,'0x923216831ef60f50','','','dessert'],
['food','Halwani Taiba Sweets','حلواني طيبة',4.1,2447,'0x6710f017653088c0','','','dessert'],
['food','Qasr-e-Shereen Sweets','حلويات قصر شيرين',4.4,456,'0xe844adaaa8feee6f','Pakistani sweets.','حلويات باكستانية.','dessert'],
['food','Al Rukn Shiha Sweets','حلواني الركن شيحة',4.1,587,'0x8cd30b4f86a0f3b7','','','dessert'],
['food','Hala Al Mudhyaf','حلا المضياف',4.6,60,'0x962494e7e6f3c3ee','','','dessert'],
['food','Haideri Sweets','حلويات الحيدري',4.0,176,'0x96d7c41fb550d49f','','','dessert'],
['cafe','Coffematics (central)','كوفيماتكس (المركزية)',4.9,620,'0x2f289bcd8ca5d4aa','',''],
['cafe','44x Coffee (central)','44x كوفي (المركزية)',4.8,625,'0xac2d277b548c5f5b','',''],
['cafe','Tala Cafe','تالا كافيه',4.8,209,'0xa8a288732835aea6','',''],
['cafe','Mood Lab (central)','مود لاب (المركزية)',4.6,424,'0x1ee0df63c3f30ac0','',''],
['cafe','Brew92','برو 92',4.6,927,'0x80272fa57ee17af3','',''],
['cafe','Kiffa Roastery','مقهى ومحمصة كِفّة',4.5,2014,'0xc4e66e2d0682153d','',''],
['cafe','Parrot Cafe','باروت كافيه',4.9,73,'0xdddab3c858f67ee4','',''],
['cafe','Alina Cafe & Bakery','ألينا كافيه',4.9,41,'0x2fc5bdb4f10d1452','',''],
['cafe','Ashjar Cafe','أشجار كافيه',4.7,372,'0xfafdfc8e8abef911','By Quba Mosque.','بجوار مسجد قباء.'],
['cafe','Oya Cafe','أويا كافيه',4.7,248,'0x754d7981e8328f2b','By Quba Mosque.','بجوار مسجد قباء.'],
['cafe','Soqa Cafe','سقى كافيه',4.6,856,'0xc913233e33977d76','By Quba Mosque.','بجوار مسجد قباء.'],
['cafe','Mood Lab (Quba)','مود لاب (مقصد قباء)',4.5,267,'0x893ece6cc005dbe6','',''],
['cafe','Mikal Specialty Cafe','ميكال مختص',4.7,108,'0x6967aa45e7cc18ff','',''],
['cafe','Glow Dot (Uhud)','جلو دوت (جبل أحد)',4.8,40,'0x6f5a52b5614bf463','Facing Mount Uhud.','مطل على جبل أحد.'],
['cafe','Cliff Yard','كليف يارد',4.9,94,'0x3e2e35f4c450926c','',''],
['cafe','Pump Cafe','بمب كافيه',4.8,1233,'0xe96cb7b585eb12e2','',''],
['cafe','Kaf','كاف',4.8,88,'0x603259cb31256eee','',''],
['cafe','Chocomood Cafe','شوكومود كافيه',4.8,56,'0xf78b33e3d7f27ab5','',''],
['cafe','Moonlit Cafe','مونلت كافيه',4.6,1289,'0x6a8e9fef295fc8db','',''],
['cafe','Charge Roastery & Café','محمصة ومقهى تشارج',4.5,1271,'0xe93470f1171dab50','',''],
['cafe','Tolima Cafe','توليما كافيه',4.5,162,'0xbbe3a666dff88c99','',''],
['cafe','Wind Cafe (Ring Road)','ويند كافيه (الدائري)',4.9,340,'0x5ba8406847da6ec9','',''],
['cafe','Glow Dot (Mudhainib)','جلو دوت (مذينب)',4.7,111,'0x411753ce6b5c6144','',''],
['cafe','Reema Cafe','قهوة ريما',4.6,472,'0xcb1aa9ee43392d68','',''],
['cafe','Lam Cafe','لام كافيه',4.5,233,'0x81a4cfeaba8f1ab1','',''],
['cafe','Dhomnah Cafe','ضومنه كافيه',4.4,1295,'0xd3badcdf59ee4c68','',''],
['cafe','Coffematics (south)','كوفيماتكس (الجنوب)',4.5,1501,'0xfb373c9606f5b6cf','',''],
['cafe','Soul Specialty Coffee','سول قهوة مختصة',4.3,1398,'0x49afc7fdb5a3b3df','',''],
['cafe','Cervn Cafe','سيرفن كافي',5.0,74,'0xd9525ffe5d2c897e','',''],
['cafe','Liraf','ليراف',4.9,69,'0x81d32f0b1ab33f68','',''],
['cafe','44x Coffee (Sari)','44x كوفي (ساري)',4.7,377,'0x9d68e90e768d5512','',''],
['cafe','Wind Cafe (Airport Road)','ويند كافيه (طريق المطار)',4.7,953,'0xc72b7d36534fc878','',''],
['cafe','Active Cafe','أكتف كافيه',4.7,287,'0x965192a58de5e2ce','',''],
['cafe','Dhifi Cafe','ضيفي كافيه',4.7,170,'0xb2eabdcf01398e11','',''],
['cafe','Midnight Brew','ميدنايت برو',4.6,162,'0xcdf22927f9065637','',''],
['cafe','Nahla Rooftop Cafe','نهلة روفتوب',4.7,40,'0x68cf240bcd8191b3','',''],
['cafe','Fatinah Cafe','فاتنة كافيه',4.2,2274,'0xca146aaf676ac4e6','','']);
/* names corrected from Google Maps */
for (const [en, ar] of [['Maqat Al Hijaz','مطعم مقام الحجاز'],['Sea Spice Restaurant','مطعم بهار البحر']]){ const g = G.find(x => x[1] === en); if (g) g[2] = ar }
GU.find(u => u[0] === 'burger').splice(1, 2, 'برجر ودجاج مقلي', 'Burgers & fried chicken');

/* exact coordinates from Google Maps: by place id (hex), and by name for the sights */
const GLL = {"31f7100964cdde61":[24.47147,39.61004],"6fb05a1a5a4b6377":[24.47205,39.6104],"3b0f6c9c6d5e3749":[24.46352,39.61073],"ff5235a418924658":[24.47117,39.61066],"206cf4bcba3109f1":[24.45652,39.61557],"6dcb91d849c0ad0d":[24.45713,39.61551],"8bfc200fe1d0da1":[24.4581,39.61304],"ab9a8dc18958b6b0":[24.45336,39.61973],"c25c26ee7dde19c5":[24.46369,39.61104],"eae011e2c73ad194":[24.45762,39.61385],"2f289bcd8ca5d4aa":[24.47243,39.61165],"ac2d277b548c5f5b":[24.47212,39.61008],"1ee0df63c3f30ac0":[24.47268,39.60927],"a8a288732835aea6":[24.46449,39.60572],"80272fa57ee17af3":[24.47195,39.60856],"c4e66e2d0682153d":[24.47116,39.6138],"5312e888714a653":[24.46132,39.60765],"f69d629624f779d3":[24.45462,39.62792],"8cd30b4f86a0f3b7":[24.45328,39.6223],"6710f017653088c0":[24.45864,39.61232],"e844adaaa8feee6f":[24.48194,39.59871],"962494e7e6f3c3ee":[24.44718,39.61561],"923216831ef60f50":[24.45755,39.62077],"7d19335f1c2da6f0":[24.46006,39.61088],"96d7c41fb550d49f":[24.47008,39.59573],"e257c1f50ddc53a":[24.44974,39.62242],"8ee017e596b2460f":[24.45626,39.61581],"2fc5bdb4f10d1452":[24.42853,39.6193],"fafdfc8e8abef911":[24.43881,39.61606],"c913233e33977d76":[24.43869,39.61582],"754d7981e8328f2b":[24.4371,39.61642],"dddab3c858f67ee4":[24.44864,39.60291],"411753ce6b5c6144":[24.42667,39.66071],"53d5a976fa2dec11":[24.49068,39.61064],"44df1869ff15cc22":[24.48914,39.60939],"d6ed10db6c62a09d":[24.49369,39.59541],"844fa20965ae55f6":[24.4961,39.59614],"8a849cc72142354":[24.49187,39.61006],"d9f0f915bfa1e11d":[24.49058,39.60947],"d2c2cb6bc65da8be":[24.48556,39.60387],"c68749020b6dd2c9":[24.50527,39.61343],"cfe978373833ca4c":[24.49021,39.6093],"6967aa45e7cc18ff":[24.49791,39.61776],"6f5a52b5614bf463":[24.51423,39.6147],"b2eabdcf01398e11":[24.48545,39.63364],"6a8e9fef295fc8db":[24.49202,39.59075],"bbe3a666dff88c99":[24.49648,39.5934],"5e5060b7a6e8496":[24.47951,39.602],"f921f7ef3082f4d7":[24.48759,39.578],"4457c7f046b2474e":[24.47812,39.58844],"9670eb28853dc1e9":[24.48507,39.57756],"f043cdd34c35b02f":[24.47206,39.59185],"1f88cee7c974cdca":[24.48809,39.57799],"b93678570a226eea":[24.48303,39.57267],"603259cb31256eee":[24.47968,39.57686],"e96cb7b585eb12e2":[24.49014,39.58097],"e93470f1171dab50":[24.48691,39.5757],"f78b33e3d7f27ab5":[24.48609,39.57716],"62e6c09fc896f98d":[24.43113,39.65295],"486900123eb54786":[24.43944,39.61221],"8c533b416d1fba85":[24.43676,39.65319],"f6e2cf47e851be6c":[24.43477,39.65718],"798fd9090606ec62":[24.44685,39.61915],"cb1aa9ee43392d68":[24.42777,39.65653],"d3badcdf59ee4c68":[24.43076,39.65403],"5ba8406847da6ec9":[24.42332,39.63753],"81a4cfeaba8f1ab1":[24.43018,39.65339],"601c89ea20895bf9":[24.42639,39.59514],"9056c7059124716d":[24.41058,39.62025],"35baf0fff994912a":[24.41477,39.61304],"2b60e506b09a28a0":[24.41299,39.61793],"b7552109a51ed167":[24.42642,39.59707],"49afc7fdb5a3b3df":[24.41924,39.62046],"893ece6cc005dbe6":[24.43696,39.61651],"fb373c9606f5b6cf":[24.4215,39.62692],"30c2f3ac54e5a117":[24.47577,39.65943],"4267a51161043375":[24.4813,39.6566],"3350350caa8ae6ca":[24.47866,39.65199],"d0a6bcb22f350aa6":[24.47705,39.64478],"3cb555b21880b396":[24.48893,39.6352],"81d32f0b1ab33f68":[24.48101,39.64616],"d9525ffe5d2c897e":[24.48217,39.63611],"9d68e90e768d5512":[24.48228,39.64273],"68cf240bcd8191b3":[24.49068,39.63737],"cdf22927f9065637":[24.49028,39.63715],"c72b7d36534fc878":[24.49051,39.6382],"ca146aaf676ac4e6":[24.48083,39.6544],"965192a58de5e2ce":[24.49405,39.6518],"253ab2ddd47f6380":[24.48997,39.58139],"3e2e35f4c450926c":[24.51419,39.57021],
"3eb6810bd4f230f":[24.69819,39.46543],"78b4def2883804af":[24.68577,39.45021],"85b5ca83fc6e4fe0":[24.367,39.55145],"4f45d38514b76ab":[24.38673,38.94598],"b4794d15ddeba4f2":[24.45876,39.6111],"bc55da52841746bd":[24.42168,39.64772],"239abd6282e7f830":[24.49966,39.6449],"c2b46e39fd09c2bb":[24.51634,39.66662],"e2d8e61da39bbf1b":[24.42098,39.6542],"61b23aaa292f0e81":[24.43954,39.66245],"f4f86c91d91f03f9":[24.44675,39.67673],"5bd5dcc5ccfb6472":[24.45794,39.61237],"4cb6b936c687c72d":[24.45824,39.61222],"5229c119da08a260":[24.48698,39.64973],"57a41563d0569344":[24.47544,39.58293],"dd78ff54334a7ed1":[24.44978,39.54234],"77a7941718eb5951":[24.42657,39.59569],"9d57851b8c56f047":[24.4461,39.64411],"dd1b1dd07a80c7f7":[24.43117,39.63242],"bf4f065bc6297fb3":[24.43159,39.5851],"d3dc9d2526fa8d19":[24.4224,39.54511],"c71bcc681d87b60e":[24.45068,39.65859],"b7e67e9f50980aa9":[24.43843,39.66271],"c817f1f40dd8e020":[24.44958,39.65914],"4157b0dd582a162a":[24.39461,39.63538],"86219b881c1cef50":[24.45795,39.60195],"840ceb96feb7df11":[24.41706,39.60023],"3d5658d405840cf8":[24.44998,39.66239],"83ab19625a8bcd35":[24.47112,39.55416],"1b300d76edd4441a":[24.45965,39.61117],"93b7513f7a93eea":[24.45136,39.67745],"a3bd980b6def804d":[24.42774,39.64866],"f88804238e6d31bd":[24.45766,39.66824],"a003b1e9d39ee1a":[24.4937,39.59544],"cde7e1b8d4169d4f":[24.45532,39.65617],"11a0f44057f5e3e0":[24.43909,39.67065],"c322f928112f12cc":[24.43582,39.65361],"798f160cdfe73d8d":[24.44627,39.61927],"7a5c72586e2758e5":[24.45196,39.65739],"830a83765e2bbe91":[24.45012,39.66306],"29f76542cbe1ab9e":[24.422,39.63575],"6e1ad08657d130fe":[24.47318,39.70901],"dfd9c2f056d10265":[24.42639,39.59541],"558c12c1f042dfba":[24.40665,39.62819],"f028fde88195d42d":[24.48832,39.58228],"fcae0fd8279c140c":[24.47332,39.60995],"7db3a5e847a34c5a":[24.48689,39.6027],"23614f1839e006df":[24.48294,39.64269],"3c803fe32957b17f":[24.45865,39.54475],"b62b9f2fa324bd84":[24.45776,39.60205],"4c025376ab8b7baf":[24.41358,39.61909],"372a4fb46fb9165e":[24.42092,39.63564],"59fcb11c4d06f8c3":[24.47537,39.65818],"20670b3460bb44e9":[24.4636,39.6379],"b9e4237a304cc812":[24.44791,39.68327],"f380db68797c3018":[24.45138,39.58161],"6b2196bb6a88f497":[24.42331,39.63725],"20397b2cd25d57e5":[24.43486,39.65719],"f447ab351f95a5d7":[24.42155,39.61421],"994d3e179edc2d64":[23.77441,38.79402],"907bbac7545a9f10":[25.73084,39.26764],"e96414244052be6e":[24.43569,39.68068]};
const GLLN = {'Al-Masjid an-Nabawi':[24.4674,39.6111],'Masjid Quba':[24.4394,39.6173],'Masjid al-Qiblatayn':[24.4841,39.5790],'Mosque of Al-Ghamama':[24.4658,39.6070],'Masjid Sayyid al-Shuhada':[24.5033,39.6127],'Masjid Al-Jumu\'ah':[24.4455,39.6153],'Masjid Abu Bakr as-Siddiq':[24.4662,39.6064],'Dhul Hulaifah Miqat Mosque':[24.4137,39.5430],'The Seven Mosques':[24.4767,39.5962],'Al-Baqi Cemetery':[24.4672,39.6135],'Masjid Ali ibn Abi Talib':[24.4670,39.6064],'Masjid al-Mustarah':[24.4918,39.6097],'Masjid al-Ijabah':[24.4719,39.6184],
 'Jabal al-Rumah (Archers\' Hill)':[24.5022,39.6122],'Uhud Mountain':[24.5218,39.6260],'Shuhada Uhud Cemetery':[24.5034,39.6118],'Al-Anbariya Mosque':[24.4616,39.6017],'Ghars Well':[24.4450,39.6272],'Cave of Bani Haram':[24.4742,39.5988],'Saqifah Bani Sa\'idah':[24.4703,39.6068],'Qasr Urwa ibn al-Zubayr':[24.4504,39.5817],'Well of Uthman (Bir Rumah)':[24.4945,39.5786],
 'King Fahd Quran Printing Complex':[24.5149,39.5405],'AL SIRAH':[24.4394,39.6158],'Creation Story Museum':[24.4637,39.6109],'Khair Al-Khalq Museum':[24.4636,39.6110],'As Safiyyah Museum & Park':[24.4636,39.6110],'International Fair & Museum of the Prophet\'s Biography':[24.4658,39.6094],'Dar Al Madinah Museum':[24.4772,39.6879],'Hejaz Railway Museum':[24.4619,39.6009],
 'Qubaa Square':[24.4402,39.6166],'Quba Front':[24.4619,39.6074],'Quba Avenue':[24.4450,39.6147],'Quba Walkway Park':[24.4612,39.6077],'Al Markaziah (Madinah Central)':[24.4740,39.6111],'Madinah Photo Frame':[24.4722,39.6113],
 'Wadi al-Jinn (Al-Baydaa)':[24.6982,39.4654],'Albaidha Public Park':[24.6858,39.4502],'Wadi al-Aqiq':[24.3670,39.5514],'Castle Farms':[24.4660,39.6104],'Salman al-Farsi Farm':[24.4442,39.6316],
 'Funday':[24.4243,39.5217],'Qisat Al-Makan VR':[24.4721,39.6117],'King Fahad Central Park':[24.4200,39.6062],'Prince Mohammed bin Abdulaziz Park':[24.5348,39.5953],
 'Madinah Dates Market':[24.4632,39.5825],'Al-Rashid Mega Mall':[24.4875,39.6492],'Al Noor Mall':[24.4961,39.5956],'Al Majidi Commercial Center':[24.4713,39.6095],
 'Qissat Hijaz':[24.4514,39.5816],'Dabiat Alban':[24.4233,39.6373],'Noon Specialty Coffee':[24.4349,39.6572],'44x Coffee':[24.4216,39.6142]};

/* ---------- more cafés, tea houses, boba and juice (Google Maps, 21 Dec 2026) ----------
   [ 'cafe', English, Arabic, rating, reviews, id, note en, note ar, drink tags, lat, lng ] */
G.push(
['cafe','Magnet Coffee (drive-thru)','ماغنت كوفي (درايف ثرو)',4.9,86,'0x6858bfdb4daa487c','','','coffee,matcha,tea,dessert',24.4278,39.6615],
['cafe','Bloom Roastery (Mahzur)','بلوم روستري (مهزور)',4.6,665,'0xd76453de74285128','','','coffee',24.4359,39.6535],
['cafe','BND Coffee','بي إن دي كوفي',5,351,'0x9ded4922319e6713','','','coffee',24.4513,39.5912],
['cafe','Sabt Specialty Coffee','سبت قهوة مختصة',4.5,956,'0xaa3bc971e0f639a5','','','coffee,dessert',24.4349,39.6566],
['cafe','Nabta Coffee','نبتة قهوة',4.3,779,'0xee8ebf6ecd4b9a3b','','','coffee,tea,dessert',24.4372,39.6521],
['cafe','Java Plus','جافا بلس',4.7,951,'0xfbfa7e2be6685205','Near the Haram.','قرب الحرم.','coffee,dessert',24.4642,39.6096],
['cafe','DRP Coffee','دِرب',4.9,493,'0xcbe5b1b0054df5ed','','','coffee',24.4415,39.6669],
['cafe','Clave','كليف',4.6,249,'0xd175b48646576fd5','','','coffee',24.4275,39.6569],
['cafe','Nonna Coffeespot','نونا كوفي سبوت',4.3,186,'0xba571d8678837384','','','coffee',24.4345,39.6555],
['cafe','Coffematics (Mahzur)','كوفيماتكس (مهزور)',4.6,469,'0xb10f88d2ec4ee59b','','','coffee',24.4313,39.6547],
['cafe','Exit Tea & Coffee','اكزيت',4.7,288,'0x197cf7def01b4ad6','','','coffee,tea',24.4365,39.674],
['cafe','Ghawth Cup','غوث كب',4.6,215,'0x8249152b0bdf879d','','','coffee',24.4416,39.6661],
['cafe','Dabiat Alban (east)','ظبية البان (الشرق)',4.6,441,'0xf1977932d402612e','','','coffee',24.4817,39.6536],
['cafe','Castello Coffee (Sultanah)','قلعة البن (سلطانة)',4.8,757,'0x292ed5d722d3c47f','','','coffee',24.4881,39.585],
['cafe','Why! Roastery (Ring Road)','محمصة واي! (الدائري)',4.4,816,'0xfa70bebea83c02f3','','','coffee',24.4825,39.6528],
['cafe','Kiffa Roasters (Ring Road)','مقهى ومحمصة كِفّة (الدائري)',4.5,5934,'0xb7c1447a11027fe4','','','coffee,dessert',24.4829,39.6526],
['cafe','Butter Bakery','بتر بيكري',4.5,1257,'0x6f7c469da4a6ac39','','','coffee,dessert',24.4869,39.5771],
['cafe','ROW (central)','رو (المركزية)',4.3,1140,'0xc4220e2b20dc4853','Near the Haram.','قرب الحرم.','coffee,matcha,tea,dessert',24.4725,39.6103],
['cafe','Kiffa Roastery (central)','مقهى ومحمصة كِفّة (المركزية)',4.6,872,'0x54838b85a618a2f2','Near the Haram.','قرب الحرم.','coffee',24.4725,39.6086],
['cafe','Athar Roastery (Al-Qasr)','محمصة ومقهى أثر (مخطط القصر)',4.8,225,'0x7681dd1a063560e0','','','coffee',24.4266,39.6607],
['cafe','Charge Roastery (Mall)','محمصة ومقهى تشارج (المول)',4.5,784,'0x1da3e3b3c4eb1bbf','','','coffee',24.4321,39.6541],
['cafe','Fact Roastery','محمصة فاكت',4.8,209,'0xed045c3a23a622a5','','','coffee',24.4409,39.6854],
['cafe','Eastside Roastery','محمصة إيست سايد',4.7,758,'0x854f92969b1a2cec','','','coffee',24.4344,39.6792],
['cafe','Charge Roastery (Hijrah)','محمصة ومقهى تشارج (الهجرة)',4.5,372,'0x7f197aff9e24f2ba','','','coffee',24.4297,39.6044],
['cafe','Asar Coffee Roastery','محمصة أسار للقهوة',4.8,735,'0x519597de8933b254','','','coffee',24.49,39.6688],
['cafe','Andalus Roastery','محمصة أندلس',4.5,247,'0x5546e5d2b5d5ef3','','','coffee',24.4229,39.6347],
['cafe','Onde Roastery','محمصة أوندي',4.2,1454,'0x78591b15685a64f5','','','coffee,dessert',24.4373,39.6849],
['cafe','Charge Roastery (Hathm)','محمصة تشارج (حثم)',4.5,297,'0x6d2e843614fd1ec4','','','coffee',24.4569,39.6796],
['cafe','REY Roastery','محمصة ري',4.5,116,'0xc3336e9d64fe4d96','','','coffee',24.437,39.6732],
['cafe','Happiness Way Cafe','هابينس واي كافيه',4.3,157,'0xdd00adfbbd1b8f1','','','coffee',24.4229,39.6347],
['cafe','Asar Cafe','مقهى أسار',4.7,307,'0xbb78474b6001dcb8','','','coffee',24.4305,39.6537],
['cafe','Athar Roastery (Al-Uyun)','أثر مقهى ومحمصة (العيون)',5,126,'0x94c4a921e080487b','','','coffee',24.5122,39.5877],
['cafe','Lathat Al-Bunn','مقهى ومحمصة لذة البن',4.5,166,'0x759db14b926e195c','','','coffee',24.4829,39.6326],
['cafe','Latheeth Roasteries','محمصات لذيذ',4.5,202,'0x88a9b17a932a8bcb','','','coffee',24.4827,39.6305],
['cafe','Why! Roastery (Al-Salam)','محمصة واي! (السلام)',4.5,419,'0x734dc9ed9d4e0af5','','','coffee',24.47,39.5627],
['cafe','Camel Step','خطوة جمل',4.4,535,'0xa55bdb8b491cc47e','','','coffee,dessert',24.4972,39.585],
['cafe','Bloom Roastery (Sultanah)','بلوم روستري (سلطانة)',4.3,3895,'0x9bda5799b584e82a','','','coffee,matcha,dessert',24.4844,39.5727],
['cafe','DÔN Roasters','مقهى ومحمصة دون',4.7,260,'0xa37088fe8b2dcd2d','','','coffee',24.4649,39.543],
['cafe','Bloom Roastery (Al-Faisaliyah)','بلوم روستري (الفيصلية)',4.4,587,'0xac2dfa538a4614d5','','','coffee',24.4744,39.5675],
['cafe','Breehant Coffee & Roastery','بريهانت قهوة ومحمصة',4.7,3117,'0x4a0194d1c17a475b','','','coffee,dessert',24.4823,39.5701],
['cafe','Jada Specialty Tea & Bakery','جدى شاي مختص ومخبوزات',4.9,277,'0x9e814dc0f50112e1','','','tea,dessert',24.4359,39.6183],
['cafe','Movcup','موف كب',4.9,386,'0x2319e8bee66941a2','','','coffee',24.459,39.6598],
['cafe','ELK Coffee','مقهى إلك',4.7,407,'0x173d53e87d6ce662','','','coffee,karak,juice',24.4422,39.6407],
['cafe','Ajwatak Farm','عجوتك المزرعة',4.8,2597,'0x47514b9659493d5a','Farm café: Ajwa date ice cream and Madinah tea.','مقهى في مزرعة: آيس كريم العجوة والشاي المديني.','coffee,tea,dessert',24.4426,39.6281],
['cafe','Diwaniyat Majalis Al-Heel','ديوانية مجالس الهيل',4.7,310,'0x926a040cc3ff70d9','','','coffee',24.4392,39.6708],
['cafe','Shahi Sha (Al-Qasr)','شاهي شاع (القصر)',4.3,1061,'0xf634bd02afbf1e12','','','karak,tea,dessert',24.4275,39.6613],
['cafe','Assin (south)','آسن (الجنوب)',4.7,925,'0xea58f80d58f84854','','','coffee,tea,dessert',24.4271,39.6478],
['cafe','Masafa','مسافة',4.6,1073,'0xc675a6c5cb9a7097','','','coffee,matcha,dessert',24.4275,39.6568],
['cafe','Jpdose Café','جي بي دوز',4.5,607,'0xbc225de16b0845d5','Matcha specialists.','متخصص في الماتشا.','matcha,coffee,dessert',24.4318,39.6574],
['cafe','Kiffa (south)','قهوة ومحمصة كِفّة (الجنوب)',4.4,785,'0xd621ffd18275eb78','','','coffee',24.4316,39.6531],
['cafe','Rate Cafe','ريت كافيه',4.5,2570,'0xd8905226fc91a3b9','','','coffee,dessert',24.4278,39.6505],
['cafe','Country Coffee','كانتري كافيه',4.4,832,'0x5255782734ac2d5c','','','coffee,dessert',24.435,39.6543],
['cafe','TOLS Specialty Coffee','تولز',4.3,2958,'0xb379e9015edb835a','','','coffee,dessert',24.4337,39.6575],
['cafe','Uhud Coffee House','أحد كوفي هاوس',4.6,134,'0x6c2df6b04a545183','','','coffee',24.5144,39.6148],
['cafe','Etruh Cafe','عِطرة الجادة',4.4,1653,'0xe16551baf65eb61c','','','coffee,tea,dessert',24.4589,39.609],
['cafe','Dr. Keif Al-Akabir','د. كيف الأكابر',4.7,231,'0x527b8f0bb101d9f3','','','coffee',24.4627,39.6529],
['cafe','Qahwatuna','قهوتنا',4.4,142,'0x793cd0bd88d75dad','','','coffee',24.4641,39.6109],
['cafe','Maknoon Cafe','مكنون كافيه',4.6,503,'0xe41537e5c6e940d4','','','coffee',24.4569,39.589],
['cafe','Jeeran Specialty Coffee','جيران قهوة مختصة',4.4,824,'0xb9b13952308eba22','','','coffee,matcha,tea,dessert',24.446,39.6681],
['cafe','Asif Cafe','عسيف',4.4,780,'0xdfb2568f274a4cc3','','','coffee,dessert',24.4362,39.6751],
['cafe','Mayada Cafe','مقهى ميادا',4.7,508,'0x3353c55b755d1bc5','','','coffee,tea,dessert',24.4362,39.6537],
['cafe','Le Chal','لو تشال',4.5,121,'0x8ad05294b18d79e1','','','coffee',24.4218,39.6369],
['cafe','Caffeine One','كافيين وان',4.6,103,'0xe1ee5de9195be4fc','','','coffee',24.4144,39.6199],
['cafe','Attawal Coffee','قهوة الطوال',4.2,2208,'0xa89efff12b24dfd2','Traditional café: green tea, mixed tea.','مقهى شعبي: شاي أخضر وشاي مشكل.','coffee,tea,dessert',24.4503,39.6258],
['cafe','Taqmera','تقميرة',4.4,1578,'0x772fafcbba0b4753','Hijazi breakfast and hibiscus in a heritage setting.','فطور حجازي وكركديه في جو تراثي.','tea,dessert',24.4578,39.6022],
['cafe','Sheen','شِين',4.7,380,'0xc94c970b8d3c906d','','','karak,tea,matcha,coffee',24.4278,39.6565],
['cafe','Na3na3 Tea','نعناع تاي',4.6,171,'0x5e6f3116099fcaba','','','tea',24.4822,39.6363],
['cafe','Mathaq Summar','مذاق سمار',4.4,175,'0xe9813b702401470c','','','tea,karak',24.4292,39.654],
['cafe','Shahi w Nuss','شاهي ونص',4.5,385,'0x6485aa2e79952d19','','','tea,karak',24.4452,39.6475],
['cafe','Haif Tea','حايف',4.5,212,'0xc22babd9f502e62d','','','tea',24.437,39.6849],
['cafe','TeaTalk','تي توك',4.2,398,'0x86f0902b066032f8','Boba and milk tea.','بوبا وشاي بالحليب.','boba,tea',24.44,39.6368],
['cafe','Atay Tea (Al-Iskan)','شاي أتاي (الإسكان)',4.5,719,'0xe0642ebad149018','Mauritanian and Moroccan tea.','شاي موريتاني ومغربي.','tea',24.4746,39.6558],
['cafe','Bayala','بيالة',4.8,141,'0x21e0eb742ff1a287','','','tea,karak',24.4191,39.6714],
['cafe','Ashir','عشير',4.5,987,'0x76740b69cd20625f','','','tea,karak,dessert',24.4289,39.6546],
['cafe','Hazzat Shai','حزة شاي',4.6,201,'0x7f0167fc59308f6e','','','tea',24.4201,39.6234],
['cafe','Shai Shatla','شاي شتلة',4.8,140,'0x5117c9dd858182b2','','','tea',24.4745,39.5665],
['cafe','Shai Al-Awsata','شاي الأوسطى',4.5,273,'0xbfb0c30c2bf8c112','','','tea',24.4819,39.6473],
['cafe','Chá Tea House','تشا',4.4,506,'0x2052e58c3c0bf19c','Ceylon, Madini and Moroccan tea.','شاي سيلاني ومديني ومغربي.','tea',24.4749,39.5691],
['cafe','Atay Tea (east)','شاي أتاي (الشرق)',4.3,112,'0x6d61e925f864853c','','','tea',24.4757,39.6576],
['cafe','Shai Al-Aleef','شاي الأليف',4.8,195,'0xfcbaf0102f8eeef4','','','tea,karak',24.4404,39.6686],
['cafe','Shai Fukhar','شاي فخار',4.2,206,'0xe4d0cfcf7b085443','','','tea',24.4194,39.6708],
['cafe','Atay Tea (Al-Khalidiyah)','شاي أتاي (الخالدية)',4.2,448,'0x6ccfca38b1ee04b0','','','tea',24.4787,39.6545],
['cafe','Mahkour Tea','شاي محكور',4.7,2060,'0xb631cca3fa273353','Sahlab, black and green tea.','سحلب وشاي أحمر وأخضر.','tea',24.4704,39.6538],
['cafe','Atay Tea (Sultanah)','شاي أتاي (سلطانة)',4.5,544,'0x8d6c045dd24e37d','','','tea',24.493,39.582],
['cafe','Waqqad Tea','شاي وقاد',4.9,2645,'0x3d67ee22d7dde7ae','Karak, blended tea and sahlab.','كرك وشاي مشكل وسحلب.','tea,karak',24.4206,39.6753],
['cafe','Daily Cup','ديلي كب',4.6,131,'0x9606a63bbb2b691b','','','coffee,karak',24.4782,39.595],
['cafe','Qais Brew','قيس برو',4.9,103,'0x14ead6573b2cba70','','','coffee,matcha',24.4598,39.6534],
['cafe','Assin (Uhud)','آسن (أحد)',4.8,164,'0xc56932f22d79dd25','','','coffee,matcha',24.4905,39.6455],
['cafe','Moha Store','موها ستور',4.6,364,'0xc0eded41e428fbdb','','','coffee,matcha,juice',24.4276,39.6612],
['cafe','Charm','تشارم',4.7,157,'0x2d7a9debb504a301','','','coffee,matcha',24.4631,39.6628],
['cafe','Bobarista','بوباريستا',4.3,584,'0xc474a1abc989cda8','Taro boba and matcha.','بوبا التارو والماتشا.','boba,matcha,tea',24.4292,39.654],
['cafe','Looms','لومز',4.6,473,'0xf30b45c76027383d','Fresh fruit ice cream and juices.','آيس كريم الفواكه والعصائر.','juice,dessert',24.4321,39.6538],
['cafe','The Boba Bar','ذا بوبا بار',4.3,261,'0xe470dff6b1b41fa4','Brown-sugar boba, taro and matcha.','بوبا السكر البني والتارو والماتشا.','boba,matcha,tea,dessert',24.4502,39.5568],
['cafe','Power Boom','باور بوم',4.7,140,'0x18c247d448ef83aa','','','boba,juice',24.4267,39.5855],
['cafe','Brain Freeeze','برين فريز',4.7,183,'0x585ee480c534841b','','','juice,boba',24.4346,39.6548],
['cafe','Caffeine Cup','كافيين كب',4.5,177,'0xaef1c94fda9770b5','','','coffee,dessert',24.474,39.6114],
['cafe','Remonsa Delights','ريمونسا ديلايتس',4.5,698,'0x41d948b769911064','Petits fours.','بيتي فور.','coffee,dessert',24.4403,39.637],
['cafe','Pump Cafe (Ring Road)','بمب كافيه (الدائري)',4.5,257,'0x4129209fdbbad6ef','','','coffee',24.4277,39.6504],
['cafe','Ekleel (Ring Road)','إكليل (الدائري)',4.4,178,'0x4016dbf95b02f5b2','','','coffee,dessert',24.4384,39.6627],
['cafe','Salhum Cafe','مقهى سلهم',4.5,117,'0x59206c7d3235a1e9','','','coffee,dessert',24.4305,39.6538],
['cafe','Duo Bakery & Coffee','ديو بيكري آند كوفي',4.3,1120,'0xa1d10031b48c6ed4','','','coffee,tea,dessert',24.4228,39.6401],
['cafe','Velvet Cake','فيلفيت كيك',4.5,144,'0x2c39a04d8901949f','','','coffee,dessert',24.4689,39.5703],
['cafe','The Blue','ذا بلو',4.6,481,'0x3f7ca53fe01aabe7','','','coffee,dessert',24.4411,39.683],
['cafe','Gladia Cafe','جلاديا كافيه',4.2,1632,'0xa0d5d6052129c6ae','','','coffee,matcha,dessert',24.4216,39.6359],
['cafe','Kas Specialty Drive-Thru','كاس مختص درايف ثرو',4.5,555,'0x406c0792c38cb4e1','','','coffee',24.4502,39.6654],
['cafe','Wind (Al-Huda)','ويند (الهدا)',4.5,1304,'0xe50c4319b698693d','','','coffee,matcha,tea,dessert',24.4444,39.6657],
['cafe','Khallat Fresh Juices','عصائر خلاط فريش',4.9,471,'0xe9ae7af1a42d1e42','','','juice',24.4616,39.6531],
['cafe','Suits Cafe','سوتس كافيه',4.3,1431,'0xf1c274cbf70b8b6d','Known for matcha and matcha slush.','معروف بالماتشا وسلاش الماتشا.','matcha,coffee,dessert',24.4247,39.6352],
['cafe','Coffematics (Quba)','كوفيماتكس (قباء)',4.6,691,'0xf61922d190938567','','','coffee',24.4373,39.6165],
['cafe','Ecleel Al Salam','إكليل السلام',4.4,506,'0x7d8ab131d7b9422d','','','coffee,dessert',24.4683,39.5698],
['cafe','Al-Batool Pomegranate','عالم الرمان البتول',4.5,149,'0xfd0368d17ed1a2cf','','','juice',24.4609,39.621],
['cafe','Juice Biladi','جوس بلادي',4.7,173,'0x30a88fb256ee57d0','','','juice',24.4739,39.566],
['cafe','Nahr Al-Fakiha Juices','عصائر نهر الفاكهة',4.4,101,'0xf9e392a368f432d','','','juice',24.4572,39.6547],
['cafe','Mayar Juice','عصائر ميار جوس',4.6,103,'0x17319d1ef122a5e5','','','juice',24.4349,39.6806],
['cafe','Natural Fruit Juices (east)','عصيرات الفاكهة الطبيعية (الشرق)',4.7,233,'0x56f6f7e692cc0a32','','','juice',24.4534,39.6619],
['cafe','Halim Cafe','حليم كافيه',4.3,2349,'0xd400dc155df33ca6','','','coffee,dessert',24.4841,39.6409],
['cafe','Leet (Sultanah)','ليت (سلطانة)',4.6,801,'0x39b07b19877edb72','','','coffee',24.486,39.5865],
['cafe','Natural Fruit Juices (west)','عصيرات الفاكهة الطبيعية (الغرب)',4.6,127,'0x2feec03818343453','','','juice',24.4734,39.5814]);
/* cafés open late, from Google Maps (21 Dec 2026) */
G.push(
['cafe','24 Cafe (Sultanah)','24 كافيه (سلطانة)',4.4,209,'0x4897ee030079cfff','Open 24 hours.','مفتوح 24 ساعة.','coffee',24.4895,39.5705],
['cafe','24 Cafe (Al-Salam)','24 كافيه (السلام)',4.3,671,'0x5e809165b694c930','Open 24 hours.','مفتوح 24 ساعة.','coffee',24.4721,39.5528],
['cafe','24 Cafe (south)','24 كافيه (الجنوب)',4.4,157,'0xf8e9a4ce00c25fcb','Open 24 hours.','مفتوح 24 ساعة.','coffee',24.4063,39.6273],
['cafe','Half Million (Haram)','هاف مليون (الحرم)',4.4,330,'0x3f97e27b95ad2a87','Open 24 hours, near the Haram.','مفتوح 24 ساعة، قرب الحرم.','coffee,dessert',24.4674,39.6056],
['cafe','Kiffa (Assafya)','كِفّة (الصافية)',4.3,60,'0x7d1875a53e51fc12','Open 24 hours, near the Haram.','مفتوح 24 ساعة، قرب الحرم.','coffee',24.4639,39.6108],
['cafe','Coffee Address (Hijrah)','عنوان القهوة (الهجرة)',4.5,605,'0x4564c9e7693dea74','Open 24 hours.','مفتوح 24 ساعة.','coffee',24.4116,39.5891],
['cafe','Coffee Address (Quba Rd)','عنوان القهوة (طريق قباء)',4.4,589,'0x6b0b84cd2b26a3b','Open 24 hours.','مفتوح 24 ساعة.','coffee',24.4516,39.5818],
['cafe','Rowwn Specialty Coffee','روون قهوة مختصة',4.8,116,'0x608465e4bfdc1a4b','Open 24 hours.','مفتوح 24 ساعة.','coffee',24.4203,39.5702],
['cafe','Frame.B','فريم بي',4.8,299,'0x6bffacfcaf37498d','Open 24 hours.','مفتوح 24 ساعة.','coffee',24.4773,39.5820],
['cafe','Cafe Fawah','كافيه فواح',4.8,198,'0x7c96f4bfa3fa27dc','Until 2:30 am.','حتى 2:30 فجراً.','coffee',24.4592,39.6630],
['cafe','Mody Coffee','مودي كوفي',4.8,50,'0x52098d8b51e79720','Until 4 am.','حتى 4 فجراً.','coffee',24.4295,39.5847],
['cafe','Kasrat Bun Cafe','كسرة بن كافيه',4.3,1210,'0xb74d23faa7fd028b','Until 2 am.','حتى 2 فجراً.','coffee',24.4336,39.5892],
['cafe','Liam Specialty Coffee','ليام قهوة مختصة',4.9,35,'0xcab94398cfe820c8','Until 2 am.','حتى 2 فجراً.','coffee',24.4740,39.6564]);
/* when each late café closes, in hours from the start of the day (48 = open 24 hours, 26 = 2:00 am), by Google Maps id */
const LATE = {'24e7acd0acbd5683':48,'4897ee030079cfff':48,'5e809165b694c930':48,'f8e9a4ce00c25fcb':48,'3f97e27b95ad2a87':48,'7d1875a53e51fc12':48,
  '4564c9e7693dea74':48,'6b0b84cd2b26a3b':48,'608465e4bfdc1a4b':48,'6bffacfcaf37498d':48,'613d99f126672409':48,'7c96f4bfa3fa27dc':26.5,
  '52098d8b51e79720':28,'b74d23faa7fd028b':26,'cab94398cfe820c8':26,
  'ac2d277b548c5f5b':48,'2f289bcd8ca5d4aa':48,'1ee0df63c3f30ac0':48,'a8a288732835aea6':48,'e41537e5c6e940d4':48,'7f197aff9e24f2ba':48,
  'fafdfc8e8abef911':48,'f61922d190938567':48,'9ded4922319e6713':26};
/* drink tags for the cafés listed earlier (by Google Maps id); any café without one is tagged coffee */
const CTAG = {'f380db68797c3018':'coffee,tea','20397b2cd25d57e5':'coffee,dessert','2f289bcd8ca5d4aa':'coffee,matcha,dessert','ac2d277b548c5f5b':'coffee,matcha,dessert','a8a288732835aea6':'coffee,tea,dessert',
  '1ee0df63c3f30ac0':'coffee,matcha,tea,dessert','80272fa57ee17af3':'coffee,matcha','c4e66e2d0682153d':'coffee,dessert','2fc5bdb4f10d1452':'coffee,dessert','c913233e33977d76':'coffee,tea,dessert',
  'e96cb7b585eb12e2':'coffee,tea,dessert','6a8e9fef295fc8db':'coffee,matcha,dessert','e93470f1171dab50':'coffee,dessert','f78b33e3d7f27ab5':'coffee,dessert','ca146aaf676ac4e6':'coffee,dessert'};
G.forEach(g => { if (g[0] === 'cafe' && !g[8]) g[8] = CTAG[g[5] && g[5].startsWith('0x') ? g[5].slice(2) : g[5] ? BigInt(g[5]).toString(16) : ''] || 'coffee' });

/* ---------- more restaurants in every neighbourhood (Google Maps, 21 Dec 2026) ----------
   the best rated around each area, at most three of one cuisine per area. [ 'food', English, Arabic, rating, reviews, id, note en, note ar, cuisine, lat, lng ] */
G.push(
/* central */
['food','Sauce Boss','صوص بوس',4.9,3516,'0xba775b7b1d2dcf9f','','','burger',24.4638,39.6111],
['food','Mahmoud Kebab','محمود كباب',4.8,7340,'0xe58e3b631a7df3e5','','','grill',24.4637,39.6108],
['food','Hardee\'s (Teba)','هارديز (طيبة)',4.8,857,'0x94a796604b9e69ac','','','burger',24.4714,39.6108],
['food','Sanabel Al-Madinah','سنابل المدينة',4.7,2936,'0xfee1595e3b9aed69','','','turkish',24.4727,39.612],
['food','Sonargaon Restaurant','مطعم شونارغون',4.7,1089,'0xc3f2f5b00437c799','Bangladeshi.','بنغالي.','pak',24.464,39.6108],
['food','Madina Bites','مدينة بايتس',4.7,906,'0x7e2e3e53c907cb11','','','mixed',24.4612,39.6077],
['food','Darbar Shukran Al-Naema','دربار شكران النعمة',4.6,441,'0x428f55fca46c310','','','pak',24.4609,39.6104],
['food','Usool Al-Mandi','مطاعم ومطابخ أصول المندي',4.8,314,'0x6b252dc6a2ed8107','','','rice',24.4565,39.5881],
['food','Shami Sandwich','الساندوتش الشامي',4.4,3818,'0x5208ed068069e834','Shawarma and more.','شاورما وأكثر.','shawarma',24.4691,39.6313],
['food','Al-Fateera Al-Ailiya','مطعم الفطيرة العائلية',4.6,204,'0x54bfdc6a8be397e7','Pies and pizza.','فطائر وبيتزا.','italian',24.458,39.6126],
['food','Al-Taam Al-Baladi (Yemeni)','مطعم الطعم البلدي (المذاق اليمني سابقاً)',4.4,245,'0x11d1168602583ef7','','','yemeni',24.4579,39.6088],
['food','Sama Balqees','مطعم سما بلقيس للأكلات الشعبية',4.4,219,'0xd8559b81cfc77eaf','Popular home-style dishes.','أكلات شعبية.','saudi',24.4589,39.5876],
['food','City Star Restaurant','مطعم سيتي ستار',4.4,613,'0x36ee5d39c35422dd','','','mixed',24.4724,39.6269],
/* Quba */
['food','Al-Fursan Restaurant','مطاعم ومطابخ الفرسان',4.7,1735,'0x9cc461fef78b6449','','','mixed',24.4438,39.624],
['food','Reef Abu Osaid','ريف أبو أسيد',4.6,6857,'0xd022b5bc9e82e7e2','','','bfast',24.4418,39.6283],
['food','Saraya Ward','مطعم سرايا ورد',4.6,5335,'0x59e533ee11eeda52','','','mixed',24.4423,39.6282],
['food','Glitter Farm','جليتر فارم',4.4,2621,'0x9abafbe6ce3e4cba','','','mixed',24.4423,39.6225],
['food','Crisp and Co.','كرسب آند كو',4.5,341,'0x83f6a35ac6510781','','','burger',24.4461,39.6207],
['food','Old But Gold (Quba)','أولد بت قولد (مقصد قباء)',4.4,608,'0x71a4edf2e0421315','','','burger',24.4371,39.6162],
['food','Fawwal Mahfouz','فوال محفوظ',4.4,161,'0x46adc5f17a956581','','','bfast',24.4502,39.6029],
['food','Burger Com','برجر كم',4.3,161,'0xa0ee513031949fe9','','','burger',24.4493,39.621],
['food','Bakran Mandi (Al-Awali)','مطبخ بكران (العوالي)',4.3,3238,'0xe85c51dd1e5a4a94','','','rice',24.4477,39.6255],
['food','Fatayer Al-Turki','فطائر التركي',4.2,3003,'0x5f1b15b8ff6b3358','','','turkish',24.453,39.615],
/* Al-Awali & south-east */
['food','Chill Chill','تشيل تشيل',4.8,10713,'0x911624f28e27c81c','','','burger',24.4246,39.6363],
['food','Else','إلس',4.7,9493,'0x4718dbe1969d6128','','','mixed',24.4364,39.6592],
['food','Abu Osaid','مطعم أبو أسيد',4.6,6759,'0x16e5a5de4dd831e6','','','bfast',24.4277,39.6486],
['food','Bunz Up','بنز أب',4.7,598,'0x9898d64f986c6789','','','burger',24.4276,39.6612],
['food','Char Burger','تشار برجر',4.9,170,'0xd70e6bf9cb92d5a4','','','burger',24.4348,39.6547],
['food','White Ribbon','الربطة البيضاء',4.5,965,'0xb6620d0f7021ccff','','','mixed',24.44,39.6368],
['food','Habkat Al-Mandi','مطعم حبكة المندي',4.5,379,'0x369ad8114d792972','','','rice',24.4362,39.6751],
['food','Calamary','كالاماري',4.4,431,'0x5c763481e79450f','','','sea',24.4326,39.6331],
['food','Al-Diwan Al-Yemeni','مطعم الديوان اليمني',4.3,1150,'0xa3f886002415da2a','','','yemeni',24.4498,39.662],
['food','Samandar Al-Bahr','سمندر البحر مأكولات بحرية',4.3,715,'0x31514d5eb818fd45','','','sea',24.4471,39.6739],
['food','Hilmi Kebab (Al-Badrani)','حلمي كباب وشاورما (البدراني)',4.3,1354,'0xee106d75ef4f4cf7','','','grill',24.4412,39.6666],
['food','Mild','مايلد',4.3,1745,'0x8d7d9f83c3322400','','','mixed',24.4234,39.638],
['food','Qasim Restaurant (Ring Road)','مطعم قاسم (الدائري)',4.3,1331,'0x9c08a15b40369782','','','bfast',24.4281,39.6491],
['food','Chop & Wok','تشوب آند ووك',4.2,411,'0xf7b0c7c414b7168b','','','chinese',24.4317,39.6575],
['food','Bread & Shrimp','خبزة وجمبري',4.2,431,'0x600859b03efb1043','','','sea',24.446,39.6691],
['food','Blanca Pizzeria','بلانكا بيتزيريا',4.2,708,'0x4dad1a1b247346a3','','','italian',24.4275,39.6502],
/* Al-Aziziyah & south */
['food','Chef Eyad','مطعم الشيف إياد',4.6,2292,'0xd680118a02e271d1','','','mixed',24.4261,39.6004],
['food','Fairouz Al-Sham','فيروز الشام',4.8,459,'0x855a11934c949471','','','levant',24.4307,39.5825],
['food','Naham','نهم',4.7,688,'0x47d61a5df820931a','','','turkish',24.4252,39.5868],
['food','Hawaif Pizza Napoli','حوايف بيتزا نابولي',4.9,314,'0xea2963603677da7b','','','italian',24.427,39.5855],
['food','Mashwa Shaker','مشوى شاكر',4.8,406,'0x3380052036c997a8','','','shawarma',24.4255,39.5978],
['food','Camel Burger (Al-Hijrah)','برجر الجمل (الهجرة)',4.7,564,'0xe2596270406049cf','Food truck.','عربة طعام.','burger',24.4157,39.6004],
['food','Hippo (Al-Hijrah)','هيبو (الهجرة)',4.6,1151,'0x14172dbb9d6cb55','Sandwiches.','ساندويتشات.','burger',24.4243,39.5915],
['food','Mutabbaq Nubalaa Saba','مطبق نبلاء سبأ',4.9,244,'0x61027f932bfd1438','','','bfast',24.4192,39.6],
['food','Al-Kadi Restaurants','مطابخ ومطاعم الكادي',4.5,1616,'0x92af1f738acee62d','','','mixed',24.4158,39.5892],
['food','Daraj Al-Yasmeen','مطعم درج الياسمين',4.5,1551,'0xf8a7d92dff65a29c','','','shawarma',24.4242,39.5908],
['food','Shuaib (Shuran)','شعيب (شوران)',4.5,822,'0xc354794145e82f44','','','bfast',24.3861,39.6154],
['food','Hamam Al-Chef','حمام الشيف',4.5,451,'0x704dd5af2c8b7fc9','Stuffed pigeon.','حمام محشي.','egypt',24.4274,39.606],
['food','Daim Zaki','دايم زاكي',4.5,372,'0x112865f8e80e1cb3','','','shawarma',24.418,39.5998],
['food','Shrimp Zone','منطقة الجمبري',4.4,2341,'0xf570961aab7360bc','','','sea',24.4262,39.5958],
['food','Sea More','مطعم سي مور',4.4,2020,'0x6c3a8214f70ff845','','','sea',24.4265,39.5954],
['food','Fatayer Mashawi Turki','فطائر مشويات تركي',4.4,650,'0x9b74dd99b5be0e9','','','turkish',24.4341,39.5922],
/* Uhud */
['food','Ghazi Foods','غازي فودز',4.6,308,'0xc0668df2b1348bf8','Pakistani.','باكستاني.','pak',24.4929,39.6118],
['food','Maple Broast','مابل بروست',4.6,262,'0xee5176bbff0a969a','','','burger',24.4909,39.6095],
['food','Biriyani Spot (Kerala)','بيرياني سبوت (كيرلا)',4.4,351,'0x5582a5ea4518d91','','','pak',24.4877,39.6095],
['food','Alishaan (Indian & Chinese)','مطعم عالي شان للمأكولات الهندية والصينية',4.3,500,'0x5044da4c75af7b27','','','pak',24.4889,39.603],
['food','Medina Asia Restaurant','مطعم المدينة الآسيوي',4.3,365,'0x573a6a54d4112ca7','','','chinese',24.5061,39.6105],
['food','Shinwari Restaurant','مطعم شنواري الباكستاني',4.3,1512,'0x6303c27dd2460ed2','Pakistani kebab.','كباب باكستاني.','pak',24.4905,39.6119],
['food','Uhud Yemeni & Hijazi Food','مطعم أحد للأكلات الشعبية اليمنية والحجازية',4.2,165,'0xe5fe4a663461dc75','','','yemeni',24.5061,39.6112],
['food','Karachi Spice','مطعم كراتشي سبايس',4.2,2215,'0x5ee4d0d1238539c1','','','pak',24.4904,39.6094],
/* Qiblatayn & Sultanah */
['food','Chill Chill (Sultanah)','تشيل تشيل (سلطانة)',4.9,5376,'0xdb60b7aedeff096c','','','burger',24.4815,39.5698],
['food','Pino Casual','بينو كاجول',4.8,2622,'0xbda79c707beb74ae','','','italian',24.4847,39.5733],
['food','Cairo Restaurant (Sultanah)','مطعم كايرو (سلطانة)',4.9,806,'0x10a9d3e393e1b84','','','egypt',24.481,39.5945],
['food','Pertutti','بيرتوتي',4.9,734,'0x7a11efbcdf28d55a','','','italian',24.462,39.53],
['food','Kaboun','كابون',4.7,2010,'0x46b9ba8676ce3c3a','','','mixed',24.4938,39.5828],
['food','Baytoti (west)','بيتوتي (الغرب)',4.7,1971,'0x315acb9a0ef88f84','','','mixed',24.4587,39.5448],
['food','Giants','مطعم العملاق',4.8,631,'0x7b8de1db4b98c9ba','','','burger',24.4893,39.5831],
['food','Green Ribbon','الربطة الخضراء',4.6,1474,'0x4638e053ca2160c1','','','mixed',24.482,39.5994],
['food','Old Chopped Cheese','أولد تشوبد تشيز',4.8,369,'0x4dcf7b9d35e2a0f4','','','burger',24.4871,39.576],
['food','Tamaz (Al-Salam)','مطعم تماز (السلام)',4.6,895,'0x58803c94fbc14666','','','bfast',24.4704,39.5607],
['food','Suhool Al-Sham','سهول الشام للأكلات الشامية',4.8,262,'0xca2e2bc63cfd39f3','','','levant',24.4866,39.6001],
['food','Chop and Co','تشوب آند كو',4.5,1225,'0xd51c3eb158408ff','','','mixed',24.4858,39.5777],
['food','Talin','تالين',4.7,209,'0x76497d3cba354d40','','','mixed',24.4867,39.5803],
['food','Karkar','مطعم كركر',4.5,693,'0x8131ef0a738e1564','','','shawarma',24.4919,39.5761],
['food','Shawarma Layla (Sultanah)','شاورما ليلى (سلطانة)',4.5,589,'0xae2d950ca1b5dd8','','','shawarma',24.4861,39.5802],
['food','Fatayer Antakya','فطاير انطاكية التركية',4.6,255,'0x70115dea9e98f322','','','turkish',24.4867,39.5998],
['food','Falafel Dumyat','مطعم فلفلة دمياط للأكلات المصرية',4.4,646,'0x48c14536568a364','','','egypt',24.4875,39.5998],
/* north-west (Al Noor Mall area) */
['food','Sarh Saba (north)','صرح سبأ (الشمال)',4.9,879,'0xb8cf95a8110e610d','','','yemeni',24.4959,39.5953],
['food','Hilmi Kebab (Al-Azhari)','حلمي كباب وشاورما (الأزهري)',4.8,1214,'0xd2243ddae6fb568c','','','grill',24.4963,39.5852],
['food','Kebab Al-Shamal','مطعم كباب الشمال',4.5,832,'0x714b48bde613049','','','grill',24.4922,39.5923],
['food','The End','ذا إند',4.6,339,'0xf649e73aaf64db05','','','burger',24.4921,39.5889],
['food','Shawarma Salah','شاورما صلاح',4.4,473,'0xa8ca46de07440e74','','','shawarma',24.4938,39.5932],
['food','Asalat Dimashq','مطعم أصالة دمشق',4.3,589,'0x10922f4b1869ed39','','','levant',24.4912,39.5916],
['food','Bigga Burger','بيغا برجر',4.2,214,'0x3598f50f43e6eab3','','','burger',24.4975,39.585],
['food','Fairouz Turkish Restaurant','مطعم فيروز التركي',4.2,309,'0x9ed456e2184c7081','','','turkish',24.4943,39.5856],
['food','Beit Ward','بيت ورد',4.2,3073,'0x54c8f43001cc6c58','','','mixed',24.4936,39.5952],
/* east (Al Rashid Mall area) */
['food','Sarh Saba (east)','صرح سبأ (الشرق)',4.9,1570,'0xe4eb3d0098e208b1','','','yemeni',24.4882,39.6488],
['food','Chomp Burger','تشومب برجر',4.7,2927,'0xd8d1464a029ffee8','','','burger',24.4851,39.6505],
['food','Shuaib (Al-Uraidh)','شعيب (العريض)',4.6,3493,'0x87cfc0c3b61b0fb3','','','bfast',24.4785,39.6506],
['food','Al-Chef','الشيف',4.7,831,'0x8b4270c84a579a1','','','shawarma',24.4778,39.6494],
['food','Tamaz (Ring Road)','مطعم تماز (الدائري)',4.5,5091,'0x88e608e1fd43a01','','','bfast',24.4758,39.6578],
['food','Hashi Barri (Al-Rabwah)','حاشي بري (الربوة)',4.6,573,'0x12c3c97641bb7afb','Camel meat.','لحم حاشي.','rice',24.4739,39.6477],
['food','Felfelat Al-Zaitoon','مطعم فلفلة الزيتون',4.7,190,'0x6fc8f27a44980af5','','','mixed',24.4773,39.6358],
['food','Baytoti (east)','بيتوتي (الشرق)',4.4,4688,'0xd4c099ec02a7733a','','','mixed',24.4754,39.6602],
['food','Maasoob Al-Gharbia','معصوب الغربية',4.4,1797,'0x4ed12c303e3c0a76','Masoub and Hijazi breakfast.','معصوب وفطور حجازي.','saudi',24.4889,39.6611],
['food','Rihat Al-Sham','ريحة الشام',4.5,214,'0x3b319d9d042aab65','','','levant',24.4812,39.6336],
['food','Lulu\'at Taibah Fish','أسماك لؤلؤة طيبة',4.5,176,'0xedaeb7bfc97c6081','','','sea',24.4766,39.6433],
['food','General Shawarma','جينيرال شاورما',4.4,274,'0xe51509e60552f73f','','','shawarma',24.4902,39.6657],
['food','Hummus & Kebab','مطعم حمص وكباب',4.3,227,'0x1178589bb6bf5e08','','','grill',24.4663,39.6364],
['food','Shawarma Owedah','شاورما عويضة',4.3,1260,'0xc30485d485dc1b55','','','shawarma',24.4877,39.6356],
['food','Mathaq Mandi Al-Markh','مطعم مذاق مندي المرخ',4.2,153,'0x86c42e1cff440a73','','','rice',24.5007,39.6452],
['food','The Soft Meat','ذا سوفت ميت',4.2,376,'0x7944e5ab54af9fef','','','burger',24.4776,39.6477]);

/* ---------- more cafés in every neighbourhood (Google Maps, 21 Dec 2026) ----------
   the best rated around each area; drink tags from the name and category, and for the busier ones the drinks their reviews mention most */
G.push(
/* central */
['cafe','City Star Juice','عصائر سيتي ستار',4.5,1000,'0x15153ed56179ebf8','','','juice',24.4585,39.6125],
['cafe','Saweeg (Prophetic talbinah)','سويق - التلبينة النبوية',4.9,96,'0x64a71e92c38de423','Talbinah, the barley drink of the Sunnah.','التلبينة النبوية.','coffee,dessert',24.4675,39.6033],
['cafe','Old Madinah Rose','أولد مدينة روز',4.9,85,'0x8ab6d74336be73f','','','dessert',24.4738,39.6084],
['cafe','Ghara\'ib Al-Aseer','غرائب العصير',4.8,95,'0x622f1fd988c338bf','','','juice',24.4576,39.6092],
['cafe','Labinah Prophetic Talbinah','تلبينة نبوية - لَبِنة',4.8,78,'0x386d83837b62658','','','dessert',24.4719,39.6138],
['cafe','Sierra Juices','سيرا جوس',4.7,73,'0xdb9debe31880b1b8','','','juice',24.4652,39.5982],
['cafe','Ahla G Juices','عصائر أحلى جي',4.5,119,'0xb1d93b8222eb3493','','','juice',24.4702,39.5937],
['cafe','Gelato Divino (As Safiyyah)','جيلاتو ديفينو (حديقة الصافية)',4.5,80,'0xd6504b06c370e5a4','Inside As Safiyyah Museum & Park.','داخل حديقة ومتحف الصافية.','dessert',24.4639,39.6109],
['cafe','Rate Cafe (Al-Hayy)','ريت كافيه (الحي)',4.4,178,'0x246ed6244b81d5ca','','','coffee',24.4576,39.6022],
['cafe','Nadim\'s Cafe','مقهى نديم',4.7,35,'0xb850c984d74747e4','','','coffee',24.4695,39.6042],
['cafe','Al Asema Ice Cream','آيس كريم العاصمة',4.6,32,'0xb9837ef03dbb54c5','','','dessert',24.4724,39.6125],
['cafe','Samdo Juice (Al-Bahr)','عصير صمدو (حي البحر)',4.4,50,'0x40ddbd20cd531a85','','','juice',24.455,39.6143],
/* Quba */
['cafe','Saweeg (Quba)','سويق (قباء)',4.9,329,'0x73064c94fed02c06','Talbinah, the barley drink of the Sunnah.','التلبينة النبوية.','coffee,dessert',24.4369,39.6159],
['cafe','Leet (Quba)','ليت (قباء)',4.6,1009,'0x6fa6cf918266f3ca','','','coffee,matcha,dessert',24.436,39.618],
['cafe','Golden Roof Specialty Coffee','قولدن روف قهوة مختصة',4.8,59,'0xaa2a6f0496059bdc','','','coffee',24.4515,39.6009],
['cafe','Barshoumi Juices','عصائر برشومي',4.5,153,'0x400eb31004e3c41e','','','juice',24.4519,39.6],
['cafe','Nuna Ice Cream','نونه آيس كريم',4.7,62,'0xbeb71235d96eb982','','','dessert',24.45,39.6124],
['cafe','Kayan Juices (Quba)','عصائر كيان (قباء)',4.3,46,'0xcc8bdff03c8431d6','','','juice',24.4521,39.6116],
['cafe','Khaltat Toot Juices','عصائر خلطة توت',4.2,98,'0x3c81faba4bdb836a','','','juice',24.4544,39.6146],
/* Al-Awali & south-east */
['cafe','ipo','إيبو',4.8,836,'0x8ea562ea6b2b4f61','Cheese mille-feuille and hot chocolate.','ميلفاي بالجبن وشوكولاتة ساخنة.','coffee,matcha,tea,dessert',24.4395,39.6639],
['cafe','Shai Sab\'a Specialty Tea','شاي سبعة - شاي مختص',4.9,390,'0x38aa9631d722350','','','tea',24.3918,39.6516],
['cafe','44x Coffee (Mahzur)','فورتي فور اكس (مهزور)',4.7,673,'0xd8a8977a8b9c716d','','','coffee,matcha',24.4399,39.6628],
['cafe','Two Cups','مقهى تو كبز',4.8,397,'0x1274eb829bbf2601','Known for matcha and Madini rose matcha.','معروف بالماتشا وماتشا الورد المديني.','coffee,matcha,tea',24.4215,39.6435],
['cafe','Thawani Cafe','ثواني كافيه',5,183,'0xfd533a7d3dcead9','','','coffee',24.4392,39.6704],
['cafe','Paia','بايا',4.7,272,'0x91ea2449f3a04768','','','coffee',24.4461,39.6693],
['cafe','Divan Coffee','دِفان كوفي',4.6,273,'0x237955a4cfd9b017','','','coffee',24.4426,39.6421],
['cafe','Wahhaj','وهّاج',4.8,96,'0xc1104651f07cbefe','','','coffee',24.4391,39.671],
['cafe','Ice Cream Bar','آيسكريم بار',4.3,158,'0xf4ce1eb122cdd919','','','dessert',24.4315,39.6534],
['cafe','Clue Bakery','كلو بيكري',4.3,1482,'0xde43fb4f1e141976','','','coffee,matcha,dessert',24.4362,39.6537],
/* Al-Aziziyah & south */
['cafe','Waqqad Tea (Al-Hijrah walk)','شاي وقاد (ممشى الهجرة)',4.9,3582,'0xd9e764c8f76f24f8','','','tea,karak',24.4245,39.5979],
['cafe','Arayesi Al-Mansouri','عرايسي المنصوري (ممشى الهجرة)',4.9,466,'0x251a2d787c5b7e11','','','juice',24.4267,39.5982],
['cafe','B Laban','بلبن',4.6,11013,'0xb2c87da1ab179dc5','Egyptian milk desserts.','حلويات الحليب المصرية.','dessert',24.4265,39.5972],
['cafe','Nomz','نومز',4.8,450,'0x6c8e76509c85b25f','Cookies and ice-cream cookies.','كوكيز وكوكيز بالآيس كريم.','coffee,matcha,dessert',24.4124,39.6289],
['cafe','36ml Coffee','ستة وثلاثين مل كوفي',4.7,439,'0x9e838eb1e606def4','','','coffee,matcha,dessert',24.4304,39.5854],
['cafe','Earth Art','إيرث آرت',4.6,515,'0xd86404e4ef1893df','Matcha specialists: over 300 reviews mention it.','متخصص في الماتشا.','matcha,coffee',24.4124,39.6288],
['cafe','Signature Juices','سيجنتشر للعصائر',4.5,1083,'0x381800e9cab46149','','','juice',24.4263,39.6009],
['cafe','Testina','تستينا',4.9,126,'0xa389cea22fa530c1','','','dessert',24.4076,39.5971],
['cafe','Oxygen Juice','عصير أوكسجين',4.8,146,'0xe8460aa49a467520','','','juice',24.4293,39.584],
['cafe','Sagh Cup','صاغ كب',4.8,143,'0x56a6a8bc362471ba','','','coffee',24.43,39.589],
['cafe','Gram Specialty','جرام مختص',4.9,111,'0xd0b6960176a7be85','','','coffee',24.4154,39.6002],
['cafe','24 Cafe','24 كافيه',4.5,434,'0x24e7acd0acbd5683','','','coffee',24.4106,39.588],
/* Uhud */
['cafe','Shahi Madna','شاهي مدنا',4.7,204,'0x3eb8a820fa08b3e9','','','tea',24.5141,39.6145],
['cafe','Tsukino','تسوكينو',5,67,'0x62f0c38f89bd7e01','','','coffee,matcha',24.4909,39.6221],
['cafe','Shai Al-Mazaj (Al-Kuwaitiyah)','شاي المزاج (الكويتية)',4.8,45,'0xdb0218468711fa4b','','','tea',24.4917,39.6253],
['cafe','Alwan Al-Thalj','ألوان الثلج',4.5,42,'0x3e02a8c7cc252b59','','','dessert',24.5025,39.6125],
['cafe','Faseel Cafe','مقهى فسيل',4.2,642,'0xa17c3acd9f67f1ec','Has a kids\' play area.','فيه منطقة ألعاب للأطفال.','coffee,tea,dessert',24.4965,39.6029],
/* Qiblatayn & Sultanah */
['cafe','MAZ','ماز',4.7,1462,'0x6d51a2c2d6fde589','Kunafa and cheesecake.','كنافة وتشيز كيك.','coffee,dessert',24.4825,39.5713],
['cafe','Savva','سافا',4.7,823,'0x8c75251d63b13c1','','','coffee,dessert',24.4927,39.5824],
['cafe','Xir Cafe','مقهى إكسير',4.7,787,'0xeb28a4cc4b29d8a3','','','coffee,dessert',24.4884,39.5723],
['cafe','Everly Bakery','إيفرلي بيكري',4.6,828,'0x57f1b1b6c646a417','','','coffee,dessert',24.4865,39.5773],
['cafe','Tim Hortons (Petromin Al-Salam)','تيم هورتنز (بترومين السلام)',4.8,292,'0x5653b4fbfc481378','','','coffee',24.4679,39.5716],
['cafe','Coffematics (Sultanah)','كوفيماتكس (سلطانة)',4.5,2775,'0x54630f7d402348fe','','','coffee,matcha,dessert',24.4883,39.5698],
['cafe','SO!','سو!',4.6,488,'0x429467810696b230','','','coffee,matcha,dessert',24.4851,39.5747],
['cafe','Los Cafe','لوس كوفي',4.6,352,'0xa402be4c4d4880a0','','','coffee',24.4839,39.5732],
['cafe','Coffematics (Al-Aqiq)','كوفيماتكس (العقيق)',4.6,336,'0x50a5b49d6f5b72ce','','','coffee',24.4867,39.5881],
['cafe','Shahi Fakher','شاهي فاخر',4.8,118,'0x72b75ced810eec97','','','tea',24.4608,39.5446],
['cafe','Mood Lab (Al-Aqiq)','مود لاب (العقيق)',4.4,1468,'0x3155b642bd7e6f6c','Waffles.','وافل.','coffee,dessert',24.4885,39.5699],
['cafe','Altin Tuy','آلتن توي',4.6,149,'0x9b91d99fcf3ff3f0','','','coffee',24.4901,39.581],
/* north-west (Al Noor Mall area) */
['cafe','44x Coffee (Al-Orouba)','فورتي فور اكس (العروبة)',4.7,1881,'0x2a5e766d2777e6de','','','coffee,dessert',24.4938,39.5926],
['cafe','Suhaib Cafe (Al-Orouba Boulevard)','صهيب كافيه (بوليفارد العروبة)',4.7,816,'0xe48a969f8aaa9cbe','','','coffee,matcha,tea,dessert',24.4939,39.596],
['cafe','Assin (north)','آسن (الشمال)',4.8,380,'0xc44c3abc6acd77bd','','','coffee',24.5128,39.5854],
['cafe','ROLT','رولت',4.7,485,'0x955591b8555a378e','Donuts.','دونات.','coffee,dessert',24.4939,39.5927],
['cafe','Fren Bakery','فرين بيكري',4.6,671,'0x1fe9f1838feaf9c3','Pastries and pies.','معجنات وفطائر.','coffee,dessert',24.4931,39.5935],
['cafe','Decaf Coffee','ديكاف كوفي',4.5,889,'0x962811fedee298fd','','','coffee',24.5122,39.5864],
['cafe','Dave Cafe (north)','ديڤ كافيه (الشمال)',4.7,223,'0x1423725ba1efde35','','','coffee',24.516,39.5723],
['cafe','Ecleel Cafe (north)','كافيه إكليل (الشمال)',4.5,778,'0x77d9aa9dd5684516','Croissants and cakes.','كرواسون وكيك.','coffee,dessert',24.4961,39.5934],
['cafe','Anan Coffee','عنان كافيه',4.9,99,'0x613d99f126672409','','','coffee',24.4996,39.585],
['cafe','Elf Coffee','إلف كوفي',4.6,198,'0x870bc885a3efbef6','','','coffee',24.5129,39.5778],
['cafe','Khazaf Specialty Coffee','خزف - قهوة مختصة',4.8,96,'0x7545f05886d93a61','','','coffee',24.4954,39.5852],
['cafe','Suits Cafe (Al-Azhari)','سوتس كافيه (الأزهري)',4.7,122,'0x96fd2de30f6d3a12','','','coffee,matcha',24.4989,39.5829],
/* east (Al Rashid Mall area) */
['cafe','Booza Afandi','حلويات بوظة أفندي',4.7,933,'0xbb39bf83d846b788','Ice cream and sweets.','بوظة وحلويات.','dessert',24.4851,39.6405],
['cafe','Berwaz Specialty Coffee','برواز - قهوة مختصة',4.9,237,'0x3461e9077e0bcc13','','','coffee',24.4963,39.6524],
['cafe','Faq Cafe & Tools','فاق كافيه',4.8,306,'0x2ee4a9a25d009547','','','coffee',24.4694,39.6637],
['cafe','Sense','سنس',4.7,421,'0xcb0a3821bf6f51d4','','','coffee,matcha,dessert',24.4688,39.6644],
['cafe','SAIV Specialty Coffee','سايف قهوة مختصة',4.8,184,'0x28d32ace13af353d','','','coffee',24.4795,39.6405],
['cafe','ela Roastery (Ring Road)','إلى - محمصة وقهوة مختصة (الدائري)',4.6,381,'0xe87c9ee4224cc5a6','','','coffee,tea,dessert',24.4749,39.6599],
['cafe','Mahkour Tea (Al-Rabwah)','شاي محكور (الربوة)',4.7,193,'0xaa382826ca8f0c03','','','tea',24.4814,39.6525],
['cafe','Abareeq Tea','شاي أباريق',4.5,537,'0x928ca783cab014b4','','','tea',24.4865,39.6632],
['cafe','Dave Cafe (east)','ديڤ كافيه (الشرق)',4.7,129,'0x438fa53e9f87d96d','','','coffee',24.4777,39.6451],
['cafe','Sky WWK','سكاي',4.7,129,'0x66b03ba5fc20414b','','','coffee',24.4901,39.6367],
['cafe','Basim G Juices','باسم جي للعصيرات',4.5,302,'0x3073a4064c4b901d','','','juice',24.4782,39.6412],
['cafe','Veranda Cafe','فارندا كافيه',4.5,291,'0x59d0b467d1a802b2','','','coffee',24.4788,39.6523]);

/* ---------- historic mosques, wells and valleys (from the user's list; Google Maps, 21 Dec 2026) ---------- */
G.push(
['holy','Masjid al-Fash','مسجد الفسح',4.9,996,'0xe73388ab22cc24d3','Small mosque at the foot of Mount Uhud, near the battlefield.','مسجد صغير عند سفح جبل أحد قرب موقع الغزوة.','',24.5100,39.6129],
['holy','Masjid al-Usbah (Masjid an-Nur)','مسجد العصبة (مسجد النور)',4.7,373,'0x80c18be1b8374ee8','Near Quba, where the first emigrants settled; with the Al-Hajeen well.','قرب قباء حيث نزل أوائل المهاجرين، ومعه بئر الهجين.','',24.4309,39.6057],
['holy','Masjid al-Suqya','مسجد السقيا',4.6,106,'0xcfdccb1cadb71179','Small historic mosque beside the Hejaz Railway station, linked to the march to Badr.','مسجد تاريخي صغير بجوار محطة سكة الحجاز، مرتبط بالخروج إلى بدر.','',24.4608,39.6001],
['history','Bir al-Khatam (Well of Aris)','بئر الخاتم (بئر أريس)',4.8,605,'0x8c14a8a81f07bd3e','Near Quba Mosque; the well where the Prophet\'s ﷺ ring fell from Uthman\'s hand.','قرب مسجد قباء، وفيها سقط خاتم النبي ﷺ من يد عثمان رضي الله عنه.','',24.4389,39.6166],
['history','Well of Salman al-Farsi (Bir al-Faqir)','بئر الفقير (بئر سلمان الفارسي)',4.7,1014,'0xa1d3baf584cce47e','In the garden where Salman al-Farsi planted the palms that freed him.','في البستان الذي غرس فيه سلمان الفارسي النخل ليعتق نفسه.','',24.4446,39.6326],
['history','Bir al-Ihn','بئر العهن',4.6,541,'0x6e20d27331d59714','Historic well in Al-Awali (Al-Yusayrah).','بئر تاريخية في العوالي (اليسيرة).','',24.4380,39.6296],
['history','Bustan al-Mustazil & Idhq Well','بستان المستظل وبئر عذق',4.4,3649,'0x6c031c507a2896c6','Historic garden and well near Quba.','بستان وبئر تاريخيان قرب قباء.','',24.4386,39.6158],
['farm','Al Marbad Farm','مزرعة المربد',4.3,5142,'0x7681710d6ecf85f5','Palm farm in Al-Awali: date tasting, a shop and family seating.','مزرعة نخيل في العوالي: تذوق التمور ومتجر وجلسات عائلية.','',24.4418,39.6285],
['nature','Jabal Ayr','جبل عير',4.2,745,'0xfb69ba97ba78f6b2','The mountain marking the southern boundary of Madinah\'s sanctuary (haram), south of the city.','الجبل الذي يحد حرم المدينة من الجنوب، جنوب المدينة.','',24.4120,39.5659],
['nature','Wadi Buthan','وادي بطحان',0,0,'0x2b70a6aa86af87f6','One of Madinah\'s valleys, mentioned in hadith; runs through the south of the city.','من أودية المدينة الوارد ذكرها في الحديث، ويمر بجنوب المدينة.','',24.4108,39.6402],
['trip','Bir al-Rawha','بئر الروحاء',0,0,'0x654fab888f56fd40','About 70 km south-west on the old road to Makkah and Badr.','على بعد 70 كم تقريباً جنوب غرب المدينة، على الطريق القديم إلى مكة وبدر.','',24.0746,39.1674]);

/* ---------- more places in every neighbourhood (Google Maps, 21 Dec 2026) ---------- */
G.push(
/* holy and historic */
['holy','Masjid al-Manaratayn','مسجد المنارتين',4.6,1492,'0x468b8bca75326f3','Historic mosque with two minarets, west of the Haram.','مسجد تاريخي بمنارتين، غرب الحرم.','',24.4554,39.5935],
['holy','Masjid Bani Haram','مسجد بني حرام',4.7,364,'0x924f98d4755089c8','Historic mosque below Jabal Sal\', near the Cave of Bani Haram.','مسجد تاريخي أسفل جبل سلع، قرب كهف بني حرام.','',24.4732,39.5972],
['holy','Masjid Bani Anif','مسجد بني أنيف',4.9,884,'0xfaa1b1381edcb717','Small restored mosque near Quba, where the Prophet ﷺ is said to have prayed.','مسجد صغير مرمم قرب قباء، يُروى أن النبي ﷺ صلى فيه.','',24.4357,39.6155],
['holy','Masjid al-Musabbih','مسجد المصبح',4.8,562,'0x80fa43a81be38366','Small historic mosque near Quba.','مسجد تاريخي صغير قرب قباء.','',24.4358,39.6154],
['holy','Masjid & Mashrabat Umm Ibrahim','مسجد ومشربة أم إبراهيم',4.5,96,'0x7a498589dadf539d','In Al-Awali, at the garden house of Mariyah, mother of the Prophet\'s ﷺ son Ibrahim.','في العوالي، موضع بيت مارية أم إبراهيم ابن النبي ﷺ.','',24.4519,39.6327],
['holy','Masjid Bani Qurayzah','مسجد بني قريظة',4.6,9,'0xb65ecc57b6d38d8e','Mosque on the site of the Banu Qurayzah campaign, in the east of Al-Awali.','مسجد في موضع غزوة بني قريظة، شرق العوالي.','',24.4457,39.6376],
['holy','Bilal ibn Rabah Mosque','مسجد بلال بن رباح',4.5,20843,'0x2334febc04b314e6','Large mosque from the 1970s named after the Prophet\'s ﷺ muezzin, south of the Haram on the way to Quba; open 24 hours, next to a shopping centre.','مسجد كبير من السبعينيات يحمل اسم مؤذن النبي ﷺ، جنوب الحرم على الطريق إلى قباء؛ مفتوح طوال اليوم وبجانبه مركز تجاري.','',24.4617,39.6120],
['holy','Masjid Abu Dharr (as-Sajdah)','مسجد أبي ذر (السجدة)',4.7,254,'0xd3bf767a0ae17c6c','Historic mosque north of the Haram, where the Prophet ﷺ is said to have made a long prostration.','مسجد تاريخي شمال الحرم، يُروى أن النبي ﷺ أطال فيه السجود.','',24.4757,39.6146],
['history','Battlefield of Uhud','ساحة معركة أحد',4.9,454,'0x3d0cfd3eca41a1e5','The open ground below Archers\' Hill where the battle was fought.','الساحة أسفل جبل الرماة حيث دارت المعركة.','',24.5026,39.6110],
['history','Uhud Mountain Cave','كهف جبل أحد',4.8,1780,'0x7ea1f364b40d40cd','The cave on Mount Uhud linked to the battle; a steep climb.','الكهف في جبل أحد المرتبط بالغزوة؛ الصعود إليه شديد.','',24.5117,39.6130],
['history','Bani Waqif Fort','حصن بني واقف',4.6,1544,'0xe14e0bba7c4d3c16','Restored fortified tower near Quba.','حصن (أطم) مرمم قرب قباء.','',24.4360,39.6199],
['history','Bir al-Hujaym','بئر الهجيم',4.7,564,'0x1f1ac05f4c8597a','Historic well beside Masjid al-Usbah.','بئر تاريخية بجوار مسجد العصبة.','',24.4306,39.6060],
['history','Utum Sirar (fort tower)','أطم صرار',4.4,55,'0x2e38aef68284a2fb','Ruins of an old fortified tower in the east of the city.','بقايا أطم (حصن) قديم في شرق المدينة.','',24.4867,39.6453],
['history','Haram boundary marker (north)','علامة حدود الحرم (الشمال)',4.7,118,'0xf86ece5eb5691701','Marker of the northern boundary of Madinah\'s sanctuary (haram).','علامة الحد الشمالي لحرم المدينة.','',24.5309,39.5745],
/* museums */
['museum','Calligraphy Museum (Prince Mohammed bin Salman Center)','متحف مركز الأمير محمد بن سلمان العالمي للخط العربي',5,306,'0x72ac038707306b56','Arabic calligraphy museum beside the Hejaz Railway station.','متحف للخط العربي بجوار محطة سكة الحجاز.','',24.4632,39.6016],
['museum','Madinah Museum','متحف المدينة',4.5,278,'0x385c28de646b42f6','History of Madinah, inside the Hejaz Railway station.','تاريخ المدينة المنورة، داخل محطة سكة الحجاز.','',24.4619,39.6010],
['museum','Abu Bakr Al-Amoudi Museum','متحف أبوبكر العمودي',4.9,1541,'0xf5c032e085a7a97c','Private heritage collection of old Madinah life, on the way to Uhud.','مجموعة تراثية خاصة عن الحياة في المدينة قديماً، على طريق أحد.','',24.4934,39.6107],
['museum','Milaf Oasis','واحة ميلاف',4.6,1220,'0x4269922f17626408','Heritage and date-culture centre near Quba.','مركز تراثي عن النخيل والتمور قرب قباء.','',24.4361,39.6178],
['museum','Madina Arts Center','مركز المدينة للفنون',4.4,335,'0xa0e2e6a2def2e4a8','Art gallery and exhibitions near King Fahd Park.','معارض فنية قرب حديقة الملك فهد.','',24.4162,39.6097],
/* walks and landmarks */
['walk','Maqsid Quba','مقصد قباء',4.7,2800,'0x9afeff72a1751759','Landscaped plaza and fountain beside Quba Mosque.','ساحة مُنسّقة ونافورة بجوار مسجد قباء.','',24.4372,39.6167],
['walk','Darb al-Sunnah Walk','ممشى درب السنة',4.8,243,'0x32ab4768813bb047','The walking path between Quba Mosque and the Haram starts here.','بداية ممشى درب السنة بين مسجد قباء والحرم.','',24.4399,39.6157],
['walk','Al-Hijrah Walkway','ممشى الهجرة',4.4,13185,'0xda7451549a0a8d3a','Long walkway on the Hijrah road, with cafés along it.','ممشى طويل على طريق الهجرة، تحيط به المقاهي.','',24.4260,39.5971],
['walk','King Fahd Central Park Walkway','ممشى حديقة الملك فهد المركزية',4.5,924,'0x222a60d60c35cb81','','','',24.4236,39.6030],
['walk','Al-Qaswa Walkway','ممشى القصواء',4.5,2142,'0xff207727cefeeb4f','','','',24.4267,39.5859],
['walk','Wadi al-Aqiq Walkway','ممشى وادي العقيق',4.6,1128,'0x5c4eb129e9b1e097','Walkway along the valley near Qiblatayn.','ممشى على ضفاف الوادي قرب القبلتين.','',24.4826,39.5671],
['walk','Al-Hudoo Walkway','ممشى الهدوء',4.6,45,'0x98273ab7b74ff8aa','Quiet neighbourhood walkway north of Uhud.','ممشى هادئ شمال أحد.','',24.5143,39.5900],
['walk','Quba Clock Tower','برج الساعة (قباء)',4.6,199,'0x952e88dea5bdc00a','Landmark on Quba Road.','معلم على طريق قباء.','',24.4619,39.6074],
['nature','Jabal Sal\'','جبل سلع',4.7,165,'0x7671344d43b6b37b','The mountain beside the Trench; a short climb with city views.','الجبل المجاور للخندق؛ صعود قصير وإطلالة على المدينة.','',24.4754,39.5990],
['nature','Al-Awsiya Bird Sanctuary','محمية الأوسية للطيور',4.1,528,'0x8ac3ea686c968bab','Palm garden with birds in Al-Awali.','بستان نخيل فيه طيور في العوالي.','',24.4417,39.6289],
/* parks and family fun */
['family','Reef Al Bustan Park','منتزه ريف البستان',4.2,7046,'0x713ab2bdfbf4fe49','Large family park with games and seating.','منتزه عائلي كبير فيه ألعاب وجلسات.','',24.4964,39.6030],
['family','Aryaf Taibah Park','متنزه أرياف طيبة',4.1,2820,'0x2d6ed25d2dcac94c','Farm-style family park.','منتزه عائلي بطابع ريفي.','',24.5018,39.5961],
['family','Al Khalidiyyah Park','حديقة حي الخالدية',4.1,4682,'0x9126e154fc91b581','','','',24.4550,39.6617],
['family','Al Qaswa Garden','حديقة القصواء',4.4,503,'0xa927a4d73ed29c98','','','',24.4258,39.5847],
['family','Hilwa Garden','حديقة حلوة',4.6,303,'0x57ad0a839b438fb8','','','',24.4328,39.6278],
['family','Volcanic Park','الحديقة البركانية',4.3,159,'0xf0566aa793b7469','Park among black volcanic rocks.','حديقة بين الصخور البركانية السوداء.','',24.4301,39.6604],
['family','Al Anabis Park','منتزه العنابس',4.1,236,'0x4bfa387603831c19','','','',24.4775,39.5844],
['family','Al Hammad Garden','حديقة الحماد',4.1,132,'0x4b670c5a3da0f2f8','','','',24.4928,39.5835],
['family','Al Jazeera Park','حديقة الجزيرة',4.1,103,'0xe482c9ede56461be','','','',24.4660,39.5959],
['family','Uhud Park','حديقة أحد',4.8,33,'0x2fda4771ee60ae69','Small park facing Mount Uhud.','حديقة صغيرة مقابل جبل أحد.','',24.5026,39.6141],
['family','Quba Children\'s Water Playground','ملعب قباء المائي للأطفال',4.3,473,'0xfe463c0c7777743c','Splash fountains for children.','نوافير مائية لعب للأطفال.','',24.4615,39.6076],
['family','Sparky\'s (Al Rashid Mega Mall)','سباركيز (الراشد ميغا مول)',4.5,623,'0xccb8d047fe6ed6a','Indoor rides and games.','ألعاب وملاهي داخلية.','',24.4877,39.6497],
['family','Sparky\'s (south-west)','سباركيز (جنوب غرب)',4.5,504,'0x6d1a8dca87f8c93a','Indoor rides and games.','ألعاب وملاهي داخلية.','',24.4274,39.5849],
['family','Land Active','لاند أكتف',4.3,331,'0xa344abef8594f0d4','Indoor activity park.','صالة ألعاب حركية.','',24.5116,39.6992],
['family','Alam al-Marah','عالم المرح',4,632,'0x22282c8713721568','Indoor games at Alqarrat Mall.','ألعاب داخلية في مجمع القارات.','',24.4935,39.6011],
['family','Red Sea Beach (kids)','شاطئ الردسي',4.3,933,'0xb654e34c0656ec29','Children\'s play centre at Al Noor Mall.','مركز ألعاب أطفال في النور مول.','',24.4959,39.5951],
['family','Peekaboo','بيكابو',4,425,'0x6baf7be399c272ca','Children\'s soft play.','صالة ألعاب حركية للأطفال.','',24.4941,39.5958],
['family','Dahakat Fun Centre','مركز ضحكات للترفيه',4.2,241,'0x8202dc792a501b5','','','',24.4872,39.5714],
['family','Jump & Fun World','ملاهي عالم القفز والمرح',4.4,205,'0xed2090ab843fde5b','','','',24.4609,39.5365],
['family','Al-Tifl al-Mughamir (Al-Hizam)','ملاهي الطفل المغامر (الحزام)',4.6,122,'0xbf775a2761b3baef','Children\'s rides.','ملاهي أطفال.','',24.4550,39.6426],
['family','Al-Tifl al-Mughamir (south)','ملاهي الطفل المغامر (الجنوب)',4.6,464,'0xa7c2d3db375db0b3','Children\'s rides.','ملاهي أطفال.','',24.3818,39.5962],
['family','Funtory','فنتوري',4.2,327,'0x6bfd27959e5457fe','Active and learning games for children.','ألعاب حركية وتعليمية للأطفال.','',24.4504,39.5560],
/* Al-Awali and the east */
['farm','Palm Tree Farm for Ajwa','مزرعة نخيل العجوة',4.3,679,'0xa83cd4a88363544a','Ajwa palm farm in Al-Awali; tasting and a shop.','مزرعة نخيل عجوة في العوالي؛ تذوق ومتجر.','',24.4347,39.6308],
['farm','Majed Dates Orchard','بستان ماجد للتمور',4.4,591,'0x21971020c6ae69a3','Walk among the palms and taste dates.','جولة بين النخيل وتذوق التمور.','',24.4383,39.6290],
['farm','Aliya Date Garden','حديقة العالية للتمور',4.5,278,'0x7b679624f22deeb2','','','',24.4486,39.6281],
['farm','Ahmed\'s Date Farm','مزرعة أحمد للتمور',4.4,184,'0x43eddb72d3fe6ec6','','','',24.4402,39.6311],
['farm','Kher Kom Farms','مزارع خيركم',4.8,58,'0x1ba7c70e3ba9412','','','',24.4455,39.6373],
['walk','Halimah al-Sa\'diyah Walkway (Colours Walk)','ممشى حليمة السعدية (ممشى الألوان)',4.5,297,'0xd29614f1236c1a1e','Colourful neighbourhood walkway in the east.','ممشى ملوّن في شرق المدينة.','',24.4574,39.6878],
['walk','Al-Badrani Walkway','ممشى البدراني',4.3,353,'0xff86a8334679e7df','Walkway with a foot-massage stone path.','ممشى فيه مسار حصى لتدليك القدمين.','',24.4463,39.6677],
['family','Al-Nadwa Garden','حديقة الندوة الشرقية',4.1,142,'0x480a1819e2813646','','','',24.4312,39.6268],
['family','Khat al-Qafz (trampolines)','خط القفز',4.3,501,'0x66d66761e2834cfc','Trampoline park.','صالة قفز (ترامبولين).','',24.4812,39.6568],
['family','Kids Scientists','أطفال علماء',4.3,165,'0x3e576125193558c9','Science play centre for children at Al Rashid Mall.','مركز ألعاب علمية للأطفال في الراشد مول.','',24.4877,39.6487],
['family','LooPoo Kids Zone','لووبوو كيدز زون',4.1,154,'0x9dd9f3b3157777f0','','','',24.4461,39.6873],
['family','Marshmallow World','مارشمالو وورلد',4.6,96,'0x968e90085d1cf289','Children\'s play centre.','مركز ألعاب أطفال.','',24.4631,39.6535],
/* shopping */
['shop','Alqarrat Mall','مجمع القارات',4,17613,'0x54839577597c717c','','','',24.4943,39.6011],
['shop','Al Manar Mall','المنار مول',4.1,10378,'0xf51459bd64ce7474','','','',24.4604,39.5849],
['shop','Aliat Mall (Kinan)','العالية مول (كنان)',4.3,8568,'0x5e83e39e6f4b9c4','','','',24.4150,39.6190],
['shop','Mac Center','ماك سنتر',4.2,3907,'0x2a79f3fab72e8bd3','','','',24.4653,39.6513],
['shop','Al-Orouba Mall','العروبة مول',4.4,718,'0xba124b1d91e395ee','','','',24.4938,39.5958],
['shop','Dawoodiya Shopping Center','مركز الداودية التجاري',4.3,909,'0xbab2cbb16f81761e','','','',24.4538,39.6108],
['shop','Quba Commercial Complex','مجمع قباء التجاري',4.1,569,'0x3959114bf29a42c0','','','',24.4602,39.6076],
['shop','Anwar Al Madinah Mall','أنوار المدينة مول',4.4,342,'0xef597c0483ee4fa6','Near the Haram.','قرب الحرم.','',24.4711,39.6079]);

/* ---------- more in Al-Awali and the east (Google Maps, 21 Dec 2026) ---------- */
G.push(
['history','Jabal Bani Qurayza','جبل بني قريظة',4.4,62,'0x84a1d9b2be1704a4','Hill in Al-Awali where the Banu Qurayza tribe lived in the Prophet\'s ﷺ time.','جبل في العوالي حيث كانت ديار بني قريظة زمن النبي ﷺ.','',24.4316,39.6599],
['history','Haram boundary marker (east, by Uhud)','علامة حدود الحرم (شرق أحد)',4.8,20,'0xa8465b955344792f','Marker of the sanctuary\'s boundary at the eastern end of Mount Uhud.','علامة حدود حرم المدينة عند الطرف الشرقي لجبل أحد.','',24.5109,39.6518],
['holy','Haramain Train Station Mosque','مسجد محطة قطار الحرمين',4.7,350,'0x47a9cd5f94c2db0b','Mosque at the Haramain high-speed railway station.','مسجد في محطة قطار الحرمين السريع.','',24.4740,39.7008],
['walk','Shuran Trails','مسارات شوران',4.4,111,'0x31a04e85a77ef16f','Walking trails in the hills of Shuran, south of Al-Awali.','مسارات مشي في تلال شوران جنوب العوالي.','',24.4096,39.6455],
['walk','Al-Rawabi Walkway & Garden','ممشى وحديقة الروابي',4.2,68,'0x201bd39ce2439aff','','','',24.4109,39.6478],
['walk','Prince Muqrin bin Abdulaziz Walkway','ممشى الأمير مقرن بن عبدالعزيز',4.7,48,'0x62b4479b31fbfb37','','','',24.4782,39.6508],
['walk','Al-Rabwah Walkway','ممشى الربوة',4.5,23,'0xb213671fb33977a9','','','',24.4736,39.6511],
['walk','Haramain Station Walkway','ممشى محطة قطار الحرمين السريع',4.7,34,'0xb07728adc6e4c23b','Walkway beside the high-speed railway station.','ممشى بجوار محطة القطار السريع.','',24.4743,39.6939],
['family','Happy Fun','هابي للمرح',4.7,2398,'0xe59d3b7f268c77bf','Outdoor family amusement park with rides.','مدينة ملاهٍ عائلية مفتوحة.','',24.4042,39.6533],
['family','Al-Iskan Park','حديقة الإسكان',4.3,49,'0x2ac8ea06c3e744b9','','','',24.4490,39.6512],
['family','King Fahd District Park','حديقة مخطط الملك فهد',4,1036,'0x304eeec3da43466','Large neighbourhood park in the north-east.','حديقة حي كبيرة في شمال شرق المدينة.','',24.5044,39.6901],
['family','Al Zahoor Park','حديقة الزهور',4,42,'0xfc01658e4b85bf9','','','',24.4608,39.6420],
['family','Escape Time','وقت الهروب',4.4,361,'0xe947d8fff67aa0b2','Escape rooms for groups and families.','غرف هروب للمجموعات والعائلات.','',24.4745,39.6474],
['family','Sunnaa al-Basma (kids\' rides)','ملاهي صناع البسمة للأطفال',4.2,206,'0xe7f9c728c94e3789','','','',24.4865,39.6628],
['shop','Family Mall (Ring Road)','مجمع العائلة الدائري',4.1,2092,'0xddcadcfd641c1589','','','',24.4811,39.6563],
['shop','Adel Mall (Ring Road)','مجمع عادل الدائري',4.1,948,'0x375a46a9c3e5c35e','','','',24.4326,39.6542],
['shop','Basmat Al-Haram (everything 5 riyals)','بصمة الحرم (كل شيء 5 ريال)',4.1,4636,'0x93881a1ebd89b383','Bargain store popular for gifts to take home.','متجر بأسعار مخفضة يقصده الزوار لشراء الهدايا.','',24.4428,39.6362],
['shop','Al-Zawwada Market','سوق الزوادة',4.2,1059,'0x7ca193d046b54aa1','Fresh produce market.','سوق خضار وفواكه.','',24.4827,39.6513],
['shop','M1 Boulevard','إم 1 بوليفارد',4.4,57,'0xc6d242de79233171','','','',24.4383,39.6628],
['shop','Madinah Gate Mall','بوابة المدينة مول',4.7,30,'0xf1cd112909d51243','Near the Haramain railway station.','قرب محطة قطار الحرمين.','',24.4735,39.6984],
['shop','Cloud & Roses','غيمة وورد',4.9,238,'0x53ca8ef552d6e062','Gift and flower shop.','متجر هدايا وورود.','',24.4934,39.6549]);

/* ---------- more in the west and north (Google Maps, 21 Dec 2026) ---------- */
G.push(
['history','Bir al-Mushayrib','بئر المشيرب',4.8,26,'0x46143fac89e4341','Historic well in the west of the city, near Wadi al-Aqiq.','بئر تاريخية غرب المدينة قرب وادي العقيق.','',24.4787,39.5679],
['museum','Al-Qiblatayn Cultural Centre','مركز القبلتين الحضاري',5,27,'0x7218f420f8be09da','Exhibition centre beside Masjid al-Qiblatayn.','مركز معارض بجوار مسجد القبلتين.','',24.4845,39.5782],
['museum','Old Days Museum','متحف ماضي الوقت',4.5,32,'0x2c528a08073f37c8','Small private heritage museum in the north-west.','متحف تراثي خاص صغير في شمال غرب المدينة.','',24.5373,39.5622],
['walk','Khashm al-Dheeb Castle','قلعة خشم الذيب',4.2,87,'0xf88bf40381057edb','Castle-style venue in the far north; open from noon until late.','مكان على طراز القلاع في أقصى الشمال؛ يفتح من الظهر حتى وقت متأخر.','',24.5424,39.5937],
['walk','Madinah City View','إطلالة المدينة (سيتي فيو)',4.4,161,'0xc546ed3d23a5b7bf','Hilltop view over the city from the west.','إطلالة على المدينة من تلة في الغرب.','',24.4640,39.5605],
['walk','Wadi Qanat Walkway','ممشى وادي قناة',4.5,956,'0x80ca5c57587b1874','Walkway along the valley in the north; open around the clock.','ممشى على ضفاف الوادي في الشمال؛ مفتوح طوال اليوم.','',24.5154,39.5894],
['walk','Wadi al-Aqiq Walkway (south)','ممشى وادي العقيق (الجنوبي)',4.3,356,'0x4a05daf346530c98','','','',24.4522,39.5772],
['walk','Al-Fath Walkway','ممشى حي الفتح',4,103,'0xa4907fd3ae6d949b','','','',24.4811,39.5881],
['walk','Al-Faisaliyah Walkway','ممشى الفيصلية',4.2,71,'0x5940211f072f2263','','','',24.4766,39.5633],
['walk','Al-Uyun Market & Walkway','سوق وممشى العيون',4,74,'0xb4c977b110110e49','','','',24.5175,39.5962],
['nature','Aziziyah Overlook','مطل العزيزية',4.4,4977,'0xf4e96b49b51eb389','Hilltop viewpoint over the city, popular at sunset; open around the clock.','مطل على المدينة من أعلى التلة، يقصده الناس وقت الغروب؛ مفتوح طوال اليوم.','',24.4510,39.5541],
['nature','Jabal Tadari\' (Al-Habash)','جبل تضارع',4.2,92,'0x802778a3cdd55a39','Mountain in the south-west of the city.','جبل في جنوب غرب المدينة.','',24.4419,39.5563],
['family','Medina Park','منتزه المدينة',4.2,628,'0xfea6ab492fd1c926','Family park in the north.','منتزه عائلي في شمال المدينة.','',24.5320,39.5963],
['family','Al-Yakht Park','منتزه اليخت',4,116,'0x961fef85adacb746','','','',24.5329,39.5961],
['family','Chuck E. Cheese','تشكي تشيز',4.2,3870,'0xf79f63c1e3cc82cc','Children\'s games and food.','ألعاب أطفال ووجبات.','',24.4867,39.5867],
['family','Kinetic (Al-Salam Road)','كاينتك (طريق السلام)',4.2,507,'0xa8fff734eede1d61','Active games park on the road west.','صالة ألعاب حركية على طريق السلام.','',24.4865,39.5295],
['family','Funky Monkey (Al Noor Mall)','فنكي منكي (النور مول)',4.2,695,'0x97e634cd39ead297','Children\'s play centre.','مركز ألعاب أطفال.','',24.4957,39.5962],
['family','Al-Tifl al-Tayir 2 (kids\' rides)','ملاهي الطفل الطائر 2',4.6,259,'0x35709a52843ed208','','','',24.5145,39.5696],
['family','Free Jump','فري جامب',4.3,198,'0x445b7a9f4b02bb76','Trampoline park.','صالة قفز (ترامبولين).','',24.4688,39.5697],
['shop','Sultanah Gardens Mall','حدائق سلطانة مول',4.5,254,'0x7fde06c5bfb032f9','','','',24.4826,39.5723],
['shop','Bird & Pigeon Market','سوق الحمام والطيور',4,279,'0xabf182e9ed6d70b7','Local market for pigeons and birds, near the dates market.','سوق شعبي للحمام والطيور، قرب سوق التمور.','',24.4601,39.5809],
['shop','Abaq Taibah Dates (north)','عبق طيبة للتمور',4.2,494,'0x9aaaa9447df1cdee','Dates shop on the way to Uhud.','متجر تمور على طريق أحد.','',24.5019,39.5979],
['shop','Al-Jurf Central Market','أسواق الجرف المركزية',4.1,82,'0xc46bf68861199df6','Produce market in the north-west.','سوق خضار وفواكه في شمال غرب المدينة.','',24.5095,39.5642]);

/* ---------- more near Uhud and the south (Google Maps, 22 Dec 2026) ---------- */
G.push(
['history','Jabal Uhud Viewpoint','جبل أحد (مطل)',4.6,1669,'0xb3b094477373646d','Viewing area at the foot of Mount Uhud, north of the martyrs\' cemetery.','مطل عند سفح جبل أحد، شمال مقبرة الشهداء.','',24.5151,39.6190],
['history','Uhud Summit','قمة جبل أحد',4.7,900,'0xde7fbe88da6c8835','High point on Mount Uhud; a hard climb, best early in the morning.','مرتفع في جبل أحد؛ صعود شاق، والأفضل في الصباح الباكر.','',24.5237,39.6182],
['history','Uhud Mountain Face','واجهة جبل أحد',4.5,1242,'0x5e369f03bc9938d0','The southern face of Mount Uhud, close to the battlefield.','الواجهة الجنوبية لجبل أحد، قرب ساحة المعركة.','',24.5138,39.6141],
['nature','Maharis of Uhud','مهاريس جبل أحد',4.4,358,'0xf4040a7c0d3d7f3','Natural rock hollows on Mount Uhud that hold rainwater.','تجاويف صخرية طبيعية في جبل أحد يتجمع فيها ماء المطر.','',24.5155,39.6147],
['family','Al-Maharis Park (Uhud)','حديقة شعب المهاريس (جبل أحد)',4.3,74,'0x4a296c70a7857134','','','',24.5085,39.6106],
['walk','Uhud Avenue Walkway','ممشى جادة أحد',4.5,25,'0xe67db0f41defc3db','','','',24.4866,39.6110],
['farm','Al-Raddadi Farm','مزرعة الردادي',4.4,34,'0x988eb83867a84f08','Small palm farm near Uhud.','مزرعة نخيل صغيرة قرب أحد.','',24.5049,39.6063],
['shop','Mazaya Mall','مزايا مول',4.1,1373,'0xc4e63375c2eb733e','','','',24.4847,39.6105],
['shop','Quba Boulevard','بوليفارد قباء',4.3,1401,'0x429f330a84a7792e','Open-air shopping street with restaurants, south of Quba.','شارع تسوق مفتوح فيه مطاعم، جنوب قباء.','',24.4078,39.6257],
['shop','Hakaya Heritage Market','حكاية الحي التراثي',4.2,225,'0xea1ec19b70438125','Heritage-style market by King Fahd Park; open from 2 pm to 1 am.','سوق بطابع تراثي بجوار حديقة الملك فهد؛ يفتح من 2 ظهراً حتى 1 بعد منتصف الليل.','',24.4173,39.6097],
['farm','Al-Qarafi Mint & Vegetables','نعناع وخضروات القرافي',4.4,97,'0x14bd04959237ebb','Farm selling fresh Madinah mint.','مزرعة تبيع النعناع المديني الطازج.','',24.4243,39.5672],
['walk','Al-Hijrah Walkway (Al-Abbas ibn Ubadah)','ممشى الهجرة (العباس بن عبادة)',4.8,49,'0xfdb2da804f5d38','','','',24.4229,39.5818],
['family','Al Qaswa Garden 2','حديقة القصواء 2',4.4,104,'0x3021142231123cf1','','','',24.4317,39.5893],
['family','Nemo Land','ملاهي نيمو لاند',4.4,419,'0x6ada167f81d1d104','Children\'s rides in the far south.','ملاهي أطفال في أقصى الجنوب.','',24.3783,39.6188],
['family','Drive Mode','درايف مود',4.5,118,'0x5bf9a9263cca331f','Driving games; open until 4 am.','ألعاب قيادة؛ مفتوح حتى 4 فجراً.','',24.4157,39.5898],
['family','Smart Child World','مركز عالم طفلي الذكي',4.3,71,'0x39c6735962120b06','','','',24.4271,39.5994]);

/* ---------- more in Quba and the central area (Google Maps, 22 Dec 2026) ---------- */
G.push(
['museum','Prophet\'s Mosque Building Exhibition','معرض عمارة المسجد النبوي',4.7,810,'0x976f1b53b0ee80ff','Models and photos of how the Prophet\'s Mosque grew; closed on Fridays.','مجسمات وصور لتوسعات المسجد النبوي عبر التاريخ؛ مغلق يوم الجمعة.','',24.4658,39.6085],
['museum','Haramain Rare Manuscripts Exhibition','معرض الحرمين الشريفين (المخطوطات النادرة)',4.7,238,'0x5738852f5216cb39','Rare Qur\'an manuscripts next to the Prophet\'s Mosque; closed on Fridays.','مخطوطات نادرة للمصحف بجوار المسجد النبوي؛ مغلق يوم الجمعة.','',24.4662,39.6116],
['history','Bir Ihab (House of Fatima bint al-Husayn)','بئر إهاب (بيت فاطمة بنت الحسين)',4.8,1615,'0x6057aabd8820953f','Historic well in the Harrah west of the centre, by Masjid al-Manaratayn.','بئر تاريخية في الحرة غرب المركز، بجوار مسجد المنارتين.','',24.4554,39.5922],
['history','Quba Castle','قلعة قباء',4.6,523,'0x25473f3c7309e27d','Old fort between Quba and the centre.','حصن قديم بين قباء والمنطقة المركزية.','',24.4475,39.6127],
['history','From Madinah to the World','من المدينة المنورة إلى العالم',4.7,61,'0x65f3107608c2a902','Landmark north of the Haram.','معلم شمال الحرم.','',24.4711,39.6136],
['nature','Wadi Bathan (old stream bed)','وادي بطحان (مجرى الوادي القديم)',4.9,34,'0x4ea36564dc3c56df','The old course of Wadi Bathan, by Masjid al-Ghamama.','المجرى القديم لوادي بطحان، بجوار مسجد الغمامة.','',24.4641,39.6068],
['walk','Walking Street to Quba','طريق المشاة إلى قباء',4.8,53,'0x91ffe104eaa01197','Start of the pedestrian route from the Haram to Quba.','بداية طريق المشاة من الحرم إلى قباء.','',24.4646,39.6073],
['walk','Urwa Walk','ممشى عروة',4.4,129,'0xc6d575fe156e8293','By Qasr Urwa in Wadi al-Aqiq.','بجوار قصر عروة في وادي العقيق.','',24.4490,39.5804],
['shop','Quba City Souq','سوق قباء المدينة',4.4,2752,'0x49ee3b99570ed485','Market next to Quba Mosque; 7 am to 7 pm.','سوق بجوار مسجد قباء؛ من 7 صباحاً حتى 7 مساءً.','',24.4388,39.6180],
['shop','Oberoi Mall','مول أوبروي التجاري',4.3,262,'0xe64b481d6e578005','Shops north of the Haram.','محلات شمال الحرم.','',24.4714,39.6130],
['shop','City Mall','سيتي مول',4.0,252,'0xb087a3a7af9f8c01','Closed from noon to 4:30 pm.','مغلق من الظهر حتى 4:30 عصراً.','',24.4569,39.6087],
['shop','Bilal Market','سوق بلال',4.3,233,'0xe2bf1a93d6782887','Gifts and clothes by Bilal Mosque.','هدايا وملابس بجوار مسجد بلال.','',24.4622,39.6119],
['shop','Al-Munawara Store','متجر المنورة',4.5,434,'0x8ff0982181925763','Gift shop north of the Haram.','متجر هدايا شمال الحرم.','',24.4711,39.6115],
['shop','Rukn Al-Rihab Dates','تمور ركن الرحاب',5.0,88,'0xaba2570dcf59a18e','Dates shop, open 24 hours.','محل تمور، مفتوح 24 ساعة.','',24.4572,39.6155],
['shop','Kurban Fish Market','سوق قربان للسمك',4.1,2566,'0x67021966f7bffd5f','Fresh fish market south of the Haram.','سوق سمك طازج جنوب الحرم.','',24.4594,39.6113]);

/* ---------- more in Al-Awali (Google Maps, 22 Dec 2026) ---------- */
G.push(
['history','Bir Haras (Bir Ali)','بئر حرس (بئر علي)',4.8,104,'0x91985a6ce7bc993d','Historic well in the Al-Awali farms, near Ghars Well.','بئر تاريخية بين مزارع العوالي، قرب بئر غرس.','',24.4452,39.6271],
['farm','Abdulrahman ibn Awf Farm','مزرعة الصحابي عبدالرحمن بن عوف',4.5,324,'0xadd56684f7689f0e','Date farm and shop; closed on Fridays.','مزرعة ومحل تمور؛ مغلقة يوم الجمعة.','',24.4341,39.6299],
['farm','Abdulrahman Dates Farm','مزرعة عبدالرحمن للتمور',4.5,429,'0xc7ee80400423e89','Palm orchard selling its own dates.','بستان نخيل يبيع تموره.','',24.4399,39.6304],
['farm','Ajwa Al-Aliya (Khawaja Farms)','عجوة العالية (مزارع خواجة)',4.4,165,'0x66fc526144910acb','Ajwa farm; 7 am to 10 pm.','مزرعة عجوة؛ من 7 صباحاً حتى 10 مساءً.','',24.4328,39.6232],
['farm','Al-Hamidiyah Farm','مزرعة الحميدية',4.9,21,'0x3e8233a861f1a42d','','','',24.4473,39.6287],
['farm','Suhaila Farm','مزرعة سهيلة',4.7,20,'0xd08dd07a24dec94','','','',24.4313,39.6299],
['farm','Rawdat Al-Aliya Orchard','بستان روضة العالية',4.5,11,'0x2c8a177037ad597c','','','',24.4520,39.6379],
['farm','Fahd Dates Farm','مزرعة فهد للتمور',4.6,58,'0x334bd58ce684596c','','','',24.4418,39.6288],
['shop','Tala Luxury Dates','تالة التمور الفاخرة',4.8,221,'0x6f98dacd2f0d2bdc','Gift boxes of dates; 4 pm to midnight.','علب تمور للهدايا؛ من 4 عصراً حتى منتصف الليل.','',24.4220,39.6370],
['shop','Sultan Dates','سلطان التمور',4.1,148,'0x166d9fa57cff56c','','','',24.4451,39.6407],
['shop','Ajwa Al-Raya Dates','عجوة الراية للتمور',4.4,28,'0x895da3a8cc5245ea','','','',24.4323,39.6238],
['shop','Al-Mohammadiyah Market 3','سوق المحمدية التجاري 3',4.1,87,'0x76efd23de8121a0a','','','',24.4207,39.6352],
['shop','Tree Walk','تري ووك',4.7,12,'0xd5f00b29443fd74e','','','',24.4162,39.6773],
['family','Al-Tifl al-Mughamir (Al-Badrani)','ملاهي الطفل المغامر (البدراني)',4.3,248,'0xf812f29341ecbe10','Children\'s rides; 4 pm to midnight.','ملاهي أطفال؛ من 4 عصراً حتى منتصف الليل.','',24.4470,39.6806],
['walk','Halima al-Sa\'diyah Walkway','ممشى حليمة السعدية',4.5,47,'0xd32c56f5b3c1fb4b','','','',24.4531,39.6722],
['walk','Maternity Hospital Walkway','ممشى مستشفى الولادة',4.3,94,'0xa2a618e374924ce2','','','',24.4359,39.6422],
['walk','Al-Iskan Walkway','ممشى الإسكان',4.3,38,'0x201699a7fbb0b15e','','','',24.4478,39.6494]);

/* ---------- more in the east and north (Google Maps, 22 Dec 2026) ---------- */
G.push(
['history','Al-Oyoun Ottoman Castle','قلعة العيون العثمانية',4.7,19,'0x3218af152ac9bb81','Ruins of an Ottoman-era fort in Al-Oyoun.','بقايا قلعة من العهد العثماني في حي العيون.','',24.5031,39.6004],
['family','Al-Jabal Park','حديقة الجبل',4.2,1695,'0x5539f045e7e0b995','Large hillside park in the far east, popular in the evening.','حديقة كبيرة على سفح جبل في أقصى الشرق، مزدحمة في المساء.','',24.5135,39.6929],
['family','King Fahd District Park','حديقة حي الملك فهد',4.5,122,'0x79fdec9224c86830','','','',24.5129,39.6932],
['family','Al-Uraydh District Park','حديقة حي العريض',4.0,27,'0xe385189658c291d8','','','',24.4727,39.6346],
['nature','Wadi Qanat Stream','نهر وادي قناة',4.7,50,'0x85a7e7368dcb0e4c','Stretch of Wadi Qanat that holds water, by the walkway.','جزء من وادي قناة يجري فيه الماء، بجوار الممشى.','',24.5172,39.5894],
['farm','Taraf Al-Nakheel Farm','مزرعة ترف النخيل',4.6,21,'0xe66dc857678867c6','','','',24.5236,39.5911],
['farm','Payitaht Date Garden','بستان بايتخت للتمور',4.6,54,'0xbbf4240de11a7004','Date garden popular with Turkish visitors.','بستان تمور يقصده الزوار الأتراك.','',24.5253,39.5933],
['farm','Hijaz Date Garden','بستان الحجاز للتمور',4.5,20,'0x871caf5d05847b01','','','',24.5000,39.5943],
['shop','Multaqa Al-Madinah Mall','ملتقى المدينة مول',4.7,23,'0xd8f303d16ef2e4cf','','','',24.4741,39.6731],
['family','Asito Challenge World','اسيتو عالم التحديات',4.8,18,'0xc19c1724922859ca','','','',24.5085,39.6914]);

/* ---------- more in the west (Google Maps, 22 Dec 2026) ---------- */
G.push(
['history','Urwa Well','بئر عروة',4.3,194,'0xf282af16c0238353','Well of Urwa ibn al-Zubayr in Wadi al-Aqiq, near his palace.','بئر عروة بن الزبير في وادي العقيق، قرب قصره.','',24.4499,39.5799],
['history','Battle of the Trench Site','موقع معركة الخندق (الأحزاب)',4.9,84,'0x3673c9ffa0660310','Garden marking where the trench was dug, by the Seven Mosques.','حديقة في موقع حفر الخندق، بجوار المساجد السبعة.','',24.4769,39.5954],
['history','Haram Boundary Marker (west)','حد الحرم (الغرب)',4.8,105,'0x41320ca79aeb7bc5','Marker showing the western edge of Madinah\'s Haram.','علامة الحد الغربي لحرم المدينة.','',24.4920,39.5544],
['nature','Jabal La\'la\'','جبل لعلع',4.7,16,'0x3a58d8734b2a512f','','','',24.4830,39.5837],
['museum','Agricultural Development Fund Museum','متحف صندوق التنمية الزراعية',4.6,120,'0xcf801484f31e0054','Small museum on farming in the region.','متحف صغير عن الزراعة في المنطقة.','',24.4652,39.5418],
['walk','Tallest Saudi Flagpole','أعلى سارية للعلم السعودي',4.9,20,'0x5c61c8c83945a474','Giant flagpole by Sultanah Gardens Mall.','سارية علم ضخمة بجوار سلطانة جاردنز مول.','',24.4834,39.5721],
['shop','Madinah Central Vegetable Market','سوق الخضار المركزي',4.2,6006,'0x1fdadea1af14dc14','Busy produce market next to the dates market; best early morning.','سوق خضار وفواكه مزدحم بجوار سوق التمور؛ الأفضل في الصباح الباكر.','',24.4633,39.5824],
['shop','Al-Reda Mall','الرضا مول',4.1,271,'0xac72a7b8c7310844','','','',24.4903,39.5812],
['shop','Al-Salam Gardens','السلام جاردن',4.3,162,'0xced549bb856fb9e','','','',24.4684,39.5703],
['farm','Al-Ahmadi Farm','مزرعة نغيمش الأحمدي',4.5,20,'0x59794f6f5c648494','','','',24.4736,39.5886]);

/* ---------- more near Uhud and the south, second pass (Google Maps, 22 Dec 2026) ---------- */
G.push(
['history','Uhud Peak (north)','قمة جبل أحد (الشمالية)',4.6,145,'0xa3289a22848a3327','The northern peak of Mount Uhud; a long, hard climb for experienced hikers.','القمة الشمالية لجبل أحد؛ صعود طويل وشاق للمتمرسين.','',24.5328,39.6126],
['history','Uhud Cave (east)','كهف جبل أحد (الشرقي)',4.7,30,'0x90b42d78f50f3a2a','Small cave on the eastern side of Mount Uhud.','كهف صغير في الجهة الشرقية من جبل أحد.','',24.5198,39.6239],
['nature','Wadi Qanat at Uhud','وادي قناة عند أحد',4.7,57,'0xe73b031926d4eb5e','The valley bed between the martyrs\' cemetery and Mount Uhud.','مجرى الوادي بين مقبرة الشهداء وجبل أحد.','',24.5012,39.6127],
['family','Jabal Uhud Garden','حديقة جبل أحد',4.5,50,'0x2e231c68ea64b04f','','','',24.5117,39.6060],
['walk','King Fahd Road Walkway (Uhud)','ممشى طريق الملك فهد (أحد)',4.9,14,'0x4a0c73eed6ff96a','','','',24.4953,39.6110],
['farm','Al-Radadi Farms (date garden)','مزارع وثلاجات الردادي',4.3,388,'0x25f98d619d9ae259','Date garden and shop near Uhud.','بستان ومحل تمور قرب أحد.','',24.4965,39.6032],
['farm','Al-Basatiyah Farm','مزرعة البساطية',4.4,17,'0x79951e2626fb160e','','','',24.5037,39.6098],
['shop','Al-Ainiyah Heritage Market','سوق العينية التراثي',4.2,226,'0xb55571b09cb308d7','Evening heritage market by King Fahd Park; 6 pm to midnight, closed Tuesdays.','سوق تراثي مسائي بجوار حديقة الملك فهد؛ من 6 مساءً حتى منتصف الليل، مغلق الثلاثاء.','',24.4180,39.6104],
['shop','Al-Aliya Mall Market','العالية مول',4.6,129,'0x2b2e683c79d38d2b','','','',24.4115,39.6187],
['farm','Ibn Al-Madinah Organic Farm','مزرعة ابن المدينة للمنتجات العضوية',4.7,121,'0xa96d6bd165aeeeb4','Organic produce farm; closed midday and on Fridays.','مزرعة منتجات عضوية؛ مغلقة وقت الظهيرة ويوم الجمعة.','',24.4286,39.5578],
['walk','Al-Tilal Walkway','ممشى التلال',4.4,115,'0xbab5e06525d261a','','','',24.3796,39.5957],
['family','Al-Zuhoor Garden','حديقة الزهور',4.5,35,'0x7fea1c3268a54b80','','','',24.4168,39.6073],
['family','Al-Muhajirin Garden','حديقة المهاجرين',4.2,32,'0x817ac0c19422b27b','','','',24.4295,39.5893],
['family','Al Qaswa Garden 3','حديقة القصواء 3',4.7,26,'0xa746e1e3a7a0a43e','','','',24.4286,39.5987],
['family','Taba Garden','حديقة طابة',4.7,21,'0x81e43b136d8c24dd','','','',24.4254,39.5938],
['nature','Jabal al-Munkamin','جبل المنكمين',4.0,21,'0x4a2a20b5fb6f4142','','','',24.4254,39.5517]);

/* ---------- more in Quba and the central area, second pass (Google Maps, 22 Dec 2026) ---------- */
G.push(
['shop','Quba Walkway Souq (Barakat Al-Madinah)','سوق بركة المدينة (ممشى قباء)',4.4,788,'0xddb90acb2b4e5d','Souvenir and dates market on the Quba walkway; open around the clock.','سوق هدايا وتمور على ممشى قباء؛ مفتوح طوال اليوم.','',24.4411,39.6161],
['history','Al-Hayy Project','مشروع الحي',4.5,641,'0xa0d6fe9414549186','Restored old Madinah neighbourhood southwest of the Haram.','حي مدني قديم مُرمَّم جنوب غرب الحرم.','',24.4579,39.6015],
['history','Bab Al-Madinah Gate Monument','مجسم بوابة المدينة المنورة',4.2,446,'0x5cbfea55a783e9a1','Giant gate sculpture on the Quba road; a popular photo stop.','مجسم بوابة ضخم على طريق قباء؛ مكان مشهور للتصوير.','',24.4357,39.5985],
['history','Qurban Road (ascending)','طريق قربان الطالع',4.6,62,'0x7df4748da2372b86','Old road between Quba and the Haram, through Qurban.','الطريق القديم بين قباء والحرم مروراً بقربان.','',24.4529,39.6198],
['museum','Ala Khutah Museum','متحف على خطاه',4.2,26,'0x5cdb9cbe84bc65b','Small Seerah museum near Quba Mosque.','متحف سيرة صغير قرب مسجد قباء.','',24.4380,39.6163],
['museum','Heritage Visitor Centre','مركز زوار التراث',4.7,15,'0x707a6a1d2a0314d4','','','',24.4671,39.6061],
['history','Historic House','دار أثرية',4.2,18,'0x66f0577df966561b','','','',24.4596,39.6029],
['farm','Al-Awali Farm','مزرعة العوالي',4.5,17,'0x306b2191ba283bf1','','','',24.4507,39.6273],
['farm','Barakat Al-Madinah Dates Farm','مزرعة بركة المدينة للتمور والهدايا',4.7,12,'0x981273b6ffd0ded','Dates and gifts.','تمور وهدايا.','',24.4577,39.6195]);

/* ---------- more in the east and north, second pass (Google Maps, 22 Dec 2026) ---------- */
G.push(
['shop','Haraj Al-Madinah','حراج المدينة',4.1,865,'0x8469d1246b0cb156','Big second-hand and bargain market in the north; open around the clock.','سوق كبير للمستعمل والبضائع المخفّضة في الشمال؛ مفتوح طوال اليوم.','',24.5490,39.5977],
['shop','Al-Mujahidin Friday Market','سوق المجاهدين (سوق الجمعة)',4.4,18,'0xbe4eef8cff3ace03','Open-air market on Friday mornings only, 6 to 11 am.','سوق مفتوح صباح الجمعة فقط، من 6 إلى 11 صباحاً.','',24.5144,39.6652],
['family','Wadi Qanat Park (Al-Jurf)','منتزه وادي قناة (الجرف)',4.6,214,'0x28cbd18e07e51c01','Green park along the Wadi Qanat valley.','منتزه أخضر على امتداد وادي قناة.','',24.5133,39.5907],
['museum','Ghandoura Private Museum','متحف غندورة الخاص',4.6,17,'0xb4b1c29499baee97','Small private heritage collection.','مجموعة تراثية خاصة صغيرة.','',24.4974,39.5866],
['history','Haram Boundary Marker (east)','حدود الحرم (الشرق)',4.7,13,'0xc65d60a4b89063dd','Marks the eastern edge of the Haram of Madinah.','علامة الحد الشرقي لحرم المدينة.','',24.5198,39.6620],
['farm','Nahi Al-Awfi Farm (Bir Uthman)','مزرعة ناحي العوفي (بئر عثمان)',4.8,14,'0xf6d153fe41c973dd','','','',24.5047,39.5807],
['farm','Abdulrahman Al-Jilani Farm','مزرعة عبد الرحمن الجيلاني',4.2,39,'0xe51ffd1ec2ed2b6a','','','',24.5292,39.5876],
['farm','Sheikha Fawzia Farm','مزرعة الشيخة فوزية',4.3,12,'0xc73d41a9805179ff','','','',24.4945,39.6351]);

/* ---------- neighbourhoods ---------- */
const NB = [['central','المنطقة المركزية (حول الحرم)','Central area (around the Haram)',24.4675,39.6110],['quba','قباء','Quba',24.4420,39.6170],['awali','العوالي والجنوب الشرقي','Al-Awali & south-east',24.4330,39.6480],['south','العزيزية وجنوب المدينة','Al-Aziziyah & south',24.4200,39.6100],['uhud','أحد وسيد الشهداء','Uhud & Sayyid al-Shuhada',24.5000,39.6120],['west','القبلتين وسلطانة','Qiblatayn & Sultanah',24.4830,39.5820],['north','شمال غرب المدينة (النور مول)','North-west (Al Noor Mall area)',24.5020,39.5920],['east','شرق المدينة (الراشد مول)','East (Al Rashid Mall area)',24.4850,39.6450],['out','أطراف المدينة وخارجها','Outskirts & beyond',0,0]];
const dkm = (a,b,c,d) => { const r = Math.PI/180, x = Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2; return 12742*Math.asin(Math.sqrt(x)) };
const ghex = g => !g[5] ? '' : g[5].startsWith('0x') ? g[5].slice(2) : BigInt(g[5]).toString(16);
const gdec = g => !g[5] ? '' : g[5].startsWith('0x') ? BigInt(g[5]).toString() : g[5];
const gscore = g => (g[3]*g[4]+4.3*500)/(g[4]+500);
G.forEach(g => { const ll = GLL[ghex(g)] || GLLN[g[1]] || (g[9] ? [g[9], g[10]] : null);
  g.lat = ll ? ll[0] : null; g.lng = ll ? ll[1] : null;
  let best = 'out', bd = 6; if (ll) NB.forEach(n => { if (n[0] === 'out') return; const x = dkm(ll[0], ll[1], n[3], n[4]); if (x < bd){ bd = x; best = n[0] } }); g.nb = best });
const gname = g => lang === 'ar' ? g[2] : g[1];
const gmapUrl = g => g[5] ? 'https://maps.google.com/?cid='+gdec(g) : 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(g[1]+' Madinah');
const nbName = k => (NB.find(n => n[0] === k) || NB[8])[lang === 'ar' ? 1 : 2];

/* the exact Google Maps place for each planner stop */
const PCID = {suqya:'14978069784761405817',fash:'16659809715178185939',usbah:'9277850508934467304',khatam:'10093878104872697150',ihn:'7935573935625967380',faqir:'11660869423850120318',mustazil:'7783095712998790854',ayr:'18116216136905848498',marbad:'8539230670978778613',haraj:'9541387239906128214',jurfpark:'2939673589737397249',qubawsouq:'62409425862479453',hayy:'11589730603034251654',ainiyah:'13066474897242523863',ibnfarm:'12208532711969582772',urwawell:'17474722016398639955',khandaq:'3923701800114717456',jabalpark:'6141203749930056085',oyouncastle:'3609827606784490369',haras:'10491234755750435133',awffarm:'12526030659873447694',khawaja:'7420896863715396299',badrani:'17875616585267068432',manuscripts:'6284919718282709817',ihab:'6942205081624286527',qubacastle:'2686185231610405501',qubasouq:'5327260939002500229',oberoi:'16594436543219204101',citymall:'12720315613132590081',maharis:'1098949398317225971',mazaya:'14188084256951726910',qubablvd:'4800611848068495662',hakaya:'16870134127524020517',nemo:'7699491249837953284',drivemode:'6627514308346131231',overlook:'17647754579143472009',medpark:'18349542062590904614',chuck:'17843089933066863308',kinetic:'12177723724151004513',sultana:'9213809334040933113',qurayza:'9557159245973488804',shuran:'3575944440079905135',muqrin:'7112388443408956215',kfdpark:'217561380434490470',happy:'16545446023322695615',escape:'16809642728047157426',familymall:'15981829208542025097',basmat:'10630775639739315075',anif:'18059910835326465815',manaratain:'317706894130226931',ummibrahim:'8811720973056168861',callig:'8262983294794099542',madmuseum:'4061165899613946614',amoudi:'17708209674717211004',milaf:'4785516810011304968',waqif:'16234926602294475798',uhudcave:'9124841933872382157',artscenter:'11593081978004628648',maqsid:'11168644993725568857',hijrahwalk:'15741296021370211642',aqiqwalk:'6651448493245325463',halimawalk:'15174339020385425950',reefbustan:'8159030203980774985',volcanic:'1082384167816885353',alqarrat:'6089875460970017148',manar:'17659838708801500276',aliat:'425658583195367876',mac:'3060745679915617235',anwar:'17246952606827171750',khatqafz:'7410223906994474236',landactive:'11764717171825242324',funtory:'7781419254726023166',khalidiyah:'10459294939745465729',qaswa:'12188892160880450712',qanat:'9280331512366700660',uhudview:'12948011963290707053',sela:'8534660275296973691',baydaa:'8697821913608094895',wadijinn:'282433822745633551',datefarm:'2420421057693247907',aliya:'8892241074692419250',ajwafarm:'12122798117198451786',salman:'8332256002064625962',
  empire:'6117437795056528283',pinz:'10766515569159266512',bowlwood:'14631881498471831797',bowlplanet:'13833881032853439277',trend:'2601862881861517409',marsa:'369674837449279943',billibar:'18036909649065555056',sparkys:'921985599192624490',sparkys2:'7861752000532760890',hokair:'7020244108418304747',gamesclub:'3152359475011524510',
  nabawi:'4164084360606748207',quba:'7550015683493755470',qiblatain:'15727014482807593534',uhud:'5498450492024269087',rumat:'9926883612078003154',sab3:'16434854115162004954',ghamama:'9906442453783030358',jumuah:'1054591198533393633',saqifa:'7295829937512191148',
  seerah:'16987222150058120948',darmadinah:'10144107613328840979',hejaz:'18002810918518369525',quranc:'8473997865014230579',datemkt:'7372467700484152022',qubawalk:'3506170333292675420',kfpark:'4337791356463799228',aqiq:'9634829646053658592',mall:'17930843216312576989'};
const placeMap = p => PCID[p.id] ? 'https://maps.google.com/?cid='+PCID[p.id] : 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.mq || p.en+' Madinah');
const placeNb = p => { let best = 'out', bd = 6; NB.forEach(n => { if (n[0] === 'out') return; const x = dkm(p.lat, p.lng, n[3], n[4]); if (x < bd){ bd = x; best = n[0] } }); return best };

/* places from the guide within maxKm of a point, best rated first */
function nearby(lat, lng, cats, maxKm, n, skip){
  return G.filter(g => g.lat && cats.includes(g[0]) && (!skip || gdec(g) !== skip)).map(g => [g, dkm(lat, lng, g.lat, g.lng)])
    .filter(x => x[1] <= maxKm).sort((a,b) => gscore(b[0]) - gscore(a[0])).slice(0, n);
}
const fmtKm = k => k < 1 ? Math.max(50, Math.round(k*20)*50)+(lang === 'ar' ? ' م' : ' m') : k.toFixed(1)+(lang === 'ar' ? ' كم' : ' km');
const nearItem = ([g,k]) => `<li><a target="_blank" rel="noopener" href="${gmapUrl(g)}">${esc(gname(g))}</a> <small style="display:inline">${g[4] ? `★ ${g[3]} (${g[4].toLocaleString('en-US')}) · ` : ''}${fmtKm(k)}</small></li>`;
const SIGHTS = ['holy','history','museum','walk','family','shop','farm'];
/* the "nearby" part of a stop's sheet on the trip screen */
function nearHtml(p){
  const skip = PCID[p.id] || '', eat = nearby(p.lat, p.lng, ['food'], 1.2, 4, skip), cafe = nearby(p.lat, p.lng, ['cafe'], 1.2, 3, skip), see = nearby(p.lat, p.lng, SIGHTS, 1.5, 4, skip);
  const ar = lang === 'ar', blk = (t, l) => l.length ? `<div class="label" style="margin-top:12px">${t}</div><ul style="margin:4px 0;padding-inline-start:20px;line-height:1.8">${l.map(nearItem).join('')}</ul>` : '';
  const h = blk(ar ? '🍽 مطاعم قريبة' : '🍽 Restaurants nearby', eat) + blk(ar ? '☕ مقاهٍ قريبة' : '☕ Cafés nearby', cafe) + blk(ar ? '📍 أماكن قريبة تستحق الزيارة' : '📍 Worth seeing nearby', see);
  return h ? `<p class="hint" style="margin:12px 0 0">📍 ${ar ? 'الحي' : 'Neighbourhood'}: ${esc(nbName(placeNb(p)))}</p>` + h : '';
}
/* a meal slot: the best-rated restaurants near where you are */
/* kind: the meal (coffee → cafés); cuisines: the visitor's choices (CUIS in engine.js). Falls back to popular mixed menus, then to anything. */
const mealChain = g => g[1].split(' (')[0];
/* the candidates for a meal near `at`: [g, km] pairs, best first */
function mealList(at, cuisines, kind, drinks){
  if (kind === 'coffee' || kind === 'late') return cafePick(at, drinks, kind === 'late');
  const tags = new Set((cuisines || []).flatMap(k => CUIS[k] || [])), pick = f => nearby(at.lat, at.lng, ['food'], 3, 80).filter(x => f(x[0][8]));
  if (kind !== 'breakfast') tags.delete('bfast');
  let list = pick(t => tags.has(t)); if (list.length < 2) list = list.concat(pick(t => t === 'mixed')); if (!list.length) list = nearby(at.lat, at.lng, ['food'], 2, 12);
  return list }
/* the one place for a meal: among the matches, a good rating close by, walkable first (each km counts like 0.1 of a star,
   and a place farther than the visitor walks at that time, walkKm in engine.js, loses half a star),
   one branch per chain and nothing already chosen today. Used by layout() in engine.js; t is the meal time.
   to: where the visitor goes after the meal (set by the meal swap): then places near either stop are looked at, and the distance
   that counts is the detour between the two (plus half the distance to the nearer one), so one on the way comes first. */
function mealPlace(at, used, c, kind, t, to){
  // a restaurant that is not one of the chosen cuisines (a mixed menu, the fallback) loses a whole star, so it is a last resort
  const tags = new Set((c.cuisines || []).flatMap(k => CUIS[k] || [])), off = x => kind !== 'coffee' && kind !== 'late' && !tags.has(x[0][8]);
  const wk = typeof walkKm === 'function' ? walkKm(c, t) : 1.1;
  let l = mealList(at, c.cuisines, kind, c.drinks), v = x => gscore(x[0])-0.1*x[1]-(x[1] > wk ? 0.5 : 0)-(off(x) ? 1 : 0);
  if (to && km(at, to) > 0.2){ const seen = new Set(l.map(x => x[0])), ab = km(at, to);
    l = l.concat(mealList(to, c.cuisines, kind, c.drinks).filter(x => !seen.has(x[0])).map(x => [x[0], km(at, x[0])]));
    const dk = g => { const a = km(at, g), b = km(g, to); return a+b-ab+0.5*Math.min(a, b) };
    v = x => gscore(x[0])-0.25*dk(x[0])-(dk(x[0]) > wk ? 0.5 : 0)-(off(x) ? 1 : 0) }
  l = l.sort((a,b) => v(b) - v(a));
  const x = l.find(x => !used.has(mealChain(x[0]))); if (!x) return null;
  used.add(mealChain(x[0])); return x[0] }
function mealPick(at, used, cuisines, kind, drinks){ used = used || new Set();
  const chain = mealChain, l = [];   /* one branch per chain, and nothing already suggested today */
  const list = mealList(at, cuisines, kind, drinks);
  for (const x of list){ if (l.length < 2 && !used.has(chain(x[0]))){ used.add(chain(x[0])); l.push(x) } }
  const has = g => (kind === 'coffee' || kind === 'late') && drinks && drinks.length ? drinks.filter(d => ctags(g).includes(d)).map(d => DRINK[d][0]).join('') : '';
  return l.length ? (lang === 'ar' ? 'قريب: ' : 'Nearby: ')+l.map(([g,k]) => gname(g)+' ★'+g[3]+' ('+fmtKm(k)+')'+(has(g) ? ' '+has(g) : '')).join(lang === 'ar' ? '، ' : ', ') : '' }

/* ---------- drinks: what each café serves ----------
   Tags come from Google Maps (21 Dec 2026): the café's name and category, and for the busier cafés the dishes and drinks
   its reviews mention most ("Matcha: 115 reviews"). They show what visitors talk about, not a full menu. */
const DRINK = {coffee:['☕','قهوة','Coffee'], tea:['🫖','شاي','Tea'], karak:['🥛','كرك','Karak'], matcha:['🍵','ماتشا','Matcha'],
  boba:['🧋','بوبا','Boba'], juice:['🍹','عصائر','Juice'], dessert:['🍰','حلى','Desserts']};
const ctags = g => g[0] === 'cafe' && g[8] ? g[8].split(',') : [];
const drinkName = d => DRINK[d][lang === 'ar' ? 1 : 2];
/* the cafés near you that serve what you picked: more of your drinks first, then rating; any café if none match */
/* late: only cafés open after midnight (LATE), looking further out if needed */
function cafePick(at, drinks, late){
  if (late){ for (const r of [3, 6, 15]){ const l = nearby(at.lat, at.lng, ['cafe'], r, 300).filter(x => LATE[ghex(x[0])]); if (l.length >= 2 || r === 15) return l.sort((a,b) => a[1]-b[1]) } }
  const want = drinks && drinks.length ? drinks : ['coffee'];
  const find = km => nearby(at.lat, at.lng, ['cafe'], km, 300).map(x => [x, want.filter(d => ctags(x[0]).includes(d)).length]).filter(y => y[1] > 0)
    .sort((a,b) => b[1] - a[1] || (gscore(b[0][0]) - b[0][1]*0.08) - (gscore(a[0][0]) - a[0][1]*0.08)).map(y => y[0]);
  let hits = find(3); if (hits.length < 2) hits = hits.concat(find(9).filter(x => !hits.includes(x)));   /* boba and matcha are rarer: look further */
  return hits.length ? hits : nearby(at.lat, at.lng, ['cafe'], 2, 12);
}
/* the drink tags as small chips, for the guide and the sheets */
const drinkChips = g => ctags(g).filter(d => DRINK[d]).map(d => `<span class="dchip">${DRINK[d][0]} ${esc(drinkName(d))}</span>`).join('');
