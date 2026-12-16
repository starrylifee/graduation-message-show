
{
const $=s=>document.querySelector(s);
const R=(a,b)=>a+Math.random()*(b-a);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>crypto.randomUUID();
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- 데이터 ---------- */
const KEY='grad-studio-v1';
const DEF={title:'졸업을 축하합니다',sub:'서로에게 남기는 이야기',end:'고마웠어, 그리고 잘 가',density:4,styles:['sunset'],mix:false,per:8,gap:2.5,dur:5,shuffle:true,loop:true,v:2,hold:true,fs:true};
const sensitive=t=>/(?:^|\s)(?:김|이|박|최|정|강|조|윤|한|신|서|오|권|장|임|송|유|홍|전|안|황|고|배|남|문|양|손|차|백|허|주|노|심|하|진|류|성|민|나|지|엄|신)[가-힣]{2}(?:에게|학생|군|양|님|아[!,~]|야[!,~]|\s+(?:졸업|축하|화이팅|사랑|고마|파이팅))|(?:01[016789]|0[2-6]\d?)[ .-]?\d{3,4}[ .-]?\d{4}|[\w.+-]+@[\w.-]+\.\w+|\d{6}[ -]?[1-4]\d{6}|(?:이름|성명|학번|전화번호|연락처)\s*[:：=]|[가-힣]{2,4}(?:에게|아|야)(?:\s*[,!~]|$)|(?:^|\s)[김이박최정강조윤장임한오서신권황안송전홍고문손양류유남심허배백노하곽성차주우구민진지엄채원천방공현함변염여추도소석선설마길연위표명기반라왕금옥육인맹제모탁국어은편용][가-힣]{2}(?:\s*(?:학생|올림|드림|보냄|입니다)|$)/i.test(String(t).replace(/(?:^|\s)(고마워|사랑해|잘지내|보고파|행복해|기억해|응원해|소중해|좋았어|웃었어|우리반|친구야|축하해|반가워|잘가요|행운을)$/g,' '));
function normalize(d){
 const set={...DEF};
 for(const k in DEF){
 const v=d?.set?.[k];if(typeof v!==typeof DEF[k])continue;
 if(k==='styles'){const allowed=['sunset','burst','balloon','chat','spot','chalk','postit','plane','star','credits','letter'];const keys=Array.isArray(v)?v.filter(x=>allowed.includes(x)):[];if(keys.length)set.styles=[...new Set(keys)];continue}
 if(typeof v==='string'&&(sensitive(v)||v.length>100))continue;
 set[k]=v;
 }
 if(![2,3,4,5].includes(set.density))set.density=4;
 set.gap=Math.min(20,Math.max(.5,set.gap));set.dur=Math.min(20,Math.max(2,set.dur));set.per=Math.min(99,Math.max(2,Math.round(set.per)));
 const msgs=[];
 for(const m of (Array.isArray(d?.msgs)?d.msgs:[]).slice(0,1000)){
 const text=String(m?.text||'').split(/[|\t]/)[0].trim();
 if(m?.s&&!SAMPLE.includes(text))continue;
 if(!text||sensitive(text)||text.length>300)continue;
 msgs.push({id:uid(),text,ok:m.ok===true,...(m.s?{s:1}:{})});
 }
 return {set,msgs};
}
function addRows(rows,src){
 rows=rows.filter(r=>r&&r.some(c=>clean(c)));
 if(!rows.length){toast('문구가 없어요.');return 0}
 const h=rows[0].map(clean);
 const col=h.findIndex(v=>/^(?:문구|내용|메시지|한마디|message|text)$/i.test(v));
 if(col<0&&rows.some(row=>row.length>1))return toast('여러 열을 불러올 때는 익명 글 열의 제목을 문구로 지정해 주세요.');
 if(col<0&&h.some(v=>/^(?:이름|성명|보낸 사람|학번|작성자|name|from|연락처|이메일)$/i.test(v)))return toast('문구 열에 ‘문구’라는 제목을 넣어 주세요.');
 let n=0,skip=0;
 for(const row of rows.slice(col<0?0:1)){
 const text=clean(row[Math.max(0,col)]).split('|')[0].trim();
 if(!text||sensitive(text)||text.length>300||D.msgs.length>=1000){skip++;continue}
 D.msgs.push({id:uid(),text,ok:false});n++;
 }
 save();renderList();toast(n+'개 승인 대기'+(skip?' · 개인정보 의심 또는 길이 제한 등으로 '+skip+'개 제외':''));
 return n;
}

const SAMPLE=[
 "졸업을 진심으로 축하해!",
 "우리의 다음 장도 함께 응원하자.",
 "함께 웃던 날들을 오래 간직할게.",
 "네가 건넨 다정한 말 한마디가 큰 힘이 됐어.",
 "새로운 교실에서도 즐거운 추억 많이 만들자.",
 "우리의 내일에 반가운 만남이 가득하길!",
 "같이 걸어온 길이 참 따뜻했어.",
 "친구가 되어 줘서 고마워.",
 "우리의 첫 등교와 오늘을 오래 기억할게.",
 "새로운 시작을 마음껏 즐기길 바라.",
 "너의 속도로 한 걸음씩 나아가길!",
 "매일 나누던 아침 인사가 참 반가웠어.",
 "우리 함께 부르던 노래가 떠올라.",
 "서로를 기다려 주던 마음을 기억할게.",
 "교실 가득 울리던 웃음소리가 벌써 그리워.",
 "다음에 만나면 활짝 웃으며 인사하자.",
 "배움의 즐거움을 알려 주셔서 감사합니다.",
 "모두의 꿈이 조금씩 자라기를 응원해.",
 "함께해서 평범한 하루도 특별했어.",
 "운동장에 남긴 웃음만큼 신나는 날들이 기다릴 거야.",
 "쉬는 시간에 나눈 이야기들이 오래 기억날 것 같아.",
 "다정하게 내 이야기를 들어 줘서 고마워.",
 "계절이 바뀌어도 서로를 응원하자.",
 "우리 앞에 펼쳐질 새로운 풍경이 기대돼.",
 "따뜻하게 맞아 주셔서 감사합니다.",
 "좋아하는 일을 만나 마음껏 펼치길!",
 "작은 도전에도 큰 박수를 보내 줄게.",
 "우리의 우정을 오래오래 간직하자.",
 "새로운 곳에서도 마음 편히 웃는 날이 많길 바라.",
 "좋은 추억을 선물해 줘서 고마워.",
 "함께 읽고 배우던 시간이 참 즐거웠어.",
 "어디에 있든 건강하고 행복하자.",
 "새 학기에도 좋은 친구들을 만나길!",
 "같이 꿈꾸던 시간이 참 소중해.",
 "선생님, 따뜻한 가르침에 감사드립니다.",
 "우리 모두에게 힘찬 박수를 보내자!",
 "교정을 지나던 바람과 햇살까지 기억할게.",
 "서로의 생각을 나누며 한 뼘 더 자랐어.",
 "살며시 건넨 미소 하나가 오래 남아.",
 "함께한 모든 날에 고마움을 담아."
];
const sampleMsgs=()=>SAMPLE.map(text=>({id:uid(),text,ok:true,s:1}));
let D=null;
try{D=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!D||!Array.isArray(D.msgs))D={set:{},msgs:sampleMsgs()};
D=normalize(D);
if((D.set.v||0)<2){D.set.gap=DEF.gap;D.set.dur=DEF.dur;D.set.loop=true;D.set.v=2}
let saveT=0;
const cloud={epoch:0,doc:null,dirty:false,t:0,user:null,revision:0};
let push=()=>{},flushNow=()=>{};
const editing=new Set(), invalid=new Map();
let status='ready';
function locked(){return status!=='ready'||cloud.dirty||invalid.size>0||!!(cloud.user&&!cloud.doc)}
function syncReview(){
 const blocked=locked();
 $('#start').disabled=blocked;
 $('#okall').disabled=blocked;
 $('#retrySave').hidden=status!=='failed';
 $('#acst').classList.toggle('warn',status==='failed'||invalid.size>0);
 const msg=$('#saveNotice');
 msg.hidden=!invalid.size&&status!=='failed'&&status!=='slow';
 msg.textContent=status==='failed'?'저장 실패 · 이전 문구가 서버에 남아 있을 수 있어요. 다른 기기에서도 상영하지 말고 다시 저장해 주세요.':
    status==='slow'?'서버 확인 중 · 저장이 끝날 때까지 상영할 수 없어요.':
    invalid.size?'개인정보가 의심되거나 비어 있는 글은 저장하지 않아요. 해당 문구를 고치거나 삭제해 주세요.':'';
 for(const row of list.children){
   if(!row.dataset.id)continue;
   const id=row.dataset.id,box=row.querySelector('input'),label=row.querySelector('.chk span');
   box.disabled=blocked;
   label.textContent=invalid.has(id)?'수정 필요':editing.has(id)?
      (status==='failed'?'저장 실패':status==='editing'?'수정 중':'저장 중'):
      box.checked?'승인':'승인 대기';
 }
}
function state(next){
 status=next;
 if(next==='ready')editing.clear();
 const label=invalid.size&&next==='ready'?'수정 필요 · 입력 미저장':({
   editing:'수정 중 · 상영 제외',saving:'저장 중…',slow:'서버 확인 중…',failed:'저장 실패',
   ready:cloud.user?'내 상영관 · 저장됨':'체험 모드 · 이 기기에 저장'
 })[next];
 $('#acst').textContent=label;syncReview();est();
}
function saveLocal(){
 clearTimeout(saveT);
 if(cloud.user)return;
 try{localStorage.setItem(KEY,JSON.stringify(D));state('ready')}
 catch{state('failed')}
}
function save(edit=false){
 for(const ids of [editing,invalid])for(const id of ids.keys())if(!D.msgs.some(m=>m.id===id))ids.delete(id);
 if(cloud.user){push(edit);return}
 clearTimeout(saveT);
 if(edit){state('editing');saveT=setTimeout(saveLocal,350)}
 else saveLocal();
}
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),2200)};

