const systems={
  closed:{label:'Garde fermée',title:'Système Garde Fermée',meta:'18 nœuds · Tous niveaux',nodes:[
    {id:'closed',x:50,y:48,type:'position',label:'Garde fermée',tag:'POSITION',description:'Position de contrôle depuis laquelle vous cassez la posture et créez des angles.',level:'Débutant',success:'Haute',keys:['Genoux connectés','Contrôle de posture','Hanches mobiles'],reactions:['Il posture','Il cache un bras','Il ouvre debout']},
    {id:'posture',x:50,y:18,type:'reaction',label:'Il posture',tag:'RÉACTION',description:'L’adversaire redresse sa colonne et éloigne sa tête.',level:'Débutant',success:'Fréquente',keys:['Ne pas tirer seulement avec les bras','Remonter les genoux','Créer un angle'],reactions:['Cross collar','Hip bump','Arm drag']},
    {id:'arm',x:25,y:36,type:'reaction',label:'Il expose un bras',tag:'RÉACTION',description:'Un coude quitte sa ligne centrale et ouvre une attaque.',level:'Débutant',success:'Fréquente',keys:['Isoler le coude','Contrôler le poignet','Tourner les hanches'],reactions:['Armbar','Triangle','Kimura']},
    {id:'stand',x:75,y:36,type:'reaction',label:'Il ouvre debout',tag:'RÉACTION',description:'L’adversaire se lève pour casser la garde.',level:'Intermédiaire',success:'Fréquente',keys:['Contrôler une cheville','Décaler les hanches','Conserver une connexion'],reactions:['Muscle sweep','K guard','Technical stand-up']},
    {id:'triangle',x:22,y:63,type:'technique',goal:'attack',label:'Triangle',tag:'SOUMISSION',description:'Cassez l’alignement, contrôlez un bras et créez l’angle avant de verrouiller.',level:'Débutant',success:'Haute',keys:['Casser la posture','Contrôler un bras','Angle à 90°'],reactions:['Il posture → Omoplata','Il empile → angle latéral','Il cache le bras → Armbar']},
    {id:'armbar',x:43,y:72,type:'technique',goal:'attack',label:'Armbar',tag:'SOUMISSION',description:'Isolez le bras et contrôlez la ligne d’épaule avant d’étendre les hanches.',level:'Débutant',success:'Haute',keys:['Genou serré','Talon lourd','Pouce vers le ciel'],reactions:['Il retire le bras → Triangle','Il empile → Pendulum','Il tourne → Back take']},
    {id:'hip',x:69,y:66,type:'technique',goal:'transition',label:'Hip bump sweep',tag:'RENVERSEMENT',description:'Utilisez sa posture haute pour connecter vos hanches à son épaule.',level:'Débutant',success:'Haute',keys:['Main d’appui proche','Hanches hautes','Coude capturé'],reactions:['Il poste → Kimura','Il recule → Technical stand-up','Il pousse → Guillotine']},
    {id:'omoplata',x:17,y:86,type:'transition',goal:'transition',label:'Omoplata',tag:'TRANSITION',description:'Alternative lorsque l’adversaire retire son bras ou posture dans le triangle.',level:'Intermédiaire',success:'Moyenne',keys:['Contrôle de hanche','Jambes lourdes','Sortir l’angle'],reactions:['Il roule → Top position','Il se redresse → Sweep','Il cache le bras → Back take']},
    {id:'back',x:50,y:91,type:'transition',goal:'transition',label:'Prise de dos',tag:'TRANSITION',description:'Exploitez sa rotation défensive pour passer derrière les épaules.',level:'Intermédiaire',success:'Haute',keys:['Ceinture de sécurité','Poitrine dans le dos','Premier crochet'],reactions:['Il tourne → Mount','Il cache le cou → Arm trap','Il glisse au sol → Seatbelt']},
    {id:'kimura',x:82,y:84,type:'transition',goal:'attack',label:'Kimura',tag:'SOUMISSION / HUB',description:'La Kimura sert de soumission, de contrôle et de passerelle vers le dos.',level:'Intermédiaire',success:'Haute',keys:['Poignet verrouillé','Coude collé','Rotation du buste'],reactions:['Il tend le bras → Armbar','Il roule → Dos','Il bloque → Sweep']}
  ],links:[['closed','posture'],['closed','arm'],['closed','stand'],['arm','triangle'],['arm','armbar'],['posture','hip'],['stand','hip'],['triangle','omoplata'],['triangle','armbar'],['armbar','back'],['hip','kimura'],['kimura','back']]},
  half:{label:'Demi-garde dessous',title:'Demi-garde dessous',meta:'14 nœuds · Intermédiaire',nodes:[
    {id:'half',x:50,y:45,type:'position',label:'Demi-garde',tag:'POSITION',description:'Contrôlez la distance et empêchez le crossface.',level:'Intermédiaire',success:'Haute',keys:['Frame intérieur','Genou bouclier','Tête protégée'],reactions:['Il crossface','Il recule','Il pose le genou']},
    {id:'cross',x:50,y:17,type:'reaction',label:'Il crossface',tag:'RÉACTION',description:'Il contrôle votre tête et aplatit vos épaules.',level:'Intermédiaire',success:'Critique',keys:['Main au biceps','Cadre clavicule','Revenir sur le côté'],reactions:['Pummel intérieur','Knee shield','Underhook']},
    {id:'frame',x:24,y:43,type:'technique',goal:'escape',label:'Recréer le frame',tag:'PRIORITÉ',description:'Reconstituez un cadre osseux pour libérer votre tête.',level:'Débutant',success:'Haute',keys:['Avant-bras clavicule','Coude protégé','Hanches en retrait'],reactions:['Il pousse → Underhook','Il recule → Sit-up','Il insiste → Knee shield']},
    {id:'under',x:72,y:42,type:'technique',goal:'transition',label:'Underhook',tag:'CONTRÔLE',description:'Passez sous son bras pour gagner la bataille des épaules.',level:'Intermédiaire',success:'Haute',keys:['Tête sous le menton','Coude profond','Genoux actifs'],reactions:['Il whizzer → Dogfight','Il recule → Single leg','Il écrase → Knee tap']},
    {id:'shield',x:20,y:72,type:'transition',goal:'escape',label:'Knee shield',tag:'RÉCUPÉRATION',description:'Replacez le genou comme cadre dynamique.',level:'Débutant',success:'Haute',keys:['Pied actif','Genou poitrine','Frame au biceps'],reactions:['Il recule → Sit-up guard','Il pousse → Underhook','Il contourne → Recover guard']},
    {id:'dog',x:65,y:72,type:'transition',goal:'transition',label:'Dogfight',tag:'TRANSITION',description:'Montez sur le coude puis la main pour combattre la hanche.',level:'Intermédiaire',success:'Haute',keys:['Tête haute','Genoux sous vous','Hanche connectée'],reactions:['Il whizzer → Knee tap','Il recule → Back take','Il pousse → Roll under']},
    {id:'sweep',x:48,y:91,type:'technique',goal:'attack',label:'Knee tap sweep',tag:'RENVERSEMENT',description:'Supprimez son appui proche et dirigez ses épaules.',level:'Intermédiaire',success:'Haute',keys:['Contrôle du genou','Tête sous le menton','Avancer en diagonale'],reactions:['Il poste → Back take','Il saute → Single leg','Il tombe → Stabiliser']}
  ],links:[['half','cross'],['half','frame'],['half','under'],['cross','frame'],['frame','shield'],['frame','under'],['under','dog'],['dog','sweep'],['shield','dog']]},
  side:{label:'Side control dessous',title:'Sorties de Side Control',meta:'13 nœuds · Débutant',nodes:[
    {id:'side',x:50,y:45,type:'position',label:'Side control',tag:'POSITION',description:'Position inférieure : votre priorité est la structure avant le mouvement.',level:'Débutant',success:'Critique',keys:['Coudes proches','Cadres osseux','Hanches disponibles'],reactions:['Il crossface','Il contrôle la hanche','Il monte']},
    {id:'frames',x:27,y:28,type:'technique',goal:'escape',label:'Frames',tag:'PRIORITÉ',description:'Placez vos structures entre son poids et votre cage thoracique.',level:'Débutant',success:'Haute',keys:['Avant-bras clavicule','Main sur hanche','Coudes fermés'],reactions:['Il avance → Bridge','Il recule → Shrimp','Il change de côté → Regard intérieur']},
    {id:'bridge',x:70,y:28,type:'reaction',label:'Il transfère son poids',tag:'RÉACTION',description:'Son centre de gravité devient exploitable.',level:'Débutant',success:'Fréquente',keys:['Pieds proches','Pont diagonal','Tourner les épaules'],reactions:['Elbow escape','Underhook','Ghost escape']},
    {id:'shrimp',x:22,y:65,type:'technique',goal:'escape',label:'Shrimp escape',tag:'SORTIE',description:'Créez l’espace suffisant pour replacer le genou.',level:'Débutant',success:'Haute',keys:['Pont avant shrimp','Hanche loin','Genou au sternum'],reactions:['Il ferme → Reframe','Il recule → Recover guard','Il monte → Elbow escape']},
    {id:'underhook2',x:52,y:72,type:'transition',goal:'transition',label:'Underhook escape',tag:'TRANSITION',description:'Passez sous son bras et dirigez-vous vers les genoux.',level:'Intermédiaire',success:'Haute',keys:['Tourner sur le côté','Tête protégée','Coude profond'],reactions:['Il whizzer → Dogfight','Il recule → Single leg','Il sprawl → Turtle']},
    {id:'guard',x:80,y:67,type:'transition',goal:'escape',label:'Récupérer la garde',tag:'OBJECTIF',description:'Replacez vos jambes entre vos torses.',level:'Débutant',success:'Haute',keys:['Cadres maintenus','Genou intérieur','Cheville protégée'],reactions:['Closed guard','Half guard','Butterfly']}
  ],links:[['side','frames'],['side','bridge'],['frames','shrimp'],['bridge','underhook2'],['shrimp','guard'],['underhook2','guard']]}
};

