// 첫 화면 3D 놀이터: 보송보송 펠트 느낌의 동물 친구들과 어린이들이 햇살 아래에서 놀아요.
import * as THREE from 'three';

const header=document.querySelector('header');
if(header&&!matchMedia('(prefers-reduced-data: reduce)').matches){
const canvas=document.createElement('canvas');canvas.className='hero3d';canvas.setAttribute('aria-hidden','true');
let renderer;
try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'low-power'})}catch{renderer=null}
if(renderer){
header.prepend(canvas);header.classList.add('has-hero3d');
renderer.setPixelRatio(Math.min(1.6,devicePixelRatio));
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();
// 하늘
{const c=document.createElement('canvas');c.width=4;c.height=256;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,'#3fa9f5');g.addColorStop(.55,'#8fd3ff');g.addColorStop(.8,'#d8f1ff');g.addColorStop(1,'#fff3d6');x.fillStyle=g;x.fillRect(0,0,4,256);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;scene.background=t}
scene.fog=new THREE.Fog(0xcfeeff,40,110);
const camera=new THREE.PerspectiveCamera(28,2,.1,200);
scene.add(new THREE.HemisphereLight(0xd8efff,0xf2d7a6,1.25));
const sun=new THREE.DirectionalLight(0xfff0d6,2.4);sun.position.set(8,14,10);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.radius=6;Object.assign(sun.shadow.camera,{left:-22,right:22,top:10,bottom:-6,near:1,far:50});sun.shadow.bias=-.0008;scene.add(sun);
const rim=new THREE.DirectionalLight(0xffd6f0,.7);rim.position.set(-8,6,-6);scene.add(rim);

// 펠트 결 (보송보송한 표면)
const felt=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');const d=x.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){const v=200+Math.random()*55;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);x.globalAlpha=.25;for(let i=0;i<900;i++){x.strokeStyle=Math.random()<.5?'#fff':'#888';x.beginPath();const a=Math.random()*256,b=Math.random()*256,r=Math.random()*Math.PI*2;x.moveTo(a,b);x.lineTo(a+Math.cos(r)*6,b+Math.sin(r)*6);x.stroke()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,3);return t})();
const mats=new Map();
function M(color,{gloss=false,sheen=true,emissive=0}={}){const k=color+gloss+sheen+emissive;if(mats.has(k))return mats.get(k);const m=gloss?new THREE.MeshPhysicalMaterial({color,roughness:.15,clearcoat:1,clearcoatRoughness:.05}):new THREE.MeshPhysicalMaterial({color,roughness:.88,bumpMap:felt,bumpScale:1.2,sheen:sheen?1:0,sheenRoughness:.7,sheenColor:new THREE.Color('#ffffff'),emissive:emissive?new THREE.Color(color):new THREE.Color(0),emissiveIntensity:emissive});mats.set(k,m);return m}
const SPH=new THREE.SphereGeometry(1,40,28);
function ball(color,r=1,x=0,y=0,z=0,sx=1,sy=sx,sz=sx,opt){const m=new THREE.Mesh(SPH,M(color,opt));m.position.set(x,y,z);m.scale.set(r*sx,r*sy,r*sz);m.castShadow=true;m.receiveShadow=true;return m}
const add=(p,...c)=>{c.forEach(o=>p.add(o));return p};

