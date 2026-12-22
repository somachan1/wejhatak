/* وجهتك — بيانات الأماكن وأوقات الصلاة ومحرك الجدولة | Wjhatk — places, prayer times, scheduler */

/* ---------- الأماكن | places ----------
   الإحداثيات وأوقات العمل تقريبية؛ يجب على الفريق التحقق منها.
   Coordinates and opening hours are approximate; the team must verify them.
   id, category, Arabic name, English name, lat, lng, minutes, best slot (m morning / a afternoon / e evening / x any),
   opens, closes (hour), cost per person SAR (-1 = check fees), price level 0-3, walking (l/m/h), priority, note ar, note en, map query */
/* texts for pace, limited walking, children, directions, sharing and the live day (kept here, next to the features) */
Object.assign(L.ar, {
  paceQ:'كيف تحب أن يكون يومك؟', paceH:'اختر الوتيرة، وأخبرنا إن كان معك أطفال أو من يحتاج مشياً أقل.',
  paces:{relaxed:'هادئ', balanced:'متوازن', packed:'حافل'}, pacesH:{relaxed:'أماكن أقل، ووقت أطول في كل مكان، واستراحات', balanced:'المعتاد لأغلب الزوار', packed:'أكبر عدد من الأماكن في الوقت المتاح'},
  accessL:'♿ مشي محدود أو كرسي متحرك', accessH:'دون صعود، ومشاوير قصيرة، وسيارة لما يزيد على ٣٠٠ متر',
  kidsL:'👧 معي أطفال', kidsH:'حدائق وأماكن لعب أكثر، وزيارات متاحف أقصر',
  rvPace:'الوتيرة', dirs:'🧭 الطريق', shareL:'🔗 رابط الخطة', shareCopied:'نُسخ رابط الخطة', shareGot:'فُتحت الخطة المشتركة',
  liveStart:'▶ ابدأ يومي', liveStop:'إنهاء', liveNow:'الآن', liveNext:'التالي', liveLeave:t => 'انطلق '+t, livePray:(p,t) => p+' بعد '+t,
  liveDone:'انتهت خطة اليوم', liveReplan:'⟳ أعد الترتيب من الآن', replanned:'تأخرت قليلاً، فرتّبنا بقية يومك من جديد', leaveNow:n => 'حان وقت التوجه إلى '+n,
  liveH:'يتابع ساعتك وموقعك: إن بقيت في مكان بعد موعد مغادرته رُتّب بقية اليوم تلقائياً، وننبهك عند وقت الانطلاق ما دام التطبيق مفتوحاً.', liveBefore:'يبدأ يومك', hm:(h,m) => (h ? h+' س ' : '')+m+' د',
  histL:'📜 نبذة', photoBy:'الصورة:'
});
Object.assign(L.en, {
  paceQ:'How would you like your day?', paceH:'Pick the pace, and tell us if children or someone who walks less are coming.',
  paces:{relaxed:'Relaxed', balanced:'Balanced', packed:'Packed'}, pacesH:{relaxed:'Fewer places, more time at each, and breaks', balanced:'What suits most visitors', packed:'As many places as the time allows'},
  accessL:'♿ Limited walking or a wheelchair', accessH:'No climbs, short walks, and a ride for anything over 300 m',
  kidsL:'👧 Children are coming', kidsH:'More parks and play places, shorter museum visits',
  rvPace:'Pace', dirs:'🧭 Directions', shareL:'🔗 Plan link', shareCopied:'Plan link copied', shareGot:'Opened the shared plan',
  liveStart:'▶ Start my day', liveStop:'End', liveNow:'Now', liveNext:'Next', liveLeave:t => 'leave at '+t, livePray:(p,t) => p+' in '+t,
  liveDone:"Today's plan is done", liveReplan:'⟳ Re-plan from now', replanned:'You ran a little late, so the rest of your day was re-planned', leaveNow:n => 'Time to head to '+n,
  liveH:'Follows your clock and location: if you stay at a place past its leaving time, the rest of the day is re-planned, and you get a reminder when it is time to go while the app is open.', liveBefore:'Your day starts', hm:(h,m) => (h ? h+' h ' : '')+m+' min',
  histL:'📜 History', photoBy:'Photo:'
});
const PL = [
['nabawi','haram','المسجد النبوي والروضة الشريفة','Masjid an-Nabawi & the Rawdah',24.4672,39.6112,90,'x',0,24,0,0,'l',4,'زيارة الروضة تحتاج حجز موعد عبر تطبيق نسك','A Rawdah visit needs a booking in the Nusuk app'],
['quba','mosques','مسجد قباء','Quba Mosque',24.4393,39.6173,45,'m',5,23,0,0,'l',3,'أول مسجد في الإسلام','The first mosque in Islam'],
['qiblatain','mosques','مسجد القبلتين','Masjid al-Qiblatain',24.4844,39.5788,30,'x',5,23,0,0,'l',2,'',''],
['uhud','heritage','جبل أحد ومقبرة شهداء أحد','Mount Uhud & the Uhud Martyrs\' Cemetery',24.5025,39.6131,60,'m',6,18,0,0,'m',3,'الأفضل صباحاً لتجنب الحر','Best in the morning to avoid the heat'],
['rumat','heritage','جبل الرماة','Jabal al-Rumat (Archers\' Hill)',24.5007,39.6119,30,'m',6,17,0,0,'h',0,'صعود تل قصير','Short hill climb'],
['sab3','mosques','المساجد السبعة (غزوة الخندق)','The Seven Mosques (Battle of the Trench)',24.4767,39.5962,40,'x',6,22,0,0,'m',1,'',''],
['ghamama','mosques','مسجد الغمامة','Masjid al-Ghamama',24.4654,39.6084,20,'x',6,22,0,0,'l',0,'',''],
['jumuah','mosques','مسجد الجمعة','Masjid al-Jumu\'ah',24.4545,39.6121,20,'x',5,23,0,0,'l',0,'',''],
['saqifa','heritage','سقيفة بني ساعدة','Saqifat Bani Sa\'ida',24.4695,39.6098,20,'x',7,22,0,0,'l',0,'',''],
['seerah','heritage','المتحف الدولي للسيرة النبوية','International Museum of the Prophet\'s Biography',24.4658,39.6094,75,'x',9,22,-1,1,'l',2,'',''],
['archexh','heritage','معرض عمارة المسجد النبوي','Prophet\'s Mosque Architecture Exhibition',24.4683,39.6087,45,'x',9,21,-1,0,'l',0,'',''],
['darmadinah','heritage','متحف دار المدينة','Dar Al Madinah Museum',24.4772,39.6879,60,'x',9,21,-1,1,'l',0,'',''],
['hejaz','heritage','محطة سكة حديد الحجاز التاريخية','Historic Hejaz Railway Station',24.4619,39.6009,45,'a',9,22,-1,0,'l',0,'',''],
['quranc','heritage','مجمع الملك فهد لطباعة المصحف','King Fahd Qur\'an Printing Complex',24.5149,39.5405,60,'m',8,12,-1,0,'l',1,'تحقق من مواعيد الزيارة مسبقاً','Check visiting hours in advance'],
['datemkt','shop','سوق التمور المركزي وتذوق العجوة','Central Dates Market & Ajwa tasting',24.4632,39.5825,45,'x',8,22,-1,1,'l',1,'',''],
['datefarm','parks','بستان ماجد للتمور (العوالي)','Majed Dates Orchard (Al-Awali)',24.4383,39.6290,60,'m',8,17,-1,1,'m',0,'جولة بين النخيل وتذوق التمور','Walk among the palms and taste dates'],
['sweets','food','حلويات ومشروبات مدينية (سوبيا)','Madinah sweets & drinks (sobia)',24.4685,39.6130,30,'e',17,24,15,1,'l',0,'','','sobia Madinah'],
['qubawalk','parks','ممشى قباء','Quba Walkway',24.4450,39.6147,60,'e',16,24,0,0,'m',1,'',''],
['kfpark','parks','حديقة الملك فهد المركزية','King Fahd Central Park',24.4200,39.6062,75,'e',16,24,0,0,'m',0,'',''],
['aqiq','parks','وادي العقيق','Wadi al-Aqiq',24.4950,39.5750,60,'a',15,22,0,0,'m',0,'',''],
['souq','shop','أسواق المنطقة المركزية (هدايا وعطور)','Central-area markets (gifts & perfume)',24.4660,39.6125,60,'e',9,24,-1,1,'l',0,'',''],
['mall','shop','الراشد ميغا مول','Al Rashid Mega Mall',24.4875,39.6492,90,'e',10,24,-1,2,'l',0,'',''],
/* more places (Google Maps locations, 21 Dec 2026) */
['baqi','heritage','مقبرة البقيع','Al-Baqi Cemetery',24.4672,39.6135,30,'m',6,9,0,0,'l',2,'زيارة الرجال في أوقات محددة، غالباً بعد الفجر والعصر','Men may visit at set times, usually after Fajr and Asr'],
['miqat','mosques','مسجد ذي الحليفة (ميقات أبيار علي)','Dhul Hulaifah Miqat Mosque',24.4137,39.5430,30,'x',0,24,0,0,'l',1,'ميقات من يتجه من المدينة إلى مكة','The miqat for pilgrims heading to Makkah'],
['abubakr','mosques','مسجد أبي بكر الصديق','Masjid Abu Bakr as-Siddiq',24.4662,39.6064,15,'x',6,22,0,0,'l',0,'',''],
['alimosque','mosques','مسجد علي بن أبي طالب','Masjid Ali ibn Abi Talib',24.4670,39.6064,15,'x',6,22,0,0,'l',0,'',''],
['mustarah','mosques','مسجد المستراح','Masjid al-Mustarah',24.4918,39.6097,15,'x',6,22,0,0,'l',0,'',''],
['ijabah','mosques','مسجد الإجابة','Masjid al-Ijabah',24.4719,39.6184,15,'x',6,22,0,0,'l',0,'',''],
['anbariya','mosques','مسجد العنبرية','Al-Anbariya Mosque',24.4616,39.6017,15,'x',6,22,0,0,'l',0,'مسجد عثماني بجوار محطة سكة الحجاز','Ottoman-era mosque beside the Hejaz Railway station'],
['ghars','heritage','بئر غرس','Ghars Well',24.4450,39.6272,30,'x',8,22,-1,0,'l',1,'',''],
['rumah','heritage','بئر رومة (بئر عثمان)','Well of Uthman (Bir Rumah)',24.4945,39.5786,30,'m',8,17,-1,0,'m',0,'',''],
['shuhada','mosques','مسجد سيد الشهداء','Masjid Sayyid al-Shuhada',24.5033,39.6127,20,'m',5,23,0,0,'l',1,'',''],
['banihara','heritage','كهف بني حرام','Cave of Bani Haram',24.4742,39.5988,20,'m',6,18,0,0,'h',0,'يتطلب صعوداً قصيراً','Needs a short climb'],
['sirah','heritage','السيرة (قرب مسجد قباء)','AL SIRAH (near Quba Mosque)',24.4394,39.6158,60,'x',9,23,-1,1,'l',1,'',''],
['urwa','heritage','قصر عروة بن الزبير','Qasr Urwa ibn al-Zubayr',24.4504,39.5817,30,'a',8,18,0,0,'m',0,'',''],
['safiyyah','heritage','حديقة ومتحف الصافية','As Safiyyah Museum & Park',24.4636,39.6110,60,'e',9,23,-1,1,'l',2,'',''],
['creation','heritage','متحف قصة الخلق','Creation Story Museum',24.4637,39.6109,60,'x',9,23,-1,1,'l',1,'داخل حديقة الصافية','Inside As Safiyyah Museum & Park'],
['khair','heritage','متحف خير الخلق','Khair Al-Khalq Museum',24.4636,39.6110,45,'x',9,23,-1,1,'l',0,'',''],
['qisat','heritage','قصة المكان (واقع افتراضي)','Qisat Al-Makan VR experience',24.4721,39.6117,45,'x',10,24,-1,2,'l',0,'',''],
['salman','parks','مزرعة سلمان الفارسي','Salman al-Farsi Farm',24.4447,39.6326,45,'m',8,18,-1,0,'m',0,'',''],
['castle','shop','متجر تمور مزارع القلعة','Castle Farms dates shop',24.4660,39.6104,30,'x',9,23,-1,1,'l',0,'',''],
['qissat','food','مقهى قصة حجاز','Qissat Hijaz café',24.4514,39.5816,45,'a',14,24,30,2,'l',0,'',''],
['dabiat','food','مقهى ضبية البان','Dabiat Alban café',24.4233,39.6373,45,'a',14,24,30,2,'l',0,'',''],
['noon','food','مقهى نوون','Noon Specialty Coffee',24.4349,39.6572,45,'a',14,24,30,2,'l',0,'',''],
['x44','food','مقهى 44x','44x Coffee',24.4216,39.6142,45,'a',14,24,30,2,'l',0,'',''],
['qubafront','parks','واجهة قباء','Quba Front',24.4619,39.6074,60,'e',16,24,-1,1,'l',1,'',''],
['qubasq','parks','ساحة قباء','Qubaa Square',24.4402,39.6166,20,'e',0,24,0,0,'l',0,'',''],
['qwpark','parks','حديقة ممشى قباء','Quba Walkway Park',24.4612,39.6077,30,'e',16,24,0,0,'l',0,'',''],
['frame','parks','برواز المدينة','Madinah Photo Frame',24.4722,39.6113,15,'x',0,24,0,0,'l',0,'',''],
['princepark','parks','حديقة الأمير محمد بن عبدالعزيز','Prince Mohammed bin Abdulaziz Park',24.5348,39.5953,60,'e',16,24,0,0,'m',0,'',''],
['funday','fun','فن داي (ألعاب أطفال)','Funday (kids\' amusement centre)',24.4243,39.5217,90,'a',16,24,-1,2,'l',0,'',''],
['majidi','shop','مركز المجيدي التجاري','Al Majidi Commercial Center',24.4713,39.6095,45,'e',9,24,-1,1,'l',0,'',''],
['alnoor','shop','النور مول','Al Noor Mall',24.4961,39.5956,90,'e',10,24,-1,2,'l',0,'',''],
/* ترفيه وألعاب | entertainment. Locations, names, ratings and hours from Google Maps (21 Dec 2026); hours past 24 are after midnight (29 = 5:00 am).
   Weekday hours are the usual Saturday–Wednesday ones; the cinema's and the amusement centres' hours are approximate */
['empire','fun','إمباير سينما (الراشد ميغا مول)','Empire Cinemas (Al Rashid Mega Mall)',24.4885,39.6495,150,'e',14,24,-1,2,'l',1,'السينما الوحيدة في المدينة، 10 صالات. احجز الفيلم والموعد مسبقاً','Madinah\'s only cinema, 10 screens. Book the film and time in advance'],
['pinz','fun','بنز بولينج','Pinz Bowling',24.4938,39.5958,75,'e',16,26,-1,2,'l',1,'بولينج وألعاب إلكترونية','Bowling and arcade games'],
['bowlwood','fun','بولينج وود','BowlingWood',24.5075,39.6557,75,'e',17.5,29.5,-1,2,'l',0,'',''],
['bowlplanet','fun','مركز كوكب البولينج','Bowling Planet Center',24.4881,39.6464,75,'e',17,26,-1,2,'l',0,'',''],
['trend','fun','ترند للبلياردو','TREND pool hall',24.4155,39.5895,60,'e',17,29,-1,1,'l',1,'بلياردو','Billiards'],
['marsa','fun','نادي المرسى للبلياردو','Al-Marsa Billiards Club',24.4490,39.6262,60,'e',14,29,-1,1,'l',0,'',''],
['billibar','fun','بيلي بار','BilliBar',24.4404,39.6746,60,'e',13,28.5,-1,1,'l',0,'بلياردو','Billiards'],
['sparkys','fun','سباركيز (الراشد ميغا مول)','Sparky\'s (Al Rashid Mega Mall)',24.4877,39.6497,90,'e',10,24,-1,2,'l',1,'ألعاب وملاهي داخلية للعائلة','Indoor rides and games for the family'],
['sparkys2','fun','سباركيز (غرب العزيزية)','Sparky\'s (south-west)',24.4274,39.5849,90,'e',10,24,-1,2,'l',0,'ألعاب وملاهي داخلية للعائلة','Indoor rides and games for the family'],
['hokair','fun','الحكير تايم','Al Hokair Time',24.4276,39.5851,90,'e',10,24,-1,2,'l',0,'ألعاب وملاهي','Rides and games'],
/* حدائق وطبيعة ومزارع | parks, nature and date farms. From Google Maps (21 Dec 2026); hours approximate, verify them */
['aliya','parks','حديقة العالية للتمور','Aliya Date Garden',24.4487,39.6281,45,'m',8,17,-1,1,'m',0,'',''],
['ajwafarm','parks','مزرعة نخيل العجوة','Palm Tree farm for Ajwa',24.4347,39.6308,45,'m',8,17,-1,1,'m',0,'',''],
['khalidiyah','parks','حديقة الخالدية','Al Khalidiyyah Park',24.4550,39.6617,60,'e',16,24,0,0,'m',0,'',''],
['qaswa','parks','حديقة القصواء','Al Qaswa Garden',24.4258,39.5847,45,'e',16,24,0,0,'l',0,'',''],
['qanat','parks','ممشى وادي قناة','Wadi Qanat Walkway',24.5154,39.5894,60,'e',6,24,0,0,'m',0,'ممشى على ضفاف الوادي شمال المدينة','Walkway along the valley in the north of the city'],
['uhudview','parks','إطلالة جبل أحد','Jabal Uhud Viewpoint',24.5151,39.6190,40,'a',6,22,0,0,'m',1,'إطلالة على جبل أحد والمدينة','View over Mount Uhud and the city'],
['sela','parks','جبل سلع','Jabal Sal\'',24.4754,39.5990,60,'m',6,18,0,0,'h',0,'صعود جبلي قصير، والأفضل في الصباح','A short climb, best in the morning'],
['baydaa','parks','منتزه البيضاء','Albaidha Public Park',24.6858,39.4502,90,'a',8,23,0,0,'m',0,'منتزه واسع بين التلال البركانية، على بعد 30 كم تقريباً','Large park among volcanic hills, about 30 km away'],
['wadijinn','parks','وادي الجن (البيضاء)','Wadi al-Jinn (Al-Baydaa)',24.6982,39.4654,60,'a',6,20,0,0,'l',0,'وادٍ شمال غرب المدينة، على بعد 30 كم تقريباً','Valley north-west of the city, about 30 km away'],
['gamesclub','fun','قيمز كلوب','Games Club',24.4899,39.5832,60,'e',14,26,-1,1,'l',0,'',''],
/* مساجد وآبار تاريخية | historic mosques and wells (from the user's list; Google Maps, 21 Dec 2026; hours approximate) */
['suqya','mosques','مسجد السقيا','Masjid al-Suqya',24.4608,39.6001,15,'x',6,22,0,0,'l',0,'بجوار محطة سكة الحجاز','Beside the Hejaz Railway station'],
['fash','mosques','مسجد الفسح','Masjid al-Fash',24.5100,39.6129,15,'x',6,22,0,0,'m',0,'عند سفح جبل أحد','At the foot of Mount Uhud'],
['usbah','mosques','مسجد العصبة (مسجد النور)','Masjid al-Usbah (Masjid an-Nur)',24.4309,39.6057,15,'x',6,22,0,0,'l',0,'قرب قباء، ومعه بئر الهجين','Near Quba, with the Al-Hajeen well'],
['khatam','heritage','بئر الخاتم (بئر أريس)','Bir al-Khatam (Well of Aris)',24.4389,39.6166,20,'x',8,22,0,0,'l',1,'قرب مسجد قباء، وفيها سقط خاتم النبي ﷺ','Near Quba Mosque, where the Prophet\'s ﷺ ring fell'],
['ihn','heritage','بئر العهن','Bir al-Ihn',24.4380,39.6296,20,'x',8,20,0,0,'l',0,'في العوالي','In Al-Awali'],
['faqir','heritage','بئر الفقير (بئر سلمان الفارسي)','Well of Salman al-Farsi (Bir al-Faqir)',24.4446,39.6326,20,'x',8,20,0,0,'l',1,'في البستان الذي غرس فيه سلمان النخل','In the garden where Salman planted palms'],
['mustazil','heritage','بستان المستظل وبئر عذق','Bustan al-Mustazil & Idhq Well',24.4386,39.6158,30,'x',8,22,0,0,'l',1,'بستان وبئر تاريخيان قرب قباء','Historic garden and well near Quba'],
['ayr','parks','جبل عير','Jabal Ayr',24.4120,39.5659,60,'m',6,18,0,0,'h',0,'الحد الجنوبي لحرم المدينة، صعود جبلي والأفضل في الصباح','The southern boundary of Madinah\'s sanctuary; a climb, best in the morning'],
['marbad','parks','مزرعة المربد','Al Marbad Farm',24.4418,39.6285,45,'m',8,17,-1,1,'m',0,'مزرعة نخيل في العوالي، مع تذوق التمور وشرائها','Palm farm in Al-Awali, with date tasting and a shop'],
/* more places in every neighbourhood (Google Maps, 21 Dec 2026; hours approximate) */
['anif','mosques','مسجد بني أنيف','Masjid Bani Anif',24.4357,39.6155,15,'x',6,22,0,0,'l',0,'مسجد صغير مرمم قرب قباء','Small restored mosque near Quba'],
['manaratain','mosques','مسجد المنارتين','Masjid al-Manaratayn',24.4554,39.5935,15,'x',5,23,0,0,'l',0,'',''],
['ummibrahim','mosques','مسجد ومشربة أم إبراهيم','Masjid & Mashrabat Umm Ibrahim',24.4519,39.6327,15,'x',6,22,0,0,'l',0,'في العوالي','In Al-Awali'],
['callig','heritage','متحف الخط العربي (مركز الأمير محمد بن سلمان)','Calligraphy Museum (Prince Mohammed bin Salman Center)',24.4632,39.6016,60,'x',9,21,-1,0,'l',1,'بجوار محطة سكة الحجاز','Beside the Hejaz Railway station'],
['madmuseum','heritage','متحف المدينة','Madinah Museum',24.4619,39.6010,45,'x',9,21,-1,0,'l',0,'داخل محطة سكة الحجاز','Inside the Hejaz Railway station'],
['amoudi','heritage','متحف أبوبكر العمودي','Abu Bakr Al-Amoudi Museum',24.4934,39.6107,60,'x',9,21,-1,0,'l',1,'مجموعة تراثية عن الحياة في المدينة قديماً','Heritage collection of old Madinah life'],
['milaf','heritage','واحة ميلاف','Milaf Oasis',24.4361,39.6178,45,'x',9,22,-1,1,'l',1,'مركز تراثي عن النخيل والتمور قرب قباء','Heritage and date-culture centre near Quba'],
['waqif','heritage','حصن بني واقف','Bani Waqif Fort',24.4360,39.6199,20,'x',8,22,0,0,'l',0,'حصن (أطم) مرمم قرب قباء','Restored fortified tower near Quba'],
['uhudcave','heritage','كهف جبل أحد','Uhud Mountain Cave',24.5117,39.6130,45,'m',6,17,0,0,'h',0,'صعود شديد؛ الأفضل في الصباح','A steep climb; best in the morning'],
['artscenter','heritage','مركز المدينة للفنون','Madina Arts Center',24.4162,39.6097,45,'x',10,22,-1,0,'l',0,'معارض فنية','Art exhibitions'],
['maqsid','parks','مقصد قباء','Maqsid Quba',24.4372,39.6167,30,'e',6,24,0,0,'l',1,'ساحة ونافورة بجوار مسجد قباء','Plaza and fountain beside Quba Mosque'],
['hijrahwalk','parks','ممشى الهجرة','Al-Hijrah Walkway',24.4260,39.5971,60,'e',16,24,0,0,'m',1,'ممشى طويل تحيط به المقاهي','Long walkway lined with cafés'],
['aqiqwalk','parks','ممشى وادي العقيق','Wadi al-Aqiq Walkway',24.4826,39.5671,60,'e',16,24,0,0,'m',0,'',''],
['halimawalk','parks','ممشى حليمة السعدية (ممشى الألوان)','Colours Walk (Halimah al-Sa\'diyah)',24.4574,39.6878,45,'e',16,24,0,0,'m',0,'',''],
['reefbustan','parks','منتزه ريف البستان','Reef Al Bustan Park',24.4964,39.6030,60,'e',16,24,0,0,'l',0,'منتزه عائلي فيه ألعاب','Family park with games'],
['volcanic','parks','الحديقة البركانية','Volcanic Park',24.4301,39.6604,45,'e',16,24,0,0,'m',0,'بين الصخور البركانية','Among black volcanic rocks'],
['alqarrat','shop','مجمع القارات','Alqarrat Mall',24.4943,39.6011,75,'e',10,24,-1,1,'l',0,'',''],
['manar','shop','المنار مول','Al Manar Mall',24.4604,39.5849,75,'e',10,24,-1,1,'l',0,'',''],
['aliat','shop','العالية مول (كنان)','Aliat Mall (Kinan)',24.4150,39.6190,75,'e',10,24,-1,2,'l',0,'',''],
['mac','shop','ماك سنتر','Mac Center',24.4653,39.6513,60,'e',10,24,-1,1,'l',0,'',''],
['anwar','shop','أنوار المدينة مول','Anwar Al Madinah Mall',24.4711,39.6079,45,'e',9,24,-1,1,'l',0,'قرب الحرم','Near the Haram'],
['khatqafz','fun','خط القفز (ترامبولين)','Khat al-Qafz (trampoline park)',24.4812,39.6568,60,'e',16,24,-1,1,'l',0,'',''],
['landactive','fun','لاند أكتف','Land Active',24.5116,39.6992,75,'e',16,24,-1,1,'l',0,'صالة ألعاب حركية','Indoor activity park'],
['funtory','fun','فنتوري','Funtory',24.4504,39.5560,75,'e',16,24,-1,1,'l',0,'ألعاب حركية وتعليمية للأطفال','Active and learning games for children'],
/* more in Al-Awali and the east (Google Maps, 21 Dec 2026; hours approximate) */
['qurayza','heritage','جبل بني قريظة','Jabal Bani Qurayza',24.4316,39.6599,30,'m',6,18,0,0,'m',0,'ديار بني قريظة في العوالي','Where the Banu Qurayza lived, in Al-Awali'],
['shuran','parks','مسارات شوران','Shuran Trails',24.4096,39.6455,60,'e',16,23,0,0,'h',0,'مسارات مشي في التلال','Walking trails in the hills'],
['muqrin','parks','ممشى الأمير مقرن بن عبدالعزيز','Prince Muqrin bin Abdulaziz Walkway',24.4782,39.6508,45,'e',16,24,0,0,'m',0,'',''],
['kfdpark','parks','حديقة مخطط الملك فهد','King Fahd District Park',24.5044,39.6901,60,'e',16,24,0,0,'l',0,'',''],
['happy','fun','هابي للمرح','Happy Fun',24.4042,39.6533,90,'e',16,24,-1,1,'l',1,'مدينة ملاهٍ عائلية','Family amusement park'],
['escape','fun','وقت الهروب','Escape Time',24.4745,39.6474,75,'e',14,24,-1,2,'l',0,'غرف هروب، احجز مسبقاً','Escape rooms; book ahead'],
['familymall','shop','مجمع العائلة الدائري','Family Mall (Ring Road)',24.4811,39.6563,60,'e',10,24,-1,1,'l',0,'',''],
['basmat','shop','بصمة الحرم (كل شيء 5 ريال)','Basmat Al-Haram (everything 5 riyals)',24.4428,39.6362,45,'e',9,24,-1,0,'l',0,'هدايا بأسعار مخفضة','Bargain gifts'],
/* more in the west and north (Google Maps, 22 Dec 2026) */
['overlook','parks','مطل العزيزية','Aziziyah Overlook',24.4510,39.5541,45,'e',0,24,0,0,'m',1,'إطلالة على المدينة، والأجمل وقت الغروب','View over the city, best at sunset'],
['medpark','parks','منتزه المدينة','Medina Park',24.5320,39.5963,60,'e',16,24,0,0,'l',0,'منتزه عائلي في الشمال','Family park in the north'],
['chuck','fun','تشكي تشيز','Chuck E. Cheese',24.4867,39.5867,90,'e',14,24,-1,2,'l',0,'ألعاب أطفال ووجبات','Children\'s games and food'],
['kinetic','fun','كاينتك (طريق السلام)','Kinetic (Al-Salam Road)',24.4865,39.5295,75,'e',16,24,-1,1,'l',0,'صالة ألعاب حركية','Active games park'],
['sultana','shop','حدائق سلطانة مول','Sultanah Gardens Mall',24.4826,39.5723,45,'e',10,24,-1,1,'l',0,'',''],
/* more near Uhud and the south (Google Maps, 22 Dec 2026) */
['maharis','parks','مهاريس جبل أحد','Maharis of Uhud',24.5155,39.6147,40,'m',6,18,0,0,'h',0,'تجاويف صخرية يتجمع فيها ماء المطر','Rock hollows that hold rainwater'],
['mazaya','shop','مزايا مول','Mazaya Mall',24.4847,39.6105,45,'e',8,24,-1,1,'l',0,'',''],
['qubablvd','shop','بوليفارد قباء','Quba Boulevard',24.4078,39.6257,60,'e',10,24,-1,1,'l',0,'شارع تسوق مفتوح فيه مطاعم','Open-air shopping street with restaurants'],
['hakaya','shop','حكاية الحي التراثي','Hakaya Heritage Market',24.4173,39.6097,45,'e',14,25,-1,1,'l',0,'سوق بطابع تراثي بجوار حديقة الملك فهد','Heritage-style market by King Fahd Park'],
['nemo','fun','ملاهي نيمو لاند','Nemo Land',24.3783,39.6188,75,'e',15,24,-1,1,'l',0,'ملاهي أطفال','Children\'s rides'],
['drivemode','fun','درايف مود','Drive Mode',24.4157,39.5898,60,'e',16,28,-1,1,'l',0,'ألعاب قيادة','Driving games'],
/* more in Quba and the central area (Google Maps, 22 Dec 2026) */
['manuscripts','heritage','معرض الحرمين الشريفين (المخطوطات النادرة)','Haramain Rare Manuscripts Exhibition',24.4662,39.6116,40,'x',8,20.5,-1,0,'l',0,'مخطوطات نادرة للمصحف','Rare Qur\'an manuscripts'],
['ihab','heritage','بئر إهاب (بيت فاطمة بنت الحسين)','Bir Ihab (House of Fatima bint al-Husayn)',24.4554,39.5922,20,'m',6,22,0,0,'l',0,'',''],
['qubacastle','heritage','قلعة قباء','Quba Castle',24.4475,39.6127,20,'m',6,22,0,0,'l',0,'',''],
['qubasouq','shop','سوق قباء المدينة','Quba City Souq',24.4388,39.6180,40,'m',7,19,-1,1,'l',0,'سوق بجوار مسجد قباء','Market next to Quba Mosque'],
['oberoi','shop','مول أوبروي التجاري','Oberoi Mall',24.4714,39.6130,40,'e',9,24,-1,1,'l',0,'',''],
['citymall','shop','سيتي مول','City Mall',24.4569,39.6087,45,'e',16.5,24,-1,1,'l',0,'',''],
/* more in Al-Awali (Google Maps, 22 Dec 2026) */
['haras','heritage','بئر حرس (بئر علي)','Bir Haras (Bir Ali)',24.4452,39.6271,20,'m',6,22,0,0,'l',0,'بئر تاريخية بين مزارع العوالي','Historic well in the Al-Awali farms'],
['awffarm','parks','مزرعة الصحابي عبدالرحمن بن عوف','Abdulrahman ibn Awf Farm',24.4341,39.6299,45,'m',8.75,24,-1,1,'m',0,'مزرعة ومحل تمور','Date farm and shop'],
['khawaja','parks','عجوة العالية (مزارع خواجة)','Ajwa Al-Aliya (Khawaja Farms)',24.4328,39.6232,45,'m',7,22,-1,1,'m',0,'مزرعة عجوة','Ajwa farm'],
['badrani','fun','ملاهي الطفل المغامر (البدراني)','Al-Tifl al-Mughamir (Al-Badrani)',24.4470,39.6806,60,'e',16,24,-1,1,'l',0,'ملاهي أطفال','Children\'s rides'],
/* more in the east and north (Google Maps, 22 Dec 2026) */
['jabalpark','parks','حديقة الجبل','Al-Jabal Park',24.5135,39.6929,60,'e',16,24,0,0,'m',0,'حديقة كبيرة على سفح جبل','Large hillside park'],
['oyouncastle','heritage','قلعة العيون العثمانية','Al-Oyoun Ottoman Castle',24.5031,39.6004,20,'m',6,22,0,0,'l',0,'بقايا قلعة عثمانية','Ruins of an Ottoman fort'],
/* more in the west (Google Maps, 22 Dec 2026) */
['urwawell','heritage','بئر عروة','Urwa Well',24.4499,39.5799,20,'m',6,22,0,0,'l',0,'بئر عروة بن الزبير قرب قصره','Well of Urwa ibn al-Zubayr, near his palace'],
['khandaq','heritage','موقع معركة الخندق','Battle of the Trench Site',24.4769,39.5954,20,'m',6,22,0,0,'l',0,'بجوار المساجد السبعة','By the Seven Mosques'],
/* more near Uhud and the south, second pass (Google Maps, 22 Dec 2026) */
['ainiyah','shop','سوق العينية التراثي','Al-Ainiyah Heritage Market',24.4180,39.6104,45,'e',18,24,-1,1,'l',0,'سوق تراثي مسائي بجوار حديقة الملك فهد','Evening heritage market by King Fahd Park'],
['ibnfarm','parks','مزرعة ابن المدينة للمنتجات العضوية','Ibn Al-Madinah Organic Farm',24.4286,39.5578,40,'m',6.5,20.5,-1,1,'m',0,'مزرعة منتجات عضوية','Organic produce farm'],
/* more in Quba and the central area, second pass (Google Maps, 22 Dec 2026) */
['qubawsouq','shop','سوق بركة المدينة (ممشى قباء)','Quba Walkway Souq',24.4411,39.6161,40,'e',8,24,-1,1,'l',0,'سوق هدايا وتمور على ممشى قباء','Souvenirs and dates on the Quba walkway'],
['hayy','heritage','مشروع الحي','Al-Hayy Project',24.4579,39.6015,30,'m',6,22,0,0,'l',0,'حي مدني قديم مُرمَّم','Restored old Madinah neighbourhood'],
/* more in the east and north, second pass (Google Maps, 22 Dec 2026) */
['haraj','shop','حراج المدينة','Haraj Al-Madinah',24.5490,39.5977,45,'e',8,24,-1,1,'l',0,'سوق كبير للمستعمل والبضائع المخفّضة','Big second-hand and bargain market'],
['jurfpark','parks','منتزه وادي قناة (الجرف)','Wadi Qanat Park (Al-Jurf)',24.5133,39.5907,60,'e',16,24,0,0,'m',0,'منتزه أخضر على امتداد وادي قناة','Green park along the Wadi Qanat valley'],
];
const P = {};
PL.forEach(r => { const [id,cat,ar,en,lat,lng,dur,slot,open,close,cost,price,walk,pri,nar,nen,mq] = r; P[id] = {id,cat,ar,en,lat,lng,dur,slot,open,close,cost,price,walk,pri,nar,nen,mq} });
const PLACES = PL.map(r => P[r[0]]);
/* ساعات خاصة بأيام معينة (تقريبية، يجب التحقق منها) | day-specific hours (approximate, verify)
   day: 5 = Friday. [opens, closes] or null = closed that day. Most museums, markets and malls open after Jumu'ah. */