/* ---------- 무대 ---------- */
const wrap=$('#wrap'),stage=$('#stage'),layer=$('#layer'),deco=$('#deco'),cv=$('#fx'),cx=cv.getContext('2d'),ttl=$('#title'),veilEl=$('#veil');
function fit(){const s=Math.min(wrap.clientWidth/1920,wrap.clientHeight/1080);stage.style.transform=`translate(-50%,-50%) scale(${s})`}
const ro=new ResizeObserver(fit);ro.observe(wrap);

function div(cls,parent,text){const e=document.createElement('div');if(cls)e.className=cls;if(text!=null)e.textContent=text;(parent||layer).append(e);return e}
/* ---------- 파티클 ---------- */
let parts=[],amb=[],ambType=null;
function boom(x,y,cols){
  for(let i=0;i<160;i++){const a=R(0,6.283),s=R(120,520)*(Math.random()<.25?.45:1);parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:R(1.2,2.2),m:0,c:pick([cols[0],cols[0],cols[2],cols[1]]),r:R(1,2.4),g:160,d:.97,glow:1,tw:Math.random()<.3?1:0})}

}
function spark(x,y,c,o){parts.push({x,y,vx:R(-30,30),vy:R(10,70),l:R(.3,.7),m:0,c,r:R(1.2,2.6),g:0,d:.94,glow:1,...o})}
function sparkle(x,y,cols,n=50){for(let i=0;i<n;i++){const a=R(0,6.283),s=R(30,240);parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:R(.8,1.8),m:0,c:pick(cols),r:R(1.2,3),g:40,d:.95,glow:1,tw:1})}}
function confetti(n=280){const cs=['#ff5d8f','#ffc93c','#4fc3f7','#7bd389','#b388ff','#ffffff','#ff8a3d'];for(let i=0;i<n;i++)parts.push({cf:1,x:R(0,1920),y:R(-900,-20),vx:R(-60,60),vy:R(140,300),l:R(6,9),m:0,c:pick(cs),w:R(14,24),h:R(8,14),rot:R(0,6.28),vr:R(-6,6),g:0,d:1})}
function setAmb(t){
  ambType=t;amb=[];
  if(t==='stars'){const n=stage.dataset.s==='star'?300:150;for(let i=0;i<n;i++)amb.push({x:R(0,1920),y:R(0,stage.dataset.s==='star'?960:1080),r:Math.random()<.08?R(1.6,2.6):R(.5,1.5),ph:R(0,6.28),sp:R(.6,2.4)})}
  if(t==='motes'||t==='dust'){for(let i=0;i<(t==='dust'?45:70);i++)amb.push({x:R(0,1920),y:R(0,1080),vx:R(-8,8),vy:t==='dust'?R(4,16):R(-10,6),r:R(.8,2.6),ph:R(0,6.28)})}
}
let fxT=0;
function drawFx(dt){
  fxT+=dt;
  cx.clearRect(0,0,1920,1080);
  if(ambType==='stars'){cx.fillStyle='#fff';for(const s of amb){cx.globalAlpha=.25+.75*Math.abs(Math.sin(s.ph+fxT*s.sp));cx.beginPath();cx.arc(s.x,s.y,s.r,0,6.283);cx.fill()}}
  else if(ambType){
    const spotS=ambType==='motes'&&stage.dataset.s==='spot';
    cx.fillStyle=ambType==='dust'?'#fff':'#ffe7c2';
    for(const p of amb){p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.y>1090)p.y=-10;if(p.y<-10)p.y=1090;if(p.x<-10)p.x=1930;if(p.x>1930)p.x=-10;
      let a=(ambType==='dust'?.18:.4)*(.5+.5*Math.sin(p.ph+fxT));
      if(spotS){const half=140+(p.y+80)/1200*720;a*=Math.max(0,1-Math.abs(p.x-960)/half)*1.6}
      cx.globalAlpha=a;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.fill()}
  }
  cx.globalAlpha=1;
  for(const p of parts){
    p.m+=dt;const a=Math.max(0,1-p.m/p.l);
    if(p.ring){cx.globalCompositeOperation='lighter';cx.globalAlpha=a*.7;cx.strokeStyle=p.c;cx.lineWidth=4*a;cx.beginPath();cx.arc(p.x,p.y,40+(1-a)*170,0,6.283);cx.stroke();continue}
    const f=Math.pow(p.d,dt*60);p.vx*=f;p.vy*=f;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
    if(p.cf){p.rot+=p.vr*dt;cx.globalCompositeOperation='source-over';cx.globalAlpha=Math.min(1,a*3);cx.fillStyle=p.c;cx.save();cx.translate(p.x+Math.sin(p.m*3+p.rot)*14,p.y);cx.rotate(p.rot);cx.scale(1,Math.cos(p.m*5+p.rot));cx.fillRect(-p.w/2,-p.h/2,p.w,p.h);cx.restore();continue}
    cx.globalCompositeOperation=p.glow?'lighter':'source-over';
    cx.globalAlpha=p.tw?a*(.5+.5*Math.sin(p.m*30)):a;cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.r*(.4+.6*a),0,6.283);cx.fill();
  }
  cx.globalCompositeOperation='source-over';cx.globalAlpha=1;
  parts=parts.filter(p=>p.m<p.l&&p.y<1300);
}

/* ---------- 스타일 10가지 ---------- */
const FIRE=[['#ffd89a','#fff3dc','#f5b86b','255,216,154'],['#ffb3c7','#ffe6ee','#ffffff','255,179,199'],['#a9dcff','#e6f5ff','#ffffff','169,220,255'],['#d6c4ff','#f1eaff','#ffffff','214,196,255']];
const fromTxt=()=> '익명';
function fsz(t,base){const n=[...t].length;const k=n<16?1.1:n<30?1:n<50?.9:n<80?.8:n<120?.7:n<180?.62:.55;return Math.round(base*k*.62)}
function mkCard(cls,m,base,parent){const r=div('card '+cls,parent);const b=div('box',r);const tx=div('tx',b,m.text);tx.style.fontSize=fsz(m.text,base)+'px';div('fr',b,fromTxt(m));return{r,b,tx}}
function place(r,x,y,w,h){r.style.left=(x-w/2)+'px';r.style.top=(y-h/2)+'px'}
function spot(w,h,pad=70){
  let best=[960,540],bs=-Infinity;
  for(let k=0;k<90;k++){
    const x=w>1920-2*pad?960:R(w/2+pad,1920-w/2-pad),y=h>1080-2*pad?540:R(h/2+pad,1080-h/2-pad);
    let s=1e9;for(const c of cards)if(c.w&&!c.out&&!c.retiring){const dx=Math.abs(x-c.x)-(w+c.w)/2,dy=Math.abs(y-c.y)-(h+c.h)/2;s=Math.min(s,Math.max(dx,dy))}
    if(s>65&&Math.random()<.21)return [x,y];if(s>bs){bs=s;best=[x,y]}
  }
  return best;
}
const clock=()=>{const d=new Date();const h=d.getHours();return `${h<12?'오전':'오후'} ${(h%12)||12}:${String(d.getMinutes()).padStart(2,'0')}`};

