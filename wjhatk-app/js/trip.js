/* وجهتك — رحلتي: يوم في كل شاشة | Wjhatk — my trip, one day per screen */

let day = +(ls.get('wjhatkDay') || 0);
$('#homeBtn').innerHTML = ICONS.home;
$('#menuBtn').innerHTML = ICONS.more;

function C(){ return PLAN.s }
function days(){ return dayList(C()) }
function syncDays(ds){ while (PLAN.days.length < ds.length) PLAN.days.push([]); PLAN.days.length = ds.length }

/* the day as laid out. After a re-plan in the live view (PLAN.live) what was already done stays as it was (past), and the rest
   is laid out again from that time and place, without the mosques and restaurants already used */
function ctx(di){ const d = days()[di], c = C(), lv = di === 0 && PLAN.live;
  if (!lv) return {d, c, past:[]};
  const past = lv.past, used = past.filter(x => x.type === 'prayer' && x.at).map(x => x.at === 'haram' ? 'haram' : x.at.en), ate = past.filter(x => x.type === 'meal' && x.g).map(x => mealChain(x.g));
  return {d:{...d, start:lv.t}, c:{...c, from:lv.from, praySkip:[...(c.praySkip || []), ...used], mealSkip:[...(c.mealSkip || []), ...ate]}, past} }
function dayLayout(di, ids){ const x = ctx(di), L = layout(x.d, ids || PLAN.days[di], x.c); return {items:[...x.past, ...L.items], overflow:L.overflow, np:x.past.length} }
const where = it => it.type === 'act' ? P[it.id] : it.loc;
// Google Maps directions from the last stop, by the way the plan goes (walking, transit, or driving for a car or taxi)
const dirUrl = (a, b, mode) => 'https://www.google.com/maps/dir/?api=1&origin='+a.lat+','+a.lng+'&destination='+b.lat+','+b.lng+'&travelmode='+({walk:'walking', bus:'transit'}[mode] || 'driving');
const dirBtn = url => `<span class="dirb" role="link" onclick="event.stopPropagation();event.preventDefault();window.open('${url}','_blank','noopener')">${T('dirs')}</span>`;

/* one day → rows */
function dayView(d, di, forPrint){
  const c = C(), ids = PLAN.days[di], {items, overflow, np} = dayLayout(di), people = c.adults + c.kids*0.5;
  let via = '', cost = 0, html = '', at = AREA[c.area] || HARAM, eaten = new Set(), prev = AREA[c.area] || AREA.central, leg = null;
  // each stop shows its number on the map; tapping the number shows it there
  const nums = {}; if (!forPrint){ STOPS = mapStops(d, items); STOPS.forEach((s, i) => { if (i) s.n.forEach(n => nums[n] = i) }) }
  const pin = n => nums[n] ? `<span class="num" role="button" title="${esc(T('mapV'))}" onclick="event.stopPropagation();event.preventDefault();stopTap(${nums[n]})">${nums[n]}</span>` : '';
  // ⇄ beside a place or a meal: swap it for something else nearby
  const sw = (fn, arg, n) => forPrint || n < np ? '' : `<span class="swapb" role="button" title="${esc(T('swap'))}" onclick="event.stopPropagation();event.preventDefault();${fn}(${arg})">⇄</span>`;
  for (const [n, it] of items.entries()){
    if (it.type === 'travel'){ leg = it; via = ({walk:'🚶 ',car:'🚗 ',bus:'🚌 '}[it.mode] || '🚕 ')+it.min+' '+T('min')+(it.bus ? ' · '+it.bus.legs.map(l => l.no).join(' + ') : '');
      if (it.mode === 'taxi') cost += Math.round(10+2*it.k); if (it.mode === 'bus') cost += BUS_FARE*it.bus.legs.length; continue }
    const sub = []; if (via){ sub.push(via); via = '' }
    const here = where(it); if (here && leg && !forPrint && n >= np) sub.push(dirBtn(dirUrl(prev, here, leg.mode))); if (here) prev = here; leg = null;
    const end = it.e > it.s ? T('until')+' '+tf(it.e) : '';
    // a meal at one chosen restaurant or café (layout() picks it): its name and rating, and a tap opens it on the map
    if (it.type === 'meal' && it.g){ const g = it.g; at = it.loc; cost += MEAL[it.k][c.budget]*people;
      html += `<a class="trow" style="text-decoration:none;color:inherit" target="_blank" rel="noopener" href="${gmapUrl(g)}"><span class="tm">${tf(it.s)}</span>${pin(n)}<span class="ti">${mealIco(it.k)}</span><span class="tx"><b>${esc(gname(g))}${g[3] ? ` <small style="display:inline">★ ${g[3]}</small>` : ''}</b><small>${[mealWhat(it.k), end, ...sub].filter(Boolean).join(' · ')}</small></span>${sw('swapMeal', n, n)}<span class="chev">${forPrint ? '' : '↗'}</span></a>`;
      continue }
    if (it.type === 'act'){
      const p = P[it.id]; at = p; if (p.cost > 0) cost += p.cost*people;
      if (p.cost < 0) sub.push('💳 '+T('checkFee'));
      html += `<button class="trow" onclick="openAct('${p.id}')"><span class="tm">${tf(it.s)}</span>${pin(n)}<span class="ti">${ICON[p.cat]}</span><span class="tx"><b>${esc(nm(p))}</b><small>${[end, ...sub].filter(Boolean).join(' · ')}</small></span>${sw('swapAct', `'${p.id}'`, n)}<span class="chev">${forPrint ? '' : lang==='ar' ? '‹' : '›'}</span></button>`;
    } else {
      let ico = '', label = '', cls = 'soft';
      if (it.type === 'prayer'){ ico = '🕌'; cls = 'prayer'; label = `${T('p')[it.k]} <small style="display:inline">(${tf(it.adhan)}) ${esc(prayWhere(it))}</small>`; if (it.loc) at = it.loc }
      if (it.type === 'meal'){ ico = mealIco(it.k); label = T(it.k)[c.budget]; cost += MEAL[it.k][c.budget]*people;
        const mp = mealPick(at, eaten, c.cuisines, it.k, c.drinks); if (mp) sub.push('📍 '+mp) }
      if (it.type === 'rest'){ ico = '🛏'; label = T('rest') }
      if (it.type === 'checkin'){ ico = '🧳'; label = T('checkin') }
      if (it.type === 'depart'){ ico = '✈'; cls = 'prayer'; label = T('depart')[c.leave] }
      html += `<div class="trow ${cls}"><span class="tm">${tf(it.s)}</span>${pin(n)}<span class="ti">${ico}</span><span class="tx"><b style="font-size:14px">${label}</b>${sub.length || (end && it.type!=='prayer') ? `<small>${[it.type!=='prayer'?end:'', ...sub].filter(Boolean).join(' · ')}</small>` : ''}</span>${it.type === 'prayer' && it.at ? sw('swapPray', n, n) : ''}</div>`;
    }
  }
  if (d.end - d.start < 45) html = `<p class="warn">${T('noTime')}</p>` + html;
  if (overflow.length) html += `<div class="warn">${T('dayOver')} ${overflow.map(id => `<b>${esc(nm(P[id]))}</b>`).join(lang==='ar'?'، ':', ')}</div>`;
  return {html, cost: Math.round(cost)};
}

