/* وجهتك — دليل الأماكن: كل الأماكن حسب الحي والنوع والمطبخ | Wjhatk — places guide by neighbourhood, type and cuisine
   The places, their neighbourhoods and the "nearby" helpers come from js/places.js. */

const GT = {
  ar:{title:'دليل الأماكن', sub:n => n+' مكاناً من خرائط جوجل', search:'ابحث عن مكان أو مطبخ', allNb:'كل الأحياء', allCat:'كل الأنواع', allCu:'كل المطابخ',
      count:n => 'النتائج: '+n, none:'لا توجد نتائج. جرّب حياً أو نوعاً آخر.', reviews:'تقييم', top:'الأفضل', open:'افتح في خرائط جوجل ↗', nb:'الحي', cu:'المطبخ',
      near:'قريب من هنا', asOf:'التقييمات من خرائط جوجل بتاريخ 21 ديسمبر 2026 وقد تتغير.', places:'أماكن', allDr:'كل المشروبات', tagsH:'ما يذكره الزوار في مراجعات خرائط جوجل، وليست قائمة كاملة.',
      mapOff:'الخريطة تحتاج إلى اتصال بالإنترنت. القائمة تعمل دونه.', mapHint:'اضغط على أي دبوس لتفاصيل المكان. الإطار الذهبي = الأفضل في نوعه.'},
  en:{title:'Places guide', sub:n => n+' places from Google Maps', search:'Search a place or cuisine', allNb:'All areas', allCat:'All types', allCu:'All cuisines',
      count:n => n+(n === 1 ? ' result' : ' results'), none:'No matches. Try another area or type.', reviews:'reviews', top:'Top pick', open:'Open in Google Maps ↗', nb:'Neighbourhood', cu:'Cuisine',
      near:'Nearby', asOf:'Ratings are from Google Maps on 21 December 2026 and may change.', places:'places', allDr:'All drinks', tagsH:'What visitors mention in Google Maps reviews, not a full menu.',
      mapOff:'The map needs an internet connection. The list works without one.', mapHint:'Tap any pin for the place. A gold ring marks the top pick of its type.'}
};
const t = k => GT[lang][k];
const GICON = {holy:'🕌', history:'⛰', museum:'🏛', walk:'🚶', nature:'🌄', farm:'🌴', family:'🎡', shop:'🛍', food:'🍽', cafe:'☕', trip:'🚗'};
const lab = row => lang === 'ar' ? row[1] : row[2];
const cuOf = k => GU.find(u => u[0] === k);

let fNb = ls.get('wjhatkGuideNb') || 'all', fCat = ls.get('wjhatkGuideCat') || 'all', fCu = 'all';
const sorted = G.slice().sort((a,b) => gscore(b) - gscore(a));
/* the top place of each type and of each cuisine */
const TOP = new Set([...GC.map(c => sorted.find(g => g[0] === c[0])), ...GU.filter(u => u[0] !== 'mixed').map(u => sorted.find(g => g[8] === u[0]))].filter(Boolean));

function tab(on, onclick, label, n){ return `<button class="tab ${on ? 'on' : ''}" aria-pressed="${on}" onclick="${onclick}">${label}${n !== undefined ? `<small>${n}</small>` : ''}</button>` }
function setNb(k){ fNb = k; ls.set('wjhatkGuideNb', k); renderList() }
function setCat(k){ fCat = k; fCu = 'all'; ls.set('wjhatkGuideCat', k); renderList() }
function setCu(k){ fCu = k; renderList() }

function render(){
  $('#homeBtn').innerHTML = ICONS.home;
  $('#gtitle').textContent = t('title'); document.title = t('title')+' · '+T('brand');
  $('#gsub').textContent = t('sub')(G.length);
  const q = $('#gq'); q.placeholder = t('search'); q.setAttribute('aria-label', t('search'));
  renderList();
}

