'use strict';
// 2. 세상을 바꿀 초능력이 생긴다면: 나의 히어로 만들기 + 세상을 바꿔요 미션
(()=>{
const {$,rand,pick}=P2;
const CHARS=[['bear','몽글 곰'],['cat','냥냥 고양이'],['dino','꼬마 공룡'],['chick','삐약 병아리'],['bunny','깡총 토끼'],['penguin','뒤뚱 펭귄']];
const POWERS=[['fly','🕊️ 하늘을 나는 힘','슝슝'],['grow','🌱 꽃을 피우는 힘','새싹'],['freeze','⏸️ 시간을 멈추는 힘','멈춰'],['talk','💬 동물과 말하는 힘','속닥'],['weather','🌈 날씨를 바꾸는 힘','해님'],['clean','✨ 깨끗하게 하는 힘','반짝']];
const CAPES=[['#ff3b5c','빨강'],['#ff9f1c','주황'],['#ffd23f','노랑'],['#2ec4b6','초록'],['#3a86ff','파랑'],['#8f5cff','보라']];
const MARKS=[['⭐','⭐ 별'],['❤️','❤️ 하트'],['⚡','⚡ 번개'],['🌱','🌱 새싹'],['💧','💧 물방울'],['🌈','🌈 무지개']];
const KEY='imagination2-hero';
let hero={power:'fly',char:'bear',cape:'#ff3b5c',mark:'⭐',mask:'yes'};
try{Object.assign(hero,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(hero))}catch{}};
const charName=k=>CHARS.find(x=>x[0]===k)[1];
const power=k=>POWERS.find(x=>x[0]===k);
const heroName=()=>`${power(hero.power)[2]} ${charName(hero.char).split(' ').pop()} 히어로`;
P2.heroName=heroName;

// 히어로 그리기 (다른 놀이에서도 써요) — cx,floor: 발 위치, s: 크기
function heroPose(t,p=hero.power){const o=cartoonPose('wave',t);o.aL=.35;o.aR=.35;o.mouth='open';o.fx=null;
 if(p==='fly'){o.y=-80+Math.sin(t*2.4)*14;o.aL=o.aR=2.8;o.rot=Math.sin(t*1.2)*.06;o.lL=o.lR=10}
 else if(p==='freeze'){o.aR=1.6;o.aL=.3}
 else if(p==='grow'||p==='clean'){o.aL=1.2+Math.sin(t*4)*.3;o.aR=1.2-Math.sin(t*4)*.3}
 else if(p==='talk'){o.aR=2.4+Math.sin(t*5)*.3}
 else if(p==='weather'){o.aL=o.aR=2.5+Math.sin(t*3)*.2}
 return o}
function cape(k,o,cx,floor,col,t){k.save();k.translate(cx+o.x,floor+o.y);k.rotate(o.rot);k.scale(o.sx,o.sy);const fl=hero.power==='fly'?1.6:1,w=Math.sin(t*5)*10*fl;
 k.fillStyle=col;k.strokeStyle='#2b2463';k.lineWidth=4;k.lineJoin='round';k.beginPath();k.moveTo(-40,-108);k.quadraticCurveTo(-80-w,-40,-78-w*1.4,6+(fl>1?-30:0));k.quadraticCurveTo(0,30+w,78+w*1.4,6+(fl>1?-30:0));k.quadraticCurveTo(80-w,-40,40,-108);k.closePath();k.fill();k.stroke();
 k.fillStyle='#ffffff33';k.beginPath();k.moveTo(-30,-100);k.quadraticCurveTo(-50,-50,-48,-10);k.lineTo(-30,-10);k.quadraticCurveTo(-30,-60,-20,-100);k.fill();k.restore()}
function overlay(k,o,cx,floor,h=hero){k.save();k.translate(cx+o.x,floor+o.y);k.rotate(o.rot);k.scale(o.sx,o.sy);
 // 목에 묶은 망토 매듭
 k.fillStyle=h.cape;k.strokeStyle='#2b2463';k.lineWidth=3;k.beginPath();k.arc(0,-104,11,0,Math.PI*2);k.fill();k.stroke();
 // 가슴 표시
 k.fillStyle='#fff';k.beginPath();k.arc(0,-58,22,0,Math.PI*2);k.fill();k.stroke();P2.emoji(k,h.mark,0,-56,28);
 // 가면: 눈 부분은 뚫려 있어요
 if(h.mask==='yes'){k.translate(o.face*6,0);k.fillStyle=h.cape;k.beginPath();k.roundRect(-64,-176,128,36,18);for(const s of[-1,1]){k.moveTo(s*24+15,-158);k.arc(s*24,-158,15,0,Math.PI*2,true)}k.fill('evenodd');k.stroke();
  k.beginPath();k.moveTo(62,-164);k.quadraticCurveTo(84,-170+Math.sin(performance.now()/150)*6,92,-150);k.lineWidth=7;k.strokeStyle=h.cape;k.stroke()}
 k.restore()}
P2.drawHero=(k,t,cx,floor,s=1,h=hero)=>{const save=hero;hero=h;k.save();k.translate(cx,floor);k.scale(s,s);const o=heroPose(t,h.power);cape(k,o,0,0,h.cape,t);drawCartoonChar(k,h.char,o,0,0);overlay(k,o,0,0,h);k.restore();hero=save};

// ════════ 나의 히어로 만들기 ════════
const cv=$('#hero-canvas'),c=cv.getContext('2d'),W=cv.width,H=cv.height,parts=[];
// ── 동물과 말하는 힘: 동물을 누르면 소리와 말주머니 ──
const TALKERS=[
 {e:'🐦',n:'새',x:110,y:150,snd:'bird',lines:['{H}님, 우리 둥지가 높은 나무에 있어요. 아기 새들이 날기 연습을 해요!','하늘 위에서 보면 마을이 아주 작아 보여요.','아침마다 노래를 불러서 친구들을 깨워 줘요.']},
 {e:'🐶',n:'강아지',x:150,y:320,snd:'dog',lines:['공 던지기 놀이 할래요? 저는 공을 제일 잘 잡아요!','{H}님, 제 친구 고양이가 길을 잃었대요. 같이 찾아 줄래요?','산책 가는 시간이 제일 기다려져요.']},
 {e:'🐸',n:'개구리',x:250,y:445,snd:'frog',lines:['비 오는 날이 제일 신나요. 웅덩이에서 첨벙첨벙!','연못이 깨끗해지면 친구들이 더 많이 놀러 와요.','저는 올챙이였을 때 꼬리가 있었어요.']},
 {e:'🐱',n:'고양이',x:690,y:150,snd:'cat',lines:['햇볕 드는 창가에서 낮잠 자는 게 제일 좋아요.','높은 데 올라가면 내려오기가 무서워요. 도와줄 거죠?','{H}님 망토가 정말 멋져요!']},
 {e:'🐮',n:'소',x:650,y:320,snd:'cow',lines:['넓은 풀밭에서 풀을 먹으면 배가 든든해요.','{H}님은 어떤 초능력이 제일 좋아요?','친구들과 나란히 서서 구름 구경을 해요.']},
 {e:'🐷',n:'돼지',x:560,y:445,snd:'pig',lines:['진흙 놀이는 정말 재미있어요!','맛있는 사과를 친구들과 나눠 먹었어요.','{H}님, 우리 같이 숨바꼭질 할래요?']}];
const talk={i:-1,text:'',t:0,count:{}};
// 진짜 동물 소리 (Wikimedia Commons, 저작자 표시는 아래쪽에 있어요)
const SOUND_URL={bird:'8/83/Passer_montanus.ogg',dog:'a/a2/Barking_of_a_dog.ogg',frog:'9/9f/Single_Frog_Croak.oga',cat:'6/62/Meow.ogg',cow:'4/48/Mudchute_cow_1.ogg',pig:'7/73/Mudchute_pig_1.ogg'};
const SOUND_MAX={bird:2.3,dog:.75,frog:2.2,cat:2,cow:2.2,pig:1};
const SOUND_GAIN={bird:3.2};// 작게 녹음된 소리는 크게
const audios={};
function loadSounds(){for(const[k,u]of Object.entries(SOUND_URL))if(!audios[k]){const a=new Audio();a.crossOrigin='anonymous';a.src='https://upload.wikimedia.org/wikipedia/commons/'+u;a.preload='auto';a.ok=true;a.onerror=()=>a.ok=false;audios[k]=a}}
if(hero.power==='talk')setTimeout(loadSounds,500);
let stopT=0;
function playAnimal(kind){if(!sound)return 0;loadSounds();Object.values(audios).forEach(x=>{x.pause()});clearTimeout(stopT);const a=audios[kind];
 const fallback=()=>{animalSound(kind);return 1.2};if(!a.ok)return fallback();
 try{if(SOUND_GAIN[kind]&&!a.boost){const ctx=P2.audio();if(ctx){try{const src=ctx.createMediaElementSource(a),g=ctx.createGain();g.gain.value=SOUND_GAIN[kind];src.connect(g);g.connect(ctx.destination);a.boost=true}catch{}}}
 a.currentTime=0;a.volume=1;const pr=a.play();if(pr)pr.catch(()=>animalSound(kind));if(kind==='pig')setTimeout(()=>{try{a.currentTime=0;a.play().catch(()=>{})}catch{}},450)}catch{return fallback()}
 const max=SOUND_MAX[kind];stopT=setTimeout(()=>{let v=1;const f=setInterval(()=>{v-=.2;if(v<=0){clearInterval(f);a.pause()}else a.volume=Math.max(0,v)},50)},max*1000-250);return max+(kind==='pig'?.4:0)}
function animalSound(kind){const T=P2.tone;
 if(kind==='bird'){for(let i=0;i<3;i++)T(2600,.07,'sine',.07,i*.13,3800)}
 if(kind==='dog'){T(420,.13,'sawtooth',.06,0,220);T(400,.13,'sawtooth',.06,.24,210)}
 if(kind==='frog'){for(let i=0;i<2;i++){T(170,.09,'square',.05,i*.28,120);T(200,.09,'square',.04,i*.28+.1,130)}}
 if(kind==='cat'){T(520,.25,'triangle',.08,0,840);T(840,.38,'triangle',.08,.24,430)}
 if(kind==='cow'){T(150,.9,'sawtooth',.06,0,105)}
 if(kind==='pig'){for(let i=0;i<3;i++)T(330,.08,'square',.05,i*.11,240)}}
function wrap(k,text,maxW){const out=[];let line='';for(const w of text.split(' ')){const tryL=line?line+' '+w:w;if(k.measureText(tryL).width>maxW&&line){out.push(line);line=w}else line=tryL}if(line)out.push(line);return out}
function drawTalkers(k,t){TALKERS.forEach((a,i)=>{const on=talk.i===i&&talk.t>0;const hop=on?Math.abs(Math.sin(t*10))*-18:Math.sin(t*3+i)*5;
  k.fillStyle='#ffffff99';k.beginPath();k.ellipse(a.x,a.y+30,32,9,0,0,Math.PI*2);k.fill();k.fillStyle='#000';P2.emoji(k,a.e,a.x,a.y+hop,on?66:58);
  if(!on){k.fillStyle='#fff';k.strokeStyle='#2b2463';k.lineWidth=2;P2.round(k,a.x+18,a.y-50+hop,34,26,13);k.fill();k.stroke();P2.emoji(k,'💬',a.x+35,a.y-37+hop,16)}})}
function drawBalloon(k){if(talk.i<0||talk.t<=0)return;const a=TALKERS[talk.i];k.save();k.globalAlpha=Math.min(1,talk.t*2);k.font=`24px ${P2.FONT}`;const lines=wrap(k,talk.text,300);
 const w=Math.max(...lines.map(l=>k.measureText(l).width))+36,h=lines.length*32+26;const below=a.y<250;let bx=a.x<400?a.x+40:a.x-40-w,by=below?a.y+44:Math.max(14,Math.min(H-h-14,a.y-h-30));
 k.fillStyle='#fff';k.strokeStyle='#2b2463';k.lineWidth=4;k.beginPath();k.roundRect(bx,by,w,h,22);k.fill();k.stroke();
 const tx=a.x<400?bx+18:bx+w-18,ey=below?by+2:by+h-2;k.beginPath();k.moveTo(tx-10,ey);k.lineTo(a.x+(a.x<400?16:-16),below?a.y+24:a.y-26);k.lineTo(tx+10,ey);k.closePath();k.fill();k.stroke();k.fillStyle='#fff';k.fillRect(tx-8,below?by:by+h-6,16,6);
 k.fillStyle='#2b2463';k.textAlign='left';k.textBaseline='middle';lines.forEach((l,j)=>k.fillText(l,bx+18,by+28+j*32));k.restore()}
cv.addEventListener('pointerdown',e=>{if(hero.power!=='talk')return;const p=P2.point(cv,e);const i=TALKERS.findIndex(a=>Math.hypot(p.x-a.x,p.y-a.y)<48);if(i<0)return;
 const a=TALKERS[i],n=talk.count[i]=(talk.count[i]??-1)+1;talk.i=i;talk.text=a.lines[n%a.lines.length].replaceAll('{H}',heroName());talk.t=6;
 const dur=playAnimal(a.snd);P2.burst(parts,a.x,a.y-20,10,['#ff6b8b','#ffd23f','#fff']);setTimeout(()=>{if(talk.i===i)P2.say(talk.text)},dur*1000+200);$('#hero-status').textContent=`${a.n}가 말했어요: ${talk.text}`});
cv.addEventListener('pointermove',e=>{if(hero.power!=='talk'){cv.style.cursor='';return}const p=P2.point(cv,e);cv.style.cursor=TALKERS.some(a=>Math.hypot(p.x-a.x,p.y-a.y)<48)?'pointer':'default'});
function setH(k,v){hero[k]=v;keep();name();P2.burst(parts,400,230,24);P2.magic()}
function name(){$('#hero-name').textContent=`✨ ${heroName()} ✨`}
const syncs=[
 P2.chips($('#hero-power'),POWERS.map(([k,n])=>[k,n]),()=>hero.power,v=>{setH('power',v);talk.i=-1;if(v==='talk')loadSounds();$('#hero-status').textContent=v==='talk'?'🐾 동물 친구를 눌러 보세요. 진짜 동물 소리가 나고, 말주머니로 이야기를 들려줘요!':'';P2.say(v==='talk'?`동물과 말하는 힘! 동물 친구를 눌러 보세요.`:`${power(v)[1].slice(2).trim()}! ${heroName()}`)}),
 P2.chips($('#hero-char'),CHARS.map(([k,n])=>[k,n]),()=>hero.char,v=>setH('char',v)),
 P2.chips($('#hero-cape'),CAPES.map(([k,n])=>[k,n,k]),()=>hero.cape,v=>setH('cape',v)),
 P2.chips($('#hero-mark'),MARKS,()=>hero.mark,v=>setH('mark',v)),
 P2.chips($('#hero-mask'),[['yes','🎭 쓰기'],['no','🙂 안 쓰기']],()=>hero.mask,v=>setH('mask',v))];
name();
$('#hero-random').onclick=()=>{hero={power:pick(POWERS)[0],char:pick(CHARS)[0],cape:pick(CAPES)[0],mark:pick(MARKS)[0],mask:pick(['yes','no'])};keep();syncs.forEach(s=>s());name();P2.burst(parts,400,230,30);P2.magic();P2.say(heroName())};
$('#hero-save').onclick=()=>{P2.save(cv,'my-hero.png','🦸 '+heroName());P2.addStar()};
$('#hero-send').onclick=()=>P2.submit({topic:'hero',kind:'hero',canvas:cv,title:heroName(),data:{hero:{...hero}},status:$('#hero-status')});
$('#hero-go').onclick=()=>{P2.setSub('hero','mission');$('#mission-start').focus()};
function sky(k,t,w,h){const p=hero.power;let g=k.createLinearGradient(0,0,0,h);
 if(p==='freeze'){g.addColorStop(0,'#cfe4ff');g.addColorStop(1,'#eef6ff')}else if(p==='weather'){g.addColorStop(0,'#7fd0ff');g.addColorStop(1,'#fff3c4')}else{g.addColorStop(0,'#9ed8ff');g.addColorStop(1,'#f1fbff')}
 k.fillStyle=g;k.fillRect(0,0,w,h);
 // 멀리 보이는 마을
 const sp=p==='freeze'?0:t;[[60,'#c6b8ff',150],[200,'#ffc2d9',190],[560,'#bfeee0',170],[690,'#ffe39a',140]].forEach(([x,col,hh])=>{k.fillStyle=col;k.fillRect(x,h-110-hh,90,hh);k.fillStyle='#ffffffaa';for(let yy=h-90-hh;yy<h-130;yy+=36)for(let xx=x+14;xx<x+80;xx+=30)k.fillRect(xx,yy,16,18)});
 for(let i=0;i<3;i++){const x=((sp*(p==='fly'?60:15)+i*300)%(w+200))-100;k.fillStyle='#fff';k.beginPath();k.ellipse(x,80+i*40,60,20,0,0,Math.PI*2);k.ellipse(x+36,68+i*40,36,22,0,0,Math.PI*2);k.fill()}
 k.fillStyle='#7ed19a';k.fillRect(0,h-110,w,110);k.fillStyle='#69c287';k.fillRect(0,h-110,w,10)}
function effect(k,t){const p=hero.power;
 if(p==='fly'){k.strokeStyle='#ffffffcc';k.lineWidth=5;k.lineCap='round';for(let i=0;i<6;i++){const y=(t*300+i*90)%520;k.beginPath();k.moveTo(250+i*60,y);k.lineTo(250+i*60,y+40);k.stroke()}}
 if(p==='grow'){for(let i=0;i<7;i++){const x=110+i*100,g=(Math.sin(t*1.5+i)+1)/2;k.strokeStyle='#2a9d5c';k.lineWidth=5;k.beginPath();k.moveTo(x,H-40);k.lineTo(x,H-40-g*60);k.stroke();if(g>.4)P2.emoji(k,['🌷','🌻','🌼'][i%3],x,H-50-g*60,22+g*22)}}
 if(p==='freeze'){P2.emoji(k,'⏰',640,120,70);k.fillStyle='#ffffffdd';for(let i=0;i<20;i++){P2.star(k,(i*97)%800,(i*53)%400+30,7,3,6)}P2.text(k,'멈춰라!',640,190,34,'#3a86ff')}
 if(p==='talk')drawTalkers(k,t);
 if(p==='weather'){const s=(Math.sin(t*.8)+1)/2;k.globalAlpha=1-s;for(let i=0;i<30;i++){k.strokeStyle='#5aa9e6';k.lineWidth=3;const x=(i*53)%800,y=(t*400+i*71)%480;k.beginPath();k.moveTo(x,y);k.lineTo(x-6,y+18);k.stroke()}k.globalAlpha=s;['#ff5c5c','#ffb14d','#ffe14d','#6fdc7a','#5ab0ff','#9b7bff'].forEach((col,i)=>{k.strokeStyle=col;k.lineWidth=14;k.beginPath();k.arc(400,520,420-i*14,Math.PI,0);k.stroke()});P2.emoji(k,'☀️',680,90,80);k.globalAlpha=1}
 if(p==='clean'){for(let i=0;i<8;i++){const a=t*1.5+i*.785;P2.bubble(k,400+Math.cos(a)*180,260+Math.sin(a)*90,16+i%3*6,'#9be7ff',t*4+i)}k.fillStyle='#ffd23f';for(let i=0;i<6;i++)P2.star(k,400+Math.cos(t*2+i)*230,250+Math.sin(t*2+i)*140,12,5)}}
P2.loop('hero','make',(t,dt)=>{sky(c,t,W,H);effect(c,t);P2.drawHero(c,t,400,H-60,1.05);if(hero.power==='talk'){talk.t-=dt;drawBalloon(c)}P2.drawParts(c,parts,dt)});

// ════════ 세상을 바꿔요 미션 ════════
const mv=$('#mission-canvas'),m=mv.getContext('2d'),MW=mv.width,MH=mv.height;
const PROBS=[
 {id:'trash',x:250,y:450,bad:['🥤','📄','🧃'],good:['🌷','🌷','🌼'],ok:['clean','grow'],q:'공원에 쓰레기가 가득해요',done:'공원이 반짝반짝 깨끗해졌어요'},
 {id:'flower',x:420,y:470,bad:['🥀','🥀','🥀'],good:['🌻','🌷','🌻'],ok:['grow','weather'],q:'꽃밭의 꽃이 시들었어요',done:'꽃밭에 꽃이 활짝 피었어요'},
 {id:'puppy',x:700,y:440,bad:['🐶','💧'],good:['🐶','🏠','💖'],ok:['talk','fly'],q:'강아지가 길을 잃고 울어요',done:'강아지가 집을 찾았어요'},
 {id:'rain',x:830,y:250,bad:['🌧️','☔'],good:['☀️','🌈'],ok:['weather'],q:'비가 와서 운동회를 못 해요',done:'해님이 나와 운동회를 해요'},
 {id:'cat',x:260,y:190,bad:['🐱','❗'],good:['🐱','✅'],ok:['fly','talk'],q:'고양이가 높은 나무에서 못 내려와요',done:'고양이가 안전하게 내려왔어요'},
 {id:'ball',x:560,y:250,bad:['⚽','🚗'],good:['⚽','🛑'],ok:['freeze','fly'],q:'공이 찻길로 굴러가요',done:'공을 안전하게 잡았어요'}];
const ms={on:false,solved:new Set(),sel:null,parts:[],fly:null,msg:'',msgT:0};
const mstat=t=>$('#mission-status').textContent=t;
const pickBox=$('#mission-pick');
$('#mission-start').onclick=e=>{e.currentTarget.hidden=true;ms.on=true;ms.solved=new Set();ms.sel=null;const t=`${heroName()} 출동! 도움이 필요한 곳을 눌러요.`;mstat(t);P2.say(t)};
P2.onSub['hero:mission']=()=>{if(!ms.on)mstat(`${heroName()}와 함께 마을을 도와요. 미션 시작을 눌러요.`)};
mv.addEventListener('pointerdown',e=>{if(!ms.on||ms.fly)return;const p=P2.point(mv,e);const pr=PROBS.find(q=>!ms.solved.has(q.id)&&Math.hypot(p.x-q.x,p.y-q.y)<80);if(!pr)return;ms.sel=pr;P2.tone(600,.1);
 const opts=P2.shuffle([pr.ok[0],...P2.shuffle(POWERS.map(x=>x[0]).filter(k=>!pr.ok.includes(k))).slice(0,2)]);
 pickBox.replaceChildren(P2.el('p',{text:`${pr.q}! 어떤 초능력으로 도울까요?`}),...opts.map(k=>P2.el('button',{type:'button',onclick:()=>choose(pr,k)},power(k)[1])));pickBox.hidden=false;P2.say(pr.q+'. 어떤 초능력으로 도울까요?');pickBox.querySelector('button').focus({preventScroll:true})});
function choose(pr,k){if(!pr.ok.includes(k)){P2.oops();const t=`${power(k)[1].slice(2).trim()}도 멋지지만, 다른 힘이 더 잘 도울 것 같아요.`;mstat(t);P2.say(t);return}
 pickBox.hidden=true;ms.fly={pr,k,t:0,from:{x:70,y:590}};P2.magic()}
function finish(pr){ms.solved.add(pr.id);P2.burst(ms.parts,pr.x,pr.y,30);P2.chime();P2.addStar();const t=`${pr.done}! (${ms.solved.size}/${PROBS.length})`;mstat(t);P2.say(pr.done);ms.msg='💖 '+pr.done;ms.msgT=2.2;
 if(ms.solved.size===PROBS.length){setTimeout(()=>{P2.fanfare();P2.burst(ms.parts,MW/2,MH/2,80);ms.msg='🌍 세상이 바뀌었어요!';ms.msgT=99;const w=`${heroName()} 덕분에 마을이 행복해졌어요! 나라면 어떤 초능력으로 무엇을 바꾸고 싶나요?`;mstat(w);P2.say(w);ms.on=false;$('#mission-start').hidden=false;$('#mission-start').textContent='▶ 다시 하기'},900)}}
function town(t){const k=m;let g=k.createLinearGradient(0,0,0,MH);g.addColorStop(0,'#a6dcff');g.addColorStop(.55,'#e8f7ff');g.addColorStop(.55,'#9fe0a8');g.addColorStop(1,'#7cc98d');k.fillStyle=g;k.fillRect(0,0,MW,MH);
 // 길
 k.fillStyle='#d9d4e8';k.beginPath();k.moveTo(470,330);k.quadraticCurveTo(540,450,520,MH);k.lineTo(620,MH);k.quadraticCurveTo(630,440,520,330);k.fill();
 k.fillStyle='#8e8aa3';k.fillRect(0,300,MW,44);k.strokeStyle='#fff';k.lineWidth=4;k.setLineDash([24,18]);k.beginPath();k.moveTo(0,322);k.lineTo(MW,322);k.stroke();k.setLineDash([]);
 // 집과 학교
 [[40,'#ffc2d9'],[700,'#c6b8ff'],[360,'#ffe39a']].forEach(([x,col],i)=>{k.fillStyle=col;k.strokeStyle='#2b2463';k.lineWidth=4;k.fillRect(x,180-i%2*20,120,120+i%2*20);k.strokeRect(x,180-i%2*20,120,120+i%2*20);k.fillStyle='#ff7a7a';k.beginPath();k.moveTo(x-12,184-i%2*20);k.lineTo(x+60,130-i%2*20);k.lineTo(x+132,184-i%2*20);k.closePath();k.fill();k.stroke();k.fillStyle='#fff';k.fillRect(x+20,215,30,30);k.fillRect(x+70,215,30,30)});
 // 큰 나무 (고양이)
 k.fillStyle='#9a6b4f';k.fillRect(245,190,30,110);k.fillStyle='#4fbf72';k.beginPath();k.arc(260,170,70,0,Math.PI*2);k.arc(215,200,46,0,Math.PI*2);k.arc(305,200,46,0,Math.PI*2);k.fill();
 // 운동장
 k.fillStyle='#f4d6a8';k.beginPath();k.ellipse(830,272,110,26,0,0,Math.PI*2);k.fill();k.fillStyle='#ff5c8a';[790,830,870].forEach((x,i)=>{k.fillRect(x,228,4,40);k.beginPath();k.moveTo(x+4,228);k.lineTo(x+28,236);k.lineTo(x+4,244);k.fill()})}
function probDraw(pr,t){const s=ms.solved.has(pr.id),list=s?pr.good:pr.bad,k=m;
 list.forEach((e,i)=>{const b=s?Math.sin(t*3+i)*4:Math.sin(t*6+i)*2;P2.emoji(k,e,pr.x+(i-(list.length-1)/2)*48,pr.y+b,s?46:44)});
 if(!s&&ms.on){const r=46+Math.sin(t*4)*5;k.strokeStyle='#ff5c8a';k.lineWidth=5;k.setLineDash([10,8]);k.beginPath();k.arc(pr.x,pr.y,r+20,0,Math.PI*2);k.stroke();k.setLineDash([]);k.fillStyle='#ff5c8a';k.beginPath();k.arc(pr.x+56,pr.y-50,16,0,Math.PI*2);k.fill();P2.text(k,'!',pr.x+56,pr.y-49,24,'#fff',null)}}
P2.loop('hero','mission',(t,dt)=>{town(t);PROBS.forEach(p=>probDraw(p,t));
 // 히어로
 let hx=70,hy=590,s=.5;if(ms.fly){const f=ms.fly;f.t+=dt/1.4;const e=Math.min(1,f.t),pr=f.pr;hx=f.from.x+(pr.x-60-f.from.x)*e;hy=f.from.y+(pr.y+40-f.from.y)*e-Math.sin(e*Math.PI)*160;
  if(f.t>1){const fx={fly:'🕊️',grow:'🌱',freeze:'⏸️',talk:'💬',weather:'🌈',clean:'✨'}[f.k];P2.emoji(m,fx,pr.x,pr.y-90,60+Math.sin(t*10)*6)}
  if(f.t>1.6){ms.fly=null;finish(pr)}}
 P2.drawHero(m,t,hx,hy,s,{...hero,power:ms.fly?'fly':hero.power});
 P2.drawParts(m,ms.parts,dt);
 if(ms.msgT>0){ms.msgT-=dt;m.globalAlpha=Math.min(1,ms.msgT);m.fillStyle='#ffffffee';P2.round(m,MW/2-300,20,600,70,35);m.fill();P2.text(m,ms.msg,MW/2,56,34,'#2b2463',null);m.globalAlpha=1}
 if(ms.on){m.fillStyle='#ffffffdd';P2.round(m,MW-210,MH-62,196,48,24);m.fill();P2.text(m,`💖 ${ms.solved.size} / ${PROBS.length}`,MW-112,MH-38,30,'#ff5c8a',null)}});
P2.thumbs.hero=(k,t)=>{const g=k.createLinearGradient(0,0,0,220);g.addColorStop(0,'#9ed8ff');g.addColorStop(1,'#fff4c9');k.fillStyle=g;k.fillRect(0,0,360,220);k.fillStyle='#ffffffcc';for(let i=0;i<4;i++){const y=(t*120+i*60)%220;k.fillRect(110+i*40,y,4,26)}P2.drawHero(k,t,180,215,.62,{...hero,power:'fly'})};
})();
