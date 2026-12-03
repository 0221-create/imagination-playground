'use strict';
// 전시관 작품 카드에서 움직이는 모습 보기: 모양 친구는 움직임, 장난감은 노래에 맞춘 춤, 만화 친구는 동작과 배경까지.
(()=>{
let current=null;
function stopCurrent(){if(current){current.stop();current=null}}
function shapeFrame(ctx,d,t){ctx.fillStyle='#fffaf0';ctx.fillRect(0,0,800,560);ctx.fillStyle='#e9f6e4';ctx.fillRect(0,470,800,90);
 if(typeof shapeMotionDraw!=='function')return;const keep=[shapes,shapeMotion];try{shapes=d.shapes;shapeMotion=d.motion||'hop';shapeMotionDraw(t,ctx)}finally{shapes=keep[0];shapeMotion=keep[1]}}
function cartoonFrame(ctx,d,t){const s=t/1000;try{drawBackground(ctx,d.cartoon.bg,s);const o=cartoonPose(d.cartoon.action,s);drawCartoonChar(ctx,d.cartoon.char,o);if(d.bubble)bubbleText(ctx,String(d.bubble).trim(),400+o.x+90,120)}catch{}}
function toyFrame(ctx,d,t,st){const dance=d.dance&&d.dance.length?d.dance:['still'];const tempo=+(d.tempo||100),dur=120000/tempo;const i=Math.floor(t/dur);if(i!==st.beat){st.beat=i;const S=window.TOY_SONGS&&window.TOY_SONGS[d.song||'star'];if(S&&window.songOn!==false&&window.playToyBar)window.playToyBar(S.bars[i%S.bars.length],60/tempo)}
 toyDraw(ctx,d.kind||'robot',dance[i%dance.length],(t%dur)/dur)}
const KIND={shapes:{size:[800,560],draw:shapeFrame,label:'▶ 움직이는 모습 보기'},toys:{size:[800,560],draw:toyFrame,label:'▶ 노래에 맞춰 춤 보기'},observe:{size:[800,520],draw:cartoonFrame,label:'▶ 만화 움직이기'}};
window.attachMotion=function(card,w){
 const d=w&&w.data;if(!d)return;const k=w.topic==='observe'?(d.cartoon?'observe':null):(KIND[w.topic]&&(w.topic!=='shapes'||Array.isArray(d.shapes))?w.topic:null);if(!k)return;
 const spec=KIND[k],img=card.querySelector('img');if(!img)return;
 const btn=document.createElement('button');btn.type='button';btn.className='motion-btn';btn.textContent=spec.label;
 const cv=document.createElement('canvas');cv.width=spec.size[0];cv.height=spec.size[1];cv.className='motion-canvas';cv.setAttribute('aria-label',`${w.title} 움직이는 모습`);
 let raf=0,t0=0;const st={beat:-1};
 const self={stop(){cancelAnimationFrame(raf);cv.replaceWith(img);btn.textContent=spec.label;btn.setAttribute('aria-pressed','false')}};
 function loop(now){const t=now-t0;spec.draw(cv.getContext('2d'),d,t,st);raf=requestAnimationFrame(loop)}
 btn.onclick=()=>{if(current===self){stopCurrent();return}stopCurrent();if(k==='toys')window.toyAudio&&window.toyAudio();if(k==='observe')window.ensureCartoonBG&&window.ensureCartoonBG();
  img.replaceWith(cv);st.beat=-1;t0=performance.now();btn.textContent='■ 멈추기';btn.setAttribute('aria-pressed','true');current=self;raf=requestAnimationFrame(loop)};
 btn.addEventListener('pointerdown',()=>{if(k==='toys')window.toyAudio&&window.toyAudio()});
 img.after(btn)};
addEventListener('hashchange',stopCurrent);
})();