// ── 귀여운 얼굴 ──
function face(head,{eyeY=.12,eyeX=.3,z=.9,size=.17,cheek='#ff9fb2',mouth='smile'}={}){
 for(const sd of [-1,1]){const e=new THREE.Group();e.add(ball('#1b1b2f',size,0,0,0,1,1.15,.7,{gloss:true}));e.add(ball('#ffffff',size*.36,-.05*sd+.04,.06,size*.55,1,1,1,{gloss:true}));e.add(ball('#ffffff',size*.16,.06,-.07,size*.6,1,1,1,{gloss:true}));e.position.set(sd*eyeX,eyeY,z*.92);head.add(e);(head.userData.eyes??=[]).push(e)}
 for(const sd of [-1,1])head.add(ball(cheek,.13,sd*.52,-.12,.74,1,.6,.35,{sheen:false}));
 if(mouth==='smile'){const m=new THREE.Mesh(new THREE.TorusGeometry(.11,.035,10,24,Math.PI),M('#5a2230',{sheen:false}));m.rotation.z=Math.PI;m.position.set(0,-.2,.93);head.add(m)}
 if(mouth==='open'){head.add(ball('#7a2a3a',.12,0,-.22,.88,1,.8,.4,{sheen:false}));head.add(ball('#ff8aa0',.07,0,-.27,.93,1,.6,.3,{sheen:false}))}
}
// ── 동물 친구 만들기 ──
function critter(kind){
 const C={bear:['#b9773f','#f1d3ae'],cat:['#f3b96b','#fff1dc'],dino:['#7fcf86','#e6f7d0'],chick:['#ffd23f','#fff3a8'],bunny:['#f5ede6','#ffffff'],penguin:['#3c4670','#ffffff'],fox:['#ef8a3c','#fff4e6'],mascot:['#ff9ec4','#fff0f6']}[kind];
 const [col,belly]=C;const g=new THREE.Group();
 const body=new THREE.Group();g.add(body);
 body.add(ball(col,.78,0,.82,0,1,1.02,.92));body.add(ball(belly,.55,0,.78,.36,1,1.05,.6));
 const feet=[-1,1].map(sd=>ball(kind==='chick'||kind==='penguin'?'#ffa62b':col,.26,sd*.33,.13,.25,1,.55,1.25));feet.forEach(f=>g.add(f));
 const arms=[-1,1].map(sd=>{const a=new THREE.Group();a.add(ball(kind==='penguin'?col:col,.2,0,-.28,0,.9,1.6,.9));a.position.set(sd*.72,1.18,.05);a.rotation.z=sd*.35;body.add(a);return a});
 const head=new THREE.Group();head.position.set(0,2.05,.05);body.add(head);
 head.add(ball(col,.82,0,0,0,1.08,.98,1));
 if(kind==='penguin')head.add(ball('#ffffff',.62,0,-.1,.38,1.05,.9,.62));
 if(['bear','cat','fox','dino'].includes(kind))head.add(ball(belly,.3,0,-.2,.7,1.25,.85,.7));
 face(head,{mouth:kind==='fox'||kind==='mascot'?'open':'smile'});
 if(['bear','cat','fox','dino'].includes(kind))head.add(ball('#3a2430',.085,0,-.1,.98,1.3,.9,.8,{gloss:true}));
 if(kind==='chick'||kind==='penguin'){const b=new THREE.Mesh(new THREE.ConeGeometry(.12,.24,16),M('#ff9f1c',{sheen:false}));b.rotation.x=Math.PI/2;b.position.set(0,-.12,.95);head.add(b)}
 const ears=[];
 if(kind==='bear')for(const sd of [-1,1]){const e=new THREE.Group();e.add(ball(col,.27,0,0,0,1,1,.7));e.add(ball(belly,.15,0,0,.12,1,1,.5));e.position.set(sd*.62,.62,0);head.add(e);ears.push(e)}
 if(kind==='cat'||kind==='fox')for(const sd of [-1,1]){const e=new THREE.Group();const o=new THREE.Mesh(new THREE.ConeGeometry(.3,.55,4),M(col));o.rotation.y=Math.PI/4;o.castShadow=true;e.add(o);const i=new THREE.Mesh(new THREE.ConeGeometry(.17,.36,4),M('#ffd0dc'));i.rotation.y=Math.PI/4;i.position.set(0,-.04,.1);e.add(i);e.position.set(sd*.5,.72,0);e.rotation.z=-sd*.25;head.add(e);ears.push(e)}
 if(kind==='bunny')for(const sd of [-1,1]){const e=new THREE.Group();e.add(ball(col,.22,0,.55,0,1,2.6,.7));e.add(ball('#ffc2d1',.13,0,.55,.1,1,2.3,.4));e.position.set(sd*.32,.6,0);e.rotation.z=-sd*.12;head.add(e);ears.push(e)}
 if(kind==='dino'){for(let i=0;i<4;i++){const s=new THREE.Mesh(new THREE.ConeGeometry(.16,.32,10),M('#4fae5c'));s.position.set(0,.82-i*.2,-.32-i*.22);s.rotation.x=-.6-i*.25;head.add(s)}}
 if(kind==='chick'){for(const sd of [-1,1]){const l=ball('#5fcf6b',.16,sd*.14,.9,0,1.6,.45,.8);l.rotation.z=sd*.5;head.add(l)}}
 if(kind==='mascot'){ // 두근이: 하트 배, 작은 날개, 별 더듬이
  const hs=new THREE.Shape();hs.moveTo(0,-.35);hs.bezierCurveTo(-.5,0,-.35,.38,0,.18);hs.bezierCurveTo(.35,.38,.5,0,0,-.35);const h=new THREE.Mesh(new THREE.ExtrudeGeometry(hs,{depth:.08,bevelEnabled:true,bevelThickness:.05,bevelSize:.05,bevelSegments:4}),M('#ff4f7b',{gloss:true}));h.position.set(0,.82,.68);g.add(h);
  for(const sd of [-1,1]){const w=ball('#ffffff',.32,sd*.85,1.3,-.35,1.3,.5,.4);w.rotation.z=sd*.6;body.add(w);ears.push(w)}
  const ant=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.5,8),M('#ff7aa8'));ant.position.set(0,.98,0);head.add(ant);const st=new THREE.Shape();for(let i=0;i<10;i++){const r=i%2?.11:.25,a=i/10*Math.PI*2+Math.PI/2;i?st.lineTo(Math.cos(a)*r,Math.sin(a)*r):st.moveTo(Math.cos(a)*r,Math.sin(a)*r)}const star=new THREE.Mesh(new THREE.ExtrudeGeometry(st,{depth:.08,bevelEnabled:true,bevelThickness:.03,bevelSize:.03}),M('#ffd23f',{gloss:true}));star.position.set(0,1.3,-.04);head.add(star);ears.push(star)}
 // 꼬리
 if(kind==='fox'){const t=ball(col,.4,0,.7,-.8,.8,.8,1.6);t.rotation.x=.7;g.add(t);g.add(ball('#ffffff',.22,0,1.05,-1.25,1,1,1.2))}
 if(kind==='bunny'||kind==='bear')g.add(ball('#ffffff',.2,0,.55,-.72));
 if(kind==='cat'){const t=new THREE.Mesh(new THREE.TorusGeometry(.4,.09,10,24,Math.PI*1.3),M(col));t.position.set(.1,.9,-.7);t.rotation.y=Math.PI/2;t.castShadow=true;g.add(t)}
 // 목도리 (친구마다 색)
 const sc={bear:'#ff5470',cat:'#3b9cff',dino:'#ffd23f',chick:'#8a63ff',bunny:'#3ccf6e',penguin:'#ffd23f',fox:'#3b9cff'}[kind];
 if(sc){const s=new THREE.Mesh(new THREE.TorusGeometry(.62,.12,12,32),M(sc));s.rotation.x=Math.PI/2;s.position.y=1.42;s.castShadow=true;body.add(s)}
 g.userData={body,head,arms,ears,kind};return g}