function render(){
  if (!PLAN || !PLAN.s){
    $('#tabs').innerHTML = ''; $('#range').textContent = '';
    $('#screen').innerHTML = `<div class="empty"><div class="big">🗺</div><h1 class="q">${T('emptyT')}</h1><p class="hint">${T('emptyH')}</p></div>`;
    $('#bottom').innerHTML = `<a class="primary" href="plan.html#s0">${T('startPlan')}</a>`;
    return;
  }
  const ds = days(); syncDays(ds); day = Math.max(0, Math.min(day, ds.length-1)); ls.set('wjhatkDay', day);
  const c = C(), d = ds[day], v = dayView(d, day);
  $('#range').textContent = spanTxt(c)+' · '+T('areas')[c.area];
  $('#tabs').innerHTML = ds.length < 2 ? '' : ds.map((x,i) => `<button class="tab ${i===day?'on':''}" onclick="setDay(${i})">${T('dayN')} ${i+1}<small>${fmtDate(x.dt,true)}</small></button>`).join('');
  const on = $('#tabs .on'); if (on) on.scrollIntoView({inline:'center', block:'nearest'});
  $('#screen').innerHTML = `
    ${c.wantGuide && c.guide ? guideBox(c) : ''}
    ${liveBox()}
    <div class="map" id="map" dir="ltr"></div><p class="hint" id="mapNote" style="margin:6px 2px 10px;font-size:12px">${T('mapTap')} ${T('mapLeg')}</p>
    <div class="tl">${v.html}</div>
    ${ds.length > 1 && day === 0 ? `<p class="notice">↔ ${T('swipe')}</p>` : ''}
    <p class="notice">${T('disclaimer')}</p>`;
  drawMap(); liveTick();
  $('#bottom').innerHTML = `<button class="secondary" style="flex:0 0 auto" onclick="exportImg()">${T('imgBtn')}</button><button class="primary" onclick="openAdd()">${T('add')}</button>`;
}
// the guide joins for the whole plan: fee = hourly rate × planned hours
// with a chosen restaurant the row names the meal only (breakfast, lunch...), since the place itself says what it serves
const mealWhat = k => k === 'late' ? (lang === 'ar' ? 'قهوة آخر الليل' : 'Late-night coffee') : T('mealsN')[k];
const mealIco = k => ({breakfast:'🥙',coffee:'☕',late:'🌙'}[k] || '🍽');
const prayWhere = it => it.at === 'haram' ? T('prayHaram') : it.at ? T('prayAt')(lang === 'ar' ? it.at.ar : it.at.en) : it.near ? T('prayNearX')(lang === 'ar' ? it.near[0] : it.near[1]) : T('prayNear');
function guideBox(c){
  const g = c.guide, h = Math.round((endM(c)-toM(c.startTime))/30)/2, initials = g[lang].split(' ').map(w => w.replace(/^(Al-|ال)/,'')[0]).join('');
  return `<div class="guidecard"><span class="av">${esc(initials)}</span><span style="flex:1;min-width:0"><b>🧑‍🏫 ${T('yourGuide')}: ${esc(g[lang])}</b>
    <small>⭐ ${g.rating} · 🗣 ${g.langs.map(k => T('gLangs')[k]).join(lang==='ar'?'، ':', ')} · ${T('guideFee')(Math.round(g.rate*h), h)}</small></span></div>`;
}
function setDay(i){ day = i; render(); $('#screen').scrollTop = 0 }

/* swipe between days */
let sx = null, sy = null;
// (not on the map, where a swipe moves the map)
$('#screen').addEventListener('touchstart', e => { if (e.target.closest('.map')){ sx = null; return } sx = e.touches[0].clientX; sy = e.touches[0].clientY }, {passive:true});
$('#screen').addEventListener('touchend', e => {
  if (sx === null || !PLAN) return;
  const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
  if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy)*1.5) return;
  const forward = lang === 'ar' ? dx > 0 : dx < 0, n = PLAN.days.length;
  const nd = day + (forward ? 1 : -1); if (nd >= 0 && nd < n) setDay(nd);
});

/* edits */
function save(){ saveP(); render() }
function openAct(id){
  const c = C(), ds = days(), ids = PLAN.days[day], ii = ids.indexOf(id), p = P[id];
  const items = dayLayout(day).items, k = items.findIndex(x => x.type === 'act' && x.id === id), it = items[k], tr = k > 0 && items[k-1].type === 'travel' ? items[k-1] : null;
  openSheet(`<h3>${ICON[p.cat]} ${esc(nm(p))}</h3>
    <small class="hint">${it ? tf(it.s)+' – '+tf(it.e) : T('dayOver')}${p.cost < 0 ? ' · 💳 '+T('checkFee') : ''}<br>🕘 ${T('openHours')}: ${hoursTxt(p,c)}</small>
    ${note(p) ? `<p style="margin:6px 0 0">${esc(note(p))}</p>` : ''}
    ${histHtml(p)}
    ${typeof isOutdoor === 'function' && isOutdoor(p) ? `<p class="hint" style="margin:6px 0 0">${T('outdoorH')}</p>` : ''}
    ${busHtml(p, c, tr)}
    ${nearHtml(p)}
    <div class="acts">
      <a class="full main" target="_blank" rel="noopener" href="${placeMap(p)}">${T('map')}</a>
      <button onclick="edit('up','${id}')" ${ii<=0?'disabled':''}>${T('earlier')}</button>
      <button onclick="edit('down','${id}')" ${ii>=ids.length-1?'disabled':''}>${T('later')}</button>
      <button onclick="edit('swap','${id}')">${T('swap')}</button>
      <button class="danger" onclick="edit('rm','${id}')">${T('rm')}</button>
    </div>
    ${ds.length > 1 ? `<div class="label" style="margin-top:14px">${T('moveTo')}</div><div class="daypick">${ds.map((x,j) => j===day ? '' : `<button onclick="edit('move','${id}',${j})">${T('dayN')} ${j+1} · ${fmtDate(x.dt,true)}</button>`).join('')}</div>` : ''}`);
}
/* a few lines of history and a photo (js/history.js, HIST: text checked against sources, photos from Wikimedia Commons with their
   author and licence). Inside the Claude link outside pictures are blocked: the photo then removes itself and the text stays. */
