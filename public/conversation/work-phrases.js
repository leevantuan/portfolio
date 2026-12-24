/* ===== Talk · Mẫu câu đi làm: dùng chung cho work-a1.html, work-a2.html, work-b1.html, work-b2.html =====
 * Cấp độ lấy từ <html data-level>, câu lấy từ work-<level>-data.js, giải thích lấy từ work-phrases-notes.js,
 * cụm từ và nghĩa lấy từ work-phrases-collocations.js. Lưu database: work-phrases-sync.js.
 */
'use strict';
const LEVEL=document.documentElement.dataset.level; // a1 | a2 | b1 | b2
const GUIDED=['a1','a2','b1'].includes(LEVEL);
const KEY='work-'+LEVEL+'-v1';
document.body.insertAdjacentHTML('afterbegin',`<header class="top"><div class="wrap">
  <section class="hero"><div><small class="cap">Mẫu câu đi làm &nbsp;/&nbsp; Câu giao tiếp</small><h1>Level ${LEVEL.toUpperCase()}</h1><div class="prog"><span id="progText"></span><span id="sync" role="status"></span></div></div>
  <svg viewBox="0 0 300 120" aria-hidden="true"><path d="M0 82Q87 131 99 73C112 11 41 56 87 83Q134 111 190 58" fill="none" stroke="#ffffff80" stroke-width="2" stroke-dasharray="5 6"/><path class="ac" d="M150 44L279 7 218 99 201 66 176 85 179 58Z"/><path fill="#fff7db" d="M150 44L279 7 179 58ZM201 66L279 7 218 99Z"/><path fill="#d18a37" d="M176 85L201 66 279 7 190 59Z"/><path class="ac" d="M131 13l3 10 10 3-10 3-3 10-3-10-10-3 10-3ZM260 73l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z"/></svg>
  <div class="ring" id="ring"><b id="pct"></b></div></section>
  <div class="tabrow">
    <div class="tabs" role="group" aria-label="Cách học">
      <button data-tab="flash">Flashcard</button><button data-tab="write">Viết câu</button><button data-tab="list">Danh sách</button>
    </div>
    <button class="gear" id="gear" aria-label="Tuỳ chọn lượt học" aria-expanded="false" aria-controls="roundOpts"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/></svg></button>
  </div>
  <div class="opts" id="roundOpts">
    <label>Nhóm câu<select id="group"></select></label>
    <label>Số câu<select id="size"><option value="10">10</option><option value="20">20</option><option value="50">50</option><option value="0">Tất cả</option></select></label>
    <label>Thứ tự<select id="order"><option value="random">Ngẫu nhiên</option><option value="seq">Lần lượt</option></select></label>
    <label id="listenOpt">Câu hỏi<select id="listen"><option value="vi">Hiện tiếng Việt</option><option value="listen">Ẩn, chỉ nghe</option><option value="both">Hiện tiếng Việt và nghe</option></select></label>
    <label id="voiceOpt">Tự đọc câu<select id="voice"><option value="1">Bật</option><option value="0">Tắt</option></select></label>
    <label id="frontOpt">Mặt trước<select id="front"><option value="vi">Tiếng Việt</option><option value="en">Tiếng Anh</option></select></label>
    <label>Bộ màu<select id="theme"></select></label>
  </div>
  <div class="opts list" id="listOpts" hidden>
    <label>Tìm câu<input id="search" type="search" placeholder="Tiếng Anh hoặc tiếng Việt" autocomplete="off"></label>
    <label>Trạng thái<select id="listGroup"></select></label>
  </div>
</div></header>
<main id="main"><div class="wrap" id="view"></div></main>`);
const CARDS=window.WORK_PHRASES.map(([en,ipa,vi],i)=>({id:i+1,en,ipa,vi}));
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const byId=id=>CARDS[id-1];

// ---------- bộ màu: dùng chung cho 4 cấp độ, màu khai báo trong work-phrases.css theo data-theme ----------
const THEMES=[['🍕','Pizza'],['☕','Quán cà phê'],['🍷','Nhà hàng'],['🛍️','Mua sắm'],['🏨','Khách sạn'],['✈️','Sân bay'],['💬','Trò chuyện'],['💻','Hỗ trợ IT'],['💼','Phỏng vấn'],['🌿','Nơi làm việc']];
const THEME_KEY='work-theme-v1',T={pick:0,now:0}; // pick 0 = tự đổi mỗi lượt, 1–10 = cố định; now = bộ màu đang dùng
try{const o=JSON.parse(localStorage.getItem(THEME_KEY)||'null');if(o&&Number.isInteger(o.now)&&o.now>=0&&o.now<=THEMES.length)T.now=o.now}catch(e){}
// mỗi lần mở bài / lượt mới: bốc ngẫu nhiên 1 bộ màu khác bộ đang dùng. Chọn cố định ở "Bộ màu" chỉ áp dụng trong lần mở này.
const rndTheme=now=>{const n=THEMES.length;if(!now)return 1+Math.floor(Math.random()*n);const r=1+Math.floor(Math.random()*(n-1));return r>=now?r+1:r};
function setTheme(step){ // step: sang bộ màu kế tiếp nếu đang để tự đổi
  T.now=T.pick||(step||!T.now?rndTheme(T.now):T.now);
  const h=document.documentElement;h.dataset.theme=T.now;
  document.querySelector('meta[name=theme-color]').content=getComputedStyle(h).getPropertyValue('--head').trim();
  try{localStorage.setItem(THEME_KEY,JSON.stringify({pick:0,now:T.now}))}catch(e){}
}
const themeIcon=()=>THEMES[T.now-1][0];
setTheme(true);

