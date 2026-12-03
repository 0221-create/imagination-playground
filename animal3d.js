// 나의 상상 동물을 3D로: 고른 부품·색·크기·사는 곳이 그대로 입체 동물이 되어 움직여요.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import {OrbitControls} from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js';

const $=s=>document.querySelector(s);
const preview=$('.animal-preview'),flat=$('#animal-canvas');
if(preview&&flat){
const getA=()=>{try{return animal}catch{return null}};
// ── 무대 만들기 ──
const wrap=document.createElement('div');wrap.className='animal-3d';
wrap.innerHTML=`<div class="view-toggle" role="group" aria-label="보는 방법"><button type="button" data-v="3d" aria-pressed="true">🧊 3D로 보기</button><button type="button" data-v="2d" class="secondary" aria-pressed="false">🖼️ 그림으로 보기</button></div>
<div class="stage3d"><canvas id="animal-3d" aria-label="3D로 움직이는 나의 상상 동물. 끌어서 돌려 볼 수 있어요."></canvas><p class="drag-hint">👆 끌어서 빙글 돌려 봐요</p></div>
<div class="choices center moves3d" aria-label="동물 움직이기"><button type="button" data-m="jump">⤴️ 깡충 점프</button><button type="button" data-m="spin">🔄 빙글 돌기</button><button type="button" data-m="dance">🎵 신나는 춤</button><button type="button" data-m="bow">🙇 꾸벅 인사</button><button type="button" data-m="tour" class="secondary">🎥 빙 둘러 구경</button></div>`;
flat.before(wrap);
const cv=wrap.querySelector('#animal-3d');
let renderer;
try{renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});}catch(e){wrap.remove();throw e}
renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(36,4/3,.1,100);camera.position.set(4.2,3.4,7.4);
const controls=new OrbitControls(camera,cv);controls.target.set(0,1.5,0);controls.enableDamping=true;controls.enablePan=false;controls.minDistance=5;controls.maxDistance=12;controls.maxPolarAngle=Math.PI*.49;controls.update();
scene.add(new THREE.HemisphereLight(0xffffff,0x9fb4d8,1.35));
const sun=new THREE.DirectionalLight(0xffffff,1.6);sun.position.set(4,8,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-5;sun.shadow.camera.right=5;sun.shadow.camera.top=5;sun.shadow.camera.bottom=-5;scene.add(sun);
// 만화 느낌 음영
const grad=new THREE.DataTexture(new Uint8Array([120,120,120,255,200,200,200,255,255,255,255,255]),3,1,THREE.RGBAFormat);grad.minFilter=grad.magFilter=THREE.NearestFilter;grad.needsUpdate=true;
const toon=c=>new THREE.MeshToonMaterial({color:c,gradientMap:grad});
const INK=new THREE.MeshBasicMaterial({color:0x1f2d5c,side:THREE.BackSide});
function part(geo,color,{outline=true,shadow=true}={}){const g=new THREE.Group();const m=new THREE.Mesh(geo,toon(color));m.castShadow=shadow;g.add(m);if(outline){const o=new THREE.Mesh(geo,INK);o.scale.setScalar(1.06);g.add(o)}return g}
const S=(r=1,w=24)=>new THREE.SphereGeometry(r,w,Math.round(w*.75));
const at=(o,x,y,z,sx=1,sy=sx,sz=sx)=>{o.position.set(x,y,z);o.scale.set(sx,sy,sz);return o};

// ── 사는 곳 ──
const HAB={'구름 숲':{sky:[0xbfe7ff,0xeaf7ff],ground:0x9ee38a,deco:'tree'},'무지개 바다':{sky:[0x8fd3ff,0xe0f6ff],ground:0xffe6a3,deco:'wave'},'별빛 동굴':{sky:[0x3b2f7a,0x7a63c9],ground:0x7d6bb8,deco:'star'},'꽃밭 마을':{sky:[0xffe0ef,0xfff7fb],ground:0x8fdc7a,deco:'flower'},'눈꽃 산':{sky:[0xd7ecff,0xffffff],ground:0xf4f9ff,deco:'snow'},'보물 정글':{sky:[0xa7e8c5,0xe8fff1],ground:0x4fbf6e,deco:'palm'}};
let habGroup=new THREE.Group();scene.add(habGroup);let curHab='';
function skyTex(a,b){const c=document.createElement('canvas');c.width=2;c.height=256;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,'#'+a.toString(16).padStart(6,'0'));g.addColorStop(1,'#'+b.toString(16).padStart(6,'0'));x.fillStyle=g;x.fillRect(0,0,2,256);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
function buildHab(name){const h=HAB[name]||HAB['구름 숲'];if(name===curHab)return;curHab=name;scene.remove(habGroup);habGroup=new THREE.Group();scene.add(habGroup);scene.background=skyTex(...h.sky);
 const ground=new THREE.Mesh(new THREE.CylinderGeometry(4.2,4.4,.5,48),toon(h.ground));ground.position.y=-.25;ground.receiveShadow=true;habGroup.add(ground);
 const ring=new THREE.Mesh(new THREE.CylinderGeometry(4.25,4.45,.5,48),INK);ring.position.y=-.28;ring.scale.set(1.01,1,1.01);habGroup.add(ring);
 const rnd=(i)=>[Math.cos(i*2.1)*3.2,Math.sin(i*2.1)*3.2];
 for(let i=0;i<5;i++){const [x,z]=rnd(i);if(z>1.4&&Math.abs(x)<2)continue;let d;
  if(h.deco==='tree'){d=new THREE.Group();d.add(at(part(new THREE.CylinderGeometry(.12,.15,.8,10),0x9a6a3a),0,.4,0));d.add(at(part(S(.5),0x2fb36b),0,1.05,0))}
  if(h.deco==='flower'){d=new THREE.Group();d.add(at(part(new THREE.CylinderGeometry(.04,.04,.5,6),0x2fa35a,{outline:false}),0,.25,0));const col=[0xff7aa8,0xffd34d,0x9b7bff][i%3];for(let k=0;k<5;k++)d.add(at(part(S(.13,10),col,{outline:false}),Math.cos(k*1.26)*.16,.55,Math.sin(k*1.26)*.16));d.add(at(part(S(.1,10),0xffe066,{outline:false}),0,.57,0))}
  if(h.deco==='star'){d=at(part(new THREE.OctahedronGeometry(.25),0xffe066),0,1.6+i%2*.6,0)}
  if(h.deco==='snow'){d=at(part(new THREE.ConeGeometry(.6,1.1,6),0xffffff),0,.55,0)}
  if(h.deco==='wave'){d=at(part(new THREE.TorusGeometry(.35,.1,8,18,Math.PI),0x5ec8ff),0,.05,0)}
  if(h.deco==='palm'){d=new THREE.Group();d.add(at(part(new THREE.CylinderGeometry(.09,.14,1.4,8),0x9a6a3a),0,.7,0));for(let k=0;k<4;k++){const l=at(part(S(.4,10),0x22b07a),Math.cos(k*1.57)*.35,1.45,Math.sin(k*1.57)*.35,1,.18,.5);l.rotation.y=k*1.57;d.add(l)}}
  d.position.x=x;d.position.z=z;habGroup.add(d)}
}

// ── 동물 조립 ──
const FRIEND={bear:{body:'round',ears:'round',legs:'paws',tail:'fluff'},cat:{body:'cat',ears:'cat',legs:'paws',tail:'curl'},dino:{body:'round',ears:'none',legs:'paws',tail:'dino',spikes:true},chick:{body:'round',ears:'none',legs:'chick',tail:'none',beak:true,wingsSmall:true},bunny:{body:'round',ears:'rabbit',legs:'paws',tail:'fluff'},penguin:{body:'cat',ears:'none',legs:'chick',tail:'none',beak:true,wingsSmall:true}};
let pet=new THREE.Group(),rig={};scene.add(pet);let lastKey='';
function hex(s){return new THREE.Color(s)}
function buildPet(a){
 const key=JSON.stringify(a);if(key===lastKey)return;lastKey=key;
 scene.remove(pet);pet=new THREE.Group();rig={wings:[],tail:null,head:null,body:null,ears:[],legs:[]};scene.add(pet);
 const fr=a.friend&&a.friend!=='none'?FRIEND[a.friend]:null;
 const CC=(typeof CHAR_COLORS!=='undefined'&&fr)?CHAR_COLORS[a.friend]:null;
 const col=CC?CC.body:a.color,belly=CC?CC.belly:'#ffffff';
 const P={body:fr?fr.body:a.body,ears:fr?fr.ears:a.ears,legs:fr?fr.legs:a.legs,tail:fr?(fr.tail==='none'?'none':fr.tail):a.tail,wings:a.wings};
 const legH=P.legs==='long'?1.0:0;
 const body=new THREE.Group();body.position.y=legH;pet.add(body);rig.body=body;
 // 몸통
 if(P.body==='turtle'){body.add(at(part(S(1),col),0,.85,0,1.25,.8,1.15));body.add(at(part(S(1,20),'#95bd82'),0,1.15,-.05,1.15,.62,1.05))}
 else if(P.body==='cat'){body.add(at(part(S(1),col),0,1.05,0,.95,1.2,.9))}
 else body.add(at(part(S(1),col),0,1.0,0,1.1,1.05,1.0));
 body.add(at(part(S(.7),belly,{outline:false}),0,.95,.55,.9,1,.5));
 if(fr&&fr.spikes)for(let i=0;i<4;i++)body.add(at(part(new THREE.ConeGeometry(.17,.38,8),'#3f7a4a'),0,1.75-i*.32,-.6-i*.12,1,1,1));
 // 머리
 const head=new THREE.Group();head.position.set(0,2.25,.12);body.add(head);rig.head=head;
 head.add(part(S(.85),col));
 const eye=(x)=>{const e=new THREE.Group();e.add(new THREE.Mesh(S(.11,14),new THREE.MeshBasicMaterial({color:0x1f2d5c})));const hl=new THREE.Mesh(S(.035,8),new THREE.MeshBasicMaterial({color:0xffffff}));hl.position.set(.03,.04,.09);e.add(hl);e.position.set(x,.12,.76);e.scale.set(1,1.35,1);return e};
 rig.eyes=[eye(-.3),eye(.3)];rig.eyes.forEach(e=>head.add(e));
 for(const x of [-.5,.5])head.add(at(new THREE.Mesh(S(.13,12),new THREE.MeshBasicMaterial({color:0xf3a0b4})),x,-.12,.66,1,.6,.4));
 if(fr&&fr.beak){const bk=at(part(new THREE.ConeGeometry(.15,.32,10),'#ff9f1c'),0,-.08,.88);bk.rotation.x=Math.PI/2;head.add(bk)}
 else{head.add(at(new THREE.Mesh(S(.07,10),new THREE.MeshBasicMaterial({color:0x1f2d5c})),0,-.04,.84,1.3,1,1));const m=new THREE.Mesh(new THREE.TorusGeometry(.1,.025,6,16,Math.PI),new THREE.MeshBasicMaterial({color:0x1f2d5c}));m.position.set(0,-.2,.8);m.rotation.z=Math.PI;head.add(m)}
 // 귀
 const ear=(g,x,y,z,s,rz=0)=>{const e=at(g,x,y,z,...s);e.rotation.z=rz;head.add(e);rig.ears.push(e)};
 if(P.ears==='rabbit'){for(const sd of [-1,1]){const e=new THREE.Group();e.add(at(part(S(.3),col),0,.55,0,.75,2.1,.55));e.add(at(new THREE.Mesh(S(.18,12),toon('#f4c5ce')),0,.55,.1,.7,1.9,.3));ear(e,sd*.35,.6,0,[1,1,1],-sd*.18)}}
 if(P.ears==='cat')for(const sd of [-1,1])ear(part(new THREE.ConeGeometry(.3,.55,4),col),sd*.48,.72,0,[1,1,.6],-sd*.25);
 if(P.ears==='round')for(const sd of [-1,1])ear(part(S(.27),col),sd*.6,.6,0,[1,1,.6]);
 if(P.ears==='elephant')for(const sd of [-1,1]){const e=new THREE.Group();e.add(part(S(.6),col));e.add(at(new THREE.Mesh(S(.45,14),toon('#f1c4cf')),0,0,.08,1,1,.4));ear(e,sd*.95,0,-.1,[.25,1,1.05])}
 // 날개
 if(P.wings==='bird'||(fr&&fr.wingsSmall&&P.wings==='none')){const small=P.wings==='none';for(const sd of [-1,1]){const w=new THREE.Group();const m=at(part(S(.6),small?col:'#deebf4'),sd*.55,0,0,1.1,.35,.75);w.add(m);w.position.set(sd*.7,1.35,-.35);w.rotation.z=sd*.5;w.scale.setScalar(small?.65:1.25);body.add(w);rig.wings.push({g:w,sd})}}
 if(P.wings==='butterfly')for(const sd of [-1,1]){const w=new THREE.Group();w.add(at(part(S(.7),'#edb9d9'),sd*.7,.35,0,1,1.15,.12));w.add(at(part(S(.5),'#e1b7e8'),sd*.6,-.45,0,1,1,.12));w.add(at(new THREE.Mesh(S(.25,10),toon('#f8e8aa')),sd*.8,.45,.07,1,1,.2));w.position.set(sd*.4,1.45,-.75);w.rotation.y=-sd*.35;body.add(w);rig.wings.push({g:w,sd,b:true})}
 // 다리
 const leg=(g)=>{pet.add(g);rig.legs.push(g)};
 if(P.legs==='long')for(const sd of [-1,1]){const l=new THREE.Group();l.add(at(part(new THREE.CylinderGeometry(.07,.07,1.3,8),'#e7b492'),0,.65,0));l.add(at(part(S(.22,12),'#e7b492'),0,.05,.15,1,.35,1.6));l.position.x=sd*.4;leg(l)}
 else if(P.legs==='fins')for(const sd of [-1,1]){const l=at(part(S(.35,14),'#9dd4ce'),sd*.5,.12,.35,1.1,.25,1.5);leg(l)}
 else if(P.legs==='chick')for(const sd of [-1,1]){const l=at(part(S(.28,12),'#ffb347'),sd*.38,.1,.4,1,.35,1.5);leg(l)}
 else for(const sd of [-1,1]){const l=at(part(S(.38,14),col),sd*.55,.2,.3,1,.6,1.2);leg(l)}
 // 꼬리
 let tail=null;
 if(P.tail==='curl'){tail=new THREE.Group();const t=part(new THREE.TorusGeometry(.25,.08,8,20,Math.PI*1.6),fr?col:'#f5a3b8');tail.add(t);tail.position.set(0,.95,-1.05);tail.rotation.y=Math.PI/2}
 if(P.tail==='fish'){tail=new THREE.Group();const t=at(part(new THREE.ConeGeometry(.45,.8,4),'#f2be9b'),0,0,-.35,1,1,.25);t.rotation.x=-Math.PI/2;tail.add(t);tail.position.set(0,1,-1.05)}
 if(P.tail==='fluff'){tail=at(part(S(.32),'#fffaf2'),0,.85,-1.05)}
 if(P.tail==='fox'){tail=new THREE.Group();tail.add(at(part(S(.4),'#e5894b'),0,.3,-.45,.7,.7,1.4));tail.add(at(part(S(.25),'#fffaf2'),0,.45,-1.05,1,1,1));tail.position.set(0,.8,-.8);tail.rotation.x=.5}
 if(P.tail==='dino'){tail=new THREE.Group();const t=at(part(new THREE.ConeGeometry(.45,1.3,12),col),0,0,-.6);t.rotation.x=-Math.PI/2+.3;tail.add(t);tail.position.set(0,.7,-.8)}
 if(tail){body.add(tail);rig.tail=tail}
 const s=(a.size||100)/100*.95;pet.scale.setScalar(s);
}

// ── 움직임 ──
let move=null,moveStart=0,tour=false;
wrap.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{if(b.dataset.m==='tour'){tour=!tour;controls.autoRotate=tour;controls.autoRotateSpeed=3;b.setAttribute('aria-pressed',String(tour));return}move=b.dataset.m;moveStart=performance.now()});
const clock=new THREE.Clock();let visible=true;
function animate(){requestAnimationFrame(animate);if(!visible||wrap.hidden||cv.offsetParent===null)return;
 const t=clock.getElapsedTime(),a=getA();if(!a)return;buildPet(a);buildHab(($('#habitat')||{}).value);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let y=0,ry=0,rx=0,sq=1;
 if(!reduced){y=Math.abs(Math.sin(t*2.2))*.06;sq=1+Math.sin(t*4.4)*.015}
 if(move){const p=(performance.now()-moveStart)/1000;
  if(move==='jump'){y+=Math.max(0,Math.sin(Math.min(p,1.2)/1.2*Math.PI*2))*1.1;sq=p<.15?.85:1}
  if(move==='spin'){ry=Math.min(p/1.2,1)*Math.PI*2}
  if(move==='dance'){ry=Math.sin(p*6)*.5;y+=Math.abs(Math.sin(p*6))*.35;rx=Math.sin(p*12)*.08}
  if(move==='bow'){rx=Math.sin(Math.min(p/1.4,1)*Math.PI)*.55}
  if(p>(move==='dance'?2.6:1.5))move=null}
 pet.position.y=y;pet.rotation.y=ry;if(rig.body){rig.body.rotation.x=rx;rig.body.scale.set(1/Math.sqrt(sq),sq,1/Math.sqrt(sq))}
 rig.wings?.forEach(w=>{if(w.b)w.g.rotation.y=-w.sd*(.35+Math.sin(t*(reduced?1:9))*.45);else w.g.rotation.z=w.sd*(.5+Math.sin(t*(reduced?1:10))*.35)});
 if(rig.tail&&!reduced)rig.tail.rotation.z=Math.sin(t*5)*.35;
 if(rig.head&&!reduced){rig.head.rotation.z=Math.sin(t*1.3)*.08;rig.head.rotation.y=Math.sin(t*.7)*.15}
 rig.ears?.forEach((e,i)=>{if(!reduced)e.rotation.x=Math.sin(t*3+i)*.08});
 const blink=(t%3.2)<.12;rig.eyes?.forEach(e=>e.scale.y=blink?.15:1.35);
 controls.update();renderer.render(scene,camera)}
function size(){const w=cv.clientWidth||600,h=Math.round(w*.72);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
new ResizeObserver(size).observe(cv);size();
new IntersectionObserver(es=>{visible=es.some(e=>e.isIntersecting)}).observe(cv);
// 보기 바꾸기
function view(v){wrap.querySelectorAll('[data-v]').forEach(b=>{const on=b.dataset.v===v;b.setAttribute('aria-pressed',String(on));b.classList.toggle('secondary',!on)});wrap.querySelector('.stage3d').hidden=v!=='3d';wrap.querySelector('.moves3d').hidden=v!=='3d';flat.hidden=v==='3d';try{localStorage.setItem('imagination-animal-view',v)}catch{}}
wrap.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>view(b.dataset.v));
let saved='3d';try{saved=localStorage.getItem('imagination-animal-view')||'3d'}catch{}
view(saved);
document.body.classList.add('has-3d');
animate();
}
