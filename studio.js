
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
 set.gap=Math.min(20,Math.max(.5,set.gap));set.dur=Math.min(20,Math.max(2,set.dur));set.per=Math.min(99,Math.max(2,Math.round(set.per)));
 const msgs=[];
 for(const m of (Array.isArray(d?.msgs)?d.msgs:[]).slice(0,1000)){
 const text=String(m?.text||'').split(/[|\t]/)[0].trim();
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

const SAMPLE=["3년 동안 급식 줄에서 내 앞에 서 줬던 너, 덕분에 매일 웃었어.", "체육대회 계주에서 넘어졌을 때 일으켜 준 손, 오래 기억할게.", "우리 반 모두 각자 가는 길에서 잘 지내자. 가끔 연락하고!", "수학 시간마다 몰래 사탕 나눠 준 짝꿍아, 대학 가서도 사탕 챙겨 다녀.", "말 한 번 못 걸어 봤지만 늘 먼저 인사해 줘서 고마웠어.", "선생님, 혼날 땐 서운했는데 이제야 알 것 같아요. 감사합니다.", "수학여행 밤에 다 같이 본 별, 그게 내 학교생활의 전부야.", "도서관 창가 자리는 이제 후배들 차지다. 잘 쓰렴.", "졸업해도 단톡방 나가지 말기. 약속!", "힘들 때 아무 말 없이 옆에 앉아 있어 준 너에게, 진짜 고마워.", "축제 무대 망쳤다고 울던 날, 사실 그날 네가 제일 멋있었어.", "다들 어디서든 밥 잘 챙겨 먹고 아프지 마.", "비 오는 날 우산 같이 써 준 이름 모를 친구, 너 덕분에 그날 안 젖었어.", "매점 줄 서다 친해진 우리, 이제 누가 내 빵 사다 주냐.", "너랑 싸우고 사흘 동안 말 안 한 거, 지금 생각하면 제일 아까운 사흘이야.", "시험 끝나고 운동장 한가운데 드러누웠던 그 오후를 잊지 못할 거야.", "우리 반 창문 너머 벚꽃, 내년에도 피겠지. 우리 없이도.", "선생님 출석 부르는 목소리가 벌써 그리워요.", "교복 넥타이 매 주던 너, 이제 혼자 매는 법 배웠어.", "처음 전학 왔을 때 같이 밥 먹자고 해 준 거, 평생 갚을게.", "야자 끝나고 같이 걷던 정문 앞 길, 거기 가로등 불빛 기억나?", "너 없었으면 나 고2 때 진짜 무너졌을 거야. 고마워, 친구야.", "매일 아침 교문 앞에서 웃으며 인사해 주신 지킴이 선생님, 감사했습니다.", "솔직히 조회 시간 좀 길었지만, 그 시간마저 그리울 것 같아.", "그동안 내 필통 털어 간 사람들, 다 용서한다.", "우리 진짜 많이 컸다. 입학식 사진 보면 웃음밖에 안 나와.", "누군가의 3년에 내가 좋은 기억으로 남았으면 좋겠다.", "네가 빌려 간 내 체육복, 그냥 기념으로 가져.", "운동장 스탠드에서 먹던 컵라면이 세상에서 제일 맛있었어.", "고마웠다는 말을 제대로 못 해서, 여기에라도 적어. 고마웠어.", "선생님이 해 주신 '너는 할 수 있어' 한마디로 여기까지 왔어요.", "점심시간 농구 한 판, 이제 누구랑 하냐.", "노래방에서 목 쉬도록 부르던 우리 반 단체곡, 영원히 우리 노래야.", "쉬는 시간 10분이 그렇게 짧은 줄, 졸업하고 나서야 알겠지.", "늘 뒷자리에서 조용히 웃던 너, 너의 웃음 덕에 교실이 따뜻했어.", "처음엔 낯설던 교실이 이제 집 같아. 떠나기 싫다.", "우리 다시 만날 때는 더 멋있는 사람이 되어 있자.", "급식 메뉴 미리 알려 주던 우리 반 정보통, 고마웠다.", "너의 꿈을 응원해. 진심으로.", "같이 울고 같이 웃었던 모든 날이 선물이었어.", "아무도 몰랐겠지만, 나 너 덕분에 학교 오는 게 좋았어.", "선생님, 저희 때문에 흰머리 늘어난 거 죄송해요. 그리고 사랑해요.", "교실 뒤 게시판에 붙어 있던 우리 사진, 몰래 떼어 가고 싶다.", "다음 생에도 같은 반 하자.", "졸업식 끝나고 짜장면 먹으러 가자. 내가 쏠게. (아마도)", "네 덕분에 수학이 조금은 덜 무서워졌어.", "시험 전날 밤새 같이 공부하던 통화, 사실 반은 수다였지.", "우리 반 화분 몰래 물 주던 사람, 너였지? 다 알아.", "너의 다정함이 누군가를 살렸다는 걸 꼭 알아 줬으면 해.", "여기까지 버틴 우리, 진짜 대단해.", "선생님, 3년 동안 한 번도 포기하지 않고 저를 봐 주셔서 감사합니다.", "매일 지각하던 나를 깨워 준 모닝콜, 고마웠어 친구야.", "조별 과제 같이 한 사람들, 결과는 몰라도 과정은 최고였다.", "축구공에 깨진 창문, 범인은 끝까지 비밀로 할게.", "우리 학교 앞 떡볶이집 사장님도 우리 기억해 주시겠지?", "너한테 받은 쪽지, 아직 다 가지고 있어.", "힘들었던 날도 지나고 보니 다 반짝였네.", "너는 네가 생각하는 것보다 훨씬 괜찮은 사람이야.", "교실 불 끄고 나오는 마지막 날, 괜히 한 번 더 돌아볼 것 같아.", "2학년 때 짝이었던 너, 그때 못 한 사과 지금 할게. 미안했어.", "점심시간마다 음악 틀어 주던 방송부, 너희 선곡 최고였어.", "다들 꽃길만 걸으라는 말은 안 할게. 어떤 길이든 잘 걸어가자.", "선생님 수업 시간에 졸았던 거, 선생님 목소리가 너무 편안해서였어요.", "너랑 나눈 이어폰 한 쪽, 그 노래 들으면 네 생각 날 거야.", "첫눈 오던 날 운동장에 다 같이 뛰쳐나간 거 기억나?", "우리 반 반장, 3년 동안 고생 많았다. 이제 좀 쉬어.", "나 사실 너한테 많이 배웠어. 말은 안 했지만.", "아침 햇살 들어오던 3층 복도, 거기서 찍은 사진 평생 간직할게.", "고3 때 제일 힘들 때 내 책상에 초콜릿 올려 둔 사람, 고마워요.", "모두의 앞날에 좋은 사람들이 가득하길.", "그 시절 우리가 좋아했던 노래는 평생 우리를 데려다줄 거야.", "선배들 졸업할 땐 남 일 같았는데, 이제 우리 차례네.", "다투고 화해하고, 그렇게 우리 친구가 됐지.", "수업 끝나는 종소리 듣고 다 같이 환호하던 금요일 오후.", "네 웃음소리는 복도 끝에서도 들렸어. 그 소리가 그리울 거야.", "이 학교에서 만난 모든 사람에게, 고마웠습니다.", "나중에 동창회에서 누가 제일 변했는지 보자.", "선생님이 칠판에 써 주신 명언, 아직 수첩에 적혀 있어요.", "급식실 아주머니들, 3년 동안 맛있는 밥 감사했습니다.", "친구야, 넌 내 고등학교 시절 그 자체야.", "담 넘다 걸린 그날, 같이 혼나 줘서 고마웠다.", "시험 망치고 울 때 같이 울어 준 너, 그게 위로가 됐어.", "가끔은 오늘을 떠올리며 웃자.", "우리가 함께 보낸 시간은 졸업장보다 더 큰 선물이었어.", "교실 구석 내 자리, 다음 주인한테도 좋은 기억 주길.", "그때는 몰랐는데 그게 청춘이었네.", "내 이름 처음 불러 준 친구야, 그날부터 학교가 좋아졌어.", "선생님, 사회 나가서도 부끄럽지 않은 제자 될게요.", "수학여행 버스에서 다 같이 부르던 노래, 아직도 귀에 맴돌아.", "네가 웃으면 나도 웃었어. 앞으로도 많이 웃어.", "매일 똑같은 하루 같았는데, 돌아보니 하루도 같은 날이 없었다.", "너와 함께여서 다행이었어.", "우리 반 단체 티셔츠, 이제 잠옷으로 입을게.", "마지막 종례가 이렇게 짧을 줄 몰랐다.", "늘 먼저 손 내밀어 준 너에게, 이번엔 내가 손 내밀게.", "3년 개근한 나 자신에게도 박수를.", "고마운 사람이 너무 많아서 다 적을 수가 없네.", "비밀 얘기 들어 준 너, 그 비밀은 무덤까지 가져갈게.", "체육 시간 피구에서 맨날 나 먼저 맞힌 너, 잊지 않겠다.", "자습 시간에 몰래 나눠 먹던 과자 맛, 평생 못 잊어.", "선생님, 그날 상담실에서 들어 주신 이야기 덕분에 버텼어요.", "나 너 많이 좋아했었다. 이제 말해도 되겠지.", "졸업은 끝이 아니라 우리가 각자 시작하는 날이래.", "다음에 만나면 밥은 네가 사.", "우리 학교 고양이 나비야, 후배들이랑도 잘 지내.", "너는 늘 남을 먼저 챙기더라. 이제 너 자신도 챙겨.", "기숙사 불 끄고 나누던 이야기들, 그게 진짜 우리였어.", "처음 만났을 때 어색했던 거 기억나? 지금은 상상도 안 돼.", "나를 믿어 준 단 한 사람, 그게 너였어.", "교복 입은 마지막 날, 괜히 단추 하나 더 잠가 본다.", "같은 하늘 아래 있으니까, 언제든 볼 수 있어.", "선생님 덕분에 국어가 좋아졌어요. 시 한 편 써서 드릴게요.", "우리 반 분위기 메이커, 너 없었으면 교실이 조용했을 거야.", "네 덕분에 나도 좀 더 좋은 사람이 되고 싶어졌어.", "이제 시간표 없는 삶이 시작되네. 무섭고 설렌다.", "3년 내내 같은 반이었던 우리, 이건 운명이야.", "축제 때 밤새 준비한 부스, 망했지만 행복했다.", "누가 뭐래도 우리 반이 최고였다.", "나 진짜 너희 덕분에 버텼다.", "선생님, 늘 건강하세요. 꼭 다시 찾아뵐게요.", "가장 평범했던 날들이 가장 그리워질 거래.", "우리 함께였던 교실을 잊지 말자.", "네가 해 준 '괜찮아' 한마디가 내 3년을 바꿨어.", "겨울 아침 교실 난로 앞에 옹기종기 모이던 우리.", "학교 뒷산 벤치에서 했던 고민 상담, 그게 우리 우정의 시작이었지.", "네가 빌려준 노트, 그 필기 덕에 시험 통과했다.", "어른이 되어도 지금 마음 잊지 말자.", "반 대항 합창대회 2등, 우리 마음속엔 1등이야.", "너의 앞날에 늘 햇살이 가득하길.", "고마워, 미안해, 사랑해. 다 하고 싶은 말이야.", "나 없을 때 내 욕 한 사람들, 이제 다 용서할게. 졸업이니까.", "모든 순간이 너였다.", "점심 먹고 매점 가는 길, 그 짧은 길이 좋았어.", "선생님이 남겨 주신 편지, 힘들 때마다 꺼내 읽을게요.", "청소 시간마다 빗자루로 칼싸움하던 우리, 철 좀 들자.", "나랑 친구 해 줘서 고마워. 그게 다야.", "이 교실 냄새, 분필 가루, 창문 너머 바람까지 다 기억할 거야.", "누구 하나 빠짐없이 다 행복했으면 좋겠다.", "나 처음으로 학교가 좋다고 느낀 게 너희 때문이야.", "고생했어, 우리.", "졸업 축하해, 그리고 고마워.", "다시 돌아가도 이 반을 고를 거야.", "너의 노력은 결코 헛되지 않았어.", "그 많던 시험지 다 어디 갔을까. 우리 추억도 거기 다 묻어 있을 텐데.", "체육대회 때 목이 터져라 응원해 준 우리 반, 고마워.", "선생님 앞에서 울어서 죄송했어요. 그리고 안아 주셔서 감사했어요.", "나중에 우리 아이들한테 이 학교 얘기 해 줄 거야.", "같이 있어서 무섭지 않았다.", "비 오는 날 교실에서 듣던 빗소리, 그거 그리울 거야.", "네 생일 때 몰래 준비한 케이크, 촛불 꺼질까 봐 얼마나 떨었는지.", "3년 동안 한결같이 내 편이었던 너.", "우리 다 잘될 거야. 진짜로.", "선생님, 저 이제 어른 돼요. 지켜봐 주세요.", "나의 열일곱, 열여덟, 열아홉을 함께해 줘서 고마워.", "좋은 친구가 되어 줘서, 좋은 추억이 되어 줘서 고마워.", "교실 창밖 노을 보며 멍때리던 시간, 그게 제일 좋았어.", "너랑 나랑, 그리고 우리 반 모두.", "꿈이 없어 걱정하던 너, 넌 이미 누군가의 꿈이었어.", "너에게 받은 응원, 이제 내가 다른 사람에게 돌려줄게.", "조용했던 내 학교생활에 말 걸어 줘서 고마워.", "선생님의 잔소리가 사랑이었다는 걸 이제 알아요.", "우리 학교 운동장, 생각보다 작더라. 우리가 컸나 봐.", "네가 그린 칠판 낙서, 지우기 아까웠어.", "다음 봄에도 우리 웃자.", "매일 같은 버스 타던 너, 이제 버스가 좀 쓸쓸하겠다.", "1등 하던 너도, 꼴찌 하던 나도, 오늘은 똑같이 졸업한다.", "매일 지각하던 내 이름 그냥 넘겨 주신 선생님, 사실 다 알고 있었어요.", "남들은 몰라도 우리는 알잖아. 우리가 얼마나 열심히 살았는지.", "너는 언제나 내 자랑이었어.", "학교 앞 문구점 아저씨, 외상 갚으러 꼭 올게요.", "같이 졸업해서 다행이야.", "누군가의 뒷모습만 보던 3년, 오늘은 용기 내서 인사할게. 안녕.", "나를 웃게 해 준 모든 사람에게.", "이 교실에 내 웃음 조금 남겨 두고 갈게.", "선생님 결혼식 때 축가 불러 드린 거, 저희 인생 최고의 무대였어요.", "끝까지 같이 가 줘서 고마워.", "우리의 계절이 지나간다. 그래도 괜찮아, 또 다른 계절이 오니까.", "네가 있어서 내 3년은 컬러였어.", "공부하라고 깨워 준 엄마보다 네 문자가 더 효과 있었어.", "처음엔 무서웠던 담임 선생님, 지금은 제일 보고 싶을 사람.", "우리 사이 변하지 말자. 학교가 바뀌어도, 동네가 바뀌어도.", "수학 문제 같이 풀다 같이 포기한 그날, 왠지 뿌듯했다.", "오늘 같은 날 울면 안 되는데.", "3년 동안 수고했어, 나야.", "네 꿈 꼭 이뤄. 내가 제일 먼저 박수 칠게.", "조회대 위에서 떨면서 발표하던 너, 진짜 멋있었어.", "늘 뒤에서 묵묵히 도와준 사람들, 다 보고 있었어. 고마워.", "우리의 이야기는 여기서 끝나지 않아.", "잘 가, 나의 학교. 고마웠어.", "교실 문 열면 들리던 너희 목소리, 그게 내 아침이었어.", "하루하루가 모여 이렇게 큰 추억이 됐네.", "처음 만난 날처럼 마지막 날도 웃자.", "선생님, 그날 제 편이 되어 주셔서 정말 감사했습니다.", "네가 웃는 모습 보려고 개그 연습 엄청 했었어.", "우리 반 단체 사진 속 내 표정, 다시 찍고 싶다.", "너희가 있어서 나는 혼자가 아니었어.", "훗날 오늘을 떠올리면 따뜻했으면 좋겠다.", "졸업이 실감 안 나. 내일도 학교 올 것 같아.", "시험보다 어려웠던 건 너희랑 헤어지는 거야.", "늘 고맙고, 늘 미안했고, 늘 좋아했어.", "선생님의 첫 제자라서 영광이었어요.", "급식 남기면 혼내던 선생님 덕에 편식 고쳤어요.", "나랑 같이 꿈꿔 줘서 고마워.", "매일 밤 독서실에서 같이 버틴 너, 우리 진짜 잘했다.", "교복 소매 끝 닳은 만큼 우리 추억도 쌓였어.", "너의 다음 페이지도 반짝이길.", "세상 어디에 있어도 응원할게.", "우리 반 단톡방 알림, 이제 좀 덜 울리겠지.", "사물함 정리하다 나온 쪽지들, 다 너희 글씨더라.", "좋아하는 마음 하나로 버틴 3년, 후회 없어.", "웃는 얼굴로 헤어지자. 다시 만날 거니까.", "고마운 마음은 오래 남는대. 그래서 오래 기억할게.", "우리 학교 교가, 이제야 가사를 다 외웠는데.", "네가 써 준 롤링페이퍼, 평생 보물이야.", "늦잠 잔 날 대신 출석 대답해 준 너, 지금 고백하지만 들켰었어.", "이 모든 날이 꿈같아.", "나의 첫 번째 단짝, 앞으로도 단짝 하자.", "조금 서툴렀던 우리, 그래도 충분히 빛났다.", "졸업 축하해. 너는 오늘 주인공이야.", "선생님, 수학여행 때 밤새 우리 지켜 주신 거 알아요. 감사해요.", "너희 덕분에 학교가 학교 이상이었어.", "마지막 수업 종이 울리면, 그때 울 것 같아.", "멀리 가도 가끔 이 교실 떠올려 줘.", "네가 행복하면 나도 행복할 거야.", "우리 모두 잘 살아 보자. 각자의 방식으로.", "3학년 2학기, 우리가 가장 가까웠던 계절.", "좋은 어른이 되자. 우리가 만났던 선생님들처럼.", "교문을 나서는 순간까지 함께여서 고마워.", "매일 아침 교실 창문 열어 준 사람, 덕분에 상쾌했어.", "점심시간 끝날 때까지 운동장 뛰던 우리, 땀 냄새마저 그립다.", "나한테 너는 최고의 친구였어. 앞으로도.", "선생님, 그때 주신 기회 덕분에 꿈을 찾았어요.", "안녕이라는 말이 이렇게 어려울 줄이야.", "우리가 함께 웃었던 날들이 너무 많아서 다행이야.", "너를 만나서 내 학교생활이 완성됐어.", "언젠가 길에서 마주치면 반갑게 이름 불러 줘.", "이 순간을 함께하는 모두에게, 사랑을 담아.", "고3 교실의 무거운 공기 속에서도 웃음을 잃지 않은 우리 반.", "내가 힘들다고 하면 언제나 달려와 준 너.", "축구하다 다친 나를 업고 보건실까지 뛰어 준 너, 영웅이었다.", "너 덕분에 매일 학교 오는 길이 설렜다.", "선생님 수업이 제일 재밌었어요. 진심으로요.", "각자 다른 길로 가도, 마음은 같은 곳에 두자.", "졸업 앨범 속 우리, 10년 뒤에 같이 보자.", "네 옆자리가 제일 편했어.", "3년간 같은 교실, 같은 창문, 같은 하늘. 고마웠다.", "너의 노력이 빛을 보는 날이 꼭 올 거야.", "모두 수고 많았어요. 정말로.", "오늘만큼은 마음껏 울고 웃자.", "첫 시험 망치고 같이 떡볶이 먹으며 웃던 날.", "너랑 찍은 스티커 사진, 지갑에 넣고 다닐게.", "선생님, 저희를 믿어 주셔서 감사했습니다.", "지나고 보니 다 괜찮았어. 너희가 있어서.", "우리가 사랑한 이 학교, 오래오래 행복하길.", "너는 혼자가 아니야. 앞으로도.", "고맙다는 말 백 번 해도 모자라.", "안녕, 나의 소중한 친구들. 또 만나.", "여기서 보낸 모든 시간이 내 자랑이야.", "마지막으로 한 번만 더, 다 같이 웃자.", "우리 반 칠판 구석에 몰래 적은 이름들, 지우지 말아 주세요.", "너의 노트 귀퉁이 낙서가 내 수업 시간의 낙이었어.", "봄 소풍 때 잃어버린 내 모자, 그거 아직 네가 쓰고 있지?", "가끔 엄마보다 네가 날 더 잘 알았어.", "같이 이어달리기한 바통처럼, 다음 사람에게 좋은 마음 넘겨주자.", "선생님, 저 사실 선생님처럼 되고 싶어요.", "네가 내 이름 불러 주는 목소리가 좋았어.", "우리 오늘 사진 백 장은 찍자.", "급식 반찬 바꿔 먹던 사이, 그게 우정이지.", "고3 수능 날 아침, 교문 앞에서 응원해 준 후배들아 고마워.", "힘들었던 나를 기다려 줘서 고마워.", "교실 형광등 하나 깜빡이던 거, 결국 끝까지 안 고쳐졌네.", "우리 반 화이트보드 마커, 늘 안 나오던 거 기억나지?", "네가 준 머리끈, 아직 손목에 있어.", "처음으로 누군가를 진심으로 응원해 봤어. 너를.", "어디서든 너답게 살아.", "야, 우리 진짜 졸업한다.", "같이 걱정하고 같이 기뻐해 준 모든 순간에 감사해.", "이 학교에서 배운 가장 큰 건 너희였어.", "눈 오는 날 몰래 만든 눈사람, 교장 선생님이 칭찬하셨대.", "네 손글씨로 쓴 응원 쪽지, 수능 날 필통에 넣어 갔어.", "천천히 가도 괜찮아. 우리는 다 다른 속도로 가니까.", "선생님, 그때 혼내 주셔서 감사해요. 덕분에 여기 있어요.", "교실 뒤편 사물함 위에서 낮잠 자던 너, 이제 어디서 잘래.", "다 같이 모여 앉은 이 강당, 오늘따라 따뜻하다.", "우리가 웃던 소리가 이 복도에 오래 남았으면.", "다시 열일곱이 된다면, 너한테 더 빨리 말 걸 거야.", "처음이자 마지막인 이 날을 함께해서 행복해.", "작은 일에도 크게 웃어 주던 너희, 그게 큰 힘이었어.", "나중에 커서 꼭 다시 이 교실에 와 보자.", "너의 모든 날을 응원해.", "선생님, 사랑합니다. 이 말 꼭 하고 싶었어요.", "늘 곁에 있어서 몰랐던 소중함, 이제 알 것 같아.", "너희와 함께한 3년, 내 인생의 봄이었다.", "그동안 정말 고마웠어. 그리고 앞으로도 잘 부탁해.", "여기, 우리의 이야기가 있었다.", "교복 주머니에 넣어 둔 사탕 껍질까지 추억이 됐다.", "마지막 급식, 그 맛 꼭 기억해 둘게.", "선생님이 웃으면 교실 전체가 환해졌어요.", "우리 반이라서, 너라서 좋았어.", "졸업 축하해. 우리의 다음 장면도 기대할게."].filter(t=>!sensitive(t));
const sampleMsgs=()=>SAMPLE.map(text=>({id:uid(),text,ok:true,s:1}));
let D=null;
try{D=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!D||!Array.isArray(D.msgs))D={set:{},msgs:sampleMsgs()};
D=normalize(D);
if((D.set.v||0)<2){D.set.gap=DEF.gap;D.set.dur=DEF.dur;D.set.loop=true;D.set.v=2}
let saveT=0;
const save=()=>{if(cloud.user){push();return}clearTimeout(saveT);saveT=setTimeout(()=>{if(!cloud.doc){try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}}},250);push()};
const cloud={doc:null,dirty:false,t:0,user:null};
let push=()=>{};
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
const POST=['#fbf3cf','#f9dfe3','#dcefe4','#dde8f6','#f4e6d4','#ebe2f4'];const TAPE=['#e9b7c3','#b8d4e6','#d9c9a3','#c7dcb8'];
const S={
 sunset:{name:'노을 진 교실',amb:'motes'},
 burst:{name:'폭죽',amb:'stars'},
 balloon:{name:'풍선'},
 chat:{name:'단톡방'},
 spot:{name:'타자기',amb:'motes'},
 chalk:{name:'칠판',amb:'dust'},
 postit:{name:'롤링페이퍼'},
 plane:{name:'종이비행기'},
 star:{name:'별똥별',amb:'stars'},
 credits:{name:'커튼콜'},
 letter:{name:'편지',amb:'motes'}
};
const ORDER=Object.keys(S);
const layouts={
 1:[[960,510]],
 2:[[515,332],[1405,690]],
 3:[[485,305],[1450,370],[898,803]],
 4:[[545,269],[1310,795],[1460,330],[453,713]],
 5:[[340,260],[1270,772],[1580,294],[536,728],[962,366]]
};
function density(){return [2,3,4,5].includes(+D.set.density)?+D.set.density:4}
function mixed(){return D.set.mix&&stylesSel().length>1}
function batch(){return mixed()?Math.max(density(),Math.floor(+D.set.per||0)):Infinity}
function per(){return Math.max(D.set.gap,D.set.dur/density())}
function fillScene(t){
 const first=!cards.length;
 if(first){
   const rest=P.q.length-P.i;
   P.capacity=Math.min(density(),rest);
   P.slot=0;
   P.limit=Math.min(batch(),rest);
   if(rest===P.limit+1)P.limit++;
   P.mirror=Math.random()<.5;
 }
 const take=first?P.capacity:1;
 for(let j=0;j<take;j++){
   const m=P.q[P.i++],index=P.slot++%P.capacity;
   P.cnt++;
   const old=cards.find(c=>c.index===index);
   if(old){old.el.remove();cards.splice(cards.indexOf(old),1)}
   const [sx,sy]=layouts[P.capacity][index];
   const x=(P.mirror?1920-sx:sx)+R(-26,26),y=sy+R(-15,15);
   const r=div('card verse'),box=div('box',r),tx=div('tx',box,m.text);
   
   const slim=P.capacity===5&&sy<500;
   const w=slim?525:P.capacity===3?730:704;
   Object.assign(r.style,{left:x+'px',top:y+'px',width:w+'px'});
   r.style.setProperty('--delay',j*130+'ms');
   r.style.setProperty('--tilt',R(-2,2)+'deg');
   r.style.setProperty('--paper',pick(POST));
   let size=(cur==='chalk'?68:cur==='spot'?48:55)*(slim?.85:1);
   do{r.style.fontSize=size+'px';size-=2}while((r.offsetHeight>320||box.scrollWidth>w)&&size>=18);
   if(r.offsetHeight>320)r.style.setProperty('--fit',320/r.offsetHeight);
   if(cur==='plane'&&!layer.querySelector('.glider')){const glider=div('glider',layer);glider.onanimationend=()=>glider.remove()}
   if(cur==='burst')boom(x,y-95,pick(FIRE));
   if(cur==='star')sparkle(x,y-90,['#fff','#ffe7a6','#bcd0ff'],60);
   if(cur==='spot'||cur==='chalk'){
     const letters=[...m.text];tx.style.height=tx.offsetHeight+'px';tx.textContent='';
     add({index,el:r,born:t,die:Infinity,upd(c,age){
       const n=Math.min(letters.length,Math.floor(Math.max(0,age-j*130)/Math.min(45,1450/letters.length)));
       if(c.n!==n){tx.textContent=letters.slice(0,n).join('');c.n=n}
       if(n===letters.length)c.upd=null;
     }});
   }else add({index,el:r,born:t,die:Infinity});
 }
 const last=P.i>=P.q.length||P.cnt>=P.limit;
 P.next=t+(last?Math.max(D.set.dur,per()):per())*1000;
 if(P.i>=P.q.length)P.endAt=P.next;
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
  if(!q.length&&preview)q=sampleMsgs();
  return q;
}
function run(preview){
  const q=msgsFor(preview);if(!q.length)return false;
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
  const s=Math.round((D.set.hold?0:3.2)+Math.max(0,n-scenes*density())*per()+scenes*Math.max(D.set.dur,per())+(scenes-1)*1.4+2.1);
  $('#est').textContent=n?`약 ${Math.floor(s/60)}분 ${s%60}초`:'승인된 문구 없음';
  const w=D.msgs.length-n;$('#cnt').textContent=`승인 ${n} · 대기 ${w} · 전체 ${D.msgs.length}`;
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
 previewTimer=setTimeout(()=>{if(P?.preview)run(true)},300);
}
function renderList(){
  updatePreview();
  const rows=visible();
  list.innerHTML=rows.length?rows.map(m=>`<li data-id="${esc(m.id)}" class="${m.ok?'ok':''}"><label class="chk"><input type="checkbox" data-f="ok"${m.ok?' checked':''}><span>${m.ok?'승인':'대기'}</span></label><textarea maxlength="300" data-f="text" rows="2" aria-label="문구">${esc(m.text)}</textarea><button class="del" data-act="del">삭제</button></li>`).join(''):'<li class="empty">문구가 없습니다</li>';
  est();
}
list.addEventListener('change',e=>{
  const li=e.target.closest('li');const m=li&&D.msgs.find(x=>x.id===li.dataset.id);if(!m)return;const f=e.target.dataset.f;
  if(f==='ok'){m.ok=e.target.checked;li.classList.toggle('ok',m.ok);li.querySelector('.chk span').textContent=m.ok?'승인':'대기'}else {
    if(sensitive(e.target.value)||/[|]/.test(e.target.value)){e.target.value=m.text;toast('이름과 개인정보를 빼 주세요.');return}
    m.text=e.target.value;m.ok=false;li.classList.remove('ok');li.querySelector('input').checked=false;li.querySelector('.chk span').textContent='대기';
  }
  save();est();updatePreview();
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
  const name=f.name.toLowerCase();
  try{
    if(/\.xlsx?$/.test(name)){
      toast('엑셀 파일을 읽는 중…');const X=await loadXLSX();
      const wb=X.read(await f.arrayBuffer(),{type:'array',sheetRows:1002});const ws=wb.Sheets[wb.SheetNames[0]];
      addRows(X.utils.sheet_to_json(ws,{header:1,defval:'',raw:false}),'엑셀');
    }else{
      const txt=await f.text();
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
$('#okall').onclick=()=>{if(!confirm('학생 이름과 개인정보가 없는지 모두 확인했나요? 확인한 문구만 승인해 주세요.'))return;visible().forEach(m=>m.ok=true);save();renderList()};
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
$('#imp').onchange=e=>{const f=e.target.files[0];if(f?.size>5242880)return toast('5MB 이하 백업을 선택해 주세요.');if(f)f.text().then(load);e.target.value=''};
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
function flush(){
 clearTimeout(cloud.t);
 if(!cloud.doc||!cloud.dirty)return saving;
 const ref=cloud.doc,revision=cloud.revision;
 const payload={set:D.set,msgs:D.msgs,policy:'2026-12-15',updatedAt:firebase.firestore.FieldValue.serverTimestamp()};
 saving=ref.set(payload).then(()=>{
 if(cloud.doc===ref&&revision===cloud.revision){cloud.dirty=false;st('내 상영관 · 저장됨')}
 }).catch(()=>{if(cloud.doc===ref)st('저장 실패 · 백업해 주세요')});
 return saving;
}
push=()=>{
 if(!cloud.doc)return;
 cloud.revision=(cloud.revision||0)+1;
 cloud.dirty=true;st('저장 중…');clearTimeout(cloud.t);cloud.t=setTimeout(flush,500);
};
window.addEventListener('beforeunload',e=>{if(cloud.dirty){flush();e.preventDefault();e.returnValue=''}});
function refresh(){
 syncDensity();
 for(const [id,k] of [['gap','gap'],['dur','dur'],['per','per'],['sub','sub'],['title-in','title'],['end','end']])$('#'+id).value=D.set[k];
 for(const k of ['mix','shuffle','loop','hold','fs'])$('#'+k).checked=!!D.set[k];
 after('gap');renderStyles();renderList();if(!body.classList.contains('play'))run(true);
}
function onUser(u){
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
 unsub=ref.onSnapshot(snap=>{
 if(cloud.user!==u||snap.metadata.hasPendingWrites||cloud.dirty)return;
 if(!snap.exists&&snap.metadata.fromCache)return;
 $('main').inert=false;
 if(!snap.exists){
   D=normalize({msgs:[]});cloud.doc=ref;refresh();push();return;
 }
 cloud.doc=ref;D=normalize(snap.data());st('내 상영관 · 저장됨');refresh();
 },()=>{$('main').inert=false;cloud.doc=null;st('연결 실패 · 다시 로그인하세요')});
}
function openLogin(join){
 joining=join;form.reset();$('#lerr').textContent='';
 $('#loginTitle').textContent=join?'선생님 회원가입':'선생님 로그인';
 $('#lgo').textContent=join?'가입하기':'로그인';
 $('#joinFields').hidden=!join;$('#joinFields').disabled=!join;
 $('#lpw').autocomplete=join?'new-password':'current-password';
 $('#loginhint').textContent=join?'실명, 학교명, 이메일을 쓰지 마세요. 영문 소문자와 숫자, 밑줄로 아이디를 만드세요. 이메일 없이 가입해 비밀번호를 잊으면 복구하기 어려워요.':'가입한 아이디로 내 문구와 설정을 불러와요. 공용 PC에서는 꼭 로그아웃하세요.';
 dlg.showModal();$('#lid').focus();
}
$('#signup').onclick=()=>openLogin(true);
$('#loginbtn').onclick=async()=>{
 if(!cloud.user)return openLogin(false);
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
 if(pw.length<10||pw!==$('#repeat').value)return $('#lerr').textContent='10자 이상인 비밀번호를 두 칸에 똑같이 입력해 주세요.';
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
 if(!remove&&next.length<10)return $('#manageError').textContent='새 비밀번호는 10자 이상 입력해 주세요.';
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
boot().catch(()=>st('체험 모드 · 로그인 연결 확인 필요'));
}

function resetControls(){
 const paused=P.paused;
 $('#pause').setAttribute('aria-label',paused?'계속 재생':'일시정지');
 $('#pause path').setAttribute('d',paused?'M7 5L19 12 7 19Z':'M8 5v14M16 5v14');
 $('#h-pause').textContent=paused?'계속':'일시정지';
}
$('#pause').onclick=togglePause;
$('#skip').onclick=()=>{if(P.paused)togglePause();next()};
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
(document.fonts?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,500))]):Promise.resolve()).then(init,init);
}
