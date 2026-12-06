'use strict';
// 빙글빙글 관찰 탐정 · 만화 친구 만들기: 캐릭터, 동작, 배경을 골라 완성해요.
const CARTOON_CHARS={bear:'몽글 곰',cat:'냥냥 고양이',dino:'꼬마 공룡',chick:'삐약 병아리',bunny:'깡총 토끼',penguin:'뒤뚱 펭귄'};
const CARTOON_ACTIONS={wave:'👋 손 흔들기',jump:'⤴️ 깡충 점프',dance:'🎵 신나는 춤',spin:'🔄 빙글 돌기',run:'🏃 달리기',bow:'🙇 꾸벅 인사',sleep:'💤 쿨쿨 잠자기'};
const CARTOON_BGS={park:'꽃밭 공원',sea:'푸른 바다',space:'반짝 우주',classroom:'우리 교실',snow:'눈 오는 마을',rainbow:'무지개 하늘'};
let cartoon={char:'bear',action:'wave',bg:'park'},cartoonPlaying=false,cartoonFrame=0,cartoonStart=0;
const cartoonCanvas=$('#cartoon-canvas'),cc=cartoonCanvas.getContext('2d');
function renderCartoon(t=0,c=cc){drawBackground(c,cartoon.bg,t);const o=cartoonPose(cartoon.action,t);drawCartoonChar(c,cartoon.char,o);bubbleText(c,$('#cartoon-bubble').value.trim(),400+o.x+90,120)}
function cartoonTick(now){if(!cartoonPlaying)return;renderCartoon((now-cartoonStart)/1000);cartoonFrame=requestAnimationFrame(cartoonTick)}
function playCartoon(){if(matchMedia('(prefers-reduced-motion: reduce)').matches){renderCartoon(.6);return}cancelAnimationFrame(cartoonFrame);cartoonPlaying=true;cartoonStart=performance.now();$('#cartoon-play').textContent='⏸ 멈추기';cartoonFrame=requestAnimationFrame(cartoonTick)}
function stopCartoon(){cartoonPlaying=false;cancelAnimationFrame(cartoonFrame);$('#cartoon-play').textContent='▶ 움직이기';renderCartoon(.6)}
function syncCartoonButtons(){$$('[data-cchar]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cchar===cartoon.char)));$$('[data-caction]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.caction===cartoon.action)));$$('[data-cbg]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cbg===cartoon.bg)));cartoonCanvas.setAttribute('aria-label',`${CARTOON_CHARS[cartoon.char]}가 ${CARTOON_BGS[cartoon.bg]}에서 ${CARTOON_ACTIONS[cartoon.action].replace(/^\S+\s/,'')}를 해요.`)}
function setCartoon(k,v){cartoon[k]=v;syncCartoonButtons();if(cartoonPlaying)return;if(k==='action'){playCartoon();return}renderCartoon(.6)}
function thumbCanvas(w,h,draw){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');draw(c);cv.setAttribute('aria-hidden','true');return cv}
Object.entries(CARTOON_CHARS).forEach(([k,name])=>{const b=document.createElement('button');b.className='pic-card';b.dataset.cchar=k;b.append(thumbCanvas(120,120,c=>{c.fillStyle='#f3f6ff';c.fillRect(0,0,120,120);c.save();c.scale(.42,.42);drawCartoonChar(c,k,cartoonPose('still',.6),143,268);c.restore()}));const n=document.createElement('span');n.textContent=name;b.append(n);b.onclick=()=>{setCartoon('char',k);say(name)};$('#cartoon-chars').append(b)});
Object.entries(CARTOON_ACTIONS).forEach(([k,name])=>{const b=document.createElement('button');b.dataset.caction=k;b.textContent=name;b.onclick=()=>{setCartoon('action',k);say(name.replace(/^\S+\s/,''))};$('#cartoon-actions').append(b)});
Object.entries(CARTOON_BGS).forEach(([k,name])=>{const b=document.createElement('button');b.className='pic-card';b.dataset.cbg=k;b.append(thumbCanvas(160,104,c=>{c.scale(.2,.2);drawBackground(c,k,1)}));const n=document.createElement('span');n.textContent=name;b.append(n);b.onclick=()=>{setCartoon('bg',k);say(name)};$('#cartoon-bgs').append(b)});
$('#cartoon-play').onclick=()=>cartoonPlaying?stopCartoon():playCartoon();
$('#cartoon-random').onclick=()=>{const pick=o=>{const k=Object.keys(o);return k[Math.floor(Math.random()*k.length)]};cartoon={char:pick(CARTOON_CHARS),action:pick(CARTOON_ACTIONS),bg:pick(CARTOON_BGS)};syncCartoonButtons();if(!cartoonPlaying)playCartoon();$('#art-status').textContent=`${CARTOON_CHARS[cartoon.char]} · ${CARTOON_BGS[cartoon.bg]}! 마음에 들지 않으면 하나씩 바꿔 봐요.`};
$('#cartoon-bubble').oninput=()=>{if(!cartoonPlaying)renderCartoon(.6)};
function cartoonImage(){const out=document.createElement('canvas');out.width=800;out.height=620;const c=out.getContext('2d');clear(c,800,620,'white');const frame=document.createElement('canvas');frame.width=800;frame.height=520;renderCartoon(cartoonPlaying?(performance.now()-cartoonStart)/1000:.6,frame.getContext('2d'));c.drawImage(frame,0,70);txt(c,$('#art-name').value.trim()||'나의 만화 친구',400,46,28);txt(c,'빙글빙글 관찰 탐정 · 두근두근 상상 놀이터',400,608,16,'#636781');return out}
$('#save-art').onclick=()=>download(cartoonImage(),'my-cartoon-friend.png','#art-status');
document.addEventListener('visibilitychange',()=>{if(document.hidden&&cartoonPlaying)stopCartoon()});
syncCartoonButtons();renderCartoon(.6);
