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
/* drink tags for the cafés listed earlier (by Google Maps id); any café without one is tagged coffee */
const CTAG = {'f380db68797c3018':'coffee,tea','20397b2cd25d57e5':'coffee,dessert','2f289bcd8ca5d4aa':'coffee,matcha,dessert','ac2d277b548c5f5b':'coffee,matcha,dessert','a8a288732835aea6':'coffee,tea,dessert',
  '1ee0df63c3f30ac0':'coffee,matcha,tea,dessert','80272fa57ee17af3':'coffee,matcha','c4e66e2d0682153d':'coffee,dessert','2fc5bdb4f10d1452':'coffee,dessert','c913233e33977d76':'coffee,tea,dessert',
  'e96cb7b585eb12e2':'coffee,tea,dessert','6a8e9fef295fc8db':'coffee,matcha,dessert','e93470f1171dab50':'coffee,dessert','f78b33e3d7f27ab5':'coffee,dessert','ca146aaf676ac4e6':'coffee,dessert'};
G.forEach(g => { if (g[0] === 'cafe' && !g[8]) g[8] = CTAG[g[5] && g[5].startsWith('0x') ? g[5].slice(2) : g[5] ? BigInt(g[5]).toString(16) : ''] || 'coffee' });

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
const PCID = {empire:'6117437795056528283',pinz:'10766515569159266512',bowlwood:'14631881498471831797',bowlplanet:'13833881032853439277',trend:'2601862881861517409',marsa:'369674837449279943',billibar:'18036909649065555056',sparkys:'921985599192624490',sparkys2:'7861752000532760890',hokair:'7020244108418304747',gamesclub:'3152359475011524510',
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
const nearItem = ([g,k]) => `<li><a target="_blank" rel="noopener" href="${gmapUrl(g)}">${esc(gname(g))}</a> <small style="display:inline">★ ${g[3]} (${g[4].toLocaleString('en-US')}) · ${fmtKm(k)}</small></li>`;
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
function mealPick(at, used, cuisines, kind, drinks){ used = used || new Set();
  const chain = g => g[1].split(' (')[0], l = [];   /* one branch per chain, and nothing already suggested today */
  let list;
  if (kind === 'coffee') list = cafePick(at, drinks);
  else { const tags = new Set((cuisines || []).flatMap(k => CUIS[k] || [])), pick = f => nearby(at.lat, at.lng, ['food'], 3, 80).filter(x => f(x[0][8]));
    if (kind !== 'breakfast') tags.delete('bfast');
    list = pick(t => tags.has(t)); if (list.length < 2) list = list.concat(pick(t => t === 'mixed')); if (!list.length) list = nearby(at.lat, at.lng, ['food'], 2, 12) }
  for (const x of list){ if (l.length < 2 && !used.has(chain(x[0]))){ used.add(chain(x[0])); l.push(x) } }
  const has = g => kind === 'coffee' && drinks && drinks.length ? drinks.filter(d => ctags(g).includes(d)).map(d => DRINK[d][0]).join('') : '';
  return l.length ? (lang === 'ar' ? 'قريب: ' : 'Nearby: ')+l.map(([g,k]) => gname(g)+' ★'+g[3]+' ('+fmtKm(k)+')'+(has(g) ? ' '+has(g) : '')).join(lang === 'ar' ? '، ' : ', ') : '' }

/* ---------- drinks: what each café serves ----------
   Tags come from Google Maps (21 Dec 2026): the café's name and category, and for the busier cafés the dishes and drinks
   its reviews mention most ("Matcha: 115 reviews"). They show what visitors talk about, not a full menu. */
const DRINK = {coffee:['☕','قهوة','Coffee'], tea:['🫖','شاي','Tea'], karak:['🥛','كرك','Karak'], matcha:['🍵','ماتشا','Matcha'],
  boba:['🧋','بوبا','Boba'], juice:['🍹','عصائر','Juice'], dessert:['🍰','حلى','Desserts']};
const ctags = g => g[0] === 'cafe' && g[8] ? g[8].split(',') : [];
const drinkName = d => DRINK[d][lang === 'ar' ? 1 : 2];
/* the cafés near you that serve what you picked: more of your drinks first, then rating; any café if none match */
function cafePick(at, drinks){
  const want = drinks && drinks.length ? drinks : ['coffee'];
  const find = km => nearby(at.lat, at.lng, ['cafe'], km, 300).map(x => [x, want.filter(d => ctags(x[0]).includes(d)).length]).filter(y => y[1] > 0)
    .sort((a,b) => b[1] - a[1] || (gscore(b[0][0]) - b[0][1]*0.08) - (gscore(a[0][0]) - a[0][1]*0.08)).map(y => y[0]);
  let hits = find(3); if (hits.length < 2) hits = hits.concat(find(9).filter(x => !hits.includes(x)));   /* boba and matcha are rarer: look further */
  return hits.length ? hits : nearby(at.lat, at.lng, ['cafe'], 2, 12);
}
/* the drink tags as small chips, for the guide and the sheets */
const drinkChips = g => ctags(g).filter(d => DRINK[d]).map(d => `<span class="dchip">${DRINK[d][0]} ${esc(drinkName(d))}</span>`).join('');