// ---------- lưu trên trình duyệt ----------
// Không có mark là chưa học. A1, A2, B1 thêm hai bậc trước 'known' để giữ tiến độ cũ.
const S={marks:{},tab:'write',group:'todo',size:20,order:'random',front:'vi',voice:true,ask:'vi'};
try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&typeof o==='object')for(const k in S)if(typeof o[k]===typeof S[k]&&o[k]!==null)S[k]=o[k]}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const ST={new:'Chưa học',learning:'Chưa thuộc',known:'Đã thuộc'};
if(GUIDED)Object.assign(ST,{k1:'Thuộc lần 1',k2:'Thuộc lần 2',known:'Thuộc lần 3 · Đã thuộc'});
const stOf=id=>S.marks[id]||'new';
function nextMark(state){
  if(!GUIDED||state==='known'||state==='k2')return 'known';
  return state==='k1'?'k2':'k1';
}
let onMark=null; // work-phrases-sync.js gắn vào để đẩy lên database
function mark(id,v){S.marks[id]=v;save();paintTop();if(onMark)onMark(id,v)}
const GROUPS={todo:['Cần học',s=>s!=='known'],new:['Chưa học',s=>s==='new'],learning:['Chưa thuộc',s=>s==='learning'],...(GUIDED&&{k1:[ST.k1,s=>s==='k1'],k2:[ST.k2,s=>s==='k2']}),known:[ST.known,s=>s==='known'],all:[`Tất cả ${CARDS.length} câu`,()=>true]};
if(!GROUPS[S.group])S.group='todo';
S.tab='flash'; // mỗi lần mở bài luôn vào Flashcard

