// 만화 친구 배경 6가지를 3D로 그려 진짜 풍경처럼: 꽃밭 공원 · 푸른 바다 · 반짝 우주 · 우리 교실 · 눈 오는 마을 · 무지개 하늘
import * as THREE from 'three';
const W=800,H=520,FLOOR=430; // 만화 캐릭터가 서는 바닥 높이
const imgs={};window.CARTOON_BG_IMG=imgs;
let renderer;
function felt(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const d=x.createImageData(128,128);for(let i=0;i<d.data.length;i+=4){const v=205+Math.random()*50;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(4,4);return t}
const FT=felt();
const M=(color,o={})=>new THREE.MeshPhysicalMaterial({color,roughness:o.r??.85,bumpMap:o.flat?null:FT,bumpScale:1,sheen:o.sheen??.6,sheenColor:new THREE.Color('#fff'),metalness:o.m??0,clearcoat:o.cc??0,emissive:new THREE.Color(o.e?color:0),emissiveIntensity:o.e||0,transparent:!!o.op,opacity:o.op??1});
const S=new THREE.SphereGeometry(1,40,28);
function B(p,color,r,x,y,z,sx=1,sy=sx,sz=sx,o){const m=new THREE.Mesh(S,M(color,o));m.scale.set(r*sx,r*sy,r*sz);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
function box(p,color,w,h,d,x,y,z,o){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d,1,1,1),M(color,o));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
function cyl(p,color,rt,rb,h,x,y,z,o){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,20),M(color,o));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
function cone(p,color,r,h,x,y,z,o){const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,24),M(color,o));m.position.set(x,y,z);m.castShadow=true;p.add(m);return m}
function sky(scene,stops){const c=document.createElement('canvas');c.width=4;c.height=256;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,256);stops.forEach(([o,col])=>g.addColorStop(o,col));x.fillStyle=g;x.fillRect(0,0,4,256);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;scene.background=t}
function lights(scene,{sun=0xfff1d8,i=2.4,hemi=[0xdff1ff,0xe9d2a8,1.2],pos=[6,10,8]}={}){scene.add(new THREE.HemisphereLight(...hemi));const d=new THREE.DirectionalLight(sun,i);d.position.set(...pos);d.castShadow=true;d.shadow.mapSize.set(1024,1024);d.shadow.radius=5;Object.assign(d.shadow.camera,{left:-14,right:14,top:12,bottom:-6});scene.add(d)}
function cloud(p,x,y,z,s=1,c='#ffffff'){const g=new THREE.Group();[[0,0,1],[1.1,.2,.8],[-1.1,.1,.85],[.4,.7,.8],[-.5,.6,.7]].forEach(([a,b,r])=>B(g,c,r,a,b,0,1,.85,.8,{sheen:1}));g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);return g}
function tree(p,x,z,s=1,c='#37b864'){const g=new THREE.Group();cyl(g,'#9a6338',.22,.32,1.8,0,.9,0);B(g,c,1.1,0,2.4,0);B(g,c,.8,-.7,2,.2);B(g,c,.8,.7,2.1,-.1);g.position.set(x,0,z);g.scale.setScalar(s);p.add(g)}
function flower(p,x,z,c){const g=new THREE.Group();cyl(g,'#2f9e55',.025,.025,.5,0,.25,0,{flat:true});for(let k=0;k<5;k++){const a=k/5*Math.PI*2;B(g,c,.11,Math.cos(a)*.12,.52,Math.sin(a)*.12,1,.5,1)}B(g,'#ffe14d',.08,0,.55,0);g.position.set(x,0,z);p.add(g)}
function ground(p,color,o){const m=new THREE.Mesh(new THREE.PlaneGeometry(80,60),M(color,o));m.rotation.x=-Math.PI/2;m.receiveShadow=true;p.add(m);return m}
const rnd=(a,b)=>a+Math.random()*(b-a);
const SCENES={
 park(s){sky(s,[[0,'#5cb8ff'],[.7,'#bfe6ff'],[1,'#fff6dc']]);lights(s);ground(s,'#86d46c');
  const path=new THREE.Mesh(new THREE.CircleGeometry(1,40),M('#efd59a'));path.rotation.x=-Math.PI/2;path.scale.set(3,14,1);path.position.set(0,.01,-2);path.receiveShadow=true;s.add(path);
  for(const [x,z,c] of [[-7,-6,'#9fe07a'],[0,-14,'#b5ea8a'],[9,-8,'#93db72']])B(s,c,6,x,-3.6,z,1.7,1,1);
  [[-6,-3,1.2],[-9,-5,1],[6.5,-3.5,1.3,'#2fa35a'],[9,-6,1]].forEach(a=>tree(s,...a));
  const bench=new THREE.Group();box(bench,'#c27c44',2.2,.15,.6,0,.7,0);box(bench,'#c27c44',2.2,.6,.12,0,1.05,-.28);for(const x of [-.9,.9])box(bench,'#5b6b8a',.12,.7,.5,x,.35,0);bench.position.set(4,0,-1.5);bench.rotation.y=-.4;s.add(bench);
  for(let i=0;i<70;i++){const x=rnd(-10,10),z=rnd(-3,4);if(Math.abs(x)<2.4)continue;flower(s,x,z,['#ff7aa8','#ffd23f','#8a63ff','#ff5a6e','#ffffff'][i%5])}
  B(s,'#ffe066',1.3,8,8,-18,1,1,1,{e:.9,flat:true});cloud(s,-6,6.5,-14,1.3);cloud(s,5,7.5,-16,1.1)},
 sea(s){sky(s,[[0,'#3aa7f2'],[.65,'#a9ddff'],[1,'#e8f8ff']]);lights(s,{pos:[-6,9,6]});
  const sand=ground(s,'#f3d79a');sand.position.z=2;
  const water=new THREE.Mesh(new THREE.PlaneGeometry(120,40,60,20),new THREE.MeshPhysicalMaterial({color:'#2f9fe8',roughness:.18,metalness:.1,clearcoat:1,transmission:0}));water.rotation.x=-Math.PI/2;water.position.set(0,.05,-22);const pa=water.geometry.attributes.position;for(let i=0;i<pa.count;i++)pa.setZ(i,Math.sin(pa.getX(i)*.8)*.12+Math.cos(pa.getY(i)*1.3)*.1);water.geometry.computeVertexNormals();s.add(water);
  const shore=new THREE.Mesh(new THREE.PlaneGeometry(120,1.2),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.8}));shore.rotation.x=-Math.PI/2;shore.position.set(0,.07,-2.3);s.add(shore);
  const boat=new THREE.Group();box(boat,'#ff5470',2.2,.5,.8,0,.25,0);cyl(boat,'#ffffff',.05,.05,2.4,0,1.4,0);const sail=new THREE.Mesh(new THREE.ConeGeometry(.9,2,3),M('#ffffff',{flat:true}));sail.position.set(.45,1.5,0);sail.rotation.y=Math.PI/2;boat.add(sail);boat.position.set(-6,0,-12);s.add(boat);
  const palm=new THREE.Group();for(let i=0;i<6;i++)cyl(palm,'#a8743f',.2-i*.015,.22-i*.015,.7,i*.08,.35+i*.65,0);for(let k=0;k<6;k++){const l=B(palm,'#2fb36b',.9,Math.cos(k)*.9,4.1,Math.sin(k)*.9,1.4,.14,.45);l.rotation.y=-k;l.rotation.z=-.4}palm.position.set(6,0,-3.5);palm.scale.setScalar(.8);s.add(palm);
  for(let i=0;i<10;i++)B(s,['#ffd0dc','#ffffff','#ffe3a3'][i%3],.18,rnd(-9,9),.08,rnd(0,4),1,.45,1);
  cloud(s,-4,7,-30,1.6);cloud(s,8,8,-34,1.3);B(s,'#fff1a8',1.8,10,10,-40,1,1,1,{e:1,flat:true})},
 space(s){s.background=new THREE.Color('#0d1236');lights(s,{sun:0xffffff,i:2,hemi:[0x8f9cff,0x2a2050,.9],pos:[-5,6,6]});
  const g=new THREE.BufferGeometry();const v=[];for(let i=0;i<900;i++)v.push(rnd(-60,60),rnd(-5,40),rnd(-60,-20));g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));s.add(new THREE.Points(g,new THREE.PointsMaterial({color:'#ffffff',size:.25})));
  const moon=ground(s,'#b9b4d6');for(let i=0;i<14;i++){const c=new THREE.Mesh(new THREE.TorusGeometry(rnd(.3,.8),.12,8,24),M('#9b95c2'));c.rotation.x=-Math.PI/2;c.position.set(rnd(-10,10),.02,rnd(-6,3));s.add(c)}
  const pl=B(s,'#ff9f6b',2.6,-8,7,-18);const ring=new THREE.Mesh(new THREE.TorusGeometry(4,.35,10,60),M('#ffd27a'));ring.position.copy(pl.position);ring.rotation.x=1.2;s.add(ring);B(s,'#7ad3ff',1.3,9,8,-16);B(s,'#ffe066',.6,5,10,-20,1,1,1,{e:.6});
  const rk=new THREE.Group();cyl(rk,'#ffffff',.6,.6,2.4,0,1.6,0);cone(rk,'#ff5470',.6,1,0,3.3,0);B(rk,'#5ec8ff',.3,0,2.1,.5,1,1,.5);for(let k=0;k<3;k++){const f=box(rk,'#ff5470',.12,.8,.8,Math.cos(k*2.1)*.6,.6,Math.sin(k*2.1)*.6);f.rotation.y=-k*2.1}rk.position.set(7,0,-3);rk.rotation.z=-.08;s.add(rk)},
 classroom(s){s.background=new THREE.Color('#fff4dc');lights(s,{sun:0xfff3dd,i:1.6,hemi:[0xfff6e6,0xd8b98a,1.5],pos:[4,8,8]});
  const fl=ground(s,'#d9a066');fl.material.color.set('#d29a5e');
  box(s,'#fdf0d3',40,14,.4,0,7,-7,{flat:true});box(s,'#ffe7b8',40,1,.5,0,1.2,-6.7,{flat:true});
  box(s,'#2f6e4f',8,3.6,.2,-2,5,-6.6,{r:.95});box(s,'#b07a45',8.4,4,.1,-2,5,-6.72);box(s,'#c98a52',8,.15,.35,-2,3.15,-6.4);
  for(const x of [-4.5,-2.5,-.5])box(s,'#ffffff',.6,.12,.12,x,5+Math.random(),-6.45,{flat:true});
  for(const x of [6,10]){box(s,'#9ad8ff',3,3,.15,x,5.2,-6.6,{r:.2,cc:1});box(s,'#ffffff',3.3,.18,.3,x,3.7,-6.5)}
  cyl(s,'#ffffff',.6,.6,.15,4.2,7.6,-6.55).rotation.x=Math.PI/2;
  for(const [x,z] of [[-5,-2],[0,-2.5],[5,-2]]){const d=new THREE.Group();box(d,'#f3c27a',2.2,.15,1.3,0,1.3,0);for(const a of [-.9,.9])for(const b of [-.5,.5])cyl(d,'#7a8bb0',.06,.06,1.3,a,.65,b);box(d,'#ff8fb1',.5,.12,.7,.4,1.43,0);d.position.set(x,0,z);s.add(d)}
  const sh=new THREE.Group();box(sh,'#c98a52',2,3,.8,0,1.5,0);for(let r=0;r<3;r++)for(let k=0;k<6;k++)box(sh,['#ff5470','#3b9cff','#ffd23f','#3ccf6e','#8a63ff'][(r+k)%5],.22,.7,.6,-.7+k*.28,.6+r*.95,.05);sh.position.set(-10,0,-5.8);s.add(sh)},
 snow(s){sky(s,[[0,'#8fb6e8'],[.7,'#d7e8fb'],[1,'#f4f8ff']]);lights(s,{sun:0xffffff,i:1.8,hemi:[0xe6f0ff,0xdfe7f5,1.4]});ground(s,'#f7fbff',{sheen:1});
  for(const [x,z,c] of [[-10,-18,'#ffffff'],[2,-22,'#eef5ff'],[12,-18,'#ffffff']])B(s,c,6,x,-3.2,z,1.7,1,1,{sheen:1});
  for(const [x,z,c] of [[-6,-5,'#ff8a5b'],[-2.5,-7,'#5ec8ff'],[6,-5.5,'#ffd23f']]){const h=new THREE.Group();box(h,c,2.2,1.8,1.8,0,.9,0);const rf=new THREE.Mesh(new THREE.ConeGeometry(1.75,1.2,4),M('#ffffff',{sheen:1}));rf.rotation.y=Math.PI/4;rf.position.y=2.4;rf.castShadow=true;h.add(rf);box(h,'#8a5a3b',.5,.9,.1,0,.45,.92);box(h,'#fff3a8',.45,.45,.1,.6,1.1,.92,{e:.5});h.position.set(x,0,z);s.add(h)}
  for(const [x,z,sc] of [[-9.5,-2,1.2],[9,-2.5,1.1],[3,-9,.9]]){const t=new THREE.Group();cyl(t,'#8a5a3b',.18,.2,.8,0,.4,0);for(let k=0;k<3;k++){cone(t,'#2f8f5a',1.2-k*.3,1.3,0,1.2+k*.75,0);cone(t,'#ffffff',(1.2-k*.3)*.75,.4,0,1.6+k*.75,0,{sheen:1})}t.position.set(x,0,z);t.scale.setScalar(sc);s.add(t)}
  const sm=new THREE.Group();B(sm,'#ffffff',.9,0,.85,0,1,1,1,{sheen:1});B(sm,'#ffffff',.65,0,2.1,0,1,1,1,{sheen:1});B(sm,'#1f2d5c',.08,-.22,2.25,.58);B(sm,'#1f2d5c',.08,.22,2.25,.58);const n=cone(sm,'#ff8a3d',.1,.45,0,2.05,.75);n.rotation.x=Math.PI/2;const sc2=new THREE.Mesh(new THREE.TorusGeometry(.55,.12,10,24),M('#ff5470'));sc2.rotation.x=Math.PI/2;sc2.position.y=1.6;sm.add(sc2);sm.position.set(4,0,-1.5);s.add(sm)},
 rainbow(s){sky(s,[[0,'#8fc8ff'],[.5,'#ffd6ef'],[1,'#fff3d6']]);lights(s,{sun:0xfff0f6,i:2});
  const floor=new THREE.Group();for(let i=0;i<60;i++)B(floor,'#ffffff',rnd(1.2,2.4),rnd(-16,16),rnd(-.6,.2),rnd(-10,4),1,.55,1,{sheen:1});s.add(floor);
  ['#ff5a6e','#ff9f1c','#ffd23f','#4cd36a','#3b9cff','#8a63ff'].forEach((c,i)=>{const r=new THREE.Mesh(new THREE.TorusGeometry(9-i*.55,.28,14,90,Math.PI),M(c,{r:.5,sheen:.3}));r.position.set(0,0,-12);s.add(r)});
  for(const [x,y,z,c] of [[-6,5,-5,'#ff7aa8'],[-4.8,6,-6,'#ffd23f'],[6,5.5,-6,'#5ec8ff'],[7,4.5,-5,'#8a63ff']]){B(s,c,.7,x,y,z,1,1.15,1,{cc:1,r:.2});const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x,y-.8,z),new THREE.Vector3(x+.2,y-3,z)]),new THREE.LineBasicMaterial({color:'#7a6a8a'}));s.add(l)}
  cloud(s,-9,7,-14,1.2,'#fff7fb');cloud(s,9,8,-15,1,'#fff7fb')}
};
function renderAll(){
 try{renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});}catch{return}
 renderer.setSize(W,H,false);renderer.setPixelRatio(1);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 const cam=new THREE.PerspectiveCamera(42,W/H,.1,200);
 // 땅의 가까운 쪽(z=3)이 화면 아래 바닥선 근처에 오도록
 cam.position.set(0,2.2,9.5);cam.lookAt(0,2.6,0);
 const keys=Object.keys(SCENES);let i=0;
 const step=()=>{if(i>=keys.length){renderer.dispose();done();return}const k=keys[i++];const s=new THREE.Scene();SCENES[k](s);renderer.render(s,cam);const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(renderer.domElement,0,0);imgs[k]=c;s.traverse(o=>{o.geometry?.dispose?.()});setTimeout(step,30)};
 step();
}
function done(){
 const orig=window.drawBackground;if(typeof orig!=='function')return;
 window.drawBackground=function(c,bg,t,w=800,h=520){const im=imgs[bg];if(!im)return orig.apply(this,arguments);c.save();c.drawImage(im,0,0,w,h);
  // 살아 있는 느낌: 눈송이 · 별 반짝임 · 물결 빛
  if(bg==='snow'){c.fillStyle='#ffffffdd';for(let i=0;i<70;i++){const x=(i*97+t*20*(1+i%3))%w,y=(i*53+t*40*(1+i%2))%h;c.beginPath();c.arc(x,y,1.5+i%3,0,7);c.fill()}}
  if(bg==='space'){for(let i=0;i<30;i++){const a=(Math.sin(t*3+i)+1)/2;c.fillStyle=`rgba(255,255,255,${a})`;c.beginPath();c.arc((i*131)%w,(i*71)%(h*.6),1.2+a*1.6,0,7);c.fill()}}
  if(bg==='sea'){c.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<14;i++){const x=(i*63+t*30)%w,y=h*.5+(i*17)%(h*.12);c.fillRect(x,y,18,2)}}
  c.restore()};
 // 배경 고르기 그림도 새 배경으로
 document.querySelectorAll('#cartoon-bgs [data-cbg] canvas').forEach(cv=>{const k=cv.closest('[data-cbg]').dataset.cbg;const x=cv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);x.drawImage(imgs[k],0,0,cv.width,cv.height)});
 try{if(typeof cartoonPlaying!=='undefined'&&!cartoonPlaying&&typeof renderCartoon==='function')renderCartoon(.6)}catch{}
}
// 관찰 탐정 화면을 처음 열 때 그려요 (첫 화면을 느리게 하지 않도록)
const start=()=>{if(start.ran)return;start.ran=true;setTimeout(renderAll,50)};window.ensureCartoonBG=start;
const obs=document.getElementById('observe');
if(obs&&!obs.hidden)start();else{addEventListener('hashchange',()=>{if(location.hash==='#observe')start()});new MutationObserver(()=>{if(obs&&!obs.hidden)start()}).observe(obs,{attributes:true,attributeFilter:['hidden']})}
