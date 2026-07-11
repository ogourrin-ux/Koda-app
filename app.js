const lessons={
  'arm-drag':{tag:'COURS DE LA SEMAINE',title:"Créer l’arm drag",description:"Déplacer le coude hors de la ligne centrale et gagner l’angle sans perdre le contrôle de posture.",duration:'05:40',level:'Tous niveaux',keys:['Contrôler le poignet opposé','Tirer le coude au-delà de la ligne centrale','Sortir la hanche avant de chercher le dos']},
  ceinture:{tag:'FONDAMENTAL',title:'Nouer sa ceinture',description:'Une méthode propre, rapide et stable pour nouer sa ceinture avant le cours.',duration:'02:48',level:'Débutant',keys:['Aligner les deux pans','Croiser à plat dans le dos','Serrer sans torsion']},
  kimono:{tag:'ÉQUIPEMENT',title:'Kimono et hygiène',description:'Préparer, laver et entretenir son équipement pour respecter ses partenaires.',duration:'03:15',level:'Débutant',keys:['Kimono propre à chaque cours','Ongles courts','Séchage complet avant rangement']},
  shrimp:{tag:'MOUVEMENT FONDAMENTAL',title:'Le shrimp',description:'Créer de l’espace avec les hanches sans pousser inutilement avec les bras.',duration:'04:10',level:'Débutant',keys:['Pied proche des fesses','Tourner légèrement sur l’épaule','Éloigner les hanches, pas le buste']},
  bridge:{tag:'MOUVEMENT FONDAMENTAL',title:'Bridge et frames',description:'Reprendre l’alignement et créer l’espace nécessaire pour sortir.',duration:'04:42',level:'Débutant',keys:['Pousser sur les pieds','Monter les hanches avant de tourner','Installer les frames immédiatement']},
  'back-take':{tag:'TRANSITION',title:'Prendre le dos',description:'Passer derrière l’épaule après l’arm drag et sécuriser la ceinture de sécurité.',duration:'05:18',level:'Tous niveaux',keys:['Poitrine collée au dos','Contrôle de la hanche','Premier crochet côté opposé']},
  armbar:{tag:'SOUMISSION',title:'Armbar depuis la garde fermée',description:'Profiter du bras isolé pour pivoter et contrôler la ligne d’épaule.',duration:'06:12',level:'Intermédiaire',keys:['Genoux serrés','Angle avant extension','Pouce orienté vers le plafond']},
  triangle:{tag:'SOUMISSION',title:'Triangle depuis la garde fermée',description:'Isoler un bras, casser la posture et fermer l’angle avant le verrouillage.',duration:'07:05',level:'Tous niveaux',keys:['Une épaule dedans, une dehors','Créer l’angle','Tirer la tête en dernier']},
  omoplata:{tag:'TRANSITION',title:'Omoplata sur la défense du triangle',description:'Basculer vers l’épaule quand l’adversaire retire son bras ou tourne sa posture.',duration:'06:48',level:'Intermédiaire',keys:['Contrôler la taille','Sortir la jambe lourde','S’asseoir avant de finir']}
};
const state=JSON.parse(localStorage.getItem('koda-state')||'{"completed":4,"favorites":[]}');
const lessonModal=document.getElementById('lessonModal');
const profileModal=document.getElementById('profileModal');
const toast=document.getElementById('toast');
let current=null;
function openLesson(id){current=id;const l=lessons[id];if(!l)return;lessonTag.textContent=l.tag;lessonTitle.textContent=l.title;lessonDescription.textContent=l.description;lessonDuration.textContent=l.duration;lessonLevel.textContent=l.level;lessonKeys.innerHTML=l.keys.map(k=>`<li>${k}</li>`).join('');favoriteLesson.textContent=state.favorites.includes(id)?'♥ Retirer des favoris':'♡ Ajouter aux favoris';lessonModal.showModal()}
document.querySelectorAll('[data-open-lesson]').forEach(el=>el.addEventListener('click',()=>openLesson(el.dataset.openLesson)));
document.querySelectorAll('[data-close]').forEach(btn=>btn.addEventListener('click',()=>btn.closest('dialog').close()));
openProfile.onclick=()=>{syncProfile();profileModal.showModal()};mobileProfile.onclick=()=>{syncProfile();profileModal.showModal()};
function syncProfile(){completedValue.textContent=state.completed;favoriteValue.textContent=state.favorites.length}
function save(){localStorage.setItem('koda-state',JSON.stringify(state));syncProfile()}
function notify(msg){toast.textContent=msg;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),1800)}
favoriteLesson.onclick=()=>{if(!current)return;const i=state.favorites.indexOf(current);if(i>=0)state.favorites.splice(i,1);else state.favorites.push(current);save();favoriteLesson.textContent=state.favorites.includes(current)?'♥ Retirer des favoris':'♡ Ajouter aux favoris';notify(state.favorites.includes(current)?'Ajouté aux favoris':'Retiré des favoris')};
completeLesson.onclick=()=>{state.completed+=1;save();notify('Leçon marquée comme vue')};
let playing=false,timer;playLesson.onclick=()=>{playing=!playing;playLesson.textContent=playing?'Ⅱ':'▶';clearInterval(timer);if(playing){let w=parseFloat(document.querySelector('.player-bar i').style.width)||0;timer=setInterval(()=>{w=Math.min(100,w+1);document.querySelector('.player-bar i').style.width=w+'%';if(w>=100){clearInterval(timer);playing=false;playLesson.textContent='▶'}},220)}};
document.querySelectorAll('.position-card').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.position-card').forEach(x=>x.classList.remove('active'));btn.classList.add('active');notify(`${btn.querySelector('b').textContent} sélectionné`)}));
openMap.onclick=()=>document.getElementById('systemMap').scrollIntoView({behavior:'smooth',block:'center'});
if('serviceWorker' in navigator)navigator.serviceWorker.register('service-worker.js').catch(()=>{});
