'use strict';
// 네 개의 탭으로 화면을 바꿔요. 내 작품함·우리 반·활동지는 위쪽 작은 메뉴로 열어요.
(()=>{const TABS=[['shapes','🔶','모양 공방','여러 가지 모양이 살아난다면'],['toys','🧸','장난감 무대','장난감이 춤을 춘다면'],['observe','🔍','관찰 탐정','여기저기에서 본다면'],['animal','🦄','동물 연구소','새로운 동물이 나타난다면']];
const EXTRA=['portfolio','classroom','materials'];
const bar=document.createElement('nav');bar.className='topic-tabs';bar.setAttribute('role','tablist');bar.setAttribute('aria-label','네 가지 상상 놀이');
TABS.forEach(([id,icon,name,sub],i)=>{const a=document.createElement('a');a.href='#'+id;a.id='tab-'+id;a.setAttribute('role','tab');a.setAttribute('aria-controls',id);a.className='topic-tab t'+i;a.innerHTML=`<span class="tab-icon" aria-hidden="true">${icon}</span><span class="tab-text"><b>${name}</b><small>${sub}</small></span>`;bar.append(a)});
document.querySelector('header').append(bar);
document.querySelector('.brand').setAttribute('href','#home');
const sections=[...document.querySelectorAll('main > section')];
function current(){let id=location.hash.slice(1);if(id==='exhibition')return 'classroom';if(TABS.some(t=>t[0]===id)||EXTRA.includes(id))return id;const q=new URLSearchParams(location.search);return q.has('work')||q.has('gallery')||q.has('class')?'classroom':'home'}
let shown='';
function show(){const id=current();document.body.classList.toggle('is-home',id==='home');sections.forEach(s=>{s.hidden=id==='home'||s.id!==id});TABS.forEach(([t])=>{const a=document.getElementById('tab-'+t);a.setAttribute('aria-selected',String(t===id));a.tabIndex=t===id?0:-1});document.querySelectorAll('header nav:not(.topic-tabs) a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+id));
 if(id!=='toys'&&typeof dancing!=='undefined'&&dancing)stopDance();if(id!=='shapes'&&typeof stopShapes==='function')stopShapes();if(id!=='observe'&&typeof cartoonPlaying!=='undefined'&&cartoonPlaying)stopCartoon();
 if(id==='portfolio'&&typeof renderPortfolio==='function')renderPortfolio();
 const sec=document.getElementById(id);if(sec&&shown!==id){sec.classList.remove('tab-enter');void sec.offsetWidth;sec.classList.add('tab-enter')}
 if(shown&&shown!==id)window.scrollTo({top:0,behavior:'instant'});shown=id;const t=TABS.find(x=>x[0]===id);document.title=id==='home'?'두근두근 상상 놀이터':(t?t[2]:{portfolio:'내 작품함',classroom:'우리 반',materials:'활동지·QR'}[id])+' · 두근두근 상상 놀이터'}
bar.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;const i=Math.max(0,TABS.findIndex(t=>t[0]===current())),n=TABS[(i+(e.key==='ArrowRight'?1:TABS.length-1))%TABS.length][0];location.hash=n;document.getElementById('tab-'+n).focus()});
window.addEventListener('hashchange',show);show();})();
