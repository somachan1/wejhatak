/* وجهتك — مخطط الرحلة: شاشة لكل سؤال | Wjhatk — trip builder, one question per screen */

function screens(){
  return ['when','stay','cats','pace','budget','food','guide','review'];
}
let idx = 0;

const opt = (on, click, ico, label, hint, multi) =>
  `<button type="button" class="opt ${on?'on':''}" aria-pressed="${on}" onclick="${click}">${ico?`<span class="ico">${ico}</span>`:''}<span class="txt"><b>${label}</b>${hint?`<small>${hint}</small>`:''}</span><span class="tick">${on?'✓':''}</span></button>`;

const VIEWS = {
  when: () => ({ title:T('whenQ'), hint:T('whenH'), body:`
    <div class="opts two">${[['wd','🗓'],['fri','🕌']].map(([k,i]) => opt(S.dayType===k, `setDayType('${k}');saveS();keepScroll(render)`, i, T('dayTypes')[k], T('dayTypesH')[k])).join('')}</div>
    <div style="height:12px"></div>
    <div class="row2">
      <label class="field"><span>${T('from')}</span><input type="time" id="fFrom" value="${S.startTime}" onchange="S.startTime=this.value;saveS();keepScroll(render)"></label>
      <label class="field"><span>${T('to')}</span><input type="time" id="fTo" value="${S.endTime}" onchange="S.endTime=this.value;saveS();keepScroll(render)"></label>
    </div>
    ${!check('when') ? `<p class="hint" style="margin:-2px 0 10px">⏱ ${T('hoursN')(Math.round((endM(S)-toM(S.startTime))/30)/2)}${endM(S) > 1440 ? ' · '+T('nextDay') : ''}</p>` : ''}` }),

  who: () => ({ title:T('whoQ'), body:`
    <div class="opts two">${[['solo','🧍'],['couple','👫'],['family','👨‍👩‍👧'],['friends','👥']].map(([k,i]) => opt(S.group===k, `setGroup('${k}')`, i, T('groups')[k])).join('')}</div>
    <div style="height:12px"></div>
    <div class="counter"><span>${T('adults')}</span><button type="button" onclick="inc('adults',-1)" aria-label="-">−</button><b>${S.adults}</b><button type="button" onclick="inc('adults',1)" aria-label="+">+</button></div>
    <div class="counter"><span>${T('children')}</span><button type="button" onclick="inc('kids',-1)" aria-label="-">−</button><b>${S.kids}</b><button type="button" onclick="inc('kids',1)" aria-label="+">+</button></div>
    <label class="switch"><span class="txt"><b>${T('elderly')}</b><small>${T('elderlyH')}</small></span><input type="checkbox" ${S.elderly?'checked':''} onchange="S.elderly=this.checked;saveS()"></label>` }),

  stay: () => ({ title:T('stayQ'), hint:T('stayH'), body:`
    <div class="tight"><div class="opts two">${Object.keys(AREA).map(k => opt(S.area===k, `setv('area','${k}')`, AREA_ICON[k], T('areas')[k], T('areasH')[k])).join('')}</div>
    <div style="height:10px"></div>
    <label class="switch"><span class="txt"><b>🚌 ${T('useBus')}</b><small>${T('useBusH')}</small></span><input type="checkbox" id="tBus" ${S.transport==='bus'?'checked':''} onchange="setTransport('bus',this.checked)"></label>
    <label class="switch"><span class="txt"><b>🚗 ${T('useCar')}</b><small>${T('useCarH')}</small></span><input type="checkbox" id="tCar" ${S.transport==='car'?'checked':''} onchange="setTransport('car',this.checked)"></label>
    </div>` }),

  cats: () => ({ title:T('catsQ'), hint:T('catsH'), body:`
    <div class="tight"><div class="opts two">${CATS.map(k => opt(S.cats.includes(k), `toggleCat('${k}')`, ICON[k], T('cats')[k], T('catsD')[k])).join('')}</div></div>` }),

  pace: () => ({ title:T('paceQ'), hint:T('paceH'), body:`<div class="tight">
    <div class="opts">${[['relaxed','🌿'],['balanced','⚖'],['packed','⚡']].map(([k,i]) => opt(S.pace===k, `setv('pace','${k}')`, i, T('paces')[k], T('pacesH')[k])).join('')}</div>
    <div style="height:10px"></div>
    <label class="switch"><span class="txt"><b>${T('accessL')}</b><small>${T('accessH')}</small></span><input type="checkbox" ${S.access?'checked':''} onchange="S.access=this.checked;saveS()"></label>
    <label class="switch"><span class="txt"><b>${T('kidsL')}</b><small>${T('kidsH')}</small></span><input type="checkbox" ${S.withKids?'checked':''} onchange="S.withKids=this.checked;saveS()"></label>
    </div>` }),

  budget: () => ({ title:T('budgetQ'), body:`<div class="tight">
    <div class="label">${T('budgetL')}</div>
    <div class="opts">${[['low','💵'],['mid','💳'],['high','💎']].map(([k,i]) => opt(S.budget===k, `setv('budget','${k}')`, i, T('budgets')[k], T('budgetsH')[k])).join('')}</div>
    </div>` }),

  food: () => ({ title:T('foodQ'), hint:T('foodH'), body:`<div class="tight">
    <div class="label">${T('mealsL')}</div>
    <div class="chips">${['breakfast','lunch','coffee','dinner'].map(k => `<button type="button" class="chip ${S.meals.includes(k)?'on':''}" aria-pressed="${S.meals.includes(k)}" onclick="toggleMeal('${k}')">${{breakfast:'🥙',lunch:'🍽',coffee:'☕',dinner:'🌙'}[k]} ${T('mealsN')[k]}</button>`).join('')}</div>
    <div class="label" style="margin-top:14px">${T('cuisL')}</div>
    <div class="chips">${Object.keys(CUIS).map(k => `<button type="button" class="chip ${S.cuisines.includes(k)?'on':''}" aria-pressed="${S.cuisines.includes(k)}" onclick="toggleCuis('${k}')" ${S.meals.some(m => m !== 'coffee') ? '' : 'disabled'}>${CUIS_ICON[k]} ${T('cuis')[k]}${k === 'local' ? `<br><small>${T('cuisLocalH')}</small>` : ''}</button>`).join('')}</div>
    ${S.meals.includes('coffee') ? `<div class="label" style="margin-top:14px">${lang === 'ar' ? '☕ ماذا تحب في استراحة القهوة؟' : '☕ What would you like at the coffee break?'}</div>
    <div class="chips" style="grid-template-columns:repeat(3,1fr)">${Object.keys(DRINK).map(k => `<button type="button" class="chip ${(S.drinks||['coffee']).includes(k)?'on':''}" aria-pressed="${(S.drinks||['coffee']).includes(k)}" onclick="toggleDrink('${k}')">${DRINK[k][0]} ${drinkName(k)}</button>`).join('')}</div>` : ''}
    </div>` }),

  guide: () => {
    if (S.wantGuide && !(S.guideList||[]).length) newGuides();
    return { title:T('guideQ'), body:`<div class="tight">
    <div class="opts two">${opt(!S.wantGuide, 'setGuide(false)', '🚶', T('guideNo'), T('guideNoH'))}${opt(S.wantGuide, 'setGuide(true)', '🧑‍🏫', T('guideYes'), T('guideYesH'))}</div>
    ${S.wantGuide ? `<div class="linkrow" style="margin:12px 0 6px"><b>${T('guidePick')}</b><button type="button" class="link" onclick="newGuides();keepScroll(render)">${T('guideMore')}</button></div>
      ${S.guideList.map(g => guideCard(g, S.guide && S.guide.id === g.id)).join('')}
      <p class="hint" style="margin:6px 0 0">${T('guideSample')}</p>` : ''}</div>` };
  },

  review: () => {
    const list = screens(), at = id => list.indexOf(id), pool = poolOf(S);
    const row = (id, label, val) => `<button type="button" class="rv" onclick="go(${at(id)})"><span class="txt"><b>${label}</b><span class="val">${val}</span></span><i>✎</i></button>`;
    return { title:T('reviewQ'), hint:T('reviewH'), body:`<div class="review">
      ${row('when', T('rv').when, T('dayTypes')[S.dayType]+' · '+spanTxt(S))}
      ${row('stay', T('rv').stay, T('areas')[S.area]+' · '+T('modes')[S.transport])}
      ${row('cats', T('rv').acts, S.cats.map(k => ICON[k]+' '+T('cats')[k]).join(lang==='ar'?'، ':', '))}
      ${row('pace', T('rvPace'), T('paces')[S.pace]+(S.access ? ' · ♿' : '')+(S.withKids ? ' · 👧' : ''))}
      ${row('budget', T('rv').budget, T('budgets')[S.budget])}
      
      ${row('guide', T('rv').guide, S.wantGuide && S.guide ? '🧑‍🏫 '+esc(S.guide[lang])+' · '+S.guide.rate+' '+T('perHour') : T('guideNone'))}
    </div>` };
  }
};

