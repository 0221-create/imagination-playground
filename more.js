'use strict';
// 장난감 노래 4곡 · 관찰 탐정 실제 사진 · 동물이 사는 곳 6가지
(()=>{
const $=s=>document.querySelector(s);
const mk=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};

/* ── 장난감 노래: 춤 한 동작마다 노래 한 마디(2박)가 나와요 ── */
const N={C4:262,D4:294,E4:330,F4:349,G4:392,A4:440,B4:494,C5:523,D5:587,E5:659,F5:698,G5:784};
// [음, 박] — 2박씩 한 마디
const SONGS={
 star:{name:'반짝반짝 작은 별',pic:'⭐',bars:[[['C4',1],['C4',1]],[['G4',1],['G4',1]],[['A4',1],['A4',1]],[['G4',2]],[['F4',1],['F4',1]],[['E4',1],['E4',1]],[['D4',1],['D4',1]],[['C4',2]]]},
 plane:{name:'떴다 떴다 비행기',pic:'✈️',bars:[[['E4',1.5],['D4',.5]],[['C4',1],['D4',1]],[['E4',1],['E4',1]],[['E4',2]],[['D4',1],['D4',1]],[['D4',2]],[['E4',1],['G4',1]],[['G4',2]]]},
 bridge:{name:'런던 다리',pic:'🌉',bars:[[['G4',1.5],['A4',.5]],[['G4',1],['F4',1]],[['E4',1],['F4',1]],[['G4',2]],[['D4',1],['E4',1]],[['F4',2]],[['E4',1],['F4',1]],[['G4',2]]]},
 march:{name:'통통 장난감 행진',pic:'🥁',bars:[[['C5',.5],['G4',.5],['E4',.5],['G4',.5]],[['C5',1],['C5',1]],[['A4',.5],['F4',.5],['A4',.5],['C5',.5]],[['B4',1],['G4',1]],[['E5',.5],['D5',.5],['C5',.5],['B4',.5]],[['A4',1],['F4',1]],[['G4',.5],['B4',.5],['D5',.5],['B4',.5]],[['C5',2]]]}
};
window.toySong='star';window.TOY_SONGS=SONGS;
let ctx;
function audio(){try{ctx??=new(window.AudioContext||window.webkitAudioContext)();ctx.resume();return ctx}catch{return null}}
function playBar(bar,beatSec,when){const a=audio();if(!a)return;let t=when??a.currentTime+.02;bar.forEach(([n,b])=>{const o=a.createOscillator(),o2=a.createOscillator(),g=a.createGain();o.type='triangle';o2.type='sine';o.frequency.value=N[n];o2.frequency.value=N[n]*2;o.connect(g);o2.connect(g);g.connect(a.destination);const d=b*beatSec;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.13,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+Math.max(.15,d*.95));o.start(t);o2.start(t);o.stop(t+d);o2.stop(t+d);t+=d})}
// 춤 동작이 바뀔 때마다 부르는 tone()을 노래로 바꿔요 (소리 켜짐일 때만)
window.songOn=true;
window.playToyBar=(bar,sec,when)=>playBar(bar,sec,when);window.toyAudio=()=>audio();
window.tone=function(){if(!window.songOn)return;const s=SONGS[window.toySong]||SONGS.star;const tempo=+($('#dance-tempo')?.value||100);const i=(typeof beat==='number'&&beat>=0?beat:0)%s.bars.length;playBar(s.bars[i],60/tempo)};
function preview(id){const s=SONGS[id],sec=60/100,a=audio();if(!a)return;let t=a.currentTime+.05;s.bars.slice(0,4).forEach(bar=>{playBar(bar,sec,t);t+=2*sec})}
// 브라우저는 사용자가 누른 순간에만 소리를 켤 수 있어요: 춤추기를 누르는 순간 소리 장치를 깨워 둬요
['#dance-play','#toy-songs'].forEach(sel=>document.querySelector(sel)?.addEventListener('pointerdown',()=>audio(),true));document.querySelector('#dance-play')?.addEventListener('click',()=>audio(),true);
window.setToySong=id=>{if(!SONGS[id])return;window.toySong=id;document.querySelectorAll('#toy-songs .pic-card').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.song===id)))};
const kind=$('#toy-kind')?.closest('label');
if(kind){const box=mk('div','song-box');box.append(mk('h3',undefined,'🎵 장난감 노래를 골라요'));const row=mk('div','choices pic-choices song-choices');row.id='toy-songs';
 Object.entries(SONGS).forEach(([id,s])=>{const b=mk('button','pic-card');b.type='button';b.dataset.song=id;const p=mk('span','pic',s.pic);p.setAttribute('aria-hidden','true');b.append(p,mk('span',undefined,s.name));b.onclick=()=>{setToySong(id);preview(id);const st=$('#dance-status');if(st)st.textContent=`‘${s.name}’에 맞춰 춤춰요! ‘춤추기’를 누르면 노래가 나와요.`};row.append(b)});
 const mute=mk('button','quiet song-toggle','🔈 노래 끄기');mute.type='button';mute.setAttribute('aria-pressed','false');mute.onclick=()=>{window.songOn=!window.songOn;mute.textContent=window.songOn?'🔈 노래 끄기':'🔇 노래 켜기';mute.setAttribute('aria-pressed',String(!window.songOn))};
 box.append(row,mk('p','hint','노래를 누르면 앞부분을 들려줘요. 춤을 시작하면 동작 하나에 노래 한 마디씩 나와요.'),mute);kind.after(box);setToySong('star')}

