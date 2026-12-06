'use strict';
// 우리 반: 첫 화면(아이콘) → 반 코드 넣기 / 우리 반 전시관 / 선생님(로그인 → 학급 만들기 · 제출물 확인)
window.addEventListener('playground-ready',()=>{
const P=window.Playground,{element:E,button:B}=P,config=window.CLASSROOM_CONFIG||{};
const online=Boolean(config.url&&config.key),params=new URLSearchParams(location.search);
const section=E('section');section.id='classroom';
const back='<button class="back quiet" data-go="hub" type="button">← 우리 반 처음으로</button>';
section.innerHTML=`
<div class="section-title"><span class="kicker">서로의 상상을 만나요</span><h2>우리 반</h2><p id="connection-note"></p><div class="teacher-chip"><button id="teacher-chip" type="button" class="secondary">🧑‍🏫 선생님 로그인</button></div></div>
<div class="room-view" data-view="hub">
 <div class="room-doors">
  <button class="door door-student" data-go="student" type="button"><span class="door-icon" aria-hidden="true">🎒</span><b>반 코드 넣기</b><small>선생님께 작품을 보내요</small></button>
  <button class="door door-gallery" data-go="gallery" type="button"><span class="door-icon" aria-hidden="true">🖼️</span><b>우리 반 전시관</b><small>친구들 작품을 구경해요</small></button>
  <button class="door door-stage" data-go="stage" type="button"><span class="door-icon" aria-hidden="true">🎭</span><b>우리 반 무대</b><small>장난감들이 노래에 맞춰 춤춰요</small></button>
  <button class="door door-teacher" data-go="teacher" type="button"><span class="door-icon" aria-hidden="true">🧑‍🏫</span><b>선생님</b><small>학급 만들기 · 제출물 확인</small></button>
 </div>
</div>

<div class="room-view" data-view="student" hidden>${back}
 <div class="panel">
  <h3>🎒 반 코드 넣기</h3>
  <div class="student-bar"><label>선생님이 알려 준 반 코드 (숫자 6개)<input id="room-code" maxlength="6" inputmode="numeric" pattern="[0-9]{6}" autocomplete="off" placeholder="예: 123456"></label><button id="join-room" type="button">반 코드 기억하기</button></div>
  <p id="room-status" role="status"></p>
  <p class="hint">반 코드를 기억한 뒤, <a href="#portfolio">내 작품함</a>에서 작품을 골라 ‘선생님께 제출’을 눌러요.</p>
 </div>
 <div id="my-submits" class="panel" hidden><h3>내가 보낸 작품</h3><p class="hint">선생님이 확인하면 한마디가 보이고, 전시하면 전시관에 올라가요.</p><ul id="my-submit-list" class="submit-list"></ul></div>
</div>

<div class="room-view" data-view="gallery" hidden>${back}
 <div id="exhibition" class="panel">
  <h3>🖼️ 우리 반 전시관</h3>
  <p id="exhibition-message">반 코드를 넣으면 선생님이 전시한 친구들의 작품을 볼 수 있어요.</p>
  <div class="student-bar" id="gallery-code-bar"><label>반 코드 (숫자 6개)<input id="gallery-code" maxlength="6" inputmode="numeric" autocomplete="off" placeholder="예: 123456"></label><button id="gallery-open" type="button">전시관 열기</button></div>
  <button id="exhibition-refresh" class="secondary" type="button" hidden>전시관 새로 보기</button>
  <div id="exhibition-gallery" class="gallery-grid"></div>
 </div>
</div>

<div class="room-view" data-view="stage" hidden>${back}
 <div class="panel" id="class-stage">
  <h3>🎭 우리 반 무대</h3>
  <p id="stage-msg" class="hint">장난감 무대에서 보낸 친구들의 장난감이 같은 노래끼리 무대에 올라 함께 춤춰요.</p>
  <div class="student-bar" id="stage-code-bar" hidden><label>반 코드 (숫자 6개)<input id="stage-code" maxlength="6" inputmode="numeric" autocomplete="off" placeholder="예: 123456"></label><button id="stage-open" type="button">무대 열기</button></div>
  <div id="stage-songs" class="choices pic-choices song-choices" role="group" aria-label="노래 고르기"></div>
  <div class="stage-wrap"><canvas id="stage-canvas" width="960" height="540" aria-label="우리 반 장난감 무대"></canvas></div>
  <div class="choices center"><button id="stage-play" type="button">▶ 공연 시작</button><button id="stage-stop" class="secondary" type="button">■ 멈추기</button></div>
 </div>
</div>

<div class="room-view" data-view="teacher" hidden>${back}
 <div class="panel narrow">
  <h3>🧑‍🏫 선생님 로그인</h3>
  <p class="hint">등록된 선생님 계정으로 로그인하면 학급을 만들고 제출물을 확인할 수 있어요.</p>
  <form id="teacher-login-form"><label>선생님 이메일<input id="teacher-email" type="email" autocomplete="username" required></label><label>비밀번호<input id="teacher-password" type="password" autocomplete="current-password" required></label><button id="teacher-signin" type="submit">로그인</button></form>
  <p id="login-status" role="status"></p>
 </div>
</div>

<div class="room-view" data-view="menu" hidden>
 <div class="menu-top"><p id="teacher-hello"></p><button id="teacher-signout" class="quiet" type="button">로그아웃</button></div>
 <div class="room-doors pair">
  <button class="door door-create" data-go="create" type="button"><span class="door-icon" aria-hidden="true">🏫</span><b>새 온라인 학급 만들기</b><small>반 코드를 만들고 비밀번호를 정해요</small></button>
  <button class="door door-review" data-go="review" type="button"><span class="door-icon" aria-hidden="true">📬</span><b>온라인 제출물 확인</b><small>작품을 보고 한마디 · 전시해요</small></button>
  <button class="door door-manage" data-go="manage" type="button"><span class="door-icon" aria-hidden="true">🗂️</span><b>내 학급 관리</b><small>이름 · 비밀번호 · QR · 지우기</small></button>
 </div>
</div>

<div class="room-view" data-view="manage" hidden><button class="back quiet" data-go="menu" type="button">← 선생님 메뉴</button>
 <div class="panel">
  <h3>🗂️ 내 학급 관리</h3>
  <p class="hint">내가 만든 학급이에요. 로그인한 선생님은 학급 비밀번호 없이 제출물을 볼 수 있어요.</p>
  <p id="manage-status" role="status"></p>
  <div id="manage-list" class="manage-list"></div>
 </div>
 <details class="panel"><summary>다른 기기에서 만든 학급 가져오기</summary><p class="hint">로그인하기 전에 만든 학급은 반 코드와 학급 비밀번호로 내 학급에 넣을 수 있어요.</p><div class="student-bar"><label>반 코드<input id="claim-code" maxlength="6" inputmode="numeric" autocomplete="off"></label><label>학급 비밀번호<input id="claim-key" type="password" maxlength="30" autocomplete="off"></label><button id="claim-room" type="button">내 학급으로 가져오기</button></div></details>
</div>

<div class="room-view" data-view="create" hidden><button class="back quiet" data-go="menu" type="button">← 선생님 메뉴</button>
 <div class="panel narrow">
  <h3>🏫 새 온라인 학급 만들기</h3>
  <label>학급 이름<input id="class-title" maxlength="30" placeholder="예: 1학년 상상반"></label>
  <label>학급 비밀번호 정하기 (6~30자)<input id="new-class-password" type="password" maxlength="30" autocomplete="new-password" placeholder="선생님만 아는 비밀번호"></label>
  <label>학급 비밀번호 한 번 더<input id="new-class-password2" type="password" maxlength="30" autocomplete="new-password"></label>
  <button id="create-class" type="button">학급 만들기</button>
  <p id="create-status" role="status"></p>
  <p class="hint">학급 비밀번호는 학생에게 알려 주지 마세요. 잊으면 되찾을 수 없어요.</p>
 </div>
 <div id="create-result" class="panel" hidden><h3>반 코드</h3><p class="big-code" id="new-code"></p><p class="hint">학생에게는 반 코드나 아래 학생 입장 QR만 알려 주세요.</p><div id="class-links" class="qr-row"></div></div>
</div>

<div class="room-view" data-view="review" hidden><button class="back quiet" data-go="menu" type="button">← 선생님 메뉴</button>
 <div class="panel">
  <h3>📬 온라인 제출물 확인</h3>
  <div class="student-bar"><label>반 코드 (숫자 6개)<input id="teacher-room-code" maxlength="6" inputmode="numeric" autocomplete="off" placeholder="예: 123456"></label><label>학급 비밀번호<input id="teacher-key" type="password" maxlength="30" autocomplete="current-password" placeholder="학급을 만들 때 정한 비밀번호"></label><button id="teacher-load" type="button">제출물 확인</button></div>
  <p id="teacher-status" role="status"></p>
  <div id="review-links" class="qr-row"></div>
 </div>
 <div class="panel">
  <div class="teacher-scroll"><table class="progress-table"><thead><tr><th>학생</th><th>모양</th><th>춤</th><th>관찰</th><th>동물</th><th>방울</th><th>히어로</th><th>숨바꼭질</th><th>마법봉</th></tr></thead><tbody id="progress-body"></tbody></table></div>
  <label class="filter">주제 골라 보기<select id="teacher-filter"><option value="all">모든 주제</option>${Object.entries(P.TOPICS_ALL).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label>
  <div id="teacher-gallery" class="gallery-grid"></div>
 </div>
 <details class="panel file-tools"><summary>작품 파일로 모아 보기 (인터넷 없이)</summary><p class="hint">학생이 내려받은 작품 파일을 여러 개 골라 모아 볼 수 있어요. 이 기기에만 보관돼요.</p><div class="choices"><label class="button secondary">학생 작품 파일 모아오기<input id="teacher-import" type="file" accept=".json,application/json" multiple hidden></label><button id="teacher-export" class="secondary" type="button">모은 작품 파일 받기</button><button id="teacher-clear" class="quiet" type="button">기기에 모은 작품 비우기</button></div></details>
</div>`;
document.querySelector('#materials').before(section);
const q=s=>section.querySelector(s);

// ---- 화면 전환 ----
let teacherAccess='',teacherEmail='';
try{const s=JSON.parse(sessionStorage.getItem('imagination-teacher-session')||'null');if(s&&s.exp>Date.now()){teacherAccess=s.token;teacherEmail=s.email}}catch{}
function go(view,init){if(['menu','create','review','manage'].includes(view)&&!teacherAccess)view='teacher';if(view==='teacher'&&teacherAccess)view='menu';
 section.querySelectorAll('.room-view').forEach(v=>{v.hidden=v.dataset.view!==view});section.dataset.view=view;
 const v=q(`.room-view[data-view="${view}"]`);v.classList.remove('view-enter');void v.offsetWidth;v.classList.add('view-enter');
 if(view==='student')myStatus();if(view==='stage')window.dispatchEvent(new Event('class-stage'));if(view!=='stage')window.dispatchEvent(new Event('class-stage-leave'));if(view==='gallery')exhibit();if(view==='menu'||view==='review')loadMyRooms();if(view==='manage')renderManage(true);
 if(init)return;const t=v.querySelector('h3,.door');if(t&&view!=='hub'){t.setAttribute('tabindex','-1');t.focus({preventScroll:true})}
 section.querySelector('.section-title').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
section.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go)});
window.classroomGo=go;
window.classStageWorks=async()=>{const isToy=w=>w.topic==='toys'&&w.data&&Array.isArray(w.data.dance);if(cloud.length)return {mode:'teacher',works:cloud.filter(isToy)};const code=(P.readLocal('imagination-room','')||'').trim();if(!/^\d{6}$/.test(code))return {need:true};const r=await rpc('ip_room_exhibit',{p_code:code});return {mode:'class',works:r.filter(P.validWork).filter(isToy)}};
window.classStageSetCode=v=>{P.putLocal('imagination-room',v);q('#room-code').value=v;q('#gallery-code').value=v};

