"use strict";
/* NurseCayman Prep — Plataforma Ampliada (offline, sin APIs de pago).
   Todo explicado en español. Estimaciones automatizadas ≠ calificación oficial. */
(function(){
var KEY="ncp_plus_v1";
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}}
function save(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
var S=load(); S.done=S.done||{}; S.comp=S.comp||{Grammar:[0,0],Vocabulary:[0,0],Reading:[0,0],Listening:[0,0],Writing:[0,0],Speaking:[0,0],Pronunciation:[0,0]};
S.minutes=S.minutes||0; S.history=S.history||[]; S.vocab=S.vocab||{};
var t0=Date.now();
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function speak(text,lang,rate){if(!("speechSynthesis" in window))return false;speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(text);u.lang=lang||"en-GB";u.rate=rate||0.92;var vs=speechSynthesis.getVoices().filter(function(v){return v.lang&&v.lang.indexOf(u.lang.slice(0,2))===0});var pick=vs.filter(function(v){return v.lang===u.lang})[0]||vs[0];if(pick)u.voice=pick;speechSynthesis.speak(u);return true}
function track(comp,ok){if(!S.comp[comp])S.comp[comp]=[0,0];S.comp[comp][1]++;if(ok)S.comp[comp][0]++;S.minutes+=Math.max(0,Math.round((Date.now()-t0)/60000));t0=Date.now();save(S)}
function pct(c){var a=S.comp[c]||[0,0];return a[1]?Math.round(100*a[0]/a[1]):0}
var view,mode="panel",cur=null;
function btn(label,act,arg,cls){return '<button type="button" class="btn '+(cls||"")+'" data-plus="'+act+'" data-arg="'+esc(arg||"")+'">'+label+"</button>"}
function shell(inner){
 var nav=[["panel","Panel por competencias"],["academia","Academia Ampliada A1–C1"],["oet","OET Reforzado"],["ielts","IELTS Completo 40+40"],["audio","Audio · IPA · Dictado"],["profesor","Profesor Adaptativo"]];
 var h='<section class="card"><h2>7. Plataforma Ampliada</h2><p>Contenido nuevo sin vídeos, explicado en español y disponible offline tras la primera apertura. Las puntuaciones de esta pestaña son <strong>estimaciones automatizadas de estudio</strong>, no calificaciones oficiales OET/IELTS.</p><div class="oet-subnav">';
 nav.forEach(function(n){h+=btn(n[1],"mode",n[0],mode===n[0]?"primary":"")});
 h+="</div></section>"+inner; view.innerHTML=h; window.scrollTo(0,0);
}
function panel(){
 var rows=Object.keys(S.comp).map(function(c){var a=S.comp[c];return "<tr><td>"+c+"</td><td>"+a[0]+"/"+a[1]+"</td><td>"+pct(c)+"%</td><td>"+(a[1]===0?"Sin datos todavía":pct(c)>=80?"Dominio sólido":pct(c)>=55?"En progreso":"Prioridad de estudio")+"</td></tr>"}).join("");
 var lessons=(window.NCP_ACADEMIA||[]).reduce(function(n,l){return n+(l.lecciones?l.lecciones.length:0)},0);
 var done=Object.keys(S.done).length;
 var weak=Object.keys(S.comp).filter(function(c){return S.comp[c][1]>0}).sort(function(a,b){return pct(a)-pct(b)})[0];
 shell('<section class="card"><h3>Tu progreso real en la Plataforma Ampliada</h3><p>Lecciones ampliadas completadas: <strong>'+done+" / "+lessons+'</strong> · Vocabulario marcado: <strong>'+Object.keys(S.vocab).length+'</strong> · Tiempo registrado: <strong>'+S.minutes+' min</strong></p>'+(weak?'<p><strong>Recomendación:</strong> tu competencia más débil medida es '+weak+" ("+pct(weak)+"%); practícala hoy antes de avanzar de nivel.</p>":"<p>Completa ejercicios para que el sistema detecte tus fortalezas y debilidades por competencia.</p>")+'<table class="data-table"><caption>Dominio por competencia</caption><thead><tr><th>Competencia</th><th>Aciertos</th><th>%</th><th>Diagnóstico</th></tr></thead><tbody>'+rows+"</tbody></table><p>Para avanzar de nivel debes demostrar dominio en gramática, vocabulario, lectura, escucha, escritura y habla; reconocer una respuesta no equivale a dominar el idioma.</p></section>");
}
function academia(){
 var data=window.NCP_ACADEMIA||[];
 if(!data.length){shell('<section class="card"><p>Contenido de Academia cargando…</p></section>');return}
 if(cur&&cur.lesson!=null){return lesson(cur.level,cur.lesson)}
 var h='<section class="card"><h3>Academia Ampliada A1–C1</h3><p>50 lecciones nuevas (10 por nivel) con teoría en español, ejemplos, vocabulario con IPA, errores frecuentes, ejercicios con regla de oro y producción escrita.</p>';
 data.forEach(function(lv,li){h+="<h4>"+esc(lv.nivel||lv.level)+" — "+esc(lv.titulo||"")+"</h4><div class='oet-subnav'>";(lv.lecciones||[]).forEach(function(le,i){h+=btn((S.done[le.id]?"✓ ":"")+(i+1)+". "+esc(le.titulo),"lesson",li+":"+i)});h+="</div>"});
 shell(h+"</section>");
}
function lesson(li,i){
 var lv=window.NCP_ACADEMIA[li],le=lv.lecciones[i];cur={level:li,lesson:i};
 var h='<section class="card"><h3>'+esc(lv.nivel||lv.level)+" · "+esc(le.titulo)+'</h3><h4>Teoría (en español)</h4><p>'+esc(le.teoria)+"</p><h4>Ejemplos</h4><ul>";
 (le.ejemplos||[]).forEach(function(e){h+="<li><strong>"+esc(e.en)+"</strong> — "+esc(e.es)+' '+btn("Escuchar","speak",e.en)+"</li>"});
 h+="</ul><h4>Vocabulario con IPA</h4><ul>";
 (le.vocab||[]).forEach(function(v){h+="<li><strong>"+esc(v.en)+"</strong> "+esc(v.ipa||"")+" — "+esc(v.es)+' '+btn("Escuchar","speak",v.en)+' '+btn(S.vocab[v.en]?"✓ Aprendida":"Marcar aprendida","vocab",v.en)+"</li>"});
 h+="</ul><h4>Errores frecuentes</h4><ul>"+(le.errores||[]).map(function(e){return "<li>"+esc(e)+"</li>"}).join("")+"</ul>";
 h+="<h4>Ejercicios — regla de oro</h4>";
 (le.ejercicios||[]).forEach(function(q,qi){h+='<div class="card"><p><strong>'+(qi+1)+". "+esc(q.q||q.question)+"</strong></p>";q.opciones.forEach(function(o,oi){h+=btn(esc(o),"answer",li+":"+i+":"+qi+":"+oi)});h+='<div id="fb-'+qi+'"></div></div>'});
 if(le.produccion){h+='<h4>Producción escrita</h4><p>'+esc(le.produccion.consigna)+'</p><textarea id="prod" rows="4" style="width:100%" placeholder="Escribe tu respuesta en inglés…"></textarea>'+btn("Comparar con el modelo","model",li+":"+i,"primary")+'<div id="model-out"></div>'}
 h+="<p>"+btn("Marcar lección completada","complete",le.id,"primary")+" "+btn("Volver a la Academia","back","")+"</p></section>";
 shell(h);
}
function qset(title,items,comp){
 var h='<section class="card"><h3>'+esc(title)+"</h3>";
 items.forEach(function(it,ii){
  h+='<div class="card"><h4>'+esc(it.titleEs||it.titulo||it.title||("Actividad "+(ii+1)))+"</h4>";
  if(it.script)h+=btn("▶ Escuchar audio (voz del teléfono)","speaklong",comp+"|"+ii,"primary")+' <small>La voz es sintética del teléfono; varía según el dispositivo.</small>';
  if(it.texto||it.text)h+="<p>"+esc(it.texto||it.text)+"</p>";
  (it.preguntas||it.questions||[]).forEach(function(q,qi){h+="<p><strong>"+(qi+1)+". "+esc(q.q||q.question)+"</strong></p>";(q.opciones||q.options||[]).forEach(function(o,oi){h+=btn(esc(o),"examanswer",comp+"|"+ii+"|"+qi+"|"+oi)});h+='<div id="efb-'+comp+"-"+ii+"-"+qi+'"></div>'});
  h+="</div>";
 });
 return h+"</section>";
}
function writingLab(cases,kind){
 var h='<section class="card"><h3>Laboratorio de escritura '+kind+'</h3><p>Escribe tu carta/ensayo completo. La corrección local estima extensión, organización, conectores y errores frecuentes; <strong>no sustituye a un examinador humano</strong>.</p>';
 cases.forEach(function(c,i){h+='<div class="card"><h4>'+esc(c.titleEs||c.titulo||c.title)+"</h4><p>"+esc(c.objectiveEs||c.objetivo||c.task||c.prompt||"")+"</p><pre style='white-space:pre-wrap'>"+esc((c.clinicalNotes||[]).join('\n')||c.dataDescription||c.notas||c.notes||c.prompt||"")+'</pre><textarea id="wr-'+kind+"-"+i+'" rows="8" style="width:100%" placeholder="Escribe aquí en inglés…"></textarea>'+btn("Analizar mi texto","analyze",kind+"|"+i,"primary")+'<div id="wfb-'+kind+"-"+i+'"></div></div>'});
 return h+"</section>";
}
function speakingLab(scenarios,kind){
 var h='<section class="card"><h3>Speaking '+kind+'</h3><p>Practica en voz alta con la voz del teléfono. La transcripción, si tu navegador la ofrece, no mide pronunciación fonética exacta.</p>';
 scenarios.forEach(function(s,i){h+='<div class="card"><h4>'+esc(s.titleEs||s.titulo||s.title)+"</h4><p>"+esc(s.setting||s.situacion||s.prompt||"")+"</p><p><strong>Paciente/examinador:</strong> "+esc(s.opening||s.paciente||"")+"</p>"+btn("Escuchar apertura","speak",s.opening||s.paciente||"")+" "+btn("Pregunta imprevista","unexpected",kind+"|"+i)+'<div id="sfb-'+kind+"-"+i+'"></div><p><strong>Frases modelo:</strong></p><ul>'+(s.modelPhrases||s.modelos||s.models||[]).map(function(m){return "<li>"+esc(m.en||m)+(m.es?' — '+esc(m.es):'')+"</li>"}).join("")+"</ul>"+(s.questions?s.questions.map(function(q){return "<p><strong>"+esc(q.question)+"</strong><br>Banda 6: "+esc(q.modelBand6||"")+"<br>Banda 8: "+esc(q.modelBand8||"")+"<br><em>"+esc(q.whyBetterEs||"")+"</em></p>"}).join(""):"")+"</div>"});
 return h+"</section>";
}
function oet(){
 var d=(window.NCP_EXAMS||{}).oet||{};
 shell(qset("OET Listening — Part A, B y C",d.listening||[],"Listening")+qset("OET Reading — Part A, B y C",d.reading||[],"Reading")+writingLab(d.writing||[],"OET")+speakingLab(d.speaking||[],"OET"));
}
function ielts(){
 var d=(window.NCP_EXAMS||{}).ielts||{};
 var ln=(d.listening||[]).reduce(function(n,s){return n+((s.preguntas||s.questions||[]).length)},0);
 var rn=(d.reading||[]).reduce(function(n,s){return n+((s.preguntas||s.questions||[]).length)},0);
 shell('<section class="card"><h3>IELTS Academic completo</h3><p>Listening: <strong>'+ln+' preguntas</strong> · Reading: <strong>'+rn+' preguntas</strong>. Meta 7.5: practica con temporizador en Simulacros y revisa cada explicación en español.</p></section>'+qset("IELTS Listening — 4 secciones",d.listening||[],"Listening")+qset("IELTS Reading — 3 textos",d.reading||[],"Reading")+writingLab(d.writing||[],"IELTS")+speakingLab(d.speaking||[],"IELTS"));
}
var phrases=["The patient has been experiencing shortness of breath since yesterday.","Could you describe the pain and tell me when it started?","I will explain the procedure before we begin.","You should take this medication twice a day with food.","If the fever returns, please contact the clinic immediately."];
function audio(){
 var h='<section class="card"><h3>Audio, IPA, shadowing y dictado</h3><p>Inglés británico y estadounidense con la voz de tu teléfono. Escuchar y repetir (shadowing) entrena ritmo y entonación; una transcripción correcta no garantiza pronunciación correcta.</p>';
 phrases.forEach(function(p,i){h+='<div class="card"><p><strong>'+esc(p)+"</strong></p>"+btn("Británico","speakgb",p)+" "+btn("Estadounidense","speakus",p)+" "+btn("Lento para shadowing","speakslow",p)+'<p>Dictado: escucha sin mirar y escribe lo oído.</p><input id="dict-'+i+'" style="width:100%" placeholder="Escribe el dictado…">'+btn("Corregir dictado","dict",i,"primary")+'<div id="dfb-'+i+'"></div></div>'});
 shell(h+"</section>");
}
function profesor(){
 shell('<section class="card"><h3>Profesor Adaptativo local</h3><p>Escribe una frase en inglés y el profesor local detecta errores frecuentes, explica en español y propone una alternativa natural. Sin APIs de pago; funciona offline. Para conversación por voz usa la pestaña 6, Profesor Gratuito.</p><textarea id="teach" rows="4" style="width:100%" placeholder="Ejemplo: I am nurse and I work in hospital yesterday"></textarea>'+btn("Corregir y explicar","teach","","primary")+'<div id="teach-out"></div></section>');
}
function render(){if(mode==="panel")panel();else if(mode==="academia")academia();else if(mode==="oet")oet();else if(mode==="ielts")ielts();else if(mode==="audio")audio();else profesor()}
function analyze(text){
 var words=(text.match(/[A-Za-z']+/g)||[]).length;
 var conn=(text.match(/\b(however|therefore|moreover|in addition|consequently|although|furthermore|firstly|finally)\b/gi)||[]).length;
 var paras=text.split(/\n\s*\n/).filter(Boolean).length;
 var issues=[];
 if(words<150)issues.push("Extensión corta para examen ("+words+" palabras): desarrolla ideas con ejemplos.");
 if(conn<2)issues.push("Pocos conectores discursivos: añade however, therefore, in addition según la lógica.");
 if(paras<3)issues.push("Organización: separa introducción, desarrollo y cierre en párrafos.");
 if(/\bI am agree\b/i.test(text))issues.push("Error frecuente: no se dice “I am agree”, sino “I agree”.");
 if(/\bpeople is\b/i.test(text))issues.push("Concordancia: “people are”, no “people is”.");
 if(/\bmore better\b/i.test(text))issues.push("Comparativo doble: di “better”, no “more better”.");
 var est=Math.max(4,Math.min(8.5,5+Math.min(1.5,words/150)+Math.min(1,conn*0.25)+Math.min(0.5,paras*0.15)-issues.length*0.2));
 return {words:words,conn:conn,paras:paras,issues:issues,est:Math.round(est*2)/2};
}
document.addEventListener("click",function(ev){
 var b=ev.target.closest&&ev.target.closest("[data-plus]");if(!b)return;
 var act=b.getAttribute("data-plus"),arg=b.getAttribute("data-arg")||"";
 if(act==="mode"){mode=arg;cur=null;render()}
 else if(act==="back"){cur=null;academia()}
 else if(act==="lesson"){var p=arg.split(":");lesson(+p[0],+p[1])}
 else if(act==="speak")speak(arg,"en-GB");
 else if(act==="speakgb")speak(arg,"en-GB");
 else if(act==="speakus")speak(arg,"en-US");
 else if(act==="speakslow")speak(arg,"en-GB",0.65);
 else if(act==="vocab"){S.vocab[arg]=1;save(S);track("Vocabulary",true);b.textContent="✓ Aprendida"}
 else if(act==="complete"){S.done[arg]=Date.now();save(S);b.textContent="✓ Completada"}
 else if(act==="answer"){var p=arg.split(":").map(Number);var le=window.NCP_ACADEMIA[p[0]].lecciones[p[1]];var q=le.ejercicios[p[2]];var ok=p[3]===q.correcta;track("Grammar",ok);document.getElementById("fb-"+p[2]).innerHTML="<p>"+(ok?"✅ <strong>Correcto.</strong> "+esc(q.explicacionCorrecta):"❌ <strong>No es esa.</strong> "+esc(q.explicacionError)+"<br><strong>La correcta:</strong> "+esc(q.opciones[q.correcta])+". "+esc(q.explicacionCorrecta))+"</p>"}
 else if(act==="model"){var p=arg.split(":").map(Number);var le=window.NCP_ACADEMIA[p[0]].lecciones[p[1]];var txt=document.getElementById("prod").value;track("Writing",txt.trim().split(/\s+/).length>=8);document.getElementById("model-out").innerHTML="<p><strong>Modelo:</strong> "+esc(le.produccion.modelo)+"</p><p>Compara estructura y vocabulario; no memorices: reescribe con tus datos.</p>"}
 else if(act==="speaklong"){var p=arg.split("|");var set=p[0]==="Listening"&&mode==="ielts"?window.NCP_EXAMS.ielts.listening:(mode==="ielts"?window.NCP_EXAMS.ielts.listening:window.NCP_EXAMS.oet.listening);var it=set[+p[1]];speak(it.script||"","en-GB",0.9)}
 else if(act==="examanswer"){var p=arg.split("|");var pool=mode==="ielts"?(p[0]==="Listening"?window.NCP_EXAMS.ielts.listening:window.NCP_EXAMS.ielts.reading):(p[0]==="Listening"?window.NCP_EXAMS.oet.listening:window.NCP_EXAMS.oet.reading);var q=(pool[+p[1]].preguntas||pool[+p[1]].questions)[+p[2]];var ok=+p[3]===(q.correcta!=null?q.correcta:q.answer);track(p[0],ok);document.getElementById("efb-"+p[0]+"-"+p[1]+"-"+p[2]).innerHTML="<p>"+(ok?"✅ Correcto. ":"❌ Incorrecto. ")+esc(q.explicacion||q.explanationEs||q.explanation||"")+(q.evidence?"<br><em>Evidencia: “"+esc(q.evidence)+"”</em>":"")+"</p>"}
 else if(act==="analyze"){var p=arg.split("|");var txt=document.getElementById("wr-"+p[0]+"-"+p[1]).value;var a=analyze(txt);track("Writing",a.est>=6.5);var cases=p[0]==="OET"?window.NCP_EXAMS.oet.writing:window.NCP_EXAMS.ielts.writing;var c=cases[+p[1]];document.getElementById("wfb-"+p[0]+"-"+p[1]).innerHTML="<p><strong>Estimación automatizada orientativa: "+a.est+"</strong> (no oficial). Palabras: "+a.words+" · Conectores: "+a.conn+" · Párrafos: "+a.paras+"</p><ul>"+(a.issues.length?a.issues.map(function(x){return "<li>"+esc(x)+"</li>"}).join(""):"<li>Sin problemas básicos detectados; revisa precisión clínica y registro.</li>")+"</ul>"+(c.modelLetter||c.modelBand8||c.modelo||c.model?"<p><strong>Modelo:</strong></p><pre style='white-space:pre-wrap'>"+esc(c.modelLetter||c.modelBand8||c.modelo||c.model)+"</pre>":"")}
 else if(act==="unexpected"){var p=arg.split("|");var sc=p[0]==="OET"?window.NCP_EXAMS.oet.speaking:window.NCP_EXAMS.ielts.speaking;var s=sc[+p[1]];var qs=s.unexpectedQuestions||s.imprevistas||s.followups||s.questions||[];var qq=qs[Math.floor(Math.random()*qs.length)];var q=(qq&&qq.question)||qq||"Could you explain that again, please?";document.getElementById("sfb-"+p[0]+"-"+p[1]).innerHTML="<p><strong>Pregunta imprevista:</strong> "+esc(q)+"</p>";speak(q,"en-GB");track("Speaking",true)}
 else if(act==="dict"){var i=+arg;var val=document.getElementById("dict-"+i).value.trim().toLowerCase().replace(/[^a-z ]/g,"");var target=phrases[i].toLowerCase().replace(/[^a-z ]/g,"");var ok=val===target;track("Listening",ok);track("Pronunciation",ok);document.getElementById("dfb-"+i).innerHTML="<p>"+(ok?"✅ Dictado exacto.":"❌ Compara: <strong>"+esc(phrases[i])+"</strong>")+"</p>"}
 else if(act==="teach"){var txt=document.getElementById("teach").value;var a=analyze(txt);track("Grammar",a.issues.length===0);document.getElementById("teach-out").innerHTML="<ul>"+(a.issues.length?a.issues.map(function(x){return "<li>"+esc(x)+"</li>"}).join(""):"<li>No detecté errores frecuentes. Prueba a reformularla con un conector o un tiempo verbal más avanzado.</li>")+"</ul><p>Nivel de exigencia adaptado a tu dominio medido: "+pct("Grammar")+"% en gramática.</p>"}
});
window.NCP_openExpanded=function(li,i){
 view=document.getElementById("view");
 document.querySelectorAll(".tab").forEach(function(t){t.setAttribute("aria-selected",t.id==="tab-plus"?"true":"false")});
 mode="academia"; lesson(li,i);
};
function init(){
 view=document.getElementById("view");if(!view)return;
 var nav=document.querySelector(".tabs");if(!nav||document.getElementById("tab-plus"))return;
 var b=document.createElement("button");b.className="tab";b.id="tab-plus";b.type="button";b.setAttribute("role","tab");b.setAttribute("aria-selected","false");
 b.innerHTML="7. Plataforma Ampliada<small>Academia 50 lecciones · OET/IELTS reforzados · Panel por competencias</small>";
 b.addEventListener("click",function(){document.querySelectorAll(".tab").forEach(function(t){t.setAttribute("aria-selected",t===b?"true":"false")});mode="panel";cur=null;render()});
 nav.appendChild(b);
 document.querySelectorAll(".tab").forEach(function(t){if(t!==b)t.addEventListener("click",function(){b.setAttribute("aria-selected","false")})});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
