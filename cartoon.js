'use strict';
// 빙글빙글 관찰 탐정 · 만화 친구 만들기: 캐릭터, 동작, 배경을 골라 완성해요.
const CARTOON_CHARS={bear:'몽글 곰',cat:'냥냥 고양이',dino:'꼬마 공룡',chick:'삐약 병아리',bunny:'깡총 토끼',penguin:'뒤뚱 펭귄'};
const CARTOON_ACTIONS={wave:'👋 손 흔들기',jump:'⤴️ 깡충 점프',dance:'🎵 신나는 춤',spin:'🔄 빙글 돌기',run:'🏃 달리기',bow:'🙇 꾸벅 인사',sleep:'💤 쿨쿨 잠자기'};
const CARTOON_BGS={park:'꽃밭 공원',sea:'푸른 바다',space:'반짝 우주',classroom:'우리 교실',snow:'눈 오는 마을',rainbow:'무지개 하늘'};
let cartoon={char:'bear',action:'wave',bg:'park'},cartoonPlaying=false,cartoonFrame=0,cartoonStart=0;
const cartoonCanvas=$('#cartoon-canvas'),cc=cartoonCanvas.getContext('2d');
const CHAR_COLORS={bear:{body:'#c89466',belly:'#f3dcc0',line:'#6f4b35'},cat:{body:'#f6c27f',belly:'#fff4e3',line:'#8a5a2c'},dino:{body:'#86cf8f',belly:'#e8f7d6',line:'#3f7a4a'},chick:{body:'#ffd84d',belly:'#fff2a8',line:'#a3801a'},bunny:{body:'#f7d4df',belly:'#fff',line:'#a76c80'},penguin:{body:'#3f4a6b',belly:'#fff',line:'#222a40'}};
function cOval(c,x,y,rx,ry,fill,stroke,lw=4,rot=0){c.beginPath();c.ellipse(x,y,rx,ry,rot,0,Math.PI*2);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}}
function cPoly(c,pts,fill,stroke,lw=4){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.lineJoin='round';c.stroke()}}
// 배경 그리기 (t: 초 단위 시간)
function drawBackground(c,bg,t,w=800,h=520){c.save();let g;
 if(bg==='park'){g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#bfe6ff');g.addColorStop(.62,'#eaf8ff');g.addColorStop(.62,'#9fd98a');g.addColorStop(1,'#7cc46a');c.fillStyle=g;c.fillRect(0,0,w,h);cOval(c,690,80,46,46,'#ffe066');for(const[i,y]of[[0,70],[1,120]]){const x=((t*18+i*380)%(w+240))-120;cOval(c,x,y,58,24,'#fff');cOval(c,x+40,y-12,40,26,'#fff');cOval(c,x-38,y-6,34,20,'#fff')}c.fillStyle='#6aa85a';c.fillRect(70,215,22,110);cOval(c,81,200,70,62,'#5fb36a');cOval(c,120,230,44,40,'#69bd72');for(let i=0;i<14;i++){const x=30+i*57,y=395+(i%3)*38,col=['#ff8fab','#ffd166','#b28dff','#ff9f68'][i%4];for(let k=0;k<5;k++){const a=k*Math.PI*2/5+t*.4*(i%2?1:-1);cOval(c,x+Math.cos(a)*9,y+Math.sin(a)*9,7,7,col)}cOval(c,x,y,5,5,'#fff2a8')}}
 else if(bg==='sea'){g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8fd3ff');g.addColorStop(.42,'#d9f3ff');c.fillStyle=g;c.fillRect(0,0,w,h);cOval(c,110,80,44,44,'#ffe27a');c.fillStyle='#3fa7d6';c.beginPath();c.moveTo(0,230);for(let x=0;x<=w;x+=20)c.lineTo(x,230+Math.sin(x/40+t*2)*8);c.lineTo(w,h);c.lineTo(0,h);c.fill();c.fillStyle='#5cc0e8';c.beginPath();c.moveTo(0,270);for(let x=0;x<=w;x+=20)c.lineTo(x,270+Math.sin(x/55-t*1.6)*9);c.lineTo(w,h);c.lineTo(0,h);c.fill();c.fillStyle='#f6dfa4';c.beginPath();c.moveTo(0,h);c.lineTo(0,400);c.quadraticCurveTo(400,350,w,400);c.lineTo(w,h);c.fill();for(let i=0;i<7;i++){const y=(360-((t*40+i*60)%200)),x=80+i*105+Math.sin(t*2+i)*8;c.strokeStyle='#ffffffcc';c.lineWidth=3;c.beginPath();c.arc(x,y,7+(i%3)*3,0,Math.PI*2);c.stroke()}cPoly(c,[[640,450],[700,420],[690,470]],'#ff8f70','#c4614a',3);}
 else if(bg==='space'){g=c.createRadialGradient(400,200,40,400,260,520);g.addColorStop(0,'#3b3f8f');g.addColorStop(1,'#13163a');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<60;i++){const x=(i*137)%w,y=(i*89)%(h-120),r=1+((i*7)%3),a=.4+.6*Math.abs(Math.sin(t*2+i));c.fillStyle=`rgba(255,255,220,${a})`;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}cOval(c,650,110,52,52,'#f4a261');c.strokeStyle='#ffd6a5';c.lineWidth=6;c.beginPath();c.ellipse(650,110,86,20,-.3,0,Math.PI*2);c.stroke();cOval(c,140,90,26,26,'#a8dadc');const sx=((t*90)%(w+300))-150;c.strokeStyle='#ffffffaa';c.lineWidth=3;c.beginPath();c.moveTo(sx,40+sx*.15);c.lineTo(sx-70,30+sx*.15-10);c.stroke();cOval(c,400,560,520,140,'#b8b4d6');for(const[x,y,r]of[[200,450,30],[560,470,22],[380,500,16]])cOval(c,x,y,r,r*.45,'#9c97c4')}
 else if(bg==='classroom'){c.fillStyle='#fff6e5';c.fillRect(0,0,w,h);c.fillStyle='#e9c49a';c.fillRect(0,390,w,h-390);for(let x=0;x<w;x+=80){c.fillStyle='#ddb58a';c.fillRect(x,390,3,h)}c.fillStyle='#2f6b4f';c.beginPath();c.roundRect(170,50,460,200,10);c.fill();c.strokeStyle='#b07a45';c.lineWidth=12;c.stroke();c.fillStyle='#ffffffdd';c.font='bold 34px "Malgun Gothic",sans-serif';c.textAlign='center';c.fillText('오늘도 즐거운 상상!',400,140);c.font='26px "Malgun Gothic",sans-serif';c.fillText('○ △ □',400,195);c.fillStyle='#bfe3ff';c.fillRect(40,70,90,120);c.strokeStyle='#fff';c.lineWidth=6;c.strokeRect(40,70,90,120);c.beginPath();c.moveTo(85,70);c.lineTo(85,190);c.stroke();const sw=Math.sin(t*2)*.12;c.save();c.translate(710,60);c.rotate(sw);c.fillStyle='#b07a45';c.fillRect(-2,0,4,40);cOval(c,0,70,32,32,'#fff','#555',4);c.restore();for(let i=0;i<6;i++){c.fillStyle=['#ff8fab','#ffd166','#8ecae6','#b5e48c','#cdb4db','#ffb703'][i];c.beginPath();c.moveTo(170+i*80,265);c.lineTo(210+i*80,265);c.lineTo(190+i*80,292);c.fill()}}
 else if(bg==='snow'){g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#9db4d8');g.addColorStop(1,'#dfe9f7');c.fillStyle=g;c.fillRect(0,0,w,h);for(const[x,col]of[[90,'#e76f51'],[600,'#457b9d']]){c.fillStyle=col;c.fillRect(x,240,130,120);cPoly(c,[[x-15,245],[x+65,180],[x+145,245]],'#fff','#b8c4d6',3);c.fillStyle='#ffe58a';c.fillRect(x+25,275,30,30);c.fillRect(x+78,275,30,30)}cOval(c,400,560,560,170,'#fff');for(let i=0;i<70;i++){const x=(i*113+Math.sin(t+i)*20)%w,y=((i*71)+t*(30+i%4*12))%h;c.fillStyle='#fff';c.beginPath();c.arc(x,y,2+(i%3),0,Math.PI*2);c.fill()}cOval(c,720,420,30,30,'#fff','#b8c4d6',3);cOval(c,720,375,22,22,'#fff','#b8c4d6',3);cPoly(c,[[720,373],[740,377],[720,381]],'#f4a261')}
 else {g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ffd6e7');g.addColorStop(1,'#e2f0ff');c.fillStyle=g;c.fillRect(0,0,w,h);['#ff595e','#ff924c','#ffca3a','#8ac926','#1982c4','#6a4c93'].forEach((col,i)=>{c.strokeStyle=col;c.lineWidth=18;c.beginPath();c.arc(400,470,330-i*18,Math.PI,0);c.stroke()});for(const[i,y]of[[0,90],[1,150],[2,60]]){const x=((t*14+i*300)%(w+240))-120;cOval(c,x,y,52,22,'#fff');cOval(c,x+34,y-12,36,24,'#fff')}cOval(c,400,560,520,150,'#bde0a8');for(let i=0;i<5;i++){const x=120+i*140,y=60+Math.sin(t*3+i)*12;c.fillStyle='#ffd166';c.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5-Math.PI/2,r=k%2?6:14;c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}c.fill()}}
 c.restore()}
// 동작에 따른 자세 (p: 0~1 반복 위상, t: 초)
function cartoonPose(action,t){const P=Math.PI*2,s=Math.sin,o={x:0,y:0,rot:0,sx:1,sy:1,aL:.25,aR:.25,lL:0,lR:0,blink:(t%3)<.12,mouth:'smile',fx:null,face:1};
 switch(action){case 'wave':o.aR=2.6+s(t*P*1.6)*.45;o.rot=s(t*P*.5)*.04;break;
 case 'jump':{const p=(t/0.8)%1,h=s(p*Math.PI);o.y=-h*110;const land=p<.12||p>.88;o.sy=land?.86:1+h*.06;o.sx=land?1.12:1-h*.04;o.aL=o.aR=.4+h*2;o.lL=o.lR=h*16;o.mouth='open';if(land)o.fx='dust';break}
 case 'dance':{o.rot=s(t*P)*.22;o.x=s(t*P)*40;o.y=-Math.abs(s(t*P*2))*20;o.aL=1.4+s(t*P*2)*.9;o.aR=1.4-s(t*P*2)*.9;o.lL=Math.max(0,s(t*P*2))*18;o.lR=Math.max(0,-s(t*P*2))*18;o.mouth='open';o.fx='notes';break}
 case 'spin':{o.sx=Math.cos(t*P*.8);o.face=o.sx<0?-1:1;o.y=-Math.abs(s(t*P*.8))*18;o.aL=o.aR=1.5;o.fx='swirl';break}
 case 'run':{o.x=s(t*.9)*220;o.face=Math.cos(t*.9)>=0?1:-1;o.y=-Math.abs(s(t*P*2))*16;o.rot=.1*o.face;o.aL=.6+s(t*P*2)*1.1;o.aR=.6-s(t*P*2)*1.1;o.lL=Math.max(0,s(t*P*2))*22;o.lR=Math.max(0,-s(t*P*2))*22;o.mouth='open';o.fx='speed';break}
 case 'bow':{const b=Math.max(0,s(t*P*.5));o.sy=1-b*.08;o.rot=0;o.y=b*14;o.bow=b;o.aL=o.aR=-.3;o.blink=b>.5;break}
 case 'sleep':{o.blink=true;o.sy=1+s(t*P*.4)*.04;o.aL=o.aR=.1;o.mouth='sleep';o.fx='zzz';o.y=8;break}}
 return o}
function drawCartoonChar(c,kind,o,cx=400,floor=430){const col=CHAR_COLORS[kind],L=col.line;c.save();
 // 그림자
 cOval(c,cx+o.x,floor+4,85*(1-Math.min(.5,-o.y/260)),14,'#00000022');
 c.translate(cx+o.x,floor+o.y);c.rotate(o.rot);c.scale(o.sx,o.sy);
 // 꼬리
 if(kind==='dino'){cPoly(c,[[-38,-55],[-120,-20],[-30,-20]],col.body,L)}
 if(kind==='bunny')cOval(c,-50,-50,16,16,'#fff',L,3);
 if(kind==='cat'){c.strokeStyle=L;c.lineWidth=16;c.lineCap='round';c.beginPath();c.moveTo(-40,-50);c.quadraticCurveTo(-100,-60,-90,-120+Math.sin(performance.now()/300)*10);c.stroke();c.strokeStyle=col.body;c.lineWidth=10;c.stroke()}
 // 다리
 for(const sd of [-1,1]){const lift=sd<0?o.lL:o.lR;cOval(c,sd*28,-12-lift,kind==='chick'||kind==='penguin'?22:20,14,kind==='chick'?'#ff9f1c':kind==='penguin'?'#ffb347':col.body,L,3)}
 // 팔 (뒤)
 const arm=(sd,a)=>{c.save();c.translate(sd*44,-78);c.rotate(-sd*a);const w=kind==='chick'||kind==='penguin';if(w)cOval(c,0,26,13,32,kind==='penguin'?col.body:'#ffcf33',L,3);else cOval(c,0,24,12,28,col.body,L,3);c.restore()};
 arm(-1,o.aL);arm(1,o.aR);
 // 몸
 cOval(c,0,-60,52,50,col.body,L);cOval(c,0,-52,34,32,col.belly,null);
 // 머리
 c.save();if(o.bow){c.translate(0,-100);c.rotate(o.bow*.45);c.translate(0,100)}
 const hy=-150;
 if(kind==='bear'){cOval(c,-52,hy-50,20,20,col.body,L);cOval(c,52,hy-50,20,20,col.body,L);cOval(c,-52,hy-50,10,10,col.belly,null);cOval(c,52,hy-50,10,10,col.belly,null)}
 if(kind==='cat'){cPoly(c,[[-60,hy-28],[-50,hy-82],[-18,hy-52]],col.body,L);cPoly(c,[[60,hy-28],[50,hy-82],[18,hy-52]],col.body,L)}
 if(kind==='bunny'){for(const sd of [-1,1]){c.save();c.translate(sd*26,hy-50);c.rotate(sd*(.15+Math.sin(performance.now()/400)*.06));cOval(c,0,-40,17,48,col.body,L,3);cOval(c,0,-40,8,34,'#ffb3c8',null);c.restore()}}
 if(kind==='dino')for(let i=-2;i<=2;i++){const a=-Math.PI/2+i*.36,pt=(ang,r)=>[Math.cos(ang)*72*r,hy+Math.sin(ang)*64*r];cPoly(c,[pt(a-.16,.92),pt(a,1.32),pt(a+.16,.92)],'#4fa860',L,3)}
 cOval(c,0,hy,72,64,col.body,L);
 if(kind==='penguin')cOval(c,0,hy+10,54,46,'#fff',null);
 if(kind==='chick'){c.strokeStyle=L;c.lineWidth=4;c.beginPath();c.moveTo(0,hy-62);c.quadraticCurveTo(-8,hy-90,8,hy-92);c.moveTo(0,hy-62);c.quadraticCurveTo(14,hy-86,24,hy-80);c.stroke()}
 if(kind==='dino'){cOval(c,0,hy+22,46,26,'#a5dfab',null)}
 // 얼굴
 c.save();c.translate(o.face*6,0);
 for(const sd of [-1,1]){if(o.blink){c.strokeStyle='#2b2d42';c.lineWidth=4;c.lineCap='round';c.beginPath();c.arc(sd*24,hy-6,8,0.2,Math.PI-.2);c.stroke()}else{cOval(c,sd*24,hy-8,9,12,'#2b2d42');cOval(c,sd*24+3,hy-12,3,4,'#fff')}}
 cOval(c,-44,hy+14,11,7,'#ff8fa3aa');cOval(c,44,hy+14,11,7,'#ff8fa3aa');
 if(kind==='chick'||kind==='penguin')cPoly(c,[[-12,hy+6],[12,hy+6],[0,hy+22]],'#ff9f1c',L,2);
 else if(kind==='bear'||kind==='dino'){cOval(c,0,hy+10,8,6,'#2b2d42')}else{cPoly(c,[[-6,hy+6],[6,hy+6],[0,hy+13]],'#e5707e')}
 c.strokeStyle='#2b2d42';c.lineWidth=3.5;c.lineCap='round';c.beginPath();
 if(o.mouth==='open'){c.fillStyle='#e5707e';c.ellipse(0,hy+30,10,9,0,0,Math.PI);c.fill();c.stroke()}
 else if(o.mouth==='sleep'){c.ellipse(0,hy+28,5,4,0,0,Math.PI*2);c.stroke()}
 else{c.arc(0,hy+20,12,.2,Math.PI-.2);c.stroke()}
 if(kind==='cat'){c.lineWidth=2;for(const sd of [-1,1])for(const dy of [-4,6]){c.beginPath();c.moveTo(sd*40,hy+14+dy);c.lineTo(sd*70,hy+10+dy*1.4);c.stroke()}}
 c.restore();c.restore();c.restore();
 // 효과
 const X=cx+o.x,t=performance.now()/1000;c.save();c.fillStyle='#4a4e8a';c.font='bold 30px "Malgun Gothic",sans-serif';c.textAlign='center';
 if(o.fx==='notes'){for(let i=0;i<3;i++){const p=(t*.7+i/3)%1;c.globalAlpha=1-p;c.fillText(['♪','♫','♬'][i],X+(i-1)*80+Math.sin(p*6)*10,floor-240-p*90)}}
 if(o.fx==='zzz'){for(let i=0;i<3;i++){const p=(t*.5+i/3)%1;c.globalAlpha=1-p;c.font=`bold ${20+p*22}px sans-serif`;c.fillText('Z',X+60+p*50,floor-220-p*80)}}
 if(o.fx==='dust'){c.globalAlpha=.6;for(const sd of [-1,1])cOval(c,X+sd*70,floor-6,22,10,'#ffffff')}
 if(o.fx==='speed'){c.strokeStyle='#ffffffcc';c.lineWidth=5;c.lineCap='round';for(let i=0;i<3;i++){const y=floor-60-i*45,dir=-o.face;c.beginPath();c.moveTo(X+dir*90,y);c.lineTo(X+dir*(150+i*20),y);c.stroke()}}
 if(o.fx==='swirl'){c.strokeStyle='#ffd166';c.lineWidth=5;c.beginPath();c.ellipse(X,floor-40,110,22,0,t*6%(Math.PI*2),t*6%(Math.PI*2)+Math.PI*1.2);c.stroke()}
 c.restore()}
function bubbleText(c,text,x,y){if(!text)return;c.save();c.font='bold 26px "Malgun Gothic",sans-serif';const w=Math.min(360,c.measureText(text).width+44);const bx=Math.max(20,Math.min(780-w,x-w/2));c.fillStyle='#fff';c.strokeStyle='#4a4e8a';c.lineWidth=4;c.beginPath();c.roundRect(bx,y-34,w,60,24);c.fill();c.stroke();c.beginPath();c.moveTo(x-12,y+25);c.lineTo(x+4,y+48);c.lineTo(x+14,y+25);c.fill();c.fillStyle='#2b2d42';c.textAlign='center';c.textBaseline='middle';c.fillText(text,bx+w/2,y-4,w-30);c.restore()}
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