q('#connection-note').textContent=online?'작품은 먼저 선생님께 보내요. 선생님이 전시한 작품만 친구들에게 보여요.':'온라인 작품함 연결 준비 중이에요. 지금은 작품 파일을 내려받아 선생님께 전달해요.';
const savedRoom=params.get('class')||P.readLocal('imagination-room','');
q('#room-code').value=savedRoom;q('#gallery-code').value=savedRoom;
if(params.get('class')&&/^\d{6}$/.test(params.get('class')))P.putLocal('imagination-room',params.get('class'));
q('#teacher-room-code').value=P.readLocal('imagination-teacher-room','');
q('#teacher-room-code').onchange=()=>P.putLocal('imagination-teacher-room',q('#teacher-room-code').value.trim());

async function rpc(name,args,auth){if(!online)throw Error('온라인 저장소가 아직 연결되지 않았어요. 작품 파일로 전달해 주세요.');const headers={apikey:config.key,'Content-Type':'application/json'};if(auth&&!teacherAccess)throw Error('먼저 선생님 계정으로 로그인해 주세요.');if(teacherAccess)headers.Authorization='Bearer '+teacherAccess;const r=await fetch(config.url+'/rest/v1/rpc/'+name,{method:'POST',headers,body:JSON.stringify(args),signal:AbortSignal.timeout(20000)});if(!r.ok){const body=await r.json().catch(()=>({}));if(r.status===401&&teacherAccess){signOut();go('teacher');throw Error('로그인이 끝났어요. 다시 로그인해 주세요.')}throw Error(body.message||'연결하지 못했어요. 반 코드와 학급 비밀번호를 확인해 주세요.')}return r.json()}

