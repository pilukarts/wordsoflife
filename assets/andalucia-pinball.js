/* An optional, untimed 24-stage letter pinball. Units: canvas pixels and seconds. */
(()=>{
const words={es:['SOL','MAR','LUZ','OLÉ','SAL','PAN','LUNA','PATIO','FLOR','ARTE','OLIVO','PLAYA','BRISA','PLAZA','PALMAS','SIERRA','AZAHAR','CANCIÓN','GUITARRA','ACEITUNA','ALEGRÍA','AZULEJO','ALHAMBRA','ANDALUCÍA'],en:['SUN','SEA','SKY','ART','SALT','BREAD','MOON','PATIO','FLOWER','LIGHT','OLIVE','BEACH','BREEZE','SQUARE','CLAPS','HILLS','BLOSSOM','SONG','GUITAR','RHYTHM','JOYFUL','TILES','PALACE','ANDALUSIA']};
const TOTAL=24;
function create(level=0,language='es'){
 const word=words[language][level],hole=level%word.length;
 return {level,language,word,hole,target:word[hole],ball:null,won:false,left:false,right:false,launches:0,hits:0,accumulator:0,events:[],trail:[],bumpers:[{x:112,y:225,r:25},{x:285,y:245,r:28},...(level>=8?[{x:200,y:335,r:23}]:[]),...(level>=16?[{x:100,y:395,r:20}]:[])]};
}
function launch(s){if(s.ball||s.won)return;s.launches++;s.events.push('launch');s.ball={x:235,y:430,vx:-120+((s.launches-1)%7)*40,vy:-650,r:10};}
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
 if(Math.hypot(b.x-200,b.y-100)<catchRadius){s.won=true;s.events.push('win');s.ball=null;return}
 const bound=(coordinate,min,max,velocity)=>{if(b[coordinate]<min){b[coordinate]=min;b[velocity]=Math.abs(b[velocity])*.82}if(b[coordinate]>max){b[coordinate]=max;b[velocity]=-Math.abs(b[velocity])*.82}};
 bound('x',45,355,'vx');if(b.y<58){b.y=58;b.vy=Math.abs(b.vy)*.8}
 for(const p of s.bumpers){const dx=b.x-p.x,dy=b.y-p.y,d=Math.hypot(dx,dy),radius=p.r+b.r;if(d<radius){const nx=d?dx/d:0,ny=d?dy/d:-1;b.x=p.x+nx*(radius+.1);b.y=p.y+ny*(radius+.1);const v=b.vx*nx+b.vy*ny;if(v<0){b.vx-=2*v*nx;b.vy-=2*v*ny;b.vx+=nx*65;b.vy+=ny*65;s.hits++;p.flash=1;s.events.push('bumper')}}}
 segment(b,65,440,115,490,false);segment(b,335,440,285,490,false);
 segment(b,110,495,191,s.left?459:518,s.left);segment(b,290,495,209,s.right?459:518,s.right);
 const speed=Math.hypot(b.vx,b.vy);if(speed>850){b.vx*=850/speed;b.vy*=850/speed}
 if(b.y>590){s.ball=null;s.events.push('drain')}
}
function step(s,dt){for(const p of s.bumpers)p.flash=Math.max(0,(p.flash||0)-dt*3);if(s.events.length>20)s.events.splice(0,s.events.length-20);s.accumulator+=Math.min(.05,Math.max(0,dt));while(s.accumulator>=1/240){tick(s,1/240);s.accumulator-=1/240}}
const api={create,launch,step,TOTAL,words};if(typeof module!=='undefined'&&module.exports)module.exports=api;
if(typeof document==='undefined')return;
const style=document.createElement('style');style.textContent=`.pinball-dialog{width:min(580px,96vw);max-height:96dvh;overflow:auto;border:2px solid #ffda77;border-radius:22px;padding:16px;background:#24104c;color:#fff5dc}.pinball-dialog::backdrop{background:#10051bea}.pinball-top{display:flex;justify-content:space-between;align-items:center;gap:12px}.pinball-top h2{margin:0;font:24px Georgia,serif}.pinball-dialog canvas{width:min(100%,360px);height:auto;aspect-ratio:2/3;margin:auto;touch-action:none;border-radius:24px}.pinball-controls{display:flex;justify-content:center;gap:10px;flex-wrap:wrap}.pinball-dialog .btn{min-width:70px;min-height:50px;touch-action:none;user-select:none}.pinball-info{text-align:center;line-height:1.5;margin:10px 0}.pinball-picker{display:flex;align-items:center;justify-content:center;gap:10px;margin:10px}.pinball-launcher{position:fixed;right:12px;bottom:12px;z-index:8;min-height:48px;border:2px solid #ffda77;border-radius:24px;background:#422071;color:#fff4cd;padding:10px 16px;font-weight:750}@media(max-height:650px) and (min-width:650px){.pinball-dialog{width:min(900px,96vw);display:grid;grid-template-columns:1fr 1fr;gap:8px}.pinball-dialog:not([open]){display:none}.pinball-dialog canvas{grid-column:1;grid-row:2/6;max-height:70dvh;width:auto;max-width:100%}.pinball-top{grid-column:1/-1}.pinball-picker,.pinball-info,.pinball-controls{grid-column:2}}`;document.head.append(style);
style.textContent+=`
.pinball-dialog{width:min(960px,96vw);max-height:94dvh;margin:auto;box-sizing:border-box;padding:14px;scroll-padding:14px}
.pinball-dialog canvas{display:block;width:auto;height:min(65dvh,540px);max-width:100%;object-fit:contain;align-self:center}
.pinball-dialog .pinball-top{flex-wrap:wrap;position:sticky;top:0;z-index:2;background:#24104c;padding:4px 0}
.pinball-dialog .pinball-info{font-size:16px;color:#fff3d0}
.pinball-dialog .pinball-picker select{min-height:44px}
@media(min-width:650px){.pinball-dialog[open]{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(240px,1fr);gap:12px;align-content:start}.pinball-top{grid-column:1/-1}.pinball-dialog canvas{grid-column:1;grid-row:2/7}.pinball-picker,.pinball-info,.pinball-controls{grid-column:2;align-self:center}}
@media(max-width:649px){.pinball-dialog canvas{height:min(48dvh,440px)}.pinball-dialog .pinball-info{font-size:14px;margin:6px}.pinball-dialog .btn{min-width:60px}.pinball-dialog .pinball-top h2{font-size:20px}}
`;
const dialog=document.createElement('dialog');dialog.className='pinball-dialog';dialog.setAttribute('aria-labelledby','pinballTitle');dialog.innerHTML=`<div class="pinball-top"><h2 id="pinballTitle">Andalucía · Pinball</h2><button class="btn" data-sound></button><button class="btn" data-close>✕</button></div><div class="pinball-picker"><label for="pinballLevel"></label><select id="pinballLevel"></select></div><canvas width="400" height="600" tabindex="0"></canvas><p class="pinball-info" data-instructions></p><p class="pinball-info" data-status role="status" aria-live="polite"></p><div class="pinball-controls"><button class="btn" data-left>◀</button><button class="btn primary" data-launch></button><button class="btn" data-right>▶</button></div><div class="pinball-controls"><button class="btn" data-next></button></div>`;document.body.append(dialog);
const q=x=>dialog.querySelector(x),canvas=q('canvas'),ctx=canvas.getContext('2d'),picker=q('select'),button=document.createElement('button');button.className='pinball-launcher';button.textContent='☀ Andalucía · Pinball';document.body.append(button);
for(let i=0;i<TOTAL;i++){const option=document.createElement('option');option.value=i;option.textContent=i+1;picker.append(option)}
let state,frame=0,last=0,previous=null,announced='';
let audio,soundEnabled=typeof musicPreferred!=='undefined'&&musicPreferred;
const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
function sound(kind){if(!soundEnabled||document.hidden)return;try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;audio=audio||new Audio();if(audio.state!=='running'){void audio.resume().catch(()=>{});return}const t=audio.currentTime;
 const notes=kind==='win'?[523,659,784]:kind==='bumper'?[880]:kind==='flipper'?[140]:kind==='drain'?[220,130]:[240,480];
 notes.forEach((frequency,i)=>{const o=audio.createOscillator(),g=audio.createGain(),start=t+i*.09;o.type=kind==='flipper'?'triangle':'sine';o.frequency.setValueAtTime(frequency,start);o.frequency.exponentialRampToValueAtTime(frequency*(kind==='launch'?1.7:.75),start+.12);g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(.055,start+.008);g.gain.exponentialRampToValueAtTime(.001,start+.15);o.connect(g);g.connect(audio.destination);o.onended=()=>{o.disconnect();g.disconnect()};o.start(start);o.stop(start+.17)})}catch{}}
