'use strict';
// 우리 반 전시관 · 동물 연구소 코너: 사는 곳별로 친구들의 상상 동물이 그 풍경 속에 모여 살아요.
(()=>{
const HAB=[['구름 숲','☁️'],['무지개 바다','🌈'],['별빛 동굴','✨'],['꽃밭 마을','🌼'],['눈꽃 산','❄️'],['보물 정글','🌴']];
const FALL={'구름 숲':'linear-gradient(#bfe6ff,#a8e38c)','무지개 바다':'linear-gradient(#7cc8ff,#f3d79a)','별빛 동굴':'linear-gradient(#1a1238,#4a3a7a)','꽃밭 마을':'linear-gradient(#ffd6ec,#8ed96f)','눈꽃 산':'linear-gradient(#bcd4f3,#f7fbff)','보물 정글':'linear-gradient(#a8ecc6,#3fae5a)'};
function animalCanvas(w){const c=document.createElement('canvas');c.width=400;c.height=290;const x=c.getContext('2d');try{drawAnimal(x,w.data.animal,400,290,false)}catch{}return c}
function show(w){let d=document.getElementById('zoo-dialog');if(!d){d=document.createElement('dialog');d.id='zoo-dialog';d.className='zoo-dialog';document.body.append(d)}d.replaceChildren();const img=new Image();img.src=w.preview;img.alt=w.title;const h=document.createElement('h3');h.textContent=w.title;const p=document.createElement('p');p.textContent=`${w.student.number}번 ${w.student.nickname} · 사는 곳: ${w.data.habitat||'구름 숲'}${w.data.ability?' · 능력: '+w.data.ability:''}`;const row=document.createElement('div');row.className='choices center';['상상이 멋져요','이 부분이 재미있어요'].forEach(t=>{const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent=t;b.onclick=()=>{p.textContent=t+'! 이 마음을 친구에게 직접 말해 주세요.'};row.append(b)});const x=document.createElement('button');x.type='button';x.textContent='닫기';x.onclick=()=>d.close();row.append(x);d.append(img,h,p,row);d.showModal()}
window.renderAnimalCorner=function(host,works,P){
 const box=document.createElement('section');box.className='zoo-corner';
 const h=document.createElement('h3');h.textContent='🦄 동물 연구소 코너 · 사는 곳별로 모였어요';box.append(h);
 if(!works.length){const e=document.createElement('p');e.className='empty';e.textContent='아직 전시된 상상 동물이 없어요. 동물 연구소에서 만든 동물을 선생님께 보내고, 선생님이 ‘전시하기’를 누르면 사는 곳별로 여기에 모여요.';box.append(e);host.append(box);return}
 const groups=new Map(HAB.map(([n])=>[n,[]]));works.forEach(w=>{const k=groups.has(w.data.habitat)?w.data.habitat:'구름 숲';groups.get(k).push(w)});
 HAB.forEach(([name,ic])=>{const list=groups.get(name);if(!list.length)return;
  const pan=document.createElement('div');pan.className='zoo-habitat';pan.style.backgroundImage=FALL[name];
  const tag=document.createElement('p');tag.className='zoo-tag';tag.textContent=`${ic} ${name} · ${list.length}마리`;pan.append(tag);
  const row=document.createElement('div');row.className='zoo-row';
  list.forEach((w,i)=>{const b=document.createElement('button');b.type='button';b.className='zoo-animal';b.style.setProperty('--d',(i%5)*.4+'s');b.append(animalCanvas(w));const n=document.createElement('span');n.className='zoo-name';n.textContent=`${w.title} · ${w.student.number}번 ${w.student.nickname}`;b.append(n);b.setAttribute('aria-label',`${w.title}, ${w.student.number}번 ${w.student.nickname}의 상상 동물 크게 보기`);b.onclick=()=>show(w);row.append(b)});
  pan.append(row);box.append(pan);
  const apply=()=>window.getHabitatBG&&window.getHabitatBG(name).then(u=>{if(u)pan.style.backgroundImage=`url(${u})`});
  if(window.getHabitatBG)apply();else window.addEventListener('habitat-bg-ready',apply,{once:true})});
 host.append(box)};
})();