function histHtml(p){ const h = typeof HIST !== 'undefined' && HIST[p.id]; if (!h) return '';
  const file = h.img ? h.img.replace(/^File:/, '') : '';
  return (file ? `<figure class="hph"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=640" alt="${esc(nm(p))}" loading="lazy" onerror="this.closest('figure').remove()"><figcaption>${T('photoBy')} ${esc(h.by || '')} · <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}" target="_blank" rel="noopener">Wikimedia Commons</a></figcaption></figure>` : '')+
    (h[lang] ? `<div class="label" style="margin-top:10px">${T('histL')}</div><p style="margin:4px 0 0;line-height:1.7">${esc(h[lang])}</p>` : '') }
(function loadHist(){ const s = document.createElement('script'); s.src = 'js/history.js'; s.onerror = () => {}; document.head.appendChild(s) })();
/* Madinah Bus: the way there by bus (when the plan uses buses) and the stop nearest the place */
const stopLink = s => `<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${s.lat},${s.lng}">${esc(nm(s))}</a>`;
const routeChip = l => `<b style="border:2px solid ${l.color};border-radius:6px;padding:0 6px">${l.no}</b>`;
function busHtml(p, c, tr){
  let h = '';
  if (tr && tr.bus){ const b = tr.bus, steps = [T('busWalkTo')(Math.max(1,Math.round(b.walk1)))+' '+stopLink(b.legs[0].on)];
    b.legs.forEach(l => { steps.push(T('busTake')(routeChip(l), esc(nm(l.dir)))); steps.push(T('busOff')(stopLink(l.off), l.n)) });
    if (b.walk2 >= 1) steps.push(T('busWalkEnd')(Math.round(b.walk2)));
    h += `<div class="label" style="margin-top:12px">🚌 ${T('busHow')}</div><ol style="margin:4px 0;padding-inline-start:20px;line-height:1.7">${steps.map(s => `<li>${s}</li>`).join('')}</ol>
      <small class="hint">${b.legs.map(l => l.no+': '+T('busEvery')(l.every)).join(' · ')} · ${T('busFare')(BUS_FARE)}</small>`;
  } else if (tr && tr.noBus) h += `<p class="hint" style="margin:10px 0 0">🚕 ${T('busNone')}</p>`;
  const n = nearStops(p, c, 1.5)[0];
  if (n) h += `<p style="margin:10px 0 0">🚏 ${T('nearStop')}: ${stopLink(n.s)} · ${T('busRoutes')} ${n.s.routes.join(lang === 'ar' ? '، ' : ', ')} · ${T('walkMin')(Math.max(1,Math.round(n.w)))}</p>`;
  return h;
}
function edit(op, id, arg){
  const ds = PLAN.days, ids = ds[day], ii = ids.indexOf(id);
  if (op === 'up' && ii > 0) [ids[ii-1], ids[ii]] = [ids[ii], ids[ii-1]];
  else if (op === 'down' && ii < ids.length-1) [ids[ii+1], ids[ii]] = [ids[ii], ids[ii+1]];
  else if (op === 'rm') ids.splice(ii, 1);
  else if (op === 'move'){ ids.splice(ii, 1); ds[arg] = order([...ds[arg], id]) }
  else if (op === 'swap'){
    const used = new Set(ds.flat()), cur = P[id], list = PLACES.filter(p => p.cat === cur.cat && allowed(p, C())), k = list.findIndex(p => p.id === id);
    let pick = null;
    for (let j = 1; j <= list.length; j++){ const p = list[(k+j) % list.length]; if (!used.has(p.id)){ pick = p; break } }
    if (!pick) pick = PLACES.find(p => !used.has(p.id) && allowed(p, C()));
    if (!pick){ const b = [...$$('.sheet .acts button')].find(x => x.textContent === T('swap')); if (b) b.textContent = T('noSwap'); return }
    ids[ii] = pick.id; save(); openAct(pick.id); return;
  }
  closeSheet(); save();
}
// ⇄ on a place: another place that still fits the day where it was (opening hours, prayers, heat), chosen by the stops before and after it:
// best on the way between them (the least detour), then near either. A place swapped out is not offered again.
// Another kind than the day already has, and one of the visitor's interests, count as closer.
const SWAPPED = new Set();
function swapAct(id){
  const c = C(), d = days()[day], ids = PLAN.days[day], ii = ids.indexOf(id), cur = P[id]; if (ii < 0) return;
  SWAPPED.add(id);
  const used = new Set(PLAN.days.flat()), kinds = new Set(ids.filter(x => x !== id).map(x => kindOf(P[x])));
  // the stops on either side of it (where the visitor stays when there is none)
  const its = dayLayout(day).items.filter(x => x.type !== 'travel' && where(x)), k = its.findIndex(x => x.type === 'act' && x.id === id);
  const a = (k > 0 && where(its[k-1])) || stay(c), b = (k >= 0 && k < its.length-1 && where(its[k+1])) || a;
  const score = p => { const pa = km(a, p), pb = km(p, b); return (pa+pb-km(a, b))+0.5*Math.min(pa, pb)+(c.cats.includes(p.cat) ? 0 : 0.7)+(kinds.has(kindOf(p)) ? 1.5 : 0) };
  // only places the planner offers (mosques come with the prayers), and no other visit may drop out of the day
  const list = PLACES.filter(p => CATS.includes(p.cat) && !used.has(p.id) && !SWAPPED.has(p.id) && allowed(p, c) && Math.min(km(a, p), km(p, b)) < 6).sort((x, y) => score(x)-score(y));
  const lost = dayLayout(day).overflow.length;
  for (const p of list.slice(0, 20)){
    const t = ids.slice(); t[ii] = p.id; const L = dayLayout(day, t);
    if (L.overflow.length <= lost && !L.overflow.includes(p.id)){ PLAN.days[day] = t; save(); return } }
  toast(T('noSwap')) }
// ⇄ on a meal: the next best restaurant or café between the stops before and after the meal (on the way first) that still lets every visit
// fit; the one shown is left out from now on. Where the visitor goes after the meal is kept for it (c.mealTo), for mealPlace in places.js.
function swapMeal(n){
  const c = C(), L0 = dayLayout(day), it = L0.items[n]; if (!it || !it.g) return;
  const nx = L0.items.slice(n+1).find(x => x.type !== 'travel' && x.type !== 'end' && where(x)), mt = c.mealTo = c.mealTo || {}, mt0 = mt[it.k];
  if (nx) mt[it.k] = {lat:where(nx).lat, lng:where(nx).lng};
  const skip = c.mealSkip = c.mealSkip || [], had = skip.length; let g = it.g;
  for (let k = 0; k < 6; k++){
    skip.push(mealChain(g));
    const L = dayLayout(day), nw = L.items.find(x => x.type === 'meal' && x.k === it.k && Math.abs(x.s-it.s) < 90);
    if (!nw || !nw.g) break;
    if (L.overflow.length <= L0.overflow.length){ save(); return }
    g = nw.g }
  skip.length = had; if (mt0) mt[it.k] = mt0; else delete mt[it.k]; toast(T('noSwap')) }