// ---- 학생 ----
q('#join-room').onclick=()=>{const v=q('#room-code').value.trim();if(!/^\d{6}$/.test(v)){q('#room-status').textContent='반 코드는 숫자 6개예요. 다시 확인해 주세요.';return}P.putLocal('imagination-room',v);q('#gallery-code').value=v;q('#room-status').textContent='반 코드를 기억했어요! 이제 내 작품함에서 작품을 보낼 수 있어요.';myStatus()};
window.classroomSubmit=async w=>{const status=document.querySelector('#portfolio-status');if(!online){status.textContent='온라인 제출은 아직 연결 중이에요. ‘작품 파일 받기’로 내려받아 선생님께 전달해 주세요.';return}const code=(P.readLocal('imagination-room','')||'').trim();if(!/^\d{6}$/.test(code)){status.textContent='우리 반에서 숫자 6개 반 코드를 먼저 넣어 주세요.';location.hash='classroom';setTimeout(()=>{go('student');q('#room-code').focus()},50);return}status.textContent='작품을 보내고 있어요…';try{const secrets=P.readLocal('imagination-submit-secrets',{});const key=code+':'+w.id;const token=secrets[key]||crypto.randomUUID()+crypto.randomUUID();secrets[key]=token;if(!P.putLocal('imagination-submit-secrets',secrets))throw Error('이 기기에서 제출 열쇠를 보관하지 못했어요. 작품 파일을 이용해 주세요.');await rpc('ip_submit',{p_code:code,p_token:token,p_work:w});status.textContent='선생님께 보냈어요! 우리 반에서 선생님 한마디와 전시를 확인할 수 있어요. 고쳐서 다시 보내면 최신 작품으로 바뀌어요.'}catch(err){status.textContent='보내지 못했어요. '+err.message}};
async function myStatus(){const code=(P.readLocal('imagination-room','')||'').trim(),box=q('#my-submits');if(!online||!code){box.hidden=true;return}const secrets=P.readLocal('imagination-submit-secrets',{}),items=Object.entries(secrets).filter(([k])=>k.startsWith(code+':')).map(([k,token])=>({id:k.slice(code.length+1),token})).slice(0,100);if(!items.length){box.hidden=true;return}try{const r=await rpc('ip_my_status',{p_code:code,p_items:items});const ul=q('#my-submit-list');ul.replaceChildren();r.forEach(w=>{const li=E('li');li.append(E('b',w.title),E('span',' '+(P.TOPICS_ALL[w.topic]||''),'topic'),E('span',w.published?'🎉 전시 중':'선생님 확인 중',w.published?'badge on':'badge'));if(w.feedback)li.append(E('p','선생님 한마디: '+w.feedback,'feedback'));ul.append(li)});box.hidden=!r.length}catch{box.hidden=true}}