/* ── 관찰 탐정: 무엇을 볼까요? 실제 사진으로 ── */
const PHOTOS={
 car:{src:'https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Red_car_toy.jpg/330px-Red_car_toy.jpg',alt:'빨간 장난감 자동차 사진'},
 house:{src:'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Toy_house.jpg/330px-Toy_house.jpg',alt:'알록달록 장난감 집 사진'},
 cup:{src:'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Coffee_mug_and_biscuit_%28Unsplash%29.jpg/330px-Coffee_mug_and_biscuit_%28Unsplash%29.jpg',alt:'하얀 컵 사진'}
};
const objs=$('#objects');
if(objs){objs.classList.add('pic-choices','photo-choices');objs.querySelectorAll('button[data-object]').forEach(b=>{const p=PHOTOS[b.dataset.object];if(!p)return;const name=b.textContent.trim();b.classList.add('pic-card','photo-card');b.textContent='';const img=new Image();img.src=p.src;img.alt=p.alt;img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';img.onerror=()=>{img.replaceWith(mk('span','pic',{car:'🚗',house:'🏠',cup:'☕'}[b.dataset.object]))};b.append(img,mk('span',undefined,name))});
 objs.after(mk('p','photo-credit','사진: 위키미디어 공용(CC0) — Jebulon, Darakshanehaluddin, Daria Nepriakhina'))}

/* ── 동물 연구소: 사는 곳 6가지 ── */
const HAB=[['구름 숲','☁️'],['무지개 바다','🌈'],['별빛 동굴','✨'],['꽃밭 마을','🌼'],['눈꽃 산','❄️'],['보물 정글','🌴']];
const sel=$('#habitat');
if(sel){const have=[...sel.options].map(o=>o.value);HAB.forEach(([n])=>{if(!have.includes(n))sel.add(new Option(n,n))});
 const lab=sel.closest('label');const row=mk('div','choices pic-choices habitat-choices');row.id='habitat-cards';row.setAttribute('role','group');row.setAttribute('aria-label','사는 곳');
 HAB.forEach(([n,ic])=>{const b=mk('button','pic-card');b.type='button';b.dataset.habitat=n;const p=mk('span','pic',ic);p.setAttribute('aria-hidden','true');b.append(p,mk('span',undefined,n));b.onclick=()=>{sel.value=n;sel.dispatchEvent(new Event('change',{bubbles:true}));sync()};row.append(b)});
 const sync=()=>row.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.habitat===sel.value)));
 sel.classList.add('visually-hidden');sel.tabIndex=-1;sel.setAttribute('aria-hidden','true');lab.append(row);sync();
 sel.addEventListener('change',sync);
 const orig=window.renderAnimal;if(typeof orig==='function')window.renderAnimal=function(){const r=orig.apply(this,arguments);sync();return r}}
})();
try{renderAnimal()}catch{}
