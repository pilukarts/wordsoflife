/* An optional, untimed 24-stage letter pinball. Units: canvas pixels and seconds. */
(()=>{
const words={es:['SOL','MAR','LUZ','OLÉ','SAL','PAN','LUNA','PATIO','FLOR','ARTE','OLIVO','PLAYA','BRISA','PLAZA','PALMAS','SIERRA','AZAHAR','CANCIÓN','GUITARRA','ACEITUNA','ALEGRÍA','AZULEJO','ALHAMBRA','ANDALUCÍA'],en:['SUN','SEA','SKY','ART','SALT','BREAD','MOON','PATIO','FLOWER','LIGHT','OLIVE','BEACH','BREEZE','SQUARE','CLAPS','HILLS','BLOSSOM','SONG','GUITAR','RHYTHM','JOYFUL','TILES','PALACE','ANDALUSIA']};
const TOTAL=24;
function create(level=0,language='es'){
 const word=words[language][level],hole=level%word.length;
 return {level,language,word,hole,target:word[hole],ball:null,won:false,left:false,right:false,launches:0,hits:0,accumulator:0,bumpers:[{x:112,y:225,r:25},{x:285,y:245,r:28},...(level>=8?[{x:200,y:335,r:23}]:[]),...(level>=16?[{x:100,y:395,r:20}]:[])]};
}
function launch(s){if(s.ball||s.won)return;s.launches++;s.ball={x:235,y:430,vx:-120+((s.launches-1)%7)*40,vy:-650,r:10};}
function segment(ball,ax,ay,bx,by,active){
 const dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((ball.x-ax)*dx+(ball.y-ay)*dy)/(dx*dx+dy*dy))),px=ax+t*dx,py=ay+t*dy;
 let nx=ball.x-px,ny=ball.y-py,d=Math.hypot(nx,ny);if(d>=ball.r+7)return;
 if(d<.001){nx=0;ny=-1;d=1}else{nx/=d;ny/=d}
 ball.x=px+nx*(ball.r+7);ball.y=py+ny*(ball.r+7);
 const v=ball.vx*nx+ball.vy*ny;if(v<0){ball.vx-=1.65*v*nx;ball.vy-=1.65*v*ny}
 if(active&&ny<.4){ball.vy=-610;ball.vx+=(200-ball.x)*2.3}
}
function tick(s,dt){
 const b=s.ball;if(!b||s.won)return;
 b.vy+=(410+s.level*3)*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
 // Catch the correct letter in the bottle neck.
 const catchRadius=Math.max(23,38-s.level*.5);
 if(Math.hypot(b.x-200,b.y-100)<catchRadius){s.won=true;s.ball=null;return}
 const bound=(coordinate,min,max,velocity)=>{if(b[coordinate]<min){b[coordinate]=min;b[velocity]=Math.abs(b[velocity])*.82}if(b[coordinate]>max){b[coordinate]=max;b[velocity]=-Math.abs(b[velocity])*.82}};
 bound('x',45,355,'vx');if(b.y<58){b.y=58;b.vy=Math.abs(b.vy)*.8}
 for(const p of s.bumpers){const dx=b.x-p.x,dy=b.y-p.y,d=Math.hypot(dx,dy),radius=p.r+b.r;if(d<radius){const nx=d?dx/d:0,ny=d?dy/d:-1;b.x=p.x+nx*(radius+.1);b.y=p.y+ny*(radius+.1);const v=b.vx*nx+b.vy*ny;if(v<0){b.vx-=2*v*nx;b.vy-=2*v*ny;b.vx+=nx*65;b.vy+=ny*65;s.hits++}}}
 segment(b,65,440,115,490,false);segment(b,335,440,285,490,false);
 segment(b,110,495,191,s.left?459:518,s.left);segment(b,290,495,209,s.right?459:518,s.right);
 const speed=Math.hypot(b.vx,b.vy);if(speed>850){b.vx*=850/speed;b.vy*=850/speed}
 if(b.y>590)s.ball=null;
}
function step(s,dt){s.accumulator+=Math.min(.05,Math.max(0,dt));while(s.accumulator>=1/240){tick(s,1/240);s.accumulator-=1/240}}
const api={create,launch,step,TOTAL,words};if(typeof module!=='undefined'&&module.exports)module.exports=api;
if(typeof document==='undefined')return;
const style=document.createElement('style');style.textContent=`.pinball-dialog{width:min(580px,96vw);max-height:96dvh;overflow:auto;border:2px solid #ffda77;border-radius:22px;padding:16px;background:#24104c;color:#fff5dc}.pinball-dialog::backdrop{background:#10051bea}.pinball-top{display:flex;justify-content:space-between;align-items:center;gap:12px}.pinball-top h2{margin:0;font:24px Georgia,serif}.pinball-dialog canvas{width:min(100%,360px);height:auto;aspect-ratio:2/3;margin:auto;touch-action:none;border-radius:24px}.pinball-controls{display:flex;justify-content:center;gap:10px;flex-wrap:wrap}.pinball-dialog .btn{min-width:70px;min-height:50px;touch-action:none;user-select:none}.pinball-info{text-align:center;line-height:1.5;margin:10px 0}.pinball-picker{display:flex;align-items:center;justify-content:center;gap:10px;margin:10px}.pinball-launcher{position:fixed;right:12px;bottom:12px;z-index:8;min-height:48px;border:2px solid #ffda77;border-radius:24px;background:#422071;color:#fff4cd;padding:10px 16px;font-weight:750}@media(max-height:650px) and (min-width:650px){.pinball-dialog{width:min(900px,96vw);display:grid;grid-template-columns:1fr 1fr;gap:8px}.pinball-dialog:not([open]){display:none}.pinball-dialog canvas{grid-column:1;grid-row:2/6;max-height:70dvh;width:auto;max-width:100%}.pinball-top{grid-column:1/-1}.pinball-picker,.pinball-info,.pinball-controls{grid-column:2}}`;document.head.append(style);
const dialog=document.createElement('dialog');dialog.className='pinball-dialog';dialog.setAttribute('aria-labelledby','pinballTitle');dialog.innerHTML=`<div class="pinball-top"><h2 id="pinballTitle">Andalucía · Pinball</h2><button class="btn" data-close>✕</button></div><div class="pinball-picker"><label for="pinballLevel"></label><select id="pinballLevel"></select></div><canvas width="400" height="600" tabindex="0"></canvas><p class="pinball-info" data-instructions></p><p class="pinball-info" data-status role="status" aria-live="polite"></p><div class="pinball-controls"><button class="btn" data-left>◀</button><button class="btn primary" data-launch></button><button class="btn" data-right>▶</button></div><div class="pinball-controls"><button class="btn" data-next></button></div>`;document.body.append(dialog);
const q=x=>dialog.querySelector(x),canvas=q('canvas'),ctx=canvas.getContext('2d'),picker=q('select'),button=document.createElement('button');button.className='pinball-launcher';button.textContent='☀ Andalucía · Pinball';document.body.append(button);
for(let i=0;i<TOTAL;i++){const option=document.createElement('option');option.value=i;option.textContent=i+1;picker.append(option)}
let state,frame=0,last=0,previous=null,announced='';
function language(){return typeof lang!=='undefined'&&lang==='en'?'en':'es'}
function reset(n){state=create(n,language());picker.value=String(n);announced='';refresh();draw()}
function refresh(){const en=state.language==='en';q('label').textContent=en?'Stage':'Nivel';q('[data-close]').setAttribute('aria-label',en?'Close':'Cerrar');canvas.setAttribute('aria-label',en?'Letter pinball. Use the left and right buttons or arrow keys.':'Pinball de letras. Usa los botones izquierdo y derecho o las flechas.');q('[data-left]').setAttribute('aria-label',en?'Left flipper':'Palanca izquierda');q('[data-right]').setAttribute('aria-label',en?'Right flipper':'Palanca derecha');q('[data-instructions]').textContent=en?'Launch the letter and use both flippers to reach Ñ in the neck. No timer. Retry as often as you like.':'Lanza la letra y usa las palancas para llevarla hasta Ñ, en el cuello. Sin reloj. Puedes reintentar cuanto quieras.';q('[data-launch]').textContent=en?'Launch':'Lanzar';q('[data-launch]').disabled=!!state.ball||state.won;q('[data-next]').textContent=state.level===23?(en?'Play again':'Volver a empezar'):(en?'Next stage':'Siguiente nivel');q('[data-next]').disabled=!state.won;const text=state.won?(en?'Olé! Word completed: ':'¡Olé! Palabra completada: ')+state.word:state.ball?(en?'Keep the letter in play!':'¡Mantén la letra en juego!'):en?'Ready to launch.':'Todo listo para lanzar.';if(text!==announced){q('[data-status]').textContent=text;announced=text}}
function rounded(x,y,w,h,r,fill){ctx.fillStyle=fill;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
function draw(){ctx.clearRect(0,0,400,600);const bg=ctx.createLinearGradient(0,0,0,600);bg.addColorStop(0,'#19375e');bg.addColorStop(1,'#143d46');rounded(28,42,344,530,55,bg);ctx.strokeStyle='#8be3e0';ctx.lineWidth=4;ctx.stroke();ctx.font='bold 24px system-ui';ctx.textAlign='center';ctx.fillStyle='#ffe49c';ctx.fillText('ANDALUCÍA',200,30);
 for(let y=160;y<440;y+=45)for(let x=60;x<350;x+=45){ctx.strokeStyle='#84e4df22';ctx.strokeRect(x,y,28,28);ctx.beginPath();ctx.moveTo(x+14,y+3);ctx.lineTo(x+25,y+14);ctx.lineTo(x+14,y+25);ctx.lineTo(x+3,y+14);ctx.closePath();ctx.stroke()}
 ctx.fillStyle='#ffe484';ctx.beginPath();ctx.arc(200,100,Math.max(23,38-state.level*.5),0,Math.PI*2);ctx.fill();ctx.font='bold 28px Georgia';ctx.fillStyle='#48265e';ctx.fillText('Ñ',200,110);
 for(const [i,p] of state.bumpers.entries()){ctx.fillStyle=i===0?'#efb456':'#df6995';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#fff2b9';ctx.stroke();ctx.font='23px serif';ctx.fillStyle='#49244d';ctx.fillText(i===0?'♫':'✦',p.x,p.y+8)}
 const line=(a,b,c,d,color)=>{ctx.strokeStyle=color;ctx.lineWidth=14;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke()};line(65,440,115,490,'#75c9cf');line(335,440,285,490,'#75c9cf');line(110,495,191,state.left?459:518,state.left?'#fff5a6':'#efa44e');line(290,495,209,state.right?459:518,state.right?'#fff5a6':'#efa44e');
 rounded(48,541,304,35,9,'#fff7dc');ctx.font='bold 24px system-ui';ctx.fillStyle='#40234f';ctx.fillText(state.won?state.word:[...state.word].map((c,i)=>i===state.hole?'_':c).join(' '),200,567);
 if(state.ball){const b=state.ball;ctx.fillStyle='#fff9bf';ctx.beginPath();ctx.arc(b.x,b.y,12,0,Math.PI*2);ctx.fill();ctx.fillStyle='#35205c';ctx.font='bold 17px system-ui';ctx.fillText(state.target,b.x,b.y+6)}}
function animate(t){if(!dialog.open)return;step(state,last?(t-last)/1000:0);last=t;refresh();draw();frame=requestAnimationFrame(animate)}
button.onclick=()=>{previous=document.activeElement;reset(0);dialog.showModal();last=0;frame=requestAnimationFrame(animate);q('[data-launch]').focus()};q('[data-close]').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{cancelAnimationFrame(frame);state.left=state.right=false;previous?.focus()});picker.onchange=()=>reset(Number(picker.value));q('[data-launch]').onclick=()=>{launch(state);refresh()};q('[data-next]').onclick=()=>{if(state.won)reset((state.level+1)%TOTAL)};
for(const side of ['left','right']){const b=q('[data-'+side+']');b.addEventListener('pointerdown',e=>{e.preventDefault();state[side]=true;b.setPointerCapture(e.pointerId)});for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,()=>{state[side]=false})}
dialog.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();state[e.key==='ArrowLeft'?'left':'right']=true}if(e.code==='Space'&&e.target===canvas){e.preventDefault();launch(state)}});dialog.addEventListener('keyup',e=>{if(e.key==='ArrowLeft')state.left=false;if(e.key==='ArrowRight')state.right=false});window.addEventListener('blur',()=>{if(state)state.left=state.right=false});document.addEventListener('visibilitychange',()=>{last=0;if(state)state.left=state.right=false});
})();