// ---- 전시관 ----
q('#gallery-open').onclick=()=>{const v=q('#gallery-code').value.trim();if(!/^\d{6}$/.test(v)){q('#exhibition-message').textContent='반 코드는 숫자 6개예요. 다시 확인해 주세요.';return}P.putLocal('imagination-room',v);q('#room-code').value=v;exhibit()};
q('#exhibition-refresh').onclick=()=>exhibit();
async function exhibit(){const token=params.get('work')||params.get('gallery'),code=(P.readLocal('imagination-room','')||'').trim();q('#gallery-code-bar').hidden=Boolean(token||/^\d{6}$/.test(code)||cloud.length);if(!online){q('#exhibition-message').textContent='온라인 전시관 연결을 준비 중이에요.';return}if(!token&&!/^\d{6}$/.test(code)&&!cloud.length)return;q('#exhibition-refresh').hidden=false;q('#exhibition-message').textContent='전시관을 여는 중이에요…';try{const teacherView=!token&&cloud.length>0;const r=teacherView?cloud:(token?await rpc('ip_exhibit',{p_token:token,p_single:params.has('work')}):await rpc('ip_room_exhibit',{p_code:code}));q('#exhibition-message').textContent=teacherView?`선생님 화면: 제출한 작품 ${r.length}개를 모두 보여요(전시하지 않은 작품 포함). 학생 화면에는 ‘전시하기’를 누른 작품만 보여요.`:r.length?`작품 ${r.length}개가 걸려 있어요. 친구의 생각을 살펴보고 서로 소개해요.`:(token?'전시된 작품이 없거나 공유가 끝난 링크예요.':'아직 전시된 작품이 없어요. 선생님이 전시하면 여기에 나타나요.');const grid=q('#exhibition-gallery');grid.replaceChildren();const valid=r.filter(P.validWork),zoo=valid.filter(w=>w.topic==='animal'&&w.data&&w.data.animal);if(window.renderAnimalCorner&&!params.has('work')){window.renderAnimalCorner(grid,zoo,P);const rest=valid.filter(w=>!zoo.includes(w));if(rest.length){const hh=document.createElement('h3');hh.className='gallery-head';hh.textContent='🖼️ 친구들의 다른 작품';grid.append(hh)}}(window.renderAnimalCorner&&!params.has('work')?valid.filter(w=>!zoo.includes(w)):valid).forEach(w=>{const c=P.card(w,false);window.attachMotion&&window.attachMotion(c,w);['상상이 멋져요','이 부분이 재미있어요'].forEach(t=>c.append(B(t,()=>{let stamp=c.querySelector('.stamp-message');if(!stamp){stamp=E('p',undefined,'stamp-message');c.append(stamp)}stamp.textContent=t+'! 이 마음을 친구에게 직접 말해 주세요.'})));grid.append(c)})}catch(e){q('#exhibition-message').textContent='전시관을 열지 못했어요. '+e.message}}