const dialogs={subscribe:document.querySelector('#subscribe'),login:document.querySelector('#login')};
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>dialogs[b.dataset.open].showModal()));
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
const toast=document.querySelector('#toast');document.querySelectorAll('form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();f.closest('dialog')?.close();toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),3000)}));

let current='closed',scale=1,goal='all',query='';
const mindmap=document.querySelector('#mindmap'),detail=document.querySelector('#detailPanel');
const situationList=document.querySelector('#situationList');
Object.entries(systems).forEach(([key,s])=>{const b=document.createElement('button');b.className='situation-item'+(key===current?' active':'');b.dataset.system=key;b.innerHTML=`<span>${s.label}</span><small>›</small>`;b.onclick=()=>{current=key;scale=1;goal='all';document.querySelectorAll('.goal-pills button').forEach(x=>x.classList.toggle('active',x.dataset.goal==='all'));renderSituations();renderMap()};situationList.appendChild(b)});
function renderSituations(){document.querySelectorAll('.situation-item').forEach(b=>b.classList.toggle('active',b.dataset.system===current))}
function line(x1,y1,x2,y2,active=false){const el=document.createElement('div');const rect=mindmap.getBoundingClientRect();const a={x:x1/100*rect.width,y:y1/100*rect.height},b={x:x2/100*rect.width,y:y2/100*rect.height};const len=Math.hypot(b.x-a.x,b.y-a.y),ang=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;el.className='connector'+(active?' active':'');Object.assign(el.style,{width:`${len}px`,left:`${a.x}px`,top:`${a.y}px`,transform:`rotate(${ang}deg)`});mindmap.appendChild(el)}
function renderMap(){const s=systems[current];mindmap.innerHTML='';mindmap.style.transform=`scale(${scale})`;document.querySelector('#zoomValue').textContent=Math.round(scale*100)+'%';document.querySelector('#canvasTitle').textContent=s.title;document.querySelector('#pathTitle').textContent=s.label+' → système connecté';document.querySelector('#pathMeta').textContent=s.meta;
  requestAnimationFrame(()=>{s.links.forEach((l,i)=>{const a=s.nodes.find(n=>n.id===l[0]),b=s.nodes.find(n=>n.id===l[1]);line(a.x,a.y,b.x,b.y,i<2)});s.nodes.forEach((n,i)=>{const visible=(goal==='all'||n.goal===goal||!n.goal)&&(n.label+' '+n.tag).toLowerCase().includes(query);if(!visible)return;const el=document.createElement('button');el.className=`map-node ${n.type}`+(i===0?' active':'');el.style.left=n.x+'%';el.style.top=n.y+'%';el.innerHTML=`<small>${n.tag}</small><strong>${n.label}</strong>`;el.onclick=()=>showDetail(n,el);mindmap.appendChild(el)});showDetail(s.nodes[0],mindmap.querySelector('.map-node'),false)})}
function showDetail(n,el,open=true){document.querySelectorAll('.map-node').forEach(x=>x.classList.remove('active'));el?.classList.add('active');document.querySelector('#detailType').textContent=n.tag;document.querySelector('#detailTitle').textContent=n.label;document.querySelector('#detailDescription').textContent=n.description;document.querySelector('#detailLevel').textContent=n.level;document.querySelector('#detailSuccess').textContent=n.success;document.querySelector('#detailLinks').textContent=n.reactions.length;document.querySelector('#detailKeys').innerHTML=n.keys.map(k=>`<li>${k}</li>`).join('');document.querySelector('#detailReactions').innerHTML=n.reactions.map(r=>`<button>${r} →</button>`).join('');if(open&&innerWidth<1150)detail.classList.add('open')}
document.querySelector('#detailClose').onclick=()=>detail.classList.remove('open');
document.querySelectorAll('.goal-pills button').forEach(b=>b.onclick=()=>{goal=b.dataset.goal;document.querySelectorAll('.goal-pills button').forEach(x=>x.classList.toggle('active',x===b));renderMap()});
document.querySelector('#techniqueSearch').addEventListener('input',e=>{query=e.target.value.trim().toLowerCase();renderMap()});
document.querySelector('#zoomIn').onclick=()=>{scale=Math.min(1.4,scale+.1);renderMap()};document.querySelector('#zoomOut').onclick=()=>{scale=Math.max(.7,scale-.1);renderMap()};document.querySelector('#resetView').onclick=()=>{scale=1;renderMap()};
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-view]').forEach(x=>x.classList.toggle('active',x===b));const v=b.dataset.view;if(v==='chain'){current='closed';goal='transition'}else if(v==='concepts'){current='half';goal='escape'}else{goal='all'}renderSituations();renderMap()});
window.addEventListener('resize',()=>renderMap());renderMap();
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('service-worker.js').catch(()=>{}));}