/* ---------- مرشدون تجريبيون عشوائيون | random sample guides (made up, for the demo) ---------- */
const G_FIRST = [['أحمد','Ahmed'],['خالد','Khalid'],['عبدالله','Abdullah'],['فهد','Fahad'],['يوسف','Yousef'],['عمر','Omar'],['سارة','Sarah'],['نورة','Noura'],['ريم','Reem'],['مريم','Maryam'],['هند','Hind'],['ماجد','Majed']];
const G_LAST = [['الأنصاري','Al-Ansari'],['المدني','Al-Madani'],['الحربي','Al-Harbi'],['الجهني','Al-Juhani'],['العوفي','Al-Awfi'],['الرحيلي','Al-Ruhaili'],['الصاعدي','Al-Saedi'],['السناني','Al-Sinani']];
const G_LANGS = ['en','ur','id','tr','fr','ms','bn'];
const pick = a => a[Math.floor(Math.random()*a.length)];
function newGuides(){
  const rate = {low:[60,90],mid:[100,150],high:[180,260]}[S.budget], used = new Set(), out = [];
  while (out.length < 3){
    const f = pick(G_FIRST), l = pick(G_LAST); if (used.has(f[1])) continue; used.add(f[1]);
    const langs = ['ar', ...[...G_LANGS].sort(() => Math.random()-0.5).slice(0, 1+Math.floor(Math.random()*2))];
    const spec = [...S.cats].sort(() => Math.random()-0.5).slice(0, 2);
    out.push({id:'g'+Date.now().toString(36)+out.length, ar:f[0]+' '+l[0], en:f[1]+' '+l[1], langs, spec,
      rating:(4.5+Math.random()*0.5).toFixed(1), reviews:20+Math.floor(Math.random()*280), years:2+Math.floor(Math.random()*14),
      rate:Math.round((rate[0]+Math.random()*(rate[1]-rate[0]))/5)*5});
  }
  S.guideList = out; S.guide = null; saveS();
}
function guideCard(g, on){
  const initials = g[lang].split(' ').map(w => w.replace(/^(Al-|ال)/,'')[0]).join('');
  return `<button type="button" class="guide ${on?'on':''}" aria-pressed="${on}" onclick="chooseGuide('${g.id}')">
    <span class="av">${esc(initials)}</span>
    <span class="txt"><b>${esc(g[lang])}</b><small>⭐ ${g.rating} (${g.reviews}) · ${T('guideYears')(g.years)}</small>
      <small>🗣 ${g.langs.map(k => T('gLangs')[k]).join(lang==='ar'?'، ':', ')} · ${g.spec.map(k => T('gSpec')[k]).join(lang==='ar'?'، ':', ')}</small></span>
    <span class="price"><b>${g.rate}</b><small>${T('perHour')}</small></span></button>`;
}
function setGuide(on){ S.wantGuide = on; if (!on) S.guide = null; saveS(); keepScroll(render) }
function chooseGuide(id){ S.guide = (S.guideList||[]).find(g => g.id === id) || null; saveS(); keepScroll(render) }