const BAL=['#f3a6b6','#f6c48e','#9cc3ea','#b9a7e6','#9fd3bf','#f2d58b'];
const AV=['#d98aa0','#e0a878','#7fa6d6','#a597d8','#7fbfa6','#c9a27a','#8c99a8'];
const POST=['#fbf3cf','#f9dfe3','#dcefe4','#dde8f6','#f4e6d4','#ebe2f4'];const TAPE=['#e9b7c3','#b8d4e6','#d9c9a3','#c7dcb8'];
const ENV=['#efe3d0','#ead9dc','#dbe4ea','#e4e6d6'];
let lanes=[];

function poem(m,t){
 const r=div('card verse'),b=div('box',r,m.text);
 r.style.width='max-content';r.style.maxWidth='645px';r.style.setProperty('--delay','0s');
 let size=54;do{r.style.fontSize=size+'px';size-=2}while(r.offsetHeight>300&&size>=18);
 const w=r.offsetWidth,h=r.offsetHeight,[x,y]=spot(w,h,90);
 r.style.left=x+'px';r.style.top=y+'px';add({el:r,born:t,die:Infinity,x,y,w,h});
}
const S={
 sunset:{name:'노을 진 교실',amb:'motes',spawn:poem},
 burst:{name:'폭죽',desc:'밤하늘에 터지며 등장',amb:'stars',
  spawn(m,t){
   const {r}=mkCard('c-burst',m,60);const w=r.offsetWidth,h=r.offsetHeight;const [x,y]=spot(w,h);place(r,x,y,w,h);r.style.setProperty('--r',R(-3.5,3.5).toFixed(1)+'deg');
   const col=pick(FIRE);r.style.setProperty('--g',col[3]);
   add({el:r,x,y,w,h,born:t,die:t+700+D.set.dur*1000,upd(c,lt){
     if(c.on)return;const p=Math.min(1,lt/480);const ry=1100+(y-1100)*(1-(1-p)**2.2);
     spark(x+Math.sin(p*14)*3,ry,col[1]);spark(x,ry,col[0]);
     if(p>=1){c.on=1;r.classList.add('on');boom(x,y,col)}
   }});
  }},
 balloon:{name:'풍선',desc:'하늘로 둥실 떠오름',amb:null,
  enter(){for(let i=0;i<6;i++){const c=div('cloud',deco);const w=R(220,420);c.style.cssText=`width:${w}px;height:${w*.32}px;top:${R(40,760)}px;animation-duration:${R(90,160)}s;animation-delay:-${R(0,150)}s;opacity:${R(.5,.9)}`}lanes=[]},
  spawn(m,t){
   const r=div('card c-bal');const bl=div('bl',r);const col=pick(BAL);r.style.setProperty('--b',col);div('st',r);
   const b=div('box',r);div('tx',b,m.text).style.fontSize=fsz(m.text,44)+'px';div('fr',b,fromTxt(m));
   const w=r.offsetWidth,h=r.offsetHeight;
   const cand=[];for(let i=0;i<9;i++){const lx=260+i*175;if(!lanes.some(v=>Math.abs(v-lx)<380))cand.push(lx)}
   const x=Math.min(1920-w/2-30,Math.max(w/2+30,cand.length?pick(cand):R(400,1520)));lanes.push(x);if(lanes.length>2)lanes.shift();
   const T=Math.max(D.set.dur+2,per()*density())*1000,ph=R(0,6);
   const c=add({el:r,born:t,die:t+T,nofade:1,hold:1,x,w,h,upd(c,lt){const p=lt/T;const y=1100-p*(1100+h+60);r.style.transform=`translate(${x-w/2+Math.sin(lt/1100+ph)*28}px,${y}px) rotate(${Math.sin(lt/1400+ph)*3}deg)`;if(p>=1)c.hold=0}});
   c.upd(c,0);
  }},
 chat:{name:'단톡방',desc:'메시지가 하나씩 올라옴',amb:null,
  enter(){const h=div('ch-top',deco);div('',h).outerHTML='';const b=document.createElement('b');b.textContent=D.set.title;const s=document.createElement('span');s.textContent=`익명 문구 ${P?P.q.length:0}개`;const e=document.createElement('em');e.textContent='졸업 단톡방';h.append(b,s,e);this.list=div('ch-list',layer);div('ch-day',this.list,'오늘, 우리의 졸업식')},
  spawn(m,t){
   const me=Math.random()<.2;const list=this.list;
   flip(list,()=>{
    const row=div('row'+(me?' me':''),list);
    if(!me){const f=fromTxt(m);const av=div('av',row,/^\d/.test(f)?f.slice(0,2):[...f][0]);av.style.background=pick(AV)}
    const col=div('',row);if(!me)div('nm',col,fromTxt(m));const ln=div('ln',col);const bub=div('bub typing',ln);bub.innerHTML='<i></i><i></i><i></i>';div('tm',ln,clock());
    const c=add({el:row,born:t,die:Infinity,chat:1,upd(c,lt){if(!c.s&&lt>450){c.s=1;flip(list,()=>{bub.classList.remove('typing');bub.textContent=m.text;bub.style.fontSize=Math.max(22,fsz(m.text,46))+'px'})}}});
    const rows=cards.filter(k=>k.chat&&!k.out&&isFinite(k.die)===false);
    if(rows.length>6)rows[0].die=t+700;
   });
  }},
 spot:{name:'타자기',desc:'조명 아래 한 글자씩',amb:'motes',
  enter(){div('cone',deco);div('floor',deco)},
  spawn(m,t){

   const r=div('card c-spot');const tx=div('tx',r,'');tx.style.fontSize=fsz(m.text,92)+'px';div('fr',r,'— '+fromTxt(m));
   tx.textContent=m.text;const w=r.offsetWidth,h=r.offsetHeight,[x,y]=spot(w,h);place(r,x,y,w,h);tx.textContent='';
   const ch=[...m.text],per=Math.max(18,Math.min(55,2000/ch.length)),need=ch.length*per+1300;
   add({el:r,x,y,w,h,born:t,die:t+Math.max(D.set.dur*1000,need)+400,upd(c,lt){const n=Math.min(ch.length,Math.floor(lt/per));if(n!==c.n){c.n=n;tx.textContent=ch.slice(0,n).join('');if(n===ch.length)r.classList.add('done')}}});
   return need;
  },min:2.5},
 chalk:{name:'칠판',desc:'분필로 적어 내려감',amb:'dust',
  enter(){div('frame',deco);div('ledge',deco);[['#fff',80,'-4deg',70],['#ffd6e0',200,'3deg',60],['#fff3a6',300,'-2deg',54]].forEach(([c,l,a,w])=>{const s=div('stick',deco);s.style.cssText=`left:${l}px;width:${w}px;background:${c};--a:${a}`});div('erase',deco);const k=div('corner',deco,D.set.title);const sm=document.createElement('small');sm.textContent=D.set.sub;k.append(sm);this.slot=0},
  spawn(m,t){
   const r=div('card c-chalk');const tx=div('tx',r,'');tx.style.fontSize=fsz(m.text,104)+'px';div('ul',r);div('fr',r,'- '+fromTxt(m));r.style.setProperty('--r',R(-3,2).toFixed(1)+'deg');
   tx.textContent=m.text;const w=r.offsetWidth,h=r.offsetHeight;r.style.width=w+'px';tx.textContent='';
   const [x,y]=spot(w,h,125);place(r,x,y,w,h);
   const ch=[...m.text],per=Math.max(20,Math.min(55,1900/ch.length)),need=ch.length*per+500;
   add({el:r,x,y,w,h,born:t,die:t+Math.max(D.set.dur*1000,need)+D.set.gap*1000,upd(c,lt){const n=Math.min(ch.length,Math.floor(lt/per));if(n!==c.n){c.n=n;tx.textContent=ch.slice(0,n).join('');if(n===ch.length)r.classList.add('done')}}});
   return need;
  },min:2.2},
 postit:{name:'롤링페이퍼',desc:'포스트잇이 착착 붙음',amb:null,
  enter(){this.cells=Array.from({length:15},(_,i)=>({cx:210+(i%5)*375,cy:190+Math.floor(i/5)*350,c:null}));this.z=1},
  spawn(m,t){
   const cells=this.cells;let free=cells.filter(c=>!c.c||c.c.out||!cards.includes(c.c));
   let cell=free.length?pick(free):null;
   if(!cell){const old=cards.filter(c=>c.post&&!c.out).sort((a,b)=>a.born-b.born)[0];cell=cells.find(c=>c.c===old)||pick(cells);if(old)old.die=t+700}
   const {r}=mkCard('c-post',m,50);r.style.setProperty('--p',pick(POST));r.style.setProperty('--t',pick(TAPE));r.style.setProperty('--r',R(-3.5,3.5).toFixed(1)+'deg');r.style.zIndex=++this.z;
   const w=r.offsetWidth,h=r.offsetHeight;const x=Math.min(1920-w/2-40,Math.max(w/2+40,cell.cx+R(-30,30))),y=Math.min(1080-h/2-40,Math.max(h/2+40,cell.cy+R(-20,20)));place(r,x,y,w,h);
   cell.c=add({el:r,born:t,die:Infinity,post:1});
  }},
 plane:{name:'종이비행기',desc:'날아와서 쪽지로 펼쳐짐',amb:null,
  spawn(m,t){
   const {r}=mkCard('c-pl',m,52);const w=r.offsetWidth,h=r.offsetHeight;const [x,y]=spot(w,h);place(r,x,y,w,h);
   const pl=div('plane',r);pl.innerHTML='<svg viewBox="0 0 150 100"><path d="M2 46 148 4 60 62Z" fill="#fff"/><path d="M60 62 148 4 78 94Z" fill="#dbe7f6"/><path d="M60 62 66 96 78 94Z" fill="#b9cbe3"/><path d="M2 46 148 4" stroke="#9fb6d6" stroke-width="1.5" fill="none"/></svg>';
   const fromL=Math.random()<.5,sx=fromL?-180:2100,sy=R(45,1035),qx=R(240,1680),qy=R(40,1000),D0=3600,rl=x-w/2,rt=y-h/2;
   add({el:r,x,y,w,h,born:t,die:t+D0+D.set.dur*1000,upd(c,lt){
     if(c.on)return;let p=Math.min(1,lt/D0);const e=p*(1.35-.35*p);
     const bx=(1-e)**2*sx+2*(1-e)*e*qx+e*e*x,by=(1-e)**2*sy+2*(1-e)*e*qy+e*e*y;
     const dx=2*(1-e)*(qx-sx)+2*e*(x-qx),dy=2*(1-e)*(qy-sy)+2*e*(y-qy);
     let ang=Math.atan2(dy,dx);if(!fromL)ang+=Math.PI;
     pl.style.transform=`translate(${bx-rl-55}px,${by-rt-37}px) rotate(${ang}rad) scale(${fromL?1:-1},1) scale(${1-.35*e})`;
     if(Math.floor(lt/50)%2===0)parts.push({x:bx,y:by,vx:0,vy:0,l:1.6,m:0,c:'#7f9fc9',r:2.6,g:0,d:1});
     if(p>=1){c.on=1;pl.remove();r.classList.add('on');sparkle(x,y-h/2,['#7fb2ff','#ffd36e','#ff9ab5'],26)}
   }});
  }},
 star:{name:'별똥별',desc:'별이 떨어진 자리에 빛나는 글',amb:'stars',
  spawn(m,t){
   const r=div('card c-star');const tx=div('tx',r,m.text);tx.style.fontSize=fsz(m.text,64)+'px';div('fr',r,fromTxt(m));
   const w=r.offsetWidth,h=r.offsetHeight;const [x,y]=spot(w,h,90);place(r,x,y,w,h);
   const dir=Math.random()<.5?-1:1,sx=x+dir*R(600,900),sy=-80,D0=560;
   add({el:r,x,y,w,h,born:t,die:t+D0+D.set.dur*1000,upd(c,lt){
     if(c.on)return;const p=Math.min(1,lt/D0),e=p*p;const hx=sx+(x-sx)*e,hy=sy+(y-sy)*e;
     const px=c.px??hx,py=c.py??hy;for(let i=0;i<10;i++){const f=i/10;parts.push({x:px+(hx-px)*f,y:py+(hy-py)*f,vx:0,vy:0,l:R(.3,.6),m:0,c:i%3?'#c9d8ff':'#fff',r:R(.8,2),g:0,d:1,glow:1})}c.px=hx;c.py=hy;
     if(p>=1){c.on=1;r.classList.add('on');sparkle(x,y,['#fff','#ffe7a6','#bcd0ff'],70)}
   }});
  }},
 credits:{name:'커튼콜',amb:'motes',spawn:poem},
 letter:{name:'편지',desc:'봉투가 열리고 편지가 펼쳐짐',amb:'motes',
  spawn(m,t){

   const r=div('card c-let');r.style.setProperty('--e',pick(ENV));
   div('eb',r);const pp=div('pp',r);const tx=div('tx',pp,m.text);tx.style.fontSize=Math.round(fsz(m.text,60))+'px';div('fr',pp,'- '+fromTxt(m)+' 씀');
   div('ef',r);div('stamp',r,'졸업');div('fl',r);
   const w=560,h=340,[x,y]=spot(w,h,82);
   r.style.left=x+'px';r.style.top=y+'px';
   while(pp.scrollHeight>pp.clientHeight&&parseFloat(tx.style.fontSize)>14)tx.style.fontSize=(parseFloat(tx.style.fontSize)-1)+'px';
   const need=1900+Math.max(1500,[...m.text].length*55);
   add({el:r,x,y,w,h,born:t,die:t+Math.max(D.set.dur*1000+1800,need)});
   return need;
  },min:3.8}
};
const ORDER=Object.keys(S);

