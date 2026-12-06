'use strict';
// 4. 무엇이든 바꿀 수 있다면: 마법봉으로 바꾸기 + 무엇이 바뀌었을까?
(()=>{
const {$,rand,pick}=P2;
const THINGS=[['house','🏠 집','#ffb4a2'],['tree','🌳 나무','#5cc977'],['cloud','☁️ 구름','#ffffff'],['car','🚗 자동차','#ff5c5c'],['umbrella','☂️ 우산','#8f5cff']];
const COLORS=[['base','처음 색',null,''],['#ff4d6d','빨강',null,'빨간 '],['#ffd23f','노랑',null,'노란 '],['#2ec4b6','초록',null,'초록 '],['#3a86ff','파랑',null,'파란 '],['#9b5de5','보라',null,'보라 '],['rainbow','무지개',null,'무지개 ']];
const PATTERNS=[['none','없음',''],['dots','⚪ 물방울','물방울무늬 '],['stripes','〰️ 줄무늬','줄무늬 '],['stars','⭐ 별','별무늬 ']];
const STUFF=[['none','그대로',''],['candy','🍭 사탕','사탕 '],['jelly','🍮 젤리','젤리 '],['ice','🧊 얼음','얼음 '],['gold','👑 황금','황금 ']];
const SIZES=[['s','🐜 아주 작게','아주 작은 '],['m','보통',''],['l','🐘 아주 크게','아주 큰 ']];
const ADDS=[['wings','🪽 날개','날개 달린 '],['legs','🦵 다리','다리 달린 '],['wheels','🛞 바퀴','바퀴 달린 '],['face','😊 얼굴','웃는 '],['flowers','🌼 꽃','꽃이 핀 ']];
const st={thing:'house',color:'base',pattern:'none',stuff:'none',size:'m',adds:[]};
const cv=$('#wand-canvas'),c=cv.getContext('2d'),W=cv.width,H=cv.height,parts=[];
const off=document.createElement('canvas');off.width=440;off.height=440;const o0=off.getContext('2d');const fillC=document.createElement('canvas');fillC.width=440;fillC.height=440;const o=fillC.getContext('2d');
const find=(list,k)=>list.find(x=>x[0]===k);
function nameOf(){const t=find(THINGS,st.thing)[1].split(' ')[1];return find(SIZES,st.size)[2]+st.adds.map(a=>find(ADDS,a)[2]).join('')+find(COLORS,st.color)[3]+find(PATTERNS,st.pattern)[2]+find(STUFF,st.stuff)[2]+t}
// 몸통 모양 (가운데 220,220 기준, 바닥 y=330)
function shape(k,thing,mode){// mode: 'fill' | 'stroke'
 const go=()=>mode==='fill'?k.fill():k.stroke();k.beginPath();
 if(thing==='house'){k.rect(110,190,220,140);go();k.beginPath();k.moveTo(90,196);k.lineTo(220,90);k.lineTo(350,196);k.closePath();go()}
 else if(thing==='tree'){[[220,150,90],[150,190,60],[290,190,60],[220,215,70]].forEach(([x,y,r])=>{k.moveTo(x+r,y);k.arc(x,y,r,0,Math.PI*2)});go()}
 else if(thing==='cloud'){[[150,250,60],[220,210,80],[300,245,62],[250,275,55],[180,285,50]].forEach(([x,y,r])=>{k.moveTo(x+r,y);k.arc(x,y,r,0,Math.PI*2)});go()}
 else if(thing==='car'){k.roundRect(70,220,300,90,30);go();k.beginPath();k.moveTo(130,224);k.quadraticCurveTo(150,150,220,148);k.quadraticCurveTo(290,150,310,224);k.closePath();go()}
 else if(thing==='umbrella'){k.moveTo(80,230);k.quadraticCurveTo(220,40,360,230);for(let i=0;i<4;i++){k.quadraticCurveTo(325-i*70,205,290-i*70,230)}k.closePath();go()}}
function details(k,thing){k.save();k.lineWidth=6;k.strokeStyle='#2b2463';k.lineJoin='round';k.lineCap='round';
 if(thing==='house'){k.fillStyle='#8a5a2c';k.fillRect(196,262,48,68);k.strokeRect(196,262,48,68);k.fillStyle='#e9f7ff';for(const x of[130,265]){k.fillRect(x,215,46,42);k.strokeRect(x,215,46,42);k.beginPath();k.moveTo(x+23,215);k.lineTo(x+23,257);k.moveTo(x,236);k.lineTo(x+46,236);k.stroke()}}
 if(thing==='tree'){k.fillStyle='#9a6b4f';k.fillRect(200,262,40,70);k.strokeRect(200,262,40,70)}
 if(thing==='car'){k.fillStyle='#d9f1ff';k.beginPath();k.moveTo(150,222);k.quadraticCurveTo(165,166,214,164);k.lineTo(214,222);k.closePath();k.fill();k.stroke();k.beginPath();k.moveTo(228,164);k.quadraticCurveTo(278,166,292,222);k.lineTo(228,222);k.closePath();k.fill();k.stroke();for(const x of[140,300]){k.fillStyle='#2b2463';k.beginPath();k.arc(x,312,30,0,Math.PI*2);k.fill();k.fillStyle='#ccc';k.beginPath();k.arc(x,312,12,0,Math.PI*2);k.fill()}}
 if(thing==='umbrella'){k.beginPath();k.moveTo(220,110);k.lineTo(220,320);k.quadraticCurveTo(220,346,196,340);k.lineWidth=9;k.stroke()}
 k.restore()}
const BASE=Object.fromEntries(THINGS.map(t=>[t[0],t[2]]));
function body(t){o.clearRect(0,0,440,440);const thing=st.thing;
 let fill=st.color==='base'?BASE[thing]:st.color;if(st.color==='rainbow'){const g=o.createLinearGradient(60,80,380,340);['#ff4d6d','#ff9f1c','#ffd23f','#2ec4b6','#3a86ff','#9b5de5'].forEach((col,i)=>g.addColorStop(i/5,col));fill=g}
 o.fillStyle=fill;shape(o,thing,'fill');
 o.save();o.globalCompositeOperation='source-atop';
 if(st.pattern==='dots'){o.fillStyle='#ffffffaa';for(let y=60;y<360;y+=40)for(let x=60+(y/40%2)*20;x<400;x+=40){o.beginPath();o.arc(x,y,9,0,Math.PI*2);o.fill()}}
 if(st.pattern==='stripes'){o.strokeStyle='#ffffff88';o.lineWidth=14;for(let x=-200;x<440;x+=44){o.beginPath();o.moveTo(x,440);o.lineTo(x+300,0);o.stroke()}}
 if(st.pattern==='stars'){o.fillStyle='#fff6a8';for(let y=70;y<360;y+=55)for(let x=70+(y/55%2)*28;x<400;x+=56)P2.star(o,x,y,13,6)}
 if(st.stuff==='candy'){o.fillStyle='#ffffff55';o.beginPath();o.ellipse(170,170,90,26,-.5,0,Math.PI*2);o.fill();['#ff4d6d','#3a86ff','#ffd23f','#2ec4b6','#fff'].forEach((col,i)=>{o.fillStyle=col;for(let j=0;j<14;j++){const x=(j*67+i*31)%300+70,y=(j*41+i*53)%240+100;o.save();o.translate(x,y);o.rotate(j+i);o.fillRect(-7,-2.5,14,5);o.restore()}})}
 if(st.stuff==='jelly'){o.fillStyle='#ffffff66';o.beginPath();o.ellipse(180,160,60,20,-.4,0,Math.PI*2);o.fill();o.fillStyle='#ffffff33';for(let i=0;i<6;i++){o.beginPath();o.arc(120+i*45,240+Math.sin(i)*30,8,0,Math.PI*2);o.fill()}}
 if(st.stuff==='ice'){o.fillStyle='#bfeaffaa';o.fillRect(0,0,440,440);o.strokeStyle='#ffffffcc';o.lineWidth=3;o.beginPath();o.moveTo(150,120);o.lineTo(190,190);o.lineTo(170,240);o.moveTo(190,190);o.lineTo(250,210);o.moveTo(300,170);o.lineTo(270,260);o.stroke()}
 if(st.stuff==='gold'){const g=o.createLinearGradient(80,80,380,360);g.addColorStop(0,'#fff3a0');g.addColorStop(.4,'#ffc93c');g.addColorStop(.6,'#fff7c2');g.addColorStop(1,'#d99a00');o.globalAlpha=.85;o.fillStyle=g;o.fillRect(0,0,440,440);o.globalAlpha=1;o.fillStyle='#ffffffaa';const sx=(t*120)%600-100;o.beginPath();o.moveTo(sx,0);o.lineTo(sx+40,0);o.lineTo(sx-160,440);o.lineTo(sx-200,440);o.fill()}
 o.restore();o0.clearRect(0,0,440,440);o0.lineWidth=12;o0.strokeStyle='#2b2463';o0.lineJoin='round';shape(o0,thing,'stroke');o0.drawImage(fillC,0,0);
 o0.save();o0.lineWidth=5;o0.strokeStyle='#2b2463';o0.lineCap='round';o0.beginPath();if(thing==='house'){o0.moveTo(112,196);o0.lineTo(328,196)}if(thing==='car'){o0.moveTo(140,222);o0.lineTo(300,222)}o0.stroke();o0.restore();details(o0,thing)}
function extrasBack(k,t){if(st.adds.includes('wings')){const f=Math.sin(t*8)*.35;for(const s of[-1,1]){k.save();k.translate(220+s*100,190);k.scale(s,1);k.rotate(-.3+f);k.fillStyle='#ffffffee';k.strokeStyle='#8f5cff';k.lineWidth=5;k.beginPath();k.moveTo(0,0);k.quadraticCurveTo(110,-110,170,-40);k.quadraticCurveTo(120,-20,140,20);k.quadraticCurveTo(80,10,0,30);k.closePath();k.fill();k.stroke();k.restore()}}}
function extrasFront(k,t){const a=st.adds;k.save();k.lineWidth=6;k.strokeStyle='#2b2463';k.lineCap='round';
 if(a.includes('legs')){for(const s of[-1,1]){const lift=Math.max(0,Math.sin(t*6+(s>0?Math.PI:0)))*18;k.beginPath();k.moveTo(220+s*55,320);k.lineTo(220+s*58,372-lift);k.stroke();k.fillStyle='#ff6b8b';k.beginPath();k.ellipse(220+s*58+s*10,376-lift,22,11,0,0,Math.PI*2);k.fill();k.stroke()}}
 if(a.includes('wheels')){for(const x of[140,300]){k.save();k.translate(x,366);k.rotate(t*5);k.fillStyle='#2b2463';k.beginPath();k.arc(0,0,32,0,Math.PI*2);k.fill();k.fillStyle='#ffd23f';k.beginPath();k.arc(0,0,13,0,Math.PI*2);k.fill();k.strokeStyle='#ffd23f';k.lineWidth=4;for(let i=0;i<4;i++){k.beginPath();k.moveTo(0,0);k.lineTo(Math.cos(i*1.57)*26,Math.sin(i*1.57)*26);k.stroke()}k.restore()}}
 if(a.includes('face')){const cy=st.thing==='house'?160:st.thing==='car'?260:st.thing==='umbrella'?170:205,blink=(t%3.2)<.15;for(const s of[-1,1]){if(blink){k.beginPath();k.moveTo(220+s*34-10,cy);k.lineTo(220+s*34+10,cy);k.stroke()}else{k.fillStyle='#2b2463';k.beginPath();k.arc(220+s*34,cy,11,0,Math.PI*2);k.fill();k.fillStyle='#fff';k.beginPath();k.arc(220+s*34+3,cy-4,4,0,Math.PI*2);k.fill()}}k.fillStyle='#ff8fa3aa';for(const s of[-1,1]){k.beginPath();k.ellipse(220+s*62,cy+22,14,8,0,0,Math.PI*2);k.fill()}k.beginPath();k.arc(220,cy+14,20,.2,Math.PI-.2);k.stroke()}
 if(a.includes('flowers')){const top={house:96,tree:64,cloud:134,car:150,umbrella:96}[st.thing];[-70,0,70].forEach((dx,i)=>{const x=220+dx,y=top+Math.abs(dx)*.5,s=1+Math.sin(t*3+i)*.08;k.strokeStyle='#2a9d5c';k.lineWidth=5;k.beginPath();k.moveTo(x,y+18);k.lineTo(x,y-14);k.stroke();k.fillStyle=['#ff6b8b','#ffd23f','#9b5de5'][i];for(let p=0;p<5;p++){const ang=p*1.257+t;k.beginPath();k.arc(x+Math.cos(ang)*12*s,y-22+Math.sin(ang)*12*s,9,0,Math.PI*2);k.fill()}k.fillStyle='#fff3b0';k.beginPath();k.arc(x,y-22,7,0,Math.PI*2);k.fill()})}
 k.restore()}
let sparkT=0;
function magic(){sparkT=1;P2.magic();P2.burst(parts,400,250,40,['#ffd23f','#fff','#ff6b8b','#9b5de5','#5fe0c0'],9);const n=nameOf();$('#wand-name').textContent=`🪄 ${n}`;P2.say(`뾰로롱! ${n}`)}
const syncs=[
 P2.chips($('#wand-thing'),THINGS.map(([k,n])=>[k,n]),()=>st.thing,v=>{st.thing=v;magic()}),
 P2.chips($('#wand-color'),COLORS.map(([k,n])=>[k,n,k==='base'?'#fff':k==='rainbow'?'conic-gradient(#ff4d6d,#ffd23f,#2ec4b6,#3a86ff,#9b5de5,#ff4d6d)':k]),()=>st.color,v=>{st.color=v;magic()}),
 P2.chips($('#wand-pattern'),PATTERNS.map(([k,n])=>[k,n]),()=>st.pattern,v=>{st.pattern=v;magic()}),
 P2.chips($('#wand-stuff'),STUFF.map(([k,n])=>[k,n]),()=>st.stuff,v=>{st.stuff=v;magic()}),
 P2.chips($('#wand-size'),SIZES.map(([k,n])=>[k,n]),()=>st.size,v=>{st.size=v;magic()}),
 P2.chips($('#wand-add'),ADDS.map(([k,n])=>[k,n]),()=>st.adds,v=>{st.adds=st.adds.includes(v)?st.adds.filter(x=>x!==v):[...st.adds,v];magic()})];
$('#wand-name').textContent='🪄 '+nameOf();
$('#wand-random').onclick=()=>{st.thing=pick(THINGS)[0];st.color=pick(COLORS)[0];st.pattern=pick(PATTERNS)[0];st.stuff=pick(STUFF.slice(1))[0];st.size=pick(SIZES)[0];st.adds=P2.shuffle(ADDS.map(a=>a[0])).slice(0,1+Math.floor(Math.random()*2));syncs.forEach(s=>s());magic()};
$('#wand-reset').onclick=()=>{Object.assign(st,{color:'base',pattern:'none',stuff:'none',size:'m',adds:[]});syncs.forEach(s=>s());magic()};
$('#wand-send').onclick=()=>P2.submit({topic:'change',kind:'wand',canvas:cv,title:nameOf(),data:{change:{...st,adds:[...st.adds]}},status:$('#wand-status')});
$('#wand-save').onclick=()=>{P2.save(cv,'magic-change.png','🪄 '+nameOf());P2.addStar()};
function stage(k,t){const g=k.createRadialGradient(400,240,40,400,260,520);g.addColorStop(0,'#fff6fd');g.addColorStop(1,'#d9ccff');k.fillStyle=g;k.fillRect(0,0,W,H);
 k.fillStyle='#ffffff88';for(let i=0;i<24;i++){const a=i*.9+t*.2,r=200+(i%5)*40;P2.star(k,400+Math.cos(a)*r*1.4,250+Math.sin(a)*r*.6,5+i%3*3,2.4)}
 k.fillStyle='#c4b2ff';k.beginPath();k.ellipse(400,468,250,34,0,0,Math.PI*2);k.fill();k.strokeStyle='#ffffff';k.lineWidth=3;k.setLineDash([8,10]);k.beginPath();k.ellipse(400,468,220,24,t*.2,0,Math.PI*2);k.stroke();k.setLineDash([])}
function wandStick(k,t){k.save();k.translate(700,120);k.rotate(-.6+(sparkT>0?Math.sin(sparkT*20)*.5:Math.sin(t*2)*.08));k.fillStyle='#2b2463';k.fillRect(-6,0,12,150);k.fillStyle='#ffd23f';k.strokeStyle='#2b2463';k.lineWidth=4;P2.star(k,0,-6,36,16);k.stroke();k.restore()}
P2.loop('change','wand',(t,dt)=>{stage(c,t);body(t);const sc={s:.6,m:1,l:1.3}[st.size];let jx=1,jy=1;if(st.stuff==='jelly'){jx=1+Math.sin(t*7)*.04;jy=1-Math.sin(t*7)*.04}
 const a=st.adds;let dx=0,dy=0;if(a.includes('wheels'))dx=Math.sin(t*.9)*90;if(a.includes('legs'))dy=-Math.abs(Math.sin(t*6))*8;if(a.includes('wings'))dy+=-40+Math.sin(t*2)*12;
 const pop=sparkT>0?1+Math.sin(sparkT*Math.PI)*.12:1;sparkT=Math.max(0,sparkT-dt*2);
 c.save();c.translate(400+dx,470+dy);c.scale(sc*jx*pop,sc*jy*pop);c.translate(-220,-380+(a.includes('legs')||a.includes('wheels')?-40:0));extrasBack(c,t);c.globalAlpha=st.stuff==='jelly'?.82:1;c.drawImage(off,0,0);c.globalAlpha=1;extrasFront(c,t);c.restore();
 wandStick(c,t);P2.drawParts(c,parts,dt)});

// ════════ 무엇이 바뀌었을까? ════════
const sv=$('#spot-canvas'),s=sv.getContext('2d'),SW=sv.width,SH=sv.height;
const POOL=['🍎','🧸','🚗','🎈','⚽','🐟','🌻','🍰','🦆','🎁','🪁','🍌','🐢','🧁','🚀','🎺'];
const CH={big:'커졌어요',small:'작아졌어요',flip:'거꾸로 뒤집혔어요',gone:'사라졌어요',swap:'다른 것으로 바뀌었어요'};
const g={on:false,round:0,phase:'idle',t:0,items:[],ans:-1,kind:'',tries:0,parts:[],msg:'',msgT:0,score:0};
const sstat=t=>$('#spot-status').textContent=t;
function layout(n){const cols=n/2,cw=Math.min(200,(SW-120)/cols);return Array.from({length:n},(_,i)=>({x:SW/2+(i%cols-(cols-1)/2)*cw,y:i<cols?230:430}))}
function next(){g.round++;const n=g.round<=2?4:g.round<=4?6:8;const pos=layout(n);g.items=P2.shuffle(POOL).slice(0,n).map((e,i)=>({e,...pos[i],sc:1,rot:0,gone:false}));g.ans=-1;g.kind='';g.tries=0;g.phase='look';g.t=g.round<=2?4:5;const m=`${g.round}번째! 선반을 잘 봐요.`;sstat(m);P2.say(m)}
function change(){g.phase='magic';g.t=.9;P2.magic()}
function apply(){const i=Math.floor(Math.random()*g.items.length),it=g.items[i],kinds=Object.keys(CH);g.kind=pick(kinds);g.ans=i;
 if(g.kind==='big')it.sc=1.55;if(g.kind==='small')it.sc=.5;if(g.kind==='flip')it.rot=Math.PI;if(g.kind==='gone')it.gone=true;if(g.kind==='swap'){it.old=it.e;it.e=pick(POOL.filter(e=>!g.items.some(x=>x.e===e)))}
 g.phase='guess';sstat('무엇이 바뀌었을까요? 바뀐 칸을 눌러요.');P2.say('무엇이 바뀌었을까요?')}
$('#spot-start').onclick=e=>{e.currentTarget.hidden=true;Object.assign(g,{on:true,round:0,score:0});next()};
sv.addEventListener('pointerdown',e=>{if(g.phase!=='guess')return;const p=P2.point(sv,e);const i=g.items.findIndex(it=>Math.abs(p.x-it.x)<80&&Math.abs(p.y-it.y)<90);if(i<0)return;
 if(i===g.ans){const it=g.items[i];const w=g.kind==='swap'?`${it.old}이(가) ${it.e}(으)로 바뀌었어요!`:`${it.gone?'물건이':it.e+'이(가)'} ${CH[g.kind]}!`;g.score++;P2.chime();P2.addStar();P2.burst(g.parts,it.x,it.y,26);g.msg='딩동댕! '+CH[g.kind];g.msgT=1.6;sstat(w);P2.say('딩동댕! '+CH[g.kind]);g.phase='show';g.t=1.8}
 else{g.tries++;P2.oops();g.items[i].shake=.5;if(g.tries>=2){g.phase='show';g.t=2.4;g.msg='여기가 '+CH[g.kind];g.msgT=2.2;sstat(`정답은 이 칸이에요. ${CH[g.kind]}.`);P2.say(CH[g.kind])}else sstat('다시 한 번 잘 살펴봐요!')}});
function shelf(){const k=s;let gr=k.createLinearGradient(0,0,0,SH);gr.addColorStop(0,'#fff4e6');gr.addColorStop(1,'#ffe3c7');k.fillStyle=gr;k.fillRect(0,0,SW,SH);k.fillStyle='#f6d1a8';k.fillRect(40,90,SW-80,440);k.strokeStyle='#2b2463';k.lineWidth=5;k.strokeRect(40,90,SW-80,440);
 for(const y of[300,500]){k.fillStyle='#c98a5a';k.fillRect(40,y,SW-80,22);k.strokeRect(40,y,SW-80,22)}}
P2.loop('change','spot',(t,dt)=>{shelf();const k=s;
 if(g.on||g.items.length){g.items.forEach((it,i)=>{if(it.gone&&g.phase!=='magic'){if(g.phase==='show'&&i===g.ans){k.strokeStyle='#ff5c8a';k.setLineDash([10,8]);k.lineWidth=5;k.strokeRect(it.x-60,it.y-70,120,140);k.setLineDash([])}return}
   it.shake=Math.max(0,(it.shake||0)-dt);k.save();k.translate(it.x+(it.shake?Math.sin(t*60)*8:0),it.y+(g.phase==='look'?Math.sin(t*2+i)*3:0));k.rotate(it.rot);k.scale(it.sc,it.sc);P2.emoji(k,it.e,0,0,96);k.restore();
   if(g.phase==='show'&&i===g.ans){k.strokeStyle='#ff5c8a';k.lineWidth=6;k.beginPath();k.arc(it.x,it.y,78+Math.sin(t*8)*5,0,Math.PI*2);k.stroke()}})}
 if(g.phase==='look'){g.t-=dt;k.fillStyle='#2b2463';P2.round(k,SW/2-150,36,300,26,13);k.fill();k.fillStyle='#ffd23f';P2.round(k,SW/2-146,40,292*Math.max(0,g.t/(g.round<=2?4:5)),18,9);k.fill();P2.text(k,'👀 잘 기억해요!',SW/2,570,34,'#2b2463');if(g.t<=0)change()}
 else if(g.phase==='magic'){g.t-=dt;const a=Math.sin((1-g.t/.9)*Math.PI);k.globalAlpha=a;k.fillStyle='#e9ddff';k.fillRect(0,0,SW,SH);for(let i=0;i<14;i++){k.fillStyle=['#fff','#ffd23f','#c9b8ff'][i%3];k.beginPath();k.arc((i*137)%SW,(i*89)%SH,40+i%3*20,0,Math.PI*2);k.fill()}P2.emoji(k,'🪄',SW/2,SH/2,120);k.globalAlpha=1;if(g.t<=0)apply()}
 else if(g.phase==='guess'){P2.text(k,'🤔 무엇이 바뀌었을까?',SW/2,570,34,'#2b2463')}
 else if(g.phase==='show'){g.t-=dt;if(g.t<=0){if(g.round>=5){g.phase='end';g.on=false;P2.fanfare();P2.burst(g.parts,SW/2,SH/2,70);const m=`다섯 판 중에 ${g.score}번 찾았어요! 눈이 반짝반짝 마법사예요.`;sstat(m);P2.say(m);g.msg=`🏆 ${g.score} / 5`;g.msgT=99;$('#spot-start').hidden=false;$('#spot-start').textContent='▶ 다시 하기'}else next()}}
 else if(!g.on&&!g.items.length){['🍎','🧸','🎈','🚀'].forEach((e,i)=>P2.emoji(k,e,SW/2+(i%2-.5)*200,i<2?230:430,96))}
 P2.drawParts(k,g.parts,dt);
 if(g.msgT>0){g.msgT-=dt;k.globalAlpha=Math.min(1,g.msgT);k.fillStyle='#ffffffee';P2.round(k,SW/2-230,24,460,70,35);k.fill();P2.text(k,g.msg,SW/2,60,36,'#2b2463',null);k.globalAlpha=1}});
P2.thumbs.change=(k,t)=>{const g2=k.createRadialGradient(180,110,10,180,110,200);g2.addColorStop(0,'#fff6fd');g2.addColorStop(1,'#d9ccff');k.fillStyle=g2;k.fillRect(0,0,360,220);const f=(Math.sin(t*1.2)+1)/2;k.globalAlpha=1-f;P2.emoji(k,'🏠',150,120,110);k.globalAlpha=f;P2.emoji(k,'🍭',150,120,110);k.globalAlpha=1;k.save();k.translate(270,90);k.rotate(-.5+Math.sin(t*3)*.2);k.fillStyle='#2b2463';k.fillRect(-4,0,8,90);k.fillStyle='#ffd23f';P2.star(k,0,-4,24,10);k.restore();k.fillStyle='#ffd23f';for(let i=0;i<5;i++)P2.star(k,230+Math.cos(t*2+i)*40,80+Math.sin(t*2+i)*30,6,2.5)};
})();
