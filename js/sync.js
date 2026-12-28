"use strict";
/* Bocher: progress follows the boy's name to any device. Saved in Supabase (project "kriah",
   table bocher_progress) through two functions only: bocher_load(name) and bocher_save(name,data).
   On the claude.ai copy outside servers are blocked, so there it simply stays on this device. */
const CLOUD={url:"https://jdbetusvkpewmockmbds.supabase.co",
  key:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpkYmV0dXN2a3Bld21vY2ttYmRzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU1NTEzMDIsImV4cCI6MjExMTEyNzMwMn0.swXpt8L7hd7_YWFGRXN8aNFoH366_M_GkmFUoXQ8k78"};
function cloudCall(fn,body){
  return fetch(CLOUD.url+"/rest/v1/rpc/"+fn,{method:"POST",headers:{apikey:CLOUD.key,Authorization:"Bearer "+CLOUD.key,"Content-Type":"application/json"},body:JSON.stringify(body)})
    .then(r=>r.ok?r.json().catch(()=>null):null).catch(()=>null);
}
const cloudLoad=name=>cloudCall("bocher_load",{p_name:name}).then(d=>d&&typeof d==="object"&&d.it?d:null);
let pushT=0;
function cloudPush(now){clearTimeout(pushT);const go=()=>{if(S&&S.name)cloudCall("bocher_save",{p_name:S.name,p_data:S});};if(now)go();else pushT=setTimeout(go,2000);}
/* every save also goes to the cloud (a little later, so it is not sent on every tap) */
function save(){S.ts=Date.now();clearTimeout(saveT);saveT=setTimeout(()=>{saveNow();cloudPush();},150);}
addEventListener("pagehide",()=>{if(S&&S.name){saveNow();cloudPush(true);}});
/* opening on a device: if the same name has newer progress elsewhere, take it */
if(S.name)cloudLoad(S.name).then(d=>{if(d&&(d.ts||0)>(S.ts||0)){const l=S.lang;S=Object.assign(fresh(),d);S.lang=S.lang||l;saveNow();if(!R)home();}});
/* the sign-in: a new name starts fresh, a name that was used before continues where it was */
function hello(){
  document.body.className="in-end";document.documentElement.lang=S.lang;document.documentElement.dir=yi()?"rtl":"ltr";setCol(UNITS[0]);
  app().innerHTML='<div class="hi"><button type="button" class="st" id="tLang">'+(yi()?"English":"אידיש")+'</button><div class="hiart">'+scene(1,"#2fa84a")+deer({mood:"cheer",grow:7})+"</div><h1>"+T("איך בין דער בחור!","I'm Bocher!")+"</h1><p>"+T("קום מיט אויפן וועג. צום סוף וועסטו אַליין פאַרשטיין אַ פסוק חומש.","Come along the road with me. By the end you will understand a possuk of Chumash on your own.")+'</p><form id="hf"><label for="nm">'+T("שרייב דיין נאָמען","Type your name")+'</label><input id="nm" autocomplete="off" maxlength="40"><small>'+T("האָסט שוין אָנגעהויבן? שרייב דעם זעלבן נאָמען און גיי ווייטער, אויף יעדן מכשיר.","Started already? Type the same name and go on from where you were, on any device.")+"</small>"+btn(T("קום!","Let's go!"),"go","hb").replace('type="button"','type="submit"')+"</form></div>";
  $("#tLang").onclick=()=>{S.lang=yi()?"en":"yi";saveNow();hello();};
  $("#hf").onsubmit=e=>{e.preventDefault();const v=$("#nm").value.trim().replace(/\s+/g," ");if(!v){$("#nm").focus();return;}
    const b=$("#hb");b.disabled=true;b.textContent=T("איינע מינוט…","One moment…");
    cloudLoad(v).then(d=>{
      if(d){const l=S.lang;S=Object.assign(fresh(),d);S.name=v;S.lang=l;saveNow();snd("win");TAB="road";home();return;}
      S.name=v;save();snd("ok");where();});};
}
/* settings: switch to another boy on this device (his progress stays saved under his name) */
{const old=settings;settings=function(){old();const s=$(".sheet");if(!s||!S.name)return;
  const b=document.createElement("div");b.innerHTML=btn(T("נישט "+S.name+"? טויש דעם נאָמען","Not "+S.name+"? Switch name"),"flat","sOut");s.insertBefore(b.firstChild,$("#sNew"));
  $("#sOut").onclick=()=>{saveNow();cloudPush(true);const l=S.lang;S=fresh();S.lang=l;saveNow();closeSheet();home();};};}
home();
