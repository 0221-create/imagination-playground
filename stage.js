'use strict';
// 우리 반 무대: 장난감 무대에서 보낸 장난감들이 같은 노래끼리 모여 노래에 맞춰 함께 춤춰요.
init();
function init(){
const $=s=>document.querySelector(s);
const cv=$('#stage-canvas');if(!cv||typeof toyFigure!=='function')return;
const ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
const SONGS=window.TOY_SONGS||{star:{name:'반짝반짝 작은 별',pic:'⭐',bars:[]}};
let works=[],mode='',song='star',playing=false,start=0,lastBar=-1,raf=0;
const TEMPO=100,MOVE_MS=120000/TEMPO; // 동작 하나 = 2박 = 노래 한 마디
const songOf=w=>SONGS[w.data.song]?w.data.song:'star';
const msg=t=>{$('#stage-msg').textContent=t};
function songButtons(){const box=$('#stage-songs');box.replaceChildren();Object.entries(SONGS).forEach(([id,s])=>{const n=works.filter(w=>songOf(w)===id).length;const b=document.createElement('button');b.type='button';b.className='pic-card';b.dataset.song=id;b.setAttribute('aria-pressed',String(id===song));b.innerHTML=`<span class="pic" aria-hidden="true">${s.pic}</span><span></span><small class="count"></small>`;b.children[1].textContent=s.name;b.children[2].textContent=n?`장난감 ${n}개`:'아직 없어요';b.disabled=!n;b.onclick=()=>{stop();song=id;box.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.song===id)));draw(0)};box.append(b)})}
function cast(){return works.filter(w=>songOf(w)===song).slice(0,12)}
// 무대 그리기: 커튼, 조명, 나무 바닥
function stageBg(t){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2b1747');g.addColorStop(.6,'#5a2d6e');g.addColorStop(1,'#3a1f45');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<3;i++){const x=W*(.25+i*.25)+Math.sin(t/900+i*2)*40;const sg=ctx.createRadialGradient(x,H*.72,10,x,H*.72,220);sg.addColorStop(0,'rgba(255,245,190,.55)');sg.addColorStop(1,'rgba(255,245,190,0)');ctx.fillStyle=sg;ctx.beginPath();ctx.moveTo(x-30,0);ctx.lineTo(x+30,0);ctx.lineTo(x+220,H*.9);ctx.lineTo(x-220,H*.9);ctx.fill()}
 const fl=ctx.createLinearGradient(0,H*.68,0,H);fl.addColorStop(0,'#c98a52');fl.addColorStop(1,'#8a5530');ctx.fillStyle=fl;ctx.fillRect(0,H*.68,W,H*.32);ctx.strokeStyle='rgba(60,30,10,.25)';ctx.lineWidth=2;for(let x=-200;x<W+200;x+=70){ctx.beginPath();ctx.moveTo(W/2+(x-W/2)*.45,H*.68);ctx.lineTo(x,H);ctx.stroke()}
 ctx.fillStyle='#ffd23f';ctx.fillRect(0,H*.68-6,W,8);
 for(const sd of [0,1]){ctx.save();if(sd){ctx.translate(W,0);ctx.scale(-1,1)}const cg=ctx.createLinearGradient(0,0,130,0);cg.addColorStop(0,'#b81f3f');cg.addColorStop(.5,'#ff4f6d');cg.addColorStop(1,'#b81f3f');ctx.fillStyle=cg;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(150,0);ctx.quadraticCurveTo(70,H*.4,110,H*.92);ctx.lineTo(0,H*.92);ctx.fill();ctx.restore()}
 ctx.fillStyle='#e63950';ctx.beginPath();ctx.moveTo(0,0);for(let x=0;x<=W;x+=60)ctx.quadraticCurveTo(x+30,62,x+60,0);ctx.lineTo(W,0);ctx.fill();
 ctx.fillStyle='#ffe066';for(let x=40;x<W;x+=80){ctx.beginPath();ctx.arc(x,18,5,0,7);ctx.fill()}}
