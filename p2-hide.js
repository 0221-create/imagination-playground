'use strict';
// 3. 숨바꼭질을 한다면: 숨은 친구 찾기 + 짝꿍과 숨바꼭질
(()=>{
const {$,rand,pick}=P2;
const CHARS=[['bear','몽글 곰'],['cat','냥냥 고양이'],['dino','꼬마 공룡'],['chick','삐약 병아리'],['bunny','깡총 토끼'],['penguin','뒤뚱 펭귄']];
const cname=k=>CHARS.find(x=>x[0]===k)[1];
const FS=.38,FH=84;// 친구 크기와 키
// 숨을 곳: x,y는 바닥 가운데
const SPOTS=[
 {id:'bush1',name:'덤불',x:130,y:440,w:190,h:112},{id:'slide',name:'미끄럼틀',x:350,y:440,w:170,h:140},{id:'box',name:'상자',x:570,y:450,w:140,h:104},{id:'tunnel',name:'터널',x:800,y:445,w:180,h:108},
 {id:'bush2',name:'꽃덤불',x:100,y:588,w:170,h:104},{id:'pot',name:'큰 화분',x:340,y:588,w:120,h:100},{id:'castle',name:'모래성',x:590,y:590,w:150,h:104},{id:'bucket',name:'양동이',x:840,y:588,w:124,h:100}];
function drawSpot(k,s,t,open,wig){const {x,y,w,h}=s;k.save();let lift=open?Math.min(1,open):0;const wg=wig>0?Math.sin(t*40)*.06*wig:0;
 k.translate(x+(s.id==='box'||s.id==='bucket'||s.id==='pot'?lift*70:0),y);k.rotate(wg+(s.id==='box'||s.id==='bucket'||s.id==='pot'?lift*.35:0));
 if((s.id==='bush1'||s.id==='bush2')&&lift)k.translate(lift*-60,0);
 k.lineWidth=4;k.strokeStyle='#2b2463';k.lineJoin='round';
 if(s.id==='bush1'||s.id==='bush2'){const col=s.id==='bush1'?'#43b96b':'#5cc977';k.fillStyle=col;k.beginPath();[[-w*.3,-h*.45,h*.45],[w*.05,-h*.62,h*.5],[w*.32,-h*.4,h*.42],[-w*.05,-h*.3,h*.42]].forEach(([cx,cy,r])=>{k.moveTo(cx+r,cy);k.arc(cx,cy,r,0,Math.PI*2)});k.rect(-w*.45,-h*.38,w*.9,h*.38);k.lineWidth=8;k.stroke();k.fill();
  k.fillStyle='#2f9e57';k.beginPath();k.arc(-w*.1,-h*.5,8,0,Math.PI*2);k.arc(w*.2,-h*.35,6,0,Math.PI*2);k.fill();if(s.id==='bush2'){['#ff6b8b','#ffd23f','#fff'].forEach((col,i)=>{k.fillStyle=col;k.beginPath();k.arc(-w*.25+i*w*.25,-h*.55+i%2*20,9,0,Math.PI*2);k.fill()})}}
 else if(s.id==='slide'){k.fillStyle='#ffd23f';k.fillRect(-w/2,-h,w*.55,h);k.strokeRect(-w/2,-h,w*.55,h);k.fillStyle='#ff6b8b';k.beginPath();k.moveTo(-w/2-10,-h);k.lineTo(-w/2+w*.275,-h-40);k.lineTo(-w/2+w*.55+10,-h);k.closePath();k.fill();k.stroke();
  k.fillStyle='#3a86ff';k.beginPath();k.moveTo(-w/2+w*.55,-h+30);k.quadraticCurveTo(w*.25,-h*.3,w/2+10,0);k.lineTo(w/2-24,0);k.quadraticCurveTo(w*.12,-h*.3,-w/2+w*.55,-h+60);k.closePath();k.fill();k.stroke();k.fillStyle='#fff';k.beginPath();k.arc(-w/2+w*.275,-h*.6,16,0,Math.PI*2);k.fill();k.stroke()}
 else if(s.id==='box'){k.fillStyle='#d9a066';k.fillRect(-w/2,-h,w,h);k.strokeRect(-w/2,-h,w,h);k.fillStyle='#c48a52';k.beginPath();k.moveTo(-w/2,-h);k.lineTo(-w/2-16,-h-26);k.lineTo(-w/2+30,-h-26);k.lineTo(-w/2+40,-h);k.closePath();k.fill();k.stroke();k.beginPath();k.moveTo(w/2,-h);k.lineTo(w/2+16,-h-26);k.lineTo(w/2-30,-h-26);k.lineTo(w/2-40,-h);k.closePath();k.fill();k.stroke();k.strokeStyle='#8a5a2c';k.beginPath();k.moveTo(-20,-h*.55);k.lineTo(20,-h*.55);k.stroke()}
 else if(s.id==='tunnel'){const g=k.createLinearGradient(-w/2,0,w/2,0);['#ff6b8b','#ffd23f','#5fe0c0','#7c6cf2'].forEach((c2,i)=>g.addColorStop(i/3,c2));k.fillStyle=g;k.beginPath();k.moveTo(-w/2,0);k.lineTo(-w/2,-h*.45);k.bezierCurveTo(-w/2,-h*1.2,w/2,-h*1.2,w/2,-h*.45);k.lineTo(w/2,0);k.closePath();k.fill();k.stroke();k.fillStyle='#2b2463';k.globalAlpha=.85;k.beginPath();k.moveTo(w*.12,0);k.lineTo(w*.12,-h*.3);k.bezierCurveTo(w*.12,-h*.62,w*.42,-h*.62,w*.42,-h*.3);k.lineTo(w*.42,0);k.fill();k.globalAlpha=1}
 else if(s.id==='pot'){k.fillStyle='#e07a5f';k.beginPath();k.moveTo(-w/2,-h*.62);k.lineTo(w/2,-h*.62);k.lineTo(w*.38,0);k.lineTo(-w*.38,0);k.closePath();k.fill();k.stroke();k.fillStyle='#c8654c';k.fillRect(-w/2-6,-h*.7,w+12,20);k.strokeRect(-w/2-6,-h*.7,w+12,20);
  k.fillStyle='#43b96b';k.beginPath();for(const a of[-.9,-.4,0,.4,.9]){k.ellipse(Math.sin(a)*40,-h*.78-Math.cos(a)*18,14,30,a,0,Math.PI*2)}k.fill();k.stroke()}
 else if(s.id==='castle'){k.fillStyle='#f4d58d';k.fillRect(-w/2,-h*.7,w,h*.7);k.strokeRect(-w/2,-h*.7,w,h*.7);for(const cx of[-w*.36,0,w*.36]){k.fillRect(cx-20,-h,40,h*.32);k.strokeRect(cx-20,-h,40,h*.32)}k.fillStyle='#ff6b8b';k.beginPath();k.moveTo(0,-h);k.lineTo(0,-h-30);k.lineTo(24,-h-22);k.lineTo(0,-h-14);k.fill();k.stroke();k.fillStyle='#c9a35a';k.beginPath();k.arc(0,-12,18,Math.PI,0);k.fill()}
 else if(s.id==='bucket'){k.fillStyle='#3a86ff';k.beginPath();k.moveTo(-w/2,-h);k.lineTo(w/2,-h);k.lineTo(w*.4,0);k.lineTo(-w*.4,0);k.closePath();k.fill();k.stroke();k.fillStyle='#5fa0ff';k.fillRect(-w/2,-h,w,14);k.strokeRect(-w/2,-h,w,14);k.lineWidth=5;k.beginPath();k.arc(0,-h,w*.45,Math.PI,0);k.stroke();k.fillStyle='#ffd23f';P2.star(k,0,-h*.45,16,7)}
 k.restore()}
function park(k,t,W,H){let g=k.createLinearGradient(0,0,0,H);g.addColorStop(0,'#bfe6ff');g.addColorStop(.48,'#effaff');g.addColorStop(.48,'#a6e3a1');g.addColorStop(1,'#82cf86');k.fillStyle=g;k.fillRect(0,0,W,H);
 k.fillStyle='#ffe066';k.beginPath();k.arc(860,80,44,0,Math.PI*2);k.fill();for(let i=0;i<3;i++){const x=((t*10+i*340)%(W+200))-100;k.fillStyle='#fff';k.beginPath();k.ellipse(x,70+i*30,60,20,0,0,Math.PI*2);k.ellipse(x+34,58+i*30,36,22,0,0,Math.PI*2);k.fill()}
 // 멀리 있는 나무와 울타리
 [[60,250],[240,240],[480,255],[700,245],[920,250]].forEach(([x,y])=>{k.fillStyle='#8a6a52';k.fillRect(x-7,y,14,40);k.fillStyle='#64c587';k.beginPath();k.arc(x,y,34,0,Math.PI*2);k.fill()});
 k.strokeStyle='#fff';k.lineWidth=6;k.beginPath();k.moveTo(0,300);k.lineTo(W,300);k.moveTo(0,320);k.lineTo(W,320);k.stroke();for(let x=10;x<W;x+=40){k.beginPath();k.moveTo(x,290);k.lineTo(x,330);k.stroke()}
 k.fillStyle='#ffffff66';k.beginPath();k.ellipse(470,505,420,22,0,0,Math.PI*2);k.fill()}
// 숨바꼭질 판 만들기
function makeBoard(cv,opt){const k=cv.getContext('2d'),W=cv.width,H=cv.height;
 const b={phase:'idle',hid:{},open:{},wig:{},found:[],taps:0,count:0,parts:[],peek:20,msg:'',msgT:0,onFind:null,onAll:null,place:null,ghost:true};
 b.reset=()=>{b.hid={};b.open={};b.wig={};b.found=[];b.taps=0;b.parts=[];b.msg='';b.msgT=0};
 b.hideRandom=n=>{b.reset();const spots=P2.shuffle(SPOTS).slice(0,n),chars=P2.shuffle(CHARS.map(c=>c[0])).slice(0,n);spots.forEach((s,i)=>b.hid[s.id]=chars[i])};
 b.countdown=done=>{b.phase='count';b.count=0;P2.say('하나, 둘, 셋, 넷, 다섯, 여섯, 일곱, 여덟, 아홉, 열! 찾는다!');let i=0;const step=()=>{if(b.phase!=='count')return;b.count=++i;P2.tone(392+i*30,.12,'triangle',.06);if(i<10)setTimeout(step,420);else setTimeout(()=>{b.phase='seek';P2.boing();done?.()},600)};setTimeout(step,300)};
 b.hint=()=>{const s=SPOTS.find(s=>b.hid[s.id]&&!b.found.includes(s.id));if(s){b.wig[s.id]=1.4;P2.tone(1200,.08,'sine',.05);P2.tone(1500,.08,'sine',.05,.1)}};
 cv.addEventListener('pointerdown',e=>{const p=P2.point(cv,e);const s=[...SPOTS].reverse().find(s=>p.x>s.x-s.w/2-10&&p.x<s.x+s.w/2+10&&p.y>s.y-s.h-30&&p.y<s.y+10);if(!s)return;
  if(b.phase==='place'){b.place?.(s);return}
  if(b.phase!=='seek'||b.open[s.id])return;b.taps++;b.open[s.id]=.01;
  if(b.hid[s.id]){b.found.push(s.id);P2.chime();P2.burst(b.parts,s.x,s.y-s.h,22);const n=cname(b.hid[s.id]);b.msg=`찾았다! ${n}`;b.msgT=1.6;P2.say(`찾았다! ${n}!`);b.onFind?.(s,b.hid[s.id]);
   if(Object.keys(b.hid).every(id=>b.found.includes(id))){b.phase='done';setTimeout(()=>{P2.fanfare();P2.burst(b.parts,W/2,H/2,70);b.msg='🎉 모두 찾았어요!';b.msgT=99;b.onAll?.()},700)}}
  else{P2.oops();b.msg=`${s.name}에는 아무도 없어요`;b.msgT=1.3;setTimeout(()=>{if(b.phase==='seek')delete b.open[s.id]},1100)}});
 b.draw=(t,dt)=>{park(k,t,W,H);
  const idle=b.phase==='idle';
  for(const s of SPOTS){const ch=idle?null:b.hid[s.id];
   if(b.open[s.id]!==undefined)b.open[s.id]=Math.min(1,b.open[s.id]+dt*3);if(b.wig[s.id])b.wig[s.id]=Math.max(0,b.wig[s.id]-dt);
   if(ch){const found=b.found.includes(s.id),ghost=b.phase==='place'||b.phase==='ready';const pose=found?cartoonPose('jump',t):cartoonPose(ghost?'wave':'sleep',t);if(!found){pose.blink=false;pose.mouth='smile';pose.fx=null}
    const lift=found?-(s.h-FH)-10:-(s.h-FH)-b.peek;k.save();if(ghost)k.globalAlpha=.9;k.translate(s.x+(found?0:Math.sin(t*2+s.x)*3),s.y-4+lift);k.scale(FS,FS);drawCartoonChar(k,ch,pose,0,0);k.restore()}}
  for(const s of SPOTS){if(b.phase==='place'&&b.hid[s.id]){k.save();k.globalAlpha=.55;drawSpot(k,s,t,0,0);k.restore();P2.text(k,'숨었어요',s.x,s.y-s.h-24,22,'#8f5cff')}else drawSpot(k,s,t,b.open[s.id],b.wig[s.id])}
  if(idle){k.fillStyle='#ffffffcc';P2.round(k,W/2-300,30,600,240,40);k.fill();const list=Object.values(b.hid);list.forEach((ch,i)=>{k.save();k.translate(W/2+(i-(list.length-1)/2)*110,255);k.scale(FS*1.05,FS*1.05);const o=cartoonPose(i%2?'jump':'wave',t+i*.3);o.fx=null;drawCartoonChar(k,ch,o,0,0);k.restore()});P2.text(k,'우리 숨을게! 열까지 세어 줘~',W/2,66,30,'#2b2463',null)}
  for(const s of SPOTS)if(b.found.includes(s.id))P2.text(k,'✔',s.x+s.w/2-10,s.y-s.h-6,34,'#2ec4b6');
  P2.drawParts(k,b.parts,dt);
  if(b.phase==='count'){k.fillStyle='#2b2463f2';k.fillRect(0,0,W,H);P2.emoji(k,'🙈',W/2,H/2-110,110);P2.text(k,String(b.count||''),W/2,H/2+40,150,'#ffd23f','#2b2463');P2.text(k,'눈 감고 열까지 세요…',W/2,H/2+160,36,'#fff',null)}
  if(b.msgT>0){b.msgT-=dt;k.globalAlpha=Math.min(1,b.msgT);k.fillStyle='#ffffffee';P2.round(k,W/2-260,18,520,66,33);k.fill();P2.text(k,b.msg,W/2,52,34,'#2b2463',null);k.globalAlpha=1}
  if(b.phase==='seek'||b.phase==='done'){k.fillStyle='#ffffffdd';P2.round(k,14,H-58,250,44,22);k.fill();P2.text(k,`찾은 친구 ${b.found.length}/${Object.keys(b.hid).length} · 👆 ${b.taps}번`,139,H-36,24,'#2b2463',null)}};
 return b}
function foundChip(host,ch){host.append(P2.el('span',{class:'found-chip'},P2.el('canvas',{width:70,height:70,'aria-hidden':'true'}),cname(ch)));const k=host.lastChild.querySelector('canvas').getContext('2d');k.save();k.translate(35,66);k.scale(.28,.28);drawCartoonChar(k,ch,cartoonPose('wave',.3),0,0);k.restore()}

// ════════ 숨은 친구 찾기 ════════
const seek=makeBoard($('#hide-canvas'));const LV=[['easy','🐣 쉬움 (친구 3)'],['mid','🐥 보통 (친구 4)'],['hard','🦉 어려움 (친구 5)']];let lv='easy';
const status=t=>$('#hide-status').textContent=t;
P2.chips($('#hide-level'),LV,()=>lv,v=>{lv=v;P2.tone(600,.08);ready()});
function ready(){const n={easy:3,mid:4,hard:5}[lv];seek.peek={easy:20,mid:8,hard:-10}[lv];seek.hideRandom(n);seek.phase='idle';$('#hide-found').replaceChildren();$('#hide-send').hidden=true;$('#hide-start').hidden=false;$('#hide-start').textContent='▶ 열까지 세고 찾기';status(`친구 ${n}명이 숨으려고 해요. 시작을 누르면 술래가 열까지 세요.`)}
$('#hide-start').onclick=e=>{e.currentTarget.hidden=true;seek.countdown(()=>status(lv==='hard'?'꼭꼭 숨었어요! 숨을 곳을 눌러 찾아요.':'귀나 머리가 살짝 보이나요? 숨을 곳을 눌러 찾아요.'))};
seek.onFind=(s,ch)=>{foundChip($('#hide-found'),ch);status(`${s.name}에서 ${cname(ch)}를 찾았어요!`)};
seek.onAll=()=>{$('#hide-send').hidden=false;P2.addStar({easy:1,mid:2,hard:3}[lv]);const t=`모두 찾았어요! ${seek.taps}번 만에 찾았어요.`;status(t);P2.say(t);$('#hide-start').hidden=false;$('#hide-start').textContent='▶ 한 번 더'};
$('#hide-start').addEventListener('click',()=>{if(seek.phase==='done'||seek.phase==='seek')ready()},true);
$('#hide-hint').onclick=()=>{if(seek.phase==='seek'){seek.hint();status('흔들리는 곳을 살펴봐요!')}};
$('#hide-again').onclick=ready;
$('#hide-send').onclick=()=>{const n=Object.keys(seek.hid).length;P2.submit({topic:'hide',kind:'seek',canvas:$('#hide-canvas'),title:`숨은 친구 ${n}명 찾기 (${seek.taps}번 만에)`,data:{level:lv,taps:seek.taps},status:$('#hide-status')})};
ready();
P2.loop('hide','seek',(t,dt)=>seek.draw(t,dt));

// ════════ 짝꿍과 숨바꼭질 ════════
const pair=makeBoard($('#pair-canvas'));let sel='bear';const pstat=t=>$('#pair-status').textContent=t;
const syncSel=P2.chips($('#pair-chars'),CHARS,()=>sel,v=>{sel=v;P2.tone(600,.08)});
function pairReset(){pair.reset();pair.peek=-10;pair.phase='place';$('#pair-found').replaceChildren();$('#pair-done').hidden=false;pstat('1. 숨길 친구를 고르고 2. 숨을 곳을 눌러요. 친구 셋까지 숨길 수 있어요.')}
pair.place=s=>{const ids=Object.keys(pair.hid);if(pair.hid[s.id]===sel){delete pair.hid[s.id];P2.tone(300,.1);return}
 for(const id of ids)if(pair.hid[id]===sel)delete pair.hid[id];
 if(!pair.hid[s.id]&&Object.keys(pair.hid).length>=3){P2.oops();pstat('친구는 셋까지 숨길 수 있어요. 숨은 친구를 다시 누르면 빼요.');return}
 pair.hid[s.id]=sel;P2.pop();pstat(`${cname(sel)}가 ${s.name}에 숨었어요. (${Object.keys(pair.hid).length}/3)`)};
$('#pair-done').onclick=()=>{if(!Object.keys(pair.hid).length){pstat('먼저 친구를 한 명 이상 숨겨요.');P2.oops();return}$('#pair-done').hidden=true;pstat('짝꿍 차례! 짝꿍이 눈을 감고 열까지 세요.');pair.countdown(()=>pstat('짝꿍, 숨을 곳을 눌러 친구를 찾아요!'))};
pair.onFind=(s,ch)=>{foundChip($('#pair-found'),ch);pstat(`${s.name}에서 ${cname(ch)}를 찾았어요!`)};
pair.onAll=()=>{P2.addStar();const t=`짝꿍이 ${pair.taps}번 만에 모두 찾았어요! 이번엔 서로 바꿔서 해 봐요.`;pstat(t);P2.say(t)};
$('#pair-reset').onclick=pairReset;pairReset();
P2.loop('hide','pair',(t,dt)=>pair.draw(t,dt));
P2.thumbs.hide=(k,t)=>{const g=k.createLinearGradient(0,0,0,220);g.addColorStop(0,'#bfe6ff');g.addColorStop(.6,'#effaff');g.addColorStop(.6,'#a6e3a1');k.fillStyle=g;k.fillRect(0,0,360,220);
 const peek=Math.max(0,Math.sin(t*1.6))*26;k.save();k.translate(180,190-peek*1.6);k.scale(.36,.36);const o=cartoonPose('wave',t);o.fx=null;drawCartoonChar(k,'bunny',o,0,0);k.restore();k.save();k.translate(0,-80);drawSpot(k,{id:'bush2',x:180,y:300,w:210,h:120},t,0,0);k.restore();P2.emoji(k,'👀',300,50,36)};
})();
