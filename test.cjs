const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const elements=new Map();const drawing=new Proxy({}, {get:(_,key)=>key==='createRadialGradient'||key==='createLinearGradient'?()=>({addColorStop(){}}):()=>{}});
function element(){return {value:'',textContent:'',disabled:false,classList:{values:new Set(),add(x){this.values.add(x)},remove(x){this.values.delete(x)},toggle(x){this.values.has(x)?this.values.delete(x):this.values.add(x)},contains(x){return this.values.has(x)}},children:[],setAttribute(){},replaceChildren(){this.children=[]},append(x){this.children.push(x)},addEventListener(){},getContext(){return drawing}}}
const pending=[];let storage={};let blocked=false;
const context=vm.createContext({document:{documentElement:{},getElementById(id){if(!elements.has(id))elements.set(id,element());return elements.get(id)},createElement:element},localStorage:{getItem:k=>storage[k],setItem(k,v){if(blocked)throw Error('blocked');storage[k]=v}},performance:{now:()=>0},requestAnimationFrame:fn=>pending.push(fn),setTimeout:fn=>{pending.push(fn);return 1},clearTimeout:()=>{pending.length=0},console});
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],context);
const run=code=>vm.runInContext(code,context);
// The canvas renderer ran at startup; simulate physics without redrawing each test frame.
run('draw=()=>{}');
let now=0;function drain(){let steps=0;while(pending.length){assert.ok(steps++<2000,'Animation must settle');pending.shift()(now+=25)}}
for(const language of ['es','en']){
 run(`lang='${language}';translate();`);
 for(let n=1;n<=20;n++){
  run(`start(${n})`);
  if(n%5===0){run('chosen=phraseParts.map((_,i)=>i);renderPhrase();');elements.get('check').onclick();}
  else {
   let retained=8;
   for(let r=0;r<3;r++){
    let attempts=0;
    while(!run('solved')){
     assert.ok(attempts++<5,'Matching letter must arrive within five draws');
     const before=run('balls.length');run('shoot()');drain();
     if(run('solved'))assert.equal(run('balls.length'),before,'Matching ball transfers to rack');
     else {retained++;assert.equal(run('balls.length'),before+1,'Other letters stay in bottle');assert.equal(run('round'),r);}
     assert.equal(run('balls.every(b=>Number.isFinite(b.x)&&Number.isFinite(b.y)&&b.y>=68&&b.y<=414)'),true);
     assert.equal(run('balls.every((a,i)=>balls.slice(i+1).every(b=>marbleDistance(a,b)>=2*BALL_RADIUS-.25))'),true,'Rendered marbles must not overlap after a shot: '+run('JSON.stringify({level,round,balls:balls.map(b=>({x:b.x,y:b.y})),gap:Math.min(...balls.flatMap((a,i)=>balls.slice(i+1).map(b=>marbleDistance(a,b))))})'));
     assert.equal(run('balls.every(b=>marbleDistance(b,{x:240,y:404})>=BALL_RADIUS+LAUNCH_RADIUS-.25)'),true,'Resting marbles cannot cover the launch socket');
    }
    assert.equal(run('balls.length'),retained,'Pile survives between words');
    assert.equal(run('locked'),true);assert.equal(run('shot'),null);
    assert.equal(elements.get('wordRack').children.length,run('word.length'));
    elements.get('continueWord').onclick();
   }
  }
  assert.equal(run('finished'),true,`${language} level ${n} completes`);
  assert.ok(run(`progress()[${n}].score`)>0);
 }
 assert.equal(Object.keys(JSON.parse(storage['wordsoflife-v1'])[language]).length,20);
}
run("lang='es';start(1);drawBag=['Z',word[hole]];shoot()");drain();assert.equal(run('round'),0);assert.equal(run('locked'),false);assert.equal(run('balls.length'),9);assert.equal(run('landed.letter'),'Z');
run('shoot()');drain();assert.equal(run('solved'),true);assert.equal(run('balls.length'),9);
run('start(5);chosen=phraseParts.map((_,i)=>i).reverse();renderPhrase()');elements.get('check').onclick();assert.equal(run('finished'),false);
run('start(1);shoot();start(2)');drain();assert.equal(run('level'),2);assert.equal(run('round'),0);assert.equal(run('balls.length'),8);
blocked=true;run('save()');assert.ok(elements.get('storageNotice').textContent);
for(const n of [1,2,3]){
 run(`start(${n})`);
 assert.equal(run('(()=>{const wall=vesselWidth(250);const b={x:240+wall.width-22,y:250,vx:400,vy:-10};moveBubble(b,.025);return b.x<=240+vesselWidth(b.y).width-21&&b.vx<0})()'),true);
}
run('start(3)');assert.ok(run('(()=>{const b={x:125,y:330,vx:0,vy:-440};moveBubble(b,.025);return b.vy})()')>0);
console.log('PASS: 40 levels; random draws, persistent piles, matching-letter transfer, rack compartments, bounded physics, platforms, language-specific progress and navigation.');

