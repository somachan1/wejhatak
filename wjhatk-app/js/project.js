/* وجهتك — صفحة المشروع: قسم في كل شاشة | Wjhatk — project file, one section per screen */

const SECS = $$('#doc > section');
const ICO = ['💡','🔁','📊','🧩','💬','🛠','⚠','🧭','💰','✅','🚀'];
let cur = -1;   // -1 = section list

function title(i){ const h = SECS[i].querySelector('h2 .l-'+lang); return h ? h.textContent : '' }

function render(){
  $('#backBtn').innerHTML = cur < 0 ? ICONS.home : ICONS.back;
  $('#stepno').textContent = cur < 0 ? '' : T('stepOf')(cur+1, SECS.length);
  SECS.forEach((s,i) => s.classList.toggle('show', i === cur));
  const scr = $('#screen'); scr.scrollTop = 0; scr.style.animation = 'none'; void scr.offsetWidth; scr.style.animation = '';
  if (cur < 0){
    $('#menu').innerHTML = `<h1 class="q">${T('projT')}</h1><p class="hint">${T('projectH')}</p><div class="secgrid">${SECS.map((s,i) =>
      `<button class="sec" onclick="go(${i})"><i>${ICO[i]||i+1}</i><span>${title(i)}</span></button>`).join('')}</div>`;
    $('#bottom').innerHTML = EMBED ? '' : `<button class="secondary" onclick="printAll()">🖨 ${T('printReport')}</button>`;
  } else {
    $('#menu').innerHTML = '';
    $('#bottom').innerHTML = `<button class="secondary" onclick="go(${cur-1})" ${cur===0?'disabled style="opacity:.4"':''}>${lang==='ar'?'→ ':'← '}${T('prev')}</button>
      <button class="primary" onclick="go(${cur+1 < SECS.length ? cur+1 : -1})">${cur+1 < SECS.length ? T('nextSec')+(lang==='ar'?' ←':' →') : T('projT')}</button>`;
  }
  calc();
}
function go(i){ location.hash = i < 0 ? '' : 's'+(i+1); if (i < 0) fromHash() }
function fromHash(){ const n = +(location.hash.replace('#s','')) || 0; cur = n >= 1 && n <= SECS.length ? n-1 : -1; render() }
$('#backBtn').onclick = () => { if (cur >= 0){ history.replaceState(null, '', location.pathname); cur = -1; render() } else location.href = 'index.html' };
window.addEventListener('hashchange', fromHash);

function calc(){
  const el = $('#finance'); if (!el) return;
  const [c,b,p,s] = ['cost','partners','price','sales'].map(x => Math.max(0, +$('#'+x).value || 0)), gap = Math.max(0, c-b);
  el.textContent = T('fin')((b+p*s).toFixed(0), (b+p*s-c).toFixed(0), gap === 0 ? T('finCov') : p > 0 ? T('finPk')(Math.ceil(gap/p)) : T('finNo'));
}
function printAll(){
  $('#printall').innerHTML = `<h1>${T('brand')} — ${T('projT')}</h1>` + SECS.map(s => `<section>${s.innerHTML}</section>`).join('');
  $$('#printall .l-'+(lang==='ar'?'en':'ar')).forEach(e => e.remove());
  $$('#printall input').forEach(e => e.replaceWith(e.value));
  window.print();
}
applyLang(); fromHash();