// ---------- chấm bài: bỏ qua hoa/thường, dấu câu, viết tắt, dấu nối, khoảng trắng ----------
const NUM={1:'one',2:'two',3:'three',4:'four',5:'five',6:'six',7:'seven',8:'eight',9:'nine',10:'ten',30:'thirty'};
const SAME={colleague:'coworker',colleagues:'coworkers',mail:'email',ok:'okay',cv:'resume',cancelled:'canceled',till:'until',client:'customer',clients:'customers',behaviour:'behavior',programme:'program',programmes:'programs'};
function words(s){
  s=s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[\u2018\u2019`\u00b4]/g,"'");
  s=s.replace(/\b(wi|co|e)-(?=fi|worker|mail)/g,'$1')
    .replace(/\b(i)'?m\b/g,'i am').replace(/\b(you|we|they)'re\b/g,'$1 are').replace(/^\s*were (?=\w+ing\b|ready\b)/,'we are ').replace(/\b(theyre|youre)\b/g,m=>m.slice(0,-2)+' are')
    .replace(/\b(he|she|it|that)'s\b/g,'$1 is').replace(/\b(hes|shes|thats)\b/g,m=>m.slice(0,-1)+' is')
    .replace(/\b(i|you|we|they)'ve\b/g,'$1 have').replace(/\b(i|you|he|she|we|they)'ll\b/g,'$1 will')
    .replace(/\b(is|are|do|does)n'?t\b/g,'$1 not').replace(/\bcan'?t\b/g,'can not').replace(/'/g,'')
    // cùng một nghĩa tiếng Việt nên không phân biệt: Could you / Can you, conference room / meeting room, client / customer, chính tả Anh / Mỹ
    .replace(/^\s*could (?=(you|i|we)\b)/,'can ').replace(/\bconference room\b/g,'meeting room').replace(/\bteam leader\b/g,'supervisor')
    .replace(/\b(organ|apolog|final|summar|emphas|standard|recogn)is(?=e|i)/g,'$1iz').replace(/\banalys(?=e|i)/g,'analyz');
  return (s.match(/[a-z0-9]+/g)||[]).map(w=>NUM[w]||SAME[w]||w);
}
const VOCAB=new Set(CARDS.flatMap(c=>words(c.en)));
const noArt=a=>a.filter(w=>!/^(a|an|the)$/.test(w));
function typo(a,b){ // lỗi gõ 1 chữ trong từ dài; không bỏ qua đuôi -s/-ed hay nhầm sang từ khác
  if(b.length<5||VOCAB.has(a)||a.startsWith(b)||b.startsWith(a))return false;
  let i=0;while(i<a.length&&a[i]===b[i])i++;
  const x=a.slice(i),y=b.slice(i);
  return x.slice(1)===y.slice(1)||x.slice(1)===y||x===y.slice(1)||(x[0]===y[1]&&x[1]===y[0]&&x.slice(2)===y.slice(2));
}
function gradeOne(ans,en){
  const a=words(ans),b=words(en);
  const separator=isGuidedWrite()?' ':''; // không nhận "Igotowork" thay cho bốn từ
  if(a.join(separator)===b.join(separator))return 'ok';
  const x=noArt(a),y=noArt(b);
  if(x.length!==y.length)return 'bad';
  const diff=x.filter((w,i)=>w!==y[i]&&!typo(w,y[i])).length,typos=x.filter((w,i)=>w!==y[i]).length;
  return !diff&&typos<=1?'near':'bad';
}
const viKey=s=>s.toLowerCase().replace(/[.\s]+/g,' ').trim();
function grade(ans,c){ // hai câu cùng nghĩa tiếng Việt thì viết câu nào cũng đúng
  let best={r:'bad',c};
  for(const x of [c,...CARDS.filter(x=>x!==c&&viKey(x.vi)===viKey(c.vi))]){const r=gradeOne(ans,x.en);if(r==='ok')return {r,c:x};if(r==='near'&&best.r==='bad')best={r,c:x}}
  return best;
}
function compare(ans,en){ // tô từ thiếu/sai theo chuỗi con chung dài nhất
  const split=s=>s.trim().split(/\s+/).filter(Boolean).map(t=>({t,w:words(t),hit:0}));
  const A=split(ans),B=split(en),fa=A.flatMap(o=>o.w.map(w=>({w,o}))),fb=B.flatMap(o=>o.w.map(w=>({w,o})));
  const L=Array.from({length:fa.length+1},()=>new Array(fb.length+1).fill(0));
  for(let i=fa.length-1;i>=0;i--)for(let j=fb.length-1;j>=0;j--)L[i][j]=fa[i].w===fb[j].w?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  for(let i=0,j=0;i<fa.length&&j<fb.length;){if(fa[i].w===fb[j].w){fa[i++].o.hit++;fb[j++].o.hit++}else if(L[i+1][j]>=L[i][j+1])i++;else j++}
  const out=(list,tag)=>list.map(o=>o.hit<o.w.length?`<${tag}>${esc(o.t)}</${tag}>`:esc(o.t)).join(' ');
  return {you:out(A,'s'),en:out(B,'mark')};
}
const colls=c=>{const l=workColls(c.en);return l.length?`<h3>Cụm cần nhớ</h3><ul class="colls">${l.map(n=>`<li><b lang="en">${esc(n.k)}</b><span>${esc(n.t)}</span></li>`).join('')}</ul>`:''};
const why=c=>`<div class="why">${colls(c)}<h3>Vì sao dùng vậy</h3><ul>${workWhy(c.en,LEVEL).map(n=>`<li><b lang="en">${esc(n.k)}</b> ${esc(n.t)}</li>`).join('')}</ul></div>`;
const mask=en=>en.split(' ').map(w=>w[0]+w.slice(1).replace(/[a-z]/gi,'_')).join('  ');

// ---------- phát âm ----------
const canSpeak='speechSynthesis' in window;
function speak(t){if(!canSpeak)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.9;speechSynthesis.speak(u)}

// ---------- lượt học ----------
const COARSE=matchMedia('(pointer:coarse)').matches;
let shownAt=0,lastFix='';
let Q=[],pos=0,phase='ask',hints={},typed='',result=null,flipped=false,score={},warnVi=false;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function startRound(ids){
  if(!ids){ids=CARDS.filter(c=>GROUPS[S.group][1](stOf(c.id))).map(c=>c.id);if(S.order==='random')shuffle(ids);if(S.size)ids=ids.slice(0,S.size)}
  Q=ids;pos=0;score={};resetCard();render();
}
function resetCard(){phase='ask';hints={};typed='';result=null;flipped=false;warnVi=false;lastFix='';shownAt=Date.now()}
function next(){
  if(isGuidedWrite()&&phase!=='done')return;
  if(isGuidedWrite()&&hints.restart)return startRound();
  pos++;resetCard();render()
}
function prev(){if(pos){pos--;resetCard();render()}}
const cur=()=>byId(Q[pos]);
const isGuidedWrite=()=>GUIDED&&S.tab==='write';

// Flashcard dùng hàng đợi riêng khi tạm rời một câu Viết đang sửa.
let pausedWrite=null;
function changeTab(tab){
  if(tab===S.tab)return;
  if(isGuidedWrite()&&phase==='fix'){
    pausedWrite={Q,pos,score,hints,typed,result,warnVi,draft:$('ans').value};
  }
  S.tab=tab;save();
  if(isGuidedWrite()&&pausedWrite){
    ({Q,pos,score,hints,typed,result,warnVi}=pausedWrite);
    phase='fix';flipped=false;
    render();
    $('ans').value=pausedWrite.draft;
    pausedWrite=null;
  }else if(tab==='list'){
    render();$('main').scrollTop=0;
  }else startRound();
}
const restartTip='Tùy chọn mới sẽ áp dụng khi bạn sửa đúng và nhấn Tiếp.';
function changeRoundOptions(){
  save();
  if(isGuidedWrite()&&phase==='fix'){
    hints.restart=true;
    tip(restartTip);
    return;
  }
  if(GUIDED&&pausedWrite)pausedWrite.hints.restart=true;
  startRound();
}

// Chỉ giữ bộ thẻ và các vị trí đã mở khi vẫn sửa cùng một biến thể.
function helpGuided(c){
  hints.used=true;
  const tokens=c.en.split(/\s+/);
  if(hints.target!==c){
    const firstAttempt=!hints.target;
    hints.target=c;
    hints.bank=shuffle(tokens.slice());
    if(hints.bank.join(' ')===c.en)hints.bank.push(hints.bank.shift());
    hints.revealed=new Set();
    hints.extra=false;
    if(firstAttempt)return;
  }
  // So khớp sau khi chuẩn hoá nhưng vẫn đếm "I'm" là một thẻ.
  const answer=words(typed),target=words(c.en);
  const first=target.findIndex((w,i)=>answer[i]!==w);
  hints.extra=first<0&&answer.length>target.length;
  if(hints.extra)return;
  let count=0;
  const index=tokens.findIndex(token=>{count+=words(token).length;return count>first});
  const next=tokens.findIndex((_,i)=>i>=index&&!hints.revealed.has(i));
  if(next>=0)hints.revealed.add(next);
}

function check(){
  if(phase==='done')return next();
  const c=cur(),v=$('ans').value,blank=!words(v).length;
  if(phase==='fix'&&!isGuidedWrite()){
    if(blank||v===lastFix||grade(v,c).r!=='bad')return next();
    lastFix=v;tip('Chưa khớp câu mẫu. Sửa lại, hoặc Enter lần nữa để qua câu.');return;
  }
  if(blank&&phase==='fix'){tip('Hãy viết đủ câu bằng các từ gợi ý.');return}
  if(blank){if(Date.now()-shownAt>500)ACT.giveup();return} // chặn lỡ tay bấm đúp Enter
  typed=v;const g=grade(v,c);
  // bộ gõ tiếng Việt đang bật: báo lại, không tính là sai
  if(g.r==='bad'&&!warnVi&&/[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i.test(v)){warnVi=true;tip('Có vẻ bộ gõ tiếng Việt đang bật. Tắt đi rồi sửa lại câu nhé.');$('ans').focus();return}
  result=g;finish(isGuidedWrite()?g.r==='ok':g.r!=='bad');
}
function finish(ok){
  const c=cur();
  const strict=isGuidedWrite();
  if(strict&&!ok)helpGuided(result?.c||c);
  if(!(c.id in score))score[c.id]=ok&&(!strict||!hints.used);
  // Sửa đúng hoặc gặp lại câu đã sai trong cùng lượt không được tăng bậc.
  const advance=ok&&!hints.used&&(!strict||score[c.id]);
  const state=stOf(c.id);
  if(!strict||phase!=='fix'||state!=='learning')mark(c.id,advance?nextMark(state):'learning');
  phase=ok?'done':'fix';
  if(!ok&&!Q.slice(pos+1).includes(c.id))Q.splice(Math.min(pos+4,Q.length),0,c.id); // câu sai quay lại sau vài câu
  if(S.voice&&(!strict||ok))speak((result&&result.c||c).en);
  render();
}
function acceptMine(){
  if(isGuidedWrite())return;
  const c=cur();score[c.id]=true;const i=Q.indexOf(c.id,pos+1);if(i>0)Q.splice(i,1);mark(c.id,'known');next()
}
function setMark(v){
  if(isGuidedWrite()&&(phase!=='done'||v==='known'&&(hints.used||!score[Q[pos]])))return;
  const id=Q[pos];mark(id,v);
  if(v==='known')Q=Q.filter((x,i)=>i<=pos||x!==id);
  next();
}

// ---------- giao diện ----------
function paintTop(){
  const n=CARDS.length,count=s=>CARDS.filter(c=>stOf(c.id)===s).length,k=count('known');
  const levels=GUIDED?`Thuộc lần 1: ${count('k1')} · lần 2: ${count('k2')} · lần 3 (đã thuộc): ${k}`:`${k} đã thuộc`;
  $('progText').innerHTML=`<b>${n} câu</b> · ${levels} · ${count('learning')} chưa thuộc · ${count('new')} chưa học`;
  const p=Math.floor(k*100/n);$('ring').style.setProperty('--a',p+'%');$('pct').textContent=p+'%';
  document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===S.tab));
  $('roundOpts').hidden=S.tab==='list';document.body.classList.toggle('list-tab',S.tab==='list');document.body.classList.toggle('write-tab',S.tab==='write');$('listenOpt').hidden=S.tab!=='write'||!canSpeak;$('voiceOpt').hidden=S.tab!=='write'||!canSpeak;$('frontOpt').hidden=S.tab!=='flash';$('listOpts').hidden=S.tab!=='list';
}
const badge=id=>`<span class="st ${stOf(id)}">${ST[stOf(id)]}</span>`;
const meta=c=>`<div class="meta"><span><span class="ti" aria-hidden="true">${themeIcon()}</span>Câu ${pos+1}/${Q.length}</span>${badge(c.id)}</div>`;
const sayBtn=`<button data-act="say">Nghe</button>`;
const navBtns=()=>`<button class="grow" data-act="prev" ${pos?'':'disabled'}>← Back</button><button class="grow main" data-act="next">Next →</button>`;
function render(){
  paintTop();
  if(S.tab==='list')return renderList();
  const v=$('view');
  if(!Q.length){v.innerHTML=`<div class="card"><h2>Nhóm này chưa có câu nào</h2><p class="small">Chọn nhóm câu khác ở phía trên để học tiếp.</p><div class="row"><button class="main" data-act="all">Học tất cả ${CARDS.length} câu</button></div></div>`;return}
  if(pos>=Q.length)return renderEnd();
  if(S.tab==='write')renderWrite();else renderFlash();
  $('main').scrollTop=0;
}
function tip(t){$('tip').textContent=t;$('tip').hidden=!t}

function guidedCorrection(c){
  const tokens=c.en.split(/\s+/);
  const bank=hints.bank.map(w=>`<span lang="en">${esc(w)}</span>`).join('');
  const slots=hints.revealed.size?tokens.map((w,i)=>hints.revealed.has(i)?w:'___').join(' '):'';
  const message=!typed?'Dùng các từ gợi ý để viết câu.':result.r==='near'?'Gần đúng, hãy sửa lại.':'Chưa đúng, hãy thử lại.';
  return `<div class="fb bad a1-fix" role="status"><strong>${esc(message)}</strong>
    ${typed?`<p class="you" lang="en">${compare(typed,c.en).you}</p>`:''}
    <div class="a1-bank" aria-label="Từ gợi ý">${bank}</div>
    ${slots?`<p class="a1-slots" lang="en">${esc(slots)}</p>`:''}
    ${hints.extra?'<p>Hãy bỏ phần thừa ở cuối câu.</p>':''}</div>`;
}

const SYNTAX_ROLES={S:'Chủ ngữ',V:'Động từ',O:'Tân ngữ',C:'Bổ ngữ',A:'Trạng ngữ',X:'Khác'};
const SYNTAX_POS={n:'Danh',v:'Động',aux:'Trợ động',adj:'Tính',adv:'Trạng',det:'Hạn định',pron:'Đại',prep:'Giới',conj:'Liên',int:'Thán',part:'Tiểu từ'};
function sentenceAnalysis(card){
  const parts=window.WORK_SYNTAX?.[card.id]?.parts;
  if(!parts?.length)return '';
  const blocks=parts.map(({role,note,words},i)=>{
    const id='a1-note-'+i,title=SYNTAX_ROLES[role]||SYNTAX_ROLES.X;
    const tokens=words.map(({w,pos,ipa})=>`<span class="a1-token" data-pos="${esc(pos)}">
      <small>${esc(ipa)}</small><b lang="en">${esc(w)}</b><span>${esc(SYNTAX_POS[pos]||pos)}</span>
    </span>`).join('');
    return `<div class="a1-part" data-role="${esc(role)}">
      <button type="button" aria-describedby="${esc(id)}">${tokens}</button>
      <div id="${esc(id)}" class="a1-note" role="tooltip" hidden><div><strong>${esc(title)}</strong>${esc(note)}</div></div>
    </div>`;
  }).join('');
  return `<section class="a1-analysis" aria-label="Phân tích câu">
    <div class="a1-line">${blocks}</div><p>${esc(card.vi)}</p>
  </section>`;
}

function closeSyntaxNote(){
  const note=document.querySelector('.a1-note:not([hidden])');
  if(note)note.hidden=true;
}
function bindSyntaxNotes(){
  const line=document.querySelector('.a1-line');
  for(const part of line.children){
    const button=part.querySelector('button'),note=part.querySelector('.a1-note');
    function open(){
      closeSyntaxNote();
      note.hidden=false;
      const center=button.offsetLeft+button.offsetWidth/2;
      const left=Math.max(0,Math.min(center-note.offsetWidth/2,line.clientWidth-note.offsetWidth));
      note.style.left=left+'px';
      note.style.setProperty('--pointer',center-left+'px');
      const above=button.getBoundingClientRect().top-$('main').getBoundingClientRect().top>=note.offsetHeight;
      note.classList.toggle('below',!above);
      note.style.top=(button.offsetTop+(above?-note.offsetHeight:button.offsetHeight))+'px';
    }
    part.onpointerenter=e=>{if(e.pointerType==='mouse')open()};
    part.onpointerleave=e=>{if(e.pointerType==='mouse'&&document.activeElement!==button)note.hidden=true};
    button.onfocus=button.onclick=open;
    button.onblur=()=>{note.hidden=true};
  }
}
if(GUIDED){
  document.documentElement.classList.add('guided');
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSyntaxNote()});
  document.addEventListener('pointerdown',e=>{if(!e.target.closest('.a1-part'))closeSyntaxNote()});
  window.addEventListener('resize',closeSyntaxNote);
}

// S.ask: 'vi' = hiện câu tiếng Việt, 'listen' = ẩn đi chỉ nghe, 'both' = hiện và nghe.
// Hai chế độ có nghe tự đọc câu tiếng Anh một lần khi sang câu mới.
// Chỉ sửa đúng phần câu hỏi, không dựng lại thẻ, để không mất chữ đang gõ.
const isListening=()=>S.ask==='listen'&&canSpeak;
function paintQuestion(){
  const c=cur(),vi=$('wTop').querySelector('.vi'),row=$('wBot').querySelector('.peek'),on=isListening();
  if(vi){
    const hide=on&&!hints.show&&(phase==='ask'||isGuidedWrite());
    vi.textContent=hide?'🎧 Nghe và viết lại câu':c.vi;
  }
  if(row){
    row.hidden=!on;
    row.querySelector('[data-act="show"]').textContent=hints.show?'Ẩn câu hỏi':'Hiện câu hỏi';
  }
  if(S.ask!=='vi'&&phase==='ask'&&!hints.played){hints.played=true;speak(c.en)}
}

// Ô nhập được giữ nguyên qua các bước, để Enter liên tục được và bàn phím điện thoại không đóng mở
function renderWrite(){
  const c=cur();
  if(!$('ans'))$('view').innerHTML=`<div class="card"><div id="wTop"></div><div class="form"><input class="ans" id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="main" data-act="check" id="go"></button></div><p class="small" id="tip" role="status" style="margin-top:6px" hidden></p><div id="wBot"></div><p class="small keys">Enter: kiểm tra, Enter lần nữa: câu tiếp. Đúng tự vào Đã thuộc, sai tự vào Chưa thuộc.</p></div>`;
  const a=$('ans'),had=document.activeElement===a;
  const guided=isGuidedWrite(),fixing=guided&&phase==='fix';
  if(guided){
    const done=phase==='done';
    $('view').querySelector('.form').hidden=done;
    $('view').querySelector('.keys').textContent=done?'Nhấn Enter để đổi câu':'Nhấn Enter để kiểm tra. Đúng ngay 3 lần liên tiếp mà không dùng gợi ý để được tính là đã thuộc.';
  }
  let h=`${meta(c)}<p class="vi">${esc(c.vi)}</p>`,b;
  tip(guided&&hints.restart?restartTip:'');
  if(phase==='ask'){
    if(hints.mask||hints.ipa)h+=`<div class="hint">${hints.mask?`<span class="mask">${esc(mask(c.en))}</span>`:''}${hints.ipa?`<span class="ipa">${esc(c.ipa)}</span>`:''}</div>`;
    b=`<div class="row acts"><button data-act="mask">Gợi ý</button><button data-act="ipa">IPA</button>${canSpeak?sayBtn:''}<button data-act="giveup">Không nhớ</button><span class="peek"><button data-act="show"></button></span></div>`;
    a.value=typed;
  }else if(fixing){
    h+=guidedCorrection(hints.target);
    b=`<div class="row acts">${canSpeak?sayBtn:''}<span class="peek"><button data-act="show"></button></span></div>`;
    a.value=typed;
  }else if(guided){
    const t=result.c,analysis=sentenceAnalysis(t),canReset=stOf(c.id)!=='learning';
    if(analysis)h=meta(c);
    const fallback=analysis?'':`<p class="en" lang="en">${esc(t.en)}</p><p class="ipa">${esc(t.ipa)}</p>`;
    const other=t!==c?`<p class="small">Cách nói khác cùng nghĩa: <b lang="en">${esc(c.en)}</b> <span class="ipa">${esc(c.ipa)}</span></p>`:'';
    if(fallback||other)h+=`<div class="fb ok" role="status">${fallback}${other}</div>`;
    h+=analysis;
    b=`<div class="row acts">${canSpeak?sayBtn:''}${canReset?'<button data-act="learning">Vẫn chưa thuộc</button>':''}<button class="main" data-act="next">Tiếp</button></div>${why(t)}`;
    a.value='';
  }else{
    const t=result&&result.c||c,r=result?result.r:'bad',d=compare(typed,t.en);
    const head=r==='ok'?'Đúng rồi':r==='near'?'Gần đúng, chú ý chỗ gạch chân':typed?'Chưa đúng':'Câu mẫu';
    h+=`<div class="fb ${r}" role="status"><strong>${head}${phase==='done'&&hints.used?' (có dùng gợi ý)':''}</strong><p class="en" lang="en">${r==='ok'||!typed?esc(t.en):d.en}</p><p class="ipa">${esc(t.ipa)}</p>${r!=='ok'&&typed?`<p class="you">Bạn viết: ${d.you}</p>`:''}${t!==c?`<p class="small" style="margin-top:6px">Cách nói khác cùng nghĩa: <b>${esc(c.en)}</b> <span class="ipa">${esc(c.ipa)}</span></p>`:''}</div>`;
    const k=stOf(c.id)==='known';
    b=`<div class="row acts">${canSpeak?sayBtn:''}${phase==='fix'?(typed?'<button data-act="accept">Tính là đúng</button>':''):`<button data-act="${k?'learning':'known'}">${k?'Vẫn chưa thuộc':'Đã thuộc'}</button>`}</div>${why(t)}`;
    a.value='';
  }
  $('wTop').innerHTML=h;$('wBot').innerHTML=b;paintQuestion();
  if(guided&&$('wTop').querySelector('.a1-line'))bindSyntaxNotes();
  if(guided&&phase==='done')return $('wBot').querySelector('[data-act="next"]').focus({preventScroll:true});
  const [label,go]=phase==='ask'?['Viết câu tiếng Anh','Kiểm tra']:phase==='fix'?['Gõ lại câu đúng',fixing?'Kiểm tra':'Tiếp']:['Enter để qua câu','Tiếp'];
  a.placeholder=label;a.setAttribute('aria-label',label);a.enterKeyHint=phase==='ask'||fixing?'done':'next';$('go').textContent=go;
  // điện thoại: chỉ tự mở bàn phím khi sang câu mới, không che mất đáp án
  if(had||!COARSE||phase==='ask'||fixing)a.focus({preventScroll:true});
}
function renderFlash(){
  const c=cur(),en=`<b lang="en">${esc(c.en)}</b><span class="ipa">${esc(c.ipa)}</span>`,vi=`<b>${esc(c.vi)}</b>`;
  const [a,b]=S.front==='vi'?[vi,en]:[en,vi];
  $('view').innerHTML=`<div class="card">${meta(c)}<button class="flash" data-act="flip"><span class="ti" aria-hidden="true">${themeIcon()}</span>${flipped?b+`<span class="small">${S.front==='vi'?esc(c.vi):esc(c.en)}</span>`:a+'<span class="small">Tự nói ra rồi bấm để lật thẻ</span>'}</button>
  <div class="row two">${navBtns()}</div>${canSpeak?'<div class="row acts">'+sayBtn+'</div>':''}
  ${flipped?why(c):''}<p class="small keys">Phím cách: lật thẻ · 1 hoặc ←: Back · 2 hoặc →: Next</p></div>`;
}
function renderEnd(){
  const ids=Object.keys(score).map(Number),miss=ids.filter(i=>!score[i]);
  let h='<div class="card"><span class="ti big" aria-hidden="true">'+themeIcon()+'</span><h2>Xong một lượt</h2>';
  if(ids.length)h+=`<p class="sum">${ids.length-miss.length}/${ids.length}</p><p class="small">câu viết đúng ngay lần đầu</p>`;
  h+=`<div class="row"><button class="main grow" data-act="new">Lượt mới</button>${miss.length?`<button class="grow" data-act="retry">Luyện lại ${miss.length} câu sai</button>`:''}</div>`;
  if(miss.length)h+=`<ul class="miss">${miss.map(i=>{const c=byId(i);return `<li><b lang="en">${esc(c.en)}</b> <span class="ipa">${esc(c.ipa)}</span><br><span class="small">${esc(c.vi)}</span></li>`}).join('')}</ul>`;
  $('view').innerHTML=h+'</div>';
}
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase();
const svg=p=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const tgHtml=id=>svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>')+`<span>${stOf(id)==='known'?'Đã thuộc':'Đánh dấu thuộc'}</span>`;
const isPausedWrite=id=>GUIDED&&pausedWrite!==null&&id===pausedWrite.Q[pausedWrite.pos];
function listToggle(c){
  if(isPausedWrite(c.id)){
    const lock=svg('<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>');
    return `<button class="tg" data-tg="${c.id}" aria-disabled="true" aria-label="Chờ sửa ở tab Viết: ${esc(c.en)}">${lock}<span>Chờ sửa</span></button>`;
  }
  return `<button class="tg" aria-label="Đã thuộc: ${esc(c.en)}" data-tg="${c.id}" aria-pressed="${stOf(c.id)==='known'}">${tgHtml(c.id)}</button>`;
}
function listBadge(id){
  const label=stOf(id)==='new'?'':badge(id);
  return isPausedWrite(id)?label+' <span id="pausedTip" role="status"></span>':label;
}
function renderList(){
  const q=fold($('search').value.trim()),f=GROUPS[$('listGroup').value][1];
  const list=CARDS.filter(c=>f(stOf(c.id))&&(!q||fold(c.en+' '+c.vi).includes(q)));
  $('view').innerHTML=`<p class="small" style="margin-bottom:8px">${list.length} câu</p>`+(list.length?`<div class="card" style="padding-block:4px">${list.map(c=>`<div class="item"><span class="n">${c.id}</span><div><b lang="en">${esc(c.en)}</b><div class="ipa">${esc(c.ipa)}</div><div class="v">${esc(c.vi)} <span data-st="${c.id}">${listBadge(c.id)}</span></div><details data-why="${c.id}"><summary>Cụm từ và giải thích</summary></details></div><div class="act">${canSpeak?`<button data-say="${c.id}" aria-label="Nghe: ${esc(c.en)}">${svg('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>')}</button>`:''}${listToggle(c)}</div></div>`).join('')}</div>`:'<div class="card">Không tìm thấy câu nào.</div>');
}

const ACT={
  check,next,prev,new(){setTheme(true);startRound()},
  giveup(){typed='';result=null;finish(false)},
  accept:acceptMine,
  mask(){typed=$('ans').value;hints.used=true;hints.mask=!hints.mask;render()},
  ipa(){typed=$('ans').value;hints.used=true;hints.ipa=!hints.ipa;render()},
  say(){const c=S.tab==='write'&&result&&result.c||cur();speak(c.en);const a=$('ans');if(a&&!COARSE)a.focus()},
  show(){hints.show=!hints.show;paintQuestion()},
  learning:()=>setMark('learning'),known:()=>setMark('known'),
  flip(){flipped=!flipped;render();const f=document.querySelector('.flash');if(f)f.focus({preventScroll:true})},
  retry(){setTheme(true);startRound(shuffle(Object.keys(score).map(Number).filter(i=>!score[i])))},
  all(){S.group='all';$('group').value='all';changeRoundOptions()},
};
// bấm nút không làm mất con trỏ ở ô nhập
$('view').addEventListener('mousedown',e=>{if($('ans')&&e.target.closest('button'))e.preventDefault()});
$('view').addEventListener('beforeinput',e=>{if(e.target.id==='ans'&&phase==='done')e.preventDefault()});
$('gear').onclick=()=>{const o=$('roundOpts').classList.toggle('open');$('gear').setAttribute('aria-expanded',o)};
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.act)ACT[d.act]();
  else if(d.tab)changeTab(d.tab);
  else if(d.say)speak(byId(+d.say).en);
  else if(d.tg){
    const id=+d.tg;
    if(isPausedWrite(id)){
      $('pausedTip').textContent='Câu này đang chờ sửa ở tab Viết.';
      return;
    }
    mark(id,stOf(id)==='known'?'learning':'known');
    b.setAttribute('aria-pressed',stOf(id)==='known');
    b.innerHTML=tgHtml(id);
    document.querySelector(`[data-st="${id}"]`).innerHTML=listBadge(id);
  }
});
// danh sách: chỉ dựng phần giải thích khi mở ra
$('view').addEventListener('toggle',e=>{const d=e.target;if(d.open&&d.dataset.why&&!d.querySelector('.why'))d.insertAdjacentHTML('beforeend',why(byId(+d.dataset.why)))},true);
document.addEventListener('keydown',e=>{
  if(e.isComposing||e.ctrlKey||e.metaKey||e.altKey)return;
  if(isGuidedWrite()&&phase==='done'){
    const onNext=e.target.dataset.act==='next';
    if(e.key==='Enter'){
      if(e.repeat&&onNext)e.preventDefault();
      if(!e.repeat&&!e.target.closest('button,select')){e.preventDefault();next()}
      return;
    }
    if(onNext&&(e.key==='1'||e.key==='2')){e.preventDefault();setMark(e.key==='2'?'known':'learning');return}
  }
  if(e.target.id==='ans'){if(e.key==='Enter'){e.preventDefault();if(!e.repeat)check()}else if(phase==='done'&&(e.key==='1'||e.key==='2')){e.preventDefault();setMark(e.key==='2'?'known':'learning')}return}
  if(S.tab==='list'||/^(INPUT|SELECT)$/.test(e.target.tagName)||pos>=Q.length)return;
  if(S.tab!=='flash')return;
  const act=e.key==='1'?'prev':e.key==='2'?'next':e.key===' '&&(e.target===document.body||e.target.dataset.act==='flip')?'flip':e.key==='ArrowLeft'?'prev':e.key==='ArrowRight'?'next':'';
  if(act){e.preventDefault();ACT[act]()}
});
const opt=k=>`<option value="${k}">${GROUPS[k][0]}</option>`;
$('group').innerHTML=Object.keys(GROUPS).map(opt).join('');
$('listGroup').innerHTML=['all','new','learning',...(GUIDED?['k1','k2']:[]),'known'].map(opt).join('');
$('group').value=S.group;$('size').value=S.size;$('order').value=S.order;
if($('size').selectedIndex<0)$('size').value=S.size=20;
if($('order').selectedIndex<0)$('order').value=S.order='random';
$('theme').innerHTML='<option value="0">Ngẫu nhiên mỗi lượt</option>'+THEMES.map(([i,n],k)=>`<option value="${k+1}">${i} ${n}</option>`).join('');
$('theme').value=T.pick;
$('theme').onchange=e=>{T.pick=+e.target.value;setTheme();document.querySelectorAll('.ti').forEach(x=>x.textContent=themeIcon())};
$('group').onchange=e=>{S.group=e.target.value;changeRoundOptions()};
$('size').onchange=e=>{S.size=+e.target.value;changeRoundOptions()};
$('order').onchange=e=>{S.order=e.target.value;changeRoundOptions()};
$('voice').value=S.voice?'1':'0';$('front').value=S.front==='en'?'en':'vi';
$('listen').value=S.ask;
if($('listen').selectedIndex<0)$('listen').value=S.ask='vi';
$('listen').onchange=e=>{S.ask=e.target.value;save();if($('ans')&&pos<Q.length)paintQuestion()};
$('voice').onchange=e=>{S.voice=e.target.value==='1';save()};
$('front').onchange=e=>{S.front=e.target.value;save();flipped=false;render()};
$('search').oninput=$('listGroup').onchange=()=>renderList();
if(window.top!==window)document.documentElement.classList.add('embed');
startRound();