run('start(1)');assert.equal(run('bottleFloor(240)'),362);assert.equal(run('bottleFloor(100)'),414);assert.equal(run('balls.every(b=>Math.abs(b.x-240)>=45)'),true);run('stepPile(.025)');assert.equal(run('balls.every(b=>b.y<=bottleFloor(b.x))'),true);console.log('PASS: raised bottle bottom, clear central cradle and side piles.');

for(const language of ['es','en']){
 run(`lang='${language}';start(20)`);
 assert.equal(run('phrasePool.length-phraseParts.length'),4);
 const order=run('phraseOrder.join()');
 run('chosen=[phraseParts.length];renderPhrase()');
 assert.equal(run('phraseOrder.join()'),order,'Pool stays in place');
 elements.get('phraseHint').onclick();
 assert.equal(run('phrasePool[chosen[0]]'),run('phraseParts[0]'));
 assert.equal(run('mistakes'),1);
 run('chosen=phraseParts.map((_,i)=>i).reverse();renderPhrase()');
 elements.get('phraseHint').onclick();
 assert.equal(run('phrasePool[chosen[0]]'),run('phraseParts[0]'));
 // Identical words can exchange tokens without changing the sentence.
 run('chosen=phraseParts.map((_,i)=>i);for(let i=0;i<phraseParts.length;i++){let j=phraseParts.findIndex((w,k)=>k>i&&w===phraseParts[i]);if(j>=0){[chosen[i],chosen[j]]=[chosen[j],chosen[i]];break}};renderPhrase()');
 elements.get('check').onclick();assert.equal(run('finished'),true);
 assert.equal(run('score'),180);
 assert.ok(elements.get('completeText').children.some(c=>c.href&&c.href.startsWith('https://')));
 run('start(15);chosen=phraseParts.map((_,i)=>i);chosen[0]=phraseParts.length;renderPhrase()');
 elements.get('check').onclick();assert.equal(run('finished'),false,'Distractor cannot replace correct word');
}
console.log('PASS: literary citations, distractors, stable word pool, hints, duplicate words and hint scoring in both languages.');

// The illustrated controls must drive the real game, rather than a static cover.
run("$('levelPicker')");const picker=elements.get('levelPicker');
picker.showModal=()=>{picker.open=true};picker.close=()=>{picker.open=false};
elements.get('openLevels').onclick();assert.equal(picker.open,true);
elements.get('closeLevels').onclick();assert.equal(picker.open,false);
for(const language of ['es','en']){
 elements.get(language==='es'?'stageEs':'stageEn').onclick();
 assert.equal(run('lang'),language);assert.equal(run('level'),1);
 run('saved[lang]={};start(1);score=100;renderLetters()');
 assert.equal(Number(elements.get('stageScore').textContent),100,'Live score appears in header');
 run('score=300;complete()');
 assert.equal(Number(elements.get('stageScore').textContent),300,'Completed score is not counted twice');
 run('start(199)');assert.equal(run('word.length>0'),true);
 run('start(200);chosen=phraseParts.map((_,i)=>i);renderPhrase()');
 elements.get('check').onclick();assert.equal(run('finished'),true);
}
run('start(1);solved=true;renderLetters()');
assert.equal(elements.get('shoot').disabled,true,'Use Next word after a successful shot');
console.log('PASS: illustrated language controls, level picker, live score, final chapter and solved-word launch state.');

