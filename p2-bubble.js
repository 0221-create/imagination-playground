'use strict';
// 1. 비눗방울이 그림이 된다면: 방울 그림 그리기 + 방울 속 그림 찾기
(()=>{
const {$,rand,pick}=P2;
// ════════ 방울 그림 그리기 ════════
const cv=$('#bubble-canvas'),c=cv.getContext('2d'),W=cv.width,H=cv.height;
const paper=document.createElement('canvas');paper.width=W;paper.height=H;const pc=paper.getContext('2d');
const COLORS=[['#e63946','빨강'],['#ff5c8a','분홍'],['#ff9f1c','주황'],['#ffd23f','노랑'],['#9bdc28','연두'],['#2ec4b6','초록'],['#4cc9f0','하늘'],['#3a86ff','파랑'],['#8f5cff','보라'],['#9c6644','갈색'],['#2b2d42','검정'],['rainbow','무지개']];
const TOOLS=[['bubble','🫧 방울'],['pen','✏️ 그리기'],['eyes','👀 눈'],['mouth','👄 입'],['stem','🌿 줄기'],['legs','🦵 다리'],['sparkle','✨ 반짝']];
const EYES=[['round','⚫ 동그란 눈'],['shine','✨ 반짝 눈'],['happy','😊 웃는 눈'],['wink','😉 윙크'],['sleepy','😪 졸린 눈'],['heart','😍 하트 눈'],['angry','😠 화난 눈']];
const MOUTHS=[['smile','🙂 방긋'],['laugh','😆 하하'],['oh','😮 놀란 입'],['tongue','😛 메롱'],['sad','🙁 시무룩'],['teeth','👹 이빨 괴물'],['kiss','😙 쪽']];
const PENS=[['5','가늘게'],['11','보통'],['22','굵게']];
const BGS=[['none','⬜ 배경 없음'],['flower','🌸 꽃밭'],['sea','🐟 바닷속'],['monster','👾 괴물 나라'],['sky','🎈 풍선 하늘'],['space','🪐 우주'],['home','🏠 우리 집']];
const SIZES=[['s','🔹 작게',28],['m','🔵 보통',50],['l','🟣 크게',80],['free','👆 꾹 누른 만큼',0]];
const st={col:'#ff5c8a',tool:'bubble',bg:'none',size:'m',eyes:'round',mouth:'smile',pen:'11'};
const sizeR=()=>SIZES.find(x=>x[0]===st.size)[2];
const RB=['#ff5c8a','#ff9f1c','#ffd23f','#2ec4b6','#3a86ff','#8f5cff'];
const colOf=()=>st.col==='rainbow'?pick(RB):st.col;
P2.chips($('#bubble-colors'),COLORS.map(([k,n])=>[k,n,k==='rainbow'?'conic-gradient(#ff5c8a,#ffd23f,#2ec4b6,#3a86ff,#8f5cff,#ff5c8a)':k]),()=>st.col,v=>{st.col=v;if(!['bubble','sparkle','pen'].includes(st.tool)){st.tool='bubble';syncTool();showOpt()}P2.tone(660,.08)});
const syncTool=P2.chips($('#bubble-tools'),TOOLS,()=>st.tool,v=>{st.tool=v;P2.tone(520,.08);showOpt();status(v==='bubble'?'꾹 누르면 방울이 커져요. 떠다니는 방울을 톡!':v==='pen'?'손가락이나 마우스로 쓱쓱 그려요. 물감 색으로 그려져요.':'방울 자국 위를 눌러 '+TOOLS.find(t=>t[0]===v)[1].slice(2)+' 도장을 찍어요.')});
// 눈·입 모양, 펜 굵기 고르기
function showOpt(){const t=st.tool,row=$('#bubble-opt-row');const cfg=t==='eyes'?['눈 모양',EYES,'eyes']:t==='mouth'?['입 모양',MOUTHS,'mouth']:t==='pen'?['펜 굵기',PENS,'pen']:null;row.hidden=!cfg;if(!cfg)return;
 $('#bubble-opt-label').textContent=cfg[0];P2.chips($('#bubble-opt'),cfg[1],()=>st[cfg[2]],v=>{st[cfg[2]]=v;P2.tone(760,.07)})}
P2.chips($('#bubble-size'),SIZES.map(([k,n])=>[k,n]),()=>st.size,v=>{st.size=v;P2.tone(v==='s'?880:v==='l'?330:520,.1);status(v==='free'?'꾹 누르는 동안 방울이 점점 커져요.':`${SIZES.find(x=>x[0]===v)[1].slice(2).trim()} 방울을 불어요. 도화지를 톡 눌러 봐요.`);if(st.tool!=='bubble'){st.tool='bubble';syncTool();showOpt()}});
P2.chips($('#bubble-bg'),BGS,()=>st.bg,v=>{st.bg=v;drawBG();const n=bgName();status(v==='none'?'하얀 도화지로 바꿨어요.':`배경이 ‘${n}’(으)로 바뀌었어요!`);if(v!=='none')P2.say(`${n} 배경`);P2.magic()});
const bgName=()=>BGS.find(x=>x[0]===st.bg)[1].slice(2).trim();
const status=t=>$('#bubble-status').textContent=t;
function clearPaper(){pc.clearRect(0,0,W,H)}
// 배경 그림 (방울 자국이 잘 보이게 부드러운 색으로)
const bgc=document.createElement('canvas');bgc.width=W;bgc.height=H;const b=bgc.getContext('2d');
function sky(top,bot){const g=b.createLinearGradient(0,0,0,H);g.addColorStop(0,top);g.addColorStop(1,bot);b.fillStyle=g;b.fillRect(0,0,W,H)}
function cloud(x,y,s,col='#ffffffdd'){b.fillStyle=col;b.beginPath();b.ellipse(x,y,60*s,22*s,0,0,Math.PI*2);b.ellipse(x+34*s,y-14*s,38*s,26*s,0,0,Math.PI*2);b.ellipse(x-30*s,y-8*s,30*s,20*s,0,0,Math.PI*2);b.fill()}
function hills(cols,base){cols.forEach((col,i)=>{b.fillStyle=col;b.beginPath();b.moveTo(0,H);for(let x=0;x<=W;x+=20)b.lineTo(x,base+i*50-Math.sin(x/W*Math.PI*(2+i)+i)*40);b.lineTo(W,H);b.fill()})}
function drawBG(){const k=st.bg;b.clearRect(0,0,W,H);let seed=7;const r=()=>(seed=(seed*9301+49297)%233280)/233280;
 if(k==='none'){b.fillStyle='#fffdf7';b.fillRect(0,0,W,H);b.strokeStyle='#e9e3ff';b.lineWidth=1;for(let y=40;y<H;y+=40){b.beginPath();b.moveTo(0,y);b.lineTo(W,y);b.stroke()}return}
 if(k==='flower'){sky('#bfe7ff','#f2fbff');b.fillStyle='#fff1a8';b.beginPath();b.arc(820,90,50,0,Math.PI*2);b.fill();cloud(200,90,1);cloud(560,70,.8);hills(['#c8efc0','#a8e2a0'],380);
  for(let i=0;i<70;i++){const x=r()*W,y=430+r()*170,s=6+r()*6;b.strokeStyle='#5fb76b';b.lineWidth=2;b.beginPath();b.moveTo(x,y);b.lineTo(x,y+14);b.stroke();b.fillStyle=['#ffb3c7','#fff3a0','#ffffff','#d7c4ff'][i%4];for(let p=0;p<5;p++){const a=p*1.257;b.beginPath();b.arc(x+Math.cos(a)*s*.7,y+Math.sin(a)*s*.7,s*.55,0,Math.PI*2);b.fill()}b.fillStyle='#ffc94d';b.beginPath();b.arc(x,y,s*.4,0,Math.PI*2);b.fill()}}
 if(k==='sea'){sky('#bfeaff','#6fc3e8');b.fillStyle='#ffffff22';for(let i=0;i<5;i++){b.beginPath();b.moveTo(120+i*180,0);b.lineTo(180+i*180,0);b.lineTo(60+i*200,H);b.lineTo(10+i*200,H);b.fill()}
  b.fillStyle='#f3dfae';b.beginPath();b.moveTo(0,H);for(let x=0;x<=W;x+=20)b.lineTo(x,540-Math.sin(x/120)*14);b.lineTo(W,H);b.fill();
  for(let i=0;i<9;i++){const x=40+i*110+r()*30;b.strokeStyle=['#4cb87a','#2f9e8f'][i%2];b.lineWidth=10;b.lineCap='round';b.beginPath();b.moveTo(x,560);b.bezierCurveTo(x-30,480,x+30,440,x,360+r()*60);b.stroke()}
  b.strokeStyle='#ffffffaa';b.lineWidth=2;for(let i=0;i<24;i++){b.beginPath();b.arc(r()*W,r()*480,3+r()*8,0,Math.PI*2);b.stroke()}b.fillStyle='#ff9fb2';for(let i=0;i<4;i++)P2.star(b,100+i*240+r()*40,575,14,6)}
 if(k==='monster'){sky('#f3d9ff','#ffe1f0');hills(['#d8c2ff','#c7f0d8'],400);
  [[180,420,70,'#ffb3c7'],[480,380,90,'#b8f0ff'],[790,430,64,'#fff1a8']].forEach(([x,y,s,col])=>{b.fillStyle=col;b.beginPath();b.ellipse(x,y,s,s*.8,0,Math.PI,0);b.fill();b.fillStyle='#ffffffcc';for(let j=0;j<4;j++){b.beginPath();b.arc(x-s*.5+j*s*.35,y-s*.35-(j%2)*12,8,0,Math.PI*2);b.fill()}b.fillStyle='#f3ead8';b.fillRect(x-s*.18,y,s*.36,s*.6);
   b.fillStyle='#fff';b.beginPath();b.arc(x-12,y+s*.25,7,0,Math.PI*2);b.arc(x+12,y+s*.25,7,0,Math.PI*2);b.fill();b.fillStyle='#5a4b8a';b.beginPath();b.arc(x-12,y+s*.27,3,0,Math.PI*2);b.arc(x+12,y+s*.27,3,0,Math.PI*2);b.fill()});
  b.fillStyle='#ffffffaa';for(let i=0;i<20;i++)P2.star(b,r()*W,r()*300,4+r()*6,2,4)}
 if(k==='sky'){sky('#a9dcff','#fff0f6');cloud(140,140,1.3);cloud(500,90,1);cloud(800,180,1.2);cloud(320,300,.9,'#ffffffaa');
  for(let i=0;i<9;i++){const x=60+r()*840,y=230+r()*300,s=.5+r()*.5,col=['#ffb3c7','#fff3a0','#b8f0ff','#d7c4ff','#c8efc0'][i%5];b.strokeStyle='#ffffffcc';b.lineWidth=2;b.beginPath();b.moveTo(x,y+30*s);b.quadraticCurveTo(x+10,y+70*s,x-4,y+110*s);b.stroke();b.fillStyle=col;b.beginPath();b.ellipse(x,y,22*s,28*s,0,0,Math.PI*2);b.fill();b.fillStyle='#ffffff88';b.beginPath();b.ellipse(x-7*s,y-9*s,5*s,9*s,-.4,0,Math.PI*2);b.fill()}}
 if(k==='space'){sky('#2c2766','#5b4fa8');b.fillStyle='#ffffff';for(let i=0;i<90;i++){b.globalAlpha=.4+r()*.6;b.beginPath();b.arc(r()*W,r()*H,r()*2.2,0,Math.PI*2);b.fill()}b.globalAlpha=1;
  b.fillStyle='#ffcf8a';b.beginPath();b.arc(800,130,60,0,Math.PI*2);b.fill();b.strokeStyle='#ffe9c4';b.lineWidth=8;b.beginPath();b.ellipse(800,130,100,24,-.3,0,Math.PI*2);b.stroke();
  b.fillStyle='#a8e6ff';b.beginPath();b.arc(140,470,90,0,Math.PI*2);b.fill();b.fillStyle='#7fd1a0';b.beginPath();b.ellipse(110,450,40,24,.4,0,Math.PI*2);b.ellipse(180,500,30,18,0,0,Math.PI*2);b.fill();
  b.fillStyle='#fff6b0';for(let i=0;i<8;i++)P2.star(b,r()*W,r()*H,7+r()*6,3)}
 if(k==='home'){b.fillStyle='#fff3e2';b.fillRect(0,0,W,H);b.fillStyle='#ffe6cc';for(let x=0;x<W;x+=60)b.fillRect(x,0,30,430);
  b.fillStyle='#bfe7ff';b.fillRect(600,70,250,200);b.strokeStyle='#c98a5a';b.lineWidth=12;b.strokeRect(600,70,250,200);b.beginPath();b.moveTo(725,70);b.lineTo(725,270);b.moveTo(600,170);b.lineTo(850,170);b.stroke();b.fillStyle='#ffffffcc';b.beginPath();b.ellipse(680,120,40,14,0,0,Math.PI*2);b.fill();
  b.fillStyle='#fffdf7';b.fillRect(120,90,200,150);b.strokeStyle='#ffb3c7';b.lineWidth=10;b.strokeRect(120,90,200,150);b.fillStyle='#ffd23f';b.beginPath();b.arc(170,140,18,0,Math.PI*2);b.fill();b.fillStyle='#9fd9a8';b.beginPath();b.moveTo(130,230);b.lineTo(200,160);b.lineTo(260,230);b.fill();
  b.fillStyle='#e8c39a';b.fillRect(0,430,W,170);b.strokeStyle='#d6ab7c';b.lineWidth=3;for(let y=470;y<H;y+=40){b.beginPath();b.moveTo(0,y);b.lineTo(W,y);b.stroke()}
  b.fillStyle='#ffb3c7';b.beginPath();b.roundRect(300,350,300,110,30);b.fill();b.fillStyle='#ff9fb8';b.beginPath();b.roundRect(280,330,60,130,24);b.roundRect(560,330,60,130,24);b.fill();b.fillStyle='#c9e7ff';b.beginPath();b.ellipse(450,520,200,40,0,0,Math.PI*2);b.fill()}
}
drawBG();
function composite(){const out=document.createElement('canvas');out.width=W;out.height=H;const k=out.getContext('2d');k.drawImage(bgc,0,0);k.drawImage(paper,0,0);return out}
clearPaper();
const bubbles=[],parts=[];let grow=null;
function splat(b){const {x,y,r,col}=b;pc.save();
 // 물감 자국: 가운데는 옅고, 테두리는 진하게, 둘레에 작은 물방울
 let g=pc.createRadialGradient(x,y,r*.1,x,y,r);g.addColorStop(0,col+'33');g.addColorStop(.75,col+'66');g.addColorStop(.93,col+'cc');g.addColorStop(1,col+'00');pc.fillStyle=g;pc.beginPath();
 for(let i=0;i<=36;i++){const a=i/36*Math.PI*2,rr=r*(1+Math.sin(a*5+r)*.04);pc.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}pc.fill();
 pc.strokeStyle=col+'aa';pc.lineWidth=2;pc.beginPath();pc.arc(x,y,r*.92,0,Math.PI*2);pc.stroke();
 pc.globalAlpha=.6;pc.strokeStyle='#ffffff';pc.lineWidth=3;pc.beginPath();pc.arc(x-r*.2,y-r*.25,r*.45,3.6,4.6);pc.stroke();pc.globalAlpha=1;
 pc.fillStyle=col+'bb';const n=Math.round(4+r/12);for(let i=0;i<n;i++){const a=rand(0,Math.PI*2),d=r*rand(1.05,1.5);pc.beginPath();pc.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,rand(2,r/9),0,Math.PI*2);pc.fill()}
 pc.restore()}
const INK='#2b2463';
function ball(k,x,y,r){k.fillStyle='#fff';k.strokeStyle=INK;k.lineWidth=4;k.beginPath();k.arc(x,y,r,0,Math.PI*2);k.fill();k.stroke()}
function eyes(k,x,y,kind){k.strokeStyle=INK;k.fillStyle=INK;k.lineWidth=5;
 for(const s of[-1,1]){const ex=x+s*24;
  if(kind==='round'){ball(k,ex,y,16);k.fillStyle=INK;k.beginPath();k.arc(ex+3,y+3,7,0,Math.PI*2);k.fill();k.fillStyle='#fff';k.beginPath();k.arc(ex+5,y,2.5,0,Math.PI*2);k.fill()}
  else if(kind==='shine'){ball(k,ex,y,19);k.fillStyle=INK;k.beginPath();k.arc(ex,y+2,13,0,Math.PI*2);k.fill();k.fillStyle='#fff';k.beginPath();k.arc(ex+4,y-3,5,0,Math.PI*2);k.fill();P2.star(k,ex-5,y+7,5,2,4)}
  else if(kind==='happy'){k.beginPath();k.arc(ex,y+6,13,Math.PI*1.1,Math.PI*1.9);k.stroke()}
  else if(kind==='wink'){if(s<0){ball(k,ex,y,16);k.fillStyle=INK;k.beginPath();k.arc(ex+2,y+3,7,0,Math.PI*2);k.fill()}else{k.beginPath();k.moveTo(ex-14,y-8);k.lineTo(ex+10,y);k.lineTo(ex-14,y+8);k.stroke()}}
  else if(kind==='sleepy'){k.beginPath();k.arc(ex,y-4,13,Math.PI*.15,Math.PI*.85);k.stroke();if(s>0){k.font=`20px ${P2.FONT}`;k.fillText('z',ex+22,y-18)}}
  else if(kind==='heart'){k.fillStyle='#ff4d6d';k.strokeStyle=INK;k.lineWidth=3;k.beginPath();k.moveTo(ex,y+14);k.bezierCurveTo(ex-24,y-2,ex-12,y-22,ex,y-9);k.bezierCurveTo(ex+12,y-22,ex+24,y-2,ex,y+14);k.fill();k.stroke()}
  else if(kind==='angry'){ball(k,ex,y+2,14);k.fillStyle=INK;k.beginPath();k.arc(ex-s*2,y+5,6,0,Math.PI*2);k.fill();k.lineWidth=6;k.beginPath();k.moveTo(ex-s*16,y-20);k.lineTo(ex+s*12,y-9);k.stroke();k.lineWidth=5}}}
function mouth(k,x,y,kind){k.strokeStyle=INK;k.lineWidth=6;k.fillStyle='#ff6b8b';k.beginPath();
 if(kind==='smile'){k.arc(x,y-10,24,.2*Math.PI,.8*Math.PI);k.stroke()}
 else if(kind==='laugh'){k.moveTo(x-26,y-6);k.lineTo(x+26,y-6);k.arc(x,y-6,26,0,Math.PI);k.fillStyle='#7a1f3d';k.fill();k.stroke();k.fillStyle='#ff8fa3';k.beginPath();k.ellipse(x,y+12,12,7,0,0,Math.PI*2);k.fill()}
 else if(kind==='oh'){k.fillStyle='#7a1f3d';k.ellipse(x,y,11,15,0,0,Math.PI*2);k.fill();k.stroke()}
 else if(kind==='tongue'){k.arc(x,y-10,22,.2*Math.PI,.8*Math.PI);k.stroke();k.fillStyle='#ff6b8b';k.beginPath();k.ellipse(x+4,y+12,10,13,0,0,Math.PI*2);k.fill();k.lineWidth=4;k.stroke();k.beginPath();k.moveTo(x+4,y+4);k.lineTo(x+4,y+16);k.stroke()}
 else if(kind==='sad'){k.arc(x,y+16,22,1.2*Math.PI,1.8*Math.PI);k.stroke()}
 else if(kind==='teeth'){k.moveTo(x-34,y-8);k.quadraticCurveTo(x,y+40,x+34,y-8);k.closePath();k.fillStyle='#7a1f3d';k.fill();k.stroke();k.fillStyle='#fff';k.lineWidth=3;for(const dx of[-18,0,18]){k.beginPath();k.moveTo(dx+x-8,y-7);k.lineTo(dx+x,y+6);k.lineTo(dx+x+8,y-7);k.closePath();k.fill();k.stroke()}}
 else if(kind==='kiss'){k.fillStyle='#ff4d6d';k.ellipse(x,y,9,11,0,0,Math.PI*2);k.fill();k.stroke();k.fillStyle='#ff8fa3';k.beginPath();k.moveTo(x+34,y-4);k.bezierCurveTo(x+22,y-14,x+28,y-26,x+36,y-18);k.bezierCurveTo(x+44,y-26,x+50,y-14,x+34,y-4);k.fill()}}
// ── 되돌리기: 그리기 전 모습을 15번까지 기억해요 ──
const undoStack=[];
function remember(){undoStack.push(pc.getImageData(0,0,W,H));if(undoStack.length>15)undoStack.shift();$('#bubble-undo').disabled=false}
function undo(){const im=undoStack.pop();if(!im){status('더 되돌릴 것이 없어요.');return}pc.putImageData(im,0,0);$('#bubble-undo').disabled=!undoStack.length;P2.tone(440,.1,'sine',.06,0,300);status('한 번 되돌렸어요.')}
$('#bubble-undo').onclick=undo;
addEventListener('keydown',e=>{if(P2.route==='bubble'&&P2.sub.bubble==='paint'&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!e.target.closest('input,textarea')){e.preventDefault();undo()}});
// ── 직접 그리기 ──
let pen=null,hue=0;
function penColor(){if(st.col!=='rainbow')return st.col;hue=(hue+4)%360;return `hsl(${hue} 85% 60%)`}
function stamp(x,y){remember();const t=st.tool,k=pc;k.save();k.lineCap='round';k.lineJoin='round';
 if(t==='eyes')eyes(k,x,y,st.eyes);
 else if(t==='mouth')mouth(k,x,y,st.mouth);
 else if(t==='stem'){k.strokeStyle='#2a9d5c';k.lineWidth=9;k.beginPath();k.moveTo(x,y);k.quadraticCurveTo(x+16,y+70,x,y+140);k.stroke();k.fillStyle='#43c57a';for(const s of[-1,1]){k.beginPath();k.ellipse(x+s*24,y+80,26,11,s*.5,0,Math.PI*2);k.fill()}}
 else if(t==='legs'){k.strokeStyle='#2b2463';k.lineWidth=7;for(const s of[-1,1]){k.beginPath();k.moveTo(x+s*18,y);k.lineTo(x+s*24,y+52);k.lineTo(x+s*40,y+54);k.stroke()}}
 else if(t==='sparkle'){k.fillStyle=colOf();for(let i=0;i<5;i++){P2.star(k,x+rand(-40,40),y+rand(-40,40),rand(8,16),rand(3,6),4)}}
 k.restore();P2.tone(700,.07,'triangle')}
cv.addEventListener('pointerdown',e=>{e.preventDefault();cv.setPointerCapture?.(e.pointerId);const p=P2.point(cv,e);
 if(st.tool==='pen'){remember();pen={x:p.x,y:p.y};pc.save();pc.fillStyle=penColor();pc.beginPath();pc.arc(p.x,p.y,+st.pen/2,0,Math.PI*2);pc.fill();pc.restore();return}
 for(let i=bubbles.length-1;i>=0;i--){const b=bubbles[i];if(Math.hypot(p.x-b.x,p.y-b.y)<b.r+8){popBubble(i);return}}
 if(st.tool==='bubble'){grow={x:p.x,y:p.y,r:sizeR()||14,col:colOf(),t0:performance.now(),fixed:!!sizeR()};P2.tone(300,.4,'sine',.03,0,600)}else stamp(p.x,p.y)});
cv.addEventListener('pointermove',e=>{if(pen){const p=P2.point(cv,e);pc.save();pc.strokeStyle=penColor();pc.lineWidth=+st.pen;pc.lineCap='round';pc.lineJoin='round';pc.beginPath();pc.moveTo(pen.x,pen.y);pc.lineTo(p.x,p.y);pc.stroke();pc.restore();pen=p;return}if(grow){const p=P2.point(cv,e);grow.x=p.x;grow.y=p.y}});
const release=()=>{pen=null;if(!grow)return;const g=grow;grow=null;bubbles.push({...g,vx:rand(-.6,.6),vy:-rand(.5,1.1),ph:rand(0,9),age:0,life:rand(6,10)});P2.tone(520,.1,'sine',.04,0,780)};
cv.addEventListener('pointerup',release);cv.addEventListener('pointercancel',release);
function popBubble(i){const b=bubbles.splice(i,1)[0];remember();splat(b);P2.pop();P2.burst(parts,b.x,b.y,14,[b.col,'#fff','#ffd23f'])}
$('#bubble-blow').onclick=()=>{for(let i=0;i<6;i++){const col=colOf();const R0=sizeR();bubbles.push({x:90+rand(-10,10),y:H-90,r:R0?R0*rand(.85,1.15):rand(22,60),col,vx:rand(1.6,4),vy:-rand(1,2.4),ph:rand(0,9),age:0,life:rand(5,9)})}P2.tone(200,.5,'sine',.05,0,500);status('방울이 날아가요! 톡톡 터뜨려 봐요.')};
$('#bubble-clear').onclick=()=>{remember();clearPaper();bubbles.length=0;status('새 도화지예요. 방울을 불어 봐요!')};
$('#bubble-send').onclick=()=>{const out=composite();const n=st.bg==='none'?'비눗방울 그림':bgName()+' 방울 그림';P2.submit({topic:'bubble',kind:'paint',canvas:out,title:n,status:$('#bubble-status')})};
$('#bubble-save').onclick=()=>{const out=composite();const n=st.bg==='none'?'🫧 비눗방울 그림':'🫧 '+bgName()+' 방울 그림';P2.save(out,'bubble-picture.png',n);P2.addStar();status('그림을 저장했어요. 별 하나 받았어요! ⭐')};
function wand(t){// 왼쪽 아래 방울 부는 막대
 c.save();c.translate(90,H-90);c.rotate(-.5+Math.sin(t*2)*.05);c.strokeStyle='#8f5cff';c.lineWidth=10;c.lineCap='round';c.beginPath();c.moveTo(0,22);c.lineTo(0,110);c.stroke();c.strokeStyle='#ffd23f';c.lineWidth=7;c.beginPath();c.arc(0,0,22,0,Math.PI*2);c.stroke();c.restore()}
P2.loop('bubble','paint',(t,dt)=>{c.drawImage(bgc,0,0);c.drawImage(paper,0,0);wand(t);
 for(let i=bubbles.length-1;i>=0;i--){const b=bubbles[i];b.age+=dt;b.x+=(b.vx+Math.sin(t*1.3+b.ph)*.5)*dt*60;b.y+=b.vy*dt*60;b.vx*=.995;b.vy=Math.max(b.vy*.995,-1.2);
  if(b.x<b.r||b.x>W-b.r)b.vx*=-1;b.x=Math.max(b.r,Math.min(W-b.r,b.x));if(b.y<b.r){b.y=b.r;b.vy=Math.abs(b.vy)*.3}
  if(b.age>b.life){popBubble(i);continue}P2.bubble(c,b.x,b.y,b.r,b.col,t*3+b.ph)}
 if(grow){if(!grow.fixed)grow.r=Math.min(110,14+(performance.now()-grow.t0)/14);P2.bubble(c,grow.x,grow.y,grow.r,grow.col,t*6)}
 P2.drawParts(c,parts,dt)});

// ════════ 방울 속 그림 찾기 (1단계: 그림 하나 / 2단계: 같은 무리 찾기) ════════
const fv=$('#find-canvas'),f=fv.getContext('2d'),FW=fv.width,FH=fv.height;
const ITEMS=[['🐟','물고기'],['🌸','꽃'],['⭐','별'],['🍎','사과'],['🐱','고양이'],['🚗','자동차'],['🎈','풍선'],['🦋','나비'],['🍦','아이스크림'],['🐶','강아지']];
// 2단계: 무리(분류)로 찾기
const GROUPS=[
 {name:'바다에 사는 것',icon:'🌊',items:[['🐟','물고기'],['🐙','문어'],['🦀','게'],['🐳','고래'],['🐬','돌고래']]},
 {name:'과일',icon:'🧺',items:[['🍎','사과'],['🍌','바나나'],['🍓','딸기'],['🍇','포도'],['🍉','수박']]},
 {name:'탈것',icon:'🛣️',items:[['🚗','자동차'],['🚌','버스'],['🚲','자전거'],['🚂','기차'],['🚁','헬리콥터']]},
 {name:'날개가 있는 것',icon:'☁️',items:[['🦋','나비'],['🐦','새'],['🐝','꿀벌'],['🦆','오리'],['🐞','무당벌레']]},
 {name:'꽃과 나무',icon:'🌳',items:[['🌷','튤립'],['🌻','해바라기'],['🌲','나무'],['🌵','선인장'],['🍀','네잎클로버']]}];
let findLv='1';P2._find=()=>({game,findLv});
const game={on:false,round:0,target:null,need:3,got:0,bs:[],parts:[],album:[],spawn:0,msg:'',msgT:0,miss:0};
const fstat=t=>$('#find-status').textContent=t;
function josa(w,a,b){const ch=w.charCodeAt(w.length-1)-44032;return w+(ch>=0&&ch<11172&&ch%28?a:b)}
P2.chips($('#find-level'),[['1','🐣 1단계: 그림 찾기'],['2','🦉 2단계: 같은 무리 찾기']],()=>findLv,v=>{if(game.on)return;findLv=v;P2.tone(600,.08);Object.assign(game,{album:[],msg:'',msgT:0});fstat(v==='1'?'말해 주는 그림이 든 방울만 톡톡 터뜨려요.':'2단계! ‘과일’처럼 같은 무리에 들어가는 그림을 모두 찾아요. 방울이 더 빠르고 작아요.');$('#find-start').hidden=false;$('#find-start').textContent='▶ 놀이 시작'});
// 지금 찾는 것: 1단계는 그림 하나, 2단계는 무리
const isTarget=it=>findLv==='1'?it===game.target.item:game.target.group.items.includes(it);
const allItems=()=>findLv==='1'?ITEMS:GROUPS.flatMap(g=>g.items);
function newRound(){game.round++;game.got=0;game.bs=[];game.spawn=0;
 if(findLv==='1'){const it=pick(ITEMS.filter(i=>i!==game.target?.item));game.target={item:it,icon:it[0]};game.need=game.round+2;
  var m=`${josa(it[1],'이','가')} 든 방울을 ${game.need}개 터뜨려요!`}
 else{const g=pick(GROUPS.filter(x=>x!==game.target?.group));game.target={group:g,icon:g.icon};game.need=game.round+3;
  var m=`${josa(g.name,'이','가')} 든 방울을 ${game.need}개 찾아요! 다른 것은 터뜨리면 안 돼요.`}
 fstat(`${game.round}판: ${m}`);P2.say(m);game.msg=findLv==='1'?`${game.target.icon} ${m}`:`${game.target.icon} ${game.target.group.name} 찾기!`;game.msgT=3}
$('#find-start').onclick=e=>{e.currentTarget.hidden=true;Object.assign(game,{on:true,round:0,album:[],miss:0,target:null});newRound()};
function endGame(){game.on=false;game.bs.length=0;P2.fanfare();
 if(findLv==='1'){P2.addStar();var m=`와! 그림 ${game.album.length}개를 모았어요. 별 세 개!`}
 else{const st=game.miss<=2?3:game.miss<=5?2:1;P2.addStar(st);var m=`2단계 성공! 실수 ${game.miss}번, 별 ${st}개를 더 받았어요.`}
 fstat(m);P2.say(m);game.msg=findLv==='1'?'🎉 방울 그림 앨범 완성!':`🏆 2단계 성공! ${'⭐'.repeat(game.miss<=2?3:game.miss<=5?2:1)}`;game.msgT=99;$('#find-start').hidden=false;$('#find-start').textContent='▶ 다시 하기'}
fv.addEventListener('pointerdown',e=>{if(!game.on)return;const p=P2.point(fv,e);
 for(let i=game.bs.length-1;i>=0;i--){const b=game.bs[i];if(Math.hypot(p.x-(b.cx??b.x),p.y-b.y)<b.r+12){
  if(isTarget(b.item)){game.bs.splice(i,1);P2.pop();P2.burst(game.parts,b.cx??b.x,b.y,20);game.got++;game.album.push({e:b.item[0],x:b.cx??b.x,y:b.y,t:0});
   if(game.got>=game.need){P2.chime();P2.addStar();if(game.round>=3)endGame();else setTimeout(newRound,900)}
   else fstat(findLv==='1'?`좋아요! ${game.got}/${game.need}`:`맞아요! ${b.item[1]}도 ${game.target.group.name}이에요. ${game.got}/${game.need}`)}
  else{b.shake=.5;game.miss++;P2.oops();fstat(findLv==='1'?`그건 ${b.item[1]} 방울이에요. ${josa(game.target.item[1],'을','를')} 찾아요!`:`${b.item[1]}은(는) ${game.target.group.name}이 아니에요. (실수 ${game.miss}번)`)}return}}});
function drawFindBG(t){const g=f.createLinearGradient(0,0,0,FH);if(findLv==='2'){g.addColorStop(0,'#c9c2ff');g.addColorStop(1,'#ffe0f0')}else{g.addColorStop(0,'#cfe9ff');g.addColorStop(1,'#f4ecff')}f.fillStyle=g;f.fillRect(0,0,FW,FH);
 for(let i=0;i<4;i++){const x=((t*12+i*290)%(FW+200))-100;f.fillStyle='#ffffffcc';f.beginPath();f.ellipse(x,70+i%2*50,60,22,0,0,Math.PI*2);f.ellipse(x+40,58+i%2*50,38,24,0,0,Math.PI*2);f.fill()}
 f.fillStyle='#ffffffcc';P2.round(f,0,FH-96,FW,96,0);f.fill();f.strokeStyle='#d8ccff';f.lineWidth=3;f.beginPath();f.moveTo(0,FH-96);f.lineTo(FW,FH-96);f.stroke();P2.text(f,'내 앨범',60,FH-48,24,'#8f5cff',null)}
P2.loop('bubble','find',(t,dt)=>{drawFindBG(t);const hard=findLv==='2';
 if(game.on){game.spawn-=dt;if(game.spawn<=0){game.spawn=hard?Math.max(.32,.62-game.round*.08):Math.max(.45,1-game.round*.15);const tgt=Math.random()<(hard?.38:.4);
  const pool=allItems();let item;if(tgt)item=hard?pick(game.target.group.items):game.target.item;else item=pick(pool.filter(i=>!isTarget(i)));
  const r=hard?rand(36,46):rand(44,58);game.bs.push({x:rand(r,FW-r),y:FH-96+r,r,item,vy:(hard?rand(1.6,2.2)+game.round*.45:rand(1.1,1.6)+game.round*.35),ph:rand(0,9),tint:pick(['#9be7ff','#ffc2e2','#c9b8ff','#b8ffe4']),shake:0})}}
 for(let i=game.bs.length-1;i>=0;i--){const b=game.bs[i];b.y-=b.vy*dt*60;b.shake=Math.max(0,b.shake-dt);const sx=b.shake?Math.sin(t*60)*8*b.shake:0;const x=b.x+Math.sin(t*1.5+b.ph)*(hard?22:14)+sx;b.cx=x;
  if(b.y<-b.r){game.bs.splice(i,1);continue}P2.bubble(f,x,b.y,b.r,b.tint,t*3+b.ph);P2.emoji(f,b.item[0],x,b.y+2,b.r*1.05)}
 // 앨범으로 날아가는 그림
 const gap=Math.min(58,(FW-190)/Math.max(1,game.album.length));
 game.album.forEach((a,i)=>{a.t=Math.min(1,a.t+dt*1.6);const tx=150+i*gap,ty=FH-48;const x=a.x+(tx-a.x)*a.t,y=a.y+(ty-a.y)*a.t-Math.sin(a.t*Math.PI)*80;P2.emoji(f,a.e,x,y,a.t<1?60:Math.min(44,gap*.85))});
 P2.drawParts(f,game.parts,dt);
 if(game.on&&game.target){const w=hard?520:400;f.fillStyle='#ffffffee';P2.round(f,FW/2-w/2,14,w,64,32);f.fill();f.strokeStyle='#2b2463';f.lineWidth=4;f.stroke();P2.emoji(f,game.target.icon,FW/2-w/2+50,47,40);
  P2.text(f,hard?`${game.target.group.name} ${game.got}/${game.need}`:`찾을 그림 ${game.got}/${game.need}`,FW/2+30,47,hard?30:32,'#2b2463',null);if(hard){P2.text(f,`실수 ${game.miss}`,FW-80,40,24,'#d6336c')}}
 if(game.msgT>0){game.msgT-=dt;f.globalAlpha=Math.min(1,game.msgT);P2.text(f,game.msg,FW/2,game.on?FH/2-20:150,46,'#8f5cff');f.globalAlpha=1}
 if(!game.on&&!game.album.length){if(hard){['🍎','🍌','🍇'].forEach((e,i)=>{P2.bubble(f,FW/2-170+i*170,FH/2-40-i%2*30,52,'#ffc2e2',t*2+i);P2.emoji(f,e,FW/2-170+i*170,FH/2-38-i%2*30,52)});P2.text(f,'🧺 과일 무리 찾기!',FW/2,FH/2+70,34,'#8f5cff')}
  else{P2.bubble(f,FW/2-150,FH/2-30,70,'#ffc2e2',t*2);P2.emoji(f,'🐟',FW/2-150,FH/2-28,70);P2.bubble(f,FW/2+150,FH/2-60,56,'#9be7ff',t*2+2);P2.emoji(f,'🌸',FW/2+150,FH/2-58,56)}}});
// 처음 화면 문 그림
P2.thumbs.bubble=(k,t)=>{k.fillStyle='#fdeaff';k.fillRect(0,0,360,220);[['#ff5c8a',80,140,46],['#3a86ff',190,120,38],['#ffd23f',280,150,30]].forEach(([col,x,y,r])=>{k.fillStyle=col+'55';k.beginPath();k.arc(x,y,r,0,Math.PI*2);k.fill();k.strokeStyle=col;k.lineWidth=3;k.stroke()});
 k.fillStyle='#2b2463';[[66,134],[94,134]].forEach(([x,y])=>{k.beginPath();k.arc(x,y,5,0,Math.PI*2);k.fill()});P2.bubble(k,120,60+Math.sin(t*2)*8,34,'#c9b8ff',t*3);P2.bubble(k,250,50+Math.sin(t*2+1)*8,26,'#9be7ff',t*3+1);P2.bubble(k,310,80+Math.sin(t*2+2)*6,18,'#ffc2e2',t*3)};
})();