function flip(list,fn){
  const kids=[...list.children],before=kids.map(k=>k.getBoundingClientRect().top);
  fn();
  const sc=stage.getBoundingClientRect().height/1080||1;
  kids.forEach((k,i)=>{const d=(before[i]-k.getBoundingClientRect().top)/sc;if(Math.abs(d)>1&&k.animate)k.animate([{transform:`translateY(${d}px)`},{transform:'none'}],{duration:520,easing:'cubic-bezier(.2,.8,.2,1)'})});
}

function density(){return [2,3,4,5].includes(+D.set.density)?+D.set.density:4}
function mixed(){return D.set.mix&&stylesSel().length>1}
function batch(){return mixed()?Math.max(density(),Math.floor(+D.set.per||0)):Infinity}
function per(){return Math.max(D.set.gap,D.set.dur/density(),stylesSel().slice(0,D.set.mix?undefined:1).includes('plane')?4.2/density():0)}
function fillScene(t){
 if(!P.cnt){
   const rest=P.q.length-P.i;
   P.limit=Math.min(batch(),rest);
   if(rest===P.limit+1)P.limit++;
 }
 const cap=density(), duration=per()*1000;
 const live=cards.filter(c=>!c.out&&!c.retiring);
 if(live.length>=cap){
   const oldest=live[0];
   if(cur==='plane'&&oldest.on){oldest.die=t+3300;oldest.retiring=true}
   else {oldest.el.remove();cards.splice(cards.indexOf(oldest),1)}
 }
 const m=P.q[P.i++];P.cnt++;
 S[cur].spawn(m,t);
 const newest=cards.at(-1);
 if(newest&&cur!=='balloon')newest.die=Infinity;
 const last=P.i===P.q.length||P.cnt===P.limit;
 const settle=cur==='plane'?4200:cur==='letter'?1900:cur==='spot'||cur==='chalk'?2000:650;
 P.next=t+(last?Math.max(duration,D.set.dur*1000+settle):duration);
 if(P.i===P.q.length)P.endAt=P.next;
 hud();
}
function syncDensity(){
 document.querySelectorAll('[data-density]').forEach(e=>e.value=density());
 $('#per').min=density();
 $('#per').value=Math.max(density(),D.set.per);
 $('#pace').textContent='약 '+Number(per().toFixed(2))+'초마다 한 자리씩 바뀌어요.';
}
document.querySelectorAll('[data-density]').forEach(e=>e.onchange=()=>{
 D.set.density=Number(e.value);D.set.per=Math.max(density(),D.set.per);
 save();syncDensity();est();run(true);
});

