/* وجهتك — رحلتي: يوم في كل شاشة | Wjhatk — my trip, one day per screen */

let day = +(ls.get('wjhatkDay') || 0);
$('#homeBtn').innerHTML = ICONS.home;
$('#menuBtn').innerHTML = ICONS.more;

function C(){ return PLAN.s }
function days(){ return dayList(C()) }
function syncDays(ds){ while (PLAN.days.length < ds.length) PLAN.days.push([]); PLAN.days.length = ds.length }

/* one day → rows */
function dayView(d, di, forPrint){
  const c = C(), ids = PLAN.days[di], {items, overflow} = layout(d, ids, c), people = c.adults + c.kids*0.5;
  let via = '', cost = 0, html = '', at = AREA[c.area] || HARAM, eaten = new Set();
  for (const it of items){
    if (it.type === 'travel'){ via = ({walk:'🚶 ',car:'🚗 ',bus:'🚌 '}[it.mode] || '🚕 ')+it.min+' '+T('min')+(it.bus ? ' · '+it.bus.legs.map(l => l.no).join(' + ') : '');
      if (it.mode === 'taxi') cost += Math.round(10+2*it.k); if (it.mode === 'bus') cost += BUS_FARE*it.bus.legs.length; continue }
    const sub = []; if (via){ sub.push(via); via = '' }
    const end = it.e > it.s ? T('until')+' '+tf(it.e) : '';
    // a meal at one chosen restaurant or café (layout() picks it): its name and rating, and a tap opens it on the map
    if (it.type === 'meal' && it.g){ const g = it.g; at = it.loc; cost += MEAL[it.k][c.budget]*people;
      html += `<a class="trow" style="text-decoration:none;color:inherit" target="_blank" rel="noopener" href="${gmapUrl(g)}"><span class="tm">${tf(it.s)}</span><span class="ti">${mealIco(it.k)}</span><span class="tx"><b>${esc(gname(g))}${g[3] ? ` <small style="display:inline">★ ${g[3]}</small>` : ''}</b><small>${[T(it.k)[c.budget], end, ...sub].filter(Boolean).join(' · ')}</small></span><span class="chev">${forPrint ? '' : '↗'}</span></a>`;
      continue }
    if (it.type === 'act'){
      const p = P[it.id]; at = p; if (p.cost > 0) cost += p.cost*people;
      if (p.cost < 0) sub.push('💳 '+T('checkFee'));
      html += `<button class="trow" onclick="openAct('${p.id}')"><span class="tm">${tf(it.s)}</span><span class="ti">${ICON[p.cat]}</span><span class="tx"><b>${esc(nm(p))}</b><small>${[end, ...sub].filter(Boolean).join(' · ')}</small></span><span class="chev">${forPrint ? '' : lang==='ar' ? '‹' : '›'}</span></button>`;
    } else {
      let ico = '', label = '', cls = 'soft';
      if (it.type === 'prayer'){ ico = '🕌'; cls = 'prayer'; label = `${T('p')[it.k]} <small style="display:inline">(${tf(it.adhan)}) ${esc(prayWhere(it))}</small>`; if (it.loc) at = it.loc }
      if (it.type === 'meal'){ ico = mealIco(it.k); label = T(it.k)[c.budget]; cost += MEAL[it.k][c.budget]*people;
        const mp = mealPick(at, eaten, c.cuisines, it.k, c.drinks); if (mp) sub.push('📍 '+mp) }
      if (it.type === 'rest'){ ico = '🛏'; label = T('rest') }
      if (it.type === 'checkin'){ ico = '🧳'; label = T('checkin') }
      if (it.type === 'depart'){ ico = '✈'; cls = 'prayer'; label = T('depart')[c.leave] }
      html += `<div class="trow ${cls}"><span class="tm">${tf(it.s)}</span><span class="ti">${ico}</span><span class="tx"><b style="font-size:14px">${label}</b>${sub.length || (end && it.type!=='prayer') ? `<small>${[it.type!=='prayer'?end:'', ...sub].filter(Boolean).join(' · ')}</small>` : ''}</span></div>`;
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
  const left = poolOf(c).filter(id => !PLAN.days.flat().includes(id));
  $('#screen').innerHTML = `
    <div class="dayhead"><div><h2>${T('dayTypes')[c.dayType || (d.fri?'fri':'wd')]}</h2><small>${T('prayFor')} ${fmtDate(d.dt)}</small></div><span class="costpill">≈ ${v.cost} ${T('sar')} ${T('perPerson')}</span></div>
    ${c.wantGuide && c.guide ? guideBox(c) : ''}
    <div class="pr">${['fajr','dhuhr','asr','maghrib','isha'].map(k => `<span>${k==='dhuhr'&&d.fri ? T('p').jumuah : T('p')[k]} ${tf(d.pt[k])}</span>`).join('')}</div>
    ${left.length ? `<button class="badge ideas" onclick="openLeftover()">${T('moreIdeas')(left.length)}</button><div style="height:8px"></div>` : ''}
    <div class="tl">${v.html}</div>
    ${ds.length > 1 && day === 0 ? `<p class="notice">↔ ${T('swipe')}</p>` : ''}
    <p class="notice">${T('disclaimer')}</p>`;
  $('#bottom').innerHTML = `<button class="secondary" style="flex:0 0 auto" onclick="exportImg()">${T('imgBtn')}</button><button class="primary" onclick="openAdd()">${T('add')}</button>`;
}
// the guide joins for the whole plan: fee = hourly rate × planned hours
const mealIco = k => ({breakfast:'🥙',coffee:'☕',late:'🌙'}[k] || '🍽');
const prayWhere = it => it.at === 'haram' ? T('prayHaram') : it.at ? T('prayAt')(lang === 'ar' ? it.at.ar : it.at.en) : T('prayNear');
function guideBox(c){
  const g = c.guide, h = Math.round((endM(c)-toM(c.startTime))/30)/2, initials = g[lang].split(' ').map(w => w.replace(/^(Al-|ال)/,'')[0]).join('');
  return `<div class="guidecard"><span class="av">${esc(initials)}</span><span style="flex:1;min-width:0"><b>🧑‍🏫 ${T('yourGuide')}: ${esc(g[lang])}</b>
    <small>⭐ ${g.rating} · 🗣 ${g.langs.map(k => T('gLangs')[k]).join(lang==='ar'?'، ':', ')} · ${T('guideFee')(Math.round(g.rate*h), h)}</small></span></div>`;
}
function setDay(i){ day = i; render(); $('#screen').scrollTop = 0 }

/* swipe between days */
let sx = null, sy = null;
$('#screen').addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY }, {passive:true});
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
  const items = layout(ds[day], ids, c).items, k = items.findIndex(x => x.type === 'act' && x.id === id), it = items[k], tr = k > 0 && items[k-1].type === 'travel' ? items[k-1] : null;
  openSheet(`<h3>${ICON[p.cat]} ${esc(nm(p))}</h3>
    <small class="hint">${it ? tf(it.s)+' – '+tf(it.e) : T('dayOver')}${p.cost < 0 ? ' · 💳 '+T('checkFee') : ''}<br>🕘 ${T('openHours')}: ${hoursTxt(p,c)}</small>
    ${note(p) ? `<p style="margin:6px 0 0">${esc(note(p))}</p>` : ''}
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
function addPlace(id){ PLAN.days[day] = order([...PLAN.days[day], id]); closeSheet(); save() }
function openAdd(){
  const used = new Set(PLAN.days.flat()), free = PLACES.filter(p => !used.has(p.id) && allowed(p, C()));
  openSheet(`<h3>${T('addTitle')}</h3>${free.length ? CATS.map(k => { const o = free.filter(p => p.cat === k);
    return o.length ? `<div class="grp">${ICON[k]} ${T('cats')[k]}</div>` + o.map(p => `<button class="opt" onclick="addPlace('${p.id}')"><span class="txt"><b>${esc(nm(p))}</b><small>${dur(p, C())} ${T('min')}</small></span><span class="tick">+</span></button>`).join('') : '' }).join('') : `<p>${T('noMore')}</p>`}`);
}
function openLeftover(){
  const left = poolOf(C()).filter(id => !PLAN.days.flat().includes(id));
  openSheet(`<h3>${T('leftoverT')}</h3><p class="hint">${T('leftoverH')}</p>${left.map(id => `<button class="opt" onclick="addPlace('${id}')"><span class="ico">${ICON[P[id].cat]}</span><span class="txt"><b>${esc(nm(P[id]))}</b><small>${T('addHere')}</small></span><span class="tick">+</span></button>`).join('')}`);
}
function openMenu(){
  openSheet(`<h3>${T('menu')}</h3><div class="acts">
    ${PLAN ? `<a class="full" href="plan.html#review">✎ ${T('edit')}</a>
      ${EMBED ? `<button class="full" onclick="copyText(planText(),this)">📋 ${T('copyPlan')}</button>` : `<button class="full" onclick="closeSheet();printPlan()">🖨 ${T('print')}</button>`}` : ''}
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
    for (const it of layout(d, PLAN.days[i], c).items){
      const label = it.type === 'act' ? nm(P[it.id]) : it.type === 'prayer' ? T('p')[it.k]+' ('+tf(it.adhan)+') '+prayWhere(it) : it.type === 'meal' ? T(it.k)[c.budget]+(it.g ? ': '+gname(it.g) : '')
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
  for (const it of layout(d, PLAN.days[0], c).items){
    if (it.type === 'travel'){ via = ({walk:'🚶',car:'🚗',bus:'🚌'}[it.mode] || '🚕')+' '+it.min+' '+T('min')+(it.bus ? ' · '+it.bus.legs.map(l => l.no).join(' + ') : ''); continue }
    let r = null;
    if (it.type === 'act'){ const p = P[it.id]; at = p; r = {ico:ICON[p.cat], t:nm(p), s:T('until')+' '+tf(it.e)} }
    else if (it.type === 'prayer'){ if (it.loc) at = it.loc; r = {ico:'🕌', t:T('p')[it.k]+' ('+tf(it.adhan)+')', s:prayWhere(it), pr:true} }
    else if (it.type === 'meal' && it.g){ at = it.loc; r = {ico:mealIco(it.k), t:gname(it.g)+(it.g[3] ? ' ★'+it.g[3] : ''), s:T(it.k)[c.budget]+' · '+T('until')+' '+tf(it.e)} }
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
boot();