// ---- 선생님 로그인 ----
function saveSession(token,expiresIn){sessionStorage.setItem('imagination-teacher-session',JSON.stringify({token,email:teacherEmail,exp:Date.now()+Math.max(60,(expiresIn||3600)-60)*1000}))}
function signOut(){teacherAccess='';teacherEmail='';sessionStorage.removeItem('imagination-teacher-session');q('#teacher-key').value='';cloud=[];myRooms=[];renderTeacher();chip()}
q('#teacher-login-form').onsubmit=async e=>{e.preventDefault();if(!online){q('#login-status').textContent='온라인 저장소가 아직 연결되지 않았어요.';return}q('#teacher-signin').disabled=true;q('#login-status').textContent='로그인하는 중이에요…';try{const r=await fetch(config.url+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:config.key,'Content-Type':'application/json'},body:JSON.stringify({email:q('#teacher-email').value.trim(),password:q('#teacher-password').value}),signal:AbortSignal.timeout(20000)});const data=await r.json();if(!r.ok)throw Error('이메일과 비밀번호를 확인해 주세요.');teacherAccess=data.access_token;teacherEmail=q('#teacher-email').value.trim();saveSession(teacherAccess,data.expires_in);q('#teacher-password').value='';q('#login-status').textContent='';go('menu')}catch(err){q('#login-status').textContent=err.message}finally{q('#teacher-signin').disabled=false}};
q('#teacher-signout').onclick=()=>{signOut();go('hub')};
let myRooms=[];
async function loadMyRooms(){q('#teacher-hello').textContent=(teacherEmail||'선생님')+' 선생님, 무엇을 할까요?';try{myRooms=await rpc('ip_my_rooms',{},true)}catch{myRooms=[]}chip()}
function chip(){const b=q('#teacher-chip');b.textContent=teacherAccess?'🧑‍🏫 '+(teacherEmail||'선생님').split('@')[0]+' 선생님 · 학급 관리':'🧑‍🏫 선생님 로그인'}
q('#teacher-chip').onclick=()=>go(teacherAccess?'manage':'teacher');
async function renderManage(reload){const box=q('#manage-list'),st=q('#manage-status');if(reload){st.textContent='학급을 불러오는 중이에요…';await loadMyRooms();st.textContent=''}box.replaceChildren();if(!myRooms.length){box.append(E('p','아직 만든 학급이 없어요. 선생님 메뉴에서 ‘새 온라인 학급 만들기’를 눌러요.','empty'));return}
 myRooms.forEach(r=>{const card=E('article',undefined,'manage-card');const top=E('div',undefined,'manage-top');top.append(E('span',r.code,'room-code big'),E('b',r.title,'manage-title'));const stat=E('p',`친구 ${r.students||0}명 · 제출 ${r.works||0}개 · 전시 ${r.shown||0}개`,'manage-stat');const act=E('div',undefined,'choices');const extra=E('div',undefined,'manage-extra');
  act.append(B('📬 제출물 보기',()=>{q('#teacher-room-code').value=r.code;P.putLocal('imagination-teacher-room',r.code);q('#teacher-key').value='';go('review');loadCloud()},''),B('📱 QR 보기',()=>{extra.replaceChildren();links(extra,r)}),B('✏️ 이름 바꾸기',()=>{extra.replaceChildren();const i=E('input');i.maxLength=30;i.value=r.title;i.setAttribute('aria-label','새 학급 이름');extra.append(i,B('저장',async()=>{try{await rpc('ip_room_update',{p_code:r.code,p_title:i.value.trim(),p_password:null},true);st.textContent='학급 이름을 바꿨어요.';renderManage(true)}catch(e){st.textContent=e.message}},''))}),B('🔑 비밀번호 바꾸기',()=>{extra.replaceChildren();const a=E('input'),b2=E('input');[a,b2].forEach((x,k)=>{x.type='password';x.maxLength=30;x.placeholder=k?'한 번 더':'새 학급 비밀번호 (6~30자)';x.autocomplete='new-password'});extra.append(a,b2,B('저장',async()=>{if(a.value.length<6){st.textContent='학급 비밀번호는 6~30자로 정해 주세요.';return}if(a.value!==b2.value){st.textContent='두 비밀번호가 서로 달라요.';return}try{await rpc('ip_room_update',{p_code:r.code,p_title:null,p_password:a.value},true);st.textContent='학급 비밀번호를 바꿨어요.';extra.replaceChildren()}catch(e){st.textContent=e.message}},''))}),B('🗑️ 학급 지우기',async()=>{const ok=prompt(`‘${r.title}’ 학급과 제출된 작품 ${r.works||0}개가 모두 지워지고 되돌릴 수 없어요.\n지우려면 반 코드 ${r.code}를 입력해 주세요.`);if(ok===null)return;if(ok.trim()!==r.code){st.textContent='반 코드가 달라서 지우지 않았어요.';return}try{await rpc('ip_room_delete',{p_code:r.code},true);st.textContent='학급을 지웠어요.';renderManage(true)}catch(e){st.textContent=e.message}},'quiet'));
  card.append(top,stat,act,extra);box.append(card)})}
