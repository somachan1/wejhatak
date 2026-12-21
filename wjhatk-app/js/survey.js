/* وجهتك — استبيان الزوار: سؤال في كل شاشة | Wjhatk — visitor survey, one question per screen
   الإجابات تُحفظ بالصياغة العربية دائماً لتسهيل التحليل. Answers are always stored in Arabic wording. */

const QS = [
 [['هل سبق لك زيارة المدينة؟','نعم','لا'], ['Have you visited Madinah before?','Yes','No']],
 [['ما مدة زيارتك المعتادة؟','يوم','2–3 أيام','أكثر'], ['How long is your usual visit?','1 day','2–3 days','Longer']],
 [['كيف تخطط لزيارتك؟','خرائط','أصدقاء','مرشد','أخرى'], ['How do you plan your visit?','Maps','Friends','A guide','Other']],
 [['ما مدى صعوبة التخطيط؟','1 — سهلة','2','3','4','5 — صعبة'], ['How hard is planning?','1 — easy','2','3','4','5 — hard']],
 [['أكثر ما تحب فعله؟','روحاني وتاريخي','متاحف وثقافة','أكل وقهوة','طبيعة وتسوق'], ['What do you enjoy most?','Faith & history','Museums & culture','Food & coffee','Outdoors & shopping']],
 [['هل تستخدم موقعاً يبني لك جدولاً مخصصاً؟','نعم','ربما','لا'], ['Would you use a site that builds a personal plan?','Yes','Maybe','No']],
 [['ما أهم ميزة لك؟','أوقات الصلاة','المسافات','الازدحام','التخصيص'], ['Which feature matters most?','Prayer times','Distances','Crowds','Personalisation']],
 [['هل تدفع مقابل مزايا إضافية؟','لا','5–10 ريال','أكثر'], ['Would you pay for extra features?','No','SAR 5–10','More']]];
const N = QS.length;   // + suggestion screen + done screen
let idx = 0, ans = {};
try { ans = JSON.parse(ls.get('wjhatkSurveyDraft') || '{}') } catch(e){}
let responses = []; try { responses = JSON.parse(ls.get('wjhatkSurvey') || '[]') } catch(e){}
let savedOk = true;

function render(){
  const total = N+1;
  $('#bar').style.width = (Math.min(idx+1, total)/total*100)+'%';
  $('#stepno').textContent = idx < total ? T('stepOf')(idx+1, total) : '';
  $('#backBtn').innerHTML = idx === 0 || idx > N ? ICONS.home : ICONS.back;
  const scr = $('#screen'); scr.style.animation = 'none'; void scr.offsetWidth; scr.style.animation = '';
  if (idx < N){
    const ar = QS[idx][0], t = lang === 'ar' ? QS[idx][0] : QS[idx][1];
    scr.innerHTML = `<div class="bigq"><h1 class="q">${t[0]}</h1><div style="height:10px"></div><div class="opts">${ar.slice(1).map((v,j) =>
      `<button class="opt ${ans[ar[0]]===v?'on':''}" onclick="answer(${j})"><span class="txt"><b>${t[j+1]}</b></span><span class="tick">${ans[ar[0]]===v?'✓':''}</span></button>`).join('')}</div></div>`;
    $('#bottom').innerHTML = '';
  } else if (idx === N){
    scr.innerHTML = `<h1 class="q">${T('sugQ')}</h1><div style="height:10px"></div><textarea id="sug" placeholder="${T('sugPh')}" oninput="ans.suggestion=this.value;draft()">${esc(ans.suggestion||'')}</textarea>`;
    $('#bottom').innerHTML = `<button class="primary" onclick="submit()">${T('send')}</button>`;
  } else {
    scr.innerHTML = `<div class="empty"><div class="big">🌴</div><h1 class="q">${T('thanks')}</h1><p class="hint">${savedOk ? T('savedLocal') : T('savedTmp')}<br>${T('count')(responses.length)}</p>
      ${SURVEY_URL ? `<p class="hint">${T('onlineH')}</p><a class="primary" style="flex:none;width:100%" target="_blank" rel="noopener" href="${esc(SURVEY_URL)}">${T('online')}</a>` : ''}
      ${EMBED ? `<button class="link" onclick="copyText(JSON.stringify(responses,null,2),this)">${T('copyAnswers')}</button>` : `<button class="link" onclick="exportSurvey()">${T('exportBtn')}</button>`}</div>`;
    $('#bottom').innerHTML = `<a class="secondary" href="index.html">${T('home')}</a><button class="primary" onclick="restart()">${T('again')}</button>`;
  }
}
const draft = () => ls.set('wjhatkSurveyDraft', JSON.stringify(ans));
function answer(j){ const ar = QS[idx][0]; ans[ar[0]] = ar[j+1]; draft(); render(); setTimeout(() => go(idx+1), 200) }
function go(i){ location.hash = 'q'+i }
function submit(){
  const missing = QS.findIndex(q => !ans[q[0][0]]);
  if (missing >= 0){ go(missing); return }
  responses.push({...ans, time: new Date().toISOString()});
  savedOk = ls.set('wjhatkSurvey', JSON.stringify(responses));
  ans = {}; ls.del('wjhatkSurveyDraft'); go(N+1);
}
function restart(){ ans = {}; draft(); go(0) }
function exportSurvey(){
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(responses, null, 2)], {type:'application/json'}));
  a.download = 'wjhatk-survey.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
$('#backBtn').onclick = () => { if (idx > 0 && idx <= N) go(idx-1); else location.href = 'index.html' };
window.addEventListener('hashchange', () => { idx = +(location.hash.slice(2)) || 0; render() });
idx = +(location.hash.slice(2)) || 0;
boot();
