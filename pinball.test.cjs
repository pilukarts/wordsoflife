const assert=require('node:assert/strict');const {create,launch,step,TOTAL,words}=require('./assets/andalucia-pinball.js');
for(const language of ['es','en'])for(let level=0;level<TOTAL;level++){
 const s=create(level,language);assert.equal(s.word,words[language][level]);assert.ok(s.target);launch(s);const ball=s.ball;launch(s);assert.equal(s.ball,ball);
 for(let frame=0;frame<60*20&&s.ball;frame++){s.left=frame%35<18;s.right=frame%43<21;step(s,1/60);if(s.ball){assert.ok([s.ball.x,s.ball.y,s.ball.vx,s.ball.vy].every(Number.isFinite));assert.ok(s.ball.x>=45&&s.ball.x<=355)}}
 s.won=false;s.ball={x:200,y:100,vx:0,vy:0,r:10};step(s,1/60);assert.ok(s.won);assert.equal(s.ball,null);launch(s);assert.equal(s.ball,null);
 const retry=create(level,language);retry.ball={x:200,y:589,vx:0,vy:500,r:10};step(retry,1/60);assert.equal(retry.ball,null);launch(retry);assert.ok(retry.ball);
}
console.log('PASS: 48 bilingual stages, finite bounded physics, collection, retry and launch guards.');

for(let level=0;level<TOTAL;level++){const s=create(level);for(let attempt=0;attempt<50&&!s.won;attempt++){launch(s);for(let frame=0;frame<3000&&s.ball;frame++){s.left=frame%53<38;s.right=frame%41<29;step(s,1/60)}}assert.ok(s.won,'Stage '+(level+1)+' must be reachable with flipper input')}
console.log('PASS: all 24 stages completed with simulated flipper input.');
const impact=create(0);impact.ball={x:77,y:225,vx:200,vy:0,r:10};step(impact,1/60);assert.ok(impact.events.includes('bumper'));assert.ok(impact.bumpers[0].flash>0);step(impact,.05);assert.ok(impact.events.length<=20);
const shot=create(0);launch(shot);assert.ok(shot.events.includes('launch'));shot.ball={x:200,y:100,vx:0,vy:0,r:10};step(shot,1/60);assert.ok(shot.events.includes('win'));
console.log('PASS: collision lights and audio events, launch and collection feedback.');
