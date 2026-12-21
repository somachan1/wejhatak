/* وجهتك — أدوات مشتركة، اللغة، التخزين | Wjhatk — shared helpers, language, storage */

/* ضع هنا رابط استبيان Google Forms بعد إنشائه، مثال: 'https://forms.gle/xxxx'
   Paste your Google Form link here once it exists. */
var SURVEY_URL = '';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ls = {
  get(k){ try { return localStorage.getItem(k) } catch(e){ return null } },
  set(k,v){ try { localStorage.setItem(k,v); return true } catch(e){ return false } },
  del(k){ try { localStorage.removeItem(k) } catch(e){} }
};
const pad = n => String(n).padStart(2,'0');
const isoLocal = d => d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const toD = s => { const [y,m,d] = s.split('-').map(Number); return new Date(Date.UTC(y,m-1,d)) };
const toM = t => { const [h,m] = (t||'0:0').split(':').map(Number); return h*60+m };
const ceil5 = x => Math.max(5, Math.ceil(x/5)*5);

let lang = ls.get('wjhatkLang') || 'ar';

const L = {
ar: {
  brand:'وجهتك', tagline:'يومك على طريقتك', back:'رجوع', next:'التالي', close:'إغلاق', home:'الرئيسية',
  min:'د', sar:'ريال', people:'أشخاص', days:'أيام', d1:'يوم واحد', d2:'يومان', dayN:'اليوم',
  stepOf:(a,b)=>a+' من '+b,

  hi:'أهلاً بك في وجهتك', homeSub:'خطة ليومك حول أوقات الصلاة وساعات عمل الأماكن، في دقيقة.', cityNow:'📍 نبدأ بالمدينة المنورة، ومدن أخرى قريباً',
  newTrip:'خطط ليومك', newTripH:'أسئلة قصيرة، شاشة لكل سؤال',
  myTrip:'خطة يومي', myTripNone:'لا توجد خطة محفوظة بعد',
  surveyT:'شاركنا رأيك', surveyH:'استبيان قصير للزوار (دقيقة واحدة)',
  projectT:'عن المشروع', projectH:'الفكرة ونموذج العمل ودراسة الجدوى',

  whenQ:'أي يوم، ومن أي ساعة إلى أي ساعة؟', whenH:'أوقات عمل الأماكن تختلف يوم الجمعة فقط.', dayTypes:{wd:'يوم عادي',fri:'يوم الجمعة'}, dayTypesH:{wd:'من السبت إلى الخميس',fri:'صلاة الجمعة، وكثير من الأماكن تفتح بعد العصر'}, prayFor:'أوقات الصلاة محسوبة ليوم', perPerson:'للشخص', day:'اليوم', from:'من', to:'إلى', hoursN:n=>'خطة لمدة '+(n===1?'ساعة واحدة':n===2?'ساعتين':n+(n>=3&&n<=10&&n%1===0?' ساعات':' ساعة')), friNote:'يوم الجمعة: صلاة الجمعة، وكثير من المتاحف والأسواق تفتح بعد العصر.', closedDay:'مغلق في هذا اليوم', closedNow:'مغلق حالياً', baqiH:'للرجال بعد الفجر وبعد العصر', closedTime:'مغلق في الوقت المختار', openHours:'ساعات العمل هذا اليوم (تقريبية)', open24:'مفتوح 24 ساعة', arriveQ:'متى تريد أن تبدأ خطتك؟', arriveH:'اختر اليوم والوقت الذي تبدأ فيه أنشطتك، مثلاً بعد وصولك وراحتك.', startTime:'وقت البداية',
  departQ:'متى تغادر؟', departH:'نُنهي الأنشطة قبل موعد مغادرتك بساعتين.',
  date:'التاريخ', time:'الوقت', leaveBy:'وسيلة المغادرة',
  leave:{plane:'طائرة',train:'قطار الحرمين',car:'سيارة أو حافلة'}, leaveH:{plane:'قبل 3 ساعات',train:'قبل ساعتين',car:'قبل 30 دقيقة'},
  whoQ:'من سيسافر معك؟', groups:{solo:'بمفردي',couple:'زوجان',family:'عائلة',friends:'أصدقاء'},
  adults:'البالغون', children:'الأطفال', elderly:'معنا كبير سن أو محدود حركة', elderlyH:'مشي أقل وراحة بعد الغداء',
  stayQ:'أين تسكن، وكيف تتنقل؟', stayH:'نبدأ يومك من سكنك.',
  areas:{central:'الوسط',north:'شمال',east:'شرق',south:'جنوب',west:'غرب'},
  areasH:{central:'قرب المسجد النبوي',north:'قرب جبل أحد',east:'قرب البقيع وطريق المطار',south:'قرب مسجد قباء والعوالي',west:'قرب مسجد القبلتين ووادي العقيق'},
  useBus:'أستخدم حافلات المدينة', useBusH:'نحسب المشي للمحطة ووقت الانتظار', useCar:'لدي سيارة', useCarH:'أستطيع الذهاب لأي مكان بسيارتي', taxiNote:'بدون حافلة أو سيارة: نخطط للمشي للأماكن القريبة وسيارة أجرة للبعيدة.',
  modes:{car:'سيارة خاصة',bus:'حافلات المدينة',taxi:'مشي وسيارة أجرة'},
  catsQ:'ماذا يهمك في يومك؟', catsH:'اختر ما تحب، ونختار لك أفضل الأماكن بتوازن.',
  cats:{haram:'المسجد النبوي والروضة',mosques:'مساجد ومعالم نبوية',heritage:'السيرة والتراث',shop:'تسوق',parks:'حدائق وطبيعة ومزارع',fun:'ترفيه وألعاب'},
  catsD:{haram:'زيارة المسجد والروضة (بحجز نسك)',mosques:'قباء، القبلتين، المساجد السبعة',heritage:'أحد، البقيع، متحف السيرة، دار المدينة',shop:'أسواق المركزية، سوق التمور، مول',parks:'العقيق، البيضاء، جبل أحد، مزارع التمور',fun:'سينما، بولينج، بلياردو، ملاهي'},
  placesH:'اختر الأماكن التي تريدها.', all:'تحديد الكل', none:'إلغاء الكل',
  kidsOk:'للأطفال', noElderly:'يتطلب صعوداً', overBudget:'فوق الميزانية',
  paceQ:'ما الوتيرة المناسبة لك؟', paces:{relaxed:'هادئة',balanced:'متوازنة',packed:'مكثفة'},
  pacesH:{relaxed:'حتى 3 أنشطة يومياً وراحة بعد الغداء',balanced:'حتى 5 أنشطة يومياً',packed:'حتى 7 أنشطة ويوم يبدأ مبكراً'},
  budgetQ:'ما ميزانيتك ليومك؟', foodQ:'ماذا تحب أن تأكل؟', foodH:'نقترح لك مطاعم قريبة منك من المطابخ التي تختارها.', cuisL:'المطابخ التي تحبها',
  cuis:{local:'أكل محلي',arabic:'عربي وشامي',pak:'باكستاني وهندي',turkish:'تركي',asian:'آسيوي',western:'غربي وبرجر',sea:'مأكولات بحرية'}, cuisLocalH:'مندي، كبسة، حجازي، فول وتميس',
  errCuis:'اختر مطبخاً واحداً على الأقل.', noMeals:'بلا وجبات', prayAt:n=>'في '+n, thenPray:'ثم الصلاة فيه',
  listV:'☰ القائمة', mapV:'🗺 الخريطة', stayPt:'مكان إقامتك', mapSimple:'خريطة مبسطة دون شوارع لأنك غير متصل بالإنترنت.', mapTap:'اضغط على أي محطة لتفاصيلها.', mapMore:'التفاصيل', mapGo:'خرائط Google ↗', mapLeg:'🚶 مشي متقطع · 🚌 حافلة · 🚕 سيارة أو أجرة',
  imgBtn:'🖼 صورة', imgMenu:'حفظ الخطة كصورة', imgT:'خطتك كصورة', imgHold:'اضغط مطولاً على الصورة لحفظها أو مشاركتها.', imgSave:'⬇ تنزيل الصورة', imgShare:'↗ مشاركة', imgMade:'صُنعت بتطبيق وجهتك',
  mealsL:'أي وجبات نضيف ليومك؟', mealsN:{breakfast:'فطور',lunch:'غداء',dinner:'عشاء',coffee:'استراحة قهوة'}, breakfast:{low:'فطور شعبي (فول وتميس)',mid:'فطور في مقهى',high:'فطور في فندق أو مطعم راقٍ'}, coffee:{low:'استراحة قهوة وتمر',mid:'قهوة في مقهى مختص',high:'قهوة وحلى في مقهى راقٍ'}, late:{low:'قهوة آخر الليل',mid:'قهوة آخر الليل في مقهى مختص',high:'قهوة وحلى آخر الليل'}, budgetL:'الميزانية', moreIdeas:n=>'💡 '+n+' أفكار أخرى', budgets:{low:'اقتصادية',mid:'متوسطة',high:'مرتفعة'},
  budgetsH:{low:'مطاعم شعبية وأماكن مجانية',mid:'مطاعم عائلية ومقاهٍ',high:'مطاعم راقية'},
  haram:'أفضّل الصلاة في المسجد النبوي', haramH:'نضيف وقت الوصول للحرم قبل كل صلاة',
  guideQ:'هل تريد مرشداً سياحياً معك؟', guideNo:'لا، شكراً', guideNoH:'أتجول بنفسي مع الخطة', guideYes:'نعم، أريد مرشداً', guideYesH:'يرافقك طوال يومك ويشرح لك المعالم',
  guidePick:'اختر مرشدك:', guideMore:'🔄 مرشدون آخرون', guideSample:'أسماء وتقييمات تجريبية مولّدة عشوائياً للعرض فقط.', guideYears:n=>n+(n<=10?' سنوات':' سنة')+' خبرة', perHour:'ريال/ساعة',
  errGuide:'اختر مرشداً، أو اختر «لا، شكراً».', yourGuide:'مرشدك', guideFee:(n,h)=>'≈ '+n+' ريال لـ '+h+' ساعة', guideNone:'بدون مرشد',
  gLangs:{ar:'العربية',en:'الإنجليزية',ur:'الأردية',id:'الإندونيسية',tr:'التركية',fr:'الفرنسية',ms:'الملايوية',bn:'البنغالية'},
  gSpec:{haram:'المسجد النبوي وآدابه',mosques:'المساجد والمعالم النبوية',heritage:'السيرة والتاريخ والمتاحف',shop:'التسوق والهدايا',parks:'الحدائق والطبيعة',fun:'الترفيه والألعاب'},
  reviewQ:'جاهز؟ راجع يومك', reviewH:'اضغط على أي سطر لتعديله.',
  rv:{guide:'المرشد',meals:'الوجبات',when:'اليوم والوقت',arrive:'البداية',depart:'المغادرة',who:'المسافرون',stay:'السكن',acts:'الأنشطة',pace:'الوتيرة',budget:'الميزانية',food:'الأكل'},
  prayHaram:'في المسجد النبوي', prayNear:'في أقرب مسجد', prayNearX:n => 'في مسجد قريب من '+n, create:'أنشئ خطتي ✦',
  errDate:'أدخل التاريخ والوقت.', errOrder:'يجب أن يكون وقت النهاية بعد البداية بساعتين على الأقل.', errLate:'يمكن أن تمتد الخطة بعد منتصف الليل حتى الساعة 4:00 صباحاً.', outdoorH:'🌤 مكان مفتوح: نقترحه قبل 12 ظهراً أو بعد 4 عصراً لتجنب الحر.', nextDay:'تنتهي بعد منتصف الليل 🌙',
  errLong:'الحد الأقصى للرحلة 14 يوماً.', errNone:'اختر نشاطاً واحداً على الأقل.', errCats:'اختر اهتماماً واحداً على الأقل.',
  placesCount:n=>n+' أماكن',

  tripT:'خطة يومي', emptyT:'لم تخطط ليومك بعد', emptyH:'أجب عن أسئلة قصيرة وسنبني لك خطة يومية.', startPlan:'ابدأ التخطيط',
  p:{fajr:'الفجر',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء',jumuah:'الجمعة'},
  checkin:'الوصول وتسجيل الدخول', depart:{any:'التوجه للمغادرة',plane:'التوجه إلى المطار',train:'التوجه إلى محطة القطار',car:'بداية طريق العودة'},
  rest:'راحة في السكن', walk:'مشياً', car:'بالسيارة', bus:'بالحافلة', taxi:'بسيارة أجرة',
  busHow:'الطريق بالحافلة', busWalkTo:n=>`امشِ ${n} د إلى محطة`, busTake:(no,dir)=>`اركب المسار ${no} باتجاه ${dir}`,
  busOff:(st,n)=>`انزل في ${st} بعد ${n===1?'محطة واحدة':n===2?'محطتين':n+' '+(n<=10?'محطات':'محطة')}`, busWalkEnd:n=>`ثم امشِ ${n} د`, busEvery:n=>`حافلة كل ${n} ${n<=10?'دقائق':'دقيقة'} تقريباً`,
  busFare:n=>`${n} ريال للركوب ببطاقة حافلات المدينة أو التطبيق`, busNone:'لا يوجد مسار حافلات مناسب لهذا المشوار (بعيد أو أبطأ من المشي)، فخططنا له سيارة أجرة.',
  nearStop:'أقرب محطة حافلات', busRoutes:'المسارات', walkMin:n=>`${n} د مشياً`,
  lunch:{low:'غداء شعبي (مندي أو كبسة)',mid:'غداء في مطعم عائلي',high:'غداء في مطعم راقٍ'},
  dinner:{low:'عشاء خفيف (مطبق أو شاورما)',mid:'عشاء في مطعم عائلي',high:'عشاء في مطعم راقٍ'},
  swap:'⇄ بديل', earlier:'↑ أبكر', later:'↓ لاحقاً', rm:'✕ حذف', moveTo:'انقل إلى يوم آخر', map:'افتح الخريطة ↗',
  add:'+ أضف نشاطاً', addTitle:'أضف نشاطاً لهذا اليوم', noMore:'أضفت كل الأماكن المتاحة.',
  noTime:'لا يتسع هذا اليوم لأنشطة.', dayOver:'لم تتسع في هذا اليوم:',
  leftover:n=>n+' لم تتسع', leftoverT:'أفكار أخرى من اهتماماتك', leftoverH:'لم تتسع في وقتك. أضف أياً منها (قد يُخرج نشاطاً آخر) أو مدّد وقت النهاية.',
  addHere:'أضف ليومي', until:'حتى', copyPlan:'نسخ الخطة كنص', copyAnswers:'نسخ الردود', copied:'تم النسخ ✓', copyFail:'تعذّر النسخ', cancel:'إلغاء', confirmDel:'نعم، احذفها', cost:'تكلفة تقديرية', checkFee:'تحقق من الرسوم',
  edit:'تعديل الاختيارات', print:'طباعة الخطة', reset:'خطة جديدة', resetQ:'حذف الخطة الحالية والبدء من جديد؟',
  noSwap:'لا يوجد بديل متاح', menu:'خيارات', lang:'English',
  disclaimer:'أوقات الصلاة محسوبة للمدينة المنورة (أم القرى) وقد تختلف بضع دقائق. المواقع وأوقات العمل والتكاليف تقريبية.',
  prayers:'الصلاة', swipe:'اسحب يميناً أو يساراً للتنقل بين الأيام',

  survT:'استبيان الزوار', sugQ:'هل لديك اقتراح؟', sugPh:'اكتب اقتراحك هنا (اختياري)…', send:'إرسال',
  thanks:'شكراً لك!', savedLocal:'حُفظت إجابتك على هذا الجهاز.', savedTmp:'حُفظت مؤقتاً؛ صدّر الردود قبل الإغلاق.',
  count:n=>'عدد الردود على هذا الجهاز: '+n, exportBtn:'تصدير الردود', again:'إجابة جديدة', online:'افتح الاستبيان الإلكتروني ↗',
  onlineH:'لإرسال إجابتك إلى فريق المشروع مباشرة:',

  projT:'عن المشروع', printReport:'طباعة التقرير كاملاً', prev:'السابق', nextSec:'التالي',
  fin:(r,n,b)=>'الإيرادات الشهرية: '+r+' ريال\nصافي النتيجة: '+n+' ريال\nنقطة التعادل: '+b,
  finCov:'تغطيها الشراكات وحدها', finPk:n=>n+' باقة شهرياً', finNo:'غير قابلة للتحقيق بهذا الهامش'
},
en: {
  brand:'Wjhatk', tagline:'Your day, your way', back:'Back', next:'Next', close:'Close', home:'Home',
  min:'min', sar:'SAR', people:'people', days:'days', d1:'1 day', d2:'2 days', dayN:'Day',
  stepOf:(a,b)=>a+' of '+b,

  hi:'Welcome to Wjhatk', homeSub:'A plan for your day around prayer times and opening hours, in a minute.', cityNow:'📍 Starting in Madinah, more cities coming soon',
  newTrip:'Plan your day', newTripH:'Short questions, one per screen',
  myTrip:'My day plan', myTripNone:'No saved plan yet',
  surveyT:'Share your opinion', surveyH:'A one-minute visitor survey',
  projectT:'About the project', projectH:'Idea, business model and feasibility',

  whenQ:'Which day, and from what time to what time?', whenH:'Opening hours only differ on Fridays.', dayTypes:{wd:'A weekday',fri:'A Friday'}, dayTypesH:{wd:'Saturday to Thursday',fri:'Jumu\'ah prayer; many places open in the afternoon'}, prayFor:'Prayer times calculated for', perPerson:'per person', day:'Day', from:'From', to:'To', hoursN:n=>n+'-hour plan', friNote:'Friday: Jumu\'ah prayer, and many museums and markets open in the afternoon.', closedDay:'closed this day', closedNow:'closed for now', baqiH:'men only, after Fajr and after Asr', closedTime:'closed in your hours', openHours:'Open this day (approx.)', open24:'open 24 hours', arriveQ:'When should your plan start?', arriveH:'Pick the day and time you want to start, for example after you arrive and rest.', startTime:'Start time',
  departQ:'When do you leave?', departH:'Activities end 2 hours before you leave.',
  date:'Date', time:'Time', leaveBy:'Leaving by',
  leave:{plane:'Plane',train:'Haramain train',car:'Car or bus'}, leaveH:{plane:'3 h before',train:'2 h before',car:'30 min before'},
  whoQ:'Who is travelling?', groups:{solo:'Just me',couple:'Couple',family:'Family',friends:'Friends'},
  adults:'Adults', children:'Children', elderly:'Elderly or limited-mobility traveller', elderlyH:'Less walking, rest after lunch',
  stayQ:'Where do you stay, and how do you get around?', stayH:'Your day starts from where you stay.',
  areas:{central:'Centre',north:'North',east:'East',south:'South',west:'West'},
  areasH:{central:'near Masjid an-Nabawi',north:'near Mount Uhud',east:'near al-Baqi and the airport road',south:'near Quba Mosque and al-Awali',west:'near Qiblatain and Wadi al-Aqiq'},
  useBus:'I use the city buses', useBusH:'we add the walk to the stop and the wait', useCar:'I have a car', useCarH:'I can drive to any place', taxiNote:'With neither: we plan walking for nearby places and a taxi for far ones.',
  modes:{car:'own car',bus:'city buses',taxi:'walking and taxi'},
  catsQ:'What interests you?', catsH:'We pick the best places, in a balanced mix.',
  cats:{haram:'Masjid an-Nabawi & Rawdah',mosques:'Mosques & Prophet\'s sites',heritage:'Seerah & heritage',shop:'Shopping',parks:'Parks, nature & farms',fun:'Fun & games'},
  catsD:{haram:'Rawdah visit (book in Nusuk)',mosques:'Quba, Qiblatain, Seven Mosques',heritage:'Uhud, Al-Baqi, Seerah museum, Dar Al Madinah',shop:'Central souqs, dates market, mall',parks:'Aqiq, Al-Baydaa, Uhud view, date farms',fun:'Cinema, bowling, billiards, rides'},
  placesH:'Pick the places you want.', all:'Select all', none:'Clear',
  kidsOk:'kids', noElderly:'needs climbing', overBudget:'over budget',
  paceQ:'What pace suits you?', paces:{relaxed:'Relaxed',balanced:'Balanced',packed:'Packed'},
  pacesH:{relaxed:'up to 3 activities a day, rest after lunch',balanced:'up to 5 activities a day',packed:'up to 7 activities, early start'},
  budgetQ:'What is your budget for the day?', foodQ:'What would you like to eat?', foodH:'We suggest restaurants near you from the cuisines you pick.', cuisL:'Cuisines you like',
  cuis:{local:'Local food',arabic:'Arabic & Levantine',pak:'Pakistani & Indian',turkish:'Turkish',asian:'Asian',western:'Western & burgers',sea:'Seafood'}, cuisLocalH:'Mandi, kabsa, Hijazi, ful & tamees',
  errCuis:'Choose at least one cuisine.', noMeals:'No meals', prayAt:n=>'at '+n, thenPray:'then pray there',
  listV:'☰ List', mapV:'🗺 Map', stayPt:'Where you stay', mapSimple:'A simple map without streets, as you are offline.', mapTap:'Tap any stop for its details.', mapMore:'Details', mapGo:'Google Maps ↗', mapLeg:'🚶 dashed: walk · 🚌 bus · 🚕 car or taxi',
  imgBtn:'🖼 Image', imgMenu:'Save the plan as an image', imgT:'Your plan as an image', imgHold:'Press and hold the image to save or share it.', imgSave:'⬇ Download image', imgShare:'↗ Share', imgMade:'Made with Wjhatk',
  mealsL:'Which meals should we add?', mealsN:{breakfast:'Breakfast',lunch:'Lunch',dinner:'Dinner',coffee:'Coffee break'}, breakfast:{low:'Local breakfast (ful & tamees)',mid:'Breakfast at a café',high:'Hotel or fine-dining breakfast'}, coffee:{low:'Coffee & dates break',mid:'Specialty coffee break',high:'Coffee & dessert at an upscale café'}, late:{low:'Late-night coffee',mid:'Late-night specialty coffee',high:'Late-night coffee & dessert'}, budgetL:'Budget', moreIdeas:n=>'💡 '+n+' more ideas', budgets:{low:'Low',mid:'Medium',high:'High'},
  budgetsH:{low:'local eateries and free places',mid:'family restaurants and cafés',high:'fine dining'},
  haram:'I prefer to pray at Masjid an-Nabawi', haramH:'We add time to reach the Haram before each prayer',
  guideQ:'Would you like a tour guide with you?', guideNo:'No, thanks', guideNoH:'I\'ll explore with the plan', guideYes:'Yes, I\'d like a guide', guideYesH:'Joins you all day',
  guidePick:'Choose your guide:', guideMore:'🔄 Other guides', guideSample:'Sample guides, randomly made for this demo.', guideYears:n=>n+' years\' experience', perHour:'SAR/hour',
  errGuide:'Choose a guide, or pick "No, thanks".', yourGuide:'Your guide', guideFee:(n,h)=>'≈ '+n+' SAR for '+h+' h', guideNone:'No guide',
  gLangs:{ar:'Arabic',en:'English',ur:'Urdu',id:'Indonesian',tr:'Turkish',fr:'French',ms:'Malay',bn:'Bengali'},
  gSpec:{haram:'Masjid an-Nabawi',mosques:'Mosques & Prophet\'s sites',heritage:'Seerah, history & museums',shop:'Shopping & gifts',parks:'Parks & nature',fun:'Fun & games'},
  reviewQ:'Ready? Review your day', reviewH:'Tap any line to change it.',
  rv:{guide:'Guide',meals:'Meals',when:'Day & time',arrive:'Start',depart:'Departure',who:'Travellers',stay:'Stay',acts:'Activities',pace:'Pace',budget:'Budget',food:'Food'},
  prayHaram:'at Masjid an-Nabawi', prayNear:'at the nearest mosque', prayNearX:n => 'at a mosque near '+n, create:'Create my plan ✦',
  errDate:'Enter the date and time.', errOrder:'The end time must be at least 2 hours after the start.', errLate:'A plan can run past midnight until 4:00 am.', outdoorH:'🌤 Outdoors: suggested before 12 pm or after 4 pm, out of the midday heat.', nextDay:'ends after midnight 🌙',
  errLong:'Trips can be up to 14 days.', errNone:'Choose at least one activity.', errCats:'Choose at least one interest.',
  placesCount:n=>n+' places',

  tripT:'My day plan', emptyT:'No day planned yet', emptyH:'Answer a few short questions and we will build a day plan.', startPlan:'Start planning',
  p:{fajr:'Fajr',dhuhr:'Dhuhr',asr:'Asr',maghrib:'Maghrib',isha:'Isha',jumuah:'Jumu\'ah'},
  checkin:'Arrival and check-in', depart:{any:'Leave for departure',plane:'Leave for the airport',train:'Leave for the station',car:'Start the drive home'},
  rest:'Rest at your accommodation', walk:'walk', car:'by car', bus:'by bus', taxi:'by taxi',
  busHow:'Getting there by bus', busWalkTo:n=>`Walk ${n} min to the stop at`, busTake:(no,dir)=>`Take route ${no} towards ${dir}`,
  busOff:(st,n)=>`Get off at ${st} after ${n} stop${n>1?'s':''}`, busWalkEnd:n=>`Then walk ${n} min`, busEvery:n=>`a bus about every ${n} min`,
  busFare:n=>`SAR ${n} a ride with the Madinah Bus card or app`, busNone:'No suitable bus route for this trip (none nearby, or slower than walking), so we planned a taxi.',
  nearStop:'Nearest bus stop', busRoutes:'routes', walkMin:n=>`${n} min walk`,
  lunch:{low:'Local lunch (mandi or kabsa)',mid:'Lunch at a family restaurant',high:'Fine-dining lunch'},
  dinner:{low:'Light dinner (mutabbaq or shawarma)',mid:'Dinner at a family restaurant',high:'Fine-dining dinner'},
  swap:'⇄ Swap', earlier:'↑ Earlier', later:'↓ Later', rm:'✕ Remove', moveTo:'Move to another day', map:'Open map ↗',
  add:'+ Add activity', addTitle:'Add an activity to this day', noMore:'You have added every available place.',
  noTime:'No time for activities on this day.', dayOver:'Did not fit in this day:',
  leftover:n=>n+' didn\'t fit', leftoverT:'More ideas from your interests', leftoverH:'These did not fit your hours. Add any of them (it may push another one out), or stay out later.',
  addHere:'Add to my day', until:'until', copyPlan:'Copy plan as text', copyAnswers:'Copy answers', copied:'Copied ✓', copyFail:'Could not copy', cancel:'Cancel', confirmDel:'Yes, delete it', cost:'Estimated cost', checkFee:'check fees',
  edit:'Change choices', print:'Print plan', reset:'New plan', resetQ:'Delete the current plan and start again?',
  noSwap:'No alternative available', menu:'Options', lang:'العربية',
  disclaimer:'Prayer times are calculated for Madinah (Umm al-Qura) and may differ by a few minutes. Locations, opening hours and costs are approximate.',
  prayers:'Prayers', swipe:'Swipe left or right to change day',

  survT:'Visitor survey', sugQ:'Any suggestions?', sugPh:'Write your suggestion here (optional)…', send:'Send',
  thanks:'Thank you!', savedLocal:'Your answer was saved on this device.', savedTmp:'Saved temporarily; export answers before closing.',
  count:n=>'Answers on this device: '+n, exportBtn:'Export answers', again:'New answer', online:'Open the online survey ↗',
  onlineH:'To send your answer straight to the project team:',

  projT:'About the project', printReport:'Print the full report', prev:'Previous', nextSec:'Next',
  fin:(r,n,b)=>'Monthly revenue: SAR '+r+'\nNet result: SAR '+n+'\nBreak-even: '+b,
  finCov:'covered by partners alone', finPk:n=>n+' packages a month', finNo:'not reachable at this margin'
}};
function T(k){ const v = L[lang][k]; return v === undefined ? k : v }

function applyLang(){
  const de = document.documentElement; de.lang = lang; de.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $$('[data-t]').forEach(e => { e.textContent = T(e.dataset.t) });
  const page = document.body.dataset.title; document.title = (page ? T(page)+' · ' : '') + T('brand');
  const b = $('#langBtn'); if (b) b.textContent = lang === 'ar' ? 'EN' : 'ع';
}
function toggleLang(){ lang = lang === 'ar' ? 'en' : 'ar'; ls.set('wjhatkLang', lang); applyLang(); if (typeof render === 'function') render() }

/* inside the claude.ai viewer (a sandboxed frame) printing, downloads and pop-up dialogs are blocked */
const EMBED = (() => { try { return window.self !== window.top } catch(e){ return true } })();
async function copyText(text, btn){
  let ok = false; try { await navigator.clipboard.writeText(text); ok = true } catch(e){}
  if (btn){ const old = btn.textContent; btn.textContent = ok ? T('copied') : T('copyFail'); setTimeout(() => { btn.textContent = old }, 1600) }
  return ok;
}

/* bottom sheet */
function openSheet(html){
  const w = $('#sheet'); w.querySelector('.sheet').innerHTML = '<div class="grab"></div>' + html;
  w.hidden = false; requestAnimationFrame(() => w.classList.add('open'));
}
function closeSheet(){ const w = $('#sheet'); if (!w) return; w.classList.remove('open'); setTimeout(() => { w.hidden = true }, 200) }

function boot(){
  applyLang();
  const w = $('#sheet'); if (w) w.addEventListener('click', e => { if (e.target === w) closeSheet() });
  if (typeof render === 'function') render();
}
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});

const ICONS = {
  back:'<svg class="flip" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
  more:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>'
};