// ⇄ on a prayer: another mosque the visitor reaches before the iqama (the one shown is left out from now on), on the way between the stops
// before and after the prayer first (where the visitor goes next is kept for it, c.prayTo, for prayPlan in engine.js);
// when no named mosque is left, a mosque near the place before or after
function swapPray(n){
  const c = C(), L0 = dayLayout(day), it = L0.items[n]; if (!it || it.type !== 'prayer') return;
  const at = x => x.at === 'haram' ? 'haram' : x.at ? x.at.en : 'near:'+(x.near ? x.near[1] : '');
  if (!it.at){ toast(T('noSwap')); return }
  const nx = L0.items.slice(n+1).find(x => x.type !== 'travel' && x.type !== 'end' && x.type !== 'prayer' && where(x)), pt = c.prayTo = c.prayTo || {}, pt0 = pt[it.k];
  if (nx) pt[it.k] = {lat:where(nx).lat, lng:where(nx).lng};
  const skip = c.praySkip = c.praySkip || [], had = skip.length, was = at(it);
  skip.push(was);
  const L = dayLayout(day), nw = L.items.find(x => x.type === 'prayer' && x.k === it.k);
  if (nw && at(nw) !== was && L.overflow.length <= L0.overflow.length){ save(); return }
  skip.length = had; if (pt0) pt[it.k] = pt0; else delete pt[it.k]; toast(T('noSwap')) }
/* ---------- يومي الآن | the live day ----------
   "Start my day" turns it on: the top of the plan shows what is on now, what is next (when to leave, and directions) and the time
   to the next prayer, updated every 30 seconds. With the phone's location, staying at a place 10 minutes or more past its planned
   end re-plans the rest of the day from there (replan); without it, a button does the same. When it is time to leave for the next
   stop, a reminder (a notification if allowed, a vibration and a note), only while the app is open. */
let LIVE = ls.get('wjhatkLive') === '1', POS = null, GEO = null, TICK = null;
// now, in the plan's minutes (after midnight counts on from 24:00 when the plan runs late); window.NOW_M can set it for testing
function nowM(){ if (window.NOW_M != null) return NOW_M; const t = new Date(), m = t.getHours()*60+t.getMinutes(), d = days()[day]; return m < d.start-240 && m+1440 <= d.end+60 ? m+1440 : m }
const itName = it => it.type === 'act' ? ICON[P[it.id].cat]+' '+nm(P[it.id]) : it.type === 'meal' ? mealIco(it.k)+' '+(it.g ? gname(it.g) : T(it.k)[C().budget]) : it.type === 'prayer' ? '🕌 '+T('p')[it.k]+' · '+prayWhere(it) : '';
const hmTxt = m => T('hm')(Math.floor(m/60), Math.round(m%60));
function liveBox(){ return PLAN && day === 0 ? (LIVE ? '<div class="live" id="live"></div>' : `<button class="livebtn" onclick="liveOn()">${T('liveStart')}</button>`) : '' }
function liveOn(){ LIVE = true; ls.set('wjhatkLive', '1');
  try { if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission() } catch(e){}
  render() }
function liveOff(){ LIVE = false; ls.del('wjhatkLive'); if (GEO != null && navigator.geolocation) navigator.geolocation.clearWatch(GEO); GEO = null; POS = null; render() }
function liveTick(){
  const box = $('#live'); if (!LIVE || !box){ clearInterval(TICK); TICK = null; return }
  if (!TICK) TICK = setInterval(liveTick, 30000);
  if (GEO == null && navigator.geolocation) try { GEO = navigator.geolocation.watchPosition(p => { POS = {lat:p.coords.latitude, lng:p.coords.longitude} }, () => {}, {enableHighAccuracy:true, maximumAge:60000}) } catch(e){}
  const d = days()[day], now = nowM(), L = dayLayout(day), its = L.items, stops = its.filter(x => x.type !== 'travel' && x.type !== 'end');
  const cur = stops.find(x => x.s <= now && now < x.e), next = stops.find(x => x.s > now);
  const last = [...stops].reverse().find(x => x.e <= now);
  // still at the last stop 10 minutes after it ended (by location): the rest of the day is laid out again from here
  if (!cur && last && POS && where(last) && km(POS, where(last)) < 0.25 && now >= last.e+10 && next && its.indexOf(last) >= L.np){ replan(now, its.indexOf(last)); return }
  const np = d.pt && ['fajr','dhuhr','asr','maghrib','isha'].map(k => ({k:k === 'dhuhr' && d.fri ? 'jumuah' : k, t:d.pt[k]})).find(x => x.t > now);
  let h = `<div class="lrow"><b>${T('liveNow')}</b><span>${cur ? esc(itName(cur))+' · '+T('until')+' '+tf(cur.e) : now < d.start ? T('liveBefore')+' '+tf(d.start) : !next ? T('liveDone') : '—'}</span></div>`;
  if (next){ const k = its.indexOf(next), tr = k > 0 && its[k-1].type === 'travel' ? its[k-1] : null, from = k > 0 ? [...its.slice(0, k)].reverse().map(where).find(Boolean) : null;
    h += `<div class="lrow"><b>${T('liveNext')}</b><span>${esc(itName(next))} · ${tf(next.s)}${tr ? ' · '+T('liveLeave')(tf(tr.s)) : ''}</span>${tr && where(next) ? dirBtn(dirUrl(POS || from || stay(C()), where(next), tr.mode)) : ''}</div>`;
    // time to leave: one reminder per departure
    if (tr && now >= tr.s && now < next.s && ls.get('wjhatkLeft') !== String(tr.s)){ ls.set('wjhatkLeft', String(tr.s)); const msg = T('leaveNow')(itName(next).replace(/^\S+ /, ''));
      toast(msg); try { navigator.vibrate && navigator.vibrate([200, 100, 200]) } catch(e){}
      try { if ('Notification' in window && Notification.permission === 'granted') new Notification(T('brand'), {body:msg, icon:'icons/icon-192.png'}) } catch(e){} } }
  if (np) h += `<div class="lrow"><b>🕌</b><span>${T('livePray')(T('p')[np.k], hmTxt(np.t-now))}</span></div>`;
  h += `<div class="lbtns"><button onclick="replanNow()">${T('liveReplan')}</button><button onclick="liveOff()">${T('liveStop')}</button></div><small class="hint">${T('liveH')}</small>`;
  box.innerHTML = h }