// ── 어린이 ──
function child({skin='#ffd9b8',hair='#3b2a20',shirt='#ff5470',pants='#3b9cff',pig=false}){
 const g=new THREE.Group(),body=new THREE.Group();g.add(body);
 for(const sd of [-1,1]){g.add(ball(pants,.17,sd*.2,.42,0,1,2.3,1));g.add(ball('#ffffff',.2,sd*.2,.08,.08,1,.55,1.4))}
 body.add(ball(shirt,.52,0,1.12,0,1,1.05,.85));
 const arms=[-1,1].map(sd=>{const a=new THREE.Group();a.add(ball(shirt,.14,0,-.25,0,1,1.9,1));a.add(ball(skin,.13,0,-.58,0));a.position.set(sd*.55,1.42,0);a.rotation.z=sd*.3;body.add(a);return a});
 const head=new THREE.Group();head.position.set(0,2.15,0);body.add(head);
 head.add(ball(skin,.62,0,0,0,1.05,1,1));for(const sd of [-1,1])head.add(ball(skin,.13,sd*.64,-.02,0,.6,1,1));
 head.add(ball(hair,.65,0,.18,-.06,1.08,.92,1.02));head.add(ball(skin,.5,0,-.08,.26,1.05,.85,.8));
 if(pig)for(const sd of [-1,1])head.add(ball(hair,.22,sd*.7,.05,-.1));
 face(head,{eyeY:.0,eyeX:.22,z:.68,size:.13,mouth:'open'});
 g.userData={body,head,arms,ears:[],kind:'kid'};return g}

