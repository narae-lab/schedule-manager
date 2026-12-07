/* MORI Life Calendar v1 — isolated personal planner */
(function lifeCalendar(){
'use strict';
const root=document.getElementById('view-calendar');
if(!root)return;
const css=document.createElement('style');
css.textContent=`
#view-calendar{--lc-blue:#5683c8;--lc-green:#3e8a6d;--lc-gold:#ad843f;--lc-purple:#9872b0;--lc-line:rgba(128,128,128,.25);--lc-panel:rgba(128,128,128,.08);color:inherit}
#view-calendar *{box-sizing:border-box}
#view-calendar .lc-wrap{padding:16px;max-width:1500px;margin:0 auto}
#view-calendar .lc-header,#view-calendar .lc-nav,#view-calendar .lc-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
#view-calendar .lc-header{justify-content:space-between;margin-bottom:12px}
#view-calendar h2,#view-calendar h3{margin:0;font-weight:650}
#view-calendar button,#view-calendar input,#view-calendar select{font:inherit;color:inherit;background:var(--lc-panel);border:1px solid var(--lc-line);border-radius:6px;padding:7px 10px}
#view-calendar button{cursor:pointer}#view-calendar button:hover,#view-calendar button[aria-pressed=true]{background:rgba(86,131,200,.22);border-color:var(--lc-blue)}
#view-calendar .lc-nowgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}
#view-calendar .lc-card{border:1px solid var(--lc-line);border-radius:10px;padding:14px;min-width:0}
#view-calendar .lc-caption{font-size:11px;opacity:.72;letter-spacing:.04em}
#view-calendar #lc-clock{font-size:32px;font-weight:700;font-variant-numeric:tabular-nums}
#view-calendar #lc-current,#view-calendar #lc-next{font-size:19px;font-weight:600;margin:6px 0;overflow-wrap:anywhere}
#view-calendar .lc-progress{height:5px;background:var(--lc-panel);border-radius:8px;overflow:hidden;margin-top:10px}
#view-calendar #lc-progress{height:100%;background:var(--lc-blue);width:0}
#view-calendar .lc-status{font-size:12px;padding:8px 0;overflow-wrap:anywhere}
#view-calendar .lc-nav{margin:10px 0;justify-content:space-between}
#view-calendar .lc-scroll{overflow:auto;border:1px solid var(--lc-line);border-radius:8px}
#view-calendar .lc-grid{display:grid;min-width:0;grid-template-columns:46px repeat(7,minmax(0,1fr))}
#view-calendar .lc-grid.day{min-width:0;grid-template-columns:46px minmax(0,1fr)}
#view-calendar .lc-head{min-height:54px;border-bottom:1px solid var(--lc-line);border-right:1px solid var(--lc-line);padding:6px;text-align:center}
#view-calendar .lc-head.today{color:var(--lc-blue);font-weight:bold;background:rgba(86,131,200,.1)}
#view-calendar .lc-allday{padding:4px;border-bottom:1px solid var(--lc-line);border-right:1px solid var(--lc-line);min-height:28px}
#view-calendar .lc-col,#view-calendar .lc-hours{position:relative;height:2688px;min-width:0;background:repeating-linear-gradient(to bottom,transparent 0,transparent 111px,var(--lc-line) 111px,var(--lc-line) 112px);border-right:1px solid var(--lc-line)}
#view-calendar .lc-hour{position:absolute;right:6px;font-size:10px;opacity:.7;transform:translateY(-50%)}
#view-calendar .lc-event{position:absolute;border:0!important;border-left:3px solid var(--ev)!important;background:color-mix(in srgb,var(--ev) 18%,transparent)!important;border-radius:3px!important;text-align:left;overflow:hidden;padding:3px 4px!important;line-height:1.2;font-size:11px!important;overflow-wrap:anywhere;z-index:1}
#view-calendar .lc-event.conflict{outline:1px dashed #d18b39;outline-offset:-1px}
#view-calendar .lc-event.proposed{border-left-style:dashed!important}
#view-calendar .lc-event small{display:block;font-size:9px;opacity:.82}
#view-calendar .lc-pill{display:block;border-left:3px solid var(--ev);background:color-mix(in srgb,var(--ev) 17%,transparent);padding:3px 5px;margin:2px 0;font-size:11px;overflow-wrap:anywhere}
#view-calendar .lc-nowline{position:absolute;left:0;right:0;border-top:2px solid #d24c4c;z-index:5;pointer-events:none}
#view-calendar .lc-nowline:before{content:'';position:absolute;left:0;top:-4px;width:6px;height:6px;border-radius:50%;background:#d24c4c}
#view-calendar .lc-month{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));min-width:0}
#view-calendar .lc-monthday{min-height:110px;border-right:1px solid var(--lc-line);border-bottom:1px solid var(--lc-line);padding:5px;overflow:hidden}
#view-calendar .lc-monthday.other{opacity:.5}#view-calendar .lc-monthday.today{background:rgba(86,131,200,.08)}
#view-calendar .lc-datebtn{border:0!important;background:none!important;font-weight:600;padding:2px 4px!important}
#view-calendar .lc-form{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0}
#view-calendar .lc-form label{display:flex;gap:4px;align-items:center;font-size:12px}
#view-calendar .lc-routine{display:flex;justify-content:space-between;gap:8px;align-items:center;padding:8px 0;border-bottom:1px solid var(--lc-line)}
#view-calendar .lc-checks{display:flex;flex-wrap:wrap;gap:8px 16px;margin:8px 0}
#view-calendar .lc-checks label{display:flex;align-items:center;gap:5px;font-size:12px}
#view-calendar .lc-focus #lc-calendar-panel,#view-calendar .lc-focus #lc-routines,#view-calendar .lc-focus #lc-prep{display:none}
#view-calendar .lc-focus .lc-nowgrid{margin-top:10vh;grid-template-columns:1fr}
#view-calendar .lc-focus #lc-clock{font-size:clamp(40px,10vw,112px)}
#view-calendar .lc-focus #lc-current{font-size:clamp(24px,5vw,48px)}
#view-calendar .lc-editor{border:1px solid var(--lc-line);border-radius:8px;padding:12px;margin:10px 0}
#view-calendar .lc-muted{opacity:.7;font-size:12px}
@media(max-width:640px){#view-calendar .lc-wrap{padding:8px}#view-calendar .lc-nowgrid{grid-template-columns:1fr}#view-calendar .lc-header{align-items:flex-start}}

#view-calendar{padding:14px 18px 32px!important;text-align:left;min-width:0}
#view-calendar .lc-wrap{max-width:none;margin:0;padding:4px;min-width:0;text-align:left}
#view-calendar .lc-header,#view-calendar .lc-card,#view-calendar .lc-event,#view-calendar .lc-routine,#view-calendar .lc-status{text-align:left}
#view-calendar .lc-card{padding:16px 18px}
#view-calendar .lc-scroll{overflow:auto;max-height:68vh;min-width:0}
#view-calendar .lc-event{display:block;padding:3px 6px!important;text-align:left!important;white-space:normal}
#view-calendar .lc-event span{display:block;line-height:1.2}
#view-calendar .lc-head{position:sticky;top:0;z-index:6;background:var(--surface,#fff)}
#view-calendar .lc-head.today{background:var(--surface-alt,#edf2fa)}
#view-calendar .lc-daystrip{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;padding:6px 0}
#view-calendar .lc-daystrip button{min-width:0;padding:6px 2px;font-size:11px}
#view-calendar .lc-agenda-row{display:grid;grid-template-columns:100px minmax(0,1fr);gap:8px;width:100%;text-align:left!important;border-left:3px solid var(--ev)!important;margin:4px 0;padding:8px 10px!important;white-space:normal;overflow-wrap:anywhere}
#view-calendar .lc-agenda-row span{white-space:normal}
#view-calendar .lc-monthday{min-width:0}
#view-calendar .lc-compact-month .lc-pill{display:none}
#view-calendar .lc-compact-month .lc-monthday{min-height:58px}
@media(max-width:640px){#view-calendar{padding:10px!important}#view-calendar .lc-card{padding:12px}}
`;
document.head.append(css);
root.innerHTML=`
<div class="lc-wrap" id="lc-wrap">
<header class="lc-header"><div><div class="lc-caption">MORI / PERSONAL</div><h2>Life Calendar</h2><div class="lc-muted">실제 일정과 생활 루틴 · 한국시간</div></div><div class="lc-actions"><button id="lc-connect">Google 일정 연결</button><button id="lc-refresh">새로고침</button><button id="lc-focus" aria-pressed="false">집중 모드</button></div></header>
<div id="lc-status" class="lc-status" role="status"></div>
<div class="lc-nowgrid"><div class="lc-card"><div class="lc-caption">NOW · 현재 시간</div><div id="lc-clock"></div><div id="lc-current"></div><div id="lc-current-time" class="lc-muted"></div><div class="lc-progress"><div id="lc-progress"></div></div></div><div class="lc-card"><div class="lc-caption">NEXT · 다음 일정</div><div id="lc-next"></div><div id="lc-next-time" class="lc-muted"></div></div></div>
<div id="lc-calendar-panel"><div class="lc-nav"><div class="lc-actions"><button id="lc-prev" aria-label="이전">‹</button><button id="lc-today">오늘</button><button id="lc-jump">현재 시간</button><button id="lc-nextperiod" aria-label="다음">›</button><strong id="lc-range"></strong></div><div class="lc-actions"><button data-lc-mode="day">일</button><button data-lc-mode="week">주</button><button data-lc-mode="month">월</button></div></div>
<div class="lc-muted">초록 운동 · 파랑 공부 · 황토 생활 · 보라 Google 일정 · 회색 회사/이동 / 점선: 임시 시간 또는 충돌</div><div id="lc-conflicts" class="lc-status"></div><div id="lc-hours-control" class="lc-actions" style="margin:8px 0"><button id="lc-all-hours" aria-pressed="false">24시간 펼치기</button><label class="lc-muted">시작 <select id="lc-hour-start" aria-label="표시 시작 시간"></select></label><label class="lc-muted">종료 <select id="lc-hour-end" aria-label="표시 종료 시간"></select></label><span id="lc-hidden-hours" class="lc-muted"></span></div><div id="lc-daystrip"></div><div class="lc-scroll" id="lc-scroll"><div id="lc-calendar"></div></div><details class="lc-card" open style="margin-top:8px"><summary>선택 날짜 전체 일정 · 글자 잘림 없이 보기</summary><div id="lc-agenda"></div></details><div id="lc-detail" class="lc-editor" hidden></div></div>
<div class="lc-card" id="lc-prep" style="margin-top:12px"><h3>내일 준비물</h3><div class="lc-muted" id="lc-prep-date"></div><div class="lc-checks" id="lc-checks"></div></div>
<details class="lc-card" id="lc-routines" style="margin-top:12px"><summary>고정 루틴 관리 · 시간 / 요일 수정</summary><div class="lc-muted">임시 시간은 직접 수정할 수 있습니다. 생활 루틴과 체크는 이 브라우저에 계정별 저장되며 Google 일정에는 반영되지 않습니다.</div><div id="lc-routine-list"></div><button id="lc-add" style="margin-top:8px">+ 루틴 추가</button><div id="lc-editor" class="lc-editor" hidden></div></details>
</div>`;
const $=id=>document.getElementById(id);
const zone='Asia/Seoul', scope='https://www.googleapis.com/auth/calendar.events.readonly';
const dayNames=['일','월','화','수','목','금','토'];
const colors={exercise:'#3e8a6d',study:'#5683c8',life:'#ad843f',work:'#8993a1',google:'#9872b0'};
const kinds={exercise:'운동',study:'공부',life:'생활',work:'회사·이동'};
const fmt=new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'});
const timeFmt=new Intl.DateTimeFormat('en-GB',{timeZone:zone,hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
function dateKey(d=new Date()){const p=Object.fromEntries(fmt.formatToParts(d).map(x=>[x.type,x.value]));return p.year+'-'+p.month+'-'+p.day}
function utc(d){return new Date(d+'T00:00:00Z')}
function add(d,n){const x=utc(d);x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)}
function dow(d){return utc(d).getUTCDay()}
function mins(s){const [h,m]=s.split(':').map(Number);return h*60+m}
function hm(n){return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function clock(d=new Date()){return timeFmt.format(d)}
function monthStart(d){return d.slice(0,7)+'-01'}
function moveMonth(d,n){const x=utc(monthStart(d));x.setUTCMonth(x.getUTCMonth()+n);return x.toISOString().slice(0,10)}
function between(a,b,c,d){return a<d&&c<b}
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function button(txt,fn){const e=el('button','',txt);e.type='button';e.onclick=fn;return e}
function uid(){return globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2)}
const defaults=[
['wake','기상·운동 준비','05:00','05:30',[1,2,4,5],'life',true],
['gym','아침 운동·샤워','05:30','07:00',[1,2,4,5],'exercise',true],
['wed','기상·아침 준비','05:00','07:00',[3],'life',true],
['travel','스터디카페 이동','07:00','07:30',[1,2,3,4,5],'work',true],
['cafe','스터디카페 자기계발','07:30','08:45',[1,2,3,4,5],'study',true],
['officewalk','회사 이동','08:45','09:00',[1,2,3,4,5],'work',true],
['office','회사 근무','09:00','18:00',[1,2,3,4,5],'work',true],
['shower','씻고 스터디 준비','19:00','19:30',[1,2,4],'life',true],
['prep','내일 출근·운동 준비','19:30','19:45',[0,1,4],'life',true],
['tueprep','내일 출근 준비','19:30','19:45',[2],'life',true],
['food','목·금 식재료 보충','19:30','20:00',[3],'life',true],
['wedprep','내일 운동·출근 준비','20:00','20:15',[3],'life',true],
['study','정기 화상 스터디','19:45','21:45',[1,2,4],'study',false],
['bedprep','취침 준비','21:45','22:00',[1,2,4],'life',true],
['bed','취침 목표','22:00','22:15',[0,1,2,3,4],'life',true],
['budget','이번 주 예산·차주 스터디 계획','08:00','09:00',[0],'life',true],
['clean','방 청소','09:00','10:00',[0],'life',true],
['meal','식재료 소분·밀프렙','10:00','11:00',[0],'life',true],
['shop','냉장고 확인·장보기','21:30','22:00',[6],'life',true]
].map(([id,title,start,end,days,kind,proposed])=>({id,title,start,end,days,kind,proposed}));
let hourStart=5,hourEnd=24,allHours=false;
function visibleRange(){return allHours?[0,1440]:[hourStart*60,hourEnd*60]}
let compact=false, account=null, routines=defaults, exceptions={}, checks={}, token=null, google=[], googleToday=[], fetched=false, loadSeq=0, loading=false, status='', selected=dateKey(), mode='week', periodKey='', todayKey=dateKey(), mounted=false;
const key=()=> 'mori.life.v1.'+account;
function loadLocal(user){if(!user||account===user)return;account=user;hourStart=5;hourEnd=24;allHours=false;routines=defaults.map(x=>({...x,days:[...x.days]}));exceptions={};checks={};try{const s=JSON.parse(localStorage.getItem(key())||'null');if(s&&Array.isArray(s.routines)){routines=s.routines;exceptions=s.exceptions||{};checks=s.checks||{};const h=s.hours;if(h&&Number.isInteger(h.start)&&Number.isInteger(h.end)&&h.start>=0&&h.end<=24&&h.start<h.end){hourStart=h.start;hourEnd=h.end;allHours=h.all===true}}}catch{}renderAllLife()}
function save(){if(!account)return;try{localStorage.setItem(key(),JSON.stringify({routines,exceptions,checks,hours:{start:hourStart,end:hourEnd,all:allHours}}));}catch{$('lc-status').textContent='브라우저 저장 실패: 변경이 유지되지 않을 수 있습니다.'}}
function routineEvents(d){return routines.filter(r=>r.days.includes(dow(d))).flatMap(r=>{const ex=exceptions[d+'|'+r.id];if(ex?.skip)return [];const q={...r,...ex};return [{...q,date:d,start:mins(q.start),end:mins(q.end),source:'routine'}]})}
function ranges(){if(mode==='day')return {start:selected,end:add(selected,1),days:[selected]};if(mode==='week'){const start=add(selected,-dow(selected));return {start,end:add(start,7),days:Array.from({length:7},(_,i)=>add(start,i))}}const first=monthStart(selected),start=add(first,-dow(first)),end=moveMonth(first,1),last=add(end,(7-dow(end))%7);return {start,end:last,days:Array.from({length:Math.round((utc(last)-utc(start))/86400000)},(_,i)=>add(start,i))}}
function googleSegments(d,items){return items.flatMap(e=>{if(e.status==='cancelled'||!e.start||!e.end)return [];const title=e.summary||'제목 없는 일정';if(e.start.date){return e.start.date<=d&&d<e.end.date?[{id:e.id,title,date:d,allDay:true,source:'google',kind:'google',link:e.htmlLink}]:[]}const a=new Date(e.start.dateTime),b=new Date(e.end.dateTime);if(!Number.isFinite(+a)||!Number.isFinite(+b)||+b<=+a)return [];const lo=new Date(d+'T00:00:00+09:00'),hi=new Date(add(d,1)+'T00:00:00+09:00');if(+a>=+hi||+b<=+lo)return [];const s=Math.max(0,Math.floor((a-lo)/60000)),t=Math.min(1440,Math.ceil((b-lo)/60000));return [{id:e.id,title,date:d,start:s,end:t,source:'google',kind:'google',link:e.htmlLink}]})}
function events(d){const g=googleSegments(d,d===dateKey()?googleToday:google),r=routineEvents(d);const all=[...g,...r.filter(x=>!g.some(y=>!y.allDay&&x.title===y.title&&x.start===y.start&&x.end===y.end))];return all.map(x=>({...x,conflict:!x.allDay&&all.some(y=>x!==y&&!y.allDay&&x.source!==y.source&&between(x.start,x.end,y.start,y.end))})).sort((a,b)=>(a.start??-1)-(b.start??-1))}
function setStatus(s){status=s;$('lc-status').textContent=s}
async function apiRange(start,end,t){let list=[],page='';do{const p=new URLSearchParams({timeMin:start+'T00:00:00+09:00',timeMax:end+'T00:00:00+09:00',singleEvents:'true',orderBy:'startTime',maxResults:'250',timeZone:zone});if(page)p.set('pageToken',page);const res=await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events?'+p,{headers:{Authorization:'Bearer '+t},cache:'no-store'});if(!res.ok)throw Object.assign(new Error('HTTP '+res.status),{status:res.status});const json=await res.json();list.push(...(json.items||[]));page=json.nextPageToken||''}while(page);return list}
async function refresh(){const seq=++loadSeq;if(!account||!token){google=[];googleToday=[];fetched=false;setStatus('Google 일정 미연결 · 생활 루틴만 표시합니다.');renderCalendar();updateNow();return}loading=true;setStatus('Google 일정 불러오는 중…');const r=ranges(),today=dateKey();try{const items=await apiRange(r.start,r.end,token);const td=today>=r.start&&today<r.end?items:await apiRange(today,add(today,1),token);if(seq!==loadSeq)return;google=items;googleToday=td;fetched=true;periodKey=r.start+'|'+r.end;setStatus('Google 기본 캘린더 조회 완료 · '+clock()+' · 읽기 전용');}catch(e){if(seq!==loadSeq)return;google=[];googleToday=[];fetched=false;setStatus(e.status===401||e.status===403?'Google 접근 권한 또는 토큰 만료 · Google 일정 연결 버튼으로 재인증하세요.':'Google 조회 실패 · '+e.message+' · 생활 루틴만 표시합니다.');}finally{if(seq===loadSeq){loading=false;renderCalendar();updateNow()}}}
async function getAuth(){try{const {data}=await supabaseClient.auth.getSession();const s=data?.session;if(!s?.user){++loadSeq;loading=false;account=null;token=null;google=[];googleToday=[];fetched=false;routines=defaults;exceptions={};checks={};return}if(account!==s.user.id){token=null;google=[];googleToday=[];fetched=false;loading=false;++loadSeq;}loadLocal(s.user.id);token=s.provider_token||token;let pending=false;try{pending=sessionStorage.getItem('mori.life.connect')==='1';if(pending)sessionStorage.removeItem('mori.life.connect')}catch{}if(pending){document.querySelector('.tab-btn[data-view=calendar]')?.click()}if(root.classList.contains('active')&&!loading)refresh()}catch{setStatus('로그인 상태 확인 실패')}}
$('lc-connect').onclick=async()=>{try{sessionStorage.setItem('mori.life.connect','1');const {error}=await supabaseClient.auth.signInWithOAuth({provider:'google',options:{redirectTo:window.location.origin+window.location.pathname,scopes:scope,queryParams:{prompt:'consent'}}});if(error)throw error}catch(e){setStatus('Google 연결 실패: '+e.message)}};
$('lc-refresh').onclick=()=>refresh();
$('lc-focus').onclick=()=>{const f=$('lc-wrap').classList.toggle('lc-focus');$('lc-focus').setAttribute('aria-pressed',String(f));$('lc-focus').textContent=f?'캘린더 보기':'집중 모드'};
function navigate(n){selected=mode==='month'?moveMonth(selected,n):add(selected,n*(mode==='week'?7:1));changePeriod()}
function changePeriod(){ $('lc-detail').hidden=true;const r=ranges();if(periodKey!==r.start+'|'+r.end){google=[];fetched=false;}renderCalendar();if(token)refresh()}
$('lc-prev').onclick=()=>navigate(-1);$('lc-nextperiod').onclick=()=>navigate(1);$('lc-today').onclick=()=>{selected=dateKey();changePeriod()};
root.querySelectorAll('[data-lc-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.lcMode;changePeriod()});
function pill(e){const p=el('div','lc-pill',e.title);p.style.setProperty('--ev',colors[e.kind]||colors.life);p.title=e.title;return p}
function dateHead(d,cls){const p=el('div',cls+(d===dateKey()?' today':''));const b=button(Number(d.slice(-2))+' '+dayNames[dow(d)],()=>{selected=d;mode='day';changePeriod()});b.className='lc-datebtn';p.append(b);return p}
function renderCalendar(){const box=$('lc-calendar'),r=ranges();const [lo,hi]=visibleRange();const height=(hi-lo)*112/60;box.replaceChildren();$('lc-hours-control').style.display=mode==='month'?'none':'flex';$('lc-hour-start').value=String(hourStart);$('lc-hour-end').value=String(hourEnd);$('lc-all-hours').setAttribute('aria-pressed',String(allHours));$('lc-all-hours').textContent=allHours?'미사용 시간 접기':'24시간 펼치기';$('lc-hour-start').disabled=allHours;$('lc-hour-end').disabled=allHours;const outside=r.days.flatMap(d=>events(d)).filter(e=>!e.allDay&&(e.start<lo||e.end>hi)).length;$('lc-hidden-hours').textContent=allHours?'전체 시간 표시':hm(lo)+'~'+hm(hi)+' 표시'+(outside?' · 범위 밖 일정 '+outside+'건 (전체 일정 목록에서 확인)':'');compact=$('lc-scroll').clientWidth>0&&$('lc-scroll').clientWidth<900;const strip=$('lc-daystrip');strip.replaceChildren();if(mode==='week'){strip.className='lc-daystrip';for(const d of r.days){const b=button(dayNames[dow(d)]+' '+Number(d.slice(-2)),()=>{selected=d;renderCalendar()});b.setAttribute('aria-pressed',String(d===selected));strip.append(b)}}else strip.className='';$('lc-range').textContent=mode==='month'?selected.slice(0,7).replace('-','년 ')+'월':r.start+' ~ '+add(r.end,-1);root.querySelectorAll('[data-lc-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lcMode===mode)));let conflict=0,allDay=0;
if(mode==='month'){const grid=el('div','lc-month'+(compact?' lc-compact-month':''));for(const n of dayNames)grid.append(el('div','lc-head',n));for(const d of r.days){const p=dateHead(d,'lc-monthday'+(d.slice(0,7)!==selected.slice(0,7)?' other':'')),es=events(d);conflict+=es.filter(e=>e.conflict&&e.source==='routine').length;allDay+=es.filter(e=>e.allDay).length;for(const e of es.slice(0,4)){const q=pill(e);q.textContent=(e.allDay?'':hm(e.start)+' ')+e.title;p.append(q)}if(compact&&es.length)p.append(el('div','lc-muted',es.length+'개'));else if(es.length>4)p.append(el('div','lc-muted','+'+(es.length-4)+'개'));grid.append(p)}box.append(grid)}
else{const shown=compact&&mode==='week'?[selected]:r.days;const grid=el('div','lc-grid'+(shown.length===1?' day':''));grid.append(el('div','lc-head','KST'));for(const d of shown)grid.append(dateHead(d,'lc-head'));grid.append(el('div','lc-allday','종일'));for(const d of shown){const p=el('div','lc-allday');const es=events(d).filter(x=>x.allDay);allDay+=es.length;for(const e of es)p.append(pill(e));grid.append(p)}const hours=el('div','lc-hours');hours.style.height=height+'px';for(let h=lo/60;h<hi/60;h++){const p=el('span','lc-hour',hm(h*60));p.style.top=((h-lo/60)*112+4)+'px';hours.append(p)}grid.append(hours);for(const d of shown){const col=el('div','lc-col');col.dataset.date=d;col.style.height=height+'px';const all=events(d).filter(x=>!x.allDay);conflict+=all.filter(e=>e.conflict&&e.source==='routine').length;const es=all.filter(x=>x.start<hi&&x.end>lo);const lanes=new Map();let cluster=[],ends=[],clusterEnd=-1;function finish(){for(const item of cluster)lanes.set(item.e,{lane:item.lane,count:ends.length});cluster=[];ends=[];clusterEnd=-1;}for(const e of es){if(cluster.length&&e.start>=clusterEnd)finish();let lane=ends.findIndex(x=>x<=e.start);if(lane<0)lane=ends.length;ends[lane]=e.end;clusterEnd=Math.max(clusterEnd,e.end);cluster.push({e,lane})}if(cluster.length)finish();for(const e of es){const {lane,count}=lanes.get(e);const b=button('',()=>detail(e));b.className='lc-event'+(e.conflict?' conflict':'')+(e.proposed?' proposed':'');b.style.setProperty('--ev',colors[e.kind]||colors.life);b.style.top=((Math.max(e.start,lo)-lo)*112/60)+'px';b.style.height=Math.min(height-(Math.max(e.start,lo)-lo)*112/60,Math.max(18,(Math.min(e.end,hi)-Math.max(e.start,lo))*112/60))+'px';b.style.left=(1+lane*98/count)+'%';b.style.width=(98/count)+'%';b.append(el('span','',e.title+(e.proposed?' *':'')),el('small','',hm(e.start)+'–'+hm(e.end)));b.title=e.title+' '+hm(e.start)+'~'+hm(e.end);col.append(b)}if(d===dateKey())col.append(el('div','lc-nowline'));grid.append(col)}box.append(grid);updateLine()}
renderAgenda();$('lc-conflicts').textContent=(conflict?'시간 중복 루틴 '+conflict+'건 · 조정 여부를 확인하세요. ':'')+(allDay?'종일 일정 '+allDay+'건 · 실제 시간은 별도 확인. ':'')+(!fetched?'Google 일정 미조회 또는 조회 중: 충돌 결과는 불완전합니다.':'');}
function renderAgenda(){const a=$('lc-agenda');a.replaceChildren(el('div','lc-muted',selected+' '+dayNames[dow(selected)]+'요일'));for(const e of events(selected)){const p=button('',()=>{if(!e.allDay)detail(e)});p.className='lc-agenda-row';p.style.setProperty('--ev',colors[e.kind]||colors.life);p.append(el('span','',e.allDay?'종일':hm(e.start)+'–'+hm(e.end)),el('span','',e.title+(e.proposed?' · 임시':'' )+(e.conflict?' · 중복':'')));a.append(p)}}
for(let h=0;h<=24;h++){if(h<24)$('lc-hour-start').append(new Option(hm(h*60),String(h)));if(h>0)$('lc-hour-end').append(new Option(hm(h*60),String(h)))}
function setHours(){const a=Number($('lc-hour-start').value),b=Number($('lc-hour-end').value);if(a>=b){$('lc-hour-start').value=String(hourStart);$('lc-hour-end').value=String(hourEnd);alert('종료 시간은 시작 시간 이후여야 합니다.');return}hourStart=a;hourEnd=b;save();renderCalendar();$('lc-scroll').scrollTop=0}
$('lc-hour-start').onchange=setHours;$('lc-hour-end').onchange=setHours;$('lc-all-hours').onclick=()=>{allHours=!allHours;save();renderCalendar();$('lc-scroll').scrollTop=0};
$('lc-jump').onclick=()=>{selected=dateKey();if(mode==='month')mode='day';const n=mins(clock().slice(0,5));let [lo,hi]=visibleRange();if(n<lo||n>=hi){allHours=true;save();[lo,hi]=visibleRange()}changePeriod();$('lc-scroll').scrollTop=Math.max(0,(n-lo)*112/60-110)};
function detail(e){const d=$('lc-detail');d.replaceChildren(el('strong','',e.title),el('div','lc-muted',e.date+' '+hm(e.start)+'~'+hm(e.end)+(e.proposed?' · 임시 시간':'')));d.hidden=false;if(e.source==='routine'){const a=el('input');a.type='time';a.value=hm(e.start);const b=el('input');b.type='time';b.value=hm(e.end);const form=el('div','lc-form');form.append(a,b,button('이 날짜만 변경',()=>{if(!a.value||!b.value||mins(a.value)>=mins(b.value)){alert('종료는 시작 이후여야 합니다.');return}exceptions[e.date+'|'+e.id]={start:a.value,end:b.value,proposed:false};save();d.hidden=true;renderCalendar();updateNow()}),button('이 날짜만 건너뛰기',()=>{exceptions[e.date+'|'+e.id]={skip:true};save();d.hidden=true;renderCalendar();updateNow()}));d.append(form)}d.append(button('닫기',()=>d.hidden=true))}
function renderRoutines(){const list=$('lc-routine-list');list.replaceChildren();for(const r of routines){const p=el('div','lc-routine');const desc=el('div');desc.append(el('strong','',r.title),el('div','lc-muted',r.start+'~'+r.end+' · '+r.days.map(d=>dayNames[d]).join('·')+(r.proposed?' · 시간 제안':'')));const actions=el('div','lc-actions');actions.append(button('수정',()=>editRoutine(r)),button('삭제',()=>{if(!confirm('이 고정 루틴을 영구 삭제할까요?'))return;routines=routines.filter(x=>x.id!==r.id);save();renderAllLife()}));p.append(desc,actions);list.append(p)}const skipped=Object.entries(exceptions).filter(([,e])=>e.skip);if(skipped.length){const p=el('div','lc-muted','건너뛴 날짜:');for(const [k] of skipped){const [date,id]=k.split('|');p.append(button(date+' '+(routines.find(r=>r.id===id)?.title||'루틴')+' 복원',()=>{delete exceptions[k];save();renderAllLife()}))}list.append(p)}}
function editRoutine(r){const ed=$('lc-editor');ed.hidden=false;ed.replaceChildren();const title=el('input');title.placeholder='일정 이름';title.value=r?.title||'';const a=el('input');a.type='time';a.value=r?.start||'19:00';const b=el('input');b.type='time';b.value=r?.end||'19:30';const cat=el('select');for(const [k,v] of Object.entries(kinds)){const op=el('option','',v);op.value=k;cat.append(op)}cat.value=r?.kind||'life';const days=el('div','lc-checks');const inputs=dayNames.map((name,i)=>{const lab=el('label'),inp=el('input');inp.type='checkbox';inp.checked=r?.days.includes(i)||false;lab.append(inp,document.createTextNode(name));days.append(lab);return inp});const form=el('div','lc-form');form.append(title,a,b,cat);ed.append(form,days,button('저장',()=>{const ds=inputs.flatMap((x,i)=>x.checked?[i]:[]);if(!title.value.trim()||!a.value||!b.value||mins(a.value)>=mins(b.value)||!ds.length){alert('이름, 시작/종료 시간, 요일을 확인하세요.');return}const q={id:r?.id||uid(),title:title.value.trim(),start:a.value,end:b.value,days:ds,kind:cat.value,proposed:false};routines=r?routines.map(x=>x.id===r.id?q:x):[...routines,q];save();ed.hidden=true;renderAllLife()}),button('취소',()=>ed.hidden=true));if(r)ed.append(button('루틴 삭제',()=>{if(!confirm('이 고정 루틴만 삭제할까요?'))return;routines=routines.filter(x=>x.id!==r.id);save();ed.hidden=true;renderAllLife()}))}
$('lc-add').onclick=()=>editRoutine(null);
function renderPrep(){const d=add(dateKey(),1),day=dow(d);$('lc-prep-date').textContent=d+' '+dayNames[day]+'요일';const labels=['내일 일정·날씨 확인','출근 복장·외투·신발','속옷·양말','회사 가방','책·필기구','기상 알람'];if(routineEvents(d).some(x=>x.kind==='exercise'))labels.splice(2,0,'운동복·운동화','세면도구·샤워용품');const box=$('lc-checks');box.replaceChildren();for(const label of labels){const p=el('label'),b=el('input');b.type='checkbox';b.checked=!!checks[d+'|'+label];b.onchange=()=>{checks[d+'|'+label]=b.checked;save()};p.append(b,document.createTextNode(label));box.append(p)}}
function updateLine(){const n=mins(clock().slice(0,5)),[lo,hi]=visibleRange();root.querySelectorAll('.lc-nowline').forEach(x=>{x.style.display=n>=lo&&n<hi?'':'none';x.style.top=((n-lo)/(hi-lo)*100)+'%'})}
function updateNow(){const d=dateKey(),t=clock(),n=mins(t.slice(0,5))+Number(t.slice(6,8))/60;const es=events(d).filter(x=>!x.allDay),cur=es.filter(x=>x.start<=n&&n<x.end).sort((a,b)=>Number(b.source==='google')-Number(a.source==='google'));const next=es.filter(x=>x.start>n).sort((a,b)=>a.start-b.start)[0];$('lc-clock').textContent=t;$('lc-current').textContent=cur.length?cur.map(x=>x.title).join(' · '):'자유 시간 / 예정 없음';$('lc-current-time').textContent=cur.length?hm(cur[0].start)+'~'+hm(cur[0].end)+' · 남은 '+Math.ceil(cur[0].end-n)+'분'+(cur.length>1?' · 일정 중복':''): '고정 일정이 없는 시간';$('lc-progress').style.width=cur.length?Math.min(100,(n-cur[0].start)/(cur[0].end-cur[0].start)*100)+'%':'0%';$('lc-next').textContent=next?next.title:'오늘의 다음 일정 없음';$('lc-next-time').textContent=next?hm(next.start)+' 시작 · '+Math.ceil(next.start-n)+'분 후':'';updateLine()}
function renderAllLife(){renderCalendar();renderRoutines();renderPrep();updateNow()}
document.querySelector('.tab-btn[data-view=calendar]')?.addEventListener('click',()=>{if(!mounted){mounted=true;renderAllLife();$('lc-scroll').scrollTop=0;}getAuth()});
supabaseClient.auth.onAuthStateChange((event,s)=>{if(event==='SIGNED_OUT'){++loadSeq;loading=false;token=null;account=null;google=[];googleToday=[];fetched=false;routines=defaults;exceptions={};checks={};setStatus('로그인 필요');renderAllLife();return}if(s?.user&&account!==s.user.id){token=null;google=[];googleToday=[];fetched=false;}setTimeout(getAuth,0)});
setInterval(()=>{if(!root.classList.contains('active'))return;const d=dateKey();if(d!==todayKey){todayKey=d;renderAllLife();refresh()}else updateNow()},1000);
setInterval(()=>{if(root.classList.contains('active')&&token&&!loading)refresh()},300000);
if(typeof ResizeObserver!=='undefined'){let lastWidth=0;new ResizeObserver(entries=>{const w=Math.round(entries[0].contentRect.width);if(w>0&&w!==lastWidth){lastWidth=w;if(root.classList.contains('active'))renderCalendar()}}).observe($('lc-scroll'))}
getAuth();
})();