function draw(t){stageBg(t);const list=cast();const s=SONGS[song];
 if(!list.length){ctx.fillStyle='#fff';ctx.font='28px Jua, sans-serif';ctx.textAlign='center';ctx.fillText(works.length?'이 노래로 춤추는 장난감이 아직 없어요':'무대에 올라올 장난감을 기다려요',W/2,H*.45);return}
 const n=list.length,rows=n>6?2:1;const per=Math.ceil(n/rows);
 list.forEach((w,i)=>{const r=rows===2&&i>=per?0:(rows===2?1:0);const k=rows===2?(r===1?i:i-per):i;const cnt=rows===2?(r===1?per:n-per):n;const sc=rows===2?(r===1?.42:.34):Math.min(.55,2.6/Math.max(cnt,2)+.1);const y=rows===2?(r===1?H*.86:H*.7):H*.84;const span=W*(rows===2&&r===0?.56:.68);const x=W/2-span/2+span*(cnt===1?.5:k/(cnt-1));
  const dance=w.data.dance.length?w.data.dance:['still'];const el=playing?t-start:0;const mi=Math.floor(el/MOVE_MS);const move=playing?dance[mi%dance.length]:'still';const ph=playing?(el%MOVE_MS)/MOVE_MS:0;
  ctx.save();ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(x,y+4,90*sc*1.4,16*sc*1.4,0,0,7);ctx.fill();ctx.restore();
  toyFigure(ctx,w.data.kind||'robot',move,ph,x,y-150*sc,sc);
  ctx.save();ctx.font=`${Math.round(15+sc*10)}px Jua, sans-serif`;ctx.textAlign='center';const label=`${w.student.number}번 ${w.student.nickname}`;const tw=ctx.measureText(label).width+18;ctx.fillStyle='rgba(255,255,255,.92)';ctx.beginPath();ctx.roundRect(x-tw/2,y+12,tw,26,13);ctx.fill();ctx.fillStyle='#1f2d5c';ctx.fillText(label,x,y+31);ctx.restore()});
 ctx.save();ctx.fillStyle='rgba(255,255,255,.9)';ctx.font='24px Jua, sans-serif';ctx.textAlign='center';ctx.fillText(`${s.pic} ${s.name}`,W/2,92);ctx.restore()}
function loop(t){if(!playing)return;const el=t-start,bar=Math.floor(el/MOVE_MS);if(bar!==lastBar){lastBar=bar;const s=SONGS[song];if(window.songOn!==false&&s.bars.length&&window.playToyBar)window.playToyBar(s.bars[bar%s.bars.length],60/TEMPO)}draw(t);raf=requestAnimationFrame(loop)}
function play(){if(!cast().length)return;window.toyAudio&&window.toyAudio();playing=true;start=performance.now();lastBar=-1;cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);$('#stage-play').textContent='🔁 처음부터'}
function stop(){playing=false;cancelAnimationFrame(raf);$('#stage-play').textContent='▶ 공연 시작';draw(0)}
$('#stage-play').addEventListener('pointerdown',()=>window.toyAudio&&window.toyAudio());
$('#stage-play').onclick=play;$('#stage-stop').onclick=stop;
$('#stage-open').onclick=()=>{const v=$('#stage-code').value.trim();if(!/^\d{6}$/.test(v)){msg('반 코드는 숫자 6개예요.');return}window.classStageSetCode?.(v);load()};
async function load(){stop();msg('무대를 준비하고 있어요…');$('#stage-code-bar').hidden=true;
 try{const r=await window.classStageWorks();if(r.need){$('#stage-code-bar').hidden=false;msg('반 코드를 넣으면 우리 반 무대가 열려요.');works=[];songButtons();draw(0);return}
  works=r.works;mode=r.mode;
  const first=Object.keys(SONGS).find(id=>works.some(w=>songOf(w)===id));if(first&&!works.some(w=>songOf(w)===song))song=first;
  songButtons();draw(0);
  msg(works.length?(mode==='teacher'?`선생님 화면: 제출한 장난감 ${works.length}개가 노래별로 모였어요. 노래를 고르고 ‘공연 시작’을 눌러요.`:`선생님이 전시한 장난감 ${works.length}개가 노래별로 모였어요. 노래를 고르고 ‘공연 시작’을 눌러요.`):(mode==='teacher'?'아직 제출된 장난감 춤이 없어요.':'아직 무대에 오른 장난감이 없어요. 선생님이 장난감 춤을 전시하면 여기에 나타나요.'))}
 catch(e){msg('무대를 열지 못했어요. '+e.message)}}
window.addEventListener('class-stage',load);window.addEventListener('class-stage-leave',stop);
songButtons();draw(0);
}
