/* NurseCayman Prep — content-exams.js
 * Datos originales de práctica OET + IELTS. Explicaciones en español;
 * guiones (script) y textos (text) en inglés, listos para TTS.
 * Esquema: window.NCP_EXAMS = { meta, oet:{listening,reading,writing,speaking},
 *                                ielts:{listening,reading,writing,speaking} }
 * Pregunta: {id, type:"mcq"|"tfng", question, options[], answer (índice),
 *            explanationEs, evidence (cita del guion/texto)}
 * OET Listening Parte A: adaptada a MCQ para la app (examen real: completar notas).
 */
window.NCP_EXAMS = {
 "meta": {
  "app": "NurseCayman Prep",
  "version": 1,
  "generated": "2026-12-25",
  "notesEs": "Contenido original de práctica. Explicaciones en español; guiones y textos en inglés para TTS/lectura. OET Listening Parte A adaptada a MCQ para la app (en el examen real es completar notas).",
  "schemaEs": "oet/ielts -> listening/reading/writing/speaking (arrays). Preguntas: {id,type:mcq|tfng,question,options,answer(index),explanationEs,evidence}."
 },
 "oet": {
  "listening": [
   {
    "id": "oet-l-a1",
    "part": "A",
    "title": "Knee pain review",
    "titleEs": "Revisión de dolor de rodilla",
    "setting": "Nurse–patient consultation in a community clinic. Listen and choose the best answer.",
    "settingEs": "Consulta enfermera–paciente. En el OET real la Parte A es completar notas; aquí se practica con MCQ sobre el mismo audio.",
    "script": "Nurse: Good morning, Mrs Patel. What has brought you in today? Patient: It's my right knee again. The pain has been getting worse for about three months, especially when I climb the stairs at home. Nurse: Is there any swelling or locking, where the knee gets stuck? Patient: It swells a little by the evening, but it never locks. Mornings are stiff for maybe twenty minutes, then it loosens up. Nurse: That pattern fits osteoarthritis rather than an inflammatory arthritis, where morning stiffness usually lasts much longer. Have you had any falls? Patient: No falls, but I hold the handrail now. I used to walk to the market every day; now I go twice a week because it aches afterwards. Nurse: Let's keep you moving, because strong thigh muscles protect the joint. I'll refer you to physiotherapy for a six-week exercise programme. Patient: Will I need an operation? Nurse: Not at this stage. First we try exercise, weight management and pain relief. You mentioned paracetamol — how much are you taking? Patient: Two tablets, three times a day, most days. Nurse: That's within the safe limit. You can also rub in an anti-inflammatory gel twice daily, which reaches the knee with fewer stomach side effects than tablets. Patient: I tried ibuprofen tablets once and they upset my stomach. Nurse: Then avoid those for now. A warm pack before your walk and a cold pack afterwards if it swells can help. Patient: And if it keeps getting worse? Nurse: Come back in six weeks, sooner if the knee becomes hot, very swollen, or you cannot bear weight. If pain still limits your daily life after physiotherapy, we will discuss an X-ray and a specialist opinion.",
    "questions": [
     {
      "id": "oet-l-a1-q1",
      "type": "mcq",
      "question": "How long has Mrs Patel's knee pain been getting worse?",
      "options": [
       "About three weeks",
       "About a year",
       "About three months"
      ],
      "answer": 2,
      "explanationEs": "Correcta: tres meses. La paciente dice «getting worse for about three months». Clave: en listening, los datos temporales suelen decirse una sola vez; anota el número y la unidad (months, no weeks).",
      "evidence": "getting worse for about three months"
     },
     {
      "id": "oet-l-a1-q2",
      "type": "mcq",
      "question": "What does the nurse say about her morning stiffness?",
      "options": [
       "Its short duration fits osteoarthritis better",
       "It suggests inflammatory arthritis",
       "It lasts all day"
      ],
      "answer": 0,
      "explanationEs": "Correcta: la rigidez breve (20 minutos) encaja mejor con artrosis. La enfermera contrasta: en artritis inflamatoria la rigidez matutina dura mucho más. Clave: escucha los contrastes con «rather than».",
      "evidence": "fits osteoarthritis rather than an inflammatory arthritis"
     },
     {
      "id": "oet-l-a1-q3",
      "type": "mcq",
      "question": "What is the first treatment plan?",
      "options": [
       "Immediate knee surgery",
       "Complete bed rest",
       "Physiotherapy, weight management and pain relief"
      ],
      "answer": 2,
      "explanationEs": "Correcta: fisioterapia, control de peso y analgesia antes de pensar en cirugía. La enfermera dice «Not at this stage» sobre la operación. Clave: «not at this stage» descarta la opción quirúrgica inmediata.",
      "evidence": "First we try exercise, weight management and pain relief"
     },
     {
      "id": "oet-l-a1-q4",
      "type": "mcq",
      "question": "Why does the nurse recommend anti-inflammatory gel?",
      "options": [
       "It has fewer stomach side effects than tablets",
       "Mrs Patel is allergic to paracetamol",
       "It is stronger than all tablets"
      ],
      "answer": 0,
      "explanationEs": "Correcta: el gel llega a la rodilla con menos efectos gástricos. Además, el ibuprofeno oral ya le sentó mal. Clave: «fewer stomach side effects» es la razón explícita.",
      "evidence": "fewer stomach side effects than tablets"
     },
     {
      "id": "oet-l-a1-q5",
      "type": "mcq",
      "question": "When should Mrs Patel return sooner than six weeks?",
      "options": [
       "If morning stiffness lasts twenty minutes",
       "If the knee becomes hot, very swollen, or she cannot bear weight",
       "If she walks to the market daily"
      ],
      "answer": 1,
      "explanationEs": "Correcta: calor, hinchazón importante o imposibilidad de apoyar son señales de alarma. Clave: al final de la consulta se dan las «red flags»; escucha «sooner if…».",
      "evidence": "sooner if the knee becomes hot, very swollen, or you cannot bear weight"
     }
    ]
   },
   {
    "id": "oet-l-a2",
    "part": "A",
    "title": "Asthma inhaler review",
    "titleEs": "Revisión de inhaladores para el asma",
    "setting": "Nurse–patient consultation. Listen and choose the best answer.",
    "settingEs": "Consulta enfermera–paciente sobre técnica inhalatoria y plan de acción.",
    "script": "Nurse: Hello, Mr Nguyen. How has your asthma been since your last review? Patient: Not great. I've been waking up coughing about three nights a week, and I use my blue reliever inhaler almost every day. Nurse: That tells me your asthma is not well controlled. The blue inhaler treats symptoms quickly, but it does not calm the underlying inflammation. Are you taking your brown preventer inhaler every day? Patient: Honestly, only when I feel tight. I thought I didn't need it on good days. Nurse: That's a very common misunderstanding. The preventer works slowly and must be taken morning and evening, even when you feel well. Skipping it is probably why you need the reliever so often. Patient: I see. Also, I sometimes taste the medicine at the back of my throat. Nurse: Let's check your technique. You are breathing in too fast and you are not holding your breath afterwards. Slow, steady breath in, then hold for ten seconds. A spacer would make this much easier and get more medicine into your lungs. Patient: Will a spacer help at night too? Nurse: Yes, especially when you are coughing. I'll give you one today and watch you practise. Now, your action plan: if you need the reliever more than every four hours, or you cannot finish a sentence because of breathlessness, seek urgent help the same day. Patient: And the preventer — two puffs, twice a day? Nurse: Exactly. Rinse your mouth afterwards to prevent thrush. Come back in four weeks and bring both inhalers and your symptom diary.",
    "questions": [
     {
      "id": "oet-l-a2-q1",
      "type": "mcq",
      "question": "Why does the nurse say Mr Nguyen's asthma is not well controlled?",
      "options": [
       "He only coughs during exercise",
       "He wakes coughing three nights a week and uses his reliever almost daily",
       "He has never used an inhaler"
      ],
      "answer": 1,
      "explanationEs": "Correcta: síntomas nocturnos frecuentes + reliever casi diario = mal control. Clave: en OET, dos datos que se refuerzan suelen formar la respuesta completa.",
      "evidence": "waking up coughing about three nights a week"
     },
     {
      "id": "oet-l-a2-q2",
      "type": "mcq",
      "question": "What mistake has Mr Nguyen been making with his preventer inhaler?",
      "options": [
       "Only taking it when he feels tight",
       "Taking it twice a day",
       "Rinsing his mouth afterwards"
      ],
      "answer": 0,
      "explanationEs": "Correcta: solo lo usa cuando se siente mal, pero el preventer debe tomarse mañana y noche siempre. Clave: «even when you feel well» marca el contraste.",
      "evidence": "only when I feel tight"
     },
     {
      "id": "oet-l-a2-q3",
      "type": "mcq",
      "question": "What is wrong with his inhaler technique?",
      "options": [
       "He shakes the inhaler too much",
       "He breathes in too slowly",
       "He breathes in too fast and does not hold his breath"
      ],
      "answer": 2,
      "explanationEs": "Correcta: inspira demasiado rápido y no aguanta la respiración. La corrección es inspirar lento y aguantar 10 segundos. Clave: escucha pares problema→corrección.",
      "evidence": "breathing in too fast and you are not holding your breath"
     },
     {
      "id": "oet-l-a2-q4",
      "type": "mcq",
      "question": "Why does the nurse give him a spacer?",
      "options": [
       "To measure his peak flow",
       "To get more medicine into his lungs and make technique easier",
       "To replace the preventer inhaler"
      ],
      "answer": 1,
      "explanationEs": "Correcta: el espaciador facilita la técnica y mejora el depósito pulmonar. No sustituye ningún inhalador. Clave: «get more medicine into your lungs».",
      "evidence": "get more medicine into your lungs"
     },
     {
      "id": "oet-l-a2-q5",
      "type": "mcq",
      "question": "When should he seek urgent help the same day?",
      "options": [
       "If he rinses his mouth",
       "If he feels well for a week",
       "If he needs the reliever more than every four hours or cannot finish a sentence"
      ],
      "answer": 2,
      "explanationEs": "Correcta: reliever más frecuente que cada 4 horas o no poder terminar una frase son criterios de urgencia. Clave: el plan de acción final concentra las señales de alarma.",
      "evidence": "cannot finish a sentence because of breathlessness"
     }
    ]
   },
   {
    "id": "oet-l-b1",
    "part": "B",
    "title": "Handover: post-operative hip patient",
    "titleEs": "Pase de guardia: paciente postoperado de cadera",
    "setting": "Workplace extract. A nurse hands over to the night team.",
    "settingEs": "Extracto laboral: pase de guardia al equipo de noche (Parte B).",
    "script": "Senior Nurse: Bed twelve is Mr Evans, seventy-eight, day two after a total hip replacement. He sat out of bed this morning and walked ten metres with the physiotherapist using a frame. The wound drain was removed at midday and the dressing is dry. His pain is controlled on regular paracetamol, but he needed one dose of oral morphine before physiotherapy. His haemoglobin dropped slightly after surgery, so we are checking his blood pressure lying and standing before he mobilises — he felt dizzy yesterday when he first stood up. Tonight, please check his observations every four hours, encourage him to drink, and remind him not to cross his legs or bend the hip beyond ninety degrees. If the dressing becomes soaked or his temperature rises above thirty-eight, call the surgical team.",
    "questions": [
     {
      "id": "oet-l-b1-q1",
      "type": "mcq",
      "question": "How far did Mr Evans walk today?",
      "options": [
       "Two metres",
       "Ten metres",
       "Fifty metres"
      ],
      "answer": 1,
      "explanationEs": "Correcta: diez metros con andador y fisioterapeuta. Clave: en la Parte B los números exactos son la respuesta; no los redondees.",
      "evidence": "walked ten metres"
     },
     {
      "id": "oet-l-b1-q2",
      "type": "mcq",
      "question": "What happened to the wound drain?",
      "options": [
       "It was inserted at midday",
       "It is leaking",
       "It was removed at midday"
      ],
      "answer": 2,
      "explanationEs": "Correcta: el drenaje se retiró al mediodía y el apósito está seco. Clave: «removed» ≠ «inserted»; escucha el verbo completo.",
      "evidence": "drain was removed at midday"
     },
     {
      "id": "oet-l-b1-q3",
      "type": "mcq",
      "question": "Why is his blood pressure checked lying and standing?",
      "options": [
       "He refuses to drink",
       "He felt dizzy when he first stood up",
       "His pain is uncontrolled"
      ],
      "answer": 1,
      "explanationEs": "Correcta: se mareó al ponerse de pie y su hemoglobina bajó un poco. Clave: la causa se da con «so» / «because» justo después de la acción.",
      "evidence": "he felt dizzy yesterday when he first stood up"
     },
     {
      "id": "oet-l-b1-q4",
      "type": "mcq",
      "question": "Which movement must Mr Evans avoid?",
      "options": [
       "Sitting out of bed",
       "Crossing his legs and bending the hip beyond ninety degrees",
       "Drinking water"
      ],
      "answer": 1,
      "explanationEs": "Correcta: no cruzar las piernas ni flexionar la cadera más de 90° (precauciones de cadera). Clave: «remind him not to…» introduce la prohibición.",
      "evidence": "not to cross his legs or bend the hip beyond ninety degrees"
     },
     {
      "id": "oet-l-b1-q5",
      "type": "mcq",
      "question": "When should the night team call the surgical team?",
      "options": [
       "Before physiotherapy",
       "Every four hours",
       "If the dressing is soaked or temperature exceeds 38°C"
      ],
      "answer": 2,
      "explanationEs": "Correcta: apósito empapado o fiebre >38 °C. Las constantes cada 4 horas son rutina, no motivo de llamada. Clave: distingue rutina de escalada.",
      "evidence": "dressing becomes soaked or his temperature rises above thirty-eight"
     }
    ]
   },
   {
    "id": "oet-l-b2",
    "part": "B",
    "title": "Briefing: medication round safety",
    "titleEs": "Briefing: seguridad en la ronda de medicación",
    "setting": "Workplace extract. A ward manager briefs nursing staff.",
    "settingEs": "Extracto laboral: reunión breve sobre interrupciones en medicación.",
    "script": "Ward Manager: From Monday, we are introducing a protected medication round between eight and nine in the morning. Last month's audit found that interruptions during drug rounds contributed to three near-miss errors, including one wrong dose that was caught before it reached the patient. During that hour, the nurse giving medicines will wear a red tabard. Please do not interrupt her unless it is an emergency. Phone calls for the ward will be taken by the ward clerk, and routine questions should wait until nine. High-risk medicines, such as insulin and anticoagulants, still require a second checker, and that check must happen at the bedside, not at the trolley. If you are interrupted despite the tabard, restart your checks from the beginning rather than trying to remember where you stopped.",
    "questions": [
     {
      "id": "oet-l-b2-q1",
      "type": "mcq",
      "question": "What is being introduced from Monday?",
      "options": [
       "A protected medication round from 8 to 9 a.m.",
       "A new drug trolley",
       "Night-time medication rounds"
      ],
      "answer": 0,
      "explanationEs": "Correcta: ronda protegida de 8 a 9. Clave: «From Monday, we are introducing…» anuncia el cambio principal.",
      "evidence": "protected medication round between eight and nine"
     },
     {
      "id": "oet-l-b2-q2",
      "type": "mcq",
      "question": "What did last month's audit find?",
      "options": [
       "Patients refused medicines",
       "Interruptions contributed to three near-miss errors",
       "No errors occurred"
      ],
      "answer": 1,
      "explanationEs": "Correcta: tres casi-errores relacionados con interrupciones. Clave: «near-miss» = casi error, no llegó al paciente.",
      "evidence": "interruptions during drug rounds contributed to three near-miss errors"
     },
     {
      "id": "oet-l-b2-q3",
      "type": "mcq",
      "question": "What does the red tabard signal?",
      "options": [
       "The nurse is in charge of the ward",
       "Do not interrupt unless it is an emergency",
       "The nurse is a student"
      ],
      "answer": 1,
      "explanationEs": "Correcta: no interrumpir salvo emergencia. Clave: el símbolo visual tiene un significado operativo concreto.",
      "evidence": "do not interrupt her unless it is an emergency"
     },
     {
      "id": "oet-l-b2-q4",
      "type": "mcq",
      "question": "Where must the second check for high-risk medicines happen?",
      "options": [
       "At the bedside",
       "At the trolley",
       "In the office"
      ],
      "answer": 0,
      "explanationEs": "Correcta: a pie de cama, no en el carro. Clave: contraste «at the bedside, not at the trolley»: la segunda parte descarta el distractor.",
      "evidence": "at the bedside, not at the trolley"
     },
     {
      "id": "oet-l-b2-q5",
      "type": "mcq",
      "question": "What should a nurse do if interrupted anyway?",
      "options": [
       "Skip the check",
       "Continue from memory",
       "Restart the checks from the beginning"
      ],
      "answer": 2,
      "explanationEs": "Correcta: reiniciar las comprobaciones desde el principio. Clave: «rather than trying to remember» descarta continuar de memoria.",
      "evidence": "restart your checks from the beginning"
     }
    ]
   },
   {
    "id": "oet-l-c1",
    "part": "C",
    "title": "Presentation: preventing delirium",
    "titleEs": "Presentación: prevención del delirio",
    "setting": "A presentation to healthcare staff. Listen for main ideas and detail.",
    "settingEs": "Presentación (Parte C): ideas principales y detalles.",
    "script": "Speaker: Delirium is a sudden state of confusion that affects up to one in three older patients admitted to hospital. It is often mistaken for dementia, but unlike dementia, which develops slowly, delirium comes on over hours or days and tends to fluctuate during the day. The most important point is that delirium is usually a sign of an underlying physical problem — an infection, dehydration, pain, or a new medicine. Treating the confusion itself without finding the cause will not work. Prevention is surprisingly simple. Trials show that a bundle of basic measures — helping patients drink enough, mobilising early, ensuring glasses and hearing aids are used, and protecting sleep at night — can reduce delirium by about a third. Sedative medicines, by contrast, often make delirium worse and should be a last resort, reserved for patients who are a danger to themselves. Families are our best early-warning system. A daughter who says, 'Mum is not herself today,' is frequently right, and that comment should trigger a formal assessment the same shift, not the next day.",
    "questions": [
     {
      "id": "oet-l-c1-q1",
      "type": "mcq",
      "question": "How does delirium differ from dementia?",
      "options": [
       "Dementia comes on over hours",
       "Delirium develops suddenly and fluctuates",
       "Delirium only affects young patients"
      ],
      "answer": 1,
      "explanationEs": "Correcta: el delirio es brusco (horas/días) y fluctúa; la demencia es lenta. Clave: en Parte C, el contraste «unlike» suele ser pregunta segura.",
      "evidence": "delirium comes on over hours or days and tends to fluctuate"
     },
     {
      "id": "oet-l-c1-q2",
      "type": "mcq",
      "question": "What is the speaker's most important point?",
      "options": [
       "Sedatives cure delirium",
       "Families cause confusion",
       "Delirium usually signals an underlying physical problem"
      ],
      "answer": 2,
      "explanationEs": "Correcta: hay que buscar la causa física (infección, deshidratación, dolor, fármaco). Clave: «The most important point is…» anuncia la idea central.",
      "evidence": "sign of an underlying physical problem"
     },
     {
      "id": "oet-l-c1-q3",
      "type": "mcq",
      "question": "By how much can the prevention bundle reduce delirium?",
      "options": [
       "It eliminates delirium completely",
       "By about a third",
       "By about a tenth"
      ],
      "answer": 1,
      "explanationEs": "Correcta: alrededor de un tercio. Clave: cifra exacta tras «reduce … by». No es eliminación total.",
      "evidence": "reduce delirium by about a third"
     },
     {
      "id": "oet-l-c1-q4",
      "type": "mcq",
      "question": "What does the speaker say about sedative medicines?",
      "options": [
       "They are first-line treatment",
       "They often worsen delirium and are a last resort",
       "They prevent dehydration"
      ],
      "answer": 1,
      "explanationEs": "Correcta: suelen empeorar el delirio; solo como último recurso si hay peligro. Clave: «by contrast» opone sedantes al paquete preventivo.",
      "evidence": "often make delirium worse and should be a last resort"
     },
     {
      "id": "oet-l-c1-q5",
      "type": "mcq",
      "question": "Why are families described as an early-warning system?",
      "options": [
       "They can prescribe treatment",
       "They replace nursing observations",
       "They notice when a relative is 'not herself' and this should trigger same-shift assessment"
      ],
      "answer": 2,
      "explanationEs": "Correcta: la familia detecta el cambio sutil y debe activar valoración en el mismo turno. Clave: el ejemplo citado («Mum is not herself») ilustra la idea.",
      "evidence": "should trigger a formal assessment the same shift"
     }
    ]
   },
   {
    "id": "oet-l-c2",
    "part": "C",
    "title": "Interview: telehealth for heart failure",
    "titleEs": "Entrevista: telemonitorización en insuficiencia cardiaca",
    "setting": "An interview with a community heart-failure nurse.",
    "settingEs": "Entrevista (Parte C): seguimiento domiciliario a distancia.",
    "script": "Interviewer: You run a telehealth service for heart-failure patients. How does it work? Nurse: Each patient has scales and a blood-pressure monitor at home. Every morning they weigh themselves and send the readings through a simple tablet. Weight is our earliest warning sign. If someone gains more than two kilograms in three days, it usually means fluid is building up, long before they feel breathless. Interviewer: What happens when the readings look worrying? Nurse: An alert appears on our dashboard. A nurse phones the patient that day, asks about salt intake and whether they have missed any water tablets, and we can often adjust the dose over the phone with the doctor's agreement. In our first year, emergency admissions among monitored patients fell by twenty-five per cent compared with the previous year. Interviewer: Is the technology suitable for everyone? Nurse: Not everyone. Patients with advanced dementia may struggle, and a few simply prefer face-to-face visits. But most patients, including people in their eighties, manage the tablet after one training session at home. The real benefit is confidence: patients tell us they feel watched over, so they call earlier instead of waiting until they are seriously unwell.",
    "questions": [
     {
      "id": "oet-l-c2-q1",
      "type": "mcq",
      "question": "What do patients send every morning?",
      "options": [
       "Weight and blood-pressure readings",
       "A food diary only",
       "Blood test results"
      ],
      "answer": 0,
      "explanationEs": "Correcta: peso y tensión arterial mediante tableta. Clave: enumera los dos aparatos: báscula y tensiómetro.",
      "evidence": "weigh themselves and send the readings"
     },
     {
      "id": "oet-l-c2-q2",
      "type": "mcq",
      "question": "What weight change is an early warning sign?",
      "options": [
       "More than 2 kg gained in three days",
       "Any change at all",
       "Losing 2 kg in a week"
      ],
      "answer": 0,
      "explanationEs": "Correcta: +2 kg en 3 días sugiere retención de líquidos antes de la disnea. Clave: cifra + plazo, ambos necesarios.",
      "evidence": "more than two kilograms in three days"
     },
     {
      "id": "oet-l-c2-q3",
      "type": "mcq",
      "question": "What happens after an alert?",
      "options": [
       "The patient is admitted immediately",
       "Nothing until the next clinic visit",
       "A nurse phones that day and the dose may be adjusted by phone"
      ],
      "answer": 2,
      "explanationEs": "Correcta: llamada el mismo día y posible ajuste de diurético con acuerdo médico. Clave: secuencia alerta→llamada→ajuste.",
      "evidence": "A nurse phones the patient that day"
     },
     {
      "id": "oet-l-c2-q4",
      "type": "mcq",
      "question": "What happened to emergency admissions in the first year?",
      "options": [
       "They fell by 25%",
       "They stayed the same",
       "They rose by 25%"
      ],
      "answer": 0,
      "explanationEs": "Correcta: bajaron un 25 % frente al año anterior. Clave: «fell by» = disminuyeron; no confundir con «rose».",
      "evidence": "emergency admissions … fell by twenty-five per cent"
     },
     {
      "id": "oet-l-c2-q5",
      "type": "mcq",
      "question": "Who may the technology not suit?",
      "options": [
       "Patients with advanced dementia or those preferring face-to-face visits",
       "People in their eighties",
       "Patients with tablets"
      ],
      "answer": 0,
      "explanationEs": "Correcta: demencia avanzada o preferencia por visita presencial. Los octogenarios, en general, sí lo manejan tras una sesión. Clave: el distractor invierte lo dicho.",
      "evidence": "Patients with advanced dementia may struggle"
     }
    ]
   }
  ],
  "reading": [
   {
    "id": "oet-r-a1",
    "part": "A",
    "title": "Triage and observation chart",
    "titleEs": "Tabla de triaje y constantes",
    "setting": "Expeditious reading: find the information quickly.",
    "settingEs": "Lectura rápida (Parte A): localiza el dato sin leer todo con calma.",
    "text": "EMERGENCY DEPARTMENT — TRIAGE CATEGORIES. Category 1 (immediate): airway threat, uncontrolled bleeding, or unconsciousness. Continuous monitoring; vital signs every 15 minutes. Category 2 (very urgent): severe pain, suspected stroke, or chest pain. Assessment within 10 minutes; vital signs every 30 minutes. Category 3 (urgent): fractured limb, moderate pain, or persistent vomiting. Assessment within 30 minutes; vital signs hourly. Category 4 (standard): minor wounds, mild pain, or sore throat. Assessment within 60 minutes; vital signs every 4 hours. Category 5 (non-urgent): prescription requests and long-standing minor problems. Assessment within 120 minutes. NOTE: Any patient whose condition worsens must be re-triaged immediately, whatever the original category. Children under five with a temperature above 38.5°C are upgraded one category.",
    "questions": [
     {
      "id": "oet-r-a1-q1",
      "type": "mcq",
      "question": "How often are vital signs recorded for a Category 1 patient?",
      "options": [
       "Every 30 minutes",
       "Every 15 minutes",
       "Every hour"
      ],
      "answer": 1,
      "explanationEs": "Correcta: cada 15 minutos. Clave Parte A: ve directo a «Category 1» y lee solo esa línea; no leas todo el texto.",
      "evidence": "vital signs every 15 minutes"
     },
     {
      "id": "oet-r-a1-q2",
      "type": "mcq",
      "question": "Within what time should a patient with a fractured limb be assessed?",
      "options": [
       "30 minutes",
       "60 minutes",
       "10 minutes"
      ],
      "answer": 0,
      "explanationEs": "Correcta: fractura = Categoría 3, valoración en 30 minutos. Clave: primero localiza la categoría, luego el tiempo de esa fila.",
      "evidence": "Category 3 (urgent): fractured limb … within 30 minutes"
     },
     {
      "id": "oet-r-a1-q3",
      "type": "mcq",
      "question": "A patient with suspected stroke belongs to which category?",
      "options": [
       "Category 1",
       "Category 2",
       "Category 3"
      ],
      "answer": 1,
      "explanationEs": "Correcta: Categoría 2 (muy urgente), junto a dolor torácico y dolor severo. Clave: busca la palabra «stroke» y mira hacia atrás la categoría.",
      "evidence": "Category 2 … suspected stroke"
     },
     {
      "id": "oet-r-a1-q4",
      "type": "mcq",
      "question": "What must happen if a patient's condition worsens?",
      "options": [
       "Wait for the original target time",
       "Be re-triaged immediately",
       "Be moved to Category 5"
      ],
      "answer": 1,
      "explanationEs": "Correcta: re-triaje inmediato sea cual sea la categoría inicial. Clave: las notas con «NOTE» suelen contener la excepción preguntada.",
      "evidence": "re-triaged immediately"
     },
     {
      "id": "oet-r-a1-q5",
      "type": "mcq",
      "question": "A four-year-old with a temperature of 39°C is initially Category 4. What happens?",
      "options": [
       "The child is upgraded to Category 3",
       "Nothing changes",
       "The child is sent home"
      ],
      "answer": 0,
      "explanationEs": "Correcta: menor de 5 años con >38,5 °C sube una categoría: de 4 a 3. Clave: aplica la regla al caso, no copies la regla literal.",
      "evidence": "upgraded one category"
     }
    ]
   },
   {
    "id": "oet-r-a2",
    "part": "A",
    "title": "Insulin storage and administration guide",
    "titleEs": "Guía de conservación y administración de insulina",
    "setting": "Expeditious reading: find the information quickly.",
    "settingEs": "Lectura rápida (Parte A): busca cifras y plazos.",
    "text": "INSULIN — STORAGE AND USE. Unopened insulin must be kept in the fridge between 2°C and 8°C and must never be frozen; frozen insulin must be discarded even if it looks normal after thawing. The pen currently in use may be kept at room temperature (below 25°C) for a maximum of 28 days; write the opening date on the label. Before each injection, check the expiry date and inspect the liquid: clear insulins must remain clear, and cloudy insulins must be gently rolled between the palms ten times — never shaken, as shaking creates bubbles and inaccurate doses. Inject into the abdomen, thigh or upper arm, rotating sites within the same area to prevent lipohypertrophy. Needles are single-use only and must go directly into a sharps container. If a dose is missed, patients should follow their individual plan and must never double the next dose without medical advice.",
    "questions": [
     {
      "id": "oet-r-a2-q1",
      "type": "mcq",
      "question": "At what temperature must unopened insulin be stored?",
      "options": [
       "Between 2°C and 8°C",
       "Below 0°C",
       "At room temperature"
      ],
      "answer": 0,
      "explanationEs": "Correcta: nevera entre 2 y 8 °C. Clave: «unopened» ≠ «in use»; cada estado tiene su temperatura.",
      "evidence": "between 2°C and 8°C"
     },
     {
      "id": "oet-r-a2-q2",
      "type": "mcq",
      "question": "What must be done with insulin that has been frozen?",
      "options": [
       "Discard it",
       "Warm it slowly and use it",
       "Use it if it looks normal"
      ],
      "answer": 0,
      "explanationEs": "Correcta: desecharla aunque parezca normal tras descongelar. Clave: «even if» marca la trampa: el aspecto no salva el producto.",
      "evidence": "frozen insulin must be discarded"
     },
     {
      "id": "oet-r-a2-q3",
      "type": "mcq",
      "question": "How long may the pen in use be kept at room temperature?",
      "options": [
       "7 days",
       "3 months",
       "28 days"
      ],
      "answer": 2,
      "explanationEs": "Correcta: máximo 28 días por debajo de 25 °C, con fecha de apertura en la etiqueta. Clave: cifra + condición van juntas.",
      "evidence": "maximum of 28 days"
     },
     {
      "id": "oet-r-a2-q4",
      "type": "mcq",
      "question": "How should cloudy insulin be mixed?",
      "options": [
       "Rolled gently between the palms ten times",
       "Heated in warm water",
       "Shaken vigorously"
      ],
      "answer": 0,
      "explanationEs": "Correcta: rodar suavemente 10 veces; nunca agitar (burbujas y dosis inexactas). Clave: «never shaken» descarta la opción tentadora.",
      "evidence": "gently rolled between the palms ten times"
     },
     {
      "id": "oet-r-a2-q5",
      "type": "mcq",
      "question": "What should a patient never do after missing a dose, without medical advice?",
      "options": [
       "Rotate injection sites",
       "Double the next dose",
       "Use a new needle"
      ],
      "answer": 1,
      "explanationEs": "Correcta: nunca duplicar la siguiente dosis sin consejo médico. Clave: busca «never» en el texto: ahí suele estar la respuesta.",
      "evidence": "never double the next dose"
     }
    ]
   },
   {
    "id": "oet-r-b1",
    "part": "B",
    "title": "Email: new falls-prevention protocol",
    "titleEs": "Correo: nuevo protocolo de prevención de caídas",
    "setting": "Workplace text. Read and choose the best answer.",
    "settingEs": "Texto laboral (Parte B): correo interno.",
    "text": "Subject: Falls-prevention protocol — effective 1 June. Dear colleagues, From 1 June, every patient aged 65 or over, and any younger patient with a history of falls, must have a falls-risk assessment completed within six hours of admission. Patients assessed as high risk will wear a yellow wristband and must be offered supervised toileting at least every two hours during the day. Bed rails are not a substitute for supervision and should only be used after an individual assessment, as patients may climb over them and fall from a greater height. Please also ensure call bells are within reach and that patients wear non-slip footwear when mobilising. Any fall, even without injury, must be reported on the incident system before the end of the shift so that patterns can be identified. Training sessions will run at 14:00 on 28 and 29 May in the education room; ward managers should release at least two staff per shift to attend. — Falls Prevention Team",
    "questions": [
     {
      "id": "oet-r-b1-q1",
      "type": "mcq",
      "question": "What is the main purpose of this email?",
      "options": [
       "To introduce a falls-prevention protocol and its requirements",
       "To report a fall",
       "To announce training only"
      ],
      "answer": 0,
      "explanationEs": "Correcta: presentar el protocolo completo (valoración, pulsera, supervisión, registro). La formación es solo un detalle final. Clave: la idea principal cubre todo el texto, no el último párrafo.",
      "evidence": "Falls-prevention protocol — effective 1 June"
     },
     {
      "id": "oet-r-b1-q2",
      "type": "mcq",
      "question": "Who must have a falls-risk assessment within six hours?",
      "options": [
       "Every patient",
       "Patients 65+ and younger patients with a history of falls",
       "Only patients who have fallen in hospital"
      ],
      "answer": 1,
      "explanationEs": "Correcta: ≥65 años o más jóvenes con antecedentes de caídas. Clave: «and any younger patient with…» amplía el grupo; no lo recortes.",
      "evidence": "aged 65 or over, and any younger patient with a history of falls"
     },
     {
      "id": "oet-r-b1-q3",
      "type": "mcq",
      "question": "What must high-risk patients be offered during the day?",
      "options": [
       "Bed rails at all times",
       "A yellow wristband only",
       "Supervised toileting at least every two hours"
      ],
      "answer": 2,
      "explanationEs": "Correcta: acompañamiento al baño cada 2 horas como mínimo, además de pulsera amarilla. Clave: la pulsera identifica; la acción preventiva es la supervisión.",
      "evidence": "supervised toileting at least every two hours"
     },
     {
      "id": "oet-r-b1-q4",
      "type": "mcq",
      "question": "Why are bed rails not a substitute for supervision?",
      "options": [
       "They break easily",
       "Patients may climb over them and fall from a greater height",
       "They are too expensive"
      ],
      "answer": 1,
      "explanationEs": "Correcta: el paciente puede trepar y caer desde más altura. Clave: la razón viene tras «as» (= porque).",
      "evidence": "climb over them and fall from a greater height"
     },
     {
      "id": "oet-r-b1-q5",
      "type": "mcq",
      "question": "When must a fall without injury be reported?",
      "options": [
       "Before the end of the shift",
       "Within a week",
       "Only if the patient complains"
      ],
      "answer": 0,
      "explanationEs": "Correcta: antes de terminar el turno, aunque no haya lesión, para detectar patrones. Clave: «even without injury» elimina la excusa de no registrar.",
      "evidence": "before the end of the shift"
     }
    ]
   },
   {
    "id": "oet-r-b2",
    "part": "B",
    "title": "Notice: staff influenza vaccination",
    "titleEs": "Aviso: vacunación antigripal del personal",
    "setting": "Workplace text. Read and choose the best answer.",
    "settingEs": "Texto laboral (Parte B): aviso al personal.",
    "text": "STAFF FLU VACCINATION — PROTECT YOUR PATIENTS AND YOURSELF. Free influenza vaccination is available to all staff, including agency and part-time workers, in Occupational Health (Level 2) from 6 to 31 October, Monday to Friday, 08:00–16:00. No appointment is needed, but please bring your staff ID badge. Night staff can attend the special sessions on 14 and 21 October between 20:00 and 22:00. Vaccination is particularly important for staff working with elderly, pregnant or immunocompromised patients, who may develop severe complications from influenza. If you have a severe egg allergy or have previously had a serious reaction to a flu vaccine, speak to the Occupational Health nurse before vaccination, as an alternative vaccine may be required. Staff who decline vaccination are asked to complete a short declination form so that uptake can be monitored accurately. Last year, wards with uptake above 80% recorded fewer flu-related staff absences than wards with lower uptake.",
    "questions": [
     {
      "id": "oet-r-b2-q1",
      "type": "mcq",
      "question": "Who can receive the free vaccination?",
      "options": [
       "All staff, including agency and part-time workers",
       "Only doctors",
       "Only full-time nurses"
      ],
      "answer": 0,
      "explanationEs": "Correcta: todo el personal, incluido temporal y a tiempo parcial. Clave: «including» añade grupos que el distractor excluye.",
      "evidence": "including agency and part-time workers"
     },
     {
      "id": "oet-r-b2-q2",
      "type": "mcq",
      "question": "What must staff bring?",
      "options": [
       "Their vaccination record from childhood",
       "Their staff ID badge",
       "An appointment letter"
      ],
      "answer": 1,
      "explanationEs": "Correcta: la tarjeta identificativa; no hace falta cita. Clave: «No appointment is needed, but…» — lo que sigue al «but» es el requisito.",
      "evidence": "bring your staff ID badge"
     },
     {
      "id": "oet-r-b2-q3",
      "type": "mcq",
      "question": "How are night staff accommodated?",
      "options": [
       "They must come at 08:00",
       "Special evening sessions on 14 and 21 October",
       "They cannot be vaccinated"
      ],
      "answer": 1,
      "explanationEs": "Correcta: sesiones especiales 20:00–22:00 dos días. Clave: busca «Night staff» y lee su frase completa.",
      "evidence": "special sessions on 14 and 21 October"
     },
     {
      "id": "oet-r-b2-q4",
      "type": "mcq",
      "question": "Who should speak to the nurse before vaccination?",
      "options": [
       "Staff with a severe egg allergy or previous serious reaction",
       "Staff over 65",
       "Agency workers"
      ],
      "answer": 0,
      "explanationEs": "Correcta: alergia grave al huevo o reacción previa seria; puede necesitarse vacuna alternativa. Clave: condición + acción van en la misma frase.",
      "evidence": "severe egg allergy or … serious reaction"
     },
     {
      "id": "oet-r-b2-q5",
      "type": "mcq",
      "question": "Why are declination forms requested?",
      "options": [
       "To punish staff",
       "To order more vaccine",
       "To monitor uptake accurately"
      ],
      "answer": 2,
      "explanationEs": "Correcta: para medir la cobertura con precisión. Clave: «so that» introduce la finalidad.",
      "evidence": "so that uptake can be monitored accurately"
     }
    ]
   },
   {
    "id": "oet-r-c1",
    "part": "C",
    "title": "Article: nurse-led clinics for chronic disease",
    "titleEs": "Artículo: consultas lideradas por enfermería",
    "setting": "Longer text. Read for main ideas, detail and inference.",
    "settingEs": "Texto largo (Parte C): idea principal, detalle e inferencia.",
    "text": "For decades, the management of long-term conditions such as diabetes and hypertension was seen as the exclusive territory of doctors. That picture is changing. In many health systems, experienced nurses now run their own clinics, reviewing blood results, adjusting medication within agreed protocols, and referring patients onward when problems fall outside their scope.\n\nCritics initially feared that quality would suffer. The evidence, however, has been reassuring. Studies comparing nurse-led and doctor-led care for stable chronic disease generally find similar clinical outcomes, while patient satisfaction is often higher in nurse-led clinics, largely because appointments tend to be longer and explanations more detailed.\n\nThe benefits are not only clinical. By taking on routine reviews, nurses release doctors to concentrate on complex or undiagnosed cases, which can shorten waiting times across the whole service. Yet the model is not a cheap substitute for medical care. Nurse-led clinics work best when nurses receive advanced training, have rapid access to medical advice, and are not overloaded with unrealistic caseloads. Where those conditions are absent, the same clinics can become a source of stress and risk.\n\nThe question, then, is not whether nurses can manage chronic disease — the evidence suggests they can — but whether health systems are willing to invest in the training and support that make such clinics safe.",
    "questions": [
     {
      "id": "oet-r-c1-q1",
      "type": "mcq",
      "question": "What is the main idea of the article?",
      "options": [
       "Doctors should stop seeing chronic patients",
       "Nurses need no extra training",
       "Nurse-led clinics can work well if properly supported"
      ],
      "answer": 2,
      "explanationEs": "Correcta: funcionan bien con formación y apoyo. La conclusión final condiciona el éxito a la inversión. Clave: la idea principal recoge la condición, no solo el entusiasmo.",
      "evidence": "invest in the training and support that make such clinics safe"
     },
     {
      "id": "oet-r-c1-q2",
      "type": "mcq",
      "question": "What did critics initially fear?",
      "options": [
       "That quality of care would suffer",
       "Longer appointments",
       "Higher satisfaction"
      ],
      "answer": 0,
      "explanationEs": "Correcta: temían pérdida de calidad; la evidencia fue tranquilizadora. Clave: «initially feared» frente a «however» marca el giro.",
      "evidence": "Critics initially feared that quality would suffer"
     },
     {
      "id": "oet-r-c1-q3",
      "type": "mcq",
      "question": "Why is patient satisfaction often higher in nurse-led clinics?",
      "options": [
       "Medicines are free",
       "Doctors are absent",
       "Appointments are longer and explanations more detailed"
      ],
      "answer": 2,
      "explanationEs": "Correcta: más tiempo y explicaciones más detalladas. Clave: la causa viene tras «largely because».",
      "evidence": "appointments tend to be longer and explanations more detailed"
     },
     {
      "id": "oet-r-c1-q4",
      "type": "mcq",
      "question": "How do nurse-led clinics help the wider service?",
      "options": [
       "They reduce the need for training",
       "They release doctors for complex cases, possibly shortening waits",
       "They replace all doctors"
      ],
      "answer": 1,
      "explanationEs": "Correcta: liberan a los médicos para casos complejos y pueden acortar esperas. Clave: «release doctors to concentrate on…».",
      "evidence": "release doctors to concentrate on complex or undiagnosed cases"
     },
     {
      "id": "oet-r-c1-q5",
      "type": "mcq",
      "question": "The writer warns that nurse-led clinics are NOT…",
      "options": [
       "supported by evidence",
       "popular with patients",
       "a cheap substitute for medical care"
      ],
      "answer": 2,
      "explanationEs": "Correcta: no son un sustituto barato; sin formación/apoyo generan estrés y riesgo. Clave: «Yet» introduce la advertencia clave del artículo.",
      "evidence": "not a cheap substitute for medical care"
     }
    ]
   },
   {
    "id": "oet-r-c2",
    "part": "C",
    "title": "Article: sleep in hospital",
    "titleEs": "Artículo: el sueño en el hospital",
    "setting": "Longer text. Read for main ideas, detail and inference.",
    "settingEs": "Texto largo (Parte C): sueño, ruido y recuperación.",
    "text": "Ask hospital patients what they remember most about their stay and many will mention the nights: alarms, bright lights, conversations at the nurses' station, and observations taken just as sleep finally arrives. Research suggests that inpatients sleep, on average, far less than they do at home, and that their sleep is fragmented into short, shallow periods.\n\nThis matters because sleep is not merely rest. During deep sleep the body releases growth hormone, consolidates memory and regulates the immune system. Patients deprived of sleep report more pain, heal more slowly and are more likely to develop delirium, particularly if they are older. Poor sleep may therefore lengthen hospital stays, increasing costs as well as suffering.\n\nSome disturbance is unavoidable: a deteriorating patient must be observed, whatever the hour. But much night-time noise is habitual rather than necessary. Hospitals that have introduced quiet hours, dimmed corridor lighting, clustered routine observations together and offered earplugs and eye masks have reported better patient sleep without compromising safety.\n\nThe deeper lesson is cultural. Sleep has traditionally been treated as what happens between treatments. The evidence increasingly suggests it should be regarded as a treatment in itself — one that is inexpensive, free of side effects, and too valuable to interrupt without good reason.",
    "questions": [
     {
      "id": "oet-r-c2-q1",
      "type": "mcq",
      "question": "According to the article, hospital patients' sleep is…",
      "options": [
       "longer than at home",
       "only disturbed by pain",
       "shorter and fragmented"
      ],
      "answer": 2,
      "explanationEs": "Correcta: duermen menos y con sueño fragmentado y superficial. Clave: dos adjetivos («short, shallow») resumen el hallazgo.",
      "evidence": "fragmented into short, shallow periods"
     },
     {
      "id": "oet-r-c2-q2",
      "type": "mcq",
      "question": "Why does poor sleep matter clinically?",
      "options": [
       "Sleep-deprived patients report more pain, heal slower and risk delirium",
       "It only affects mood",
       "It improves memory"
      ],
      "answer": 0,
      "explanationEs": "Correcta: más dolor, cicatrización lenta y delirio, sobre todo en mayores. Clave: enumera las tres consecuencias del párrafo 2.",
      "evidence": "report more pain, heal more slowly and are more likely to develop delirium"
     },
     {
      "id": "oet-r-c2-q3",
      "type": "mcq",
      "question": "What does the writer say about night-time disturbance?",
      "options": [
       "Much of it is habitual rather than necessary",
       "All of it is unavoidable",
       "Alarms should be switched off"
      ],
      "answer": 0,
      "explanationEs": "Correcta: parte es inevitable (paciente que empeora), pero mucho ruido es costumbre. Clave: contraste «unavoidable» vs «habitual».",
      "evidence": "much night-time noise is habitual rather than necessary"
     },
     {
      "id": "oet-r-c2-q4",
      "type": "mcq",
      "question": "Which measures have improved sleep without compromising safety?",
      "options": [
       "Sedating every patient",
       "Quiet hours, dim lighting, clustered observations, earplugs and eye masks",
       "Cancelling all observations"
      ],
      "answer": 1,
      "explanationEs": "Correcta: el paquete de medidas citado. Clave: la lista completa es la respuesta; las otras opciones exageran.",
      "evidence": "quiet hours, dimmed corridor lighting, clustered routine observations"
     },
     {
      "id": "oet-r-c2-q5",
      "type": "mcq",
      "question": "The writer's final view is that sleep should be treated as…",
      "options": [
       "what happens between treatments",
       "a luxury",
       "a treatment in itself"
      ],
      "answer": 2,
      "explanationEs": "Correcta: un tratamiento en sí mismo, barato y sin efectos secundarios. Clave: la última frase es la tesis; «traditionally» marca la visión superada.",
      "evidence": "regarded as a treatment in itself"
     }
    ]
   }
  ],
  "writing": [
   {
    "id": "oet-w-1",
    "type": "referral",
    "title": "Diabetic foot ulcer — referral to podiatry",
    "titleEs": "Úlcera de pie diabético: derivación a podología",
    "task": "Write a referral letter to the podiatry service (180–200 words).",
    "objectiveEs": "Derivar a podología a un paciente diabético con úlcera plantar que no cicatriza, pidiendo valoración urgente y consejo sobre descarga y curas.",
    "patient": {
     "name": "Mr James Carter",
     "age": 68,
     "summary": "Type 2 diabetes, plantar ulcer right foot"
    },
    "clinicalNotes": [
     "68-year-old man, type 2 diabetes for 12 years, hypertension",
     "Plantar ulcer under right first metatarsal head, present 6 weeks, 2 cm, shallow, moderate exudate",
     "Peripheral neuropathy: reduced sensation both feet; pedal pulses present",
     "No fever; surrounding skin slightly red, no spreading cellulitis",
     "HbA1c 8.1% (poor control); on metformin 1 g twice daily, gliclazide 80 mg daily",
     "Dressings changed twice weekly at clinic; offloading advice given but he works standing in a warehouse",
     "Smoker, 10 cigarettes/day; lives with wife"
    ],
    "checklist": [
     {
      "criterion": "Purpose",
      "criterionEs": "Propósito",
      "checkEs": "¿La primera frase dice que derivas y por qué (úlcera que no cicatriza en 6 semanas)?"
     },
     {
      "criterion": "Content",
      "criterionEs": "Contenido",
      "checkEs": "¿Incluyes tamaño, localización, duración, neuropatía, pulsos, HbA1c, medicación y tabaquismo, sin copiar notas irrelevantes?"
     },
     {
      "criterion": "Conciseness & Clarity",
      "criterionEs": "Concisión y claridad",
      "checkEs": "¿Cada dato ayuda a podología a decidir urgencia y tratamiento? Elimina repeticiones."
     },
     {
      "criterion": "Genre & Style",
      "criterionEs": "Género y estilo",
      "checkEs": "Tono formal y profesional; sin contracciones; «I would be grateful if you could…»."
     },
     {
      "criterion": "Organisation & Layout",
      "criterionEs": "Organización y formato",
      "checkEs": "Párrafos: motivo → historia clínica → tratamiento actual → petición concreta y cierre."
     },
     {
      "criterion": "Language",
      "criterionEs": "Lenguaje",
      "checkEs": "Pasado para historia, presente para estado actual; ortografía de «ulcer, neuropathy, exudate»."
     }
    ],
    "modelLetter": "Dear Podiatry Team,\n\nRe: Mr James Carter, aged 68\n\nI am writing to refer Mr Carter, who has a non-healing plantar ulcer under the first metatarsal head of his right foot, for urgent assessment and advice on offloading and wound management.\n\nMr Carter has had type 2 diabetes for twelve years and hypertension. The ulcer, which measures approximately 2 cm, has been present for six weeks despite twice-weekly dressings at our clinic. It is shallow with moderate exudate. The surrounding skin is slightly red, but there is no spreading cellulitis and he is afebrile. He has peripheral neuropathy with reduced sensation in both feet, although pedal pulses are palpable. His most recent HbA1c was 8.1%, indicating poor glycaemic control. He takes metformin 1 g twice daily and gliclazide 80 mg daily, and he continues to smoke ten cigarettes a day.\n\nOffloading is difficult because Mr Carter works standing in a warehouse. I would be grateful if you could assess the ulcer, advise on appropriate offloading and dressings, and indicate whether vascular review is required. Please do not hesitate to contact me if further information would be helpful.\n\nYours faithfully,\nCommunity Nurse",
    "keyPhrases": [
     {
      "en": "I am writing to refer … for urgent assessment.",
      "es": "Le escribo para derivar a … para valoración urgente."
     },
     {
      "en": "despite twice-weekly dressings",
      "es": "a pesar de las curas dos veces por semana"
     },
     {
      "en": "I would be grateful if you could advise on…",
      "es": "Le agradecería que aconsejara sobre…"
     }
    ]
   },
   {
    "id": "oet-w-2",
    "type": "referral",
    "title": "COPD — referral to pulmonary rehabilitation",
    "titleEs": "EPOC: derivación a rehabilitación pulmonar",
    "task": "Write a referral letter to the pulmonary rehabilitation service (180–200 words).",
    "objectiveEs": "Derivar a rehabilitación pulmonar a una paciente con EPOC estable pero con disnea de esfuerzo que limita su vida diaria.",
    "patient": {
     "name": "Mrs Rosa Delgado",
     "age": 71,
     "summary": "COPD, exertional breathlessness"
    },
    "clinicalNotes": [
     "71-year-old woman, COPD diagnosed 5 years ago, ex-smoker (quit 2019)",
     "Breathless walking 100 m on the flat; has stopped shopping alone",
     "Two exacerbations last year, none in past 4 months; no home oxygen",
     "Inhalers: tiotropium daily, salbutamol as required; technique checked, good",
     "BMI 21; appetite reduced, lost 3 kg in 6 months",
     "Anxious about breathlessness, avoids activity, low mood",
     "Lives alone, daughter nearby; keen to improve fitness"
    ],
    "checklist": [
     {
      "criterion": "Purpose",
      "criterionEs": "Propósito",
      "checkEs": "¿Pides rehabilitación pulmonar en la primera frase y dices para qué (disnea que limita)?"
     },
     {
      "criterion": "Content",
      "criterionEs": "Contenido",
      "checkEs": "¿Incluyes distancia que camina, exacerbaciones, inhaladores, peso, ánimo y situación social relevante?"
     },
     {
      "criterion": "Conciseness & Clarity",
      "criterionEs": "Concisión y claridad",
      "checkEs": "¿Evitas listar toda su historia? Solo datos que afectan al programa de rehabilitación."
     },
     {
      "criterion": "Genre & Style",
      "criterionEs": "Género y estilo",
      "checkEs": "Formal; presenta a la paciente como persona motivada, no solo como diagnóstico."
     },
     {
      "criterion": "Organisation & Layout",
      "criterionEs": "Organización y formato",
      "checkEs": "Motivo → estado respiratorio → factores asociados (peso/ánimo) → petición y cierre."
     },
     {
      "criterion": "Language",
      "criterionEs": "Lenguaje",
      "checkEs": "«breathless on exertion», «exacerbation», pasado para dejar de fumar."
     }
    ],
    "modelLetter": "Dear Pulmonary Rehabilitation Team,\n\nRe: Mrs Rosa Delgado, aged 71\n\nI am writing to refer Mrs Delgado, who has chronic obstructive pulmonary disease, for assessment for your pulmonary rehabilitation programme. She is increasingly limited by breathlessness and is keen to improve her fitness.\n\nMrs Delgado was diagnosed five years ago and stopped smoking in 2019. She becomes breathless after walking approximately 100 metres on the flat and has stopped shopping alone. She had two exacerbations last year but none in the past four months, and she does not use home oxygen. Her inhaler technique with tiotropium and salbutamol has been checked and is good.\n\nHer body mass index is 21, and she has lost 3 kg in six months because of a reduced appetite. She is anxious about breathlessness, avoids activity and describes low mood, which further reduces her exercise tolerance. She lives alone, although her daughter lives nearby and is supportive.\n\nI would be grateful if you could assess her suitability for rehabilitation, including exercise and nutritional support. She has not attended rehabilitation before and understands that the programme involves group exercise and education sessions. Thank you for your assistance.\n\nYours faithfully,\nPractice Nurse",
    "keyPhrases": [
     {
      "en": "increasingly limited by breathlessness",
      "es": "cada vez más limitada por la disnea"
     },
     {
      "en": "keen to improve her fitness",
      "es": "con ganas de mejorar su forma física"
     },
     {
      "en": "assess her suitability for…",
      "es": "valorar su idoneidad para…"
     }
    ]
   },
   {
    "id": "oet-w-3",
    "type": "discharge",
    "title": "Hip replacement — discharge to GP",
    "titleEs": "Prótesis de cadera: alta al médico de familia",
    "task": "Write a discharge letter to the patient's GP (180–200 words).",
    "objectiveEs": "Informar al médico de familia del alta tras prótesis total de cadera: evolución, medicación, precauciones y seguimiento.",
    "patient": {
     "name": "Mrs Helen Brooks",
     "age": 74,
     "summary": "Total hip replacement, discharged home day 4"
    },
    "clinicalNotes": [
     "74-year-old woman, right total hip replacement 12 May, uncomplicated",
     "Mobilising with frame, 30 m; stairs assessed by physiotherapy",
     "Wound dry, clips to be removed by district nurse on 26 May",
     "Pain controlled: paracetamol regular, codeine as required",
     "Anticoagulant: rivaroxaban 10 mg daily for 28 days from surgery",
     "Hip precautions: no flexion >90°, do not cross legs, raised toilet seat provided",
     "Lives with husband; daughter visiting daily for 2 weeks",
     "Follow-up: orthopaedic clinic 6 weeks; GP to check haemoglobin in 1 week (mild post-op anaemia)"
    ],
    "checklist": [
     {
      "criterion": "Purpose",
      "criterionEs": "Propósito",
      "checkEs": "¿La primera frase anuncia el alta, la operación y la fecha?"
     },
     {
      "criterion": "Content",
      "criterionEs": "Contenido",
      "checkEs": "¿Incluyes movilidad, herida/grapas, analgesia, anticoagulación con duración, precauciones y seguimiento?"
     },
     {
      "criterion": "Conciseness & Clarity",
      "criterionEs": "Concisión y claridad",
      "checkEs": "¿Distingues lo que debe hacer el GP (hemoglobina) de lo ya organizado (enfermera, clínica)?"
     },
     {
      "criterion": "Genre & Style",
      "criterionEs": "Género y estilo",
      "checkEs": "Carta de alta formal; instrucciones claras sin tono de orden brusco."
     },
     {
      "criterion": "Organisation & Layout",
      "criterionEs": "Organización y formato",
      "checkEs": "Alta/operación → recuperación → medicación → seguimiento y a quién llamar si hay problemas."
     },
     {
      "criterion": "Language",
      "criterionEs": "Lenguaje",
      "checkEs": "Fechas y dosis exactas; «clips to be removed on…»."
     }
    ],
    "modelLetter": "Dear Dr Shah,\n\nRe: Mrs Helen Brooks, aged 74\n\nI am writing to inform you that Mrs Brooks was discharged home today following an uncomplicated right total hip replacement on 12 May.\n\nShe is mobilising 30 metres with a frame and has been assessed on stairs by the physiotherapy team. Her wound is dry, and the district nurse will remove the clips on 26 May. Pain is well controlled with regular paracetamol and codeine as required. She will continue rivaroxaban 10 mg daily to complete 28 days of thromboprophylaxis from the date of surgery.\n\nMrs Brooks has been advised on hip precautions, including avoiding flexion beyond 90 degrees and not crossing her legs. A raised toilet seat has been provided. She lives with her husband, and her daughter will visit daily for the next two weeks.\n\nShe will attend the orthopaedic clinic in six weeks. As she had mild post-operative anaemia, I would be grateful if you could check her haemoglobin in one week. She has been advised to seek help promptly for wound redness, fever or calf pain.\n\nYours sincerely,\nWard Nurse",
    "keyPhrases": [
     {
      "en": "discharged home today following…",
      "es": "dada de alta hoy tras…"
     },
     {
      "en": "to complete 28 days of thromboprophylaxis",
      "es": "para completar 28 días de tromboprofilaxis"
     },
     {
      "en": "seek help promptly for…",
      "es": "buscar ayuda sin demora si…"
     }
    ]
   },
   {
    "id": "oet-w-4",
    "type": "discharge",
    "title": "Heart failure — discharge to GP",
    "titleEs": "Insuficiencia cardiaca: alta al médico de familia",
    "task": "Write a discharge letter to the patient's GP (180–200 words).",
    "objectiveEs": "Comunicar el alta de un paciente con insuficiencia cardiaca descompensada ya estabilizado: cambios de medicación, peso seco, educación y controles.",
    "patient": {
     "name": "Mr Ahmed Hassan",
     "age": 69,
     "summary": "Acute heart failure, now stable"
    },
    "clinicalNotes": [
     "69-year-old man admitted 8 June with acute decompensated heart failure, breathless, oedema to knees",
     "Treated with IV furosemide; lost 4 kg; now breathless only on exertion, mild ankle oedema",
     "Discharge weight ('dry weight') 78 kg; taught daily weights, fluid restriction 1.5 L/day, low-salt diet",
     "Medication changes: furosemide increased to 40 mg twice daily; bisoprolol started 2.5 mg daily; ramipril continued 5 mg daily",
     "Blood pressure 112/70, potassium normal; renal function slightly worse, GP to recheck U&E in 1 week",
     "Heart-failure nurse follow-up in 2 weeks; advised to seek help if weight up 2 kg in 3 days or breathlessness worsens",
     "Lives with wife; non-smoker"
    ],
    "checklist": [
     {
      "criterion": "Purpose",
      "criterionEs": "Propósito",
      "checkEs": "¿Anuncias alta + diagnóstico + que está estabilizado en la apertura?"
     },
     {
      "criterion": "Content",
      "criterionEs": "Contenido",
      "checkEs": "¿Destacas cambios de medicación (qué subió, qué empezó, qué sigue) y peso seco de 78 kg?"
     },
     {
      "criterion": "Conciseness & Clarity",
      "criterionEs": "Concisión y claridad",
      "checkEs": "¿La educación (peso diario, líquidos, sal) va resumida, no como folleto entero?"
     },
     {
      "criterion": "Genre & Style",
      "criterionEs": "Género y estilo",
      "checkEs": "Formal; las peticiones al GP (analítica en 1 semana) educadas y concretas."
     },
     {
      "criterion": "Organisation & Layout",
      "criterionEs": "Organización y formato",
      "checkEs": "Ingreso/tratamiento → estado al alta → medicación → seguimiento y señales de alarma."
     },
     {
      "criterion": "Language",
      "criterionEs": "Lenguaje",
      "checkEs": "«dry weight», «fluid restriction», comparativos de mejoría."
     }
    ],
    "modelLetter": "Dear Dr Lewis,\n\nRe: Mr Ahmed Hassan, aged 69\n\nI am writing to inform you that Mr Hassan was discharged home today following admission on 8 June with acute decompensated heart failure.\n\nOn admission he was breathless at rest with oedema to his knees. He responded well to intravenous furosemide, losing 4 kg, and is now breathless only on exertion with mild ankle oedema. His discharge, or 'dry', weight is 78 kg. He has been taught to weigh himself daily, restrict fluids to 1.5 litres a day and follow a low-salt diet.\n\nHis furosemide has been increased to 40 mg twice daily, bisoprolol 2.5 mg daily has been commenced, and ramipril 5 mg daily continues. His blood pressure is 112/70 and potassium is normal, although renal function is slightly worse than baseline. I would therefore be grateful if you could recheck his urea and electrolytes in one week.\n\nThe heart-failure nurse will review him in two weeks. He understands to seek help promptly if his weight rises by 2 kg in three days or his breathlessness worsens.\n\nYours sincerely,\nCardiology Ward Nurse",
    "keyPhrases": [
     {
      "en": "responded well to intravenous furosemide",
      "es": "respondió bien a la furosemida intravenosa"
     },
     {
      "en": "has been commenced",
      "es": "se ha iniciado (medicación)"
     },
     {
      "en": "slightly worse than baseline",
      "es": "ligeramente peor que su valor basal"
     }
    ]
   },
   {
    "id": "oet-w-5",
    "type": "transfer",
    "title": "Stroke — transfer to rehabilitation unit",
    "titleEs": "Ictus: traslado a unidad de rehabilitación",
    "task": "Write a transfer letter to the rehabilitation unit (180–200 words).",
    "objectiveEs": "Trasladar a rehabilitación a una paciente tras ictus isquémico: déficits, deglución, movilidad, medicación y necesidades de cuidado.",
    "patient": {
     "name": "Mrs Grace Okafor",
     "age": 66,
     "summary": "Ischaemic stroke, left-sided weakness"
    },
    "clinicalNotes": [
     "66-year-old woman, ischaemic stroke 20 May, left arm and leg weakness",
     "Speech clear; swallowing assessed: normal diet, thin fluids, supervise first mouthfuls",
     "Mobilises 15 m with stick and one assistant; needs help washing/dressing lower body",
     "Continence: continent, needs prompt access to toilet, bedpan at night",
     "Medication: aspirin 75 mg, atorvastatin 40 mg, amlodipine 5 mg daily",
     "Mood low, tearful; husband visits daily, keen to be involved in rehab",
     "Skin intact; falls risk high, call bell in reach",
     "Goal: return home; ground-floor flat, three steps at entrance"
    ],
    "checklist": [
     {
      "criterion": "Purpose",
      "criterionEs": "Propósito",
      "checkEs": "¿La apertura dice traslado a rehabilitación, diagnóstico y fecha del ictus?"
     },
     {
      "criterion": "Content",
      "criterionEs": "Contenido",
      "checkEs": "¿Cubres movilidad, deglución, continencia, medicación, ánimo y riesgo de caídas?"
     },
     {
      "criterion": "Conciseness & Clarity",
      "criterionEs": "Concisión y claridad",
      "checkEs": "¿Cada dato sirve al equipo receptor para planificar cuidados desde el primer día?"
     },
     {
      "criterion": "Genre & Style",
      "criterionEs": "Género y estilo",
      "checkEs": "Formal y empático; la paciente como persona con objetivo (volver a casa)."
     },
     {
      "criterion": "Organisation & Layout",
      "criterionEs": "Organización y formato",
      "checkEs": "Motivo → función actual por sistemas → medicación → contexto social y objetivo."
     },
     {
      "criterion": "Language",
      "criterionEs": "Lenguaje",
      "checkEs": "«needs assistance with…», «supervise», presente para estado actual."
     }
    ],
    "modelLetter": "Dear Rehabilitation Team,\n\nRe: Mrs Grace Okafor, aged 66\n\nI am writing to transfer Mrs Okafor to your unit for rehabilitation following an ischaemic stroke on 20 May, which has left her with left-sided arm and leg weakness.\n\nHer speech is clear, and swallowing assessment confirmed a normal diet with thin fluids, although the first mouthfuls of each meal should be supervised. She mobilises 15 metres with a stick and one assistant and needs help with washing and dressing her lower body. She is continent but requires prompt access to the toilet and uses a bedpan at night. Her skin is intact, but her falls risk is high and she should keep the call bell within reach.\n\nHer medication is aspirin 75 mg, atorvastatin 40 mg and amlodipine 5 mg, all once daily. Her mood is low and she is often tearful. Her husband visits daily and is keen to be involved in her rehabilitation. Her goal is to return to her ground-floor flat, which has three steps at the entrance.\n\nThank you for accepting her care. Please contact us if further information is required.\n\nYours faithfully,\nStroke Unit Nurse",
    "keyPhrases": [
     {
      "en": "which has left her with…",
      "es": "que le ha dejado… (secuela)"
     },
     {
      "en": "requires prompt access to the toilet",
      "es": "necesita acceso rápido al baño"
     },
     {
      "en": "keen to be involved in her rehabilitation",
      "es": "con ganas de participar en su rehabilitación"
     }
    ]
   },
   {
    "id": "oet-w-6",
    "type": "transfer",
    "title": "Post-operative bowel surgery — transfer to HDU",
    "titleEs": "Cirugía intestinal: traslado a cuidados intermedios (HDU)",
    "task": "Write a transfer letter to the High Dependency Unit (180–200 words).",
    "objectiveEs": "Trasladar a HDU a un paciente postoperado de cirugía intestinal con necesidad de vigilancia estrecha: constantes, drenajes, analgesia y riesgos.",
    "patient": {
     "name": "Mr Peter Novak",
     "age": 59,
     "summary": "Day 1 after bowel resection"
    },
    "clinicalNotes": [
     "59-year-old man, day 1 after sigmoid colectomy for bowel cancer",
     "Observations stable: BP 118/72, pulse 92, temp 37.4°C, SpO2 96% on 2 L oxygen",
     "Epidural analgesia working well, pain score 2/10; urinary catheter, output 40 ml/hour",
     "Abdominal drain: 80 ml serosanguineous fluid in 24 h; wound dressing dry",
     "Nil by mouth, IV fluids 125 ml/hour; nasogastric tube on free drainage",
     "Bloods: haemoglobin 108, potassium 3.8; antibiotics continued",
     "Type 2 diabetes, insulin sliding scale, glucose 8–11 mmol/L",
     "Wife informed, anxious; visiting this evening"
    ],
    "checklist": [
     {
      "criterion": "Purpose",
      "criterionEs": "Propósito",
      "checkEs": "¿La apertura identifica traslado a HDU, operación y día postoperatorio?"
     },
     {
      "criterion": "Content",
      "criterionEs": "Contenido",
      "checkEs": "¿Incluyes constantes, oxígeno, analgesia, diuresis, drenaje, ayuno/fluidos y glucemia?"
     },
     {
      "criterion": "Conciseness & Clarity",
      "criterionEs": "Concisión y claridad",
      "checkEs": "¿Priorizas lo que HDU debe vigilar en las próximas horas, sin historia antigua irrelevante?"
     },
     {
      "criterion": "Genre & Style",
      "criterionEs": "Género y estilo",
      "checkEs": "Formal, preciso, sin abreviaturas ambiguas; unidades claras."
     },
     {
      "criterion": "Organisation & Layout",
      "criterionEs": "Organización y formato",
      "checkEs": "Motivo → estado fisiológico → tubos/drenajes → tratamiento en curso y familia."
     },
     {
      "criterion": "Language",
      "criterionEs": "Lenguaje",
      "checkEs": "Cifras exactas con unidades; «nil by mouth», «on free drainage»."
     }
    ],
    "modelLetter": "Dear HDU Team,\n\nRe: Mr Peter Novak, aged 59\n\nI am writing to transfer Mr Novak to your unit for close post-operative monitoring. He is on day one following a sigmoid colectomy for bowel cancer.\n\nHis observations are stable: blood pressure 118/72, pulse 92, temperature 37.4°C and oxygen saturation 96% on 2 litres of oxygen. Epidural analgesia is effective, with a pain score of 2 out of 10. He has a urinary catheter draining 40 ml per hour. The abdominal drain has produced 80 ml of serosanguineous fluid in 24 hours, and the wound dressing is dry.\n\nMr Novak remains nil by mouth with intravenous fluids at 125 ml per hour and a nasogastric tube on free drainage. His haemoglobin is 108 and potassium 3.8, and antibiotics are continuing. As he has type 2 diabetes, he is on an insulin sliding scale, with glucose readings between 8 and 11 mmol/L.\n\nHis wife has been informed and will visit this evening. Please continue hourly observations and inform the surgical team if drain output increases suddenly or pain becomes uncontrolled. Thank you for accepting his care.\n\nYours faithfully,\nSurgical Ward Nurse",
    "keyPhrases": [
     {
      "en": "for close post-operative monitoring",
      "es": "para vigilancia postoperatoria estrecha"
     },
     {
      "en": "remains nil by mouth",
      "es": "permanece en ayunas (nada por boca)"
     },
     {
      "en": "on an insulin sliding scale",
      "es": "con pauta móvil de insulina"
     }
    ]
   }
  ],
  "speaking": [
   {
    "id": "oet-s-1",
    "title": "Starting insulin injections",
    "titleEs": "Inicio de insulina inyectada",
    "setting": "You are a nurse in a diabetes clinic. Explain starting insulin to a patient who is frightened of needles.",
    "patient": {
     "name": "Mrs Fatima Ali",
     "age": 57,
     "profile": "Type 2 diabetes, HbA1c rising despite tablets, needle anxiety"
    },
    "concerns": [
     "Fear of pain and needles",
     "Worry that insulin means she has 'failed'",
     "Concern about weight gain and hypos"
    ],
    "unexpectedQuestions": [
     {
      "question": "Does starting insulin mean my diabetes is now very serious?",
      "modelAnswer": "It means your tablets are no longer enough on their own, which is common over time. Insulin will help protect your eyes, kidneys and feet. It is a change of treatment, not a failure on your part.",
      "explanationEs": "Reencuadra: no es fracaso ni castigo; explica el beneficio protector."
     },
     {
      "question": "What if I inject the wrong dose?",
      "modelAnswer": "We will practise together with a demonstration pen until you feel confident. The pen clicks as you dial the dose, and I will give you a simple chart. If you are ever unsure, phone the clinic before injecting.",
      "explanationEs": "Seguridad práctica: práctica supervisada + red de apoyo telefónica."
     },
     {
      "question": "Can I still drive?",
      "modelAnswer": "Yes, in most cases, but you must inform your insurance company and check your glucose before driving. I will give you the current guidance in writing so you can follow it exactly.",
      "explanationEs": "Respuesta honesta con obligación legal y material escrito; no prometas sin verificar normativa local."
     }
    ],
    "modelPhrases": [
     {
      "en": "Many people feel nervous at first; that is completely normal.",
      "es": "Mucha gente se siente nerviosa al principio; es totalmente normal.",
      "useEs": "Normalizar la emoción"
     },
     {
      "en": "Let me show you on this practice pad first.",
      "es": "Permítame mostrarle primero en esta almohadilla de práctica.",
      "useEs": "Demostración segura"
     },
     {
      "en": "The needle is very short and fine.",
      "es": "La aguja es muy corta y fina.",
      "useEs": "Reducir miedo con dato concreto"
     },
     {
      "en": "Would you like to try while I watch?",
      "es": "¿Quiere intentarlo mientras le observo?",
      "useEs": "Práctica supervisada"
     },
     {
      "en": "What worries you most about this?",
      "es": "¿Qué es lo que más le preocupa de esto?",
      "useEs": "Explorar preocupaciones (criterio OET)"
     }
    ],
    "opening": "Hello, Mrs Ali, I'm Nurse Jordan. I understand the doctor discussed starting insulin. Before I explain, can I ask what concerns you most?",
    "closing": "So, to summarise: one injection at bedtime, rotate the sites, and phone us if your readings are below 4 or you feel shaky and sweaty. How does that sound?",
    "assessmentFocusEs": "Empatía, explicación sin jerga, comprobación de comprensión (teach-back) y plan de seguridad ante hipoglucemia."
   },
   {
    "id": "oet-s-2",
    "title": "Discharge after hip surgery",
    "titleEs": "Alta tras cirugía de cadera",
    "setting": "You are a ward nurse preparing a patient for discharge home after hip replacement. She lives alone and has stairs.",
    "patient": {
     "name": "Mrs Edith Moore",
     "age": 79,
     "profile": "Day 4 post hip replacement, lives alone, bedroom upstairs"
    },
    "concerns": [
     "Managing stairs at home alone",
     "Fear of falling or dislocating the hip",
     "Who will help with shopping and cooking"
    ],
    "unexpectedQuestions": [
     {
      "question": "Can I sleep on my side?",
      "modelAnswer": "For the first six weeks, sleep on your back with a pillow between your legs. After your clinic review, the team will tell you when side-sleeping is safe.",
      "explanationEs": "Instrucción con plazo y revisión; no dejes la duda abierta."
     },
     {
      "question": "What if I drop something on the floor?",
      "modelAnswer": "Please do not bend down to pick it up. Use the reaching aid we practised with, or leave it until your daughter visits. Bending beyond ninety degrees could dislocate the new hip.",
      "explanationEs": "Alternativa práctica + razón de la precaución."
     },
     {
      "question": "When can I drive again?",
      "modelAnswer": "Usually after six weeks, once you can perform an emergency stop comfortably and your surgeon agrees. You should also check with your insurance company.",
      "explanationEs": "Plazo orientativo condicionado a función y autorización."
     }
    ],
    "modelPhrases": [
     {
      "en": "Let's go through your discharge plan together.",
      "es": "Repasemos juntos su plan de alta.",
      "useEs": "Estructurar la conversación"
     },
     {
      "en": "The physiotherapist has assessed you on the stairs.",
      "es": "La fisioterapeuta le ha valorado en las escaleras.",
      "useEs": "Apoyarse en el equipo"
     },
     {
      "en": "A carer will visit each morning for two weeks.",
      "es": "Una cuidadora vendrá cada mañana durante dos semanas.",
      "useEs": "Apoyo concreto en casa"
     },
     {
      "en": "Call us straight away if the wound becomes red or hot.",
      "es": "Llámenos enseguida si la herida se enrojece o se calienta.",
      "useEs": "Señales de alarma"
     },
     {
      "en": "Can you tell me in your own words how you will manage the stairs?",
      "es": "¿Puede decirme con sus palabras cómo subirá las escaleras?",
      "useEs": "Teach-back"
     }
    ],
    "opening": "Good morning, Mrs Moore. You are going home today. I know the stairs worry you, so let's talk through exactly how you will manage.",
    "closing": "To recap: frame indoors, stick on the stairs, carer each morning, and clip removal next Tuesday. What questions do you still have?",
    "assessmentFocusEs": "Planificación segura del alta, precauciones de cadera, apoyo social y comprobación de comprensión."
   },
   {
    "id": "oet-s-3",
    "title": "Wound care and infection signs",
    "titleEs": "Cura de herida y signos de infección",
    "setting": "You are a community nurse visiting a patient with a leg ulcer who is in pain during dressing changes.",
    "patient": {
     "name": "Mr Tom Baker",
     "age": 64,
     "profile": "Venous leg ulcer, dressing changes painful, anxious about infection"
    },
    "concerns": [
     "Pain during dressing changes",
     "How to recognise infection",
     "Whether the ulcer will ever heal"
    ],
    "unexpectedQuestions": [
     {
      "question": "Why does it hurt so much when you change the dressing?",
      "modelAnswer": "The old dressing can stick to the new skin as it dries. I will soak it gently before removing it, and you can take your painkiller thirty minutes before my visits. Tell me at any point if you need me to pause.",
      "explanationEs": "Causa + medidas concretas + control para el paciente."
     },
     {
      "question": "How will I know if it is infected?",
      "modelAnswer": "Watch for increasing pain, spreading redness, swelling, a bad smell, or feeling feverish. If you notice any of these, phone the clinic the same day rather than waiting for my next visit.",
      "explanationEs": "Lista clara de signos + acción con plazo."
     },
     {
      "question": "My neighbour says honey heals ulcers. Should I try it?",
      "modelAnswer": "Medical honey dressings are sometimes used, but kitchen honey is not sterile and could introduce infection. Let me ask the tissue-viability nurse whether a medical product would suit your wound.",
      "explanationEs": "No ridiculices la creencia; distingue producto médico de casero y deriva."
     }
    ],
    "modelPhrases": [
     {
      "en": "On a scale of nought to ten, how is the pain today?",
      "es": "Del cero al diez, ¿cómo está el dolor hoy?",
      "useEs": "Valorar dolor"
     },
     {
      "en": "I will be as gentle as I can.",
      "es": "Seré lo más suave que pueda.",
      "useEs": "Empatía durante el procedimiento"
     },
     {
      "en": "The ulcer is smaller than last week, which is a good sign.",
      "es": "La úlcera es más pequeña que la semana pasada, buena señal.",
      "useEs": "Refuerzo con progreso medible"
     },
     {
      "en": "Keep your leg raised on pillows when you sit.",
      "es": "Mantenga la pierna elevada sobre almohadas al sentarse.",
      "useEs": "Educación: elevación"
     },
     {
      "en": "Walking helps the circulation, so short walks are good.",
      "es": "Caminar ayuda a la circulación; paseos cortos vienen bien.",
      "useEs": "Actividad recomendada"
     }
    ],
    "opening": "Hello, Mr Baker. Before I start the dressing, how has the pain been this week?",
    "closing": "So: painkiller half an hour before my visits, leg up when sitting, and phone us if redness spreads. Does that feel manageable?",
    "assessmentFocusEs": "Manejo del dolor, educación sobre infección y negociación de creencias del paciente."
   },
   {
    "id": "oet-s-4",
    "title": "Asthma inhaler technique",
    "titleEs": "Técnica de inhalador para el asma",
    "setting": "You are a practice nurse reviewing inhaler technique with a young adult whose asthma is poorly controlled.",
    "patient": {
     "name": "Miss Chloe Reed",
     "age": 24,
     "profile": "Asthma, frequent reliever use, poor preventer adherence"
    },
    "concerns": [
     "Forgetting the preventer when busy",
     "Embarrassment using inhaler at work",
     "Worry about steroids"
    ],
    "unexpectedQuestions": [
     {
      "question": "Will the steroid inhaler make me gain weight?",
      "modelAnswer": "The dose in an inhaler is very small and goes mainly to your lungs, unlike steroid tablets. Weight gain is not expected. Rinsing your mouth afterwards prevents thrush and hoarseness.",
      "explanationEs": "Distingue inhalado vs sistémico; añade prevención de efectos locales."
     },
     {
      "question": "I feel fine most days. Why take it daily?",
      "modelAnswer": "Feeling fine means the inflammation is controlled, and the preventer is what keeps it that way. Stopping it is like stopping watering a plant because it looks healthy.",
      "explanationEs": "Analogía sencilla para adherencia."
     },
     {
      "question": "Can I just use my blue inhaler before the gym?",
      "modelAnswer": "Using the reliever before exercise can help, but needing it often is a sign control is poor. Let's aim to reduce that need by using the preventer regularly, then review in a month.",
      "explanationEs": "Valida y reencuadra: uso frecuente = mal control."
     }
    ],
    "modelPhrases": [
     {
      "en": "Show me how you usually use it, as if I were not here.",
      "es": "Muéstreme cómo lo usa normalmente, como si yo no estuviera.",
      "useEs": "Observar técnica real"
     },
     {
      "en": "Breathe out gently first, away from the inhaler.",
      "es": "Primero espire suavemente, lejos del inhalador.",
      "useEs": "Paso clave de técnica"
     },
     {
      "en": "Slow and steady breath in.",
      "es": "Inspire lento y constante.",
      "useEs": "Corrección amable"
     },
     {
      "en": "Link it to brushing your teeth, morning and night.",
      "es": "Asócielo a lavarse los dientes, mañana y noche.",
      "useEs": "Estrategia de hábito"
     },
     {
      "en": "If you need the blue inhaler more than three times a week, come back.",
      "es": "Si necesita el azul más de tres veces por semana, vuelva.",
      "useEs": "Umbral de revisión"
     }
    ],
    "opening": "Hi Chloe, thanks for coming. How has your breathing been over the last month?",
    "closing": "To summarise: preventer morning and night with your toothbrush routine, spacer at home, and review in four weeks. What might get in the way?",
    "assessmentFocusEs": "Observación de técnica, adherencia, barreras sociales y plan de acción."
   },
   {
    "id": "oet-s-5",
    "title": "Colonoscopy preparation",
    "titleEs": "Preparación para colonoscopia",
    "setting": "You are a nurse explaining bowel preparation for colonoscopy to an embarrassed patient.",
    "patient": {
     "name": "Mr David Hughes",
     "age": 58,
     "profile": "First colonoscopy, anxious and embarrassed, works as a bus driver"
    },
    "concerns": [
     "Embarrassment about the procedure",
     "Bowel preparation and needing the toilet at work",
     "Fear of what might be found"
    ],
    "unexpectedQuestions": [
     {
      "question": "Will it be painful?",
      "modelAnswer": "Most people have sedation and pain relief, so you will feel sleepy and may remember little. Some cramping from air in the bowel is common afterwards and usually settles within a day.",
      "explanationEs": "Honestidad sobre molestias + sedación; sin prometer cero dolor."
     },
     {
      "question": "Can I go to work the day I take the preparation?",
      "modelAnswer": "I would not recommend it. The preparation causes frequent watery diarrhoea for several hours, so stay at home near a toilet and drink plenty of clear fluids as instructed.",
      "explanationEs": "Consejo práctico ligado a su trabajo de conductor."
     },
     {
      "question": "What if you find cancer?",
      "modelAnswer": "That is an understandable fear. Most colonoscopies do not find cancer, but if anything abnormal is seen, small samples are taken and the doctor will explain the next steps before you go home.",
      "explanationEs": "Valida el miedo, da probabilidad general y proceso, sin garantizar resultado."
     }
    ],
    "modelPhrases": [
     {
      "en": "Many people feel embarrassed; the team does this every day.",
      "es": "Mucha gente siente vergüenza; el equipo hace esto a diario.",
      "useEs": "Normalizar"
     },
     {
      "en": "The bowel needs to be completely empty for clear pictures.",
      "es": "El intestino debe estar vacío para ver bien.",
      "useEs": "Razón de la preparación"
     },
     {
      "en": "Follow the timing on this sheet exactly.",
      "es": "Siga exactamente los horarios de esta hoja.",
      "useEs": "Instrucción precisa"
     },
     {
      "en": "You will need someone to take you home afterwards.",
      "es": "Necesitará que alguien le lleve a casa después.",
      "useEs": "Sedación: acompañante"
     },
     {
      "en": "What is worrying you most?",
      "es": "¿Qué es lo que más le preocupa?",
      "useEs": "Explorar preocupaciones"
     }
    ],
    "opening": "Hello, Mr Hughes. I will explain the preparation for your colonoscopy. Please stop me whenever you have a question.",
    "closing": "So: low-fibre diet for two days, preparation the evening before, nothing to eat after midnight, and your wife collects you. How does that sound?",
    "assessmentFocusEs": "Dignidad, instrucciones secuenciadas, seguridad con sedación y manejo de ansiedad."
   },
   {
    "id": "oet-s-6",
    "title": "New blood-pressure medicine",
    "titleEs": "Nuevo medicamento para la tensión",
    "setting": "You are a nurse explaining a new antihypertensive tablet to a patient who felt dizzy after the first dose.",
    "patient": {
     "name": "Mrs Susan Clark",
     "age": 62,
     "profile": "Hypertension, started amlodipine, mild dizziness, swollen ankles"
    },
    "concerns": [
     "Dizziness and fear of falling",
     "Swollen ankles",
     "Having to take tablets for life"
    ],
    "unexpectedQuestions": [
     {
      "question": "Should I stop the tablet because I felt dizzy?",
      "modelAnswer": "Please do not stop it suddenly without advice. Mild dizziness is common in the first days as your blood pressure adjusts. Stand up slowly, and if dizziness persists or you faint, contact us the same day.",
      "explanationEs": "No suspender por su cuenta; medidas posturales y umbral de consulta."
     },
     {
      "question": "Why are my ankles swollen?",
      "modelAnswer": "This medicine relaxes blood vessels, and fluid can collect around the ankles. Raising your legs and walking help. If swelling becomes severe, we can review the dose or change the medicine.",
      "explanationEs": "Mecanismo sencillo + autotratamiento + revisión."
     },
     {
      "question": "My pressure feels fine. Why treat it?",
      "modelAnswer": "High blood pressure usually causes no symptoms, but over years it raises the risk of stroke and heart disease. Treatment protects you even though you feel well.",
      "explanationEs": "Explica el 'asesino silencioso' sin alarmismo."
     }
    ],
    "modelPhrases": [
     {
      "en": "Let's check your blood pressure sitting and standing.",
      "es": "Vamos a medir su tensión sentada y de pie.",
      "useEs": "Valoración de mareo postural"
     },
     {
      "en": "Rise slowly: sit, dangle your legs, then stand.",
      "es": "Levántese despacio: siéntese, cuelgue las piernas y luego póngase de pie.",
      "useEs": "Técnica anti-mareo"
     },
     {
      "en": "Take it at the same time each morning.",
      "es": "Tómela a la misma hora cada mañana.",
      "useEs": "Rutina de adherencia"
     },
     {
      "en": "We will recheck your bloods in two weeks.",
      "es": "Repetiremos la analítica en dos semanas.",
      "useEs": "Seguimiento"
     },
     {
      "en": "What concerns you about taking it long term?",
      "es": "¿Qué le preocupa de tomarla a largo plazo?",
      "useEs": "Explorar creencias"
     }
    ],
    "opening": "Hello, Mrs Clark. I hear you felt dizzy after starting the new tablet. Tell me exactly what happened.",
    "closing": "To recap: same time each morning, stand up slowly, legs up in the evening, and bloods in two weeks. What questions remain?",
    "assessmentFocusEs": "Efectos secundarios, adherencia a largo plazo y seguridad (caídas)."
   },
   {
    "id": "oet-s-7",
    "title": "Breastfeeding difficulties",
    "titleEs": "Dificultades con la lactancia",
    "setting": "You are a midwife/nurse supporting a new mother with sore nipples who is considering stopping breastfeeding.",
    "patient": {
     "name": "Mrs Aisha Khan",
     "age": 29,
     "profile": "Day 5 after birth, sore cracked nipples, baby feeding frequently, exhausted"
    },
    "concerns": [
     "Pain and cracked nipples",
     "Worry baby is not getting enough milk",
     "Exhaustion and pressure from family to use formula"
    ],
    "unexpectedQuestions": [
     {
      "question": "How do I know my baby is getting enough?",
      "modelAnswer": "We look at wet and dirty nappies, weight gain and how settled she is after feeds. Today she has had six wet nappies, which is reassuring. I will weigh her and we will review together.",
      "explanationEs": "Indicadores objetivos tranquilizadores."
     },
     {
      "question": "Does pain mean I am doing it wrong?",
      "modelAnswer": "Persistent pain usually means the latch can be improved; it does not mean you are failing. Let me watch a feed and help adjust her position. Small changes often make a big difference.",
      "explanationEs": "Sin culpa; observación y ajuste de postura."
     },
     {
      "question": "My mother says formula would let me sleep. Is she right?",
      "modelAnswer": "Rest matters, and we can plan how your partner can help with winding and settling between feeds. Whatever you decide, I will support you and make sure feeding is safe.",
      "explanationEs": "Apoya autonomía sin imponer; seguridad alimentaria."
     }
    ],
    "modelPhrases": [
     {
      "en": "You are doing really well in these first days.",
      "es": "Lo está haciendo muy bien en estos primeros días.",
      "useEs": "Refuerzo positivo"
     },
     {
      "en": "Bring baby to the breast, not breast to baby.",
      "es": "Lleve el bebé al pecho, no el pecho al bebé.",
      "useEs": "Técnica de agarre"
     },
     {
      "en": "A wide-open mouth helps a deep latch.",
      "es": "Una boca bien abierta ayuda a un agarre profundo.",
      "useEs": "Técnica"
     },
     {
      "en": "Feed on demand, day and night, for now.",
      "es": "Dé el pecho a demanda, día y noche, por ahora.",
      "useEs": "Frecuencia"
     },
     {
      "en": "Call us if you develop fever or a red, painful area.",
      "es": "Llámenos si tiene fiebre o una zona roja y dolorosa.",
      "useEs": "Alarma: mastitis"
     }
    ],
    "opening": "Hello, Aisha. Congratulations on your baby. I hear feeding has been painful; tell me how the last feed went.",
    "closing": "So we will adjust the latch together, watch nappies and weight, and I will visit again tomorrow. How are you feeling about continuing?",
    "assessmentFocusEs": "Empatía, técnica de agarre, indicadores de ingesta y apoyo a la decisión materna."
   },
   {
    "id": "oet-s-8",
    "title": "Palliative pain control",
    "titleEs": "Control del dolor paliativo",
    "setting": "You are a nurse discussing pain control with a patient with advanced cancer and his wife.",
    "patient": {
     "name": "Mr George Miller",
     "age": 73,
     "profile": "Advanced pancreatic cancer, increasing abdominal pain, wife present"
    },
    "concerns": [
     "Pain breaking through at night",
     "Fear that morphine means 'the end' or addiction",
     "Wife's distress and exhaustion"
    ],
    "unexpectedQuestions": [
     {
      "question": "Does needing morphine mean I am dying soon?",
      "modelAnswer": "Morphine is used because it controls this type of pain well, at many stages of illness. Needing it does not by itself tell us how long someone has. Our aim is that you are comfortable enough to enjoy time with your family.",
      "explanationEs": "Desacopla morfina de pronóstico inmediato; objetivo: calidad de vida."
     },
     {
      "question": "Will I become addicted?",
      "modelAnswer": "When morphine is used for pain, addiction is uncommon. Your body may become used to it, so we adjust doses gradually and never stop suddenly.",
      "explanationEs": "Distingue adicción de tolerancia/dependencia física."
     },
     {
      "question": "What if the pain comes back at 3 a.m.?",
      "modelAnswer": "You will have a breakthrough dose prescribed for exactly that. Take it, note the time, and if you need it more than twice in a day, phone the palliative team so we can review the regular dose.",
      "explanationEs": "Plan nocturno concreto con umbral de llamada."
     }
    ],
    "modelPhrases": [
     {
      "en": "Tell me about the pain: where, and what does it feel like?",
      "es": "Cuénteme el dolor: dónde y cómo se siente.",
      "useEs": "Valoración del dolor"
     },
     {
      "en": "We will review the dose together every few days.",
      "es": "Revisaremos la dosis juntos cada pocos días.",
      "useEs": "Ajuste compartido"
     },
     {
      "en": "Constipation is common, so we prescribe a laxative as well.",
      "es": "El estreñimiento es frecuente, así que también recetamos un laxante.",
      "useEs": "Prevenir efecto secundario"
     },
     {
      "en": "You do not have to be brave about pain here.",
      "es": "Aquí no tiene que aguantar el dolor por valentía.",
      "useEs": "Permiso para pedir alivio"
     },
     {
      "en": "How are you coping, Mrs Miller?",
      "es": "¿Cómo lo está llevando usted, señora Miller?",
      "useEs": "Incluir a la familia"
     }
    ],
    "opening": "Hello, Mr Miller, Mrs Miller. I would like to talk about your pain control. How was last night?",
    "closing": "To summarise: regular dose twice daily, breakthrough dose if needed, laxative every day, and our phone number by your bed. What matters most to you this week?",
    "assessmentFocusEs": "Comunicación sensible, mitos sobre morfina, plan de rescate y apoyo familiar."
   }
  ]
 },
 "ielts": {
  "listening": [
   {
    "id": "ielts-l-s1",
    "section": 1,
    "title": "Booking a community hall",
    "titleEs": "Reserva de un salón comunitario",
    "setting": "Section 1: a conversation between a woman and a hall manager about booking a hall for a charity health fair.",
    "settingEs": "Sección 1: conversación social cotidiana. Escucha datos concretos: fechas, precios y nombres.",
    "script": "Manager: Good morning, Riverside Community Hall. How can I help? Woman: Hello, I'd like to book the main hall for a charity health fair. We are a local nursing association raising money for a children's hospice. Manager: What date were you thinking of? Woman: Saturday the fourteenth of September, if it's free. Manager: Let me check. Yes, the fourteenth is available. The hall holds up to one hundred and twenty people standing, or eighty seated. Woman: We expect about ninety visitors during the day, so that should be fine. We need the hall from nine in the morning until four in the afternoon. Manager: That's seven hours. The hire charge is twenty-five pounds per hour for charities, so one hundred and seventy-five pounds in total. A refundable deposit of fifty pounds is also required. Woman: Does that include tables and chairs? Manager: Tables and chairs are included, but the kitchen is extra — thirty pounds if you want to serve hot drinks. Woman: We'll take the kitchen as well, then. Can we put up posters on the walls? Manager: Posters are fine on the noticeboards, but please don't use tape on the painted walls. Blu Tack is provided free. Woman: And parking? Some of our volunteers will drive. Manager: There are twenty spaces in our car park, and the street outside is free on Saturdays. Woman: Perfect. My name is Sarah Mitchell — that's M-I-T-C-H-E-L-L. Manager: Thank you, Mrs Mitchell. I'll email the booking form today. Please return it with the deposit within seven days to secure the date.",
    "questions": [
     {
      "id": "ielts-l-s1-q1",
      "type": "mcq",
      "question": "What event is the woman organising?",
      "options": [
       "A nursing exam",
       "A charity health fair",
       "A wedding"
      ],
      "answer": 1,
      "explanationEs": "Correcta: feria de salud benéfica. Clave: el motivo se dice al principio; escucha «raising money for…».",
      "evidence": "charity health fair"
     },
     {
      "id": "ielts-l-s1-q2",
      "type": "mcq",
      "question": "Who will benefit from the money raised?",
      "options": [
       "The community hall",
       "A nursing school",
       "A children's hospice"
      ],
      "answer": 2,
      "explanationEs": "Correcta: un hospicio infantil. Clave: «raising money for a children's hospice».",
      "evidence": "children's hospice"
     },
     {
      "id": "ielts-l-s1-q3",
      "type": "mcq",
      "question": "On what date will the event take place?",
      "options": [
       "Saturday 4 September",
       "Sunday 14 September",
       "Saturday 14 September"
      ],
      "answer": 2,
      "explanationEs": "Correcta: sábado 14 de septiembre. Clave: fourteen ≠ forty; anota el número exacto.",
      "evidence": "Saturday the fourteenth of September"
     },
     {
      "id": "ielts-l-s1-q4",
      "type": "mcq",
      "question": "How many people can the hall hold seated?",
      "options": [
       "90",
       "120",
       "80"
      ],
      "answer": 2,
      "explanationEs": "Correcta: 80 sentados (120 de pie). Clave: dos cifras seguidas; la pregunta pide «seated».",
      "evidence": "eighty seated"
     },
     {
      "id": "ielts-l-s1-q5",
      "type": "mcq",
      "question": "How long will they hire the hall for?",
      "options": [
       "Six hours",
       "Seven hours",
       "Nine hours"
      ],
      "answer": 1,
      "explanationEs": "Correcta: de 9 a 16 = siete horas, confirmado por el gerente. Clave: calcula y verifica con lo que dice.",
      "evidence": "That's seven hours"
     },
     {
      "id": "ielts-l-s1-q6",
      "type": "mcq",
      "question": "What is the total hire charge for the hall itself?",
      "options": [
       "£175",
       "£150",
       "£50"
      ],
      "answer": 0,
      "explanationEs": "Correcta: 25 £ × 7 h = 175 £. El depósito de 50 £ es aparte y reembolsable. Clave: distingue precio de depósito.",
      "evidence": "one hundred and seventy-five pounds"
     },
     {
      "id": "ielts-l-s1-q7",
      "type": "mcq",
      "question": "What extra facility does she book?",
      "options": [
       "The kitchen",
       "A projector",
       "A stage"
      ],
      "answer": 0,
      "explanationEs": "Correcta: la cocina por 30 £ para bebidas calientes. Mesas y sillas ya están incluidas. Clave: «extra» marca lo no incluido.",
      "evidence": "the kitchen is extra"
     },
     {
      "id": "ielts-l-s1-q8",
      "type": "mcq",
      "question": "Where may posters be put?",
      "options": [
       "On noticeboards",
       "On painted walls with tape",
       "Nowhere"
      ],
      "answer": 0,
      "explanationEs": "Correcta: en los tablones; nada de cinta en paredes pintadas. Clave: prohibición + alternativa.",
      "evidence": "Posters are fine on the noticeboards"
     },
     {
      "id": "ielts-l-s1-q9",
      "type": "mcq",
      "question": "How many parking spaces does the hall have?",
      "options": [
       "None",
       "Ninety",
       "Twenty"
      ],
      "answer": 2,
      "explanationEs": "Correcta: veinte plazas, y la calle es gratis los sábados. Clave: cifra directa tras «There are…».",
      "evidence": "twenty spaces"
     },
     {
      "id": "ielts-l-s1-q10",
      "type": "mcq",
      "question": "What must she do within seven days?",
      "options": [
       "Pay the full hire charge",
       "Return the form with the deposit",
       "Collect the keys"
      ],
      "answer": 1,
      "explanationEs": "Correcta: devolver el formulario con el depósito para asegurar la fecha. Clave: la instrucción final con plazo suele ser la última pregunta.",
      "evidence": "return it with the deposit within seven days"
     }
    ]
   },
   {
    "id": "ielts-l-s2",
    "section": 2,
    "title": "A new sports centre tour",
    "titleEs": "Visita a un nuevo centro deportivo",
    "setting": "Section 2: a monologue. A guide describes a new community sports centre.",
    "settingEs": "Sección 2: monólogo informativo. Sigue el orden espacial: entrada, piscina, gimnasio, clases.",
    "script": "Guide: Welcome to the Northgate Sports Centre, which opened just three weeks ago. As you come in, the reception desk is on your left, and the café is straight ahead, serving healthy snacks until eight in the evening. Our main attraction is the twenty-five-metre swimming pool. Lane swimming is available from six in the morning on weekdays, and the pool is heated to twenty-nine degrees, slightly warmer than most competition pools, which our older swimmers appreciate. Children under eight must be accompanied by an adult in the water at all times. Upstairs you will find the gym, with over sixty machines. Every new member receives a free fitness assessment and a personal programme, and instructors run technique workshops every Tuesday evening. We also offer more than forty classes a week. Yoga and Pilates are held in Studio One, which has a sprung wooden floor, while indoor cycling takes place in Studio Two. The most popular class at the moment is aqua aerobics on Friday mornings, so booking in advance is essential. Membership costs thirty-eight pounds a month for adults, with a twenty per cent discount for students and people over sixty-five. There is no joining fee during our first two months. Finally, please note that the centre closes at ten on weekdays and at six on Sundays.",
    "questions": [
     {
      "id": "ielts-l-s2-q1",
      "type": "mcq",
      "question": "When did the centre open?",
      "options": [
       "Last year",
       "Three months ago",
       "Three weeks ago"
      ],
      "answer": 2,
      "explanationEs": "Correcta: hace tres semanas. Clave: dato inicial; «just» enfatiza lo reciente.",
      "evidence": "opened just three weeks ago"
     },
     {
      "id": "ielts-l-s2-q2",
      "type": "mcq",
      "question": "Where is the café?",
      "options": [
       "Upstairs",
       "Straight ahead",
       "On the left"
      ],
      "answer": 1,
      "explanationEs": "Correcta: enfrente; a la izquierda está recepción. Clave: en descripciones espaciales, cada lugar tiene su posición.",
      "evidence": "café is straight ahead"
     },
     {
      "id": "ielts-l-s2-q3",
      "type": "mcq",
      "question": "How long is the swimming pool?",
      "options": [
       "25 metres",
       "20 metres",
       "50 metres"
      ],
      "answer": 0,
      "explanationEs": "Correcta: 25 metros. Clave: cifra con unidad, anótala al oírla.",
      "evidence": "twenty-five-metre swimming pool"
     },
     {
      "id": "ielts-l-s2-q4",
      "type": "mcq",
      "question": "Why is the pool heated to 29 degrees?",
      "options": [
       "To save energy",
       "Older swimmers appreciate the warmth",
       "For competitions"
      ],
      "answer": 1,
      "explanationEs": "Correcta: algo más cálida de lo habitual, lo que agradecen los nadadores mayores. Clave: la razón viene tras la cifra.",
      "evidence": "which our older swimmers appreciate"
     },
     {
      "id": "ielts-l-s2-q5",
      "type": "mcq",
      "question": "Children under eight must…",
      "options": [
       "only swim on Sundays",
       "wear armbands",
       "be accompanied by an adult in the water"
      ],
      "answer": 2,
      "explanationEs": "Correcta: acompañados por un adulto en el agua siempre. Clave: «must … at all times» = norma estricta.",
      "evidence": "accompanied by an adult in the water at all times"
     },
     {
      "id": "ielts-l-s2-q6",
      "type": "mcq",
      "question": "What does every new gym member receive?",
      "options": [
       "A free towel",
       "Free classes for a year",
       "A fitness assessment and personal programme"
      ],
      "answer": 2,
      "explanationEs": "Correcta: valoración física y programa personal gratis. Clave: «Every new member receives…».",
      "evidence": "free fitness assessment and a personal programme"
     },
     {
      "id": "ielts-l-s2-q7",
      "type": "mcq",
      "question": "Where are yoga and Pilates held?",
      "options": [
       "Studio Two",
       "Studio One",
       "By the pool"
      ],
      "answer": 1,
      "explanationEs": "Correcta: Studio One, con suelo de madera elástico; ciclismo indoor en Studio Two. Clave: pares actividad–lugar.",
      "evidence": "Yoga and Pilates are held in Studio One"
     },
     {
      "id": "ielts-l-s2-q8",
      "type": "mcq",
      "question": "Which class is currently most popular?",
      "options": [
       "Pilates",
       "Indoor cycling",
       "Aqua aerobics on Friday mornings"
      ],
      "answer": 2,
      "explanationEs": "Correcta: aqua-aeróbic los viernes por la mañana; hay que reservar. Clave: «most popular … so booking…».",
      "evidence": "most popular class … aqua aerobics on Friday mornings"
     },
     {
      "id": "ielts-l-s2-q9",
      "type": "mcq",
      "question": "How much is adult membership per month?",
      "options": [
       "£28",
       "£48",
       "£38"
      ],
      "answer": 2,
      "explanationEs": "Correcta: 38 £/mes; 20 % descuento para estudiantes y mayores de 65. Clave: precio base antes del descuento.",
      "evidence": "thirty-eight pounds a month"
     },
     {
      "id": "ielts-l-s2-q10",
      "type": "mcq",
      "question": "When does the centre close on Sundays?",
      "options": [
       "At ten",
       "At six",
       "At eight"
      ],
      "answer": 1,
      "explanationEs": "Correcta: a las seis los domingos (a las diez entre semana). Clave: dos horarios; la pregunta pide domingo.",
      "evidence": "at six on Sundays"
     }
    ]
   },
   {
    "id": "ielts-l-s3",
    "section": 3,
    "title": "Students discuss a research project",
    "titleEs": "Estudiantes discuten un proyecto de investigación",
    "setting": "Section 3: two students and their tutor discuss a project on green spaces and health.",
    "settingEs": "Sección 3: discusión académica. Distingue quién propone, quién objeta y qué se acuerda.",
    "script": "Tutor: So, Emma and Liam, how is your project on green spaces and health progressing? Emma: We've finished the literature review. Most studies show that people living near parks exercise more, but very few look at teenagers specifically. Liam: That's why we want to focus on secondary-school students. We plan to survey three schools: one beside a large park, one in a dense city centre, and one in a suburb. Tutor: A comparison across settings is a strength. How will you measure physical activity? Emma: Originally we wanted fitness trackers for everyone, but the budget only covers thirty devices. So instead, students will complete an activity diary for one week, and a smaller group of thirty will also wear trackers so we can check the diaries are accurate. Tutor: That's a sensible compromise. What about permission? Liam: The head teachers have agreed in principle, but we still need written consent from parents, which must be returned by the end of October. Tutor: And your analysis? Emma: We'll compare average daily activity between schools, and also interview ten students from each school about barriers, like safety or lack of facilities. Tutor: Good. One weakness: October weather may reduce outdoor activity. Mention that as a limitation. When is your final report due? Liam: The fifteenth of December, and we present to the class the following week.",
    "questions": [
     {
      "id": "ielts-l-s3-q1",
      "type": "mcq",
      "question": "What is the project about?",
      "options": [
       "Green spaces and health",
       "Teenage sleep",
       "School food"
      ],
      "answer": 0,
      "explanationEs": "Correcta: espacios verdes y salud. Clave: el tutor nombra el tema al abrir.",
      "evidence": "project on green spaces and health"
     },
     {
      "id": "ielts-l-s3-q2",
      "type": "mcq",
      "question": "What gap did the literature review find?",
      "options": [
       "No studies on parks",
       "Too many studies on teenagers",
       "Few studies focus on teenagers"
      ],
      "answer": 2,
      "explanationEs": "Correcta: pocos estudios se centran en adolescentes. Clave: «very few look at teenagers specifically».",
      "evidence": "very few look at teenagers specifically"
     },
     {
      "id": "ielts-l-s3-q3",
      "type": "mcq",
      "question": "How many schools will they survey?",
      "options": [
       "Thirty",
       "Two",
       "Three"
      ],
      "answer": 2,
      "explanationEs": "Correcta: tres escuelas en entornos distintos. Treinta es el número de dispositivos. Clave: no confundas cifras de objetos distintos.",
      "evidence": "survey three schools"
     },
     {
      "id": "ielts-l-s3-q4",
      "type": "mcq",
      "question": "Why can't every student have a fitness tracker?",
      "options": [
       "The budget only covers thirty devices",
       "Schools refused",
       "Trackers are inaccurate"
      ],
      "answer": 0,
      "explanationEs": "Correcta: el presupuesto solo cubre 30 dispositivos. Clave: «Originally we wanted… but…» marca el obstáculo.",
      "evidence": "budget only covers thirty devices"
     },
     {
      "id": "ielts-l-s3-q5",
      "type": "mcq",
      "question": "How will most students record activity?",
      "options": [
       "With trackers",
       "In an activity diary for one week",
       "In interviews only"
      ],
      "answer": 1,
      "explanationEs": "Correcta: diario de actividad de una semana; 30 llevarán además tracker para validar. Clave: método principal vs subgrupo.",
      "evidence": "complete an activity diary for one week"
     },
     {
      "id": "ielts-l-s3-q6",
      "type": "mcq",
      "question": "What is the purpose of the tracker group?",
      "options": [
       "To reward students",
       "To check the diaries are accurate",
       "To replace diaries"
      ],
      "answer": 1,
      "explanationEs": "Correcta: comprobar la exactitud de los diarios. Clave: «so we can check…» = finalidad.",
      "evidence": "check the diaries are accurate"
     },
     {
      "id": "ielts-l-s3-q7",
      "type": "mcq",
      "question": "What permission is still needed?",
      "options": [
       "University funding",
       "Written parental consent by end of October",
       "Head teachers' agreement"
      ],
      "answer": 1,
      "explanationEs": "Correcta: consentimiento escrito de los padres antes de fin de octubre; los directores ya aceptaron en principio. Clave: «still need» = pendiente.",
      "evidence": "written consent from parents"
     },
     {
      "id": "ielts-l-s3-q8",
      "type": "mcq",
      "question": "How many students will be interviewed from each school?",
      "options": [
       "Thirty",
       "Ten",
       "Three"
      ],
      "answer": 1,
      "explanationEs": "Correcta: diez por escuela, sobre barreras como seguridad o falta de instalaciones. Clave: cifra junto a «interview».",
      "evidence": "interview ten students from each school"
     },
     {
      "id": "ielts-l-s3-q9",
      "type": "mcq",
      "question": "What limitation does the tutor point out?",
      "options": [
       "Diaries are too long",
       "Schools are too similar",
       "October weather may reduce outdoor activity"
      ],
      "answer": 2,
      "explanationEs": "Correcta: el tiempo de octubre puede reducir la actividad exterior. Clave: el tutor la llama «one weakness».",
      "evidence": "October weather may reduce outdoor activity"
     },
     {
      "id": "ielts-l-s3-q10",
      "type": "mcq",
      "question": "When is the final report due?",
      "options": [
       "15 December",
       "End of October",
       "The following week after 15 December"
      ],
      "answer": 0,
      "explanationEs": "Correcta: 15 de diciembre; la presentación es la semana siguiente. Clave: dos fechas; la pregunta pide el informe.",
      "evidence": "fifteenth of December"
     }
    ]
   },
   {
    "id": "ielts-l-s4",
    "section": 4,
    "title": "Lecture: the psychology of habits",
    "titleEs": "Conferencia: psicología de los hábitos",
    "setting": "Section 4: an academic lecture on how habits form and how they can be changed.",
    "settingEs": "Sección 4: conferencia académica. Sigue la estructura: definición, mecanismo, evidencia, aplicación.",
    "script": "Lecturer: Today we examine habits: behaviours we perform automatically, with little conscious thought. Psychologists describe a loop with three parts. First, a cue triggers the behaviour: arriving home, for example, may cue snacking. Second comes the routine itself, and third, a reward, which teaches the brain to repeat the loop. Over time, the cue alone can produce a craving, even when the reward is no longer particularly enjoyable. This explains why information alone rarely changes behaviour. Telling people that smoking is harmful does not remove the cues: the morning coffee, the work break, the friends outside the building. Successful change usually involves redesigning the environment. In one study, office workers who kept fruit on their desks ate significantly more fruit than colleagues who stored it in a drawer, simply because the cue was visible. Another powerful technique is to attach a new behaviour to an existing habit: taking medication immediately after brushing your teeth, for instance. Researchers call this habit stacking. Finally, small changes outperform ambitious ones. People who aimed to walk for ten minutes after lunch maintained the habit far longer than those who promised themselves an hour at the gym. The lesson is not that willpower is useless, but that it works best when the environment makes the desired behaviour the easy behaviour.",
    "questions": [
     {
      "id": "ielts-l-s4-q1",
      "type": "mcq",
      "question": "How are habits defined in the lecture?",
      "options": [
       "Behaviours we enjoy most",
       "Behaviours performed automatically with little conscious thought",
       "Behaviours learned in childhood only"
      ],
      "answer": 1,
      "explanationEs": "Correcta: conductas automáticas con poco pensamiento consciente. Clave: la definición abre la conferencia.",
      "evidence": "perform automatically, with little conscious thought"
     },
     {
      "id": "ielts-l-s4-q2",
      "type": "mcq",
      "question": "What are the three parts of the habit loop?",
      "options": [
       "Cue, routine and reward",
       "Thought, feeling and action",
       "Craving, cost and benefit"
      ],
      "answer": 0,
      "explanationEs": "Correcta: señal, rutina y recompensa. Clave: enumeración ordenada «First… Second… third…».",
      "evidence": "cue … routine … reward"
     },
     {
      "id": "ielts-l-s4-q3",
      "type": "mcq",
      "question": "What example of a cue is given?",
      "options": [
       "Morning coffee",
       "Brushing teeth",
       "Arriving home triggering snacking"
      ],
      "answer": 2,
      "explanationEs": "Correcta: llegar a casa como señal para picar. El café es ejemplo posterior del tabaco. Clave: cada ejemplo pertenece a su sección.",
      "evidence": "arriving home … may cue snacking"
     },
     {
      "id": "ielts-l-s4-q4",
      "type": "mcq",
      "question": "What can the cue alone eventually produce?",
      "options": [
       "Forgetfulness",
       "A craving",
       "A reward"
      ],
      "answer": 1,
      "explanationEs": "Correcta: un deseo/ansia aunque la recompensa ya no guste tanto. Clave: «even when…» marca el matiz.",
      "evidence": "cue alone can produce a craving"
     },
     {
      "id": "ielts-l-s4-q5",
      "type": "mcq",
      "question": "Why does information alone rarely change behaviour?",
      "options": [
       "People ignore doctors",
       "Information is usually wrong",
       "It does not remove the cues"
      ],
      "answer": 2,
      "explanationEs": "Correcta: saber que fumar daña no elimina las señales (café, pausa, amigos). Clave: ejemplo del tabaco ilustra el principio.",
      "evidence": "does not remove the cues"
     },
     {
      "id": "ielts-l-s4-q6",
      "type": "mcq",
      "question": "What did the office study find?",
      "options": [
       "Fruit on desks led workers to eat more fruit",
       "Drawers increase fruit eating",
       "Workers dislike fruit"
      ],
      "answer": 0,
      "explanationEs": "Correcta: fruta visible en la mesa → comieron más fruta que quienes la guardaban. Clave: comparación visible vs escondido.",
      "evidence": "kept fruit on their desks ate significantly more fruit"
     },
     {
      "id": "ielts-l-s4-q7",
      "type": "mcq",
      "question": "What is 'habit stacking'?",
      "options": [
       "Repeating a habit hourly",
       "Doing many habits at once",
       "Attaching a new behaviour to an existing habit"
      ],
      "answer": 2,
      "explanationEs": "Correcta: enlazar la conducta nueva a un hábito existente, p. ej. medicación tras lavarse los dientes. Clave: el término se define justo antes de nombrarlo.",
      "evidence": "attach a new behaviour to an existing habit"
     },
     {
      "id": "ielts-l-s4-q8",
      "type": "mcq",
      "question": "Which goal was maintained longer?",
      "options": [
       "A ten-minute walk after lunch",
       "Running before work",
       "An hour at the gym"
      ],
      "answer": 0,
      "explanationEs": "Correcta: caminar 10 minutos tras comer duró más que prometer una hora de gimnasio. Clave: «small changes outperform ambitious ones».",
      "evidence": "walk for ten minutes after lunch maintained the habit far longer"
     },
     {
      "id": "ielts-l-s4-q9",
      "type": "mcq",
      "question": "What is the lecturer's view of willpower?",
      "options": [
       "It is the only factor",
       "It is useless",
       "It works best when the environment makes the desired behaviour easy"
      ],
      "answer": 2,
      "explanationEs": "Correcta: no es inútil; funciona mejor si el entorno facilita la conducta. Clave: conclusión con «not that… but that…».",
      "evidence": "willpower … works best when the environment makes the desired behaviour the easy behaviour"
     },
     {
      "id": "ielts-l-s4-q10",
      "type": "mcq",
      "question": "What is the main message of the lecture?",
      "options": [
       "Redesigning cues and environment helps change habits",
       "Habits cannot change",
       "Rewards should be removed"
      ],
      "answer": 0,
      "explanationEs": "Correcta: cambiar señales y entorno, con pasos pequeños, facilita el cambio. Clave: resume mecanismo + aplicación.",
      "evidence": "Successful change usually involves redesigning the environment"
     }
    ]
   }
  ],
  "reading": [
   {
    "id": "ielts-r-1",
    "title": "The Forest in the City",
    "titleEs": "El bosque en la ciudad",
    "setting": "Passage 1. Answer questions 1–13.",
    "settingEs": "Texto 1 (13 preguntas): True/False/Not Given y selección múltiple. Lee primero las preguntas.",
    "text": "A. On a summer afternoon, the temperature difference between a tree-lined street and a bare asphalt road a few hundred metres away can reach ten degrees Celsius. This is not a minor comfort issue. Heat is now one of the deadliest weather hazards in cities, and as summers grow hotter, planners increasingly look to an old technology to fight it: trees.\n\nB. Trees cool cities in two main ways. First, their canopies shade pavements and buildings, preventing surfaces from absorbing heat. Second, through evapotranspiration — the release of water vapour from leaves — they cool the surrounding air much as sweating cools skin. A single mature tree can transpire hundreds of litres of water on a hot day, producing a cooling effect that researchers compare to several air-conditioning units.\n\nC. The benefits extend beyond temperature. Urban trees filter airborne particles, absorb carbon dioxide, and slow rainwater runoff, reducing the risk of flash flooding. Studies also link greener neighbourhoods with better mental health and more physical activity, although untangling cause from correlation is difficult: wealthier districts tend to have both more trees and better health services.\n\nD. Yet planting trees is not simply a matter of putting saplings in the ground. In many cities, a large share of newly planted street trees die within five years. Their roots struggle in compacted soil beneath pavements, they are damaged by vehicles and vandalism, and watering is often neglected once the planting ceremony is over. A tree that dies young delivers few of the promised benefits while still costing money to plant and remove.\n\nE. Species choice matters too. Fast-growing species give shade quickly but may have weak branches or short lives. Native species generally support more local wildlife, but some natives cope poorly with the hotter, drier conditions cities now face. Planners therefore increasingly select a diverse mix, so that a single pest or disease cannot destroy an entire avenue, as happened when Dutch elm disease wiped out elms across Europe and North America.\n\nF. Equity is a further challenge. Satellite studies repeatedly show that poorer neighbourhoods have less tree cover and hotter streets than richer ones, a pattern sometimes called 'tree inequity'. Correcting it requires planting where need is greatest, which may be precisely where space is scarcest and maintenance budgets smallest.\n\nG. None of this argues against urban forests. It argues for treating trees as infrastructure, like bridges or drains: planned, funded and maintained over decades. A city that plants a tree and forgets it has bought a photograph. A city that waters, prunes and protects it has bought shade for a generation.",
    "questions": [
     {
      "id": "ielts-r-1-q1",
      "type": "tfng",
      "question": "Street temperatures can differ by up to ten degrees within a short distance.",
      "options": [
       "True",
       "False",
       "Not Given"
      ],
      "answer": 0,
      "explanationEs": "TRUE. El párrafo A dice que la diferencia entre calle arbolada y asfalto puede llegar a diez grados. Clave: «can reach» = puede alcanzar, coincide con «up to».",
      "evidence": "can reach ten degrees Celsius"
     },
     {
      "id": "ielts-r-1-q2",
      "type": "tfng",
      "question": "Trees cool cities only by providing shade.",
      "options": [
       "True",
       "False",
       "Not Given"
      ],
      "answer": 1,
      "explanationEs": "FALSE. Hay dos mecanismos: sombra y evapotranspiración (párrafo B). Clave: «only» suele hacer falsa la afirmación si el texto da más de una causa.",
      "evidence": "cool cities in two main ways"
     },
     {
      "id": "ielts-r-1-q3",
      "type": "tfng",
      "question": "A mature tree's cooling effect has been compared to air-conditioning units.",
      "options": [
       "True",
       "False",
       "Not Given"
      ],
      "answer": 0,
      "explanationEs": "TRUE. Los investigadores lo comparan con varios aparatos de aire acondicionado (B). Clave: paráfrasis fiel del texto.",
      "evidence": "compare to several air-conditioning units"
     },
     {
      "id": "ielts-r-1-q4",
      "type": "tfng",
      "question": "Greener neighbourhoods definitely cause better mental health.",
      "options": [
       "True",
       "False",
       "Not Given"
      ],
      "answer": 1,
      "explanationEs": "FALSE. Hay asociación, pero separar causa y correlación es difícil (C); los distritos ricos tienen más árboles y mejores servicios. Clave: «definitely cause» exagera lo que dice el texto.",
      "evidence": "untangling cause from correlation is difficult"
     },
     {
      "id": "ielts-r-1-q5",
      "type": "tfng",
      "question": "Most newly planted street trees survive their first five years.",
      "options": [
       "True",
       "False",
       "Not Given"
      ],
      "answer": 1,
      "explanationEs": "FALSE. Una gran parte muere en cinco años (D). Clave: «a large share … die» contradice «most survive».",
      "evidence": "a large share of newly planted street trees die within five years"
     },
     {
      "id": "ielts-r-1-q6",
      "type": "tfng",
      "question": "The author recommends planting only native species.",
      "options": [
       "True",
       "False",
       "Not Given"
      ],
      "answer": 1,
      "explanationEs": "FALSE. Recomienda una mezcla diversa; algunos nativos toleran mal el calor urbano (E). Clave: «only» otra vez delata el distractor.",
      "evidence": "select a diverse mix"
     },
     {
      "id": "ielts-r-1-q7",
      "type": "tfng",
      "question": "Poorer neighbourhoods generally have hotter streets than richer ones.",
      "options": [
       "True",
       "False",
       "Not Given"
      ],
      "answer": 0,
      "explanationEs": "TRUE. Los estudios por satélite muestran menos cobertura arbórea y calles más calientes en barrios pobres (F).",
      "evidence": "poorer neighbourhoods have less tree cover and hotter streets"
     },
     {
      "id": "ielts-r-1-q8",
      "type": "mcq",
      "question": "What is the main purpose of paragraph D?",
      "options": [
       "To celebrate planting ceremonies",
       "To explain why many young street trees die",
       "To compare tree species"
      ],
      "answer": 1,
      "explanationEs": "Correcta: explicar la mortalidad de árboles jóvenes (suelo compactado, daños, falta de riego). Clave: la idea principal está en la segunda frase del párrafo.",
      "evidence": "a large share of newly planted street trees die within five years"
     },
     {
      "id": "ielts-r-1-q9",
      "type": "mcq",
      "question": "According to paragraph D, a tree that dies young…",
      "options": [
       "costs money while delivering few benefits",
       "improves the soil",
       "still provides full shade"
      ],
      "answer": 0,
      "explanationEs": "Correcta: cuesta plantarlo y retirarlo y aporta pocos beneficios. Clave: contraste «few benefits / still costing money».",
      "evidence": "delivers few of the promised benefits while still costing money"
     },
     {
      "id": "ielts-r-1-q10",
      "type": "mcq",
      "question": "Why do planners plant a diverse mix of species?",
      "options": [
       "So one pest or disease cannot destroy all the trees",
       "Diverse trees grow faster",
       "It looks more attractive"
      ],
      "answer": 0,
      "explanationEs": "Correcta: para que una plaga no destruya toda la avenida, como la grafiosis del olmo. Clave: «so that» introduce la finalidad.",
      "evidence": "so that a single pest or disease cannot destroy an entire avenue"
     },
     {
      "id": "ielts-r-1-q11",
      "type": "mcq",
      "question": "What does 'tree inequity' refer to?",
      "options": [
       "Unequal tree cover between rich and poor areas",
       "Trees of different heights",
       "Unequal watering"
      ],
      "answer": 0,
      "explanationEs": "Correcta: desigualdad de cobertura entre barrios ricos y pobres. Clave: el término se define en la frase anterior.",
      "evidence": "poorer neighbourhoods have less tree cover"
     },
     {
      "id": "ielts-r-1-q12",
      "type": "mcq",
      "question": "The writer compares trees to bridges and drains to emphasise that they…",
      "options": [
       "belong to engineers",
       "are made of concrete",
       "need long-term planning and maintenance"
      ],
      "answer": 2,
      "explanationEs": "Correcta: deben tratarse como infraestructura planificada y mantenida durante décadas. Clave: la comparación ilustra gestión a largo plazo.",
      "evidence": "treating trees as infrastructure … maintained over decades"
     },
     {
      "id": "ielts-r-1-q13",
      "type": "mcq",
      "question": "Which statement best summarises the writer's conclusion?",
      "options": [
       "Only rich districts benefit from trees",
       "Planting must be followed by sustained care to deliver benefits",
       "Cities should stop planting trees"
      ],
      "answer": 1,
      "explanationEs": "Correcta: plantar sin cuidar es «comprar una foto»; cuidar da sombra para una generación. Clave: la metáfora final resume la tesis.",
      "evidence": "A city that waters, prunes and protects it has bought shade for a generation"
     }
    ]
   },
   {
    "id": "ielts-r-2",
    "title": "Science by the Public",
    "titleEs": "Ciencia hecha por el público",
    "setting": "Passage 2. Answer questions 1–13.",
    "settingEs": "Texto 2 (13 preguntas): ciencia ciudadana, calidad de datos y motivaciones.",
    "text": "A. Every winter, hundreds of thousands of people across Britain spend one hour counting the birds in their gardens. Their records, submitted online, form one of the largest wildlife datasets in the world. This is citizen science: research in which members of the public collect or analyse data, usually in partnership with professional scientists.\n\nB. The idea is older than the term. Nineteenth-century naturalists relied on networks of amateur observers, and weather records kept by farmers and lighthouse keepers still inform climate research today. What has changed is scale. Smartphones allow participants to record a species, a location and a photograph in seconds, while online platforms can recruit volunteers on several continents at once.\n\nC. For scientists, the attraction is obvious. Professional researchers cannot be everywhere; volunteers can. A network of observers can monitor bird migration, flowering dates or water quality across whole countries and over decades, producing datasets no single institution could afford to gather alone.\n\nD. Sceptics raise a fair question: can untrained observers be trusted? The answer depends on design. Projects that ask simple, well-defined questions — 'Did you see a hedgehog this week?' — obtain reliable answers, especially when photographs allow experts to verify records. Projects requiring subtle identification, by contrast, produce higher error rates unless volunteers receive training. Good citizen science therefore builds in checks: duplicate observations, expert review and statistical filters that flag unlikely records.\n\nE. Participants gain something too. Studies find that volunteers learn to identify species, spend more time outdoors and, in some cases, change behaviour, for example by planting pollinator-friendly flowers. Critics warn, however, that participants are not representative of the whole population: they tend to be older, wealthier and already interested in nature, which can bias both the data and the benefits.\n\nF. Perhaps the deepest effect is cultural. Citizen science blurs the line between expert and amateur, suggesting that knowledge is something a society produces together rather than something delivered from a laboratory. For a child whose bird count becomes part of a national dataset, science stops being a subject in a book and becomes an activity she has done.",
    "questions": [
     {
      "id": "ielts-r-2-q1",
      "type": "tfng",
      "question": "Citizen science began with the invention of smartphones.",
      "options": [
       "True",
       "False",
       "Not Given"
      ],
      "answer": 1,
      "explanationEs": "FALSE. Es anterior al término: naturalistas del siglo XIX ya usaban redes de aficionados (B). El móvil cambió la escala, no el origen.",
      "evidence": "The idea is older than the term"
     },
     {
      "id": "ielts-r-2-q2",
      "type": "tfng",
      "question": "Weather records kept by farmers are still used in climate research.",
      "options": [
       "True",
       "False",
       "Not Given"
      ],
      "answer": 0,
      "explanationEs": "TRUE. Los registros de agricultores y fareros aún informan la investigación climática (B).",
      "evidence": "still inform climate research today"
     },
     {
      "id": "ielts-r-2-q3",
      "type": "tfng",
      "question": "Volunteers allow monitoring over areas professionals could not cover alone.",
      "options": [
       "True",
       "False",
       "Not Given"
      ],
      "answer": 0,
      "explanationEs": "TRUE. Los profesionales no pueden estar en todas partes; los voluntarios sí (C). Clave: paráfrasis directa.",
      "evidence": "Professional researchers cannot be everywhere; volunteers can"
     },
     {
      "id": "ielts-r-2-q4",
      "type": "tfng",
      "question": "Untrained observers are always unreliable.",
      "options": [
       "True",
       "False",
       "Not Given"
      ],
      "answer": 1,
      "explanationEs": "FALSE. Depende del diseño: preguntas simples y fotos verificables dan datos fiables (D). «always» delata el error.",
      "evidence": "The answer depends on design"
     },
     {
      "id": "ielts-r-2-q5",
      "type": "tfng",
      "question": "Projects requiring subtle identification need training to avoid high error rates.",
      "options": [
       "True",
       "False",
       "Not Given"
      ],
      "answer": 0,
      "explanationEs": "TRUE. Sin formación, la identificación sutil produce más errores (D).",
      "evidence": "produce higher error rates unless volunteers receive training"
     },
     {
      "id": "ielts-r-2-q6",
      "type": "tfng",
      "question": "Citizen-science participants represent the whole population fairly.",
      "options": [
       "True",
       "False",
       "Not Given"
      ],
      "answer": 1,
      "explanationEs": "FALSE. Tienden a ser mayores, más ricos y ya interesados en la naturaleza (E).",
      "evidence": "not representative of the whole population"
     },
     {
      "id": "ielts-r-2-q7",
      "type": "tfng",
      "question": "Some volunteers change their behaviour after taking part.",
      "options": [
       "True",
       "False",
       "Not Given"
      ],
      "answer": 0,
      "explanationEs": "TRUE. Por ejemplo, plantan flores para polinizadores (E).",
      "evidence": "in some cases, change behaviour"
     },
     {
      "id": "ielts-r-2-q8",
      "type": "mcq",
      "question": "What is citizen science, according to paragraph A?",
      "options": [
       "Research where the public collects or analyses data with scientists",
       "Science taught in schools",
       "Science funded by citizens"
      ],
      "answer": 0,
      "explanationEs": "Correcta: el público recoge o analiza datos, normalmente con científicos profesionales. Clave: definición tras los dos puntos.",
      "evidence": "members of the public collect or analyse data"
     },
     {
      "id": "ielts-r-2-q9",
      "type": "mcq",
      "question": "What has changed most in recent decades?",
      "options": [
       "The scale, thanks to smartphones and online platforms",
       "The questions asked",
       "The species studied"
      ],
      "answer": 0,
      "explanationEs": "Correcta: la escala. Clave: «What has changed is scale» es frase temática explícita.",
      "evidence": "What has changed is scale"
     },
     {
      "id": "ielts-r-2-q10",
      "type": "mcq",
      "question": "Which is NOT mentioned as a quality check?",
      "options": [
       "Expert review",
       "Duplicate observations",
       "Paying volunteers"
      ],
      "answer": 2,
      "explanationEs": "Correcta: pagar a voluntarios no se menciona; sí duplicados, revisión experta y filtros estadísticos. Clave: en NOT, descarta las tres presentes.",
      "evidence": "duplicate observations, expert review and statistical filters"
     },
     {
      "id": "ielts-r-2-q11",
      "type": "mcq",
      "question": "Why might participant bias matter?",
      "options": [
       "Volunteers are too young",
       "It can bias both data and benefits",
       "Birds avoid wealthy gardens"
      ],
      "answer": 1,
      "explanationEs": "Correcta: sesga datos y beneficios. Clave: la consecuencia viene tras «which can bias…».",
      "evidence": "bias both the data and the benefits"
     },
     {
      "id": "ielts-r-2-q12",
      "type": "mcq",
      "question": "The writer's final point is that citizen science…",
      "options": [
       "makes knowledge a shared social activity",
       "replaces laboratories",
       "is mainly for children"
      ],
      "answer": 0,
      "explanationEs": "Correcta: difumina experto/aficionado; el conocimiento se produce en conjunto. El niño es ejemplo, no tema principal.",
      "evidence": "knowledge is something a society produces together"
     },
     {
      "id": "ielts-r-2-q13",
      "type": "mcq",
      "question": "Which heading best fits paragraph D?",
      "options": [
       "Benefits for participants",
       "The history of observation",
       "Can volunteers be trusted?"
      ],
      "answer": 2,
      "explanationEs": "Correcta: el párrafo D responde a los escépticos sobre fiabilidad. Clave: la primera frase plantea la pregunta que desarrolla.",
      "evidence": "can untrained observers be trusted?"
     }
    ]
   },
   {
    "id": "ielts-r-3",
    "title": "When a Language Falls Silent",
    "titleEs": "Cuando una lengua se apaga",
    "setting": "Passage 3. Answer questions 1–14.",
    "settingEs": "Texto 3 (14 preguntas): lenguas en peligro, documentación y revitalización.",
    "text": "A. Every two weeks, somewhere in the world, the last speaker of a language dies. Of the roughly seven thousand languages spoken today, linguists estimate that between a third and a half may disappear by the end of this century. Most are small languages, spoken by a few thousand people or fewer, often in regions of extraordinary diversity such as Papua New Guinea, the Amazon and the Caucasus.\n\nB. Languages rarely die because their speakers simply forget them. They die because speakers shift, usually under pressure, to a dominant language that offers schooling, employment and prestige. Parents who want their children to succeed may choose not to teach them the ancestral tongue, a decision that is rational for the family even as it proves fatal for the language. Colonisation, forced assimilation and the spread of mass media have accelerated this shift worldwide.\n\nC. What is lost when a language disappears? More than words. Languages encode ecological knowledge accumulated over centuries: names and uses of plants, seasonal patterns, navigation by stars and currents. They carry oral histories, jokes, songs and ways of classifying the world that may have no equivalent elsewhere. When the last speaker dies, a library burns, as the saying goes, without ever having been written down.\n\nD. Documentation is therefore urgent. Linguists record elderly speakers, compile dictionaries and describe grammars, increasingly with the communities themselves directing the work. Modern recording equipment is cheap and portable, and digital archives can preserve voices indefinitely. Yet documentation alone does not save a language; it preserves a record of it, as a photograph preserves the image of a demolished building.\n\nE. Revitalisation — bringing a language back into daily use — is harder but not impossible. Hebrew is the famous success, restored from liturgical use to a national language within a generation. More modestly, Māori 'language nests' in New Zealand, where young children are immersed with fluent elders, have produced new generations of speakers, and similar immersion schools now operate for Hawaiian, Welsh and many Indigenous languages in the Americas.\n\nF. Such efforts share certain ingredients: children learning the language early, prestige attached to speaking it, and domains of daily life — home, school, media, work — where it is actually used. Money helps, but community determination matters more; some well-funded programmes fail while poor communities succeed.\n\nG. No one can preserve every language, and speakers themselves have the right to choose. But a world that loses half its languages loses half its ways of being human. The task is to ensure that when a language falls silent, it does so by choice, not because its speakers were never given a fair chance to keep it alive.",
    "questions": [
     {
      "id": "ielts-r-3-q1",
      "type": "tfng",
      "question": "A language's last speaker dies roughly every two weeks.",
      "options": [
       "True",
       "False",
       "Not Given"
      ],
      "answer": 0,
      "explanationEs": "TRUE. Primera frase del texto (A). Clave: «Every two weeks… the last speaker … dies».",
      "evidence": "Every two weeks … the last speaker of a language dies"
     },
     {
      "id": "ielts-r-3-q2",
      "type": "tfng",
      "question": "Most of the world's languages are spoken by millions of people.",
      "options": [
       "True",
       "False",
       "Not Given"
      ],
      "answer": 1,
      "explanationEs": "FALSE. La mayoría son lenguas pequeñas, de unos miles o menos (A).",
      "evidence": "Most are small languages, spoken by a few thousand people or fewer"
     },
     {
      "id": "ielts-r-3-q3",
      "type": "tfng",
      "question": "Parents may stop teaching the ancestral language to help children succeed.",
      "options": [
       "True",
       "False",
       "Not Given"
      ],
      "answer": 0,
      "explanationEs": "TRUE. Buscan escolarización, empleo y prestigio en la lengua dominante (B).",
      "evidence": "Parents who want their children to succeed may choose not to teach them"
     },
     {
      "id": "ielts-r-3-q4",
      "type": "tfng",
      "question": "Mass media has slowed the loss of small languages.",
      "options": [
       "True",
       "False",
       "Not Given"
      ],
      "answer": 1,
      "explanationEs": "FALSE. Los medios han acelerado el cambio hacia lenguas dominantes (B). Clave: «accelerated» contradice «slowed».",
      "evidence": "spread of mass media have accelerated this shift"
     },
     {
      "id": "ielts-r-3-q5",
      "type": "tfng",
      "question": "Languages contain ecological knowledge built up over centuries.",
      "options": [
       "True",
       "False",
       "Not Given"
      ],
      "answer": 0,
      "explanationEs": "TRUE. Nombres y usos de plantas, estaciones, navegación (C).",
      "evidence": "encode ecological knowledge accumulated over centuries"
     },
     {
      "id": "ielts-r-3-q6",
      "type": "tfng",
      "question": "Documenting a language is enough to save it.",
      "options": [
       "True",
       "False",
       "Not Given"
      ],
      "answer": 1,
      "explanationEs": "FALSE. La documentación conserva un registro, como una foto de un edificio demolido; no salva la lengua (D).",
      "evidence": "documentation alone does not save a language"
     },
     {
      "id": "ielts-r-3-q7",
      "type": "tfng",
      "question": "Hebrew returned to daily national use within a generation.",
      "options": [
       "True",
       "False",
       "Not Given"
      ],
      "answer": 0,
      "explanationEs": "TRUE. De uso litúrgico a lengua nacional en una generación (E).",
      "evidence": "restored … to a national language within a generation"
     },
     {
      "id": "ielts-r-3-q8",
      "type": "tfng",
      "question": "Well-funded revitalisation programmes always succeed.",
      "options": [
       "True",
       "False",
       "Not Given"
      ],
      "answer": 1,
      "explanationEs": "FALSE. Algunos programas bien financiados fracasan; importa más la determinación comunitaria (F).",
      "evidence": "some well-funded programmes fail"
     },
     {
      "id": "ielts-r-3-q9",
      "type": "mcq",
      "question": "According to paragraph B, languages mainly die because…",
      "options": [
       "speakers shift to a dominant language under pressure",
       "speakers forget them",
       "they have no grammar"
      ],
      "answer": 0,
      "explanationEs": "Correcta: cambio a lengua dominante por presión social/económica. Clave: «rarely … forget … They die because speakers shift».",
      "evidence": "They die because speakers shift, usually under pressure"
     },
     {
      "id": "ielts-r-3-q10",
      "type": "mcq",
      "question": "The metaphor 'a library burns' emphasises…",
      "options": [
       "fires in villages",
       "irreplaceable knowledge lost unwritten",
       "the cost of books"
      ],
      "answer": 1,
      "explanationEs": "Correcta: conocimiento irreemplazable que nunca se escribió. Clave: la metáfora sigue a la lista de saberes perdidos.",
      "evidence": "a library burns … without ever having been written down"
     },
     {
      "id": "ielts-r-3-q11",
      "type": "mcq",
      "question": "What do Māori 'language nests' do?",
      "options": [
       "Immerse young children with fluent elders",
       "Record elderly speakers only",
       "Teach adults online"
      ],
      "answer": 0,
      "explanationEs": "Correcta: inmersión de niños pequeños con ancianos fluidos (E).",
      "evidence": "young children are immersed with fluent elders"
     },
     {
      "id": "ielts-r-3-q12",
      "type": "mcq",
      "question": "Which is NOT listed as an ingredient of successful revitalisation?",
      "options": [
       "Prestige for speakers",
       "Banning the dominant language",
       "Children learning early"
      ],
      "answer": 1,
      "explanationEs": "Correcta: prohibir la lengua dominante no se menciona. Sí: aprendizaje temprano, prestigio y ámbitos de uso diario (F).",
      "evidence": "children learning the language early, prestige … domains of daily life"
     },
     {
      "id": "ielts-r-3-q13",
      "type": "mcq",
      "question": "What matters more than money, according to paragraph F?",
      "options": [
       "Recording equipment",
       "Government size",
       "Community determination"
      ],
      "answer": 2,
      "explanationEs": "Correcta: la determinación de la comunidad. Clave: comparativo explícito «matters more».",
      "evidence": "community determination matters more"
     },
     {
      "id": "ielts-r-3-q14",
      "type": "mcq",
      "question": "Which statement best summarises the writer's conclusion?",
      "options": [
       "Small languages have no value",
       "Every language must be preserved at any cost",
       "Speakers should have a fair chance to keep their language if they choose"
      ],
      "answer": 2,
      "explanationEs": "Correcta: derecho a elegir, pero con oportunidad justa de mantenerla. Clave: «by choice, not because… never given a fair chance».",
      "evidence": "it does so by choice, not because its speakers were never given a fair chance"
     }
    ]
   }
  ],
  "writing": [
   {
    "id": "ielts-w-t1-1",
    "task": 1,
    "type": "line graph",
    "title": "Hospital admissions by age group",
    "titleEs": "Ingresos hospitalarios por edad",
    "prompt": "The graph shows hospital admissions per 1,000 people in three age groups in a country between 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
    "dataDescription": "Admissions per 1,000: age 65+ rose from 180 (2000) to 260 (2020), steepest after 2010. Age 45–64 rose from 95 to 120. Age 18–44 stayed roughly stable, 60 to 65, with a dip to 55 in 2010.",
    "objectiveEs": "Describir tendencias y comparar grupos de edad; overview claro sin opinión personal.",
    "checklist": [
     {
      "criterion": "Task Achievement / Response",
      "criterionEs": "Cumplimiento de la tarea",
      "checkEs": "¿Hay overview con la tendencia general y comparación entre grupos? ¿Cubres inicio, cambios y final con cifras?"
     },
     {
      "criterion": "Coherence & Cohesion",
      "criterionEs": "Coherencia y cohesión",
      "checkEs": "¿Párrafos: intro parafraseada, overview, detalles por grupo/tendencia? Conectores de contraste y tiempo variados."
     },
     {
      "criterion": "Lexical Resource",
      "criterionEs": "Recurso léxico",
      "checkEs": "Lenguaje de tendencias preciso: rose steadily, remained stable, peaked, dipped; sin repetir «increased» siempre."
     },
     {
      "criterion": "Grammatical Range & Accuracy",
      "criterionEs": "Gramática: variedad y precisión",
      "checkEs": "Pasado simple para datos, comparativos (higher than, the steepest rise) y frases complejas sin errores que bloqueen."
     }
    ],
    "modelBand8": "The line graph compares hospital admission rates per thousand people in three age groups over a twenty-year period.\n\nOverall, admissions rose in the two older groups, with by far the steepest increase among people aged 65 and over, whereas rates for younger adults remained broadly stable throughout the period.\n\nIn 2000, the oldest group already had the highest rate, at 180 admissions per thousand, roughly double the figure for 45- to 64-year-olds (95) and three times that for 18- to 44-year-olds (60). Over the following decade, admissions among the over-65s climbed steadily to about 210, while the middle group rose more gradually to approximately 105. By contrast, the youngest group fluctuated slightly, dipping to 55 in 2010 before recovering.\n\nAfter 2010, the gap widened considerably. Admissions for the oldest group accelerated, reaching 260 per thousand by 2020, while those for the middle group increased to 120. The youngest group, meanwhile, ended the period at 65 per thousand, only marginally higher than its starting point.",
    "keyPhrases": [
     {
      "en": "by far the steepest increase",
      "es": "con diferencia, el aumento más pronunciado"
     },
     {
      "en": "remained broadly stable",
      "es": "se mantuvo en general estable"
     },
     {
      "en": "the gap widened considerably",
      "es": "la brecha se amplió considerablemente"
     }
    ]
   },
   {
    "id": "ielts-w-t1-2",
    "task": 1,
    "type": "bar chart",
    "title": "Transport to work in three cities",
    "titleEs": "Transporte al trabajo en tres ciudades",
    "prompt": "The chart shows the percentage of commuters using different forms of transport in three cities in 2023. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
    "dataDescription": "City A: car 55%, bus 20%, train 10%, cycling/walking 15%. City B: car 30%, bus 25%, train 35%, cycling/walking 10%. City C: car 25%, bus 15%, train 5%, cycling/walking 55%.",
    "objectiveEs": "Comparar ciudades y medios de transporte agrupando datos, no listar cifra a cifra sin orden.",
    "checklist": [
     {
      "criterion": "Task Achievement / Response",
      "criterionEs": "Cumplimiento de la tarea",
      "checkEs": "¿Overview identifica el medio dominante en cada ciudad? ¿Comparas entre ciudades, no solo dentro de cada una?"
     },
     {
      "criterion": "Coherence & Cohesion",
      "criterionEs": "Coherencia y cohesión",
      "checkEs": "Agrupa por patrón (coche, transporte público, activo) con párrafos claros."
     },
     {
      "criterion": "Lexical Resource",
      "criterionEs": "Recurso léxico",
      "checkEs": "Porcentajes bien expresados: just over half, a quarter, the smallest share; «accounted for»."
     },
     {
      "criterion": "Grammatical Range & Accuracy",
      "criterionEs": "Gramática: variedad y precisión",
      "checkEs": "Comparativos/superlativos y «while/whereas» para contrastar sin errores."
     }
    ],
    "modelBand8": "The bar chart compares how commuters travelled to work in three cities in 2023.\n\nOverall, travel patterns differed markedly. The car dominated in City A, public transport was most important in City B, and City C stood out for its very high level of cycling and walking.\n\nIn City A, 55% of commuters drove, more than the other three modes combined. Buses accounted for a fifth of journeys, while trains and active travel made up 10% and 15% respectively. City B presented a more balanced picture: trains were the single most popular mode, at 35%, closely followed by cars at 30%, with buses carrying a quarter of commuters. Only one in ten people in City B cycled or walked.\n\nCity C was the exception. A majority, 55%, cycled or walked to work — more than five times the proportion in City B. Cars accounted for a quarter of journeys, buses for 15%, and trains for a mere 5%, the lowest figure in the chart.",
    "keyPhrases": [
     {
      "en": "more than the other three modes combined",
      "es": "más que los otros tres medios juntos"
     },
     {
      "en": "accounted for a fifth of journeys",
      "es": "representó una quinta parte de los desplazamientos"
     },
     {
      "en": "stood out for",
      "es": "destacó por"
     }
    ]
   },
   {
    "id": "ielts-w-t1-3",
    "task": 1,
    "type": "process",
    "title": "How drinking water is treated",
    "titleEs": "Cómo se trata el agua potable",
    "prompt": "The diagram shows the process by which drinking water is treated for a city. Summarise the information by selecting and reporting the main features. Write at least 150 words.",
    "dataDescription": "Stages: 1 river water collected at intake; 2 screening removes large debris; 3 chemicals added, particles clump (coagulation) and settle; 4 filtration through sand and gravel; 5 disinfection with chlorine/UV; 6 storage in covered reservoirs; 7 distribution to homes, quality tested daily.",
    "objectiveEs": "Describir un proceso en orden, en pasiva, con overview del número de etapas y resultado final.",
    "checklist": [
     {
      "criterion": "Task Achievement / Response",
      "criterionEs": "Cumplimiento de la tarea",
      "checkEs": "¿Overview dice cuántas etapas y de dónde a dónde va el agua? ¿Están todas las etapas en orden?"
     },
     {
      "criterion": "Coherence & Cohesion",
      "criterionEs": "Coherencia y cohesión",
      "checkEs": "Conectores de secuencia variados: first, subsequently, once, finally; no repetir «then» en cada frase."
     },
     {
      "criterion": "Lexical Resource",
      "criterionEs": "Recurso léxico",
      "checkEs": "Vocabulario del proceso: intake, debris, settle, filtration, disinfection; paráfrasis del enunciado."
     },
     {
      "criterion": "Grammatical Range & Accuracy",
      "criterionEs": "Gramática: variedad y precisión",
      "checkEs": "Pasiva en presente (is screened, are removed) y frases con «which/where» precisas."
     }
    ],
    "modelBand8": "The diagram illustrates the stages involved in treating river water to produce safe drinking water for a city.\n\nOverall, the process consists of seven main stages, beginning with the collection of raw water and ending with its distribution to homes, with several purification steps in between.\n\nFirst, water is drawn from a river at an intake point and passed through screens, which remove large debris such as branches and litter. Chemicals are then added, causing fine particles to clump together and settle at the bottom of large tanks, where they form a layer of sludge that is removed.\n\nSubsequently, the clearer water is filtered through beds of sand and gravel to trap any remaining particles. Once filtration is complete, the water is disinfected, using chlorine or ultraviolet light, to kill harmful bacteria and viruses. Finally, the treated water is stored in covered reservoirs before being pumped through pipes to homes and businesses. Quality is tested daily at several points to ensure the supply remains safe.",
    "keyPhrases": [
     {
      "en": "causing fine particles to clump together",
      "es": "haciendo que las partículas finas se agrupen"
     },
     {
      "en": "once filtration is complete",
      "es": "una vez completada la filtración"
     },
     {
      "en": "before being pumped through pipes",
      "es": "antes de bombearse por tuberías"
     }
    ]
   },
   {
    "id": "ielts-w-t2-1",
    "task": 2,
    "type": "opinion essay",
    "title": "Prevention vs treatment in healthcare",
    "titleEs": "Prevención frente a tratamiento",
    "prompt": "Some people believe governments should spend more money on preventing illness than on treating it. To what extent do you agree or disagree? Write at least 250 words.",
    "dataDescription": "",
    "objectiveEs": "Opinión clara y sostenida, ideas desarrolladas con explicación y ejemplos, conclusión coherente.",
    "checklist": [
     {
      "criterion": "Task Achievement / Response",
      "criterionEs": "Cumplimiento de la tarea",
      "checkEs": "¿Postura clara desde la introducción y mantenida? ¿Cada idea principal está explicada y ejemplificada?"
     },
     {
      "criterion": "Coherence & Cohesion",
      "criterionEs": "Coherencia y cohesión",
      "checkEs": "4–5 párrafos, una idea central por párrafo, conectores naturales (not «Firstly, Secondly» mecánico en todo)."
     },
     {
      "criterion": "Lexical Resource",
      "criterionEs": "Recurso léxico",
      "checkEs": "Colocaciones de salud: preventive care, chronic disease, early screening, cost-effective; paráfrasis del tema."
     },
     {
      "criterion": "Grammatical Range & Accuracy",
      "criterionEs": "Gramática: variedad y precisión",
      "checkEs": "Variedad: condicionales, pasiva, relativas; errores mínimos en frases complejas."
     }
    ],
    "modelBand8": "It is sometimes argued that public money is better spent on preventing disease than on treating people once they become ill. I largely agree with this view, although treatment will always remain essential.\n\nPrevention is both humane and economical. Many of the most expensive conditions treated in hospitals, such as type 2 diabetes, heart disease and some cancers, are strongly influenced by lifestyle. Programmes that help people stop smoking, eat more healthily or become active can therefore prevent years of suffering at a fraction of the cost of long-term medication and surgery. Vaccination and early screening offer similar value: detecting cervical cancer at a pre-cancerous stage, for example, is far cheaper and less traumatic than treating advanced disease.\n\nNevertheless, prevention cannot replace treatment. Accidents, genetic disorders and many infections cannot be prevented, and patients who are already ill have a right to care regardless of how their condition arose. Moreover, preventive programmes only work if people participate, which requires trust and sustained funding rather than short campaigns.\n\nPrevention also reduces inequality. Illness is concentrated in poorer communities, where people have less access to healthy food, safe places to exercise and regular screening. Well-designed preventive services, delivered through schools, workplaces and community clinics, can reach these groups before problems become emergencies. Treatment alone, by contrast, tends to help people only after damage has already occurred, which is both less fair and less efficient.\n\nIn conclusion, governments should shift the balance towards prevention because it saves both lives and money, while continuing to fund effective treatment for those who need it. The wisest policy is not prevention instead of treatment, but prevention first.",
    "keyPhrases": [
     {
      "en": "at a fraction of the cost",
      "es": "por una fracción del coste"
     },
     {
      "en": "shift the balance towards prevention",
      "es": "desplazar el equilibrio hacia la prevención"
     },
     {
      "en": "regardless of how their condition arose",
      "es": "independientemente de cómo surgió su enfermedad"
     }
    ]
   },
   {
    "id": "ielts-w-t2-2",
    "task": 2,
    "type": "discussion essay",
    "title": "Technology in the classroom",
    "titleEs": "Tecnología en el aula",
    "prompt": "Some people think technology has improved education, while others believe it distracts students from learning. Discuss both views and give your own opinion. Write at least 250 words.",
    "dataDescription": "",
    "objectiveEs": "Discutir ambas posturas con equilibrio y dar opinión propia justificada.",
    "checklist": [
     {
      "criterion": "Task Achievement / Response",
      "criterionEs": "Cumplimiento de la tarea",
      "checkEs": "¿Ambas posturas discutidas y opinión propia clara? No escribas solo una cara."
     },
     {
      "criterion": "Coherence & Cohesion",
      "criterionEs": "Coherencia y cohesión",
      "checkEs": "Introducción, postura A, postura B, opinión/conclusión; progresión lógica con referencias claras."
     },
     {
      "criterion": "Lexical Resource",
      "criterionEs": "Recurso léxico",
      "checkEs": "Léxico educativo: interactive resources, attention span, digital literacy, instant feedback."
     },
     {
      "criterion": "Grammatical Range & Accuracy",
      "criterionEs": "Gramática: variedad y precisión",
      "checkEs": "Concesivas (although, while), comparativas y condicionales bien formadas."
     }
    ],
    "modelBand8": "Technology now plays a central role in most classrooms, but opinions differ on whether its influence is positive. This essay will discuss both views before giving my own opinion.\n\nSupporters argue that technology makes learning richer and more personal. Interactive simulations allow science students to conduct experiments that would be dangerous or expensive in reality, while language applications give instant feedback and let learners practise at their own pace. The internet also gives schools in poor areas access to libraries and expert teaching that they could never otherwise afford. Used well, technology can therefore reduce inequality as well as raise standards.\n\nCritics, however, point to distraction. The same tablet that holds a textbook also holds games and social media, and teachers report that students' attention is easily pulled away from difficult tasks. There is also a risk that easy answers online discourage the slower thinking that deep learning requires: copying a solution is not the same as understanding it.\n\nMuch also depends on teachers. When teachers are trained to design tasks that technology genuinely improves — collecting real data, collaborating with students in another country, or receiving feedback on drafts — devices become tools for thinking. Without that training, schools may simply replace paper worksheets with digital ones, gaining cost and distraction but little learning. Investment in teachers is therefore as important as investment in equipment.\n\nIn my view, the technology itself is neither good nor bad; what matters is how it is used. Schools should teach digital discipline, set clear rules for devices, and choose tools that require students to think rather than merely click. With that guidance, the benefits clearly outweigh the risks.",
    "keyPhrases": [
     {
      "en": "at their own pace",
      "es": "a su propio ritmo"
     },
     {
      "en": "attention is easily pulled away",
      "es": "la atención se desvía fácilmente"
     },
     {
      "en": "the benefits clearly outweigh the risks",
      "es": "los beneficios superan claramente a los riesgos"
     }
    ]
   },
   {
    "id": "ielts-w-t2-3",
    "task": 2,
    "type": "problem-solution essay",
    "title": "Cars in city centres",
    "titleEs": "Coches en el centro de las ciudades",
    "prompt": "Many city centres suffer from traffic congestion and air pollution caused by private cars. What problems does this cause, and what solutions can you suggest? Write at least 250 words.",
    "dataDescription": "",
    "objectiveEs": "Problemas y soluciones emparejados: cada solución responde a un problema citado.",
    "checklist": [
     {
      "criterion": "Task Achievement / Response",
      "criterionEs": "Cumplimiento de la tarea",
      "checkEs": "¿Respondes a las dos partes (problemas Y soluciones) con desarrollo equilibrado?"
     },
     {
      "criterion": "Coherence & Cohesion",
      "criterionEs": "Coherencia y cohesión",
      "checkEs": "Párrafo de problemas, párrafo(s) de soluciones enlazados con «To address this…»."
     },
     {
      "criterion": "Lexical Resource",
      "criterionEs": "Recurso léxico",
      "checkEs": "Léxico urbano: congestion, emissions, public transport, pedestrian zones, congestion charge."
     },
     {
      "criterion": "Grammatical Range & Accuracy",
      "criterionEs": "Gramática: variedad y precisión",
      "checkEs": "Modales de sugerencia (should, could), pasiva y condicionales para efectos."
     }
    ],
    "modelBand8": "Private cars have brought freedom to millions, but in dense city centres they now create serious problems. This essay will outline those problems and suggest practical solutions.\n\nThe most visible problem is congestion. When thousands of drivers compete for limited road space, journeys become slow and unpredictable, buses are trapped in the same queues, and businesses lose money through delayed deliveries. Air pollution is equally damaging. Exhaust fumes aggravate asthma, particularly in children, and contribute to climate change. Finally, streets dominated by traffic are noisy and dangerous, discouraging walking and cycling and weakening community life.\n\nSeveral measures can address these issues together. First, cities should make public transport faster and cheaper than driving, for example through dedicated bus lanes and integrated tickets. Second, congestion charges, already used in London and Singapore, discourage unnecessary car journeys while raising money for transport improvements. Third, safe cycle lanes and pedestrian zones make short journeys attractive without a car, which benefits health as well as air quality.\n\nElectric cars alone will not solve these problems. Although they reduce exhaust emissions, they still occupy road space, cause congestion and produce noise at speed. Cities must therefore reduce the number of journeys by car, not merely change how cars are powered. Planning also matters: when homes, schools and shops are built close together, walking becomes practical and the need to drive falls naturally.\n\nIn conclusion, congestion and pollution are not inevitable prices of urban life. With better public transport, sensible charges and streets designed for people, cities can keep the benefits of mobility without surrendering their centres to cars.",
    "keyPhrases": [
     {
      "en": "trapped in the same queues",
      "es": "atrapados en las mismas colas"
     },
     {
      "en": "aggravate asthma",
      "es": "agravar el asma"
     },
     {
      "en": "streets designed for people",
      "es": "calles diseñadas para las personas"
     }
    ]
   }
  ],
  "speaking": [
   {
    "id": "ielts-sp-1",
    "part": 1,
    "title": "Part 1: familiar topics",
    "titleEs": "Parte 1: temas familiares",
    "setting": "4–5 minutes of short questions about home, work, health and daily life. Answer in 2–4 sentences: answer, reason, example.",
    "settingEs": "Respuestas cortas pero desarrolladas: respuesta + razón + ejemplo. Compara banda 6 y banda 8.",
    "questions": [
     {
      "id": "ielts-sp1-q1",
      "question": "Where do you live?",
      "modelBand6": "I live in a flat in a city in Spain. It is near my work.",
      "modelBand8": "I live in a small flat on the outskirts of the city, about twenty minutes from the hospital where I work. It is not particularly spacious, but the neighbourhood is quiet and there is a park nearby, which I really appreciate after night shifts.",
      "whyBetterEs": "Banda 8: detalle específico, contraste (not spacious, but…), vocabulario preciso (outskirts, neighbourhood) y razón personal.",
      "usefulPhrases": [
       {
        "en": "on the outskirts of the city",
        "es": "en las afueras de la ciudad"
       },
       {
        "en": "which I really appreciate",
        "es": "lo cual valoro mucho"
       }
      ]
     },
     {
      "id": "ielts-sp1-q2",
      "question": "Do you work or are you a student?",
      "modelBand6": "I work as a nurse in a hospital. I like my job because I help people.",
      "modelBand8": "I work as a nurse in an emergency department, which can be demanding but also very rewarding. I particularly enjoy the teamwork, because in an emergency everyone has a clear role and you have to communicate quickly and calmly.",
      "whyBetterEs": "Banda 8: especialidad concreta, adjetivos equilibrados (demanding/rewarding) y explicación desarrollada con «because».",
      "usefulPhrases": [
       {
        "en": "demanding but rewarding",
        "es": "exigente pero gratificante"
       },
       {
        "en": "communicate quickly and calmly",
        "es": "comunicarse rápido y con calma"
       }
      ]
     },
     {
      "id": "ielts-sp1-q3",
      "question": "How do you usually travel to work?",
      "modelBand6": "I go by bus. It takes thirty minutes.",
      "modelBand8": "I normally take the bus, which takes around half an hour depending on traffic. If I finish a night shift, though, I sometimes walk home through the park to clear my head before sleeping.",
      "whyBetterEs": "Banda 8: matiz con «depending on», excepción con «though» y finalidad («to clear my head»).",
      "usefulPhrases": [
       {
        "en": "depending on traffic",
        "es": "según el tráfico"
       },
       {
        "en": "to clear my head",
        "es": "para despejarme"
       }
      ]
     },
     {
      "id": "ielts-sp1-q4",
      "question": "Do you try to keep healthy?",
      "modelBand6": "Yes, I exercise and eat vegetables. It is important.",
      "modelBand8": "I try to, although shift work makes it challenging. I run twice a week and cook most of my meals at home, because eating well gives me more energy during long shifts. I am not perfect, though — I probably drink too much coffee.",
      "whyBetterEs": "Banda 8: concesión honesta, hábitos concretos con frecuencia y toque personal que suena natural.",
      "usefulPhrases": [
       {
        "en": "shift work makes it challenging",
        "es": "el trabajo por turnos lo hace difícil"
       },
       {
        "en": "I am not perfect, though",
        "es": "aunque no soy perfecto"
       }
      ]
     },
     {
      "id": "ielts-sp1-q5",
      "question": "What do you do in your free time?",
      "modelBand6": "I watch films and meet friends.",
      "modelBand8": "In my free time I enjoy watching films, especially thrillers, and meeting friends for coffee. After a busy week at the hospital, I prefer relaxed activities rather than anything too energetic.",
      "whyBetterEs": "Banda 8: preferencias con «especially/rather than» y conexión con su vida laboral.",
      "usefulPhrases": [
       {
        "en": "rather than anything too energetic",
        "es": "en lugar de algo demasiado enérgico"
       }
      ]
     },
     {
      "id": "ielts-sp1-q6",
      "question": "Has your hometown changed much in recent years?",
      "modelBand6": "Yes, there are more buildings and more people now.",
      "modelBand8": "Yes, quite a lot. Several new apartment blocks have been built near the river, and the old market has been renovated. Unfortunately, traffic has become heavier, so the centre feels less peaceful than it did when I was a child.",
      "whyBetterEs": "Banda 8: pasiva presente perfecto (have been built/renovated), contraste positivo/negativo y comparación con el pasado.",
      "usefulPhrases": [
       {
        "en": "has been renovated",
        "es": "ha sido renovado"
       },
       {
        "en": "less peaceful than it did",
        "es": "menos tranquilo que antes"
       }
      ]
     }
    ]
   },
   {
    "id": "ielts-sp-2",
    "part": 2,
    "title": "Part 2: cue card (long turn)",
    "titleEs": "Parte 2: tarjeta y monólogo de 2 minutos",
    "setting": "You have 1 minute to prepare and 1–2 minutes to speak. Cover all points on the card, in order, with a short introduction and conclusion.",
    "settingEs": "1 minuto de preparación, 1–2 de habla. Cubre todos los puntos en orden, con introducción y cierre.",
    "questions": [
     {
      "id": "ielts-sp2-q1",
      "question": "Describe a person who has helped you. You should say: who this person is; how you know them; how they helped you; and explain how you felt about it.",
      "modelBand6": "A person who helped me is my teacher. She helped me study English. She gave me books and corrected my homework. I felt very happy and grateful.",
      "modelBand8": "I'd like to talk about my first nursing mentor, a senior nurse I worked with during my training. When I started on the ward, I was technically competent but terrified of making a mistake in front of patients. Instead of criticising me, she would quietly observe, then afterwards ask what I thought had gone well before suggesting one thing to improve. Over several months, that approach transformed my confidence. I felt deeply grateful, not only because she taught me clinical skills, but because she showed me how to support others without humiliating them — something I now try to copy with students myself.",
      "whyBetterEs": "Banda 8: historia con arco (miedo→confianza), tiempos variados (would, past), vocabulario preciso y cierre reflexivo que responde al «how you felt».",
      "usefulPhrases": [
       {
        "en": "technically competent but terrified",
        "es": "técnicamente competente pero aterrorizado"
       },
       {
        "en": "without humiliating them",
        "es": "sin humillarlos"
       }
      ]
     },
     {
      "id": "ielts-sp2-q2",
      "question": "Describe a skill you learned as an adult. You should say: what the skill is; why you learned it; how you learned it; and explain how useful it has been.",
      "modelBand6": "I learned to drive as an adult. I needed a car for work. I took lessons with an instructor. It is useful because I can travel easily.",
      "modelBand8": "A skill I learned relatively late is driving; I did not pass my test until I was twenty-eight. I had always relied on buses, but when I started working night shifts, public transport simply did not run at the hours I needed. I took lessons twice a week for about four months, and although I failed my first test because of nerves, I passed the second time. It has been enormously useful: I can accept shifts at different hospitals, and I no longer waste hours waiting for connections. More than convenience, it gave me a sense of independence I had not expected.",
      "whyBetterEs": "Banda 8: razón ligada a su vida, detalle del proceso con contratiempo, y beneficio en dos niveles (práctico y personal).",
      "usefulPhrases": [
       {
        "en": "relatively late",
        "es": "relativamente tarde"
       },
       {
        "en": "a sense of independence",
        "es": "una sensación de independencia"
       }
      ]
     },
     {
      "id": "ielts-sp2-q3",
      "question": "Describe a place you visited that you would like to return to. You should say: where it is; when you went; what you did there; and explain why you want to return.",
      "modelBand6": "I visited a small town near the sea. I went last summer with friends. We swam and ate in restaurants. I want to return because it was beautiful.",
      "modelBand8": "I would love to return to a small coastal town I visited two summers ago with two friends. We rented a simple apartment near the harbour and spent our days swimming, walking along the cliffs and cooking fish we bought from the market. What made it special was the pace of life: nobody seemed to be in a hurry, and in the evenings local families filled the square. After the intensity of hospital work, that calm stayed with me for weeks. Next time, I would go in spring, when it is quieter, and stay longer.",
      "whyBetterEs": "Banda 8: descripción sensorial y de atmósfera, contraste con su trabajo y plan futuro con condicional («I would go…»).",
      "usefulPhrases": [
       {
        "en": "the pace of life",
        "es": "el ritmo de vida"
       },
       {
        "en": "that calm stayed with me",
        "es": "esa calma me acompañó"
       }
      ]
     }
    ]
   },
   {
    "id": "ielts-sp-3",
    "part": 3,
    "title": "Part 3: discussion",
    "titleEs": "Parte 3: discusión abstracta",
    "setting": "4–5 minutes of abstract discussion linked to Part 2 themes. Give opinions, reasons, examples and consider other views.",
    "settingEs": "Preguntas abstractas: opinión + razón + ejemplo + matiz. Compara banda 6 y 8.",
    "questions": [
     {
      "id": "ielts-sp3-q1",
      "question": "Why do some people find it difficult to ask for help?",
      "modelBand6": "Because they are shy or proud. They want to do everything alone.",
      "modelBand8": "I think there are cultural as well as personal reasons. In some societies, independence is highly valued, so asking for help can feel like admitting failure. Others worry about being a burden, especially older people who do not want to trouble their children. Ironically, refusing help often creates bigger problems later, for example when a small health issue becomes an emergency.",
      "whyBetterEs": "Banda 8: causas múltiples, ejemplo concreto y consecuencia irónica; vocabulario abstracto (burden, admitting failure).",
      "usefulPhrases": [
       {
        "en": "being a burden",
        "es": "ser una carga"
       },
       {
        "en": "admitting failure",
        "es": "admitir un fracaso"
       }
      ]
     },
     {
      "id": "ielts-sp3-q2",
      "question": "Is it better to learn skills as a child or as an adult?",
      "modelBand6": "As a child is better because children learn fast. Adults are busy.",
      "modelBand8": "It depends on the skill. Children generally acquire pronunciation and physical skills, like swimming or playing an instrument, more naturally because they have time to practise and are less afraid of mistakes. Adults, however, learn with clearer motivation; a nurse learning a language for work, for instance, may progress faster than a schoolchild who sees no purpose. So age matters less than motivation and opportunity to practise.",
      "whyBetterEs": "Banda 8: respuesta equilibrada «it depends», contraste children/adults y conclusión matizada.",
      "usefulPhrases": [
       {
        "en": "less afraid of mistakes",
        "es": "menos miedo a equivocarse"
       },
       {
        "en": "clearer motivation",
        "es": "motivación más clara"
       }
      ]
     },
     {
      "id": "ielts-sp3-q3",
      "question": "How has tourism changed small coastal towns?",
      "modelBand6": "Tourism brings money but also many people and pollution.",
      "modelBand8": "Tourism has brought both prosperity and pressure. On the positive side, hotels and restaurants create jobs in places where fishing or farming no longer employ many people. On the negative side, house prices rise beyond what local workers can afford, and in summer the infrastructure — water, roads, waste collection — struggles to cope. The challenge is to welcome visitors without turning a living town into a stage set.",
      "whyBetterEs": "Banda 8: estructura both/and, ejemplos económicos y sociales, metáfora final precisa (stage set).",
      "usefulPhrases": [
       {
        "en": "beyond what local workers can afford",
        "es": "más allá de lo que los trabajadores locales pueden pagar"
       },
       {
        "en": "struggles to cope",
        "es": "le cuesta dar abasto"
       }
      ]
     },
     {
      "id": "ielts-sp3-q4",
      "question": "Should governments invest more in preventing illness or treating it?",
      "modelBand6": "Prevention is better because it is cheaper. Treatment is also necessary.",
      "modelBand8": "Ideally, governments should invest in both, but the balance is currently wrong in many countries. Hospitals consume most of the budget because illness is urgent and visible, whereas prevention — vaccination, screening, healthier environments — pays off slowly and is politically less attractive. Yet every case of diabetes prevented saves years of treatment costs. A sensible policy would protect hospital funding while steadily increasing the share spent on prevention.",
      "whyBetterEs": "Banda 8: postura con matiz, explicación política del desequilibrio y propuesta concreta.",
      "usefulPhrases": [
       {
        "en": "pays off slowly",
        "es": "da frutos lentamente"
       },
       {
        "en": "steadily increasing the share",
        "es": "aumentar gradualmente la proporción"
       }
      ]
     },
     {
      "id": "ielts-sp3-q5",
      "question": "How might technology change healthcare in the next twenty years?",
      "modelBand6": "Doctors will use computers more. Patients will talk to doctors online.",
      "modelBand8": "I expect remote monitoring to become routine: patients with heart failure, for example, already send daily weight and blood-pressure readings from home, allowing nurses to intervene before a crisis. Artificial intelligence will probably help analyse scans and predict deterioration, but it is unlikely to replace clinical judgement or the human reassurance patients need. The risk is inequality — people without digital skills or internet access must not receive a second-class service.",
      "whyBetterEs": "Banda 8: predicciones con «will probably/unlikely to», ejemplo clínico realista y riesgo social (inequality).",
      "usefulPhrases": [
       {
        "en": "intervene before a crisis",
        "es": "intervenir antes de una crisis"
       },
       {
        "en": "a second-class service",
        "es": "un servicio de segunda clase"
       }
      ]
     },
     {
      "id": "ielts-sp3-q6",
      "question": "Do you think people today have less free time than in the past?",
      "modelBand6": "Yes, people work more and use phones all the time.",
      "modelBand8": "In some ways, yes. Although working hours are shorter than a century ago, work now follows people home through email and messaging, so they rarely switch off completely. At the same time, labour-saving devices have removed much housework, which suggests the problem is less the amount of time than how fragmented it feels. Protecting uninterrupted leisure has become a skill in itself.",
      "whyBetterEs": "Banda 8: concesión histórica, distinción cantidad/fragmentación y conclusión original.",
      "usefulPhrases": [
       {
        "en": "rarely switch off completely",
        "es": "rara vez desconectan del todo"
       },
       {
        "en": "how fragmented it feels",
        "es": "lo fragmentado que se siente"
       }
      ]
     }
    ]
   }
  ]
 }
};
