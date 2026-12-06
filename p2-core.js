'use strict';
// 상상 놀이터 2 공통: 화면 이동, 소리, 별 모으기, 그리기 도우미, 머리 그림(비눗방울 하늘)
let sound=true;try{sound=localStorage.getItem('imagination2-sound')!=='off'}catch{}
const P2={};
P2.$=s=>document.querySelector(s);P2.$$=s=>[...document.querySelectorAll(s)];
P2.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
P2.EMOJI='"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
P2.FONT='"Jua","Gowun Dodum","Malgun Gothic",sans-serif';
P2.rand=(a,b)=>a+Math.random()*(b-a);P2.pick=a=>a[Math.floor(Math.random()*a.length)];
P2.shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
P2.el=(tag,props={},...kids)=>{const e=document.createElement(tag);for(const[k,v]of Object.entries(props)){if(k==='class')e.className=v;else if(k==='text')e.textContent=v;else if(k.startsWith('on'))e[k]=v;else if(v!==false&&v!=null)e.setAttribute(k,v===true?'':v)}e.append(...kids);return e};
P2.point=(cv,e)=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*cv.width/r.width,y:(e.clientY-r.top)*cv.height/r.height}};

// ── 소리 ──
let actx=null;
P2.audio=()=>{try{actx??=new(window.AudioContext||window.webkitAudioContext)();if(actx.state!=='running')actx.resume();return actx}catch{return null}};
addEventListener('pointerdown',()=>{if(sound)P2.audio()},{capture:true});
P2.tone=(f=520,d=.12,type='sine',vol=.08,when=0,to=null)=>{if(!sound)return;const a=P2.audio();if(!a)return;const t=a.currentTime+when,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.03)};
P2.pop=()=>{P2.tone(880,.09,'triangle',.12,0,260);P2.tone(1500,.05,'sine',.05,.02)};
P2.chime=()=>[784,988,1319].forEach((f,i)=>P2.tone(f,.28,'sine',.07,i*.08));
P2.oops=()=>{P2.tone(330,.16,'triangle',.07);P2.tone(262,.22,'triangle',.07,.13)};
P2.fanfare=()=>[523,659,784,1047,784,1047].forEach((f,i)=>P2.tone(f,.2,'square',.035,i*.12));
P2.magic=()=>{for(let i=0;i<9;i++)P2.tone(1100+i*170,.14,'sine',.045,i*.045)};
P2.boing=()=>P2.tone(220,.25,'sine',.1,0,520);
P2.say=t=>{if(sound&&window.say)window.say(t)};
const soundBtn=P2.$('#sound2');
function syncSound(){soundBtn.setAttribute('aria-pressed',String(sound));soundBtn.textContent=sound?'🔊 소리 켜짐':'🔇 소리 꺼짐'}
soundBtn.onclick=()=>{sound=!sound;try{localStorage.setItem('imagination2-sound',sound?'on':'off')}catch{}if(!sound&&'speechSynthesis'in window)speechSynthesis.cancel();syncSound();if(sound)P2.chime()};
syncSound();
P2.$$('.say2').forEach(b=>{b.setAttribute('aria-label','질문 듣기');b.onclick=()=>{if(!sound){sound=true;syncSound()}P2.say(b.dataset.say)}});

// ── 별 모으기 ──
let stars=0;try{stars=+localStorage.getItem('imagination2-stars')||0}catch{}
const starCount=P2.$('#star-count'),starBadge=P2.$('#star-badge');starCount.textContent=stars;
P2.addStar=(n=1)=>{stars+=n;try{localStorage.setItem('imagination2-stars',stars)}catch{}starCount.textContent=stars;starBadge.classList.remove('bump');void starBadge.offsetWidth;starBadge.classList.add('bump')};

// ── 이름표 (상상 놀이터 1과 같은 이름표) ──
P2.who=()=>{try{const p=JSON.parse(localStorage.getItem('imagination-profile')||'null');if(p&&p.nickname)return p}catch{}return null};
{const p=P2.who(),h=P2.$('#hello2');if(p){h.textContent='';h.append(P2.el('b',{text:`${p.number?p.number+'번 ':''}${p.nickname}`}),', 오늘은 어떤 상상을 할까요? 🫧')}}

// ── 저장 ──
P2.save=(cv,name,title)=>{let src=cv;if(title){src=document.createElement('canvas');src.width=cv.width;src.height=cv.height+70;const c=src.getContext('2d');c.fillStyle='#fffdf7';c.fillRect(0,0,src.width,src.height);c.drawImage(cv,0,0);c.fillStyle='#2b2463';c.font=`34px ${P2.FONT}`;c.textAlign='center';c.textBaseline='middle';const p=P2.who();c.fillText(title+(p?`  ·  ${p.nickname}`:''),src.width/2,cv.height+36)}
 src.toBlob(b=>{if(!b)return;const a=P2.el('a',{href:URL.createObjectURL(b),download:name});document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)},'image/png');P2.chime()};