/* ---------- 재생 엔진 ---------- */
let P=null,cards=[],cur='burst';
function add(c){cards.push(c);return c}
function applyStyle(k){
  cur=k;stage.dataset.s=k;deco.innerHTML='';layer.innerHTML='';cards=[];parts=[];
  setAmb(S[k].amb);S[k].enter&&S[k].enter();
}
function showTitle(t,s,end){ttl.querySelector('.t').textContent=t;ttl.querySelector('.s').textContent=s||'';ttl.querySelector('.k').textContent=(!end&&P&&P.hold)?'잠시 후 시작합니다':'';ttl.classList.toggle('end',!!end);ttl.classList.remove('on');void ttl.offsetWidth;ttl.classList.add('on')}
const hideTitle=()=>ttl.classList.remove('on');
const veil=on=>veilEl.classList.toggle('on',on);
const stylesSel=()=>{const s=D.set.styles.filter(k=>S[k]);return s.length?s:['burst']};
function msgsFor(preview){
  let q=D.msgs.filter(m=>m.ok&&m.text.trim());
  return q;
}
function run(preview){
  const q=msgsFor(preview);
 if(!q.length){
   if(preview){
     P=null;hideTitle();veil(false);stage.classList.remove('paused');applyStyle(stylesSel()[0]);
     $('#pvinfo').textContent='승인된 문구가 없어요';$('#position').textContent='0 / 0';
     $('#progress').value=0;$('#count').textContent='0개';
   }
   return false;
 }
  const st=D.set.mix?stylesSel():[stylesSel()[0]];
  P={preview,q:D.set.shuffle?shuf([...q]):[...q],i:0,t:0,next:0,paused:false,phase:preview?'run':'intro',st,si:0,cnt:0,endAt:Infinity,pend:null,hold:!preview&&D.set.hold};
  resetControls();stage.classList.remove('paused');hideTitle();veil(false);
  applyStyle(st[0]);
  if(!preview){showTitle(D.set.title,D.set.sub);P.next=P.hold?Infinity:3200}else P.next=400;
  hud();return true;
}
function step(){
  const t=P.t;
  for(const c of cards){c.upd&&c.upd(c,t-c.born,t);if(!c.out&&!c.nofade&&t>c.die-450){c.out=1;c.el.classList.add('out')}}
  cards=cards.filter(c=>{if(t>=c.die){c.el.remove();return false}return true});
  if(t<P.next)return;
  if(P.phase==='intro'){hideTitle();P.phase='run';P.next=t+600;return}
  if(P.phase==='switch'){applyStyle(P.pend);P.pend=null;veil(false);P.phase='run';P.next=t+700;return}
  if(P.phase==='end'){showTitle(D.set.end,D.set.title,true);confetti();P.phase='done';P.next=Infinity;return}
  if(P.phase!=='run')return;
  if(P.i>=P.q.length){
    if(t>=P.endAt&&!cards.some(c=>c.hold)){
      if(P.preview||D.set.loop){P.i=0;P.cnt=0;P.si=(P.si+1)%P.st.length;applyStyle(P.st[P.si]);if(D.set.shuffle)shuf(P.q);P.endAt=Infinity;P.next=t+600;return}
      for(const c of cards){c.die=Math.min(c.die,t+900);c.hold=0}
      P.phase='end';P.next=t+1500;
    }else P.next=t+200;
    return;
  }
  if(P.st.length>1&&P.cnt>=P.limit){
    P.si=(P.si+1)%P.st.length;P.cnt=0;P.pend=P.st[P.si];
    for(const c of cards){c.die=Math.min(c.die,t+500);c.hold=0}
    veil(true);P.phase='switch';P.next=t+700;return;
  }
  fillScene(t);
}
let last=performance.now();
function frame(now){
  const dt=Math.min(100,now-last);last=now;
  const on=P&&!P.paused;
  if(on){P.t+=dt;step()}
  drawFx(on||!P?dt/1000:0);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* ---------- 상영 제어 ---------- */
const body=document.body;let audio=null;
function hud(){
 if(P){
 $('#position').textContent=P.i+' / '+P.q.length;
 $('#progress').max=P.q.length;$('#progress').value=P.i;
 $('#count').textContent=D.msgs.filter(m=>m.ok&&m.text.trim()).length+'개';
 $('#pvinfo').textContent=S[cur].name+(P.preview&&(!D.msgs.some(m=>m.ok&&m.text.trim())||D.msgs.some(m=>m.s&&m.ok))?'  ·  예시 포함':'');
 }if(P)$('#h-cnt').textContent=`${Math.min(P.i,P.q.length)} / ${P.q.length}`;}
function startShow(){
  if(locked())return toast('문구 저장과 확인을 마친 뒤 상영해 주세요.');
  if(!msgsFor(false).length){toast('승인된 문구가 없습니다. 목록에서 승인해 주세요.');return}
  body.classList.add('play');
  document.querySelectorAll('.top,aside,.transport,.summary').forEach(el=>el.inert=true);
  document.activeElement.blur();
  if(D.set.fs&&document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{});
  run(false);fit();
  if(audio){audio.currentTime=0;audio.play().catch(()=>{})}
  pokeCursor();
}
function stopShow(){
  body.classList.remove('play','cur');
  document.querySelectorAll('.top,aside,.transport,.summary').forEach(el=>el.inert=false);
  $('#start').focus({preventScroll:true});
  if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  if(audio)audio.pause();
  run(true);fit();
}
function togglePause(){if(!P)return;P.paused=!P.paused;resetControls();stage.classList.toggle('paused',P.paused);$('#h-pause').textContent=P.paused?'계속':'일시정지';if(audio&&!P.preview){P.paused?audio.pause():audio.play().catch(()=>{})}}
function next(){if(!P)return;if(P.phase==='intro'&&P.next===Infinity){P.next=P.t;if(audio&&audio.paused)audio.play().catch(()=>{});return}P.next=P.t}
let curT=0;
function pokeCursor(){body.classList.add('cur');clearTimeout(curT);curT=setTimeout(()=>body.classList.remove('cur'),2500)}
wrap.addEventListener('mousemove',()=>{if(body.classList.contains('play'))pokeCursor()});
wrap.addEventListener('click',e=>{if(body.classList.contains('play')&&!e.target.closest('#hud')&&P&&P.phase==='intro')next()});
$('#h-pause').onclick=togglePause;$('#h-next').onclick=next;$('#h-stop').onclick=stopShow;
$('#h-fs').onclick=()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})};
document.addEventListener('keydown',e=>{
  if(!body.classList.contains('play'))return;
  if(e.code==='Space'&&!e.target.closest('#hud')){e.preventDefault();if(P&&P.phase==='intro'&&P.next===Infinity)next();else togglePause()}
  else if(e.key==='ArrowRight')next();
  else if(e.key==='Escape')stopShow();
  else if(e.key==='f'||e.key==='F')$('#h-fs').click();
});
document.addEventListener('fullscreenchange',()=>{fit()});
$('#start').onclick=startShow;
$('#pvre').onclick=()=>run(true);