function language(){return typeof lang!=='undefined'&&lang==='en'?'en':'es'}
function reset(n){state=create(n,language());picker.value=String(n);announced='';refresh();draw()}
function refresh(){const en=state.language==='en';q('[data-sound]').textContent=(soundEnabled?'♫ ':'♪ ')+(en?'Sound':'Sonido');q('[data-sound]').setAttribute('aria-pressed',String(soundEnabled));q('label').textContent=en?'Stage':'Nivel';q('[data-close]').setAttribute('aria-label',en?'Close':'Cerrar');canvas.setAttribute('aria-label',en?'Letter pinball. Use the left and right buttons or arrow keys.':'Pinball de letras. Usa los botones izquierdo y derecho o las flechas.');q('[data-left]').setAttribute('aria-label',en?'Left flipper':'Palanca izquierda');q('[data-right]').setAttribute('aria-label',en?'Right flipper':'Palanca derecha');q('[data-instructions]').textContent=en?'Launch the letter and use both flippers to reach Ñ in the neck. No timer. Retry as often as you like.':'Lanza la letra y usa las palancas para llevarla hasta Ñ, en el cuello. Sin reloj. Puedes reintentar cuanto quieras.';q('[data-launch]').textContent=en?'Launch':'Lanzar';q('[data-launch]').disabled=!!state.ball||state.won;q('[data-next]').textContent=state.level===23?(en?'Play again':'Volver a empezar'):(en?'Next stage':'Siguiente nivel');q('[data-next]').disabled=!state.won;const text=state.won?(en?'Olé! Word completed: ':'¡Olé! Palabra completada: ')+state.word:state.ball?(en?'Keep the letter in play!':'¡Mantén la letra en juego!'):en?'Ready to launch.':'Todo listo para lanzar.';if(text!==announced){q('[data-status]').textContent=text;announced=text}}
function rounded(x,y,w,h,r,fill){ctx.fillStyle=fill;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
function draw(){ctx.clearRect(0,0,400,600);const bg=ctx.createLinearGradient(0,0,0,600);bg.addColorStop(0,'#19375e');bg.addColorStop(1,'#143d46');rounded(28,42,344,530,55,bg);ctx.strokeStyle='#8be3e0';ctx.lineWidth=4;ctx.stroke();ctx.font='bold 24px system-ui';ctx.textAlign='center';ctx.fillStyle='#ffe49c';ctx.fillText('ANDALUCÍA',200,30);
 // A tiled Andalusian courtyard: arches, a distant palace and orange trees.
 for(let y=165;y<440;y+=38)for(let x=52;x<350;x+=38){ctx.fillStyle=(x+y)%76?'#156179':'#16776e';ctx.fillRect(x,y,32,32);ctx.strokeStyle='#e9c77e44';ctx.lineWidth=1;ctx.strokeRect(x+3,y+3,26,26)}
 ctx.fillStyle='#d29b65';for(let i=0;i<6;i++){const x=65+i*47;ctx.fillRect(x,145,33,45);ctx.fillRect(x,137,8,12);ctx.fillRect(x+25,137,8,12)}
 ctx.fillStyle='#f9dfac';for(let i=0;i<4;i++){const x=65+i*77;ctx.beginPath();ctx.arc(x+20,310,24,Math.PI,0);ctx.lineTo(x+44,390);ctx.lineTo(x-4,390);ctx.closePath();ctx.fill();ctx.fillStyle='#174b61';ctx.beginPath();ctx.arc(x+20,311,17,Math.PI,0);ctx.lineTo(x+37,385);ctx.lineTo(x+3,385);ctx.closePath();ctx.fill();ctx.fillStyle='#f9dfac'}
 for(const x of [60,340]){ctx.fillStyle='#843f2e';ctx.fillRect(x-3,330,6,85);ctx.fillStyle='#1b8c56';ctx.beginPath();ctx.arc(x,315,29,0,Math.PI*2);ctx.fill();for(const [dx,dy] of [[-12,-5],[12,-8],[0,12]]){ctx.fillStyle='#ffac35';ctx.beginPath();ctx.arc(x+dx,315+dy,6,0,Math.PI*2);ctx.fill()}}
 ctx.fillStyle='#ffe484';ctx.beginPath();ctx.arc(200,100,Math.max(23,38-state.level*.5),0,Math.PI*2);ctx.fill();ctx.font='bold 28px Georgia';ctx.fillStyle='#48265e';ctx.fillText('Ñ',200,110);
 for(const [i,p] of state.bumpers.entries()){
  ctx.save();ctx.translate(p.x,p.y);if(p.flash&&!reduced){ctx.shadowColor='#fff3aa';ctx.shadowBlur=25;const pulse=1+p.flash*.12;ctx.scale(pulse,pulse)}
  ctx.fillStyle=['#edb45d','#e85e81','#6ad1c4','#eb8942'][i];ctx.strokeStyle='#fff0be';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,p.r,0,Math.PI*2);ctx.fill();ctx.stroke();
  if(i===0){ // Guitar body, neck, strings and sound hole, inside its collision bumper.
   ctx.fillStyle='#96461f';ctx.beginPath();ctx.ellipse(0,7,13,16,0,0,Math.PI*2);ctx.ellipse(0,-6,10,11,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#f2cd82';ctx.fillRect(-3,-24,6,25);ctx.fillStyle='#291520';ctx.beginPath();ctx.arc(0,0,5,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#ffe6a5';ctx.lineWidth=1;for(let k=-2;k<=2;k+=2){ctx.beginPath();ctx.moveTo(k,-22);ctx.lineTo(k,15);ctx.stroke()}
  }else if(i===1){ // A fan.
   ctx.fillStyle='#ffe8ac';ctx.beginPath();ctx.moveTo(0,15);ctx.arc(0,15,31,Math.PI*1.15,Math.PI*1.85);ctx.closePath();ctx.fill();ctx.strokeStyle='#a82b58';ctx.lineWidth=2;for(let j=0;j<7;j++){const a=Math.PI*(1.15+j*.7/6);ctx.beginPath();ctx.moveTo(0,15);ctx.lineTo(Math.cos(a)*30,15+Math.sin(a)*30);ctx.stroke()}
  }else{ctx.font='bold 25px Georgia';ctx.fillStyle='#183e57';ctx.fillText(i===2?'✦':'☀',0,9)}
  ctx.restore();
 }
 if(!reduced&&state.ball){state.trail.push({x:state.ball.x,y:state.ball.y});if(state.trail.length>10)state.trail.shift();state.trail.forEach((p,i)=>{ctx.fillStyle='rgba(255,224,132,'+(i/35)+')';ctx.beginPath();ctx.arc(p.x,p.y,2+i*.45,0,Math.PI*2);ctx.fill()})}else state.trail=[];
 const line=(a,b,c,d,color)=>{ctx.strokeStyle=color;ctx.lineWidth=14;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke()};line(65,440,115,490,'#75c9cf');line(335,440,285,490,'#75c9cf');line(110,495,191,state.left?459:518,state.left?'#fff5a6':'#efa44e');line(290,495,209,state.right?459:518,state.right?'#fff5a6':'#efa44e');
 rounded(48,541,304,35,9,'#fff7dc');ctx.font='bold 24px system-ui';ctx.fillStyle='#40234f';ctx.fillText(state.won?state.word:[...state.word].map((c,i)=>i===state.hole?'_':c).join(' '),200,567);
 if(state.ball){const b=state.ball;ctx.fillStyle='#fff9bf';ctx.beginPath();ctx.arc(b.x,b.y,12,0,Math.PI*2);ctx.fill();ctx.fillStyle='#35205c';ctx.font='bold 17px system-ui';ctx.fillText(state.target,b.x,b.y+6)}}
function animate(t){if(!dialog.open)return;step(state,last?(t-last)/1000:0);last=t;for(const event of state.events.splice(0))sound(event);refresh();draw();frame=requestAnimationFrame(animate)}
button.onclick=()=>{previous=document.activeElement;reset(0);dialog.showModal();last=0;frame=requestAnimationFrame(animate);q('[data-close]').focus({preventScroll:true});dialog.scrollTop=0};q('[data-close]').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{cancelAnimationFrame(frame);state.left=state.right=false;previous?.focus()});picker.onchange=()=>reset(Number(picker.value));q('[data-launch]').onclick=()=>{sound('launch');launch(state);state.events.length=0;refresh()};q('[data-sound]').onclick=()=>{soundEnabled=!soundEnabled;sound('bumper');refresh()};q('[data-next]').onclick=()=>{if(state.won)reset((state.level+1)%TOTAL)};
for(const side of ['left','right']){const b=q('[data-'+side+']');b.addEventListener('pointerdown',e=>{e.preventDefault();state[side]=true;sound('flipper');b.setPointerCapture(e.pointerId)});for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,()=>{state[side]=false})}
dialog.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();if(!e.repeat)sound('flipper');state[e.key==='ArrowLeft'?'left':'right']=true}if(e.code==='Space'&&e.target===canvas){e.preventDefault();launch(state)}});dialog.addEventListener('keyup',e=>{if(e.key==='ArrowLeft')state.left=false;if(e.key==='ArrowRight')state.right=false});window.addEventListener('blur',()=>{if(state)state.left=state.right=false});document.addEventListener('visibilitychange',()=>{last=0;if(state)state.left=state.right=false});
})();