function check(id){
  if (id === 'when'){
    if (!S.start || !S.startTime || !S.endTime) return T('errDate');
    if (endM(S) > 1440+LATE_END) return T('errLate');
    if (endM(S)-toM(S.startTime) < 120) return T('errOrder');
  }
  if (id === 'cats' && !S.cats.length) return T('errCats');
  if (id === 'food' && S.meals.some(m => m !== 'coffee') && !S.cuisines.length) return T('errCuis');
  if (id === 'guide' && S.wantGuide && !S.guide) return T('errGuide');
  if (id === 'review' && !poolOf(S).length) return T('errNone');
  return '';
}

function render(){
  const list = screens(); idx = Math.max(0, Math.min(idx, list.length-1));
  const [name, arg] = list[idx].split(':'), v = VIEWS[name](arg);
  $('#bar').style.width = ((idx+1)/list.length*100)+'%';
  $('#stepno').textContent = T('stepOf')(idx+1, list.length);
  const scr = $('#screen');
  scr.innerHTML = `<h1 class="q">${v.title}</h1>${v.hint?`<p class="hint">${v.hint}</p>`:''}<div>${v.body}</div><p class="err" id="err" role="alert"></p>`;
  scr.style.animation = 'none'; void scr.offsetWidth; scr.style.animation = '';
  $('#nextBtn').textContent = name === 'review' ? T('create') : T('next')+(lang==='ar'?' ←':' →');
  $('#backBtn').innerHTML = idx === 0 ? ICONS.home : ICONS.back;
}
function keepScroll(fn){ const s = $('#screen').scrollTop; fn(); $('#screen').scrollTop = s }