// ── 놀이터 꾸미기 ──
const world=new THREE.Group();scene.add(world);
const ground=new THREE.Mesh(new THREE.CircleGeometry(60,64),M('#7fd56a'));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;world.add(ground);
const path=new THREE.Mesh(new THREE.CircleGeometry(1,48),M('#f2d9a0'));path.rotation.x=-Math.PI/2;path.scale.set(28,2.1,1);path.position.set(0,.01,1.2);path.receiveShadow=true;world.add(path);
for(const [x,z,s,c] of [[-16,-14,9,'#9fe07a'],[-2,-20,12,'#b5ea8a'],[14,-15,10,'#93db72'],[28,-12,8,'#a9e57f'],[-30,-10,9,'#b5ea8a']])world.add(ball(c,s,x,-s*.62,z,1.6,1,1));
function tree(x,z,s=1,c='#37b864'){const t=new THREE.Group();const tr=new THREE.Mesh(new THREE.CylinderGeometry(.22,.3,1.6,12),M('#a26a3c'));tr.position.y=.8;tr.castShadow=true;t.add(tr);t.add(ball(c,1,0,2.2,0));t.add(ball(c,.75,-.65,1.85,.2));t.add(ball(c,.75,.65,1.9,-.1));t.add(ball('#ff6b6b',.12,.5,2.4,.75,1,1,1,{gloss:true}));t.add(ball('#ff6b6b',.12,-.4,2.0,.8,1,1,1,{gloss:true}));t.position.set(x,0,z);t.scale.setScalar(s);world.add(t);return t}
[[-12,-6,1.2],[-9,-9,1],[11,-7,1.1],[15,-5,1.25,'#2fa35a'],[-18,-4,1.3,'#2fa35a'],[20,-9,1],[-22,-12,1.1]].forEach(a=>tree(...a));
// 무지개
const rb=new THREE.Group();['#ff5a6e','#ff9f1c','#ffd23f','#4cd36a','#3b9cff','#8a63ff'].forEach((c,i)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(13-i*.62,.33,14,80,Math.PI),new THREE.MeshStandardMaterial({color:c,roughness:.6,transparent:true,opacity:.95,fog:false}));rb.add(m)});rb.position.set(0,-1,-24);world.add(rb);
// 해, 구름, 열기구
{const sn=ball('#ffd84a',2.2,17,12,-30,1,1,1,{emissive:.9,sheen:false});sn.material=sn.material.clone();sn.material.fog=false;world.add(sn)}
const clouds=[];for(const [x,y,z,s] of [[-14,8,-20,1.3],[4,11,-28,1.6],[15,7,-18,1],[-26,10,-30,1.5],[26,12,-30,1.4]]){const c=new THREE.Group();[[0,0,0,1],[1,.2,0,.8],[-1,.1,0,.85],[.4,.6,0,.75],[-.5,.5,0,.7]].forEach(([a,b,d,r])=>c.add(ball('#ffffff',r,a,b,d,1,.85,.8)));c.position.set(x,y,z);c.scale.setScalar(s);world.add(c);clouds.push(c)}
const balloon=new THREE.Group();{balloon.add(ball('#ff7aa8',1.3,0,0,0,1,1.15,1,{gloss:true}));for(let i=0;i<6;i++){const s=ball('#ffd23f',1.31,0,0,0,.18,1.16,1.01,{gloss:true});s.rotation.y=i*Math.PI/6;balloon.add(s)}const bk=new THREE.Mesh(new THREE.CylinderGeometry(.45,.35,.55,14),M('#c98a52'));bk.position.y=-2.1;balloon.add(bk);for(const sd of [-1,1]){const r=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.8,6),M('#5a3b22'));r.position.set(sd*.38,-1.55,0);balloon.add(r)}balloon.position.set(-10,7.5,-10);world.add(balloon)}
// 꽃
for(let i=0;i<34;i++){const x=(Math.random()-.5)*36,z=2.5+Math.random()*4;if(Math.abs(x)<1&&z<3)continue;const f=new THREE.Group();const c=['#ff7aa8','#ffd23f','#8a63ff','#3b9cff','#ff5a6e'][i%5];for(let k=0;k<5;k++){const a=k/5*Math.PI*2;f.add(ball(c,.1,Math.cos(a)*.11,.35,Math.sin(a)*.11,1,.5,1,{sheen:false}))}f.add(ball('#ffe14d',.07,0,.38,0,1,1,1,{sheen:false}));const st=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,.35,5),M('#2fa35a',{sheen:false}));st.position.y=.17;f.add(st);f.position.set(x,0,z-1.5);world.add(f)}
// ── 함께 노는 친구들 ──
const actors=[];const reg=(a,opt={})=>{Object.assign(a.userData,{phase:actors.length*.7},opt);actors.push(a);return a};
const kidLook=[{skin:'#ffd9b8',hair:'#2b1d14',shirt:'#ff5470',pants:'#8a63ff',pig:true},{skin:'#e8b08a',hair:'#1d1d2b',shirt:'#3ccf6e',pants:'#3b9cff'},{skin:'#f5c49c',hair:'#6b3b1f',shirt:'#ffd23f',pants:'#ff7aa8',pig:true},{skin:'#d49a72',hair:'#1d1d2b',shirt:'#3b9cff',pants:'#ff9f1c'},{skin:'#ffe0c4',hair:'#8a4b22',shirt:'#8a63ff',pants:'#3ccf6e'},{skin:'#f0c09a',hair:'#2b1d14',shirt:'#ff9f1c',pants:'#3b9cff',pig:true}];
// 1) 가운데: 손잡고 빙글빙글 동그라미 춤 (어린이 둘 + 곰 + 고양이)
const ring=new THREE.Group();ring.position.set(0,0,.9);world.add(ring);
[child(kidLook[0]),critter('bear'),child(kidLook[1]),critter('cat')].forEach((a,i)=>{const ang=i/4*Math.PI*2;a.position.set(Math.sin(ang)*1.35,0,Math.cos(ang)*1.35);a.rotation.y=ang;a.scale.setScalar(.82);ring.add(a);reg(a,{wave:'both'})});
// 2) 그네: 어린이가 그네 타고, 토끼가 응원
const swing=new THREE.Group();swing.position.set(-10.5,0,-.4);swing.rotation.y=.35;world.add(swing);
{const b=M('#3b9cff');for(const sd of [-1,1])for(const fz of [-1,1]){const l=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,3.3,10),b);l.position.set(sd*1.5,1.55,fz*.5);l.rotation.x=fz*.3;l.castShadow=true;swing.add(l)}const top=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,3.2,10),M('#ffd23f'));top.rotation.z=Math.PI/2;top.position.y=3.1;swing.add(top)}
const seat=new THREE.Group();seat.position.y=3.05;swing.add(seat);
{for(const sd of [-1,1]){const r=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,2.2,6),M('#6b4a2c',{sheen:false}));r.position.set(sd*.4,-1.1,0);seat.add(r)}const st=new THREE.Mesh(new THREE.BoxGeometry(1,.12,.45),M('#ff5470'));st.position.y=-2.2;st.castShadow=true;seat.add(st);const k=child(kidLook[2]);k.scale.setScalar(.72);k.position.set(0,-2.55,.05);seat.add(k);reg(k,{wave:'both',still:true})}
{const bn=critter('bunny');bn.position.set(-8.3,0,.9);bn.rotation.y=-.5;bn.scale.setScalar(.8);world.add(bn);reg(bn,{wave:'both'})}
// 3) 시소: 어린이와 공룡
const saw=new THREE.Group();saw.position.set(-5.4,0,.3);world.add(saw);
{const piv=new THREE.Mesh(new THREE.ConeGeometry(.35,.6,4),M('#ff9f1c'));piv.position.y=.3;piv.castShadow=true;saw.add(piv)}
const board=new THREE.Group();board.position.y=.62;saw.add(board);
{const pl=new THREE.Mesh(new THREE.BoxGeometry(4.2,.16,.55),M('#3ccf6e'));pl.castShadow=true;board.add(pl);const k=child(kidLook[3]);k.scale.setScalar(.7);k.position.set(-1.75,-.2,0);k.rotation.y=Math.PI/2;board.add(k);reg(k,{wave:'up',still:true});const d=critter('dino');d.scale.setScalar(.7);d.position.set(1.75,-.25,0);d.rotation.y=-Math.PI/2;board.add(d);reg(d,{wave:'up',still:true})}
// 4) 미끄럼틀: 어린이가 쓩 내려오고, 펭귄이 박수
const slide=new THREE.Group();slide.position.set(7.2,0,-1.4);slide.rotation.y=-.45;world.add(slide);
{const red=M('#ff5470'),yel=M('#ffd23f');for(const sx of [-.55,.55])for(const sz of [-.5,.5]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,2.7,10),red);p.position.set(sx,1.35,sz);p.castShadow=true;slide.add(p)}const top=new THREE.Mesh(new THREE.BoxGeometry(1.4,.16,1.2),red);top.position.y=2.7;slide.add(top);for(let i=0;i<5;i++){const r=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,1.1,8),yel);r.rotation.z=Math.PI/2;r.position.set(0,.45+i*.5,-.55);slide.add(r)}const ch=new THREE.Mesh(new THREE.BoxGeometry(1.05,.12,3.6),yel);ch.position.set(0,1.45,2.1);ch.rotation.x=.68;ch.castShadow=true;slide.add(ch);for(const sx of [-.55,.55]){const w=new THREE.Mesh(new THREE.BoxGeometry(.1,.3,3.6),yel);w.position.set(sx,1.6,2.1);w.rotation.x=.68;slide.add(w)}}
const slider=child(kidLook[4]);slider.scale.setScalar(.7);slide.add(slider);reg(slider,{wave:'up',still:true,slide:true});
{const pg=critter('penguin');pg.position.set(9.6,0,1.4);pg.rotation.y=-.6;pg.scale.setScalar(.8);world.add(pg);reg(pg,{wave:'clap'})}
// 5) 연날리기: 어린이와 병아리
const kiteKid=child(kidLook[5]);kiteKid.position.set(12.4,0,.6);kiteKid.rotation.y=-.5;kiteKid.scale.setScalar(.85);world.add(kiteKid);reg(kiteKid,{wave:'kite'});
{const ck=critter('chick');ck.position.set(13.9,0,1.5);ck.rotation.y=-.8;ck.scale.setScalar(.7);world.add(ck);reg(ck,{wave:'both'})}
const kite=new THREE.Group();{const sh=new THREE.Shape();sh.moveTo(0,1);sh.lineTo(.7,0);sh.lineTo(0,-1.2);sh.lineTo(-.7,0);sh.closePath();const k=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.05,bevelEnabled:false}),M('#ff9f1c',{sheen:false}));kite.add(k);for(let i=0;i<4;i++)kite.add(ball(['#3b9cff','#ff5470','#ffd23f','#3ccf6e'][i],.14,0,-1.5-i*.4,0,1,.6,.3,{sheen:false}))}kite.position.set(14,8,-5);world.add(kite);
const kiteLine=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]),new THREE.LineBasicMaterial({color:0x3a2a20}));world.add(kiteLine);
// 6) 두근이와 여우: 공 주고받기
const mascot=critter('mascot');mascot.position.set(3.4,0,2.2);mascot.rotation.y=-.5;mascot.scale.setScalar(1.05);world.add(mascot);reg(mascot,{wave:'both',hop:true});
const fox=critter('fox');fox.position.set(-2.9,0,2.5);fox.rotation.y=.5;fox.scale.setScalar(.85);world.add(fox);reg(fox,{wave:'up'});
const toyBall=new THREE.Group();toyBall.add(ball('#ff5470',.32,0,0,0,1,1,1,{gloss:true}));toyBall.add(ball('#ffffff',.325,0,0,0,1,.25,1,{gloss:true}));world.add(toyBall);
// 화면 맞추기
function fit(){const w=header.clientWidth,h=header.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;const tan=Math.tan(THREE.MathUtils.degToRad(camera.fov/2));const Hh=Math.min(30,Math.max(9,3.2*h/(document.body.classList.contains('is-home')?175:140),11/camera.aspect));const d=Hh/(2*tan);const cy=.92*Hh/2;camera.position.set(0,cy+.6,d+1.2);camera.lookAt(0,cy-.25,0);camera.updateProjectionMatrix();renderer.render(scene,camera)}
new ResizeObserver(fit).observe(header);fit();
// 움직임
let px=0,py=0;addEventListener('pointermove',e=>{px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5},{passive:true});
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clock=new THREE.Clock();let onScreen=true;new IntersectionObserver(es=>onScreen=es[0].isIntersecting).observe(header);
function frame(){requestAnimationFrame(frame);if(!onScreen||document.hidden)return;if(header.classList.contains('compact')&&frame.drawn)return;
 const t=reduced?1:clock.getElapsedTime();
 actors.forEach(a=>{const {body,head,arms,ears,kind,phase,wave,still,hop}=a.userData;const p=t*2.2+phase;
  if(!still)a.position.y=hop?Math.abs(Math.sin(p*.9))*.4:Math.abs(Math.sin(p))*.08;
  body.rotation.z=Math.sin(p*.5)*.05;head.rotation.z=Math.sin(p*.6)*.08;head.rotation.y=Math.sin(p*.3)*.2;
  if(arms[0]&&arms[1]){if(wave==='both'||wave==='up'){arms[0].rotation.z=-(2.3+Math.sin(p*1.8)*.35);arms[1].rotation.z=2.3+Math.sin(p*1.8+1)*.35}else if(wave==='clap'){const c=Math.abs(Math.sin(p*3));arms[0].rotation.z=-(1.2+c*.5);arms[1].rotation.z=1.2+c*.5}else if(wave==='kite'){arms[1].rotation.z=2.4+Math.sin(p)*.1;arms[0].rotation.z=-.35}else arms[1].rotation.z=.35+(Math.sin(p*1.6)*.5+.6)}
  ears.forEach((e,i)=>e.rotation.x=Math.sin(p*1.3+i)*.12);
  (head.userData.eyes||[]).forEach(e=>e.scale.y=((t+phase)%3.6)<.13?.12:1)});
 ring.rotation.y=t*.35;
 seat.rotation.x=Math.sin(t*1.7)*.55;
 board.rotation.z=Math.sin(t*1.4)*.22;
 {const u=(t*.32)%1;const q=Math.min(1,u/.7);const y=2.95-(2.6*q),z=.55+3.2*q;slider.position.set(0,u<.7?y:.35,u<.7?z:3.75+(u-.7)*2);slider.rotation.x=u<.7?.25:0;slider.visible=u<.95}
 {const u=(Math.sin(t*1.6)+1)/2;toyBall.position.set(-2.9+6.3*u,.35+Math.abs(Math.sin(t*3.2))*1.6,2.5-.3*u);toyBall.rotation.z=-t*4}
 kite.position.set(14+Math.sin(t*.7)*.8,8+Math.sin(t*1.1)*.5,-5);kite.rotation.z=Math.sin(t*1.3)*.25;
 {const hand=new THREE.Vector3(.55,1.2,.2);kiteKid.localToWorld(hand);world.worldToLocal(hand);const kp=kite.position.clone().add(new THREE.Vector3(0,-.9,0));kiteLine.geometry.setFromPoints([hand,kp])}
 clouds.forEach((c,i)=>{c.position.x+=.004*(1+i%3);if(c.position.x>34)c.position.x=-34});
 balloon.position.y=7.5+Math.sin(t*.8)*.4;balloon.rotation.y=t*.2;
 if(!reduced){camera.position.x+=((px*1.2)-camera.position.x)*.03}
 renderer.render(scene,camera);frame.drawn=true}
frame();
}}
