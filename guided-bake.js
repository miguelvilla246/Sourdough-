/* Sourdough Studio — original bilingual instructions, locally saved. */
(function(){
'use strict';
var KEY='sourdough-guided-bake-v1',state=null,ready=false;
var COPY={
en:{
eyebrow:'FROM INGREDIENTS TO LOAF',title:'Guided Bake',
intro:'Follow seven practical steps. Your recipe and checklist stay on this device.',
note:'Use times as guides, not proof of readiness. Starter strength, flour and temperature all affect timing.',
start:'Start guided bake',again:'Start a new bake',
confirm:'Start another guided bake? This replaces the current checklist, not your saved recipes or active fermentation.',
noRecipe:'Enter valid recipe amounts before starting.',saved:'Progress saved on this device.',
saveError:'Cannot save progress here. Check browser storage settings.',complete:'All seven stages complete! Save the result in your Baking Journal.',
done:'Mark complete',undo:'Undo',timer:'Open fermentation timer',journal:'Open baking journal',
current:'Current recipe preview',locked:'Recipe used for this bake',
changed:'Ingredient fields have changed. Your ongoing checklist still uses the recipe you started with.',
weights:'{F} g flour + {W} g water + {S} g starter + {L} g salt · {H}% hydration',
when:'Move on when',running:'Active fermentation: {N}/4 fold sets completed',
noTimer:'No active fermentation timer. Open Timer to start and save one.',
finished:'Bulk fermentation was finished; proceed when the dough is ready.',
steps:[
['Prepare your starter','Feed the starter ahead of mixing. Use it after it has risen reliably and shows signs of active fermentation. Its peak time varies with feeding and temperature.','The starter is visibly active and has risen predictably.'],
['Mix the dough','Weigh the flour, water, starter and salt from your recipe above. Mix flour, water and active starter until no dry spots remain, then incorporate the salt evenly. Rest briefly if the dough needs to hydrate.','All ingredients are incorporated and no dry flour or salt clumps remain.'],
['Build dough strength','During the beginning of bulk fermentation, gently stretch and fold or use coil folds, with rests between sets. The Timer suggests four 30-minute intervals; adjust the number and timing to your dough.','The dough is becoming smoother, more elastic and able to hold its shape.'],
['Bulk fermentation','Start your fermentation timer at the beginning of bulk. Note dough temperature, gas and the rise from its initial volume. The predicted window is only a guide; starter amount and dough formula affect timing.','The dough shows suitable rise and fermentation for its temperature and formula, not just elapsed time.'],
['Pre-shape and shape','Turn the dough out gently. Pre-shape to organize it without removing all gas. If the dough resists, allow a brief bench rest, then shape with surface tension.','The dough holds its shape with an intact surface and without excessive tearing.'],
['Final proof or cold retard','Place in a prepared basket or bowl. Allow a room-temperature final proof or refrigerate for a cold retard depending on your bake plan. Reassess the dough rather than using one fixed duration.','The dough is aerated and appears ready to bake.'],
['Score and bake','Preheat the oven and baking vessel thoroughly. Turn out the loaf, score it to guide expansion, then bake with steam or a suitable covered vessel. Uncover to finish browning and cool before slicing.','The loaf is fully baked, its crust is well browned, and you have noted anything to improve.']
]},
es:{
eyebrow:'DE LOS INGREDIENTES AL PAN',title:'Horneado guiado',
intro:'Sigue siete pasos prácticos. Tu receta y la lista quedan guardadas en este dispositivo.',
note:'Los tiempos son orientativos, no prueban que la masa esté lista. La fuerza de la masa madre, la harina y la temperatura afectan los tiempos.',
start:'Iniciar horneado guiado',again:'Empezar otra hornada',
confirm:'¿Iniciar otra hornada? Esto reemplaza la lista actual, no tus recetas guardadas ni la fermentación activa.',
noRecipe:'Introduce cantidades válidas en la receta antes de comenzar.',saved:'Progreso guardado en este dispositivo.',
saveError:'No es posible guardar el progreso. Revisa el almacenamiento del navegador.',
complete:'¡Completaste las siete etapas! Registra el resultado en el Diario de horneado.',
done:'Marcar completado',undo:'Desmarcar',timer:'Abrir temporizador',journal:'Abrir diario de horneado',
current:'Vista previa de tu receta',locked:'Receta usada para esta hornada',
changed:'Los ingredientes han cambiado. La lista actual sigue usando la receta con la que comenzaste.',
weights:'{F} g de harina + {W} g de agua + {S} g de masa madre + {L} g de sal · {H}% de hidratación',
when:'Avanza cuando',running:'Fermentación activa: {N}/4 series de pliegues realizadas',
noTimer:'No hay una fermentación activa. Abre Tiempo para iniciarla y guardarla.',
finished:'Terminó la sesión de fermentación; continúa cuando la masa esté lista.',
steps:[
['Preparar la masa madre','Alimenta la masa madre antes de mezclar. Úsala cuando haya subido de forma consistente y muestre actividad. El momento de mayor actividad depende de la alimentación y la temperatura.','La masa madre muestra actividad y ha subido de manera predecible.'],
['Mezclar la masa','Pesa la harina, el agua, la masa madre y la sal indicados arriba. Mezcla hasta que no quede harina seca e incorpora la sal uniformemente. Deja reposar un poco si la masa necesita hidratarse.','Todos los ingredientes están incorporados, sin harina seca ni grumos de sal.'],
['Desarrollar la fuerza de la masa','Al inicio de la fermentación, haz estiramientos y pliegues suaves o coil folds, dejando reposar entre series. El temporizador propone cuatro series a intervalos de 30 minutos; ajústalas a la masa.','La masa está más lisa, elástica y sostiene mejor su forma.'],
['Fermentación en masa','Inicia el temporizador al comenzar la fermentación. Observa la temperatura, el gas y la subida desde el volumen inicial. La ventana calculada es orientativa: la cantidad de masa madre y la fórmula afectan el tiempo.','La masa presenta una subida y fermentación adecuadas para su temperatura y fórmula, no solo por las horas transcurridas.'],
['Preformar y formar','Vuelca con cuidado la masa. Dale forma inicial sin expulsar todo el gas. Si la masa se resiste, déjala reposar brevemente y luego dale forma final con tensión superficial.','La masa mantiene su forma sin desgarrarse ni perder demasiado gas.'],
['Prueba final o fermentación en frío','Colócala en una cesta o bol preparado. Realiza la prueba final a temperatura ambiente o refrigera según tu plan. Evalúa la masa de nuevo en lugar de depender de una duración fija.','La masa está aireada y parece lista para hornear.'],
['Greñar y hornear','Precalienta bien el horno y el recipiente. Voltea el pan, haz cortes para dirigir la expansión y hornea con vapor o en recipiente tapado si corresponde. Destapa para dorar y enfría antes de cortar.','El pan se ha cocido por dentro, la corteza está bien dorada y has anotado mejoras.']
]}};
function tr(){return COPY[window.lang==='es'?'es':'en'];}
function el(id){return document.getElementById(id);}
function words(s,obj){return s.replace(/\{([A-Z])\}/g,function(m,k){return Object.prototype.hasOwnProperty.call(obj,k)?obj[k]:m;});}
function read(){
 try{var x=JSON.parse(localStorage.getItem(KEY)||'null');
  if(x&&x.version===1&&x.recipe&&Number.isFinite(x.recipe.flour)&&Number.isFinite(x.recipe.water)&&Number.isFinite(x.recipe.addedFlour)&&Number.isFinite(x.recipe.hydration)&&Number.isFinite(x.recipe.salt)&&Number.isFinite(x.recipe.starter)&&Array.isArray(x.done)&&x.done.length===7&&x.done.every(function(v){return typeof v==='boolean';}))return x;
 }catch(e){}
 return null;
}
function store(){
 try{if(state)localStorage.setItem(KEY,JSON.stringify(state));else localStorage.removeItem(KEY);return true;}
 catch(e){el('guidedFeedback').textContent=tr().saveError;return false;}
}
function currentRecipe(){
 if(typeof window.recipeText!=='string'||!window.recipeText)return null;
 var readValue=function(id){var n=Number(el(id).value);return el(id).value.trim()!==''&&Number.isFinite(n)?n:null;};
 var f=readValue('recipeFlour'),h=readValue('recipeHydration'),st=readValue('recipeStarter'),sh=readValue('recipeStarterHyd'),sa=readValue('recipeSalt');
 if([f,h,st,sh,sa].some(function(n){return n===null;})||f<100||f>10000||h<40||h>110||st<0||st>10000||sh<40||sh>200||sa<0||sa>5)return null;
 var sf=st/(1+sh/100),sw=st-sf;
 if(sf>f||sw>f*h/100)return null;
 return {flour:f,addedFlour:f-sf,water:f*h/100-sw,starter:st,starterHyd:sh,hydration:h,salt:f*sa/100,saltPct:sa};
}
function signature(r){return [r.flour,r.hydration,r.starter,r.starterHyd,r.saltPct].join('/');}
function format(n){return (Math.round(n*10)/10).toLocaleString(window.lang==='es'?'es-ES':'en-US',{maximumFractionDigits:1});}
function element(type,cls,txt){var node=document.createElement(type);if(cls)node.className=cls;if(txt!==undefined)node.textContent=txt;return node;}
function action(label,fn,cls){
 var b=element('button',cls,label);b.type='button';b.addEventListener('click',fn);return b;
}
function render(){
 if(!ready)return;
 var d=tr(),r=state?state.recipe:currentRecipe(),count=state?state.done.filter(Boolean).length:0;
 el('guidedEyebrow').textContent=d.eyebrow;
 el('guidedTitle').textContent=d.title;
 el('guidedIntro').textContent=d.intro;
 el('guidedNote').textContent=d.note;
 el('guidedStart').textContent=state?d.again:d.start;
 el('guidedCount').textContent=count+' / 7';
 el('guidedProgress').setAttribute('aria-valuenow',String(count));
 el('guidedProgressFill').style.width=(100*count/7)+'%';
 el('guidedStart').disabled=!state&&!r;
 if(r)el('guidedRecipe').textContent=(state?d.locked:d.current)+' · '+words(d.weights,{F:format(r.addedFlour),W:format(r.water),S:format(r.starter),L:format(r.salt),H:format(r.hydration)});
 else el('guidedRecipe').textContent=d.noRecipe;
 var fresh=currentRecipe();
 el('guidedFeedback').textContent=state&&fresh&&signature(state.recipe)!==signature(fresh)?d.changed:count===7?d.complete:state?d.saved:'';
 var container=el('guidedSteps');container.replaceChildren();
 d.steps.forEach(function(step,i){
  var checked=!!(state&&state.done[i]);
  var section=element('section','guided-step'+(checked?' done':''));
  var header=element('div','guided-step-header');
  var index=element('span','guided-number',checked?'✓':String(i+1));
  var body=element('div','guided-step-text');
  body.appendChild(element('h4','',step[0]));
  body.appendChild(element('p','',step[1]));
  body.appendChild(element('p','guided-checkpoint',d.when+': '+step[2]));
  var buttons=element('div','guided-step-actions');
  if(state){
   var toggle=action(checked?d.undo:d.done,function(){toggleStep(i)},'guided-check');
   toggle.setAttribute('aria-pressed',String(checked));buttons.appendChild(toggle);
  }
  if(i===2||i===3){
   buttons.appendChild(action(d.timer,function(){window.switchTab(0)},'guided-link'));
   if(state){
    var status=window.activeFermentation?words(d.running,{N:window.activeFermentation.folds.filter(Boolean).length}):(state.finishedFermentation?d.finished:d.noTimer);
    body.appendChild(element('p','guided-timer-status',status));
   }
  }
  if(i===6)buttons.appendChild(action(d.journal,function(){window.switchTab(6)},'guided-link'));
  body.appendChild(buttons);
  header.appendChild(index);header.appendChild(body);section.appendChild(header);container.appendChild(section);
 });
}
function begin(){
 var recipe=currentRecipe(),d=tr();
 if(!recipe){el('guidedFeedback').textContent=d.noRecipe;return;}
 if(state&&!window.confirm(d.confirm))return;
 state={version:1,startedAt:Date.now(),recipe:recipe,done:[false,false,false,false,false,false,false],finishedFermentation:false};
 store();render();
}
function toggleStep(i){if(!state)return;state.done[i]=!state.done[i];store();render();}
function finishStage(){
 if(!state)return;
 state.finishedFermentation=true;state.done[3]=true;store();render();
}
var ready=false;
function setup(){
 state=read();
 ready=true;
 el('guidedStart').addEventListener('click',begin);
 ['recipeFlour','recipeHydration','recipeStarter','recipeStarterHyd','recipeSalt'].forEach(function(id){
  el(id).addEventListener('input',render);
 });
 // The existing app's language buttons, timer and completed-session flow remain authoritative.
 ['btnEN','btnES'].forEach(function(id){el(id).addEventListener('click',render);});
 var finish=window.finishFermentation;
 if(typeof finish==='function')window.finishFermentation=function(){
  var wasRunning=!!window.activeFermentation;
  finish.apply(this,arguments);
  if(wasRunning&&!window.activeFermentation)finishStage();
 };
 var clock=window.updateFermentationClock;
 if(typeof clock==='function')window.updateFermentationClock=function(){
  clock.apply(this,arguments);
  render();
 };
 ['calculate','toggleFold','discardFermentation'].forEach(function(name){
  var original=window[name];
  if(typeof original==='function')window[name]=function(){
   var result=original.apply(this,arguments);
   render();
   return result;
  };
 });
 window.addEventListener('focus',render);
 document.addEventListener('visibilitychange',function(){if(!document.hidden)render();});
 render();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);
else setup();
})();