// lay out the rest of the day again from now: what came before (up to the stop the visitor is at) stays, that stop ends now
function replan(now, k){
  const L = dayLayout(day), at = L.items[k]; if (!at) return; const past = L.items.slice(0, k+1).map(x => x === at ? {...x, e:Math.max(x.s, now)} : x);
  const done = new Set(past.filter(x => x.type === 'act').map(x => x.id)), from = POS && km(POS, where(at) || POS) < 0.5 ? POS : where(at) || POS || stay(C());
  PLAN.days[day] = PLAN.days[day].filter(id => !done.has(id));
  PLAN.live = {t:now, from:{lat:from.lat, lng:from.lng}, past};
  save(); toast(T('replanned')) }
// the button: from the stop the clock says the visitor is at (or has just left)
function replanNow(){ const now = nowM(), its = dayLayout(day).items; let k = -1;
  its.forEach((x, i) => { if (x.type !== 'travel' && x.type !== 'end' && x.s <= now) k = i }); if (k >= 0) replan(now, k) }

/* ---------- رابط الخطة | the plan as a link: the whole plan in the address (no server), opened by the same page ---------- */
const b64u = s => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = s => decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))));
function sharePlan(btn){
  const s = {...PLAN.s}; delete s.guideList;
  const url = location.href.split('#')[0].split('?')[0]+'#p='+b64u(JSON.stringify({s, days:PLAN.days}));
  if (navigator.share) navigator.share({title:T('brand')+' · '+T('tripT'), url}).catch(() => {});
  else copyText(url, btn) }