q('#claim-room').onclick=async()=>{const c=q('#claim-code').value.trim(),k=q('#claim-key').value;if(!/^\d{6}$/.test(c)){q('#manage-status').textContent='숫자 6개 반 코드를 넣어 주세요.';return}try{await rpc('ip_room_claim',{p_code:c,p_key:k},true);q('#claim-key').value='';q('#manage-status').textContent='내 학급으로 가져왔어요.';renderManage(true)}catch(e){q('#manage-status').textContent=e.message}};

// ---- 학급 만들기 ----
function links(box,info){box.replaceChildren(P.qrBlock(P.SITE+'?class='+encodeURIComponent(info.code)+'#classroom','학생 입장 QR'),P.qrBlock(P.SITE+'?gallery='+encodeURIComponent(info.gallery)+'#classroom','학급 전시 QR'))}
q('#create-class').onclick=async()=>{const st=q('#create-status'),pw=q('#new-class-password').value,pw2=q('#new-class-password2').value;if(pw.length<6||pw.length>30){st.textContent='학급 비밀번호는 6~30자로 정해 주세요.';return}if(pw!==pw2){st.textContent='두 비밀번호가 서로 달라요. 다시 입력해 주세요.';return}q('#create-class').disabled=true;st.textContent='학급을 만드는 중이에요…';try{const r=await rpc('ip_create_room',{p_title:q('#class-title').value.trim()||'우리 반 상상 놀이터',p_password:pw},true);q('#new-code').textContent=r.code;links(q('#class-links'),r);q('#create-result').hidden=false;q('#teacher-room-code').value=r.code;P.putLocal('imagination-teacher-room',r.code);q('#new-class-password').value='';q('#new-class-password2').value='';st.textContent='학급을 만들었어요!';q('#create-result').scrollIntoView({block:'nearest'})}catch(e){st.textContent=e.message}finally{q('#create-class').disabled=false}};

