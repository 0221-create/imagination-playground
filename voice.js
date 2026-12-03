'use strict';
// 안내 듣기 목소리: 기기에 있는 한국어 목소리 중 가장 부드럽고 자연스러운 목소리를 골라 천천히 읽어요.
(()=>{
if(!('speechSynthesis'in window))return;
let best=null;
function score(v){const n=v.name;let s=0;
 if(/Natural|Neural|Online/i.test(n))s+=60;      // Edge의 자연스러운 목소리 (예: SunHi Online Natural)
 if(/SunHi|선희|Yuna|유나|Sora|소라|Jimin|지민|Seoyeon|서연/i.test(n))s+=25; // 부드러운 여성 목소리
 if(/Google/i.test(n))s+=30;                     // 크롬의 구글 목소리
 if(/Premium|Enhanced|향상/i.test(n))s+=20;      // 애플 고급 목소리
 if(/Heami|InJoon|Hyunsu/i.test(n))s-=5;
 if(v.localService===false)s+=5;return s}
function pick(){const vs=speechSynthesis.getVoices().filter(v=>/^ko/i.test(v.lang));best=vs.sort((a,b)=>score(b)-score(a))[0]||null}
pick();speechSynthesis.addEventListener?.('voiceschanged',pick);
function tidy(t){return String(t).replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu,'').replace(/○○|___/g,'무엇무엇').replace(/\s*·\s*/g,', ').replace(/[“”"‘’]/g,'').replace(/\s+/g,' ').trim()}
window.say=function(t){if(typeof sound!=='undefined'&&!sound)return;const text=tidy(t);if(!text)return;speechSynthesis.cancel();
 // 문장마다 나누어 읽으면 숨 쉬듯 자연스럽게 쉬어 가요
 const parts=text.match(/[^.!?。]+[.!?。]?/g)||[text];
 parts.forEach(p=>{const u=new SpeechSynthesisUtterance(p.trim());u.lang='ko-KR';if(best)u.voice=best;const natural=best&&/Natural|Neural|Online|Google|Premium|Enhanced/i.test(best.name);u.rate=natural?.95:.88;u.pitch=natural?1.02:1.12;u.volume=1;speechSynthesis.speak(u)})};
})();
