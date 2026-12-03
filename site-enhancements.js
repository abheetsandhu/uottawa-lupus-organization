/* All content remains available without JavaScript. */
(function(){
function setup(root,buttonAttr,itemAttr,statusSelector,noun){
if(!root)return;
const buttons=Array.from(root.querySelectorAll("["+buttonAttr+"]"));
const items=Array.from(root.querySelectorAll("["+itemAttr+"]"));
const status=root.querySelector(statusSelector);
if(!buttons.length||!items.length)return;
function apply(value){
let count=0;
items.forEach(function(item){item.hidden=value!=="all"&&item.getAttribute(itemAttr)!==value;if(!item.hidden)count++;else if(item.tagName==="DETAILS")item.open=false;});
buttons.forEach(function(button){button.setAttribute("aria-pressed",String(button.getAttribute(buttonAttr)===value));});
if(status)status.textContent=window.uoloLanguage==="fr" ? count+" "+(noun==="team member"?(count===1?"membre":"membres"):(count===1?"vendredi scientifique":"vendredis scientifiques")) : count+" "+noun+(count===1?"":"s");
const archive=root.querySelector(".science-archive-block");
if(archive)archive.hidden=!Array.from(archive.querySelectorAll("["+itemAttr+"]")).some(function(item){return !item.hidden;});
}
buttons.forEach(function(button){button.addEventListener("click",function(){apply(button.getAttribute(buttonAttr));});});
buttons[0].parentElement.hidden=false;apply("all");
}
setup(document.getElementById("team"),"data-team-filter","data-team-department","[data-team-status]","team member");
setup(document.getElementById("science-fridays"),"data-science-filter","data-science-topic","[data-science-status]","Science Friday");
}());

/* Team cards are actual buttons, so touch, mouse and keyboard all toggle the same state. */
(function(){
 const root=document.getElementById("team");
 if(!root)return;
 const buttons=Array.from(root.querySelectorAll("button.member-flip"));
 function setCard(button,expanded){
   button.setAttribute("aria-expanded",String(expanded));
   const front=button.querySelector(".flip-front"),back=button.querySelector(".flip-back");
   front.setAttribute("aria-hidden",String(expanded));
   back.setAttribute("aria-hidden",String(!expanded));
   const name=button.querySelector(".member-name").textContent;
   const role=button.querySelector(".member-role").textContent;
   const fields=Array.from(back.querySelectorAll(".flip-field-value")).map(el=>el.textContent);
   button.setAttribute("aria-label",window.uoloLanguage==="fr"?(expanded?name+", "+role+", "+fields[0]+", "+fields[1]+". Retourner la carte.":name+", "+role+". Voir le profil scolaire."):expanded?name+", "+role+", Year: "+fields[0]+", Major or program: "+fields[1]+". Flip back.":name+", "+role+". View academic details.");
 }
 buttons.forEach(button=>{
   setCard(button,false);
   button.addEventListener("click",()=>setCard(button,button.getAttribute("aria-expanded")!=="true"));
   button.addEventListener("keydown",event=>{if(event.key==="Escape"&&button.getAttribute("aria-expanded")==="true"){setCard(button,false);event.preventDefault();}});
 });
 root.querySelectorAll("[data-team-filter]").forEach(filter=>filter.addEventListener("click",()=>buttons.forEach(button=>{if(button.closest(".flip-card").hidden)setCard(button,false);})));
}());

if(window.uoloLanguage==="fr"){const note=document.querySelector("[data-science-language-note]");if(note)note.hidden=false;}