const DAY_HOURS = {
  5: {seerah:[16,22], archexh:[16,21], darmadinah:[16,21], hejaz:[16,22], quranc:null, datemkt:[16,22], datefarm:[16,18],
      souq:[16,24], mall:[16,24], safiyyah:[16,23], creation:[16,23], khair:[16,23], sirah:[16,23], qisat:[16,24], majidi:[16,24], alnoor:[16,24], qubafront:[16,24], funday:[16,24],
      empire:[16,24], pinz:[16,28], bowlwood:[17.5,24.5], bowlplanet:[17,28], trend:[17,29], marsa:[14,29], billibar:[16,28.5], sparkys:[16,24], sparkys2:[16,24], hokair:[16,24], gamesclub:[16,26]}
};
/* ساعات العمل من خرائط Google (21 ديسمبر 2026) لكل يوم | opening hours from Google Maps, checked 21 December 2026, per day of the week.
   d = every day not listed; 0 Sunday, 1 Monday … 4 Thursday, 5 Friday, 6 Saturday; null = closed that day.
   Four numbers mean a break in the day: [opens, closes, opens again, closes]. Hours past 24 are after midnight (26 = 2:00 am).
   These win over the opens/closes in PL and over DAY_HOURS. Places missing here had no hours on Google Maps. */
