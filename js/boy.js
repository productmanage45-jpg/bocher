"use strict";
/* Bocher: a Jewish boy in place of the deer (art made by ChatGPT, img/*.png),
   the name Bocher everywhere, and Yiddish with a plain פ. Loaded after art.js. */
const BOY={smile:"img/smile.png",cheer:"img/cheer.png",think:"img/think.png",oops:"img/oops.png",wow:"img/wow.png"};
function deer(o){o=o||{};return '<img class="deer boy '+(o.cls||"")+'" src="'+(BOY[o.mood]||BOY.smile)+'" alt="" draggable="false">';}
/* the road has 8 parts now; Hershel drew 7 strips of country */
while(SCENES.length<C.plan.units.length)SCENES.push(SCENES[SCENES.length%7]);
(function(){
  const SWAP=[
    ["הערשלס הערנער","בחורס ספרים"],["Hershel's antlers","Bocher's seforim"],
    ["וואַקסט נאָך אַ בלאַט:","באַקומט ער נאָך אַ ספר:"],["grows another leaf:","earns him another sefer:"],
    ["הערשל האָט אַ נייער בלאַט.","דער בחור האָט באַקומען אַ נייעם ספר."],["Hershel grew a new leaf.","Bocher got a new sefer."],
    ["אויף דיין זייט קענסטו קויפן זאַכן פאַר הערשל.","שפאָר זיי אויף שפעטער."],["On your own page you can buy things for Hershel.","Save them up for later."],
    ["איך בין הערשל!","איך בין דער בחור!"],["I'm Hershel!","I'm Bocher!"],
    ["הערשל","בחור"],["Hershel","Bocher"]];
  const fix=s=>{let t=s;SWAP.forEach(p=>{if(t.indexOf(p[0])>=0)t=t.split(p[0]).join(p[1]);});
    /* once the boy typed his name, the boy on the screen is him: "צמח", "צמחס ספרים" */
    const n=typeof S!=="undefined"&&S&&S.name?S.name:"";
    if(n)t=t.split("דער בחור").join(n).split("בחור").join(n).split("Bocher").join(n);
    return t.replace(/פ[\u05BC\u05BF]/g,"פ").replace(/[\uFB44\uFB4E]/g,"פ");};
  const skip=n=>{const e=n.parentElement;return !e||!!e.closest(".he,[lang=he],script,style");};
  function walk(root){
    if(root.nodeType===3){if(!skip(root)){const v=fix(root.nodeValue);if(v!==root.nodeValue)root.nodeValue=v;}return;}
    if(root.nodeType!==1)return;
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
    while((n=w.nextNode()))if(!skip(n)){const v=fix(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;}
  }
  new MutationObserver(ms=>ms.forEach(m=>{if(m.type==="characterData")walk(m.target);else m.addedNodes.forEach(walk);}))
    .observe(document.documentElement,{childList:true,subtree:true,characterData:true});
})();