(function openShared(){
  const m = location.hash.match(/^#p=([\w-]+)/); if (!m) return;
  try { const p = JSON.parse(unb64u(m[1]));
    if (p && p.s && p.s.v === 3 && Array.isArray(p.days)){ p.s.start = p.s.end = dateFor(p.s.dayType === 'fri' ? 'fri' : 'wd'); PLAN = {s:p.s, days:p.days.map(ids => ids.filter(id => P[id]))}; saveP(); ls.set('wjhatkDay', '0'); day = 0; setTimeout(() => toast(T('shareGot')), 300) } } catch(e){}
  history.replaceState(null, '', location.pathname+location.search) })();

function toast(msg){ const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2200) }
function addPlace(id){ PLAN.days[day] = order([...PLAN.days[day], id]); closeSheet(); save() }
function openAdd(){
  const used = new Set(PLAN.days.flat()), free = PLACES.filter(p => !used.has(p.id) && allowed(p, C()));
  openSheet(`<h3>${T('addTitle')}</h3>${free.length ? CATS.map(k => { const o = free.filter(p => p.cat === k);
    return o.length ? `<div class="grp">${ICON[k]} ${T('cats')[k]}</div>` + o.map(p => `<button class="opt" onclick="addPlace('${p.id}')"><span class="txt"><b>${esc(nm(p))}</b><small>${dur(p, C())} ${T('min')}</small></span><span class="tick">+</span></button>`).join('') : '' }).join('') : `<p>${T('noMore')}</p>`}`);
}
function openMenu(){
  openSheet(`<h3>${T('menu')}</h3><div class="acts">
    ${PLAN ? `<a class="full" href="plan.html#review">✎ ${T('edit')}</a>
      ${EMBED ? `<button class="full" onclick="copyText(planText(),this)">📋 ${T('copyPlan')}</button>` : `<button class="full" onclick="closeSheet();printPlan()">🖨 ${T('print')}</button>`}` : ''}
    ${PLAN && !EMBED ? `<button class="full" onclick="sharePlan(this)">${T('shareL')}</button>` : ''}
    <button class="full" onclick="exportImg()">🖼 ${T('imgMenu')}</button>
    <button class="full" onclick="closeSheet();toggleLang()">🌐 ${T('lang')}</button>
    <a class="full" href="index.html">⌂ ${T('home')}</a>
    ${PLAN ? `<button class="full danger" onclick="askReset()">${T('reset')}</button>` : ''}
  </div>`);
}
function askReset(){
  openSheet(`<h3>${T('resetQ')}</h3><div class="acts">
    <button onclick="closeSheet()">${T('cancel')}</button>
    <button class="danger" onclick="PLAN=null;saveP();location.href='plan.html#s0'">${T('confirmDel')}</button></div>`);
}
function planText(){
  const ds = days(), c = C(), lines = [T('brand')+' — '+T('tripT')+' · '+nDaysTxt(ds.length)];
  ds.forEach((d,i) => {
    lines.push('', T('dayTypes')[c.dayType||'wd']+' · '+spanTxt(c));
    if (c.wantGuide && c.guide) lines.push('🧑‍🏫 '+T('yourGuide')+': '+c.guide[lang]+' · '+c.guide.rate+' '+T('perHour'));
    for (const it of dayLayout(i).items){
      const label = it.type === 'act' ? nm(P[it.id]) : it.type === 'prayer' ? T('p')[it.k]+' ('+tf(it.adhan)+') '+prayWhere(it) : it.type === 'meal' ? (it.g ? mealWhat(it.k)+': '+gname(it.g) : T(it.k)[C().budget])
        : it.type === 'rest' ? T('rest') : it.type === 'checkin' ? T('checkin') : it.type === 'depart' ? T('depart')[c.leave] : '';
      if (label) lines.push(tf(it.s)+'  '+label);
    }
  });
  lines.push('', T('disclaimer'));
  return lines.join('\n');
}
/* ---------- الخطة كصورة | the plan as an image (drawn on a canvas, no library) ---------- */
function planRows(){
  const c = C(), d = days()[0], rows = [], eaten = new Set(); let at = stay(c), via = '';
  for (const it of dayLayout(0).items){
    if (it.type === 'travel'){ leg = it; via = ({walk:'🚶',car:'🚗',bus:'🚌'}[it.mode] || '🚕')+' '+it.min+' '+T('min')+(it.bus ? ' · '+it.bus.legs.map(l => l.no).join(' + ') : ''); continue }
    let r = null;
    if (it.type === 'act'){ const p = P[it.id]; at = p; r = {ico:ICON[p.cat], t:nm(p), s:T('until')+' '+tf(it.e)} }
    else if (it.type === 'prayer'){ if (it.loc) at = it.loc; r = {ico:'🕌', t:T('p')[it.k]+' ('+tf(it.adhan)+')', s:prayWhere(it), pr:true} }
    else if (it.type === 'meal' && it.g){ at = it.loc; r = {ico:mealIco(it.k), t:gname(it.g)+(it.g[3] ? ' ★'+it.g[3] : ''), s:mealWhat(it.k)+' · '+T('until')+' '+tf(it.e)} }
    else if (it.type === 'meal'){ r = {ico:mealIco(it.k), t:T(it.k)[c.budget], s:[T('until')+' '+tf(it.e), mealPick(at, eaten, c.cuisines, it.k, c.drinks)].filter(Boolean).join(' · ')} }
    if (!r) continue;
    if (via){ r.s = via+' · '+r.s; via = '' }
    r.tm = tf(it.s); rows.push(r);
  }
  return rows;
}
let imgFile = null;
async function exportImg(){
  try { await document.fonts.ready } catch(e){}
  const c = C(), d = days()[0], rows = planRows(), cost = dayView(d, 0, true).cost, rtl = lang === 'ar';
  const css = getComputedStyle(document.documentElement), green = css.getPropertyValue('--g').trim() || '#1d5a46', font = getComputedStyle(document.body).fontFamily;
  const W = 1080, PAD = 48, cv = document.createElement('canvas'), x = cv.getContext('2d');
  const X = off => rtl ? W-off : off, F = (w, s) => { x.font = w+' '+s+'px '+font };
  const wrap = (txt, max) => { const out = []; let line = ''; for (const w of String(txt).split(' ')){ const t = line ? line+' '+w : w; if (line && x.measureText(t).width > max){ out.push(line); line = w } else line = t } if (line) out.push(line); return out };
  const TXT = PAD+250, TW = W-TXT-PAD-24;
  const head = [T('dayTypes')[c.dayType||'wd']+' · '+spanTxt(c), T('areas')[c.area]+' · ≈ '+cost+' '+T('sar')+' '+T('perPerson')];
  if (c.wantGuide && c.guide) head.push('🧑‍🏫 '+T('yourGuide')+': '+c.guide[lang]+' · '+c.guide.rate+' '+T('perHour'));
  const prays = ['fajr','dhuhr','asr','maghrib','isha'].map(k => (k === 'dhuhr' && d.fri ? T('p').jumuah : T('p')[k])+' '+tf(d.pt[k])).join('   ');
  // measure
  const draw = measure => {
    let y = 0;
    if (!measure){ x.fillStyle = '#f8f6ef'; x.fillRect(0, 0, W, cv.height); x.fillStyle = green; x.fillRect(0, 0, W, 136+head.length*44) }
    x.direction = rtl ? 'rtl' : 'ltr'; x.textAlign = 'start'; x.textBaseline = 'alphabetic';
    F('800', 64); if (!measure){ x.fillStyle = '#fff'; x.fillText(T('brand')+' · '+T('tripT'), X(PAD), 100) }
    y = 100; F('600', 32);
    for (const h of head){ y += 44; if (!measure){ x.fillStyle = 'rgba(255,255,255,.9)'; x.fillText(h, X(PAD), y) } }
    y += 84; F('600', 26);
    for (const l of wrap('🕌 '+prays, W-PAD*2)){ if (!measure){ x.fillStyle = '#6b6b5f'; x.fillText(l, X(PAD), y) } y += 36 }
    y += 10;
    for (const r of rows){
      F('700', 34); const tl = wrap(r.t, TW); F('500', 25); const sl = r.s ? wrap(r.s, TW) : [];
      const h = 36+tl.length*44+sl.length*34;
      if (!measure){
        x.fillStyle = r.pr ? '#eef4ef' : '#ffffff'; x.strokeStyle = '#e6e2d6'; x.lineWidth = 2;
        x.beginPath(); (x.roundRect ? x.roundRect(PAD, y, W-PAD*2, h, 22) : x.rect(PAD, y, W-PAD*2, h)); x.fill(); x.stroke();
        F('700', 30); x.fillStyle = green; x.fillText(r.tm, X(PAD+24), y+56);
        F('400', 44); x.fillStyle = '#000'; x.fillText(r.ico, X(PAD+178), y+60);
        let yy = y+30; F('700', 34); x.fillStyle = '#1f2a24'; for (const l of tl){ yy += 44; x.fillText(l, X(TXT), yy-12) }
        F('500', 25); x.fillStyle = '#6b6b5f'; for (const l of sl){ yy += 34; x.fillText(l, X(TXT), yy-8) }
      }
      y += h+14;
    }
    y += 14; F('500', 23);
    for (const l of wrap(T('disclaimer'), W-PAD*2)){ if (!measure){ x.fillStyle = '#8a8a7c'; x.fillText(l, X(PAD), y) } y += 32 }
    y += 8; F('700', 26); if (!measure){ x.fillStyle = green; x.fillText(T('imgMade')+' · '+T('brand'), X(PAD), y) }
    return y+PAD;
  };
  cv.width = W; cv.height = 10; cv.height = draw(true); draw(false);
  const url = cv.toDataURL('image/png');
  imgFile = null;
  try { const b = await new Promise(r => cv.toBlob(r, 'image/png')); const f = new File([b], 'wjhatk-plan.png', {type:'image/png'}); if (navigator.canShare && navigator.canShare({files:[f]})) imgFile = f } catch(e){}
  openSheet(`<h3>${T('imgT')}</h3><img src="${url}" alt="${esc(T('tripT'))}" style="width:100%;border-radius:12px;border:1px solid var(--line);display:block">
    <p class="hint" style="margin:8px 0 0">${T('imgHold')}</p>
    <div class="acts">${EMBED ? '' : `<a class="full main" download="wjhatk-plan.png" href="${url}">${T('imgSave')}</a>`}${imgFile ? `<button class="full" onclick="navigator.share({files:[imgFile],title:T('tripT')}).catch(()=>{})">${T('imgShare')}</button>` : ''}</div>`);
}
function printPlan(){
  const ds = days(), c = C();
  $('#printall').innerHTML = `<h1>${T('brand')} — ${T('tripT')} · ${nDaysTxt(ds.length)}</h1><p>${T('areas')[c.area]}</p>` +
    ds.map((d,i) => { const v = dayView(d, i, true); return `<section><h2>${T('dayTypes')[c.dayType||'wd']} · ${spanTxt(c)} · ≈ ${v.cost} ${T('sar')}</h2>${v.html}</section>` }).join('') +
    `<p>${T('disclaimer')}</p>`;
  window.print();
}

/* ---------- اليوم على الخريطة | the day on a map ----------
   A street map you can zoom and move (Leaflet, loaded only when the map is opened): OpenStreetMap pictures on the app's own website;
   inside the Claude link, which blocks map pictures, Madinah's streets drawn from js/roads.js. With no internet: a drawn map of the stops. */