const GHOURS = {
  saqifa:{d:[7.5,16.75], 5:[7.5,11.25,13.25,16.75], 6:null, 0:null}, seerah:{d:[8,22.5], 5:[13,22.5], 6:[16,23.5]},
  archexh:{d:[10,19], 5:null}, darmadinah:{d:[11,18], 5:null}, quranc:{d:[6.17,12,14,19], 5:[15,19], 6:[7,11,15,19]},
  datemkt:{d:[6,24]}, mall:{d:[9,25]}, safiyyah:{d:[7,23.5], 5:[13,24]}, creation:{d:[7,23.5], 5:[13,24]},
  sirah:{d:[5,12,16,23.5]}, urwa:{d:[8,18], 5:[22,24]}, ghars:{d:[16,24]}, alnoor:{d:[10,23.5], 5:[14,24]}, qubasq:{d:[0,24], 6:null},
  sparkys:{d:[10,23.5], 4:[10,24.5], 5:[14,24.5]}, sparkys2:{d:[15.5,23], 4:[15.5,24], 5:[15.5,24], 6:[14.5,23]},
  hokair:{d:[15.5,23], 4:[15.5,24], 5:[15.5,24], 6:[14.5,23]}, mustazil:{d:[5,13.33,16.5,23.33], 5:[5,13,16.5,23.33]},
  marbad:{d:[16.5,23], 5:null}, callig:{d:[9.5,21], 5:[16,21], 6:[9.5,25]}, amoudi:{d:[8,21], 5:[15,21]},
  artscenter:{d:[17,23], 0:null}, alqarrat:{d:[8,25], 5:[14,25]}, manar:{d:[9,23], 5:[13,23]}, aliat:{d:[9.5,24], 5:[14,24]},
  funtory:{d:[16.5,24], 4:[16.5,26], 5:[16.5,26]}, pinz:{d:[16,26], 4:[16,28], 5:[16,28]},
  bowlwood:{d:[17.5,29.5], 3:null, 4:[17.5,25], 5:[17.5,24.5]}, bowlplanet:{d:[17,26], 2:[17,24], 4:[17,28], 5:[17,28]},
  trend:{d:[17,29]}, marsa:{d:[14,29]}, billibar:{d:[13,28.5], 5:[16,28.5]}, landactive:{d:[16,24], 4:[16,25], 5:[16,25]},
  khatqafz:{d:[16,24], 4:[16,25], 5:[16,25]}, uhudview:{d:[9,18.5]}, ihn:{d:[9,24], 5:null}, faqir:{d:[9,17], 5:[13,17]},
  reefbustan:{d:[16,25.5], 4:[16,26], 5:[16,26]}, gamesclub:{d:[17,26], 4:[17,28], 5:[17,28], 6:[17,27]},
  happy:{d:[15,24]}, escape:{d:[16,24], 0:null}, familymall:{d:[8,25], 5:[16,25]}, basmat:{d:[7.5,26.5], 5:[14,26.5]},
  chuck:{d:[14,24], 4:[12,25], 5:[13,25]}, kinetic:{d:[16,24], 5:[14,24], 6:[14,24]}, sultana:{d:[10,24], 5:[16,24]},
  mazaya:{d:[8,24]}, qubablvd:{d:[10,24], 5:[16,24]}, hakaya:{d:[14,25]}, nemo:{d:[15,24], 4:[16,25], 5:[16,25]}, drivemode:{d:[16,28]},
  manuscripts:{d:[8,20.5], 5:null}, qubasouq:{d:[7,19]}, oberoi:{d:[9,24]}, citymall:{d:[9.25,12,16.5,24], 5:[16.5,24]},
  awffarm:{d:[8.75,24], 0:[8.75,24.75], 5:null}, khawaja:{d:[7,22]}, badrani:{d:[16,24]},
  ainiyah:{d:[18,24], 2:null, 6:[18,25]}, ibnfarm:{d:[6.5,13,15.5,20.5], 1:[6.5,13,15.5,21], 5:null},
  // not on Google Maps: Empire's first show is about 10 am (elCinema) and the mall closes at 1 am; Khair Al-Khalq is in the As Safiyyah building, so its hours
  empire:{d:[10,25], 5:[14,25]}, khair:{d:[7,23.5], 5:[13,24]}
};
/* closed for now: the Hejaz Railway Museum is marked permanently closed on Google Maps, and the Madinah Museum in the same old station is closed for refurbishment (2026) */
const CLOSED = new Set(['hejaz','madmuseum']);
/* Al-Baqi' has no fixed hours: it opens to men after Fajr (about two and a half hours) and after Asr (about an hour), so its hours follow the prayer times (pt, minutes) */
const baqiHours = pt => [(pt.fajr+10)/60, (pt.fajr+150)/60, (pt.asr+10)/60, (pt.asr+60)/60];
const PTC = {}, ptOf = c => { if (!PTC[c.start]){ const dt = toD(c.start); PTC[c.start] = prayerTimes(dt.getUTCFullYear(), dt.getUTCMonth()+1, dt.getUTCDate(), hijriMonth(dt) === 9) } return PTC[c.start] };
const dow = c => toD(c.start).getUTCDay();
// hours past 24 run into the next morning (26 = 2:00 am); a place open around the clock stays open after midnight too
function hoursOn(p, wd, pt){
  if (CLOSED.has(p.id)) return null;
  if (p.id === 'baqi' && pt) return baqiHours(pt);
  const g = GHOURS[p.id], d = DAY_HOURS[wd], base = g && 'd' in g ? g.d : d && p.id in d ? d[p.id] : [p.open, p.close];
  const h = g && wd in g ? g[wd] : base; if (!h) return null;
  return h.length === 2 && h[0] === 0 && h[1] >= 24 ? [0,48] : h.map(x => Math.round(x*60)/60) }