// ---- 제출물 확인 ----
let collected=P.readLocal('imagination-collected',[]),cloud=[];if(!Array.isArray(collected))collected=[];
function allWorks(){const map=new Map(collected.map(w=>[w.id,w]));cloud.forEach(w=>map.set(w.id,w));return [...map.values()]}
const tcode=()=>q('#teacher-room-code').value.trim(),tkey=()=>q('#teacher-key').value;
function renderTeacher(){const all=allWorks(),people=new Map();all.forEach(w=>{const key=w.student.number+' '+w.student.nickname;if(!people.has(key))people.set(key,{});people.get(key)[w.topic]=(people.get(key)[w.topic]||0)+1});const tbody=q('#progress-body');tbody.replaceChildren();[...people].sort((a,b)=>parseInt(a[0])-parseInt(b[0])).forEach(([name,topics])=>{const tr=E('tr');tr.append(E('td',name));Object.keys(P.TOPICS_ALL).forEach(k=>tr.append(E('td',topics[k]?`${topics[k]}개`:'–')));tbody.append(tr)});const gallery=q('#teacher-gallery');gallery.replaceChildren();all.filter(w=>q('#teacher-filter').value==='all'||w.topic===q('#teacher-filter').value).forEach(w=>{const card=P.card(w,false);window.attachMotion&&window.attachMotion(card,w);card.append(B('작품 파일 받기',()=>P.saveJSON({format:'imagination-work',works:[w]},`student-${w.student.number}-${w.topic}.json`)));if(w.cloud){if(w.published)card.classList.add('is-published');const feedback=E('input');feedback.maxLength=120;feedback.placeholder='학생에게 전할 한마디';feedback.value=w.feedback||'';feedback.setAttribute('aria-label','선생님 한마디');const review=async publish=>{try{await rpc('ip_review',{p_code:tcode(),p_key:tkey(),p_id:w.id,p_feedback:feedback.value,p_publish:publish});await loadCloud()}catch(e){q('#teacher-status').textContent=e.message}};card.append(feedback,B(w.published?'전시 내리기':'전시하기',()=>review(!w.published),w.published?'secondary':''),B('한마디 저장',()=>review(w.published)),B('온라인 작품 삭제',async()=>{if(!confirm('이 제출물을 삭제할까요? 전시관에서도 사라지고 되돌릴 수 없어요.'))return;try{await rpc('ip_delete_work',{p_code:tcode(),p_key:tkey(),p_id:w.id});await loadCloud()}catch(e){q('#teacher-status').textContent=e.message}},'quiet'));if(w.published&&w.share)card.append(P.qrBlock(P.SITE+'?work='+encodeURIComponent(w.share)+'#classroom','이 작품 공유 QR'))}gallery.append(card)});if(!all.length)gallery.append(E('p','반 코드와 학급 비밀번호를 넣고 ‘제출물 확인’을 눌러 주세요.','empty'))}
async function loadCloud(){if(!/^\d{6}$/.test(tcode())){q('#teacher-status').textContent='숫자 6개 반 코드를 넣어 주세요.';return}if(!tkey()&&!myRooms.some(r=>r.code===tcode())){q('#teacher-status').textContent='학급 비밀번호를 넣어 주세요. (내가 만든 학급은 비밀번호 없이 열려요)';return}q('#teacher-status').textContent='제출물을 불러오는 중이에요…';try{const r=await rpc('ip_teacher_read',{p_code:tcode(),p_key:tkey()});cloud=r.works.filter(P.validWork).map(w=>({...w,cloud:true}));P.putLocal('imagination-teacher-room',tcode());links(q('#review-links'),r);renderTeacher();q('#teacher-status').textContent=`${r.title} · 제출물 ${cloud.length}개`}catch(e){cloud=[];renderTeacher();q('#teacher-status').textContent=e.message}}
q('#teacher-load').onclick=loadCloud;q('#teacher-key').onkeydown=e=>{if(e.key==='Enter')loadCloud()};
q('#teacher-filter').onchange=renderTeacher;
q('#teacher-import').onchange=async e=>{try{const list=await P.parseWorkFiles(e.target.files);for(const w of list){const i=collected.findIndex(x=>x.id===w.id);if(i>=0)collected[i]=w;else collected.push(w)}const ok=P.putLocal('imagination-collected',collected);q('#teacher-status').textContent=`${list.length}개 작품을 모았어요.`+(ok?'':' 기기 저장 공간이 부족하니 모은 작품 파일을 내려받아 주세요.');renderTeacher()}catch(err){q('#teacher-status').textContent=err.message}e.target.value=''};
q('#teacher-export').onclick=()=>{if(allWorks().length)P.saveJSON({format:'imagination-work',works:allWorks()},'class-imagination-works.json');else q('#teacher-status').textContent='먼저 작품을 모아 주세요.'};
q('#teacher-clear').onclick=()=>{if(confirm('이 기기에 모은 작품을 비울까요? 원본 파일과 온라인 제출물은 남아요.')){collected=[];P.putLocal('imagination-collected',[]);renderTeacher()}};

if(!online){section.querySelectorAll('.door-student,.door-gallery').forEach(d=>d.disabled=true)}
renderTeacher();chip();if(teacherAccess)loadMyRooms();
go(params.has('work')||params.has('gallery')?'gallery':(params.get('class')?'student':'hub'),true);
window.addEventListener('hashchange',()=>{if(location.hash==='#classroom'&&section.dataset.view==='student')myStatus()});
});
