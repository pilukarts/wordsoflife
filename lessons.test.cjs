const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const elements=new Map();
function element(){return {children:[],options:[{},{},{}],value:'0',textContent:'',className:'',isConnected:true,focus(){},setAttribute(){},append(x){this.children.push(x)},replaceChildren(){this.children=[]},addEventListener(type,fn){this[type]=fn},showModal(){this.open=true},close(){this.open=false;this.closeEvent?.()},parentNode:{append(x){elements.set('launch',x)}}}}
for(const id of ['enyeAvatar','openLogbook','next','check'])elements.set(id,element());
let advances=0;elements.get('next').onclick=()=>advances++;elements.get('check').onclick=()=>{};
const storage={};
const context={document:{createElement(){const e=element();Object.defineProperty(e,'innerHTML',{set(){for(const id of ['lessonEnye','lessonWelcome','lessonTitle','lessonLabel','lessonDifficulty','lessonQuestion','lessonOptions','lessonFeedback','lessonHint','lessonContinue'])elements.set(id,element())}});const listen=e.addEventListener;e.addEventListener=(t,fn)=>t==='close'?e.closeEvent=fn:listen(t,fn);if(!context.dialog)context.dialog=e;return e},getElementById:id=>elements.get(id),head:{append(){}},body:{append(e){context.dialog=e}},activeElement:elements.get('next')},localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v},lang:'es',level:3,finished:true,TOTAL_LEVELS:200,musicPreferred:false,Math};
vm.createContext(context);vm.runInContext(fs.readFileSync('assets/lessons.js','utf8'),context);
const get=id=>elements.get(id);
for(const lang of ['es','en'])for(let tier=0;tier<3;tier++)for(let i=0;i<5;i++){
 context.lang=lang;context.level=3+i*3;get('next').onclick();assert.equal(context.dialog.open,true);
 get('lessonDifficulty').value=String(tier);get('lessonDifficulty').onchange();assert.equal(storage['wordsoflife-lesson-difficulty'],String(tier));assert.ok(get('lessonQuestion').textContent);assert.equal(get('lessonOptions').children.length,2);
 get('lessonHint').onclick();assert.match(get('lessonFeedback').textContent,/Ñ:/);
 for(const answer of get('lessonOptions').children){answer.onclick();if(get('lessonOptions').children.every(x=>x.disabled))break}
 assert.ok(get('lessonOptions').children.every(x=>x.disabled));get('lessonContinue').onclick();assert.equal(context.dialog.open,false);
}
assert.equal(advances,30);context.level=2;get('next').onclick();assert.equal(advances,31);get('launch').onclick();context.dialog.close();assert.equal(advances,31);
console.log('PASS: 30 bilingual cards, three difficulties, hints, answers, continuation and manual access.');