/* ---------- 설정 화면 ---------- */
function renderStyles(){document.querySelector(".mixrow span").hidden=!D.set.mix;
  const sel=D.set.mix?stylesSel():[stylesSel()[0]];
  $('#styles').innerHTML=ORDER.map(k=>`<button class="sty${sel.includes(k)?' on':''}" aria-pressed="${sel.includes(k)}" data-k="${k}"><div class="th" data-art="${k}"></div><span class="n">${D.set.mix?sel.indexOf(k)+1:'✓'}</span><b>${S[k].name}</b></button>`).join('');
}
$('#styles').addEventListener('click',e=>{
  const b=e.target.closest('.sty');if(!b)return;const k=b.dataset.k;
  if(D.set.mix){const s=D.set.styles.filter(x=>S[x]);const i=s.indexOf(k);if(i>=0){if(s.length>1)s.splice(i,1)}else s.push(k);D.set.styles=s}
  else D.set.styles=[k,...D.set.styles.filter(x=>x!==k)];
  save();renderStyles();est();run(true);document.querySelector('[data-k='+k+']').focus({preventScroll:true});
  if(D.set.mix&&P&&P.st.includes(k)){P.si=P.st.indexOf(k);applyStyle(k)}
});
const bind=(id,k,num)=>{const el=$('#'+id);if(el.type==='checkbox'){el.checked=!!D.set[k];el.onchange=()=>{D.set[k]=el.checked;save();after(k)}}else{el.value=D.set[k];el[num?'oninput':'onchange']=()=>{if(!num&&sensitive(el.value)){el.value=D.set[k];toast('개인정보를 빼 주세요.');return}D.set[k]=num?+el.value:el.value;save();after(k)}}};
function after(k){if(k!=='per')syncDensity();if(k==='gap'||k==='dur'){$('#gapv').textContent=D.set.gap+'초';$('#durv').textContent=D.set.dur+'초'}if(k==='mix'){renderStyles();run(true)}if(k==='per')D.set.per=Math.min(99,Math.max(density(),Math.floor(D.set.per)));est()}
[['gap','gap',1],['dur','dur',1],['per','per',1],['mix','mix'],['shuffle','shuffle'],['loop','loop'],['hold','hold'],['fs','fs'],['sub','sub'],['title-in','title'],['end','end']].forEach(a=>bind(...a));
after('gap');
$('#per').onblur=syncDensity;
function est(){
  const n=D.msgs.filter(m=>m.ok&&m.text.trim()).length;
  const scenes=Math.max(1,Math.ceil(n/batch()));
  const selected=mixed()?stylesSel():stylesSel().slice(0,1);
  const hold=selected.reduce((total,k)=>total+Math.max(per(),D.set.dur+({plane:4.2,letter:1.9,spot:2, chalk:2}[k]||.65)),0)/selected.length;
  const s=Math.round((D.set.hold?0:3.2)+Math.max(0,n-scenes)*per()+scenes*hold+(scenes-1)*1.4+2.1);
  $('#est').textContent=n?`약 ${Math.floor(s/60)}분 ${s%60}초`:'승인된 문구 없음';
  const pending=D.msgs.filter(m=>!m.ok&&(editing.has(m.id)||invalid.has(m.id))).length;
  const w=D.msgs.length-n-pending;
  $('#cnt').textContent='승인 '+n+' · 대기 '+w+(pending?' · 미저장 '+pending:'')+' · 전체 '+D.msgs.length;
  demoBar();hud();
}
$('#fitbtn').onclick=()=>{
  const n=D.msgs.filter(m=>m.ok&&m.text.trim()).length;if(!n){toast('승인된 문구가 없습니다');return}
  const sec=(+$('#fitmin').value||10)*60-D.set.dur-4-(D.set.hold?0:5);
  const g=Math.max(1,Math.min(20,Math.round(sec/n*2)/2));D.set.gap=g;$('#gap').value=g;save();after('gap');
  toast(sec/n<1?'문구가 많아 간격을 최소 1초로 맞췄습니다':`문구 사이 간격을 ${g}초로 맞췄습니다`);
};