function renderList(){
  const s = $('#gq').value.trim().toLowerCase();
  const match = g => !s || [g[1], g[2], g[6], g[7], ...(cuOf(g[8]) || []).slice(1), ...ctags(g).flatMap(d => DRINK[d] ? [d, DRINK[d][1], DRINK[d][2]] : []), nbName(g.nb)].join(' ').toLowerCase().includes(s);
  const inNb = g => fNb === 'all' || g.nb === fNb, inCat = g => fCat === 'all' || g[0] === fCat;
  /* filter rows, each with counts for the other filters */
  $('#gnb').innerHTML = tab(fNb === 'all', "setNb('all')", t('allNb'), G.filter(g => inCat(g) && match(g)).length) +
    NB.map(n => { const k = G.filter(g => g.nb === n[0] && inCat(g) && match(g)).length; return k || fNb === n[0] ? tab(fNb === n[0], `setNb('${n[0]}')`, lab(n), k) : '' }).join('');
  $('#gcat').innerHTML = tab(fCat === 'all', "setCat('all')", t('allCat'), G.filter(g => inNb(g) && match(g)).length) +
    GC.map(c => { const k = G.filter(g => g[0] === c[0] && inNb(g) && match(g)).length; return k || fCat === c[0] ? tab(fCat === c[0], `setCat('${c[0]}')`, GICON[c[0]]+' '+lab(c), k) : '' }).join('');
  const food = G.filter(g => g[0] === 'food' && inNb(g) && match(g)), cafes = G.filter(g => g[0] === 'cafe' && inNb(g) && match(g));
  $('#gcu').innerHTML = fCat === 'food' ? tab(fCu === 'all', "setCu('all')", t('allCu'), food.length) +
    GU.map(u => { const k = food.filter(g => g[8] === u[0]).length; return k ? tab(fCu === u[0], `setCu('${u[0]}')`, lab(u), k) : '' }).join('')
    : fCat === 'cafe' ? tab(fCu === 'all', "setCu('all')", t('allDr'), cafes.length) +
    Object.keys(DRINK).map(d => { const k = cafes.filter(g => ctags(g).includes(d)).length; return k ? tab(fCu === d, `setCu('${d}')`, DRINK[d][0]+' '+drinkName(d), k) : '' }).join('') : '';
  $('#gcu').hidden = fCat !== 'food' && fCat !== 'cafe';

  const list = sorted.filter(g => inNb(g) && inCat(g) && (fCu === 'all' || (g[0] === 'cafe' ? ctags(g).includes(fCu) : g[8] === fCu)) && match(g));
  $('#gcount').textContent = t('count')(list.length)+' · '+t('asOf');
  viewBar(); LIST = list;
  if (fView === 'map'){ $('#glist').innerHTML = ''; drawGuideMap(); return }
  if (!list.length){ $('#glist').innerHTML = `<p class="hint" style="margin-top:12px">${t('none')}</p>`; return }
  /* grouped by type (and by cuisine for restaurants) so the list reads like a guide */
  const groups = [];
  for (const c of GC){
    const inC = list.filter(g => g[0] === c[0]); if (!inC.length) continue;
    if (c[0] === 'food' && fCu === 'all') GU.forEach(u => { const l = inC.filter(g => g[8] === u[0]); if (l.length) groups.push([GICON.food+' '+lab(u), l]) });
    else groups.push([GICON[c[0]]+' '+(c[0] === 'food' && fCu !== 'all' ? lab(cuOf(fCu)) : c[0] === 'cafe' && fCu !== 'all' ? lab(c)+' · '+DRINK[fCu][0]+' '+drinkName(fCu) : lab(c)), inC]);
  }
  $('#glist').innerHTML = groups.map(([h, l]) => `<div class="gh"><span>${h}</span><small>${l.length}</small></div>` + l.map(item).join('')).join('');
}

function item(g){
  const i = G.indexOf(g), note = lang === 'ar' ? g[7] : g[6];
  const meta = [fNb === 'all' ? '📍 '+nbName(g.nb) : '', note].filter(Boolean).join(' · ');
  return `<button class="gitem ${TOP.has(g) ? 'top' : ''}" onclick="openPlace(${i})"><span class="ti">${GICON[g[0]]}</span>
    <span class="tx"><b>${esc(gname(g))}${TOP.has(g) ? `<span class="gtop">${t('top')}</span>` : ''}</b>${meta ? `<small>${esc(meta)}</small>` : ''}${g[0] === 'cafe' ? `<span class="dchips">${drinkChips(g)}</span>` : ''}</span>
    ${g[4] ? `<span class="rt">★ ${g[3]}<small>${g[4].toLocaleString('en-US')}</small></span>` : ''}</button>`;
}

function openPlace(i){
  const g = G[i], ar = lang === 'ar', note = ar ? g[7] : g[6], cu = cuOf(g[8]);
  const skip = gdec(g), near = g.lat ? [...nearby(g.lat, g.lng, ['food'], 1.2, 3, skip), ...nearby(g.lat, g.lng, ['cafe'], 1.2, 2, skip), ...nearby(g.lat, g.lng, SIGHTS, 1.5, 3, skip)] : [];
  openSheet(`<h3>${GICON[g[0]]} ${esc(gname(g))}</h3>
    <small class="hint">${esc(ar ? g[1] : g[2])}</small>
    ${g[4] ? `<p style="margin:8px 0 0"><b style="color:var(--gold2)">★ ${g[3]}</b> · ${g[4].toLocaleString('en-US')} ${t('reviews')}</p>` : ''}
    <p style="margin:4px 0 0">📍 ${t('nb')}: ${esc(nbName(g.nb))}${cu ? ` · ${t('cu')}: ${esc(lab(cu))}` : ''}</p>
    ${g[0] === 'cafe' && ctags(g).length ? `<p class="dchips" style="margin:8px 0 0">${drinkChips(g)}</p><small class="hint">${t('tagsH')}</small>` : ''}
    ${note ? `<p style="margin:8px 0 0">${esc(note)}</p>` : ''}
    ${near.length ? `<div class="label" style="margin-top:14px">${t('near')}</div><ul style="margin:4px 0;padding-inline-start:20px;line-height:1.8">${near.map(([x,k]) => `<li>${GICON[x[0]]} <a href="#" onclick="openPlace(${G.indexOf(x)});return false">${esc(gname(x))}</a> <small style="display:inline">${x[4] ? `★ ${x[3]} · ` : ''}${fmtKm(k)}</small></li>`).join('')}</ul>` : ''}
    <div class="acts"><a class="full main" target="_blank" rel="noopener" href="${gmapUrl(g)}">${t('open')}</a></div>`);
}

