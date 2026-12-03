(()=>{'use strict';
const fr=window.uoloLanguage==='fr', tr=window.uoloT|| (s=>s); const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const organs={
  "brain": [
    "01",
    "Brain & nervous system",
    "Lupus may affect the nervous system. Some people have trouble recalling information or finding words, sometimes called lupus fog.",
    "https://www.lupuscanada.org/the-nervous-system-and-lupus/",
    "Lupus Canada"
  ],
  "lungs": [
    "02",
    "Lungs",
    "Lupus can affect the lungs, including inflammation around them (pleurisy). Chest pain that worsens when breathing in is one possible symptom.",
    "https://www.lupuscanada.org/lupus-faq/",
    "Lupus Canada"
  ],
  "heart": [
    "03",
    "Heart & circulation",
    "Lupus-related inflammation can damage blood vessels over time and increase the risk of cardiovascular disease.",
    "https://www.lupuscanada.org/lupus-and-heart-health/",
    "Lupus Canada"
  ],
  "kidneys": [
    "04",
    "Kidneys",
    "Lupus nephritis is kidney inflammation. It may develop without noticeable symptoms, so regular blood and urine tests are important.",
    "https://www.lupuscanada.org/kidney-disease-and-lupus/",
    "Lupus Canada"
  ],
  "skin": [
    "05",
    "Skin",
    "Lupus can cause a variety of skin rashes, including lesions on the face. Sunlight may trigger or worsen skin symptoms.",
    "https://www.lupuscanada.org/lupus-and-skin-diseases/",
    "Lupus Canada"
  ],
  "joints": [
    "06",
    "Joints & muscles",
    "Lupus may affect the joints and muscles. Joint pain can occur with swelling, warmth or redness.",
    "https://www.lupuscanada.org/lupus-faq/",
    "Lupus Canada"
  ],
  "blood": [
    "07",
    "Blood cells",
    "Lupus can affect blood cell counts and clotting. Anemia can contribute to fatigue, and blood tests can help detect these changes.",
    "https://www.lupuscanada.org/blood-disorders-in-lupus/",
    "Lupus Canada"
  ]
};
function selectOrgan(key){const d=organs[key];if(!d)return;$$('[data-organ]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.organ===key)));$('#organ-label').textContent=tr('Body system '+d[0]);$('#organ-title').textContent=tr(d[1]);$('#organ-copy').textContent=tr(d[2]);$('#organ-source').href=d[3];$('#organ-source').textContent=tr('Learn more from '+d[4]+' ↗');}
$$('[data-organ]').forEach(x=>x.addEventListener('click',()=>selectOrgan(x.dataset.organ)));selectOrgan('brain');
const tasks=$$('.task'), chosen=new Set(), budget=$('#budget');
function render(){const max=Number(budget.value);const spent=Array.from(chosen).reduce((a,b)=>a+Number(b.dataset.cost),0);const left=max-spent;$('#remaining').textContent=left;$('#total').textContent=tr('/ '+max+' spoons');$('#bar-fill').style.width=(100*left/max)+'%';$('#energy-bar').setAttribute('aria-valuemax',max);$('#energy-bar').setAttribute('aria-valuenow',left);$('#meter').replaceChildren(...Array.from({length:max},(_,i)=>{const el=document.createElement('span');el.className='spoon'+(i<left?' on':'');return el}));tasks.forEach(x=>{x.setAttribute('aria-pressed',String(chosen.has(x)));x.disabled=!chosen.has(x)&&Number(x.dataset.cost)>left;});$('#sim-message').textContent=fr?(left===0?tr('You have used all your energy. Which activity would you postpone or ask for help with?'):chosen.size===0?tr('Choose activities to see how quickly your energy budget changes.'):left<=2?'Il vous reste '+left+' cuillère(s). Que privilégieriez-vous et que pourriez-vous reporter?':'Vous avez choisi '+chosen.size+' activité(s). Il vous reste '+left+' cuillère(s) pour le reste de la journée.'):left===0?'You have used all your energy. Which activity would you postpone or ask for help with?':chosen.size===0?'Choose activities to see how quickly your energy budget changes.':left<=2?'You have '+left+' spoon'+(left===1?'':'s')+' left. What would you prioritize, and what could wait?':'You have chosen '+chosen.size+' activities. '+left+' spoons remain for the rest of your day.';}
tasks.forEach(x=>x.addEventListener('click',()=>{if(chosen.has(x))chosen.delete(x);else chosen.add(x);render()}));budget.addEventListener('change',()=>{chosen.clear();render()});$('#reset').addEventListener('click',()=>{chosen.clear();render()});render();
let filter='all';const search=$('#search'), resources=$$('.resource');function browse(){const q=search.value.toLowerCase().trim();let count=0;resources.forEach(x=>{x.hidden=!(filter==='all'||x.dataset.topic===filter)||!x.textContent.toLowerCase().includes(q);if(!x.hidden)count++});$('#resource-count').textContent=fr?count+' ressource(s) affichée(s)':count+' resource'+(count===1?'':'s')+' shown';$('#no-results').hidden=count!==0}$$('[data-filter]').forEach(x=>x.addEventListener('click',()=>{filter=x.dataset.filter;$$('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===x)));browse()}));search.addEventListener('input',browse);browse();
const answers=['b','a','c'], explanation=['Lupus is an autoimmune disease: the immune system can mistakenly attack healthy tissues.','Lupus can involve different organs and can vary in severity.','Spoons represent available energy, not a medical measurement.'];$('#quiz-form').addEventListener('submit',e=>{e.preventDefault();let score=0;answers.forEach((ans,i)=>{const selected=$('input[name=q'+(i+1)+']:checked');const correct=selected&&selected.value===ans;if(correct)score++;const out=$('#f'+(i+1));out.hidden=false;out.textContent=(fr?(correct?'Bonne réponse. ':'Pas tout à fait. '):(correct?'Correct. ':'Not quite. '))+tr(explanation[i])});$('#quiz-result').textContent=fr?'Votre résultat : '+score+' / 3.':'You scored '+score+' / 3.'});$('#quiz-form').addEventListener('reset',()=>{answers.forEach((_,i)=>{$('#f'+(i+1)).hidden=true});$('#quiz-result').textContent=''});})();