// --- KODA Academy V1 product layer (front-end demonstrator) ---
const lessonModal=document.querySelector('#lessonModal');
const appState=JSON.parse(localStorage.getItem('kodaV1State')||'{"favorites":[],"completed":["closed","posture","arm"],"history":[]}');
let activeLessonId='triangle',playerTimer=null,playerSeconds=0;
const allNodes=()=>Object.entries(systems).flatMap(([system,s])=>s.nodes.map(n=>({...n,system,systemLabel:s.label,duration:n.id==='triangle'?'08:42':n.id==='armbar'?'07:18':n.id==='frame'?'06:55':'05:40'})));
const saveState=()=>{localStorage.setItem('kodaV1State',JSON.stringify(appState));updateMemberUI()};
const flash=(message)=>{toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2600)};
const findLesson=id=>allNodes().find(n=>n.id===id)||allNodes()[0];

function lessonCard(n){return `<article class="lesson-card" data-lesson="${n.id}"><div class="lesson-thumb"><span>${n.tag} · ${n.duration}</span></div><div class="lesson-body"><h4>${n.label}</h4><p>${n.description}</p><div><span>${n.systemLabel}</span><span>${n.level}</span></div></div></article>`}
function bindLessonCards(root=document){root.querySelectorAll('[data-lesson]').forEach(el=>el.onclick=()=>openLesson(el.dataset.lesson))}
function renderRecommendations(){const picks=['triangle','armbar','frame'].map(findLesson);document.querySelector('#recommendations').innerHTML=picks.map(lessonCard).join('');bindLessonCards(document.querySelector('#recommendations'))}
function updateMemberUI(){
  const favNodes=appState.favorites.map(findLesson).filter(Boolean);
  document.querySelector('#favoriteCount').textContent=favNodes.length;
  document.querySelector('#completedCount').textContent=appState.completed.length;
  const progress=Math.min(100,Math.round(appState.completed.length/allNodes().length*100));
  document.querySelector('#overallProgress').textContent=progress+'%';
  document.querySelector('.metric-bar i').style.width=progress+'%';
  const grid=document.querySelector('#favoritesGrid'),empty=document.querySelector('#favoritesEmpty');
  grid.innerHTML=favNodes.map(lessonCard).join('');empty.style.display=favNodes.length?'none':'block';bindLessonCards(grid);
  const history=document.querySelector('#historyList');
  history.innerHTML=(appState.history.length?appState.history:[{id:'triangle',at:'Aujourd’hui, 07:14'},{id:'arm',at:'Hier, 21:40'},{id:'closed',at:'9 juillet, 18:22'}]).map(h=>{const n=findLesson(h.id);return `<div class="history-row"><div class="history-icon">▶</div><div><strong>${n.label}</strong><small>${n.systemLabel} · ${n.tag}</small></div><time>${h.at}</time></div>`}).join('');
}
function openLesson(id){
  const n=findLesson(id); activeLessonId=n.id; playerSeconds=0; clearInterval(playerTimer);playerTimer=null;
  document.querySelector('#lessonType').textContent=n.tag;
  document.querySelector('#lessonTitle').textContent=n.label;
  document.querySelector('#lessonDescription').textContent=n.description;
  document.querySelector('#lessonLevel').textContent=n.level;
  document.querySelector('#lessonDuration').textContent=n.duration;
  document.querySelector('#lessonSystem').textContent=n.systemLabel;
  document.querySelector('#lessonObjective').textContent=`Comprendre quand utiliser ${n.label.toLowerCase()} et l’intégrer dans une chaîne de décisions fiable.`;
  document.querySelector('#lessonKeys').innerHTML=n.keys.map(k=>`<li>${k}</li>`).join('');
  const reaction=n.reactions?.[0]||'Revenir à la carte';document.querySelector('#nextLesson').innerHTML=`${reaction} <b>↗</b>`;
  const fav=appState.favorites.includes(n.id),done=appState.completed.includes(n.id);
  document.querySelector('#favoriteLesson').classList.toggle('active',fav);document.querySelector('#favoriteLesson').textContent=fav?'♥ Dans mes favoris':'♡ Ajouter aux favoris';
  document.querySelector('#completeLesson').classList.toggle('active',done);document.querySelector('#completeLesson').textContent=done?'✓ Leçon terminée':'✓ Marquer comme terminée';
  document.querySelector('#playerProgress').style.width='0%';document.querySelector('#playerTime').textContent='00:00';document.querySelector('#playToggle').textContent='▶';
  const now=new Date();const at=`Aujourd’hui, ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;appState.history=[{id:n.id,at},...appState.history.filter(x=>x.id!==n.id)].slice(0,12);saveState();lessonModal.showModal();
}
function secondsToClock(s){return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`}
function togglePlayer(){
  const duration=522,button=document.querySelector('#playToggle');
  if(playerTimer){clearInterval(playerTimer);playerTimer=null;button.textContent='▶';return}
  button.textContent='Ⅱ';playerTimer=setInterval(()=>{playerSeconds++;document.querySelector('#playerTime').textContent=secondsToClock(playerSeconds);document.querySelector('#playerProgress').style.width=Math.min(100,playerSeconds/duration*100)+'%';if(playerSeconds>=duration){clearInterval(playerTimer);playerTimer=null;button.textContent='↻'}},1000)
}