/* ---------- الأماكن على الخريطة | the places on a map ----------
   The places the filters show, as pins on a street map you can zoom and move (Leaflet, loaded only when the map is opened):
   OpenStreetMap pictures on the app's own website; inside the Claude link, which blocks map pictures, Madinah's streets from js/roads.js.
   The loaders follow the day map in js/trip.js. */
let fView = ls.get('wjhatkGuideView') === 'map' ? 'map' : 'list', LIST = [], gmap = null, gpins = null, gLL = null, gRL = null;
const GCOLOR = {holy:'#195744', history:'#8a5a2b', museum:'#6b4c9a', walk:'#2f7d5b', nature:'#5d7a2e', farm:'#3f7d3a', family:'#c2410c', shop:'#b45309', food:'#b91c1c', cafe:'#7c4a2d', trip:'#2563a8'};
document.head.insertAdjacentHTML('beforeend', `<style>
.gview{display:flex;gap:6px;margin:6px 0 0}
.gview .tab{flex:1;justify-content:center}
#gmap{height:max(320px,calc(100dvh - 300px));margin-top:10px}
.gpin{display:grid;place-items:center;box-sizing:border-box;width:26px;height:26px;border-radius:50%;background:#fff;border:2.5px solid var(--c);font-size:14px;line-height:1;box-shadow:0 1px 3px #0004}
.gpin.best{box-shadow:0 0 0 2.5px var(--gold,#d4a72c),0 1px 3px #0004}
.zlo .gpin:not(.best){width:11px;height:11px;margin:7.5px;font-size:0;border-width:2px;background:var(--c)}
.pop .gsm{display:block;color:#5b6660;font-weight:600;font-size:12px}
</style>`);
function viewBar(){
  let bar = $('#gview');
  if (!bar){ $('#gcount').insertAdjacentHTML('afterend', `<div class="gview" id="gview"></div><div class="map" id="gmap" dir="ltr" hidden></div><p class="hint" id="gmapNote" style="margin:6px 2px 0;font-size:12px" hidden></p>`); bar = $('#gview') }
  bar.innerHTML = tab(fView === 'list', "setView('list')", T('listV')) + tab(fView === 'map', "setView('map')", T('mapV'));
  $('#gmap').hidden = $('#gmapNote').hidden = fView !== 'map';
}
function setView(v){ fView = v; ls.set('wjhatkGuideView', v); renderList() }
function gLoadLeaflet(){
  if (window.L) return Promise.resolve(); if (gLL) return gLL;
  return gLL = new Promise((ok, no) => {
    const base = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/', css = document.createElement('link'), s = document.createElement('script');
    css.rel = 'stylesheet'; css.href = base+'leaflet.min.css'; document.head.appendChild(css);
    const fail = () => { gLL = null; no() };
    s.src = base+'leaflet.min.js'; s.onload = () => window.L ? ok() : fail(); s.onerror = fail; document.head.appendChild(s);
    setTimeout(() => { if (!window.L) fail() }, 8000) }) }
function gLoadRoads(){
  if (window.ROADS) return Promise.resolve(); if (gRL) return gRL;
  return gRL = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'js/roads.js'; s.onload = () => window.ROADS ? ok() : no(); s.onerror = () => { gRL = null; no() }; document.head.appendChild(s) }) }