/* 문구 목록 */
const list=$('#list');
function visible(){const f=$('#filter').value,q=$('#search').value.trim();return D.msgs.filter(m=>(f==='all'||(f==='ok'?m.ok:!m.ok))&&(!q||m.text.includes(q)))}
let previewTimer;
function updatePreview(){
 clearTimeout(previewTimer);
 previewTimer=setTimeout(()=>{if(!P||P.preview)run(true)},300);
}
function renderList(){
  updatePreview();
  const rows=visible();
  list.innerHTML=rows.length?rows.map(m=>`<li data-id="${esc(m.id)}" class="${m.ok?'ok':''}"><label class="chk"><input type="checkbox" data-f="ok"${m.ok?' checked':''}><span>${m.ok?'승인':'대기'}</span></label><textarea maxlength="300" data-f="text" rows="2" aria-label="문구">${esc(invalid.get(m.id)??m.text)}</textarea><button class="del" data-act="del">삭제</button></li>`).join(''):'<li class="empty">문구가 없습니다</li>';
  est();syncReview();
}
function editMessage(e){
 const el=e.target;if(el.dataset.f!=='text')return;
 const row=el.closest('li'),m=D.msgs.find(x=>x.id===row.dataset.id);
 if(!m)return;
 const first=m.ok;
 m.ok=false;delete m.s;editing.add(m.id);
 row.classList.remove('ok');row.querySelector('input').checked=false;
 // Never persist an unfinished composition, flagged text or the previously approved version.
 const draft=el.value;
 if(e.isComposing||!draft.trim()||sensitive(draft)||/[|\t]/.test(draft)||draft.length>300||sensitive(draft.trim())){
    invalid.set(m.id,draft);m.text='';
 }else{invalid.delete(m.id);m.text=draft}
 if(first){clearTimeout(previewTimer);run(true)}
 save(true);
 if(first){if(cloud.user)flushNow();else saveLocal()}
}
list.addEventListener('input',editMessage);
list.addEventListener('compositionend',editMessage);
list.addEventListener('change',e=>{
 const el=e.target;if(el.dataset.f!=='ok')return;
 const row=el.closest('li'),m=D.msgs.find(x=>x.id===row.dataset.id);
 if(!m||locked()||!m.text.trim()){el.checked=!!m?.ok;return}
 m.ok=el.checked;row.classList.toggle('ok',m.ok);
 save();est();run(true);
});
list.addEventListener('click',e=>{if(e.target.dataset.act!=='del')return;const id=e.target.closest('li').dataset.id;D.msgs=D.msgs.filter(m=>m.id!==id);save();renderList()});
$('#filter').onchange=renderList;$('#search').oninput=renderList;
/* 파일 내려받기: 아티팩트 뷰어에서는 downloads 권한, 그 밖에는 일반 링크 */
let dlNs;const dlP=(window.claude&&window.claude.use)?window.claude.use('downloads').then(n=>dlNs=n,()=>dlNs=null):Promise.resolve(dlNs=null);
async function saveFile(blob,name){
  if(dlNs){try{await dlNs.save({filename:name,data:blob});return true}catch(e){try{await dlNs.save({filename:name,data:new Uint8Array(await blob.arrayBuffer())});return true}catch(e2){return false}}}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();return true}catch(e){return false}
}
/* 넣기: 줄 · 표(엑셀/CSV) · 파일 */
const clean=v=>String(v??'').replace(/\s+/g,' ').trim().replace(/^["'“”]+|["'“”]+$/g,'');
function parseText(txt){
  const lines=txt.replace(/^﻿/,'').split(/\r?\n/);
  if(lines.some(l=>l.includes('\t')))return lines.map(l=>l.split('\t'));
  return lines.map(l=>{const i=l.lastIndexOf('|');return i>=0?[l.slice(0,i),l.slice(i+1)]:[l]});
}
function parseCSV(txt){
  txt=txt.replace(/^﻿/,'');const rows=[];let row=[],f='',q=false;
  for(let i=0;i<txt.length;i++){const c=txt[i];
    if(q){if(c==='"'){if(txt[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
    else if(c==='"')q=true;else if(c===','){row.push(f);f=''}else if(c==='\n'||c==='\r'){if(c==='\r'&&txt[i+1]==='\n')i++;row.push(f);rows.push(row);row=[];f=''}else f+=c}
  if(f||row.length){row.push(f);rows.push(row)}
  return rows;
}
let xlsxP=null;
const loadXLSX=()=>xlsxP||(xlsxP=new Promise((ok,no)=>{if(window.XLSX)return ok(window.XLSX);const s=document.createElement('script');s.src='xlsx.full.min.js';s.onload=()=>ok(window.XLSX);s.onerror=()=>{xlsxP=null;no()};document.head.append(s)}));
async function readFile(f){if(f.size>5242880)return toast('5MB 이하 파일을 올려 주세요.');
  const epoch=cloud.epoch;
  const name=f.name.toLowerCase();
  try{
    if(/\.xlsx?$/.test(name)){
      toast('엑셀 파일을 읽는 중…');const X=await loadXLSX();
      const wb=X.read(await f.arrayBuffer(),{type:'array',sheetRows:1002});const ws=wb.Sheets[wb.SheetNames[0]];
      if(epoch!==cloud.epoch)return;
      addRows(X.utils.sheet_to_json(ws,{header:1,defval:'',raw:false}),'엑셀');
    }else{
      const txt=await f.text();if(epoch!==cloud.epoch)return;
      addRows(/\.csv$/.test(name)?parseCSV(txt):parseText(txt),'파일');
    }
  }catch(e){toast('파일을 읽지 못했습니다. 엑셀이면 인터넷 연결을 확인해 주세요.')}
}
$('#file').onchange=e=>{const f=e.target.files[0];if(f)readFile(f);e.target.value=''};
const way=$('.way');
way.addEventListener('dragover',e=>{e.preventDefault();way.classList.add('drag')});
way.addEventListener('dragleave',()=>way.classList.remove('drag'));
way.addEventListener('drop',e=>{e.preventDefault();way.classList.remove('drag');const f=e.dataTransfer.files[0];if(f)readFile(f)});
$('#add').onclick=()=>{const v=$('#bulk').value;if(!v.trim()){toast('넣을 문구가 없습니다');return}if(addRows(parseText(v),''))$('#bulk').value=''};
$('#tpl').onclick=async()=>{
  const rows=[['문구'],['3년 동안 고마웠어. 어디서든 잘 지내!'],['선생님, 감사했습니다.']];
  const dl=saveFile;
  try{const X=await loadXLSX();const wb=X.utils.book_new();const ws=X.utils.aoa_to_sheet(rows);ws['!cols']=[{wch:70}];X.utils.book_append_sheet(wb,ws,'문구');dl(new Blob([X.write(wb,{type:'array',bookType:'xlsx'})]),'졸업식-문구-양식.xlsx')}
  catch(e){dl(new Blob(['﻿'+rows.map(r=>r.map(c=>`"${c}"`).join(',')).join('\r\n')],{type:'text/csv'}),'졸업식-문구-양식.csv')}
  toast('양식을 내려받았습니다');
};
function demoBar(){$('#demo').style.display=D.msgs.some(m=>m.s)?'flex':'none'}
$('#clrdemo').onclick=()=>{const n=D.msgs.filter(m=>m.s).length;D.msgs=D.msgs.filter(m=>!m.s);save();renderList();run(true);toast(`예시 ${n}개를 지웠습니다`)};
$('#okall').onclick=()=>{if(locked())return;if(!confirm('이름이 없어도 누구인지 짐작할 수 있는 글은 승인하지 마세요. 모든 문구를 확인했나요?'))return;visible().forEach(m=>m.ok=!!m.text.trim());save();renderList()};
$('#noall').onclick=()=>{visible().forEach(m=>m.ok=false);save();renderList()};
let delArm=0;
$('#delwait').onclick=e=>{
  const n=D.msgs.filter(m=>!m.ok).length;if(!n){toast('대기 중인 문구가 없습니다');return}
  if(!delArm){delArm=1;e.target.textContent=`${n}개 삭제할까요? 한 번 더 누르세요`;setTimeout(()=>{delArm=0;e.target.textContent='대기 문구 삭제'},3000);return}
  delArm=0;e.target.textContent='대기 문구 삭제';D.msgs=D.msgs.filter(m=>m.ok);save();renderList();toast(`${n}개 삭제했습니다`);
};

/* 음악 · 백업 */
$('#music').onchange=e=>{const f=e.target.files[0];if(!f)return;if(audio){audio.pause();URL.revokeObjectURL(audio.src)}audio=new Audio(URL.createObjectURL(f));audio.loop=true;$('#mname').textContent=f.name};
$('#exp').onclick=()=>{
  const s=JSON.stringify(D,null,1);const bk=$('#bk');bk.style.display='block';bk.value=s;bk.select();
  saveFile(new Blob([s],{type:'application/json'}),'졸업식-문구-백업.json');
};
function load(txt){try{const d=JSON.parse(txt);if(!Array.isArray(d.msgs))throw 0;D=normalize(d);$('#bk').value='';D.msgs.forEach(m=>m.ok=false);save();init();toast(`문구 ${D.msgs.length}개를 불러왔습니다`)}catch(e){toast('백업 형식이 아닙니다')}}
$('#imp').onchange=e=>{const f=e.target.files[0];if(f?.size>5242880)return toast('5MB 이하 백업을 선택해 주세요.');const epoch=cloud.epoch;if(f)f.text().then(txt=>{if(epoch===cloud.epoch)load(txt)});e.target.value=''};
$('#imptxt').onclick=()=>{const bk=$('#bk');if(bk.style.display!=='block'||!bk.value.trim()){bk.style.display='block';bk.value='';bk.placeholder='여기에 백업 내용을 붙여 넣고 다시 누르세요';bk.focus();return}load(bk.value)};

{
const FBC=window.FB_CONFIG,DOMAIN='school.local';
const st=t=>$('#acst').textContent=t;
const dlg=$('#login'),form=$('#loginf');
let fb=null,unsub=null,joining=false,booting=null,saving=Promise.resolve();
function boot(){
 if(booting)return booting;
 booting=(async()=>{
 if(!FBC||!window.firebase)throw Error('offline');
 firebase.initializeApp(FBC);
 const auth=firebase.auth(),db=firebase.firestore();
 await auth.setPersistence(firebase.auth.Auth.Persistence.SESSION);
 fb={auth,db};
 auth.onAuthStateChanged(onUser);
 return fb;
 })();return booting;
}
let watchdog=0;
function flush(){
 clearTimeout(cloud.t);
 if(!cloud.doc||!cloud.dirty)return saving;
 const ref=cloud.doc,revision=cloud.revision;
 const payload={set:D.set,msgs:D.msgs,policy:'2026-12-15',updatedAt:firebase.firestore.FieldValue.serverTimestamp()};
 const current=()=>cloud.doc===ref&&revision===cloud.revision;
 state('saving');
 clearTimeout(watchdog);
 watchdog=setTimeout(()=>{if(current()&&cloud.dirty)state('slow')},7500);
 saving=ref.set(payload).then(()=>{
   if(current()){clearTimeout(watchdog);cloud.dirty=false;state('ready')}
 }).catch(()=>{if(current()){clearTimeout(watchdog);state('failed')}});
 return saving;
}
flushNow=flush;
push=edit=>{
 cloud.revision++;cloud.dirty=true;clearTimeout(cloud.t);
 if(!cloud.doc){state('failed');return}
 state(edit?'editing':'saving');cloud.t=setTimeout(flush,edit?420:250);
};
$('#retrySave').onclick=()=>{if(!cloud.user)saveLocal();else if(cloud.doc)flush();else toast('연결이 끊겼어요. 백업 후 다시 로그인하세요.')};
window.addEventListener('beforeunload',e=>{
 if(!cloud.user&&status==='editing')saveLocal();
 if(cloud.dirty&&status==='editing')flush();
 if(cloud.dirty||invalid.size||status==='failed'){e.preventDefault();e.returnValue=''}
});
function refresh(){
 syncDensity();
 for(const [id,k] of [['gap','gap'],['dur','dur'],['per','per'],['sub','sub'],['title-in','title'],['end','end']])$('#'+id).value=D.set[k];
 for(const k of ['mix','shuffle','loop','hold','fs'])$('#'+k).checked=!!D.set[k];
 after('gap');renderStyles();renderList();if(!body.classList.contains('play'))run(true);
}
function onUser(u){
 cloud.epoch++;clearTimeout(watchdog);editing.clear();invalid.clear();status="ready";
 clearTimeout(previewTimer);
 if(body.classList.contains('play'))stopShow();
 if(audio){audio.pause();URL.revokeObjectURL(audio.src);audio=null}
 $('#mname').textContent='선택 안 함';
 for(const id of ['music','imp','file'])$('#'+id).value='';
 if($('#manage').open)$('#manage').close();
 const epoch=cloud.epoch;
 if(unsub)unsub();
 clearTimeout(cloud.t);clearTimeout(saveT);
 Object.assign(cloud,{user:u,doc:null,dirty:false});
 $('#loginbtn').textContent=u?'로그아웃':'선생님 로그인';
 $('#signup').hidden=!!u;$('#account').hidden=!u;
 for(const id of ['bulk','search','bk'])$('#'+id).value='';
 $('#filter').value='all';
 if(!u){
 $('main').inert=false;
 let d=null;try{d=JSON.parse(localStorage.getItem(KEY))}catch{}
 D=normalize(d||{msgs:sampleMsgs()});st('체험 모드 · 이 기기에 저장');refresh();return;
 }
 st('내 상영관 여는 중…');
 D=normalize({msgs:[]});refresh();
 const ref=fb.db.collection('shows').doc(u.uid);
 $('main').inert=true;
 unsub=ref.onSnapshot({includeMetadataChanges:true},snap=>{
 if(epoch!==cloud.epoch||cloud.user!==u||snap.metadata.hasPendingWrites||cloud.dirty)return;
 if(snap.metadata.fromCache)return;
 if(cloud.doc===ref&&invalid.size)return;
 $('main').inert=false;
 if(!snap.exists){
   if(body.classList.contains("play"))stopShow();
   D=normalize({msgs:[]});cloud.doc=ref;refresh();push();return;
 }
 const value=snap.data();
 const content=rows=>JSON.stringify(rows.map(m=>[m?.text,m?.ok,!!m?.s]));
 if(cloud.doc===ref&&content(value.msgs)===content(D.msgs)&&Object.keys(DEF).every(k=>JSON.stringify(value.set[k])===JSON.stringify(D.set[k])))return;
 if(body.classList.contains('play'))stopShow();
 cloud.doc=ref;D=normalize(value);state('ready');refresh();
 },()=>{if(epoch!==cloud.epoch)return;$('main').inert=false;if(body.classList.contains('play'))stopShow();cloud.doc=null;state('failed');st('연결 실패 · 다시 로그인하세요')});
}
function openLogin(join){
 if(!FBC){window.open('https://graduation-message-show.vercel.app/','_blank','noopener,noreferrer');return}
 joining=join;form.reset();$('#lerr').textContent='';
 $('#loginTitle').textContent=join?'선생님 회원가입':'선생님 로그인';
 $('#lgo').textContent=join?'가입하기':'로그인';
 $('#joinFields').hidden=!join;$('#joinFields').disabled=!join;
 $('#lpw').autocomplete=join?'new-password':'current-password';
 $('#loginhint').textContent=join?'실명, 학교명, 이메일을 쓰지 마세요. 영문 소문자와 숫자, 밑줄로 아이디를 만드세요. 이메일 없이 가입해 비밀번호를 잊으면 복구하기 어려워요.':'가입한 아이디로 내 문구와 설정을 불러와요. 공용 PC에서는 꼭 로그아웃하세요.';
 dlg.showModal();$('#lid').focus();
}
$('#clearLocal').onclick=()=>{
 if(!confirm('이 기기에 저장한 체험 문구와 설정을 모두 지울까요? 로그인한 계정의 서버 자료는 유지해요.'))return;
 clearTimeout(saveT);
 localStorage.removeItem(KEY);
 if(!cloud.user)onUser(null);
 toast('이 기기의 체험 자료를 지웠어요.');
};
$('#signup').onclick=()=>locked()?toast('문구를 확인하고 저장한 뒤 가입해 주세요.'):openLogin(true);
$('#loginbtn').onclick=async()=>{
 if(!cloud.user){if(locked())return toast('문구를 확인하고 저장한 뒤 로그인해 주세요.');return openLogin(false)}
 if(invalid.size)return toast('수정이 필요한 문구를 고치거나 삭제해 주세요.');
 await flush();if(cloud.dirty)return toast('저장하지 못했어요. 백업한 뒤 다시 시도해 주세요.');
 $('main').inert=false;await fb.auth.signOut();
};
$('#lcancel').onclick=()=>dlg.close();
dlg.onclose=()=>form.reset();
form.onsubmit=async e=>{
 e.preventDefault();$('#lerr').textContent='';$('#lgo').disabled=true;
 try{
 await boot();
 const id=$('#lid').value.trim().toLowerCase(),pw=$('#lpw').value;
 if(!/^[a-z0-9_]{4,24}$/.test(id)||sensitive(id))return $('#lerr').textContent='개인정보 없이 영문 소문자, 숫자, 밑줄로 4~24자를 입력해 주세요.';
 if(joining){
 if(pw.length<9||pw!==$('#repeat').value)return $('#lerr').textContent='9자 이상인 비밀번호를 두 칸에 똑같이 입력해 주세요.';
 await fb.auth.createUserWithEmailAndPassword(id+'@'+DOMAIN,pw);
 }else await fb.auth.signInWithEmailAndPassword(id+'@'+DOMAIN,pw);
 dlg.close();
 }catch(err){$('#lerr').textContent=err.code==='auth/too-many-requests'?'잠시 뒤 다시 시도해 주세요.':!fb?'연결을 확인한 뒤 새로고침해 주세요.':joining?'아이디를 바꾸거나 비밀번호를 확인해 주세요.':'아이디와 비밀번호를 확인해 주세요.'}
 finally{$('#lgo').disabled=false}
};
$('#account').onclick=()=>{$('#manage').showModal()};
$('#manage form').onsubmit=async e=>{
 e.preventDefault();const u=cloud.user;if(!u)return;
 const remove=e.submitter.id==='withdraw';
 const pw=$('#current').value,next=$('#newpw').value;
 if(!remove&&next.length<9)return $('#manageError').textContent='새 비밀번호는 9자 이상 입력해 주세요.';
 if(remove&&!$('#sure').checked)return $('#manageError').textContent='삭제에 동의한 뒤 탈퇴할 수 있어요.';
 try{
 await u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email,pw));
 if(remove){
 await flush();if(unsub)unsub();clearTimeout(cloud.t);cloud.dirty=false;
 await fb.db.collection('shows').doc(u.uid).delete();await u.delete();
 }else await u.updatePassword(next);
 $('#manage').close();toast(remove?'탈퇴했어요.':'비밀번호를 바꿨어요.');
 }catch{if(remove&&fb.auth.currentUser)onUser(fb.auth.currentUser);$('#manageError').textContent='현재 비밀번호와 연결 상태를 확인해 주세요.'}
};
$('#manage').onclose=()=>{$('#manage form').reset();$('#manageError').textContent=''};
$('#closeManage').onclick=()=>$('#manage').close();
document.querySelectorAll('[data-legal]').forEach(b=>b.onclick=()=>{
 $('#terms').hidden=b.dataset.legal!=='terms';$('#privacy').hidden=b.dataset.legal!=='privacy';$('#legal').showModal();$('#legal').scrollTop=0;
});
if(FBC)boot().catch(()=>st('체험 모드 · 로그인 연결 확인 필요'));else st('로컬 체험 · 로그인은 운영 사이트에서');
}

function resetControls(){
 const paused=P.paused;
 $('#pause').setAttribute('aria-label',paused?'계속 재생':'일시정지');
 $('#pause path').setAttribute('d',paused?'M7 5L19 12 7 19Z':'M8 5v14M16 5v14');
 $('#h-pause').textContent=paused?'계속':'일시정지';
}
$('#pause').onclick=togglePause;
$('#skip').onclick=()=>{if(!P)return;if(P.paused)togglePause();next()};
document.querySelectorAll('[data-open]').forEach(btn=>btn.onclick=()=>{
 const id=btn.dataset.open;
 document.querySelectorAll('aside section').forEach(el=>el.hidden=el.id!==id);
 document.querySelectorAll('nav button').forEach(el=>el.setAttribute('aria-pressed',el.dataset.open===id));
 $('aside').scrollTop=0;
 if(!btn.closest('nav')&&innerWidth<=900)$('aside').scrollIntoView();
});
$('#hud').addEventListener('focusin',pokeCursor);
wrap.addEventListener('pointerdown',()=>{if(body.classList.contains('play'))pokeCursor()});
function setupFileKeys(){
 document.querySelectorAll('label:has(input[type=file])').forEach(label=>{
 label.tabIndex=0;label.setAttribute('role','button');
 label.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();label.click()}};
 });
}
setupFileKeys();
function init(){
  [['gap','gap'],['dur','dur'],['per','per'],['sub','sub'],['title-in','title'],['end','end']].forEach(([id,k])=>$('#'+id).value=D.set[k]);
  ['mix','shuffle','loop','hold','fs'].forEach(k=>$('#'+k).checked=!!D.set[k]);
  after('gap');renderStyles();renderList();run(true);
}
fit();
init();
}