// the first start at or after minute s when a visit of n minutes fits inside the opening hours h (from hoursOn), or -1
function fitIn(h, s, n){ for (let i = 0; i < h.length; i += 2){ const a = Math.max(s, h[i]*60); if (a+n <= h[i+1]*60) return a } return -1 }
/* mosques are not an interest: the visitor meets them at prayer times (prayPlan), so rows with cat 'mosques' are never picked as visits */
const CATS = ['haram','heritage','shop','parks','fun'], ICON = {heritage:'🏛',fun:'🎳',haram:'🕌',mosques:'🧭',battle:'⛰',museums:'🏛',food:'🍯',shop:'🛍',parks:'🌳'};
const KIDS = ['qubawalk','kfpark','mall','datefarm','hejaz','seerah','aqiq','datemkt','funday','qisat','safiyyah','creation','princepark','qubafront','alnoor','qwpark','empire','pinz','bowlwood','bowlplanet','sparkys','sparkys2','hokair'];
const AREA = {central:{lat:24.4680,lng:39.6110},north:{lat:24.4950,lng:39.6100},east:{lat:24.4700,lng:39.6450},south:{lat:24.4420,lng:39.6170},west:{lat:24.4820,lng:39.5800}};
const AREA_ICON = {central:'🕌',north:'⬆',east:'➡',south:'⬇',west:'⬅'};
const HARAM = P.nabawi;
const MEAL = {breakfast:{low:15,mid:35,high:80}, lunch:{low:30,mid:60,high:150}, dinner:{low:25,mid:60,high:150}, coffee:{low:10,mid:25,high:45}, late:{low:10,mid:25,high:45}};
const nm = p => lang === 'ar' ? p.ar : p.en;
const note = p => lang === 'ar' ? p.nar : p.nen;

/* ---------- أوقات الصلاة | prayer times ----------
   Umm al-Qura: Fajr 18.5°, Isha = Maghrib + 90 min (120 in Ramadan), Asr standard. Madinah, UTC+3. */