// ── 칩 버튼 묶음 ──
P2.chips=(host,items,get,set,opt={})=>{host.replaceChildren();const btns=items.map(([k,label,sw])=>{const b=P2.el('button',{type:'button','data-k':k,'aria-pressed':'false'});if(sw){const s=P2.el('span',{class:'sw','aria-hidden':'true'});s.style.background=sw;b.append(s)}b.append(label);b.onclick=()=>{set(k);sync()};host.append(b);return b});
 function sync(){const v=get();btns.forEach(b=>b.setAttribute('aria-pressed',String(Array.isArray(v)?v.includes(b.dataset.k):v===b.dataset.k)))}sync();return sync};

// ── 반짝이 입자 ──
P2.parts=[];
P2.burst=(list,x,y,n=18,cols=['#ffd23f','#ff6b8b','#5fe0c0','#7c6cf2','#fff'],sp=6)=>{for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=P2.rand(sp*.4,sp);list.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,life:1,col:P2.pick(cols),r:P2.rand(3,8),star:Math.random()<.4})}};
P2.drawParts=(c,list,dt)=>{for(let i=list.length-1;i>=0;i--){const p=list[i];p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;p.vy+=.25*dt*60;p.life-=dt*1.2;if(p.life<=0){list.splice(i,1);continue}c.globalAlpha=Math.max(0,p.life);c.fillStyle=p.col;if(p.star)P2.star(c,p.x,p.y,p.r*1.6,p.r*.7);else{c.beginPath();c.arc(p.x,p.y,p.r,0,Math.PI*2);c.fill()}}c.globalAlpha=1};
P2.star=(c,x,y,R,r,n=5)=>{c.beginPath();for(let i=0;i<n*2;i++){const a=-Math.PI/2+i*Math.PI/n,rr=i%2?r:R;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.closePath();c.fill()};
P2.round=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
P2.text=(c,t,x,y,size=40,col='#2b2463',stroke='#fff',align='center')=>{c.save();c.font=`${size}px ${P2.FONT}`;c.textAlign=align;c.textBaseline='middle';if(stroke){c.lineWidth=size/5;c.strokeStyle=stroke;c.lineJoin='round';c.strokeText(t,x,y)}c.fillStyle=col;c.fillText(t,x,y);c.restore()};
P2.emoji=(c,e,x,y,size)=>{c.font=`${size}px ${P2.EMOJI}`;c.textAlign='center';c.textBaseline='middle';c.fillText(e,x,y)};
// 무지갯빛 비눗방울
P2.bubble=(c,x,y,r,tint='#9be7ff',wob=0)=>{c.save();c.translate(x,y);c.scale(1+Math.sin(wob)*.04,1-Math.sin(wob)*.04);
 let g=c.createRadialGradient(-r*.3,-r*.35,r*.1,0,0,r);g.addColorStop(0,'#ffffff55');g.addColorStop(.7,tint+'22');g.addColorStop(.93,tint+'66');g.addColorStop(1,'#ffffffaa');c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.fill();
 const L=c.createLinearGradient(-r,-r,r,r);['#ff9ecf','#ffe66d','#8ef0c8','#8ec5ff','#c9a6ff'].forEach((k,i)=>L.addColorStop(i/4,k+'cc'));c.strokeStyle=L;c.lineWidth=Math.max(2,r*.06);c.stroke();
 c.fillStyle='#ffffffdd';c.beginPath();c.ellipse(-r*.38,-r*.42,r*.2,r*.11,-.7,0,Math.PI*2);c.fill();c.beginPath();c.arc(r*.42,r*.38,r*.06,0,Math.PI*2);c.fill();c.restore()};

// ── 화면 이동 ──
const ROUTES=['home','bubble','hero','hide','change'];
P2.route='home';P2.onRoute={};
function go(){const r=ROUTES.includes(location.hash.slice(1))?location.hash.slice(1):'home';const was=P2.route;P2.route=r;document.body.dataset.route=r;
 P2.$$('.route').forEach(s=>s.hidden=s.id!==r);if(was!==r){scrollTo({top:r==='home'?0:Math.max(0,P2.$('main').offsetTop-12),behavior:P2.reduced?'auto':'smooth'});if('speechSynthesis'in window)speechSynthesis.cancel()}
 P2.onRoute[r]?.()}
addEventListener('hashchange',go);
// 놀이 고르기 (작은 탭)
P2.sub={};P2.onSub={};
P2.$$('.route').forEach(sec=>{const tabs=[...sec.querySelectorAll('[data-sub]')];if(!tabs.length)return;P2.sub[sec.id]=tabs[0].dataset.sub;
 tabs.forEach(t=>t.onclick=()=>P2.setSub(sec.id,t.dataset.sub))});
P2.setSub=(id,k)=>{const sec=document.getElementById(id);P2.sub[id]=k;sec.querySelectorAll('[data-sub]').forEach(t=>t.setAttribute('aria-selected',String(t.dataset.sub===k)));sec.querySelectorAll('[data-panel]').forEach(p=>p.hidden=p.dataset.panel!==k);P2.onSub[id+':'+k]?.()};

// ── 그리기 반복: 지금 보이는 놀이만 움직여요 ──
P2.loops=[];// {route,sub,fn}
P2.loop=(route,sub,fn)=>P2.loops.push({route,sub,fn});
let last=performance.now();
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(!document.hidden)for(const l of P2.loops){if(l.route!==P2.route)continue;if(l.sub&&P2.sub[l.route]!==l.sub)continue;try{l.fn(now/1000,dt)}catch(e){console.error(e)}}requestAnimationFrame(frame)}
requestAnimationFrame(frame);