function go(i){ location.hash = 's'+i }
function next(){
  const list = screens(), id = list[idx].split(':')[0], e = check(id);
  if (e){ $('#err').textContent = e; return }
  if (id === 'review'){ PLAN = build(S); saveP(); ls.set('wjhatkDay','0'); location.href = 'trip.html'; return }
  go(idx+1);
}
$('#backBtn').onclick = () => { if (idx > 0) go(idx-1); else location.href = 'index.html' };

function setv(k, v, auto){ S[k] = v; saveS(); keepScroll(render); if (auto) setTimeout(next, 220) }
// bus and car are either/or; with neither, longer trips are by taxi
function setTransport(t, on){ S.transport = on ? t : 'taxi'; saveS(); keepScroll(render) }
function setGroup(g){ S.group = g; [S.adults, S.kids] = {solo:[1,0],couple:[2,0],family:[2,2],friends:[4,0]}[g]; saveS(); keepScroll(render) }
function inc(k, d){ S[k] = Math.max(k === 'adults' ? 1 : 0, Math.min(30, S[k]+d)); saveS(); keepScroll(render) }
function toggleMeal(k){ S.meals = S.meals.includes(k) ? S.meals.filter(x => x !== k) : [...S.meals, k]; saveS(); keepScroll(render) }
function toggleDrink(k){ const d = S.drinks || ['coffee']; S.drinks = d.includes(k) ? d.filter(x => x !== k) : [...d, k]; saveS(); keepScroll(render) }
function toggleCuis(k){ S.cuisines = S.cuisines.includes(k) ? S.cuisines.filter(x => x !== k) : [...S.cuisines, k]; saveS(); keepScroll(render) }
function toggleCat(k){ S.cats = S.cats.includes(k) ? S.cats.filter(x => x !== k) : [...S.cats, k]; saveS(); keepScroll(render) }

function fromHash(){
  const h = location.hash.slice(1);
  idx = h === 'review' ? screens().length-1 : (+h.replace('s','') || 0);
  // do not let a reloaded or typed link skip past a screen with a problem
  const list = screens();
  for (let i = 0; i < idx; i++){ if (check(list[i].split(':')[0])){ idx = i; break } }
  render();
}
window.addEventListener('hashchange', fromHash);
applyLang(); fromHash();