// Madinah's streets drawn from js/roads.js: side streets only when zoomed in, every road a little wider as you zoom in
const GRS = {1:['#e3a23c','#f8c967',5], 2:['#e2c36b','#fde293',4.5], 3:['#d3cfc5','#fff',4], 4:['#d3cfc5','#fff',3.4], 5:['#d9d5cb','#fff',2.2]};
function gStreets(L){
  const R = ROADS, by = {};
  for (const w of R.w){ let x = 0, y = 0; const line = [];
    for (let i = 1; i < w.length; i += 2){ x += w[i]; y += w[i+1]; line.push([R.o[0]+y/1e5, R.o[1]+x/1e5]) }
    (by[w[0]] = by[w[0]] || []).push(line) }
  const r = L.canvas({padding:.5}), g = L.layerGroup(), lines = [];
  for (const pass of [0, 1]) for (const k of [5, 4, 3, 2, 1]) if (by[k]){
    const pl = L.polyline(by[k], {renderer:r, color:GRS[k][pass], weight:GRS[k][2]+(pass ? 0 : 1.6), interactive:false, lineCap:'round', lineJoin:'round'});
    pl.k = k; pl.edge = !pass; lines.push(pl); g.addLayer(pl) }
  const fit = () => { const z = gmap.getZoom(), f = z >= 17 ? 2 : z >= 16 ? 1.5 : z >= 15 ? 1.15 : z >= 14 ? 1 : .7;
    for (const pl of lines) pl.setStyle({weight:(GRS[pl.k][2]+(pl.edge ? 1.6 : 0))*f, opacity:pl.k === 5 && z < 13.5 ? 0 : 1}) };
  gmap.on('zoomend', fit); setTimeout(fit);
  g.addTo(gmap); gmap.getContainer().classList.add('vec'); gmap.attributionControl.addAttribution('© OpenStreetMap') }
function placeCard(g){
  const i = G.indexOf(g);
  return `<div class="pop" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><div>${GICON[g[0]]} <b>${esc(gname(g))}</b></div>
    <span class="gsm">${g[4] ? `★ ${g[3]} · ${g[4].toLocaleString('en-US')} ${t('reviews')} · ` : ''}📍 ${esc(nbName(g.nb))}</span>
    <div class="pbtns"><button onclick="openPlace(${i})">${T('mapMore')}</button><a href="${gmapUrl(g)}" target="_blank" rel="noopener">${T('mapGo')}</a></div></div>` }
function drawGuideMap(){
  const el = $('#gmap'), note = $('#gmapNote');
  note.textContent = t('mapHint');
  gLoadLeaflet().then(() => EMBED ? gLoadRoads() : null).then(() => {
    const L = window.L;   // Leaflet (the app's own L in common.js holds its texts)
    if (!gmap){
      el.innerHTML = '';
      gmap = L.map(el, {zoomSnap:.5}); gmap.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');
      if (EMBED && window.ROADS) gStreets(L);
      else { const tl = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom:19, attribution:'© OpenStreetMap'}).addTo(gmap); let bad = 0;
        tl.on('tileerror', () => { if (++bad === 3) gLoadRoads().then(() => { if (gmap){ gmap.removeLayer(tl); gStreets(L) } }).catch(() => {}) }) }
      gpins = L.layerGroup().addTo(gmap);
      // zoomed out, every place but the top pick of each type is a small dot, so the centre stays readable and tappable
      const lo = () => el.classList.toggle('zlo', gmap.getZoom() < 14); gmap.on('zoomend', lo); gmap.whenReady(lo) }
    gmap.invalidateSize(); gpins.clearLayers();
    const pts = LIST.filter(g => g.lat);
    // the best rated on top, so they are not hidden under the others
    pts.slice().reverse().forEach(g => L.marker([g.lat, g.lng], {title:gname(g), riseOnHover:true,
      icon:L.divIcon({className:'', html:`<span class="gpin${TOP.has(g) ? ' best' : ''}" style="--c:${GCOLOR[g[0]] || '#195744'}">${GICON[g[0]]}</span>`, iconSize:[26,26], iconAnchor:[13,13], popupAnchor:[0,-12]})})
      .bindPopup(() => placeCard(g), {maxWidth:250}).addTo(gpins));
    // the first view fits the closest 80% of the places around their middle; the ones farther out stay on the map, outside it
    const med = k => { const v = pts.map(g => g[k]).sort((a,b) => a-b); return v[v.length >> 1] };
    const mid = {lat:med('lat'), lng:med('lng')};
    const fitTo = pts.length <= 5 ? pts : pts.slice().sort((a,b) => dkm(a.lat, a.lng, mid.lat, mid.lng) - dkm(b.lat, b.lng, mid.lat, mid.lng)).slice(0, Math.ceil(pts.length*.8));
    if (pts.length){ gmap.fitBounds(fitTo.map(g => [g.lat, g.lng]), {padding:[24,24], maxZoom:16});
      // spread over the whole city (all areas): start near the middle, close enough to read the streets
      if (gmap.getZoom() < 13) gmap.setView([mid.lat, mid.lng], 13) }
    else gmap.setView([24.4675, 39.611], 13);
    note.textContent = pts.length ? t('mapHint') : t('none');
  }).catch(() => { el.innerHTML = `<p class="hint" style="padding:16px;margin:0">${t('mapOff')}</p>`; gmap = null });
}

boot();
