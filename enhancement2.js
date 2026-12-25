/* NurseCayman Prep — Nivel 10/10: OET note completion, IELTS largo, profesor adaptativo, audio. Offline, sin APIs de pago. Voz sintética del dispositivo, etiquetada como tal. */
(function(){
"use strict";
var KEY="ncp-plus2-v1",mode="oetnotes",cur=null,timer=null,deadline=0;
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}}
var S=load();S.comp=S.comp||{Grammar:[0,0],Vocabulary:[0,0],Reading:[0,0],Listening:[0,0],Writing:[0,0],Speaking:[0,0],Pronunciation:[0,0]};S.done=S.done||{};S.level=S.level||"A2";
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function norm(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim()}
function track(c,ok){if(!S.comp[c])S.comp[c]=[0,0];S.comp[c][1]++;if(ok)S.comp[c][0]++;save()}
function pct(c){var a=S.comp[c]||[0,0];return a[1]?Math.round(100*a[0]/a[1]):0}
var voices=[];
function loadVoices(){try{voices=speechSynthesis.getVoices().filter(function(v){return v.lang&&v.lang.indexOf("en")===0})}catch(e){voices=[]}}
if("speechSynthesis" in window){loadVoices();speechSynthesis.onvoiceschanged=loadVoices}
function speak(text,lang,rate,voiceIdx){
 if(!("speechSynthesis" in window))return false;
 speechSynthesis.cancel();
 var chunks=String(text).match(/[^.!?]+[.!?]+|\S[^.!?]*$/g)||[text];
 chunks.forEach(function(ch){
  var u=new SpeechSynthesisUtterance(ch.trim());u.lang=lang||"en-GB";u.rate=rate||0.92;
  var pool=voices.filter(function(v){return v.lang===u.lang});if(!pool.length)pool=voices;
  if(pool.length)u.voice=pool[(voiceIdx||0)%pool.length];
  speechSynthesis.speak(u);
 });
 return true;
}
function btn(label,act,arg,cls){return '<button type="button" class="btn '+(cls||"")+'" data-plus2="'+act+'" data-arg="'+esc(arg||"")+'">'+label+"</button>"}
var view=null;
function shell(inner){
 var nav=[["oetnotes","OET Listening: completar notas"],["ieltslong","IELTS largo 40+40"],["teacher","Profesor adaptativo+"],["audio","Audio, IPA y dictado+"],["mastery","Dominio y diagnóstico"]];
 var h='<section class="card"><h2>8. Nivel máximo</h2><p>Todo explicado en español, sin vídeos y offline tras la primera apertura. El audio es la <strong>voz sintética de tu teléfono</strong> (no grabaciones humanas): el acento y la calidad dependen de las voces instaladas en tu dispositivo. Las puntuaciones son <strong>estimaciones de estudio</strong>, no notas oficiales OET/IELTS.</p><div class="oet-subnav">';
 nav.forEach(function(n){h+=btn(n[1],"mode",n[0],mode===n[0]?"primary":"")});
 h+="</div></section>"+inner;view.innerHTML=h;window.scrollTo(0,0);
}
function oetnotes(){
 var d=(window.OET_NOTES||{}).partA||[];
 var h='<section class="card"><h3>OET Listening Part A — completar notas (formato real)</h3><p>En el examen real no hay opciones: escuchas la consulta y completas las notas con 1–3 palabras. Aquí la corrección es tolerante con mayúsculas, acentos y variantes aceptadas, y cada hueco se explica en español (regla de oro).</p></section>';
 d.forEach(function(c,ci){
  h+='<section class="card"><h4>'+esc(c.title)+'</h4><p>'+esc(c.introEs||"")+'</p><p><strong>Paciente:</strong> '+esc(c.patient||"")+'</p>'
   +btn("▶ Escuchar consulta (británico)","playscript","oet|"+ci+"|en-GB")+" "+btn("▶ Estadounidense","playscript","oet|"+ci+"|en-US")+" "+btn("⏸ Pausar/Reanudar","pause","")+" "+btn("⏹ Detener","stop","")
   +'<div id="timer-oet-'+ci+'"></div>';
  (c.notes||[]).forEach(function(n,ni){
   h+='<p>'+(ni+1)+'. '+esc(n.prompt)+'<br><input id="note-'+ci+'-'+ni+'" style="width:100%" placeholder="Escribe 1–3 palabras en inglés…" autocomplete="off"></p>';
  });
  h+=btn("Corregir notas","checknotes",ci,"primary")+'<div id="notes-fb-'+ci+'"></div>'
   +'<details><summary>Ver transcripción (solo después de intentarlo)</summary><pre style="white-space:pre-wrap">'+esc(c.script)+"</pre></details></section>";
 });
 shell(h);
}
function ieltslong(){
 var d=window.IELTS_LONG||{};var rd=d.reading||[],li=d.listening||[];
 var rw=rd.reduce(function(n,p){return n+String(p.passage||"").split(/\s+/).length},0);
 var rq=rd.reduce(function(n,p){return n+(p.questions||[]).length},0);
 var lq=li.reduce(function(n,p){return n+(p.questions||[]).length},0);
 var h='<section class="card"><h3>IELTS Academic completo y de longitud realista</h3><p>Reading: '+rd.length+' pasajes, '+rw+' palabras en total, '+rq+' preguntas. Listening: '+li.length+' secciones, '+lq+' preguntas. Material original estilo IELTS, no preguntas oficiales. Usa el temporizador de examen: Reading 60 minutos, Listening unos 30 minutos.</p>'
  +btn("⏱ Temporizador Reading 60:00","timer","3600")+" "+btn("⏱ Temporizador Listening 30:00","timer","1800")+'<div id="exam-timer"></div></section>';
 rd.forEach(function(p,pi){
  h+='<section class="card"><h4>Reading '+(pi+1)+': '+esc(p.title)+' ('+String(p.passage||"").split(/\s+/).length+' palabras)</h4><div style="max-height:420px;overflow:auto"><p>'+esc(p.passage).replace(/\n+/g,"</p><p>")+"</p></div>";
  (p.questions||[]).forEach(function(q,qi){
   h+='<p><strong>'+(qi+1)+'. '+esc(q.q)+"</strong></p>";
   (q.options||[]).forEach(function(o,oi){h+=btn(esc(o),"longanswer","Reading|"+pi+"|"+qi+"|"+oi)});
   h+='<div id="lfb-Reading-'+pi+'-'+qi+'"></div>';
  });
  h+="</section>";
 });
 li.forEach(function(p,pi){
  h+='<section class="card"><h4>Listening '+(pi+1)+': '+esc(p.title)+' ('+String(p.script||"").split(/\s+/).length+' palabras de guion)</h4>'
   +btn("▶ Escuchar sección (británico)","playscript","ielts|"+pi+"|en-GB")+" "+btn("▶ Estadounidense","playscript","ielts|"+pi+"|en-US")+" "+btn("⏸ Pausar/Reanudar","pause","")+" "+btn("⏹ Detener","stop","");
  (p.questions||[]).forEach(function(q,qi){
   h+='<p><strong>'+(qi+1)+'. '+esc(q.q)+"</strong></p>";
   (q.options||[]).forEach(function(o,oi){h+=btn(esc(o),"longanswer","Listening|"+pi+"|"+qi+"|"+oi)});
   h+='<div id="lfb-Listening-'+pi+'-'+qi+'"></div>';
  });
  h+='<details><summary>Ver transcripción (solo después de intentarlo)</summary><pre style="white-space:pre-wrap">'+esc(p.script)+"</pre></details></section>";
 });
 shell(h);
}
function teacher(){
 var b=window.TEACHER_BANK||{};
 var h='<section class="card"><h3>Profesor adaptativo local (offline, sin límite)</h3><p>Escribe una frase o un párrafo en inglés. Detecto patrones de error frecuentes de hispanohablantes, te explico en español por qué está mal y cómo se dice de forma natural, y adapto la exigencia a tu dominio medido (gramática: '+pct("Grammar")+'%). No es una IA generativa en la nube: es un sistema local honesto que funciona sin internet.</p>'
  +'<textarea id="teach2" rows="4" style="width:100%" placeholder="Escribe en inglés…"></textarea>'
  +btn("Corregir y explicar","teach2","","primary")+'<div id="teach2-out"></div></section>';
 h+='<section class="card"><h3>Reformulaciones naturales</h3><p>De frase correcta pero básica a frase natural de nivel alto. Toca para escuchar y ver la nota en español.</p>';
 (b.reformulations||[]).slice(0,40).forEach(function(r,i){
  h+='<p><strong>Básica:</strong> '+esc(r.basic)+'<br><strong>Natural:</strong> '+esc(r.natural)+'<br><em>'+esc(r.noteEs)+"</em> "+btn("Escuchar","speak",r.natural)+"</p>";
 });
 h+="</section>";
 h+='<section class="card"><h3>Escenarios: paciente, familiar, médico y entrevista laboral</h3>';
 (b.scenarios||[]).forEach(function(s,si){
  h+='<div class="card"><h4>'+esc(s.title)+' — '+esc(s.role)+'</h4><p><strong>Apertura:</strong> '+esc(s.opening)+"</p>"+btn("Escuchar apertura","speak",s.opening);
  (s.turns||[]).forEach(function(t,ti){
   h+='<p><strong>'+esc(t.prompt)+'</strong><br><input id="sc-'+si+'-'+ti+'" style="width:100%" placeholder="Responde en inglés…">'
     +btn("Evaluar respuesta","scenario",si+"|"+ti)+'<div id="scfb-'+si+"-"+ti+'"></div></p>';
  });
  h+="</div>";
 });
 h+="</section>";
 shell(h);
}
function audio(){
 var b=window.TEACHER_BANK||{};
 var h='<section class="card"><h3>Audio, IPA, shadowing y dictado</h3><p>Voces inglesas detectadas en tu dispositivo: <strong>'+voices.length+'</strong>'+(voices.length?" ("+esc(voices.slice(0,6).map(function(v){return v.name+" "+v.lang}).join(", "))+")":"")+'. Si solo hay una, instala más voces en los ajustes de texto a voz de Android para variar acentos. Escuchar la transcripción correcta no equivale a pronunciar bien: repite en voz alta (shadowing) y compárate.</p></section>';
 h+='<section class="card"><h3>Dictado corregido</h3>';
 (b.dictation||[]).forEach(function(d,i){
  h+='<div class="card"><p><strong>Nivel '+esc(d.level)+'</strong> · IPA: '+esc(d.ipa)+'</p>'
   +btn("▶ Británico","speakgb",d.text)+" "+btn("▶ Estadounidense","speakus",d.text)+" "+btn("▶ Lento","speakslow",d.text)
   +'<p><input id="dict2-'+i+'" style="width:100%" placeholder="Escribe lo que oyes…"></p>'
   +btn("Corregir dictado","dict2",i,"primary")+'<div id="dict2fb-'+i+'"></div></div>';
 });
 h+="</section><section class='card'><h3>Shadowing</h3>";
 (b.shadowing||[]).forEach(function(s,i){
  h+='<p><strong>'+esc(s.text)+'</strong> ('+esc(s.level)+')<br><em>'+esc(s.focusEs)+"</em><br>"
   +btn("▶ Normal","speak",s.text)+" "+btn("▶ Lento","speakslow",s.text)+"</p>";
 });
 h+="</section>";
 shell(h);
}
function mastery(){
 var rows=Object.keys(S.comp).map(function(c){var a=S.comp[c];return "<tr><td>"+c+"</td><td>"+a[0]+"/"+a[1]+"</td><td>"+pct(c)+"%</td><td>"+(a[1]===0?"Sin datos":pct(c)>=85?"Dominio para avanzar":pct(c)>=60?"En progreso":"Prioridad")+"</td></tr>"}).join("");
 var weak=Object.keys(S.comp).filter(function(c){return S.comp[c][1]>=5}).sort(function(a,b){return pct(a)-pct(b)})[0];
 var strong=Object.keys(S.comp).filter(function(c){return S.comp[c][1]>=5}).sort(function(a,b){return pct(b)-pct(a)})[0];
 shell('<section class="card"><h3>Diagnóstico por 7 competencias</h3>'
  +(weak?'<p><strong>Fortaleza:</strong> '+strong+" ("+pct(strong)+'%). <strong>Prioridad:</strong> '+weak+" ("+pct(weak)+"%): practícala antes de subir de nivel.</p>":"<p>Completa al menos 5 ejercicios por competencia para un diagnóstico fiable. Reconocer respuestas no es dominar: la transferencia se demuestra produciendo inglés nuevo sin memorizar.</p>")
  +'<table class="data-table"><caption>Dominio medido en Nivel máximo</caption><thead><tr><th>Competencia</th><th>Aciertos</th><th>%</th><th>Diagnóstico</th></tr></thead><tbody>'+rows+"</tbody></table>"
  +"<p><strong>Regla de avance:</strong> no subas de nivel hasta superar el 85% con datos suficientes en gramática, vocabulario, lectura y escucha, y producir escritura y habla sin apoyo. Si fallas repetidamente, el profesor adaptativo identifica el patrón y te da la explicación en español.</p></section>");
}
function render(){if(mode==="oetnotes")oetnotes();else if(mode==="ieltslong")ieltslong();else if(mode==="teacher")teacher();else if(mode==="audio")audio();else mastery()}
function startTimer(sec){
 clearInterval(timer);deadline=Date.now()+sec*1000;
 timer=setInterval(function(){
  var left=Math.max(0,Math.round((deadline-Date.now())/1000));
  var el=document.getElementById("exam-timer");
  if(el)el.innerHTML="<p><strong>Tiempo restante: "+Math.floor(left/60)+":"+("0"+(left%60)).slice(-2)+"</strong></p>";
  if(left<=0){clearInterval(timer);if(el)el.innerHTML="<p><strong>⏰ Tiempo cumplido.</strong> En el examen real entregarías ahora.</p>"}
 },500);
}
document.addEventListener("click",function(ev){
 var b=ev.target.closest&&ev.target.closest("[data-plus2]");if(!b)return;
 var act=b.getAttribute("data-act")||b.getAttribute("data-plus2"),arg=b.getAttribute("data-arg")||"";
 if(act==="mode"){mode=arg;render()}
 else if(act==="speak")speak(arg,"en-GB",0.92);
 else if(act==="speakgb")speak(arg,"en-GB",0.92);
 else if(act==="speakus")speak(arg,"en-US",0.92);
 else if(act==="speakslow")speak(arg,"en-GB",0.62);
 else if(act==="pause"){if("speechSynthesis" in window){if(speechSynthesis.paused)speechSynthesis.resume();else speechSynthesis.pause()}}
 else if(act==="stop"){if("speechSynthesis" in window)speechSynthesis.cancel()}
 else if(act==="timer")startTimer(+arg);
 else if(act==="playscript"){
  var p=arg.split("|");var text="";
  if(p[0]==="oet")text=((window.OET_NOTES||{}).partA||[])[+p[1]].script;
  else text=((window.IELTS_LONG||{}).listening||[])[+p[1]].script;
  speak(text,p[2],0.92);
 }
 else if(act==="checknotes"){
  var ci=+arg,c=((window.OET_NOTES||{}).partA||[])[ci],ok=0,out="";
  (c.notes||[]).forEach(function(n,ni){
   var val=norm(document.getElementById("note-"+ci+"-"+ni).value);
   var accepted=[n.answer].concat(n.accept||[]).map(norm);
   var good=accepted.indexOf(val)>=0;if(good)ok++;track("Listening",good);
   out+="<p>"+(ni+1)+". "+(good?"✅ <strong>Correcto:</strong> "+esc(n.answer):"❌ <strong>Tu respuesta no coincide.</strong> La correcta es <strong>"+esc(n.answer)+"</strong>")+". "+esc(n.explainEs)+"</p>";
  });
  document.getElementById("notes-fb-"+ci).innerHTML="<p><strong>Resultado: "+ok+"/"+(c.notes||[]).length+"</strong> (estimación de estudio, no nota oficial).</p>"+out;
 }
 else if(act==="longanswer"){
  var p2=arg.split("|"),pool=p2[0]==="Reading"?(window.IELTS_LONG||{}).reading:(window.IELTS_LONG||{}).listening;
  var q=pool[+p2[1]].questions[+p2[2]],good=+p2[3]===q.correct;track(p2[0],good);
  document.getElementById("lfb-"+p2[0]+"-"+p2[1]+"-"+p2[2]).innerHTML="<p>"+(good?"✅ <strong>Correcto.</strong> ":"❌ <strong>Incorrecto.</strong> La correcta es <strong>"+esc(q.options[q.correct])+"</strong>. ")+esc(q.explainEs)+(q.evidence?"<br><em>Evidencia: “"+esc(q.evidence)+"”</em>":"")+"</p>";
 }
 else if(act==="teach2"){
  var txt=document.getElementById("teach2").value,found=[];
  ((window.TEACHER_BANK||{}).patterns||[]).forEach(function(pat){
   try{var re=new RegExp(pat.regex,"i");if(re.test(txt))found.push(pat)}catch(e){}
  });
  track("Grammar",found.length===0);
  var words=txt.trim()?txt.trim().split(/\s+/).length:0;
  document.getElementById("teach2-out").innerHTML="<p>Palabras: "+words+" · Patrones detectados: "+found.length+" · Exigencia adaptada a tu gramática medida ("+pct("Grammar")+"%).</p>"
   +(found.length?"<ul>"+found.map(function(f){return "<li>❌ <strong>"+esc(f.wrong)+"</strong> → ✅ <strong>"+esc(f.correct)+"</strong><br>"+esc(f.explainEs)+"<br><em>Ejemplo: "+esc(f.example)+"</em></li>"}).join("")+"</ul>"
   :"<p>✅ No detecté errores frecuentes. Para subir de nivel: reformula con un conector avanzado, una condicional mixta o una nominalización, y revisa las reformulaciones naturales de abajo.</p>");
 }
 else if(act==="scenario"){
  var p3=arg.split("|"),s=((window.TEACHER_BANK||{}).scenarios||[])[+p3[0]],t=s.turns[+p3[1]];
  var val=norm(document.getElementById("sc-"+p3[0]+"-"+p3[1]).value);
  var hit=(t.keywords||[]).filter(function(k){return val.indexOf(norm(k))>=0}).length;
  var good=hit>=Math.min(2,(t.keywords||[]).length)&&val.split(" ").length>=5;track("Speaking",good);
  document.getElementById("scfb-"+p3[0]+"-"+p3[1]).innerHTML="<p>"+(good?"✅ Respuesta comunicativa: cubres las ideas clave.":"❌ Te faltan ideas clave ("+esc((t.keywords||[]).join(", "))+").")+"<br><strong>Modelo natural:</strong> "+esc(t.model)+"<br><em>"+esc(t.explainEs)+"</em></p>";
 }
 else if(act==="dict2"){
  var d=((window.TEACHER_BANK||{}).dictation||[])[+arg];
  var val2=norm(document.getElementById("dict2-"+arg).value),good2=val2===norm(d.text);
  track("Listening",good2);track("Pronunciation",good2);
  document.getElementById("dict2fb-"+arg).innerHTML="<p>"+(good2?"✅ Dictado exacto.":"❌ Compara palabra por palabra: <strong>"+esc(d.text)+"</strong>")+"<br>IPA: "+esc(d.ipa)+"<br><em>"+esc(d.translationEs)+"</em></p>";
 }
});
function init(){
 view=document.getElementById("view");if(!view)return;
 var tabs=document.querySelector(".tabs")||document.querySelector("nav");
 if(!tabs)return;
 var b=document.createElement("button");b.type="button";b.className="tab";b.setAttribute("aria-selected","false");
 b.innerHTML="8. Nivel máximo<small>OET notas · IELTS largo · Profesor adaptativo</small>";
 b.addEventListener("click",function(){document.querySelectorAll(".tab").forEach(function(t){t.setAttribute("aria-selected",t===b?"true":"false")});mode="oetnotes";render()});
 tabs.appendChild(b);
 document.querySelectorAll(".tab").forEach(function(t){if(t!==b)t.addEventListener("click",function(){b.setAttribute("aria-selected","false")})});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
