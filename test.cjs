const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const elements=new Map();const drawing=new Proxy({}, {get:()=>()=>{}});
function element(){return {value:'',textContent:'',disabled:false,classList:{add(){},remove(){},toggle(){}},children:[],setAttribute(){},replaceChildren(){this.children=[]},append(x){this.children.push(x)},addEventListener(){},getContext(){return drawing}}}
const pending=[];let storage={};let blocked=false;
const context=vm.createContext({document:{documentElement:{},getElementById(id){if(!elements.has(id))elements.set(id,element());return elements.get(id)},createElement:element},localStorage:{getItem:k=>storage[k],setItem(k,v){if(blocked)throw Error('blocked');storage[k]=v}},performance:{now:()=>0},requestAnimationFrame:fn=>pending.push(fn),setTimeout:fn=>{pending.push(fn);return 1},clearTimeout:()=>{pending.length=0},console});
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],context);
const run=code=>vm.runInContext(code,context);
let now=0;function drain(){let steps=0;while(pending.length){assert.ok(steps++<2000,'Animation must settle');pending.shift()(now+=16)}}
for(const language of ['es','en']){
 run(`lang='${language}';translate();`);
 for(let n=1;n<=20;n++){
  run(`start(${n})`);
  if(n%5===0){run('chosen=phraseParts.map((_,i)=>i);renderPhrase();');elements.get('check').onclick();}
  else for(let r=0;r<3;r++){run('selected=word[hole];shoot()');drain();assert.equal(run('solved'),true);assert.equal(run('locked'),true);assert.equal(run('shot'),null);elements.get('continueWord').onclick()}
  assert.equal(run('finished'),true,`${language} level ${n} completes`);
  assert.ok(run(`progress()[${n}].score`)>0);
 }
 assert.equal(Object.keys(JSON.parse(storage['wordsoflife-v1'])[language]).length,20);
}
run("lang='es';start(1);selected='Z';shoot()");drain();assert.equal(run('round'),0);assert.equal(run('locked'),false);assert.equal(run('mistakes'),1);assert.equal(run('landed.letter'),'Z');
run('start(5);chosen=phraseParts.map((_,i)=>i).reverse();renderPhrase()');elements.get('check').onclick();assert.equal(run('finished'),false);assert.equal(run('mistakes'),1);
run('start(1);selected=word[hole];shoot();start(2)');drain();assert.equal(run('level'),2);assert.equal(run('round'),0);
blocked=true;run('save()');assert.ok(elements.get('storageNotice').textContent);
console.log('PASS: 40 levels, word trajectories, sentences, per-language persistence, wrong answers, navigation during flight, unavailable storage.');

for(const n of [1,2,3]) {
 run(`start(${n})`);
 const result=run(`(()=>{const wall=vesselWidth(250);const b={x:240+wall.width-22,y:250,vx:400,vy:-10};moveBubble(b,.025);return {inside:b.x<=240+vesselWidth(b.y).width-21,vx:b.vx}})()`);
 assert.equal(result.inside,true);assert.ok(result.vx<0);
 run('selected=word[hole];angle=-.18;shoot()');drain();assert.equal(run('shot'),null);
}
run('start(3)');const bounce=run('(()=>{const b={x:125,y:330,vx:0,vy:-440};moveBubble(b,.025);return b.vy})()');assert.ok(bounce>0);
console.log('PASS: three bottle shapes, wall reflections, platform rebound, and angled shots settle.');
