// 동물이 사는 곳 6가지를 3D로 그린 풍경 (우리 반 전시관 · 동물 연구소 코너 배경)
import * as THREE from 'three';
const W=1200,H=520;const cache={},waiting={};let renderer,cam;
function felt(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const d=x.createImageData(128,128);for(let i=0;i<d.data.length;i+=4){const v=205+Math.random()*50;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(4,4);return t}
const FT=felt();
const M=(color,o={})=>new THREE.MeshPhysicalMaterial({color,roughness:o.r??.85,bumpMap:o.flat?null:FT,bumpScale:1,sheen:o.sheen??.6,sheenColor:new THREE.Color('#fff'),clearcoat:o.cc??0,emissive:new THREE.Color(o.e?color:0),emissiveIntensity:o.e||0,transparent:!!o.op,opacity:o.op??1});
const SG=new THREE.SphereGeometry(1,36,24);const rnd=(a,b)=>a+Math.random()*(b-a);
function B(p,c,r,x,y,z,sx=1,sy=sx,sz=sx,o){const m=new THREE.Mesh(SG,M(c,o));m.scale.set(r*sx,r*sy,r*sz);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
function cyl(p,c,a,b,h,x,y,z,o){const m=new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,18),M(c,o));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
function cone(p,c,r,h,x,y,z,o,seg=20){const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,seg),M(c,o));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
function box(p,c,w,h,d,x,y,z,o){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c,o));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
function sky(s,st){const c=document.createElement('canvas');c.width=4;c.height=256;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,256);st.forEach(([o,k])=>g.addColorStop(o,k));x.fillStyle=g;x.fillRect(0,0,4,256);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;s.background=t}
function light(s,{sun=0xfff1d8,i=2.3,hemi=[0xdff1ff,0xe9d2a8,1.2],pos=[6,10,8]}={}){s.add(new THREE.HemisphereLight(...hemi));const d=new THREE.DirectionalLight(sun,i);d.position.set(...pos);d.castShadow=true;d.shadow.mapSize.set(1024,1024);d.shadow.radius=5;Object.assign(d.shadow.camera,{left:-18,right:18,top:12,bottom:-6});s.add(d)}
function ground(s,c,o){const m=new THREE.Mesh(new THREE.PlaneGeometry(90,60),M(c,o));m.rotation.x=-Math.PI/2;m.receiveShadow=true;s.add(m);return m}
function cloud(p,x,y,z,s=1,c='#fff'){const g=new THREE.Group();[[0,0,1],[1.1,.2,.8],[-1.1,.1,.85],[.4,.7,.8],[-.5,.6,.7]].forEach(([a,b,r])=>B(g,c,r,a,b,0,1,.85,.8,{sheen:1}));g.position.set(x,y,z);g.scale.setScalar(s);p.add(g)}
function tree(p,x,z,s=1,c='#37b864'){const g=new THREE.Group();cyl(g,'#9a6338',.22,.32,1.8,0,.9,0);B(g,c,1.1,0,2.4,0);B(g,c,.8,-.7,2,.2);B(g,c,.8,.7,2.1,-.1);g.position.set(x,0,z);g.scale.setScalar(s);p.add(g)}
function flower(p,x,z,c){const g=new THREE.Group();cyl(g,'#2f9e55',.025,.025,.5,0,.25,0,{flat:true});for(let k=0;k<5;k++){const a=k/5*Math.PI*2;B(g,c,.11,Math.cos(a)*.12,.52,Math.sin(a)*.12,1,.5,1)}B(g,'#ffe14d',.08,0,.55,0);g.position.set(x,0,z);p.add(g)}
function rainbow(s,x,y,z,r){['#ff5a6e','#ff9f1c','#ffd23f','#4cd36a','#3b9cff','#8a63ff'].forEach((c,i)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r-i*.5,.25,12,90,Math.PI),M(c,{r:.5,sheen:.3}));m.position.set(x,y,z);s.add(m)})}
const SCENES={
 '구름 숲'(s){sky(s,[[0,'#9fd6ff'],[.7,'#e3f4ff'],[1,'#fff']]);light(s);ground(s,'#a8e38c');s.fog=new THREE.Fog('#eaf6ff',14,40);
  for(let i=0;i<14;i++)tree(s,rnd(-16,16),rnd(-14,-3),rnd(.9,1.5),['#37b864','#2fa35a','#57c97a'][i%3]);
  for(let i=0;i<8;i++)cloud(s,rnd(-14,14),rnd(.6,2.2),rnd(-10,-2),rnd(.7,1.3));cloud(s,-6,7,-16,1.6);cloud(s,7,8,-18,1.3)},
 '무지개 바다'(s){sky(s,[[0,'#3aa7f2'],[.65,'#a9ddff'],[1,'#e8f8ff']]);light(s,{pos:[-6,9,6]});const sand=ground(s,'#f3d79a');
  const w=new THREE.Mesh(new THREE.PlaneGeometry(140,40,70,20),new THREE.MeshPhysicalMaterial({color:'#2f9fe8',roughness:.15,clearcoat:1}));w.rotation.x=-Math.PI/2;w.position.set(0,.05,-22);const pa=w.geometry.attributes.position;for(let i=0;i<pa.count;i++)pa.setZ(i,Math.sin(pa.getX(i)*.8)*.12+Math.cos(pa.getY(i)*1.3)*.1);w.geometry.computeVertexNormals();s.add(w);
  rainbow(s,0,0,-26,13);for(let i=0;i<12;i++)B(s,['#ffd0dc','#fff','#ffe3a3'][i%3],.2,rnd(-12,12),.08,rnd(-1,3),1,.45,1);
  const palm=new THREE.Group();for(let i=0;i<6;i++)cyl(palm,'#a8743f',.2-i*.015,.22-i*.015,.7,i*.08,.35+i*.65,0);for(let k=0;k<6;k++){const l=B(palm,'#2fb36b',.9,Math.cos(k)*.9,4.1,Math.sin(k)*.9,1.4,.14,.45);l.rotation.y=-k;l.rotation.z=-.4}palm.position.set(-11,0,-4);s.add(palm);cloud(s,8,8,-30,1.4)},
 '별빛 동굴'(s){s.background=new THREE.Color('#1a1238');light(s,{sun:0xb9a8ff,i:1.2,hemi:[0x6b5cc9,0x2a1f50,1],pos:[0,10,6]});ground(s,'#4a3a7a');
  for(let i=0;i<26;i++){const x=rnd(-18,18),z=rnd(-12,-3);B(s,['#3a2d66','#4a3a7a','#2f2457'][i%3],rnd(1.5,3.5),x,rnd(0,4),z,1,rnd(1,2),1,{sheen:.2})}
  for(let i=0;i<18;i++){const c=['#7af5ff','#ff8ff0','#b49bff','#8cffb5'][i%4];const m=cone(s,c,rnd(.15,.35),rnd(.6,1.6),rnd(-14,14),.4,rnd(-6,2),{e:.9,cc:1,r:.2},6);m.rotation.z=rnd(-.4,.4)}
  const g=new THREE.BufferGeometry();const v=[];for(let i=0;i<500;i++)v.push(rnd(-20,20),rnd(1,10),rnd(-14,0));g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));s.add(new THREE.Points(g,new THREE.PointsMaterial({color:'#fff6b0',size:.12})));
  const pl=new THREE.PointLight(0x9ff4ff,30,20);pl.position.set(0,3,0);s.add(pl)},
 '꽃밭 마을'(s){sky(s,[[0,'#ffc8e6'],[.6,'#ffe8f3'],[1,'#fff8e6']]);light(s,{sun:0xfff0e6});ground(s,'#8ed96f');
  for(const [x,z,c,r] of [[-9,-8,'#ff8a5b','#ff5470'],[-3,-10,'#5ec8ff','#3b6fd6'],[4,-9,'#ffd23f','#ff7aa8'],[10,-8,'#b49bff','#6540e0']]){const h=new THREE.Group();box(h,'#fff7ea',2,1.6,1.6,0,.8,0);const rf=new THREE.Mesh(new THREE.ConeGeometry(1.6,1.2,4),M(r));rf.rotation.y=Math.PI/4;rf.position.y=2.2;rf.castShadow=true;h.add(rf);box(h,c,.5,.8,.1,0,.4,.82);box(h,'#9ad8ff',.4,.4,.1,.55,1.1,.82,{cc:1});h.position.set(x,0,z);s.add(h)}
  for(let i=0;i<160;i++)flower(s,rnd(-16,16),rnd(-6,4),['#ff7aa8','#ffd23f','#8a63ff','#ff5a6e','#ffffff','#ff9f1c'][i%6]);
  tree(s,-14,-6,1.2);tree(s,15,-6,1.1);cloud(s,-7,7,-18,1.2,'#fff7fb');cloud(s,6,8,-20,1,'#fff7fb')},
 '눈꽃 산'(s){sky(s,[[0,'#8fb6e8'],[.7,'#d7e8fb'],[1,'#f4f8ff']]);light(s,{sun:0xffffff,i:1.9,hemi:[0xe6f0ff,0xdfe7f5,1.4]});ground(s,'#f7fbff',{sheen:1});
  for(const [x,z,r,h] of [[-12,-22,7,11],[-2,-26,9,14],[10,-22,7,10],[18,-20,5,8]]){cone(s,'#9db3d6',r,h,x,h/2-.5,z,{},10);cone(s,'#ffffff',r*.45,h*.42,x,h*.79-.5,z,{sheen:1},10)}
  for(let i=0;i<12;i++){const t=new THREE.Group();cyl(t,'#8a5a3b',.18,.2,.8,0,.4,0);for(let k=0;k<3;k++){cone(t,'#2f8f5a',1.2-k*.3,1.3,0,1.2+k*.75,0);cone(t,'#ffffff',(1.2-k*.3)*.75,.4,0,1.6+k*.75,0,{sheen:1})}t.position.set(rnd(-16,16),0,rnd(-10,-3));t.scale.setScalar(rnd(.8,1.3));s.add(t)}
  const g=new THREE.BufferGeometry();const v=[];for(let i=0;i<600;i++)v.push(rnd(-20,20),rnd(0,12),rnd(-12,4));g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));s.add(new THREE.Points(g,new THREE.PointsMaterial({color:'#ffffff',size:.14})))},
 '보물 정글'(s){sky(s,[[0,'#7fd9a8'],[.6,'#c9f5d9'],[1,'#f3fff0']]);light(s,{sun:0xfff2c8,i:2.2});ground(s,'#3fae5a');s.fog=new THREE.Fog('#c9f5d9',16,40);
  for(let i=0;i<10;i++){const p=new THREE.Group();const h=rnd(4,6);for(let k=0;k<6;k++)cyl(p,'#8a5a30',.22-k*.015,.24-k*.015,h/6,k*.06,h/12+k*h/6,0);for(let k=0;k<7;k++){const l=B(p,['#1f9e55','#2fb36b'][k%2],1.1,Math.cos(k)*1.1,h+.2,Math.sin(k)*1.1,1.4,.12,.5);l.rotation.y=-k;l.rotation.z=-.45}p.position.set(rnd(-16,16),0,rnd(-12,-4));s.add(p)}
  for(let i=0;i<24;i++){const l=B(s,['#22a35f','#37c46f','#1b8a4e'][i%3],rnd(.8,1.6),rnd(-16,16),.3,rnd(-4,1),1.3,.25,.7);l.rotation.y=rnd(0,3);l.rotation.z=rnd(-.5,.5)}
  const ch=new THREE.Group();box(ch,'#a8642c',2,1.1,1.2,0,.55,0);const lid=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,2,18,1,false,0,Math.PI),M('#c47a3a'));lid.rotation.z=Math.PI/2;lid.position.y=1.1;ch.add(lid);box(ch,'#ffd23f',2.05,.18,1.25,0,.9,0,{cc:1,r:.2});for(let i=0;i<10;i++)B(ch,'#ffd23f',.16,rnd(-.8,.8),1.25+rnd(0,.25),rnd(-.4,.4),1,.35,1,{e:.5,cc:1});ch.position.set(8,0,-3);ch.rotation.y=-.4;s.add(ch);
  const pl=new THREE.PointLight(0xffd84a,20,8);pl.position.set(8,2,-2);s.add(pl)}
};
function render(name){if(!SCENES[name])name='구름 숲';if(cache[name])return Promise.resolve(cache[name]);if(waiting[name])return waiting[name];
 waiting[name]=new Promise(res=>{try{if(!renderer){renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setSize(W,H,false);renderer.setPixelRatio(1);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;cam=new THREE.PerspectiveCamera(40,W/H,.1,200);cam.position.set(0,2.6,11);cam.lookAt(0,2.4,0)}
  const s=new THREE.Scene();SCENES[name](s);renderer.render(s,cam);cache[name]=renderer.domElement.toDataURL('image/jpeg',.86);s.traverse(o=>o.geometry?.dispose?.());res(cache[name])}catch{res(null)}});return waiting[name]}
window.getHabitatBG=render;window.dispatchEvent(new Event('habitat-bg-ready'));