// ── 머리 그림: 비눗방울 하늘 (톡 누르면 터져요) ──
(()=>{const cv=P2.$('#sky2'),c=cv.getContext('2d'),head=P2.$('.head2');let W=cv.width,H=cv.height,vis=true;
 const DOODLES=['🌸','⭐','🐟','🦋','🎈','🌈','🐱','🍓','🚀','🎵'];
 const bs=[],parts=[],drops=[];
 function add(init){const r=P2.rand(26,70);bs.push({x:P2.rand(r,W-r),y:init?P2.rand(r,H):H+r+P2.rand(0,200),r,vy:P2.rand(.25,.7),ph:Math.random()*9,d:P2.pick(DOODLES),tint:P2.pick(['#9be7ff','#ffc2e2','#c9b8ff','#b8ffe4'])})}
 function fit(){const r=cv.getBoundingClientRect();if(!r.width)return;const s=Math.min(2,devicePixelRatio||1);cv.width=Math.round(r.width*s);cv.height=Math.round(r.height*s);W=cv.width;H=cv.height}
 new ResizeObserver(fit).observe(head);fit();for(let i=0;i<14;i++)add(true);
 new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(head);
 head.addEventListener('pointerdown',e=>{if(e.target.closest('a,button'))return;const p=P2.point(cv,e);for(let i=bs.length-1;i>=0;i--){const b=bs[i];if(Math.hypot(p.x-b.x,p.y-b.y)<b.r+10){bs.splice(i,1);P2.pop();P2.burst(parts,b.x,b.y,16);drops.push({x:b.x,y:b.y,d:b.d,s:b.r*1.1,vy:-3,life:1.6});add(false);return}}});
 // 바닥의 장식: 작은 언덕과 꽃
 function ground(t){const g=c.createLinearGradient(0,H*.78,0,H);g.addColorStop(0,'#8fe3b0');g.addColorStop(1,'#5cc98b');c.fillStyle=g;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=W/40)c.lineTo(x,H*.86-Math.sin(x/W*Math.PI*3)*H*.05);c.lineTo(W,H);c.fill();
  for(let i=0;i<18;i++){const x=(i+.5)*W/18,y=H*.9+Math.sin(i*2.1)*H*.03;c.fillStyle=['#ff6b8b','#ffd23f','#fff','#7c6cf2'][i%4];for(let k=0;k<5;k++){const a=k*1.257+t*.3;c.beginPath();c.arc(x+Math.cos(a)*7,y+Math.sin(a)*7,5,0,Math.PI*2);c.fill()}c.fillStyle='#ffb300';c.beginPath();c.arc(x,y,4,0,Math.PI*2);c.fill()}}
 let lt=0;
 function draw(t){const dt=Math.min(.05,t-lt||.016);lt=t;c.clearRect(0,0,W,H);ground(t);
  for(const b of bs){if(!P2.reduced){b.y-=b.vy*dt*60*(H/420);b.x+=Math.sin(t*.8+b.ph)*.4}if(b.y<-b.r-20){Object.assign(b,{y:H+b.r,x:P2.rand(b.r,W-b.r)})}
   P2.bubble(c,b.x,b.y,b.r*(H/420),b.tint,t*2+b.ph);c.globalAlpha=.85;P2.emoji(c,b.d,b.x,b.y,b.r*.9*(H/420));c.globalAlpha=1}
  for(let i=drops.length-1;i>=0;i--){const d=drops[i];d.vy+=.15;d.y+=d.vy;d.life-=dt;if(d.life<=0){drops.splice(i,1);continue}c.globalAlpha=Math.min(1,d.life);P2.emoji(c,d.d,d.x,d.y,d.s*(H/420)*(1.6-d.life*.3));c.globalAlpha=1}
  P2.drawParts(c,parts,dt)}
 (function tick(now){if(vis&&!document.hidden)draw(now/1000);requestAnimationFrame(tick)})(performance.now());
})();