let STOPS = [], MK = [], lmap = null, LL = null, RL = null;
// the day's stops in order, starting where the visitor stays; each one keeps how the visitor got there (mode) and a Google Maps link (go)
function mapStops(d, items){
  const c = C(), h = stay(c), out = [{lat:h.lat, lng:h.lng, ico:'🏨', t:T('stayPt'), tm:tf(d.start), home:true}]; let mode = null;
  // ⇄ beside a place or a meal: swap it for something else nearby
  const sw = (fn, arg, n) => forPrint || n < np ? '' : `<span class="swapb" role="button" title="${esc(T('swap'))}" onclick="event.stopPropagation();event.preventDefault();${fn}(${arg})">⇄</span>`;
  for (const [n, it] of items.entries()){
    if (it.type === 'travel'){ mode = it.mode; continue }
    let s = null;
    if (it.type === 'act'){ const p = P[it.id]; s = {lat:p.lat, lng:p.lng, ico:ICON[p.cat], t:nm(p), id:p.id, go:placeMap(p)} }
    else if (it.type === 'meal' && it.g) s = {lat:it.loc.lat, lng:it.loc.lng, ico:mealIco(it.k), t:gname(it.g), go:gmapUrl(it.g)};
    else if (it.type === 'prayer' && it.loc) s = {lat:it.loc.lat, lng:it.loc.lng, ico:'🕌', t:T('p')[it.k]+' · '+prayWhere(it), go:'https://www.google.com/maps/search/?api=1&query='+it.loc.lat+','+it.loc.lng};
    if (!s) continue;
    s.tm = tf(it.s); s.mode = mode; s.n = [n]; mode = null;
    const last = out[out.length-1];
    if (km(last, s) < 0.05 && !last.home){ last.t += ' · '+s.t; last.n.push(n); if (s.id && !last.id){ last.id = s.id; last.go = s.go } continue }   // the same spot again (a visit after praying there)
    out.push(s) }
  return out }
const LEG = {walk:{color:'#195744', dash:'5 7'}, bus:{color:'#2563a8'}, taxi:{color:'#1f2a24'}, car:{color:'#1f2a24'}};
// a row under the map: show that stop on the map with its card; on the drawn map, open it straight away
function stopTap(i){
  const m = MK[i];
  if (!lmap || !m){ stopAct(i); return }
  $('#map').scrollIntoView({behavior:'smooth', block:'center'});
  lmap.setView(m.getLatLng(), Math.max(lmap.getZoom(), 16)); m.openPopup() }
function stopAct(i){ const s = STOPS[i]; if (!s) return; if (s.id) openAct(s.id); else if (s.go) window.open(s.go, '_blank', 'noopener') }
function stopCard(s, i){
  return `<div class="pop" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><b>${s.home ? '⌂' : i} · ${esc(s.tm)}</b><div>${s.ico} ${esc(s.t)}</div>${s.id || s.go ? `<div class="pbtns">${s.id ? `<button onclick="openAct('${s.id}')">${T('mapMore')}</button>` : ''}${s.go ? `<a href="${s.go}" target="_blank" rel="noopener">${T('mapGo')}</a>` : ''}</div>` : ''}</div>` }
function drawMap(){
  const el = $('#map'); if (!el) return;
  if (lmap){ lmap.remove(); lmap = null } MK = [];
  const svg = () => { if (document.body.contains(el)) loadRoads().catch(() => {}).then(() => svgMap(el)) };
  if (navigator.onLine === false && !window.L){ svg(); return }
  loadLeaflet().then(() => EMBED ? loadRoads() : null).then(() => { if (document.body.contains(el)) leafMap(el) }).catch(svg) }
function loadLeaflet(){
  if (window.L) return Promise.resolve(); if (LL) return LL;
  return LL = new Promise((ok, no) => {
    const base = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/', css = document.createElement('link'), s = document.createElement('script');
    css.rel = 'stylesheet'; css.href = base+'leaflet.min.css'; document.head.appendChild(css);
    const fail = () => { LL = null; no() };
    s.src = base+'leaflet.min.js'; s.onload = () => window.L ? ok() : fail(); s.onerror = fail; document.head.appendChild(s);
    setTimeout(() => { if (!window.L) fail() }, 8000) }) }
// Madinah's streets (js/roads.js, from OpenStreetMap), for when map pictures can't be fetched: inside the Claude link, or offline
function loadRoads(){
  if (window.ROADS) return Promise.resolve(); if (RL) return RL;
  return RL = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'js/roads.js'; s.onload = () => window.ROADS ? ok() : no(); s.onerror = () => { RL = null; no() }; document.head.appendChild(s) }) }
// road styles by tier (1 motorway … 5 street): edge colour, fill colour, width
const RS = {1:['#e3a23c','#f8c967',5], 2:['#e2c36b','#fde293',4.5], 3:['#d3cfc5','#fff',4], 4:['#d3cfc5','#fff',3.4], 5:['#d9d5cb','#fff',2.2]};
function roadLines(){
  const R = ROADS, by = {};
  for (const w of R.w){ let x = 0, y = 0; const line = [];
    for (let i = 1; i < w.length; i += 2){ x += w[i]; y += w[i+1]; line.push([R.o[0]+y/1e5, R.o[1]+x/1e5]) }
    (by[w[0]] = by[w[0]] || []).push(line) }
  return by }
function streetLayer(L){
  const by = roadLines(), r = L.canvas({padding:.5}), g = L.layerGroup(), lines = [];
  for (const pass of [0, 1]) for (const t of [5, 4, 3, 2, 1]) if (by[t]){
    const pl = L.polyline(by[t], {renderer:r, color:RS[t][pass], weight:RS[t][2]+(pass ? 0 : 1.6), interactive:false, lineCap:'round', lineJoin:'round'});
    pl.t = t; pl.edge = !pass; lines.push(pl); g.addLayer(pl) }
  // like a street map: side streets only when zoomed in, every road a little wider as you zoom in
  const fit = () => { const z = lmap.getZoom(), f = z >= 17 ? 2 : z >= 16 ? 1.5 : z >= 15 ? 1.15 : z >= 14 ? 1 : .7;
    for (const pl of lines){ pl.setStyle({weight:(RS[pl.t][2]+(pl.edge ? 1.6 : 0))*f, opacity:pl.t === 5 && z < 13.5 ? 0 : 1}) } };
  lmap.on('zoomend', fit); setTimeout(fit);
  return g }