document.querySelector('#playToggle').onclick=togglePlayer;
document.querySelector('#favoriteLesson').onclick=()=>{const i=appState.favorites.indexOf(activeLessonId);if(i>=0)appState.favorites.splice(i,1);else appState.favorites.push(activeLessonId);saveState();openLesson(activeLessonId);flash(i>=0?'Favori retiré.':'Technique ajoutée aux favoris.')};
document.querySelector('#completeLesson').onclick=()=>{if(!appState.completed.includes(activeLessonId))appState.completed.push(activeLessonId);saveState();document.querySelector('#completeLesson').classList.add('active');document.querySelector('#completeLesson').textContent='✓ Leçon terminée';flash('Progression enregistrée.')};
document.querySelector('#nextLesson').onclick=()=>{lessonModal.close();document.querySelector('#gps').scrollIntoView({behavior:'smooth'});flash('Connexion affichée dans le GPS KODA.')};
document.querySelectorAll('.detail-panel .btn.full').forEach(b=>b.onclick=()=>openLesson(document.querySelector('.map-node.active strong')?.textContent==='Triangle'?'triangle':systems[current].nodes[0].id));
document.querySelector('#continueLesson').onclick=()=>openLesson('triangle');
document.querySelector('#demoLogin').onclick=()=>{document.querySelector('#dashboard').scrollIntoView({behavior:'smooth'});flash('Mode membre démo activé.')};
document.querySelector('#openMapFromDashboard').onclick=()=>document.querySelector('#gps').scrollIntoView({behavior:'smooth'});
document.querySelectorAll('[data-member-tab]').forEach(btn=>btn.onclick=()=>{document.querySelectorAll('[data-member-tab]').forEach(x=>x.classList.toggle('active',x===btn));document.querySelectorAll('[data-member-view]').forEach(v=>v.classList.toggle('active',v.dataset.memberView===btn.dataset.memberTab))});
document.querySelectorAll('.path-card button').forEach((b,i)=>b.onclick=()=>openLesson(i===1?'triangle':i===2?'under':'frames'));
lessonModal.addEventListener('close',()=>{clearInterval(playerTimer);playerTimer=null});
renderRecommendations();updateMemberUI();bindLessonCards();

// Navigation spécifique à la saison pilote
['heroMember','pilotAccess','ctaMember'].forEach(id=>{
  const el=document.getElementById(id);
  if(el) el.addEventListener('click',()=>{
    document.querySelector('#dashboard')?.scrollIntoView({behavior:'smooth'});
    flash('Espace adhérent pilote ouvert.');
  });
});