// ── 처음 화면 문 그림 ──
P2.thumbs={};
addEventListener('DOMContentLoaded',()=>{P2.$$('canvas[data-thumb]').forEach(cv=>{const f=P2.thumbs[cv.dataset.thumb];if(f)P2.loop('home',null,t=>f(cv.getContext('2d'),t))});go()});

// ── 우리 반 선생님께 보내기 (상상 놀이터 1과 같은 반 코드·이름표·제출 열쇠를 써요) ──
(()=>{const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
 const dlg=P2.el('dialog',{class:'send2','aria-labelledby':'send2-h'});
 dlg.innerHTML='<form method="dialog"><h3 id="send2-h">📤 선생님께 보내기</h3><p>우리 반 코드와 이름표를 확인해요.</p><label>반 코드 (숫자 6개)<input name="code" inputmode="numeric" maxlength="6" autocomplete="off" required pattern="\\d{6}"></label><label>번호<input name="num" inputmode="numeric" maxlength="2" required pattern="\\d{1,2}"></label><label>별명<input name="nick" maxlength="12" required></label><p class="send2-err" role="alert"></p><div class="send2-act"><button value="cancel" formnovalidate class="ghost" type="submit">취소</button><button value="ok" type="submit">보내기</button></div></form>';
 document.body.append(dlg);const f=dlg.querySelector('form');
 function ask(){return new Promise(res=>{const p=P2.who()||{};f.code.value=read('imagination-room','')||'';f.num.value=p.number||'';f.nick.value=p.nickname||'';f.querySelector('.send2-err').textContent='';dlg.returnValue='';dlg.showModal();
  dlg.onclose=()=>{if(dlg.returnValue!=='ok')return res(null);const code=f.code.value.trim(),number=f.num.value.trim(),nickname=f.nick.value.trim();put('imagination-room',code);put('imagination-profile',{number,nickname});res({code,number,nickname})}})}
 function preview(cv){let w=Math.min(720,cv.width),url='';for(let i=0;i<4;i++){const o=document.createElement('canvas');o.width=w;o.height=Math.round(cv.height*w/cv.width);const k=o.getContext('2d');k.fillStyle='#fff';k.fillRect(0,0,o.width,o.height);k.drawImage(cv,0,0,o.width,o.height);url=o.toDataURL('image/png');if(url.length<780000)break;w=Math.round(w*.7)}return url}
 P2.submit=async({topic,kind,canvas,title,data={},status})=>{const cfg=window.CLASSROOM_CONFIG;const say=t=>{status&&(status.textContent=t)};
  if(!cfg||!cfg.url){say('온라인 제출이 아직 연결되지 않았어요.');return}
  const prev=preview(canvas);// 창이 열리기 전에 지금 모습을 찍어 둬요
  const me=await ask();if(!me){say('보내기를 취소했어요.');return}
  const ids=read('imagination2-ids',{}),idKey=`${topic}:${me.number}:${me.nickname}`;const id=ids[idKey]||('p2-'+topic+'-'+crypto.randomUUID());ids[idKey]=id;put('imagination2-ids',ids);
  const secrets=read('imagination-submit-secrets',{}),sk=me.code+':'+id;const token=secrets[sk]||crypto.randomUUID()+crypto.randomUUID();secrets[sk]=token;if(!put('imagination-submit-secrets',secrets)){say('이 기기에 제출 열쇠를 보관하지 못했어요.');return}
  const work={version:1,id,topic,student:{number:me.number,nickname:me.nickname},title:String(title).slice(0,80),data:{kind,title:String(title).slice(0,80),...data},preview:prev};
  say('선생님께 보내고 있어요…');
  try{const r=await fetch(cfg.url+'/rest/v1/rpc/ip_submit',{method:'POST',headers:{apikey:cfg.key,'Content-Type':'application/json'},body:JSON.stringify({p_code:me.code,p_token:token,p_work:work}),signal:AbortSignal.timeout(20000)});
   if(!r.ok){const b=await r.json().catch(()=>({}));throw Error(b.message||'잠시 뒤에 다시 보내 주세요.')}
   say('선생님께 보냈어요! 📬 다시 보내면 최신 작품으로 바뀌어요.');P2.fanfare();P2.say('선생님께 보냈어요!')}
  catch(e){say('보내지 못했어요. '+(e.name==='TimeoutError'?'인터넷 연결을 확인해 주세요.':e.message));P2.oops()}};
})();