const RAD = Math.PI/180;
const dsin=d=>Math.sin(d*RAD), dcos=d=>Math.cos(d*RAD), dtan=d=>Math.tan(d*RAD);
const dasin=x=>Math.asin(x)/RAD, dacos=x=>Math.acos(Math.max(-1,Math.min(1,x)))/RAD, datan2=(y,x)=>Math.atan2(y,x)/RAD, dacot=x=>Math.atan(1/x)/RAD;
const fixA = (a,b) => { a -= b*Math.floor(a/b); return a < 0 ? a+b : a };
function julian(y,m,d){ if (m <= 2){ y--; m += 12 } const A = Math.floor(y/100), B = 2-A+Math.floor(A/4); return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5 }
function sunPos(jd){
  const D = jd-2451545, g = fixA(357.529+0.98560028*D,360), q = fixA(280.459+0.98564736*D,360);
  const Lg = fixA(q+1.915*dsin(g)+0.020*dsin(2*g),360), e = 23.439-0.00000036*D, RA = datan2(dcos(e)*dsin(Lg),dcos(Lg))/15;
  return { decl: dasin(dsin(e)*dsin(Lg)), eqt: q/15-fixA(RA,24) };
}
function prayerTimes(y,m,d,ram){
  const LAT = 24.4672, LNG = 39.6112, TZ = 3, jd = julian(y,m,d)-LNG/(15*24);
  const mid = t => fixA(12-sunPos(jd+t).eqt,24);
  const ang = (a,t,ccw) => { const {decl} = sunPos(jd+t), T = dacos((-dsin(a)-dsin(decl)*dsin(LAT))/(dcos(decl)*dcos(LAT)))/15; return mid(t)+(ccw?-T:T) };
  const asr = t => { const {decl} = sunPos(jd+t); return ang(-dacot(1+dtan(Math.abs(LAT-decl))),t) };
  let t = {fajr:5,sunrise:6,dhuhr:12,asr:13,maghrib:18};
  for (let i = 0; i < 2; i++){ const p = {}; for (const k in t) p[k] = t[k]/24;
    t = {fajr:ang(18.5,p.fajr,1),sunrise:ang(0.833,p.sunrise,1),dhuhr:mid(p.dhuhr),asr:asr(p.asr),maghrib:ang(0.833,p.maghrib)} }
  const o = {}; for (const k in t) o[k] = Math.round((t[k]+TZ-LNG/15)*60);
  o.isha = o.maghrib+(ram?120:90); return o;
}
function hijriMonth(dt){ try { return +new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{month:'numeric',timeZone:'UTC'}).format(dt) } catch(e){ return 0 } }
function fmtHijri(dt){ try { return new Intl.DateTimeFormat((lang==='ar'?'ar-SA':'en')+'-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(dt) } catch(e){ return '' } }
function fmtDate(dt,short){ return dt.toLocaleDateString(lang==='ar'?'ar-SA-u-ca-gregory-nu-latn':'en-GB', short?{weekday:'short',day:'numeric',timeZone:'UTC'}:{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'}) }
function tf(m){ m = Math.round(m); const h = Math.floor(m/60)%24, mi = ((m%60)+60)%60, pm = h >= 12; return (h%12||12)+':'+pad(mi)+' '+(lang==='ar'?(pm?'م':'ص'):(pm?'pm':'am')) }

/* ---------- التنقل | travel ---------- */
function km(a,b){ const dLat=(b.lat-a.lat)*RAD, dLng=(b.lng-a.lng)*RAD, x=Math.sin(dLat/2)**2+Math.cos(a.lat*RAD)*Math.cos(b.lat*RAD)*Math.sin(dLng/2)**2; return 6371*2*Math.atan2(Math.sqrt(x),Math.sqrt(1-x))*1.3 }
// t: the minute of the day the trip starts (used to skip bus routes that are not running then)
// how far the visitor is asked to walk: about 20 minutes, less in the midday heat (12-4 pm) and for elderly travellers
// limited walking or a wheelchair (access): a ride for anything over about 300 m
const slow = c => c.elderly || c.access;
const walkKm = (c,t) => c.access ? 0.3 : c.elderly ? 0.6 : t != null && t >= 720 && t < 960 ? 1.1 : 1.6;
function travel(c,a,b,t){ const k = km(a,b); if (k < 0.15) return {min:0,k};
  const walkMin = k/(slow(c)?3:4.5)*60;
  if (k <= walkKm(c,t)) return {min:ceil5(walkMin),mode:'walk',k};
  // own car: drive + parking; otherwise a taxi or ride app
  if (c.transport === 'car') return {min:ceil5(10+k/25*60),mode:'car',k};
  // bus: a real Madinah Bus route (walk to the stop, wait, ride, walk on); walk if that is quicker; taxi if no route fits
  if (c.transport === 'bus'){ const bt = busTrip(c,a,b,t);
    if (bt && bt.min < walkMin) return {min:ceil5(bt.min),mode:'bus',k,bus:bt};
    if (walkMin <= 25 && !c.access) return {min:ceil5(walkMin),mode:'walk',k};
    return {min:ceil5(10+k/25*60),mode:'taxi',k,noBus:true} }
  return {min:ceil5(10+k/25*60),mode:'taxi',k} }

/* ---------- حافلات المدينة | Madinah Bus trips ----------
   Uses BUS_STOPS and BUS_ROUTES from buses.js (official map). Times are estimates: walking to the stop, half the time between
   buses as the wait, about 20 km/h on board plus half a minute a stop, and 4 minutes to change buses.
   The official map gives each route's hours a day but not its start time: routes not running 24 hours are taken to start at 6:00 am. */
const BS = {}; BUS_STOPS.forEach(([id,ar,en,lat,lng,routes]) => BS[id] = {id,ar,en,lat,lng,routes});
const BR = BUS_ROUTES.filter(r => r[6].length > 1).map(([no,from,to,every,hours,color,seq]) => {
  if (seq[0] !== seq[seq.length-1]) seq = [...seq, ...seq.slice(0,-1).reverse()];   // one-way list (route 400): the bus comes back the same way
  const L = seq.length-1, cum = [0], pos = {};
  for (let i = 1; i <= L; i++) cum.push(cum[i-1]+km(BS[seq[i-1]],BS[seq[i]]));
  for (let i = 0; i < L; i++) (pos[seq[i]] = pos[seq[i]] || []).push(i);
  let turn = 0; for (let i = 0; i < L; i++) if (km(BS[seq[0]],BS[seq[i]]) > km(BS[seq[0]],BS[seq[turn]])) turn = i;
  return {no,every,hours,color,seq,L,cum,pos,turn};
});
const BRN = {}; BR.forEach(r => BRN[r.no] = r);
function busRuns(r,t){ if (r.hours >= 24 || t == null) return true; const m = ((t%1440)+1440)%1440, e = 360+r.hours*60; return (m >= 360 && m < e) || m+1440 < e }
// ride from position i, k stops on (the routes are loops: out and back)
function busRide(r,i,k){ const j = (i+k)%r.L, d = j > i ? r.cum[j]-r.cum[i] : r.cum[r.L]-r.cum[i]+r.cum[j]; return d/20*60+k*0.5 }
const busToward = (r,i) => BS[i < r.turn ? r.seq[r.turn] : r.seq[0]];
function nearStops(p,c,maxKm){ const sp = slow(c)?3:4.5;
  return BUS_STOPS.map(s => ({s:BS[s[0]], k:km(p,BS[s[0]])})).filter(x => x.k <= maxKm).sort((x,y) => x.k-y.k).map(x => ({...x, w:x.k/sp*60})) }
const BT = {};
function busTrip(c,a,b,t){
  const runs = BR.filter(r => busRuns(r,t)), key = [a.lat,a.lng,b.lat,b.lng,c.access?2:c.elderly?1:0,runs.map(r => r.no).join('.')].join();
  if (key in BT) return BT[key];
  const R = c.access?0.4:c.elderly?0.8:1.3, A = nearStops(a,c,R), B = {}; nearStops(b,c,R).forEach(x => B[x.s.id] = x);
  // best ride from each position of each route to a stop near b
  const toB = {}; for (const r of runs){ toB[r.no] = r.seq.slice(0,r.L).map((_,i) => { let o = null;
    for (let k = 1; k < r.L; k++){ const j = (i+k)%r.L, end = B[r.seq[j]]; if (!end) continue;
      const m = busRide(r,i,k)+end.w; if (!o || m < o.m) o = {m,j,k,end} } return o }) }
  let best = null;
  const leg = (r,i,j,k) => ({no:r.no,color:r.color,every:r.every,on:BS[r.seq[i]],off:BS[r.seq[j]],n:k,dir:busToward(r,i)});
  for (const r of runs) for (const o of A) for (const i of r.pos[o.s.id] || []){
    const start = o.w+r.every/2, d = toB[r.no][i];
    if (d && (!best || start+d.m < best.min)) best = {min:start+d.m, walk1:o.w, walk2:d.end.w, legs:[leg(r,i,d.j,d.k)]};
    // one change of bus
    for (let k = 1; k < r.L; k++){ const j = (i+k)%r.L, s = r.seq[j], t1 = start+busRide(r,i,k)+4;
      if (best && t1 >= best.min) continue;
      for (const no2 of BS[s].routes){ const r2 = BRN[no2]; if (!r2 || r2 === r || !toB[no2]) continue;
        for (const i2 of r2.pos[s] || []){ const d2 = toB[no2][i2]; if (!d2) continue; const m = t1+r2.every/2+d2.m;
          if (!best || m < best.min) best = {min:m, walk1:o.w, walk2:d2.end.w, legs:[leg(r,i,j,k), leg(r2,i2,d2.j,d2.k)]} } } } }
  return BT[key] = best;
}
// c.from: where a plan made again during the day starts (the live view), instead of where the visitor stays
const stay = c => c.from || AREA[c.area] || AREA.central;
// how long a visit takes: longer at a relaxed pace or with limited walking, shorter when packed; with children, museums are shorter and the rest a little longer
const PACE = {relaxed:1.3, balanced:1, packed:0.85};
const dur = (a,c) => Math.round(a.dur*(slow(c)?1.2:1)*(c.withKids ? (kindOf(a) === 'museum' ? 0.75 : 1.1) : 1)*(PACE[c.pace] || 1)/5)*5;
/* outdoor places (parks, nature, farms, open historic sites) are visited only before 12 pm or after 4 pm, out of the midday heat */
const OUT_IDS = new Set(['hayy','urwawell','khandaq','oyouncastle','haras','ihab','qubacastle','qurayza','waqif','uhudcave','uhud','rumat','baqi','ghars','rumah','banihara','saqifa','khatam','ihn','faqir','mustazil']), HEAT = [720, 960];
const isOutdoor = p => p.cat === 'parks' || OUT_IDS.has(p.id);
const inHeat = (s,e) => s < HEAT[1] && e > HEAT[0];
// open on the chosen day, and open for at least the visit length inside the chosen from–to window (outside the midday heat if outdoors)
function openInWindow(p,c){ const h = hoursOn(p,dow(c),ptOf(c)); if (!h) return false;
  const n = dur(p,c);
  for (let i = 0; i < h.length; i += 2){ const a = Math.max(h[i]*60,toM(c.startTime)), b = Math.min(h[i+1]*60,endM(c));
    if (isOutdoor(p) ? Math.min(b,HEAT[0])-a >= n || b-Math.max(a,HEAT[1]) >= n : b-a >= n) return true }
  return false }
function allowed(p,c){ return !blockedWhy(p,c) }
function blockedWhy(p,c){
  if (slow(c) && p.walk === 'h') return T('noElderly');
  if (p.price > {low:1,mid:2,high:3}[c.budget]) return T('overBudget');
  if (CLOSED.has(p.id)) return T('closedNow');
  if (!hoursOn(p,dow(c),ptOf(c))) return T('closedDay');
  if (!openInWindow(p,c)) return T('closedTime');
  return '';
}
function hoursTxt(p,c){ if (CLOSED.has(p.id)) return T('closedNow'); const h = hoursOn(p,dow(c),ptOf(c)); if (!h) return T('closedDay'); if (h[0] === 0 && h[1] >= 24) return T('open24');
  const w = []; for (let i = 0; i < h.length; i += 2) w.push(tf(h[i]*60)+' – '+tf(h[i+1]*60)); return w.join(lang === 'ar' ? '، ' : ', ')+(p.id === 'baqi' ? ' ('+T('baqiH')+')' : '') }

/* ---------- الأيام والأوقات الثابتة | days and fixed blocks ---------- */
function tripDays(c){ return 1 }
function nDaysTxt(n){ return n === 1 ? T('d1') : n === 2 ? T('d2') : n+' '+T('days') }
// an end time at or before the start time is on the next day (a late-night plan), up to LATE_END
const LATE_END = 4*60;
function endM(c){ const s = toM(c.startTime), e = toM(c.endTime); return e <= s ? e+1440 : e }
function spanTxt(c){ return tf(toM(c.startTime))+' – '+tf(toM(c.endTime)) }
// the plan covers one day, from the chosen start time to the chosen end time
function dayList(c){
  const dt = toD(c.start), wd = dt.getUTCDay();
  return [{i:0, dt, wd, fri:wd===5, start:toM(c.startTime), end:endM(c),
           pt:prayerTimes(dt.getUTCFullYear(),dt.getUTCMonth()+1,dt.getUTCDate(),hijriMonth(dt)===9)}];
}
/* ---------- أين يصلي الزائر | where the visitor prays ----------
   At Masjid an-Nabawi only when they are near it; otherwise the nearest historic mosque (from the places guide) if it is
   close, otherwise simply the nearest mosque, with no travel. */
const NEAR_HARAM = 1.5, HIST_KM = 2.5, HIST_MIN = 20;
let HMOSQ = null;
function histMosques(){
  if (HMOSQ) return HMOSQ;
  // the planner's own historic mosques (with their notes), then any other mosque in the places guide that is not one of them
  HMOSQ = PLACES.filter(p => p.cat === 'mosques' && p.id !== 'miqat').map(p => ({lat:p.lat, lng:p.lng, ar:p.ar, en:p.en, nar:p.nar, nen:p.nen}));
  if (typeof G !== 'undefined') for (const g of G){
    if (!g.lat || !(g[0] === 'holy' || (g[0] === 'history' && /Mosque|Masjid/.test(g[1]))) || /Nabawi|Baqi|Dhul Hulaifah|Miqat/.test(g[1])) continue;
    if (!HMOSQ.some(m => km(m, g) < 0.4)) HMOSQ.push({lat:g.lat, lng:g.lng, ar:g[2], en:g[1]}) }
  return HMOSQ;
}
// every prayer is at a mosque with a name: when no historic mosque fits, the nearest neighbourhood mosque (MOSQ in places.js, from
// OpenStreetMap) to the given point that is not used yet today
let LMOSQ = null;
function localMosque(pt, used){
  if (!LMOSQ) LMOSQ = (typeof MOSQ !== 'undefined' ? MOSQ : []).map(m => ({lat:m[0], lng:m[1], ar:m[2], en:m[3], local:true}));
  let best = null, bk = 1e9;
  for (const m of LMOSQ){ const k = km(pt,m); if (k < bk && !(used && used.has(m.en))){ bk = k; best = m } }
  return best }
// f: a prayer block; from: where the visitor is just before it; t (optional): when they leave from there.
// With t, a place they cannot reach in time is skipped for the next one: the Haram, then a historic mosque, then the nearest mosque.
// used (optional): the mosques already prayed at today ('haram' for Masjid an-Nabawi), so each prayer is at a different one
// hint (optional): the next stop in the plan {lat,lng,name:[ar,en]}: with no named mosque close by, the visitor heads there and prays at a
// mosque near it (a named one within 1 km if there is one), so the trip goes on from there instead of praying first and riding after
function prayPlan(f,from,c,t,used,hint){
  const j = f.k === 'jumuah', opts = [];
  if (km(from,HARAM) <= NEAR_HARAM && !(used && used.has('haram'))) opts.push({at:'haram', loc:HARAM, start:f.adhan-(j?45:15), dur:j?90:40});
  // after a prayer swap the visitor's next stop is known (c.prayTo): the mosque with the least detour on the way there comes first
  const to = c && c.prayTo && c.prayTo[f.k], ab = to ? km(from,to) : 0, far = m => to && ab > 0.2 ? km(from,m)+km(m,to)-ab+0.5*Math.min(km(from,m), km(m,to)) : km(from,m);
  let best = null, bk = HIST_KM;
  for (const m of histMosques()){ const k = far(m); if (k <= bk && !(used && used.has(m.en))){ bk = k; best = m } }
  // by: the latest arrival that still counts as on time (the adhan; for Friday, 10 minutes before it). Aiming 10 minutes early, but
  // arriving by the adhan beats a nameless nearby mosque
  if (best && travel(c,from,best,f.adhan-30).min <= HIST_MIN) opts.push({at:best, loc:best, start:f.adhan-(j?20:10), by:f.adhan-(j?10:0), dur:j?60:35});
  // heading to the next stop the visitor may arrive after the adhan, but at least 5 minutes before the iqama (the congregational prayer:
  // 20 minutes after the adhan in Madinah's mosques, 10 for Maghrib, 25 for Fajr; for Jumu'ah 10 minutes before the khutbah)
  const iq = j ? -10 : ({fajr:25, maghrib:10}[f.k] ?? 20)-5;
  if (hint){
    let hm = null, hk = 1;
    for (const m of histMosques()){ const k = km(hint,m); if (k <= hk && !(used && used.has(m.en))){ hk = k; hm = m } }
    const lm = !hm && localMosque(hint, used);
    opts.push(hm ? {at:hm, loc:hm, start:f.adhan-(j?20:10), by:f.adhan+iq, dur:j?60:35}
           : lm && km(hint,lm) <= 1.5 ? {at:lm, loc:lm, start:f.adhan-(j?20:5), by:f.adhan+iq, dur:j?60:30}
           : {at:null, loc:{lat:hint.lat, lng:hint.lng}, near:hint.name, start:f.adhan-(j?20:5), by:f.adhan+iq, dur:j?60:30}) }
  // last: the neighbourhood mosque nearest to where the visitor is; a nameless nearby one only when no named mosque is within 1.5 km
  const lm = localMosque(from, used);
  opts.push(lm && km(from,lm) <= 1.5 ? {at:lm, loc:lm, start:f.adhan-(j?20:5), by:f.adhan+iq, dur:j?60:30} : {at:null, loc:null, start:f.adhan-(j?20:5), dur:j?60:30});
  return t == null ? opts[0] : opts.find(o => t+(o.loc ? travel(c,from,o.loc,t).min : 0) <= (o.by ?? o.start)) || opts[opts.length-1];
}
function fixedBlocks(d,c){
  const f = [], pt = d.pt, meals = c.meals || ['lunch','dinner'], fits = b => b.start >= d.start && b.start+b.dur <= d.end;
  for (const k of ['fajr','dhuhr','asr','maghrib','isha']){
    const j = k === 'dhuhr' && d.fri;
    // start and length here are for a nearby mosque; layout() moves it once it knows where the visitor will be
    const b = {type:'prayer',k:j?'jumuah':k,adhan:pt[k],start:pt[k]-(j?20:5),dur:j?60:30,loc:null};
    const ok = fits(b); if (ok) f.push(b);
    // a meal follows its prayer; if the prayer is outside the hours, it goes at the usual time
    const meal = {dhuhr:['lunch',60,30], asr:['coffee',30,40], isha:['dinner',60,40]}[k];
    // (skipped when the plan starts more than 3 hours after its usual time: no lunch at 8 pm)
    if (meal && meals.includes(meal[0])){ const m = {type:'meal',k:meal[0],start:ok ? b.start+b.dur : Math.max(d.start,pt[k]+meal[2]),dur:meal[1],loc:null}; if (fits(m) && m.start <= pt[k]+meal[2]+180) f.push(m) }
  }
  if (meals.includes('breakfast')){ const m = {type:'meal',k:'breakfast',start:d.start,dur:45,loc:null}; if (m.start <= 660 && fits(m) && !f.some(x => x.start < m.start+m.dur && x.start+x.dur > m.start)) f.push(m) }
  // a late-night coffee at a café open after midnight, when the plan runs to 00:30 or later
  if (meals.includes('coffee') && d.end >= 1470){ const m = {type:'meal',k:'late',start:Math.max(d.start,1425),dur:45,loc:null}; if (fits(m) && !f.some(x => x.start < m.start+m.dur && x.start+x.dur > m.start)) f.push(m) }
  f.sort((a,b) => a.start-b.start);
  // drop a meal that would run into a prayer (with 20 minutes to get there), so prayers keep their time
  for (let i = f.length-1; i >= 0; i--){ const m = f[i];
    if (m.type === 'meal' && f.some(b => b.type === 'prayer' && b.adhan-(b.k === 'jumuah'?45:15) < m.start+m.dur+20 && b.start+b.dur > m.start)) f.splice(i,1) }
  f.push({type:'end',start:d.end,dur:0,loc:null});
  return f;
}

/* ---------- ترتيب الأنشطة في اليوم | lay activities into a day ---------- */
// the plan as shown: a first pass, then, for each prayer with no named mosque close by, a second pass that prays near the next stop
// instead. A prayer whose next stop changes in that pass loses its hint and the pass runs again (up to three times); the result is kept
// only if no visit is lost.
function layout(d,ids,c){
  const L = layoutPass(d,ids,c), hints = {}, its = L.items; let loc = stay(c);
  const at = x => x.type === 'act' ? P[x.id] : x.loc;
  for (let i = 0; i < its.length; i++){ const x = its[i];
    if (x.type === 'prayer' && !x.at && !x.loc){
      const n = its.slice(i+1).find(y => (y.type === 'act' && !y.haramPrayer) || (y.type === 'meal' && y.g));
      if (n && km(loc, at(n)) > 0.5) hints[x.k] = {lat:at(n).lat, lng:at(n).lng, name:n.type === 'act' ? [P[n.id].ar, P[n.id].en] : [n.g[2], n.g[1]]} }
    if (x.type !== 'travel' && at(x)) loc = at(x) }
  const n1 = L.items.filter(x => x.type === 'act').length;
  for (let k = 0; k < 3 && Object.keys(hints).length; k++){
    const L2 = layoutPass(d,ids,c,hints), bad = [];
    if (L2.items.filter(x => x.type === 'act').length < n1 || L2.overflow.length > L.overflow.length) return L;
    for (let i = 0; i < L2.items.length; i++){ const x = L2.items[i]; if (x.type !== 'prayer' || !hints[x.k] || !x.loc || x.at === 'haram') continue;
      const n = L2.items.slice(i+1).find(y => (y.type === 'act' && !y.haramPrayer) || (y.type === 'meal' && y.g));
      // (also when it leaves 45 minutes or more empty next to it: arriving early to a place that is not open yet, or no time left for a coffee break before it)
      const idle = (a,b) => !a || !b ? 0 : b.s-a.e-L2.items.filter(y => y.s >= a.e && y.e <= b.s).reduce((s,y) => s+y.e-y.s, 0);
      const np = L2.items.slice(i+1).find(y => y.type === 'prayer'), pp = L2.items.slice(0,i).reverse().find(y => y.type === 'prayer');
      if (!n || km(at(n), hints[x.k]) > 0.05 || idle(x,np) >= 45 || idle(pp,x) >= 45) bad.push(x.k) }
    if (!bad.length) return L2;
    for (const b of bad) delete hints[b] }
  return L;
}
function layoutPass(d,ids,c,hints){
  const items = [], q = ids.filter(id => P[id]).map(id => P[id]), H = q.find(a => a.id === 'nabawi'), eat = new Set(c.mealSkip || []), prayed = new Set(c.praySkip || []); let cur = d.start, loc = stay(c);
  const go = (to, s, tr) => { if (tr.min) items.push({type:'travel',s:s-tr.min,e:s,...tr}) };
  const fb = fixedBlocks(d,c);
  for (let fi = 0; fi < fb.length; fi++){
    const f = fb[fi], isP = f.type === 'prayer';
    // the Haram visit is planned around a prayer there, at the first prayer the visitor can reach it for:
    // the whole visit just before the prayer if it fits (wantH), otherwise pray there first and visit after (after)
    const hd = H && q.includes(H) ? dur(H,c) : 0, hs = isP ? f.adhan-(f.k === 'jumuah'?45:15) : 0;
    // (once a prayer has been at the Haram, the next prayers go to other mosques and the visit is planned like any other place)
    const reach = isP && hd > 0 && !prayed.has('haram') && cur+travel(c,loc,HARAM,cur).min <= hs;
    const wantH = reach && cur+travel(c,loc,HARAM,cur).min+hd <= hs, after = reach && !wantH;
    for (;;){
      let pick = -1, pl;
      // first try to keep the preferred prayer place; if nothing fits that way, let the visit fill the time and pray at a closer mosque
      for (const relax of isP ? [false, true] : [false]){ if (pick >= 0) break;
      for (let i = 0; i < q.length; i++){
        const a = q[i], h = hoursOn(a,d.wd,d.pt); if (!h || (a === H && f.type !== 'end' && !prayed.has('haram'))) continue;
        // the visit starts once the place is open and has to end before it closes (or before its midday break)
        const tr = travel(c,loc,a,cur); let s = fitIn(h, cur+tr.min, dur(a,c)); if (s < 0) continue;
        // outdoors: not between 12 and 4 pm; wait for 4 pm only if that is at most half an hour away
        if (isOutdoor(a) && inHeat(s, s+dur(a,c))){ if (HEAT[1]-s > 30) continue; s = fitIn(h, HEAT[1], dur(a,c)); if (s < 0) continue }
        const e = s+dur(a,c);
        let ok;
        if (wantH || after) ok = e+travel(c,a,HARAM,e).min+(wantH ? hd : 0) <= hs;
        else if (isP){ const pp = prayPlan(f,a,c,relax ? e : undefined,prayed,hints && hints[f.k]); ok = e+(pp.loc ? travel(c,a,pp.loc,e).min : 0) <= (pp.by ?? pp.start) }
        else ok = e+(f.loc ? travel(c,a,f.loc,e).min : 0) <= f.start;
        if (ok){ pick = i; pl = {a,tr,s,e}; break }
      } }
      if (pick < 0) break;
      go(pl.a, pl.s, pl.tr);
      items.push({type:'act',id:pl.a.id,s:pl.s,e:pl.e}); cur = pl.e; loc = pl.a; q.splice(pick,1);
    }
    if (wantH){ const tr = travel(c,loc,HARAM,cur), s = Math.max(cur+tr.min, hs-hd);
      go(HARAM, s, tr); items.push({type:'act',id:H.id,s,e:s+hd,haramPrayer:true}); cur = s+hd; loc = HARAM; q.splice(q.indexOf(H),1) }
    if (f.type === 'end') break;
    // nothing else fits before this prayer and at least 45 minutes would be left empty since the last prayer: a coffee break at a café close by
    if (isP && !wantH && !after && items.some(x => x.type === 'prayer') && typeof mealPlace === 'function'){
      const pp0 = prayPlan(f,loc,c,cur,prayed,hints && hints[f.k]), slack = pp0.start-(cur+(pp0.loc ? travel(c,loc,pp0.loc,cur).min : 0));
      // up to six cafés: the best-rated one may be too far to fit before the prayer (those tried and dropped stay out of the list for now)
      const skip = [];
      for (let k = 0; slack >= 45 && k < 6; k++){ const g = mealPlace(loc, eat, c, 'coffee', cur); if (!g) break;
        const gl = {lat:g.lat, lng:g.lng}, tr = travel(c,loc,gl,cur), s = cur+tr.min, pp = prayPlan(f,gl,c,s+30,prayed,hints && hints[f.k]), e = Math.min(s+60, pp.start-(pp.loc ? travel(c,gl,pp.loc,s+30).min : 0));
        if (e-s >= 30){ go(gl, s, tr); items.push({type:'meal',k:'coffee',rest:true,loc:gl,g,s,e}); cur = e; loc = gl; break }
        skip.push(mealChain(g)) }
      for (const x of skip) eat.delete(x) }
    if (isP){ const pp = after ? {at:'haram', loc:HARAM, start:hs, dur:f.k === 'jumuah'?90:40} : prayPlan(f,loc,c,cur,prayed,hints && hints[f.k]), tr = pp.loc ? travel(c,loc,pp.loc,cur) : {min:0}, s = Math.max(pp.start,cur+tr.min);
      if (pp.at) prayed.add(pp.at === 'haram' ? 'haram' : pp.at.en);
      // no named mosque close by: say which place the nearby mosque is close to (the last visit or meal), so each prayer reads as its own mosque
      const lastAt = !pp.at && !pp.near && [...items].reverse().find(x => x.type === 'act' || (x.type === 'meal' && x.g)), near = pp.near || (!lastAt ? null : lastAt.type === 'act' ? [P[lastAt.id].ar, P[lastAt.id].en] : [lastAt.g[2], lastAt.g[1]]);
      go(pp.loc, s, tr); items.push({...f,at:pp.at,loc:pp.loc,near,s,e:s+pp.dur}); cur = s+pp.dur; if (pp.loc) loc = pp.loc;
      if (after){ // visit after the prayer, shortened (to at least 30 minutes) so it does not run into the next prayer or the end of the day
        const np = fb.slice(fi+1).find(b => b.type === 'prayer'), lim = Math.min(d.end, np ? np.adhan-(np.k === 'jumuah'?45:15) : d.end);
        let e = cur+hd; if (e > lim && lim-cur >= 30) e = lim;
        items.push({type:'act',id:H.id,s:cur,e,haramPrayer:true}); cur = e; q.splice(q.indexOf(H),1) }
      continue }
    // a meal goes to one restaurant or café near where the visitor is (mealPlace in places.js); the travel there is counted,
    // and the meal ends on time if it can (it keeps at least 60% of its length)
    // never two car or taxi rides in a row: after a ride to a place or a meal, a restaurant within walking comes first (a ride to the meal
    // followed by a ride to a place is dealt with in build, chainActs)
    let fm = f; if (f.type === 'meal' && typeof mealPlace === 'function'){
      const tm = Math.max(f.start, cur), wk = walkKm(c, tm), to = c.mealTo && c.mealTo[f.k], ln = items.length, last = items[ln-1], lt = items[ln-2];
      const rode = !!(last && lt && lt.type === 'travel' && (lt.mode === 'car' || lt.mode === 'taxi') && ((last.type === 'act' && !last.haramPrayer) || (last.type === 'meal' && last.g)));
      let g = rode ? mealPlace(loc, eat, c, f.k, tm, to, wk) : null;
      if (!g) g = mealPlace(loc, eat, c, f.k, tm, to);
      if (g) fm = {...f, loc:{lat:g.lat, lng:g.lng}, g} }
    const tr = fm.loc ? travel(c,loc,fm.loc,cur) : {min:0}, s = Math.max(fm.start,cur+tr.min);
    let e = fm.type === 'meal' ? Math.max(fm.start+fm.dur, s+Math.ceil(fm.dur*0.6/5)*5) : s+fm.dur;
    // a meal never pushes the next prayer late: it ends before it, and is dropped if under 20 minutes would be left
    if (fm.type === 'meal'){ const np = fb.slice(fi+1).find(b => b.type === 'prayer'); if (np) e = Math.min(e, np.adhan-5); if (e-s < 20) continue }
    go(fm.loc, s, tr);
    items.push({...fm,s,e}); cur = e; if (fm.loc) loc = fm.loc;
    if (f.type === 'depart') break;
  }
  return {items, overflow:q.map(a => a.id)};
}
const SLOT = {m:0,x:1,a:2,e:3};
const order = ids => ids.map((id,i) => [id,i]).sort((a,b) => SLOT[P[a[0]].slot]-SLOT[P[b[0]].slot] || a[1]-b[1]).map(x => x[0]);
// the visitor picks interests only; every open, affordable place in them is a candidate
function poolOf(c){ return PLACES.filter(p => c.cats.includes(p.cat) && allowed(p,c)).map(p => p.id) }

/* ---------- بناء الخطة | build the plan ----------
   Nearby first, to keep car and taxi rides few: a place counts its distance from the last one, a 3 km penalty if it is not
   walkable from there, and 0.7 of its distance from where the visitor stays. Among the 5 best candidates the planner takes
   the one that leaves the day with the fewest car or taxi rides (each ride counts 3 plus its km). It also builds the plan
   the simple way (always the best-scored place) and keeps whichever visits more places, then has fewer rides. */
const rideCost = L => L.items.filter(x => x.type === 'travel' && (x.mode === 'car' || x.mode === 'taxi')).reduce((a,x) => a+3+x.k, 0);
/* نوع كل مكان | the type of each place: a plan takes one of each type when it can (build). A place not listed here counts as its interest (cat). */
const KINDS = {
  museum:'manuscripts seerah archexh darmadinah hejaz quranc safiyyah creation khair qisat sirah callig madmuseum amoudi artscenter',
  mount:'maharis uhud rumat uhudcave qurayza uhudview sela ayr banihara', well:'urwawell haras ihab ghars rumah khatam ihn faqir mustazil', cemetery:'baqi',
  landmark:'hayy khandaq oyouncastle qubacastle saqifa urwa waqif', farm:'ibnfarm awffarm khawaja datefarm salman aliya ajwafarm marbad', market:'haraj qubawsouq ainiyah qubasouq hakaya datemkt souq castle basmat milaf',
  mall:'oberoi citymall mazaya qubablvd mall majidi alnoor alqarrat manar aliat mac anwar familymall sultana',
  walk:'qubawalk qanat hijrahwalk aqiqwalk halimawalk muqrin shuran qubafront maqsid qubasq',
  park:'jurfpark jabalpark kfpark qwpark princepark khalidiyah qaswa baydaa reefbustan volcanic kfdpark medpark', wadi:'aqiq wadijinn', view:'overlook frame',
  cinema:'empire', bowling:'pinz bowlwood bowlplanet', billiards:'trend marsa billibar gamesclub', escape:'escape',
  play:'badrani nemo drivemode funday sparkys sparkys2 hokair khatqafz landactive funtory happy chuck kinetic', cafe:'sweets qissat dabiat noon x44'
};
const KIND = {}; for (const k in KINDS) for (const id of KINDS[k].split(' ')) KIND[id] = k;
const kindOf = p => KIND[p.id] || p.cat;
// the minutes left empty between prayers, counting only gaps of 45 minutes or more (a coffee break that layout() adds to fill a gap counts as empty)
function prayerGaps(L){ const it = L.items, pr = it.filter(x => x.type === 'prayer'); let n = 0;
  for (let i = 0; i+1 < pr.length; i++){ const a = pr[i].e, b = pr[i+1].s, busy = it.filter(x => x.s >= a && x.e <= b && !x.rest).reduce((s,x) => s+x.e-x.s, 0);
    if (b-a-busy >= 45) n += b-a-busy }
  return n }
// a second place of the same type counts like 30 km of extra travel: in tests a bigger number removed no more repeats (the ones left are when nothing else fits the time)
const KPEN = 30;
// the places in a laid-out day reached by a ride (car, taxi or bus) of 2 km or more with no other stop (place or restaurant) within 1.5 km,
// nor where the visitor stays
function loneActs(L,c){ const its = L.items, home = stay(c), out = [];
  for (let i = 1; i < its.length; i++){ const x = its[i], tr = its[i-1]; if (x.type !== 'act' || x.haramPrayer || tr.type !== 'travel' || tr.mode === 'walk' || tr.k < 2) continue;
    const p = P[x.id]; if (km(home,p) <= 1.5) continue;
    if (!its.some((y,j) => j !== i && ((y.type === 'act' && y.id !== x.id && km(P[y.id],p) <= 1.5) || (y.type === 'meal' && y.g && km(y.loc,p) <= 1.5)))) out.push(x.id) }
  return out }
// the places reached by car or taxi straight after another place or a meal that was also reached by car or taxi (two rides in a row).
// prev: the place before (null after a meal); at: where that stop is
function chainActs(L){ const its = L.items, stops = its.filter(x => x.type !== 'travel' && x.type !== 'end'), out = [];
  const rode = x => { const t = its[its.indexOf(x)-1]; return t && t.type === 'travel' && (t.mode === 'car' || t.mode === 'taxi') };
  for (let i = 1; i < stops.length; i++){ const a = stops[i-1], b = stops[i];
    if (b.type === 'act' && !b.haramPrayer && ((a.type === 'act' && !a.haramPrayer) || (a.type === 'meal' && a.g)) && rode(b) && rode(a))
      out.push({id:b.id, prev:a.type === 'act' ? a.id : null, at:a.type === 'act' ? P[a.id] : a.loc}) }
  return out }
function build(c){
  const days = dayList(c), pool = poolOf(c).map(id => P[id]), home = stay(c);
  const extraPool = PLACES.filter(p => !c.cats.includes(p.cat) && CATS.includes(p.cat) && allowed(p,c));
  const make = N => { const plan = days.map(() => []), used = new Set();
    // balanced mix: each place already taken from the same interest counts like 4 km of extra travel,
    // and one place of each type (one museum, one mall, one bowling alley…): a second of a type costs KPEN, so it is only taken when nothing else fits
    const same = (p,i) => plan[i].filter(id => P[id].cat === p.cat).length, sameKind = (p,i) => plan[i].filter(id => kindOf(P[id]) === kindOf(p)).length;
    // with children, places that suit them (KIDS) count as 4 km closer
    const score = (p,loc,d,i) => { const k = km(loc,p); return k+(k > walkKm(c) ? 3 : 0)+km(home,p)*0.7-p.pri*2.5-(c.withKids && KIDS.includes(p.id) ? 4 : 0)+same(p,i)*4+sameKind(p,i)*KPEN-(p.id==='quba'&&d.dt.getUTCDay()===6?2:0) };
    days.forEach((d,i) => { let loc = home;
      // a relaxed day takes at most 6 places, so there is time to rest (the gap filler below still keeps no long empty time between prayers)
      while (plan[i].length < (c.pace === 'relaxed' ? 6 : 12)){ const cands = [];
        for (const p of pool.filter(p => !used.has(p.id)).sort((a,b) => score(a,loc,d,i)-score(b,loc,d,i))){
          // in its usual place in the day first; otherwise as the last choice, so it only fills a gap left between fixed times (prayers, meals)
          for (const t of [order([...plan[i],p.id]), [...plan[i],p.id]]){ const L = layoutPass(d,t,c);
            if (!L.overflow.length){ cands.push({p, t, v:score(p,loc,d,i)+(N > 1 ? rideCost(L) : 0)}); break } }
          if (cands.length >= N) break }
        if (!cands.length) break;
        const b = cands.sort((x,y) => x.v-y.v)[0]; plan[i] = b.t; used.add(b.p.id); loc = b.p }
      // a gap of 45 minutes or more left between two prayers (say only parks were chosen, and it is the midday heat): it takes the best
      // open place from outside the chosen interests that fits there and shortens the gap by at least 20 minutes
      // (first a place that adds no two car rides in a row, then any)
      for (let tries = 0; tries < 4; tries++){ const L1 = layoutPass(d,plan[i],c), g0 = prayerGaps(L1), ch1 = chainActs(L1).length; if (g0 < 45) break;
        let got = null;
        const cand = [...pool, ...extraPool].filter(p => !used.has(p.id)).sort((a,b) => score(a,loc,d,i)-score(b,loc,d,i)).slice(0,40);
        for (const strict of [true, false]){
          for (const p of cand){
            for (const t of [order([...plan[i],p.id]), [...plan[i],p.id]]){ const L = layoutPass(d,t,c);
              if (!L.overflow.length && prayerGaps(L) <= g0-20 && (!strict || chainActs(L).length <= ch1)){ got = {p,t}; break } }
            if (got) break }
          if (got) break }
        if (!got) break; plan[i] = got.t; used.add(got.p.id) }
      // a ride of 2 km or more to one place on its own is not worth it: a place reached that way needs another stop in the plan
      // (a place or a restaurant) within 1.5 km, or where the visitor stays. Such a place gets a second place near it if one fits;
      // otherwise it is swapped for one that is not alone, otherwise dropped, as long as no long empty time is left between prayers
      const keep = new Set();
      for (let tries = 0; tries < 8; tries++){ const L0 = layoutPass(d,plan[i],c), lo = loneActs(L0,c).filter(id => !keep.has(id)); if (!lo.length) break;
        const id = lo[0], p = P[id], g0 = Math.max(prayerGaps(L0), 44), n0 = L0.items.filter(x => x.type === 'act').length, rest = plan[i].filter(x => x !== id);
        const fits = (t, need) => { const L = layoutPass(d,t,c); return !L.overflow.length && prayerGaps(L) <= g0 && !loneActs(L,c).some(x => need.includes(x)) };
        const free = [...pool, ...extraPool].filter(q => !used.has(q.id));
        let t = null;
        for (const q of free.filter(q => km(p,q) <= 1.5).sort((a,b) => km(p,a)-km(p,b)).slice(0,8)){
          for (const u of [order([...plan[i],q.id]), [...plan[i],q.id]]) if (fits(u, [id, q.id])){ t = u; used.add(q.id); break }
          if (t) break }
        if (!t) for (const q of free.sort((a,b) => score(a,home,d,i)-score(b,home,d,i)).slice(0,15)){
          const u = plan[i].map(x => x === id ? q.id : x);
          if (fits(u, [q.id])){ t = u; used.add(q.id); break } }
        if (!t && fits(rest, [])) t = rest;
        if (t){ plan[i] = t; used.delete(id) } else keep.add(id) }
      // never two car or taxi rides in a row between places: after riding to a place, the next place is one the visitor walks to.
      // A place B ridden to straight after place A (also ridden to): a place walkable from A goes between them, or B is swapped for one
      // walkable from A, or A for one walkable from B, or B or A is dropped, as long as no long empty time opens between prayers and no
      // lone ride is added
      const keep2 = new Set();
      for (let tries = 0; tries < 10; tries++){ const L0 = layoutPass(d,plan[i],c), ch = chainActs(L0).filter(x => !keep2.has(x.id)); if (!ch.length) break;
        const {id, prev, at:A} = ch[0], g0 = Math.max(prayerGaps(L0), 44), lone0 = loneActs(L0,c).length, ai = prev ? plan[i].indexOf(prev) : plan[i].indexOf(id)-1;
        const ch0 = chainActs(L0).length, fits = (t, ids) => { const L = layoutPass(d,t,c), ch = chainActs(L); return !L.overflow.length && prayerGaps(L) <= g0 && loneActs(L,c).length <= lone0 && ch.length < ch0 && !ch.some(x => ids.includes(x.id)) };
        const free = [...pool, ...extraPool].filter(q => !used.has(q.id)), near = free.filter(q => km(A,q) <= walkKm(c)).sort((a,b) => km(A,a)-km(A,b)).slice(0,10);
        let t = null;
        for (const q of near){ const u = plan[i].slice(); u.splice(ai+1, 0, q.id);
          for (const v of [u, order(u)]) if (fits(v, [id, q.id])){ t = v; used.add(q.id); break }
          if (t) break }
        // B at another time of the day
        if (!t){ const rest = plan[i].filter(x => x !== id); for (let k = 0; k <= rest.length && !t; k++){ const u = rest.slice(); u.splice(k, 0, id); if (u.join() !== plan[i].join() && fits(u, [id])) t = u } }
        if (!t) for (const q of near){ const u = plan[i].map(x => x === id ? q.id : x); if (fits(u, [q.id])){ t = u; used.add(q.id); used.delete(id); break } }
        if (!t && prev) for (const q of free.filter(q => km(P[id],q) <= walkKm(c)).sort((a,b) => km(P[id],a)-km(P[id],b)).slice(0,10)){
          const u = plan[i].map(x => x === prev ? q.id : x); if (fits(u, [id, q.id])){ t = u; used.add(q.id); used.delete(prev); break } }
        for (const x of [id, prev].filter(Boolean)) if (!t){ const u = plan[i].filter(y => y !== x); if (fits(u, [])){ t = u; used.delete(x) } }
        if (t) plan[i] = t; else keep2.add(id) } });
    const L = layout(days[0], plan[0], c);
    return {plan, acts:L.items.filter(x => x.type === 'act').length, rides:rideCost(L), chain:chainActs(L).length, gap:prayerGaps(L) >= 45 ? 1 : 0} };
  // of the two, the one with no long empty time between prayers and fewer car rides in a row, then more places, then fewer rides
  const a = make(5), b = make(1), best = a.gap !== b.gap ? (a.gap < b.gap ? a : b) : a.chain !== b.chain ? (a.chain < b.chain ? a : b) : a.acts > b.acts || (a.acts === b.acts && a.rides <= b.rides) ? a : b;
  return {s:JSON.parse(JSON.stringify(c)), days:best.plan};
}

/* ---------- الحالة المحفوظة | saved state ---------- */
function defaults(){
  const t = new Date(); t.setDate(t.getDate()+1);
  return {v:3,meals:['lunch','dinner'],start:isoLocal(t),startTime:'09:00',end:isoLocal(t),endTime:'21:00',leave:'any',group:'family',adults:2,kids:1,elderly:false,
          area:'central',cats:[...CATS],picked:PLACES.map(p => p.id),pace:'balanced',access:false,withKids:false,budget:'mid',cuisines:['local']};
}
/* ---------- المطابخ | cuisines: the visitor's choices → the cuisine tags of the restaurants in places.js ---------- */
const CUIS = {local:['saudi','rice','yemeni','bfast'], arabic:['levant','grill','shawarma','egypt'], pak:['pak'], turkish:['turkish'],
  asian:['chinese','japan','indo'], western:['steak','burger','italian'], sea:['sea']};
const CUIS_ICON = {local:'🍛',arabic:'🥙',pak:'🍲',turkish:'🥘',asian:'🍜',western:'🍔',sea:'🐟'};
let S = defaults(); try { const s = JSON.parse(ls.get('wjhatkTrip')||'null');
  // older saves were multi-day trips with an arrival and a departure time: keep the choices, reset the times
  if (s && s.start) S = s.v >= 2 ? {...S,...s} : {...S,...s,v:0,startTime:'09:00',endTime:'21:00'} } catch(e){}
// v3: seven interests instead of four, and meals are chosen
if (S.v !== 3){ const m = {rel:['haram','heritage'],cul:['heritage'],food:['parks'],nat:['shop','parks']};
  S.cats = [...new Set((S.cats||[]).flatMap(k => m[k] || (CATS.includes(k) ? [k] : [])))]; if (!S.cats.length) S.cats = [...CATS];
  S.meals = ['lunch','dinner']; S.v = 3 }
// the mosques and food interests were removed (meals have their own step), and seerah and museums became one interest
const CATMAP = {battle:'heritage', museums:'heritage'};
S.cats = [...new Set((S.cats||[]).map(k => CATMAP[k] || k))].filter(k => CATS.includes(k)); if (!S.cats.length) S.cats = [...CATS];
// the visitor only says "weekday" or "Friday"; prayer times use the next such day from today
function dateFor(type){ const d = new Date(); for (let i = 0; i < 7; i++){ if ((d.getDay() === 5) === (type === 'fri')) return isoLocal(d); d.setDate(d.getDate()+1) } return isoLocal(d) }
if (S.dayType !== 'fri' && S.dayType !== 'wd') S.dayType = toD(S.start).getUTCDay() === 5 ? 'fri' : 'wd';
S.start = S.end = dateFor(S.dayType); S.leave = 'any';
// the travellers question was removed: plan for one adult (costs are per person)
Object.assign(S, {group:'solo', adults:1, kids:0, elderly:false}); if (!(S.pace in PACE)) S.pace = 'balanced';
// older saves used other area names
S.area = {quba:'south', other:'central'}[S.area] || (S.area in AREA ? S.area : 'central');
if (!['car','bus','taxi'].includes(S.transport)) S.transport = 'taxi';
if (!Array.isArray(S.cuisines)) S.cuisines = ['local']; delete S.haram;
function setDayType(t){ S.dayType = t; S.start = S.end = dateFor(t) }
let PLAN = null; try { PLAN = JSON.parse(ls.get('wjhatkPlan')||'null') } catch(e){}
if (PLAN && (!PLAN.s || PLAN.s.v !== 3)) PLAN = null;   // a plan saved by an older version is dropped; the visitor plans their day again
if (PLAN){ PLAN.s.dayType = PLAN.s.dayType || (toD(PLAN.s.start).getUTCDay() === 5 ? 'fri' : 'wd'); PLAN.s.start = PLAN.s.end = dateFor(PLAN.s.dayType); Object.assign(PLAN.s, {group:'solo', adults:1, kids:0, elderly:false});
  PLAN.s.area = {quba:'south', other:'central'}[PLAN.s.area] || (PLAN.s.area in AREA ? PLAN.s.area : 'central'); PLAN.s.transport = PLAN.s.transport || 'taxi'; PLAN.s.cuisines = PLAN.s.cuisines || ['local'];
  PLAN.s.cats = [...new Set(PLAN.s.cats.map(k => CATMAP[k] || k))].filter(k => CATS.includes(k)); PLAN.days = PLAN.days.map(ids => ids.filter(id => P[id] && CATS.includes(P[id].cat))) }
const saveS = () => ls.set('wjhatkTrip',JSON.stringify(S));
const saveP = () => PLAN ? ls.set('wjhatkPlan',JSON.stringify(PLAN)) : ls.del('wjhatkPlan');
