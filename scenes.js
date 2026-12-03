'use strict';
// 탐험 지도 장면: 주제마다 그 마을의 풍경을 제목 뒤에 그려요. 그리고 타자로 쓰는 두 번째 질문은 숨겨요.
(()=>{
const SCENES={
shapes:{place:'모양 마을',svg:`
<defs><linearGradient id="sk-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd66b"/><stop offset="1" stop-color="#fff3c4"/></linearGradient></defs>
<rect width="1200" height="300" fill="url(#sk-s)"/>
<circle cx="1080" cy="70" r="44" fill="#ffb300" stroke="#1f2d5c" stroke-width="5"/><circle cx="1066" cy="64" r="5" fill="#1f2d5c"/><circle cx="1094" cy="64" r="5" fill="#1f2d5c"/><path d="M1064 84q16 12 32 0" fill="none" stroke="#1f2d5c" stroke-width="5" stroke-linecap="round"/>
<path d="M0 250q300-40 600 0t600-10V300H0z" fill="#8fdc6e"/>
<g stroke="#1f2d5c" stroke-width="5" stroke-linejoin="round">
<rect x="640" y="170" width="90" height="85" rx="8" fill="#5ec8ff"/><path d="M628 172l57-58 57 58z" fill="#ff5470"/><circle cx="685" cy="205" r="14" fill="#fff"/>
<rect x="770" y="140" width="70" height="115" rx="8" fill="#a68bff"/><circle cx="805" cy="120" r="34" fill="#ffb300"/><rect x="790" y="205" width="30" height="50" rx="6" fill="#fff"/>
<path d="M880 255l60-120 60 120z" fill="#22b07a"/><circle cx="940" cy="215" r="11" fill="#fff"/>
<rect x="1030" y="185" width="110" height="70" rx="10" fill="#ff8a3d"/><path d="M1020 188h130l-20-36h-90z" fill="#5ec8ff"/>
</g>
<g fill="#fff" stroke="#1f2d5c" stroke-width="4"><circle cx="690" cy="198" r="5" fill="#1f2d5c" stroke="none"/></g>`},
toys:{place:'장난감 극장',svg:`
<defs><radialGradient id="sp-t" cx=".72" cy=".1" r=".75"><stop offset="0" stop-color="#fff6c9"/><stop offset=".55" stop-color="#ffd7dd"/><stop offset="1" stop-color="#ffb3c0"/></radialGradient></defs>
<rect width="1200" height="300" fill="url(#sp-t)"/>
<path d="M560 0h640v60q-40 30-80 0t-80 0-80 0-80 0-80 0-80 0-80 0-80 0z" fill="#e63950" stroke="#1f2d5c" stroke-width="5"/>
<path d="M600 0q30 140-20 300h-40V0z" fill="#ff5470" stroke="#1f2d5c" stroke-width="5"/>
<path d="M1200 0q-60 150 0 300z" fill="#ff5470" stroke="#1f2d5c" stroke-width="5"/>
<path d="M610 240h560v60H610z" fill="#c97a3d" stroke="#1f2d5c" stroke-width="5"/><path d="M610 240h560" stroke="#ffd34d" stroke-width="8"/>
<path d="M880 20l-120 220h240z" fill="#fff8b0" opacity=".55"/>
<g stroke="#1f2d5c" stroke-width="5" stroke-linejoin="round">
<circle cx="880" cy="165" r="38" fill="#c98a52"/><circle cx="852" cy="130" r="14" fill="#c98a52"/><circle cx="908" cy="130" r="14" fill="#c98a52"/><circle cx="880" cy="215" r="30" fill="#c98a52"/>
<path d="M845 205l-30-25M915 205l30-25" fill="none" stroke-linecap="round"/>
<rect x="1010" y="170" width="44" height="70" rx="8" fill="#5ec8ff"/><circle cx="1032" cy="150" r="22" fill="#ffe0b2"/><path d="M1010 150q22-40 44 0z" fill="#ff5470"/>
<path d="M720 200l22-40 22 40z" fill="#ffd34d"/><circle cx="742" cy="222" r="18" fill="#7a5cff"/>
</g>
<g fill="#1f2d5c"><circle cx="868" cy="160" r="4"/><circle cx="892" cy="160" r="4"/><circle cx="1025" cy="150" r="3"/><circle cx="1039" cy="150" r="3"/></g>
<text x="800" y="110" font-size="40" fill="#1f2d5c">♪</text><text x="960" y="90" font-size="34" fill="#1f2d5c">♫</text>`},
observe:{place:'관찰 숲',svg:`
<defs><linearGradient id="sk-o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fe6c4"/><stop offset="1" stop-color="#e3fbef"/></linearGradient></defs>
<rect width="1200" height="300" fill="url(#sk-o)"/>
<path d="M0 255q250-50 520-10t680-15V300H0z" fill="#4cc77f"/>
<g stroke="#1f2d5c" stroke-width="5" stroke-linejoin="round">
<rect x="700" y="170" width="22" height="80" fill="#9a6a3a"/><circle cx="711" cy="140" r="58" fill="#22b07a"/>
<rect x="1080" y="160" width="22" height="90" fill="#9a6a3a"/><path d="M1091 50l70 120h-140z" fill="#1d9a62"/>
<rect x="860" y="200" width="70" height="50" rx="10" fill="#ff8a3d"/><circle cx="878" cy="252" r="12" fill="#fff"/><circle cx="914" cy="252" r="12" fill="#fff"/>
<circle cx="960" cy="140" r="50" fill="#e8fbff" fill-opacity=".7"/><path d="M995 175l55 55" stroke-width="14" stroke-linecap="round"/>
</g>
<g fill="#1f2d5c"><circle cx="690" cy="135" r="6"/><circle cx="730" cy="135" r="6"/></g>
<g fill="#fff" stroke="#1f2d5c" stroke-width="3"><ellipse cx="690" cy="133" rx="11" ry="13" fill="none"/><ellipse cx="730" cy="133" rx="11" ry="13" fill="none"/></g>
<path d="M580 90q20-30 40 0q20-30 40 0" fill="none" stroke="#1f2d5c" stroke-width="4" stroke-linecap="round"/>`},
animal:{place:'동물 섬',svg:`
<defs><linearGradient id="sk-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3b2ff"/><stop offset="1" stop-color="#eee8ff"/></linearGradient></defs>
<rect width="1200" height="300" fill="url(#sk-a)"/>
<path d="M560 300q40-90 300-95t340 95z" fill="#ffe08a" stroke="#1f2d5c" stroke-width="5"/>
<path d="M0 285h1200v15H0z" fill="#5ec8ff"/>
<g stroke="#1f2d5c" stroke-width="5" stroke-linejoin="round">
<path d="M1050 220q-10-80 10-140" fill="none" stroke-width="12" stroke="#9a6a3a"/>
<path d="M1060 85q-60-20-90 20q50-10 90-20zm0 0q60-30 100 10q-55-5-100-10zm0 0q-30-50-80-40q45 15 80 40z" fill="#22b07a"/>
<ellipse cx="870" cy="185" rx="48" ry="62" fill="#fff6e8"/><path d="M826 178l18-14 16 16 16-16 16 16 16-16 18 14" fill="none"/>
<circle cx="720" cy="215" r="10" fill="#8a63ff" stroke="none"/><circle cx="702" cy="200" r="6" fill="#8a63ff" stroke="none"/><circle cx="716" cy="194" r="6" fill="#8a63ff" stroke="none"/><circle cx="731" cy="200" r="6" fill="#8a63ff" stroke="none"/>
<circle cx="960" cy="255" r="9" fill="#8a63ff" stroke="none"/><circle cx="945" cy="242" r="5" fill="#8a63ff" stroke="none"/><circle cx="958" cy="236" r="5" fill="#8a63ff" stroke="none"/><circle cx="971" cy="242" r="5" fill="#8a63ff" stroke="none"/>
</g>
<path d="M930 110l8-18 8 18 18 8-18 8-8 18-8-18-18-8z" fill="#ffd34d" stroke="#1f2d5c" stroke-width="3"/>
<path d="M790 90l6-13 6 13 13 6-13 6-6 13-6-13-13-6z" fill="#fff" stroke="#1f2d5c" stroke-width="3"/>`}
};
Object.entries(SCENES).forEach(([id,s])=>{
 const t=document.querySelector('#'+id+' .section-title');if(!t)return;
 t.classList.add('scene');
 const art=document.createElementNS('http://www.w3.org/2000/svg','svg');
 art.setAttribute('viewBox','0 0 1200 300');art.setAttribute('preserveAspectRatio','xMaxYMid slice');art.setAttribute('aria-hidden','true');art.classList.add('scene-art');
 art.innerHTML=window.claySVG?window.claySVG('<defs></defs>'+s.svg,'k'+id[0]):s.svg;t.prepend(art);
 const sign=document.createElement('span');sign.className='place-sign';sign.textContent='📍 '+s.place;t.querySelector('.kicker')?.before(sign);
});
// 타자로 쓰는 칸 줄이기 (값은 비워 둠). 관찰 탐정은 말풍선 한마디만 남겨요.
['shape-story','dance-story','observation-note','art-name','story'].forEach(id=>{const i=document.getElementById(id);if(!i)return;i.value='';const l=i.closest('label');if(l)l.hidden=true;else i.hidden=true});
})();
