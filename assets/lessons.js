// Original bilingual exercises. No timers, points or penalties.
(()=>{
// A short, soft bleat, activated by an answer tap and respecting music mute.
let bleatAudio;
function meh(){
 if(!musicPreferred)return;
 const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
 try{
  bleatAudio=bleatAudio||new Audio();
  const play=()=>{if(!musicPreferred)return;const t=bleatAudio.currentTime,voice=bleatAudio.createOscillator(),volume=bleatAudio.createGain(),filter=bleatAudio.createBiquadFilter();
   voice.type='sawtooth';voice.frequency.setValueAtTime(210,t);voice.frequency.linearRampToValueAtTime(160,t+.16);voice.frequency.linearRampToValueAtTime(185,t+.28);voice.frequency.linearRampToValueAtTime(125,t+.55);
   filter.type='lowpass';filter.frequency.value=700;volume.gain.setValueAtTime(0,t);volume.gain.linearRampToValueAtTime(.045,t+.03);volume.gain.setValueAtTime(.035,t+.35);volume.gain.linearRampToValueAtTime(0,t+.6);
   voice.connect(filter);filter.connect(volume);volume.connect(bleatAudio.destination);voice.onended=()=>{voice.disconnect();filter.disconnect();volume.disconnect()};voice.start(t);voice.stop(t+.62)};
  if(bleatAudio.state==='suspended')void bleatAudio.resume().then(play).catch(()=>{});else play();
 }catch{}
}
const cards={
es:[
[
['Gramática · Plural','La letra es bonita. Las letras ___ bonitas.',['son','es'],'«Las letras» es plural: usamos «son».'],
['Traduce','¿Qué significa “hello”?',['hola','adiós'],'Es un saludo al llegar.'],
['Ordena','¿Qué frase está bien ordenada?',['Me llamo Don Olé.','Llamo Don Me Olé.'],'Primero «Me», después «llamo».'],
['Poesía','Ñ mira la luna,\nbrillante como ___.',['ninguna','pan'],'Busca una palabra que rime con «luna».'],
['Canción','🎵 Palmas, palmitas, vamos a jugar,\ncon Ñ las letras voy a ___.',['cantar','dormir'],'Busca la rima de «jugar».']
],
[
['Completa','Ayer Don Olé ___ al bar.',['entró','entrará'],'«Ayer» indica pasado.'],
['Traduce','“I am hungry” significa…',['Tengo hambre.','Tengo frío.'],'«Hungry» se refiere a las ganas de comer.'],
['Ordena','¿Qué frase tiene el orden más natural?',['Ñ me ayuda a aprender.','Ayuda a Ñ aprender me.'],'Ñ realiza la acción de ayudar.'],
['Poesía','Don Olé encontró una flor,\ny la cuidó con mucho ___.',['amor','reloj'],'Busca la rima de «flor».'],
['Canción','🎵 Ayer canté, hoy vuelvo a cantar,\nmañana también ___ a bailar.',['voy','fui'],'«Mañana» indica una acción futura.']
],
[
['Completa','Si tuviera una guitarra, ___ contigo.',['cantaría','cantaré'],'Una condición imaginaria pide el condicional.'],
['Expresión','«Echar una mano» significa…',['ayudar','despedirse'],'Ñ lo hace cuando Don Olé se atasca.'],
['Completa','Aunque ___ difícil, lo intentaré.',['sea','es'],'Aquí presentamos una dificultad posible, aún no confirmada.'],
['Poesía','«La noche borda estrellas en el mar». ¿Qué recurso aparece?',['Personificación','Onomatopeya'],'La noche realiza una acción humana: bordar.'],
['Canción','🎵 Ojalá que Ñ ___ a cantar,\nque aún quedan palabras por estrenar.',['venga','viene'],'«Ojalá que» expresa un deseo y se construye con subjuntivo.']
]
],
en:[
[
['Grammar · Plurals','The letter is lovely. The letters ___ lovely.',['are','is'],'Use “are” with the plural subject “the letters”.'],
['Translate','What does “hola” mean?',['hello','goodbye'],'It is a greeting when you arrive.'],
['Word order','Which sentence has the correct order?',['My name is Don Olé.','Name Don is my Olé.'],'Start with “My name”.'],
['Poetry','Ñ sees a star,\nshining from ___.',['afar','bread'],'Find a rhyme for “star”.'],
['Song','🎵 Clap your hands and sing today,\nÑ will help us learn and ___.',['play','sleep'],'Find a rhyme for “today”.']
],
[
['Complete','Yesterday Don Olé ___ into the bar.',['walked','walks'],'“Yesterday” calls for the past tense.'],
['Translate','“Tengo hambre” means…',['I am hungry.','I am cold.'],'“Hambre” is the feeling when you need food.'],
['Word order','Which sentence is correct?',['Ñ helps me learn.','Me learn helps Ñ.'],'Ñ is the subject; “helps” is the verb.'],
['Poetry','Don Olé sings in the light,\nÑ dances into the ___.',['night','chair'],'Find a rhyme for “light”.'],
['Song','🎵 Yesterday I sang with you,\ntomorrow I ___ sing something new.',['will','did'],'“Tomorrow” points to the future.']
],
[
['Complete','If I had a guitar, I ___ sing with you.',['would','will'],'An imagined condition uses “would” in the result.'],
['Expression','To “give someone a hand” means…',['to help them','to wave goodbye'],'Think of what Ñ does when Don Olé gets stuck.'],
['Complete','By the time Ñ arrived, Don Olé ___ the song.',['had finished','has finished'],'The song ended before another event in the past.'],
['Poetry','“The night stitches stars across the sea.” Which device is used?',['Personification','Onomatopoeia'],'The night performs a human action: stitching.'],
['Song','🎵 If only Ñ ___ here to stay,\nwe would sing our doubts away.',['were','is'],'“If only” introduces an imagined wish here.']
]
]
};
const style=document.createElement('style');style.textContent=`.lesson{width:min(560px,94vw);max-height:90dvh;overflow:auto;border:2px solid #dfb65d;border-radius:24px;padding:24px;background:linear-gradient(145deg,#fff8df,#f2eaff);color:#282047}.lesson::backdrop{background:#160c2bd9}.lesson h2{font:30px Georgia,serif;margin:12px 0}.lesson p{white-space:pre-line}.lesson-options{display:grid;gap:12px;margin:20px 0}.lesson .btn{min-height:48px;white-space:normal}.lesson-actions{display:flex;gap:12px;flex-wrap:wrap}.lesson label{display:block;margin:12px 0}.lesson #lessonFeedback{min-height:3em}.lesson-launch{margin:12px}.lesson-companion{display:flex;align-items:center;gap:12px}.lesson-companion img{width:76px;height:76px;object-fit:contain}.lesson select{max-width:100%}`;document.head.append(style);
// The welcome speech needs its own row, rather than a narrow overlay on a height-scaled image.
style.textContent+=`
.splash{justify-content:flex-start;padding:16px;gap:14px}
.splash .splash-scene{width:min(680px,100%);min-width:0;aspect-ratio:auto;display:flex;flex-direction:column;align-items:center;gap:10px;flex-shrink:0}
.splash .splash-art{width:100%;height:auto;max-height:26dvh;object-fit:contain}
.splash .splash-speech{position:static;inset:auto;width:100%;max-width:600px;margin:0;padding:12px 18px;font-size:18px!important;line-height:1.45;overflow-wrap:normal;word-break:normal;text-align:center}
.splash .splash-speech:after{display:none}
.splash .splash-card{width:min(990px,100%);min-width:0}
@media(max-width:600px){.splash{padding:10px}.splash .splash-speech{font-size:16px!important;padding:10px 14px}.splash .splash-card{grid-template-columns:minmax(0,1fr)}.splash .splash-languages{grid-column:1;grid-row:auto;justify-content:center}.splash .loading-route{grid-column:1;grid-row:auto}.splash .splash-card #loadingStatus,.splash .splash-card #playGame{grid-column:1;grid-row:auto;text-align:center;max-width:100%}.splash .splash-music{grid-column:1;grid-row:auto}}
`;
// Keep phrase words readable and easy to tap at every stage size.
style.textContent+=`
.arcade-stage #phraseMode{font-size:16px;padding:12px}
.arcade-stage #phraseMode h3{font-size:20px;line-height:1.3}
.arcade-stage #phraseMode .small,.arcade-stage #phraseMode .eyebrow{font-size:13px;line-height:1.45}
.arcade-stage #phraseMode .tokens{gap:8px;flex-wrap:wrap;align-content:flex-start}
.arcade-stage #phraseMode .word-orb,.arcade-stage #phraseMode .answer .btn{border-radius:10px;font-size:18px;line-height:1.35;font-weight:750;min-width:48px;min-height:48px;height:auto;padding:10px 14px;max-width:100%;overflow-wrap:anywhere;animation:none}
.arcade-stage #phraseMode .answer{padding:10px;min-height:68px;gap:8px;border-radius:12px;background:#fff5db}
.arcade-stage #phraseMode .answer .btn{color:#201746;background:#fffdf4;border:2px solid #b5944d}
.arcade-stage #phraseMode .phrase-slot{min-width:48px;width:auto;min-height:48px;height:auto;padding:8px;border-radius:10px;font-size:16px}
.arcade-stage #phraseMode .controls{gap:8px;flex-wrap:wrap;padding:8px 0}
.arcade-stage #phraseMode .controls .btn{font-size:16px;min-height:48px;padding:10px 12px}
@media(max-width:1000px){.arcade-stage #phraseMode{left:5%;width:90%;top:15%;height:80%;padding:12px}}
`;
const dialog=document.createElement('dialog');dialog.className='lesson';dialog.setAttribute('aria-labelledby','lessonTitle');dialog.innerHTML=`<div class="lesson-companion"><img id="lessonEnye" alt="Ñ"><strong id="lessonWelcome"></strong></div><h2 id="lessonTitle"></h2><label id="lessonLabel" for="lessonDifficulty"></label><select id="lessonDifficulty"><option value="0"></option><option value="1"></option><option value="2"></option></select><p id="lessonQuestion"></p><div class="lesson-options" id="lessonOptions"></div><p id="lessonFeedback" role="status" aria-live="polite"></p><div class="lesson-actions"><button class="btn" id="lessonHint"></button><button class="btn primary" id="lessonContinue"></button></div>`;document.body.append(dialog);
const el=id=>document.getElementById(id);
el('lessonEnye').src=el('enyeAvatar').src;
const launch=document.createElement('button');launch.className='btn lesson-launch';launch.textContent='🃏 Retos / Challenges';el('openLogbook').parentNode.append(launch);
let difficulty=0,card,pendingNext=null,returnFocus=null;
try{const value=Number(localStorage.getItem('wordsoflife-lesson-difficulty'));if(Number.isInteger(value)&&value>=0&&value<=2)difficulty=value}catch{}
const copy=()=>lang==='es'?{welcome:'Una pausa con Ñ · Sin prisa',label:'Dificultad de las tarjetas',tiers:['Básico','Intermedio','Avanzado'],hint:'💡 Pista de Ñ',skip:'Saltar y seguir',continue:'Seguir jugando',right:'¡Olé! Muy bien. ',wrong:'Prueba otra vez. ',intro:'Elige una respuesta. Puedes pedir una pista o seguir jugando.'}:{welcome:'A moment with Ñ · Take your time',label:'Card difficulty',tiers:['Basic','Intermediate','Advanced'],hint:'💡 Ask Ñ',skip:'Skip and continue',continue:'Keep playing',right:'Olé! Well done. ',wrong:'Try again. ',intro:'Choose an answer. Ask for a hint or continue playing.'};
function render(){
 const text=copy(),index=Math.floor((level-1)/3)%5;card=cards[lang][difficulty][index];
 el('lessonWelcome').textContent=text.welcome;el('lessonTitle').textContent=card[0];el('lessonLabel').textContent=text.label;el('lessonDifficulty').value=String(difficulty);
 [...el('lessonDifficulty').options].forEach((option,i)=>option.textContent=text.tiers[i]);el('lessonQuestion').textContent=card[1];el('lessonFeedback').textContent=text.intro;el('lessonHint').textContent=text.hint;el('lessonContinue').textContent=text.skip;
 el('lessonOptions').replaceChildren();
 const order=Math.random()<.5?[0,1]:[1,0];
 for(const index of order){const button=document.createElement('button');button.className='btn';button.textContent=card[2][index];button.onclick=()=>{el('lessonFeedback').textContent=(index===0?text.right:'¡Meeeh! '+text.wrong)+card[3];if(index!==0)meh();if(index===0){for(const option of el('lessonOptions').children)option.disabled=true;el('lessonContinue').textContent=text.continue}};el('lessonOptions').append(button)}
}
function open(next=null){if(dialog.open)return;pendingNext=next;returnFocus=document.activeElement;render();dialog.showModal();el('lessonDifficulty').focus()}
function finish(){dialog.close()}
dialog.addEventListener('close',()=>{const next=pendingNext;pendingNext=null;if(next)next();else if(returnFocus?.isConnected)returnFocus.focus()});
el('lessonContinue').onclick=finish;el('lessonHint').onclick=()=>el('lessonFeedback').textContent='Ñ: '+card[3];el('lessonDifficulty').onchange=()=>{difficulty=Number(el('lessonDifficulty').value);try{localStorage.setItem('wordsoflife-lesson-difficulty',String(difficulty))}catch{}render()};
launch.onclick=()=>open();
const check=el('check'),checkPhrase=check.onclick;
check.onclick=()=>{const attempt=!finished&&chosen.length===phraseParts.length;checkPhrase();if(attempt&&!finished){meh();el('message').textContent='¡Meeeh! '+el('message').textContent}};
const next=el('next'),advance=next.onclick;
next.onclick=()=>{if(finished&&level%3===0&&level<TOTAL_LEVELS)open(()=>advance());else advance()};
})();

// Load the optional regional pinball after the main game has initialised.
{const regionalPinball=document.createElement('script');regionalPinball.src='assets/andalucia-pinball.js';document.head.append(regionalPinball)}
