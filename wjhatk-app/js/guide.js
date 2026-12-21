/* وجهتك — دليل الأماكن: كل الأماكن حسب الحي والنوع والمطبخ | Wjhatk — places guide by neighbourhood, type and cuisine
   The places, their neighbourhoods and the "nearby" helpers come from js/places.js. */

const GT = {
  ar:{title:'دليل الأماكن', sub:n => n+' مكاناً من خرائط جوجل', search:'ابحث عن مكان أو مطبخ', allNb:'كل الأحياء', allCat:'كل الأنواع', allCu:'كل المطابخ',
      count:n => 'النتائج: '+n, none:'لا توجد نتائج. جرّب حياً أو نوعاً آخر.', reviews:'تقييم', top:'الأفضل', open:'افتح في خرائط جوجل ↗', nb:'الحي', cu:'المطبخ',
      near:'قريب من هنا', asOf:'التقييمات من خرائط جوجل بتاريخ 21 ديسمبر 2026 وقد تتغير.', places:'أماكن', allDr:'كل المشروبات', tagsH:'ما يذكره الزوار في مراجعات خرائط جوجل، وليست قائمة كاملة.'},
  en:{title:'Places guide', sub:n => n+' places from Google Maps', search:'Search a place or cuisine', allNb:'All areas', allCat:'All types', allCu:'All cuisines',
      count:n => n+(n === 1 ? ' result' : ' results'), none:'No matches. Try another area or type.', reviews:'reviews', top:'Top pick', open:'Open in Google Maps ↗', nb:'Neighbourhood', cu:'Cuisine',
      near:'Nearby', asOf:'Ratings are from Google Maps on 21 December 2026 and may change.', places:'places', allDr:'All drinks', tagsH:'What visitors mention in Google Maps reviews, not a full menu.'}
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

boot();
