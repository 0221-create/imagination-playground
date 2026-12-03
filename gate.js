'use strict';
// 첫 화면 문: 탐험대 이름표를 붙여야 네 탭이 열려요.
(()=>{
const $=s=>document.querySelector(s);
const header=$('header'),main=$('main'),bar=$('main > .student-bar'),tabs=$('.topic-tabs'),hello=$('.home-hello'),save=$('#save-profile');
if(!header||!bar||!tabs||!save)return;
const KEY='imagination-entered';
const entered=()=>{try{return sessionStorage.getItem(KEY)==='1'}catch{return false}};
const setEntered=v=>{try{v?sessionStorage.setItem(KEY,'1'):sessionStorage.removeItem(KEY)}catch{}};
const who=()=>({n:$('#student-number').value.trim(),k:$('#student-nickname').value.trim()});
// 문 안내
const gateTitle=document.createElement('p');gateTitle.className='gate-title';gateTitle.innerHTML='🪪 <b>탐험대 이름표</b>를 붙이고 놀이터에 들어가요!';
bar.prepend(gateTitle);
const badge=document.createElement('a');badge.className='me-badge';badge.href='#home';badge.title='이름표 바꾸기';
header.querySelector('nav:not(.topic-tabs)')?.append(badge);
const change=document.createElement('button');change.type='button';change.className='change-tag quiet';change.textContent='🪪 이름표 바꾸기';
change.onclick=()=>{setEntered(false);location.hash='home';render();$('#student-number').focus()};
function render(){
 const ok=entered(),{n,k}=who(),home=document.body.classList.contains('is-home');
 document.body.classList.toggle('entered',ok);
 badge.hidden=!ok;badge.textContent=`🪪 ${n}번 ${k}`;
 if(home&&!ok){if(bar.parentElement!==header)tabs.before(bar);save.textContent='이름표 붙이고 들어가기 🚪'}
 else{if(bar.parentElement!==main)main.prepend(bar);save.textContent='내 이름표 붙이기'}
 if(hello){if(ok){const b=document.createElement('b');b.textContent=`${n}번 ${k}`;hello.replaceChildren(b,', 오늘은 어디로 놀러 갈까요?')}else hello.textContent='반가워요! 먼저 이름표를 붙여요'}
 if(ok&&home&&!header.contains(change))hello.after(change);else if((!ok||!home)&&change.isConnected)change.remove();
}
save.addEventListener('click',()=>{const {n,k}=who();if(!/^\d{1,2}$/.test(n)||!k)return;const was=entered();setEntered(true);render();if(!was&&document.body.classList.contains('is-home')){tabs.classList.remove('tabs-pop');void tabs.offsetWidth;tabs.classList.add('tabs-pop');tabs.querySelector('.topic-tab')?.focus({preventScroll:true})}});
addEventListener('hashchange',()=>setTimeout(render));
render();
})();