assert.equal(run('entranceProgress(0,true)'),0);
assert.equal(run('entranceProgress(7000,true)'),50,'Cached assets still get a visible entrance');
assert.ok(run('entranceProgress(13999,true)')<100,'Play must wait for the full entrance');
assert.equal(run('entranceProgress(14000,true)'),100);
assert.equal(run('entranceProgress(20000,false)'),94,'Animation cannot finish before assets settle');
assert.equal(run('entranceProgress(20000,true)'),100,'A late image can release the ready state');
assert.equal(run('entranceProgress(-1,true)'),0);
console.log('PASS: connection-aware flamenco entrance, cached assets, late images and elapsed-time clamping.');
assert.equal(run("entranceDuration({effectiveType:'2g'})"),18000);
assert.equal(run("entranceDuration({effectiveType:'3g'})"),16000);
assert.equal(run("entranceDuration({effectiveType:'4g'})"),14000);
assert.equal(run('entranceProgress(14000,true,18000)<100'),true);
assert.ok(html.includes('id="marbleAtlas"'),'Volumetric glass atlas is part of the offline game');
const secondTrack=html.match(/<audio id="musicTrackB"[^>]+src="data:audio\/mpeg;base64,([^"\s]+)/);
assert.deepEqual(Buffer.from(secondTrack[1],'base64'),fs.readFileSync('assets/bright-question-answer.mp3'),'Keep the second supplied song intact');

const embeddedAudio=html.match(/data:audio\/mpeg;base64,([^"\s]+)/);
assert.ok(embeddedAudio,'Music is embedded for offline play');
assert.deepEqual(Buffer.from(embeddedAudio[1],'base64'),fs.readFileSync('assets/donde-esta-mi-guitarra.mp3'),'Keep the supplied MP3 intact');
const audioElement=elements.get('gameMusic');
let playCalls=0;
audioElement.paused=true;audioElement.ended=false;
audioElement.play=()=>{playCalls++;audioElement.paused=false;return Promise.resolve()};
audioElement.pause=()=>{audioElement.paused=true};
(async()=>{
 assert.equal(playCalls,0,'Music must not start before a user action');
 run("lang='es';renderMusic()");
 assert.match(elements.get('splashMusic').textContent,/Activar música/);
 await run('toggleMusic()');
 assert.equal(playCalls,1);assert.equal(audioElement.paused,false);
 assert.equal(run('saved.music'),true);
 assert.match(elements.get('splashMusic').textContent,/Silenciar música/);
 run('toggleMusic()');
 assert.equal(audioElement.paused,true);assert.equal(run('musicPreferred'),false);
 assert.equal(run('saved.music'),false);
 audioElement.play=()=>Promise.reject(Error('Playback blocked'));
 await run('startMusic()');
 assert.equal(run('musicBusy'),false);assert.ok(elements.get('musicNotice').textContent);
 assert.equal(audioElement.paused,true);
 let settlePlay;
 audioElement.play=()=>new Promise(resolve=>{settlePlay=resolve});
 const pendingPlay=run('startMusic()');
 run('pauseMusic()');settlePlay();await pendingPlay;
 assert.equal(run('musicPreferred'),false,'A pending play cannot undo a later mute');
 assert.equal(audioElement.paused,true);
 run("lang='en';renderMusic()");
 assert.match(elements.get('splashMusic').textContent,/Play music/);
 audioElement.play=()=>{audioElement.paused=false;return Promise.resolve()};
 run('currentTrack=0');await run('advanceMusic()');assert.equal(run('currentTrack'),1);assert.match(elements.get('musicCredit').textContent,/Bright Question Answer/);
 await run('advanceMusic()');assert.equal(run('currentTrack'),0);assert.match(elements.get('musicCredit').textContent,/Guitarra/);
 console.log('PASS: original MP3 preservation, user-activated music, mute preference, playback errors, rapid toggles and alternating songs.');
})().catch(error=>{console.error(error);process.exitCode=1});