function leafMap(el){
  const L = window.L;   // Leaflet (the app's own L in common.js holds its texts)
  el.innerHTML = '';
  lmap = L.map(el, {zoomSnap:.5}); lmap.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');
  const streets = () => { if (el.classList.contains('vec')) return; el.classList.add('vec'); streetLayer(L).addTo(lmap); lmap.attributionControl.addAttribution('© OpenStreetMap');
    for (const m of [P.nabawi, P.quba, P.uhud].filter(Boolean))
      L.marker([m.lat, m.lng], {interactive:false, keyboard:false, zIndexOffset:-1000, icon:L.divIcon({className:'lmk', html:`<i></i><span>${esc(nm(m))}</span>`, iconSize:[0,0]})}).addTo(lmap) };
  if (EMBED && window.ROADS) streets();
  else { const tl = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom:19, attribution:'© OpenStreetMap'}).addTo(lmap); let bad = 0;
    tl.on('tileerror', () => { if (++bad === 3) loadRoads().then(() => { if (lmap){ lmap.removeLayer(tl); streets() } }).catch(() => {}) }) }
  STOPS.forEach((s, i) => {
    if (i){ const g = LEG[s.mode] || LEG.walk; L.polyline([[STOPS[i-1].lat, STOPS[i-1].lng], [s.lat, s.lng]], {color:g.color, dashArray:g.dash || null, weight:4, opacity:.85, interactive:false}).addTo(lmap) }
    MK[i] = L.marker([s.lat, s.lng], {title:s.t, icon:L.divIcon({className:'pin'+(s.home ? ' home' : ''), html:`<b>${s.home ? '⌂' : i}</b>`, iconSize:[28,28], iconAnchor:[14,14]})})
      .addTo(lmap).bindPopup(stopCard(s, i), {maxWidth:240}) });
  lmap.fitBounds(STOPS.map(s => [s.lat, s.lng]), {padding:[30,30], maxZoom:16}) }
// the drawn map (no internet): the stops fitted to the box, Madinah's streets when they are saved, the Prophet's Mosque, Quba and Uhud as landmarks
function svgMap(el){
  const W = el.clientWidth || 340, H = el.clientHeight || 300, pad = 30, lat0 = STOPS[0].lat, kx = Math.cos(lat0*Math.PI/180);
  const xy = p => [p.lng*kx, -p.lat];
  let b = STOPS.map(xy), x0 = Math.min(...b.map(p => p[0])), x1 = Math.max(...b.map(p => p[0])), y0 = Math.min(...b.map(p => p[1])), y1 = Math.max(...b.map(p => p[1]));
  const marks = [P.nabawi, P.quba, P.uhud].filter(Boolean).filter(m => { const [x, y] = xy(m); return x > x0-0.015 && x < x1+0.015 && y > y0-0.015 && y < y1+0.015 });
  for (const m of marks){ const [x, y] = xy(m); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y) }
  const minSpan = 0.012; if (x1-x0 < minSpan){ const m = (x0+x1)/2; x0 = m-minSpan/2; x1 = m+minSpan/2 } if (y1-y0 < minSpan){ const m = (y0+y1)/2; y0 = m-minSpan/2; y1 = m+minSpan/2 }
  const k = Math.min((W-2*pad)/(x1-x0), (H-2*pad)/(y1-y0)), ox = (W-(x1-x0)*k)/2, oy = (H-(y1-y0)*k)/2;
  let pt = p => { const [x, y] = xy(p); return [ox+(x-x0)*k, oy+(y-y0)*k] };
  const kmPx = k*(1/111.32), green = getComputedStyle(document.documentElement).getPropertyValue('--g2').trim() || '#173d34';
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T('mapV'))}"><rect width="${W}" height="${H}" fill="${window.ROADS ? '#f2efe9' : '#e9eee6'}"/>`;
  if (window.ROADS){ const by = roadLines(), ds = {};
    for (const t in by) for (const line of by[t]){ let d = '', inside = false;
      line.forEach((q, j) => { const [px, py] = pt({lat:q[0], lng:q[1]}); if (px > -40 && px < W+40 && py > -40 && py < H+40) inside = true; d += (j ? 'L' : 'M')+px.toFixed(1)+' '+py.toFixed(1) });
      if (inside) ds[t] = (ds[t] || '')+d }
    const f = Math.min(1.6, Math.max(.6, kmPx/90));
    for (const pass of [0, 1]) for (const t of [5, 4, 3, 2, 1]) if (ds[t]) s += `<path d="${ds[t]}" fill="none" stroke="${RS[t][pass]}" stroke-width="${((RS[t][2]+(pass ? 0 : 1.6))*f).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/>` }
  else {
    for (let gx = ox%kmPx; gx < W; gx += kmPx) s += `<line x1="${gx}" y1="0" x2="${gx}" y2="${H}" stroke="#dce3d8"/>`;
    for (let gy = oy%kmPx; gy < H; gy += kmPx) s += `<line x1="0" y1="${gy}" x2="${W}" y2="${gy}" stroke="#dce3d8"/>` }
  for (const m of marks){ const [x, y] = pt(m); s += `<rect x="${x-5}" y="${y-5}" width="10" height="10" transform="rotate(45 ${x} ${y})" fill="#b78c44"/>` }
  // stops a few hundred metres apart would cover each other: each one that lands on an earlier one moves round it until it is clear
  const at = [];
  for (const p of STOPS){ let [x, y] = pt(p), a = 0, r = 0;
    while (at.some(q => Math.hypot(q[0]-x, q[1]-y) < 24) && r < 120){ a += 1.1; r = 14+a*4; [x, y] = pt(p); x += r*Math.cos(a); y += r*Math.sin(a) }
    at.push([Math.max(14, Math.min(W-14, x)), Math.max(14, Math.min(H-14, y))]) }
  const pt0 = pt; pt = p => at[STOPS.indexOf(p)] || pt0(p);
  STOPS.forEach((p, i) => { if (!i) return; const [ax, ay] = pt(STOPS[i-1]), [bx, by] = pt(p), g = LEG[p.mode] || LEG.walk;
    s += `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="${g.color}" stroke-width="3.5" stroke-linecap="round" ${g.dash ? `stroke-dasharray="${g.dash}"` : ''} opacity=".85"/>` });
  STOPS.forEach((p, i) => { const [x, y] = pt(p);
    s += `<g onclick="stopAct(${i})" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="13" fill="${p.home ? '#b78c44' : green}" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y+4.5}" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">${p.home ? '⌂' : i}</text></g>` });
  for (const m of marks){ const [x, y] = pt0(m); s += `<text x="${x}" y="${y+22}" text-anchor="middle" font-size="11" font-weight="700" fill="#6b5a35" stroke="#f2efe9" stroke-width="3" paint-order="stroke">${esc(nm(m))}</text>` }
  const u = kmPx > W/3 ? 0.5 : kmPx < 40 ? 2 : 1, ul = u === 0.5 ? (lang === 'ar' ? '500 م' : '500 m') : u+(lang === 'ar' ? ' كم' : ' km');
  s += `<line x1="12" y1="${H-14}" x2="${12+kmPx*u}" y2="${H-14}" stroke="#1f2a24" stroke-width="3"/><text x="12" y="${H-20}" font-size="11" fill="#1f2a24">${ul}</text>`;
  if (window.ROADS) s += `<text x="${W-6}" y="${H-6}" text-anchor="end" font-size="9" fill="#6b6b6b">© OpenStreetMap</text>`;
  el.innerHTML = s+'</svg>';
  const n = $('#mapNote'); if (n) n.textContent = (window.ROADS ? '' : T('mapSimple')+' ')+T('mapLeg') }
boot();
