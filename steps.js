'use strict';
// 관찰 탐정: 한 화면에 한 단계씩 (생각 열기 → 여기저기 보기 → 탐정 놀이 → 만화 친구 → 작품함에 담기)
(()=>{
const sec=document.getElementById('observe');if(!sec)return;
const panels=[
 ['생각 열기','💭',sec.querySelector(':scope > .mission')],
 ['여기저기 보기','🔍',sec.querySelector(':scope > .workbench')],
 ['탐정 놀이','🕵️',sec.querySelectorAll(':scope > details.activity')[0]],
 ['만화 친구','🎨',sec.querySelectorAll(':scope > details.activity')[1]],
 ['작품함에 담기','🏁',sec.querySelector(':scope > .finish-bar')]
].filter(p=>p[2]);
if(panels.length<3)return;
panels.forEach(([, ,el])=>{el.classList.add('step-panel');if(el.tagName==='DETAILS'){el.open=true;el.addEventListener('toggle',()=>{if(!el.open)el.open=true});el.querySelector('summary')?.setAttribute('tabindex','-1')}});
const bar=document.createElement('nav');bar.className='stepper';bar.setAttribute('aria-label','관찰 탐정 단계');
const btns=panels.map(([name,ic],i)=>{const b=document.createElement('button');b.type='button';b.className='step-dot';b.innerHTML=`<span class="step-num">${i+1}</span><span class="step-ic" aria-hidden="true">${ic}</span><span class="step-name">${name}</span>`;b.onclick=()=>go(i,true);bar.append(b);return b});
sec.querySelector(':scope > .section-title').after(bar);
const nav=document.createElement('div');nav.className='step-nav';
const prev=document.createElement('button');prev.type='button';prev.className='secondary';
const next=document.createElement('button');next.type='button';
nav.append(prev,next);panels[panels.length-1][2].after(nav);
let cur=0;
function go(i,scroll){cur=Math.max(0,Math.min(panels.length-1,i));
 panels.forEach(([, ,el],k)=>{el.hidden=k!==cur;if(k===cur){el.classList.remove('step-in');void el.offsetWidth;el.classList.add('step-in')}});
 btns.forEach((b,k)=>{b.setAttribute('aria-current',k===cur?'step':'false');b.classList.toggle('done',k<cur)});
 prev.hidden=cur===0;prev.textContent=cur>0?`◀ ${panels[cur-1][0]}`:'';
 next.hidden=cur===panels.length-1;next.textContent=cur<panels.length-1?`다음: ${panels[cur+1][0]} ▶`:'';
 if(scroll)bar.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 if(cur===3&&typeof renderCartoon==='function')try{renderCartoon(.6)}catch{}}
prev.onclick=()=>go(cur-1,true);next.onclick=()=>go(cur+1,true);
go(0,false);
})();
