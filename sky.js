'use strict';
// 상단: 하늘 위 상상 놀이터 — 무지개, 구름 그네, 열기구, 관람차, 블록 성, 종이비행기, 연, 비눗방울
(()=>{
const header=document.querySelector('header');if(!header)return;
const art=document.createElement('div');art.className='sky-art';art.setAttribute('aria-hidden','true');
art.innerHTML=`<svg viewBox="0 0 1600 340" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
<defs>
 <linearGradient id="sky-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#58b8ff"/><stop offset=".55" stop-color="#9fdcff"/><stop offset="1" stop-color="#d9f4ff"/></linearGradient>
 <radialGradient id="sun-g" cx=".4" cy=".35"><stop offset="0" stop-color="#fff7b0"/><stop offset=".6" stop-color="#ffd43b"/><stop offset="1" stop-color="#ffab00"/></radialGradient>
 <linearGradient id="hill-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ee36f"/><stop offset="1" stop-color="#4cc45a"/></linearGradient>
 <linearGradient id="hill-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b6f08c"/><stop offset="1" stop-color="#74d867"/></linearGradient>
 <g id="cloud"><path d="M20 60c-18 0-20-28 0-30 2-22 34-28 44-10 10-18 46-14 46 10 22-2 26 30 4 30z" fill="#fff"/><path d="M20 60c-18 0-20-28 0-30 2-22 34-28 44-10 10-18 46-14 46 10 22-2 26 30 4 30z" fill="none" stroke="#1f2d5c" stroke-width="4" stroke-linejoin="round" opacity=".18"/></g>
 <g id="star4"><path d="M0-14 4-4 14 0 4 4 0 14-4 4-14 0-4-4z"/></g>
</defs>
<rect width="1600" height="340" fill="url(#sky-g)"/>
<!-- 해 -->
<g class="sky-sun" transform="translate(1535 205) scale(.8)"><g class="rays" fill="#ffe066" opacity=".75">${Array.from({length:12},(_,i)=>`<path transform="rotate(${i*30})" d="M-7 -62 0 -86 7 -62z"/>`).join('')}</g><circle r="48" fill="url(#sun-g)" stroke="#1f2d5c" stroke-width="5"/><circle cx="-16" cy="-6" r="6" fill="#1f2d5c"/><circle cx="16" cy="-6" r="6" fill="#1f2d5c"/><path d="M-18 14q18 16 36 0" fill="none" stroke="#1f2d5c" stroke-width="5" stroke-linecap="round"/><circle cx="-28" cy="10" r="7" fill="#ff8fa8" opacity=".8"/><circle cx="28" cy="10" r="7" fill="#ff8fa8" opacity=".8"/></g>
<!-- 무지개 -->
<g fill="none" stroke-width="16" opacity=".92" stroke-linecap="round"><path d="M330 330a470 300 0 0 1 940 0" stroke="#ff5470"/><path d="M346 330a454 284 0 0 1 908 0" stroke="#ff9f1c"/><path d="M362 330a438 268 0 0 1 876 0" stroke="#ffd43b"/><path d="M378 330a422 252 0 0 1 844 0" stroke="#3ccf6e"/><path d="M394 330a406 236 0 0 1 812 0" stroke="#3b9cff"/><path d="M410 330a390 220 0 0 1 780 0" stroke="#8a63ff"/></g>
<!-- 흘러가는 구름 -->
<g class="drift d1"><use href="#cloud" transform="translate(120 20) scale(1.1)"/></g>
<g class="drift d2"><use href="#cloud" transform="translate(930 8) scale(.9)"/></g>
<g class="drift d3"><use href="#cloud" transform="translate(1180 120) scale(.7)"/></g>
<!-- 구름 그네 -->
<g class="swing-cloud"><use href="#cloud" transform="translate(560 6) scale(1.25)"/>
 <g class="swing" style="transform-origin:640px 70px"><path d="M612 70v96M668 70v96" stroke="#1f2d5c" stroke-width="4"/><rect x="600" y="162" width="80" height="14" rx="7" fill="#ff7aa8" stroke="#1f2d5c" stroke-width="4"/>
 <g transform="translate(640 140)"><circle r="22" fill="#c89466" stroke="#6f4b35" stroke-width="4"/><circle cx="-16" cy="-18" r="9" fill="#c89466" stroke="#6f4b35" stroke-width="4"/><circle cx="16" cy="-18" r="9" fill="#c89466" stroke="#6f4b35" stroke-width="4"/><circle cx="-7" cy="-3" r="3" fill="#1f2d5c"/><circle cx="7" cy="-3" r="3" fill="#1f2d5c"/><path d="M-6 6q6 5 12 0" fill="none" stroke="#1f2d5c" stroke-width="3" stroke-linecap="round"/></g></g></g>
<!-- 열기구 -->
<g class="balloon" transform="translate(1010 40)"><path d="M0 0c-44 0-62 34-56 62 6 26 34 44 46 58h20c12-14 40-32 46-58C62 34 44 0 0 0z" fill="#ffd43b" stroke="#1f2d5c" stroke-width="5"/><path d="M0 0c-18 10-24 70-10 120M0 0c18 10 24 70 10 120" fill="none" stroke="#ff5470" stroke-width="10"/><path d="M-10 120l-8 26M10 120l8 26" stroke="#1f2d5c" stroke-width="3"/><rect x="-22" y="144" width="44" height="28" rx="6" fill="#c97a3d" stroke="#1f2d5c" stroke-width="4"/><g transform="translate(0 138)"><circle r="12" fill="#f7d4df" stroke="#a76c80" stroke-width="3"/><path d="M-7-10q-4-26 2-26t3 24M7-10q4-26-2-26t-3 24" fill="#f7d4df" stroke="#a76c80" stroke-width="3"/></g></g>
<!-- 관람차 -->
<g transform="translate(1250 230)"><path d="M-46 100 0 0 46 100" fill="none" stroke="#1f2d5c" stroke-width="7" stroke-linecap="round"/>
 <g class="wheel"><circle r="78" fill="none" stroke="#1f2d5c" stroke-width="6"/><circle r="78" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 10"/>${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4,x=Math.cos(a)*78,y=Math.sin(a)*78,c=['#ff5470','#ffd43b','#3ccf6e','#3b9cff','#8a63ff','#ff9f1c','#ff7aa8','#22b07a'][i];return `<path d="M0 0L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#1f2d5c" stroke-width="3"/><g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="cab"><rect x="-13" y="-2" width="26" height="20" rx="6" fill="${c}" stroke="#1f2d5c" stroke-width="3"/></g></g>`}).join('')}<circle r="10" fill="#ffd43b" stroke="#1f2d5c" stroke-width="4"/></g></g>
<!-- 언덕 -->
<path d="M0 300C200 250 380 262 560 292S900 330 1060 290 1400 236 1600 276V340H0z" fill="url(#hill-b)"/>
<path d="M0 322C260 290 520 300 760 318S1240 338 1600 306V340H0z" fill="url(#hill-a)"/>
<!-- 블록 성 (모양 마을) -->
<g transform="translate(60 196)" stroke="#1f2d5c" stroke-width="4" stroke-linejoin="round"><rect x="0" y="40" width="52" height="66" rx="6" fill="#3b9cff"/><path d="M-6 42 26 6 58 42z" fill="#ff5470"/><rect x="52" y="20" width="44" height="86" rx="6" fill="#ffd43b"/><circle cx="74" cy="6" r="20" fill="#3ccf6e"/><rect x="96" y="56" width="52" height="50" rx="6" fill="#8a63ff"/><path d="M96 58l26-30 26 30z" fill="#ff9f1c"/><rect x="62" y="74" width="24" height="32" rx="12" fill="#fff"/><path d="M26 6V-18" /><path d="M26-18l22 8-22 8z" fill="#ff7aa8"/></g>
<!-- 미끄럼틀 -->
<g transform="translate(1460 222)" stroke="#1f2d5c" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M0 90V10M30 90V10" fill="none"/><path d="M0 20h30M0 45h30M0 70h30" fill="none"/><rect x="-6" y="0" width="42" height="14" rx="6" fill="#ff5470"/><path d="M36 8c40 6 60 60 104 78l-6 14C80 84 64 36 36 26z" fill="#ffd43b"/></g>
<!-- 종이비행기 -->
<g class="plane"><path d="M0 0l60 18-60 18 12-18z" fill="#fff" stroke="#1f2d5c" stroke-width="4" stroke-linejoin="round"/><path d="M12 18h48" stroke="#1f2d5c" stroke-width="3"/><path d="M-10 20c-40 10-60-20-110-6" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="8 10" stroke-linecap="round"/></g>
<!-- 연 -->
<g class="kite" transform="translate(300 150)"><path d="M0-34 26 0 0 40-26 0z" fill="#ff7aa8" stroke="#1f2d5c" stroke-width="4" stroke-linejoin="round"/><path d="M0-34V40M-26 0h52" stroke="#1f2d5c" stroke-width="2.5"/><path d="M0 40c10 20-14 34 0 52s-12 30 4 46" fill="none" stroke="#1f2d5c" stroke-width="3"/><path d="M-6 62l12 4-12 4zM-6 96l12 4-12 4z" fill="#ffd43b" stroke="#1f2d5c" stroke-width="2"/></g>
<!-- 날아다니는 모양과 반짝이 -->
<g class="float f1" fill="#ff9f1c" stroke="#1f2d5c" stroke-width="4" stroke-linejoin="round"><path d="M400 210l18-30 18 30z"/></g>
<g class="float f2" fill="#3ccf6e" stroke="#1f2d5c" stroke-width="4"><rect x="820" y="140" width="28" height="28" rx="5" transform="rotate(14 834 154)"/></g>
<g class="float f3" fill="#3b9cff" stroke="#1f2d5c" stroke-width="4"><circle cx="1010" cy="200" r="14"/></g>
<g class="twinkle" fill="#fff"><use href="#star4" transform="translate(420 40)"/><use href="#star4" transform="translate(760 40) scale(.8)"/><use href="#star4" transform="translate(1330 170) scale(.7)"/><use href="#star4" transform="translate(180 210) scale(.6)"/><use href="#star4" transform="translate(1540 160) scale(.9)"/></g>
<g class="bubbles" fill="#ffffff66" stroke="#fff" stroke-width="3"><circle class="bb b1" cx="900" cy="300" r="12"/><circle class="bb b2" cx="940" cy="310" r="8"/><circle class="bb b3" cx="720" cy="306" r="10"/><circle class="bb b4" cx="1150" cy="300" r="9"/></g>
</svg>`;
header.prepend(art);
// 로고 글자마다 색
const brand=header.querySelector('.brand');
if(brand&&!brand.querySelector('.logo-word')){const icon=brand.querySelector('.brand-icon');const text=brand.textContent.replace(icon?icon.textContent:'','').trim();const cols=['#ff5470','#ff9f1c','#ffd43b','#3ccf6e','#3b9cff','#8a63ff','#ff7aa8'];const word=document.createElement('span');word.className='logo-word';let k=0;[...text].forEach(ch=>{const s=document.createElement('span');s.textContent=ch;if(ch.trim()){s.style.setProperty('--lc',cols[k%cols.length]);s.style.setProperty('--ld',(k*0.09)+'s');k++}else s.className='sp';word.append(s)});brand.replaceChildren(...(icon?[icon]:[]),word);brand.setAttribute('aria-label','두근두근 상상 놀이터')}
// 내려가면 머리가 작아져요
let compact=false;const onScroll=()=>{const y=scrollY;if(!compact&&y>140){compact=true;header.classList.add('compact')}else if(compact&&y<30){compact=false;header.classList.remove('compact')}};addEventListener('scroll',onScroll,{passive:true});onScroll();
})();
