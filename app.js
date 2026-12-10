{
// Names are not in this file: they load from the database once the family code is entered.
const STY=[
  {icon:"tomato",color:"#D24A2E",dash:"#D24A2E",pastel:"#F5D3CA",mat:"#F5D3CA",txt:"#FFFFFF"},
  {icon:"broccoli",color:"#3F7A4E",dash:"#4A9A55",pastel:"#D3E7D0",mat:"#D3E7D0",txt:"#FFFFFF"},
  {icon:"eggplant",color:"#2E22A8",dash:"#2E22A8",pastel:"#D9DCF4",mat:"#BFC4EE",txt:"#FFFFFF"},
  {icon:"lemon",color:"#F2CB4C",dash:"#D9A92A",pastel:"#F7E6B0",mat:"#F7E6B0",txt:"#1E1A16"}];
const SEASON=["sprouts","parsnip","leek","asparagus","radish","strawberry","cherries","blueberries","pear","pumpkin","carrot","cabbage"];

// ---- words, in English and Dutch (Flemish) ----
const T={
en:{fam:"FAMILY",sun:"SUNDAYS",tag:"Every other Sunday.<br>Who's bringing lunch?",chair:"Pull up a chair",enter:"Enter your family code to see the schedule.",codeph:"Family code",openbtn:"Open",
  sched:"THE SCHEDULE",how:"When you sign up, we suggest whoever has the fewest Sundays this year, then whoever hosted longest ago. Anyone can still take any date.",chg:"Change family code",
  memo:"What's for lunch? (optional)",memoph:"e.g. lasagne and salad",offl:"Not happening this time (won't count)",cancel:"Cancel",save:"Save",howLabel:"How suggestions work",settings:"Settings",lang:"Language",close:"Close",year:"Year",
  months:["January","February","March","April","May","June","July","August","September","October","November","December"],
  sunday:(d,m)=>"Sunday "+d+" "+m,next:"NEXT FAMILY SUNDAY",today:"today",tomorrow:"tomorrow",inDays:n=>"in "+n+" days",
  offBig:"No Family Sunday this time",offSmall:"This one is skipped and doesn't count.",bringing:n=>n+" is bringing lunch",sorted:"Sorted. See you on Sunday.",
  empty:"Still an empty plate",anyone:"Nobody has signed up yet. Anyone can take it.",bring:"I'll bring lunch",change:"Change",signup:"Sign up",signupFor:(d,m)=>"Sign up for "+d+" "+m,changeFor:(d,m)=>"Change "+d+" "+m,
  no26:"No tally for 2026",no26p:"The count starts fresh on 1 January 2027, so the December Sundays don't count toward anyone's total. You can still sign up for them below.",
  planned:(p,d)=>p+" planned · "+d+" done",nothing:"Nothing planned yet",
  fair:(n,y,f)=>n+" Family Sundays in "+y+", so a fair share is about "+f+" each. Every empty plate fills with your produce when you sign up.",
  noFS:"No Family Sunday",skippedT:"Skipped",noFSsub:"No Family Sunday this time",brought:"brought lunch",isBringing:"is bringing lunch",nobody:"Nobody signed up",open:"Open",
  who:"Who's bringing lunch?",sugLine:n=>"Who's bringing lunch? It's "+n+"'s turn to keep it even.",suggested:"Suggested",
  saved:"Saved",cleared:"Cleared",saveFail:"Couldn't save. Check your connection and try again.",badCode:"That code doesn't look right.",
  noDb:"The shared schedule isn't connected to its database yet.",connecting:"Connecting to the shared schedule…",unreach:"Couldn't reach the database. Check your connection and reload.",
  slow:"Still loading the shared schedule. Check your connection.",wrong:"That family code doesn't work. Tap 'Change family code' below to try again.",loadFail:"Couldn't load the shared schedule. Try reloading the page."},
nl:{fam:"FAMILIE",sun:"ZONDAGEN",tag:"Om de twee weken op zondag.<br>Wie zorgt er voor het eten?",chair:"Schuif mee aan tafel",enter:"Geef jullie familiecode in om de planning te zien.",codeph:"Familiecode",openbtn:"Openen",
  sched:"DE PLANNING",how:"Bij het inschrijven stellen we voor wie dit jaar de minste zondagen heeft, en daarna wie het langst geleden aan de beurt was. Iedereen mag eender welke datum nemen.",chg:"Familiecode wijzigen",
  memo:"Wat staat er op het menu? (optioneel)",memoph:"bv. lasagne met een slaatje",offl:"Deze keer geen familiezondag (telt niet mee)",cancel:"Annuleren",save:"Opslaan",howLabel:"Hoe de suggesties werken",settings:"Instellingen",lang:"Taal",close:"Sluiten",year:"Jaar",
  months:["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"],
  sunday:(d,m)=>"Zondag "+d+" "+m,next:"VOLGENDE FAMILIEZONDAG",today:"vandaag",tomorrow:"morgen",inDays:n=>"binnen "+n+" dagen",
  offBig:"Deze keer geen familiezondag",offSmall:"Deze zondag wordt overgeslagen en telt niet mee.",bringing:n=>n+" zorgt voor het eten",sorted:"In orde. Tot zondag!",
  empty:"Nog een leeg bord",anyone:"Er heeft zich nog niemand ingeschreven. Iedereen mag hem nemen.",bring:"Ik zorg voor het eten",change:"Wijzigen",signup:"Inschrijven",signupFor:(d,m)=>"Inschrijven voor "+d+" "+m,changeFor:(d,m)=>d+" "+m+" wijzigen",
  no26:"Geen telling voor 2026",no26p:"De telling begint opnieuw op 1 januari 2027, dus de zondagen in december tellen voor niemand mee. Je kan je er hieronder wel nog voor inschrijven.",
  planned:(p,d)=>p+" gepland · "+d+" gedaan",nothing:"Nog niets gepland",
  fair:(n,y,f)=>n+" familiezondagen in "+y+", dus eerlijk verdeeld is dat ongeveer "+f+" per persoon. Elk leeg bordje vult zich met jouw groente als je je inschrijft.",
  noFS:"Geen familiezondag",skippedT:"Overgeslagen",noFSsub:"Deze keer geen familiezondag",brought:"zorgde voor het eten",isBringing:"zorgt voor het eten",nobody:"Niemand ingeschreven",open:"Nog vrij",
  who:"Wie zorgt er voor het eten?",sugLine:n=>"Wie zorgt er voor het eten? "+n+" is aan de beurt om het eerlijk te houden.",suggested:"Voorgesteld",
  saved:"Opgeslagen",cleared:"Gewist",saveFail:"Opslaan is niet gelukt. Controleer je verbinding en probeer opnieuw.",badCode:"Die code klopt niet.",
  noDb:"De planning is nog niet verbonden met de databank.",connecting:"Verbinden met de gedeelde planning…",unreach:"De databank is niet bereikbaar. Controleer je verbinding en herlaad de pagina.",
  slow:"De planning laadt nog. Controleer je verbinding.",wrong:"Die familiecode werkt niet. Tik hieronder op 'Familiecode wijzigen' om het opnieuw te proberen.",loadFail:"De planning kon niet laden. Herlaad de pagina."}};
const LL="family-sundays-lang";
let LANG="en";try{LANG=localStorage.getItem(LL)||(/^nl/i.test(navigator.language)?"nl":"en")}catch(e){}
if(!T[LANG])LANG="en";
const t=(k,...a)=>{const v=T[LANG][k];return typeof v==="function"?v(...a):v};

const im=n=>"img/"+n+".svg";
const pad=n=>String(n).padStart(2,"0");
const key=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=id=>document.getElementById(id);
const today=new Date();today.setHours(0,0,0,0);
// Planning starts in 2027: the first Family Sunday shown is 10 January 2027 (still every other Sunday from 13 December 2026).
const ALL=[];for(let k=2;k<=110;k++){const d=new Date(2026,11,13+14*k);ALL.push(d)}
const nextSun=ALL.find(d=>d>=today)||ALL[ALL.length-1];
// One planning year: 2027, then whatever the current year is. Leftover Sundays of the year before still show while they are coming up.
const year=Math.max(2027,today.getFullYear());
let data={},db=null,live=false,cur=null,sel="",FS=null,P=[],statusKey="";
const S_={};const sty=p=>S_[p]||STY[0];
function setPeople(names){P=names.filter(n=>typeof n==="string"&&n).slice(0,8);P.forEach((n,i)=>S_[n]=STY[i%4])}
const LS="family-sundays-code";
let CODE="";try{CODE=localStorage.getItem(LS)||""}catch(e){}
const hm=location.hash.match(/^#code=([A-Za-z0-9_-]{10,64})$/);
if(hm){CODE=hm[1];try{localStorage.setItem(LS,CODE)}catch(e){}history.replaceState(null,"",location.pathname+location.search)}

function applyLang(){
  document.documentElement.lang=LANG==="nl"?"nl-BE":"en";
  document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
  document.querySelectorAll("[data-h]").forEach(e=>e.innerHTML=t(e.dataset.h));
  document.querySelectorAll("[data-tp]").forEach(e=>e.placeholder=t(e.dataset.tp));
  document.querySelectorAll("[data-ta]").forEach(e=>{e.setAttribute("aria-label",t(e.dataset.ta));e.title=t(e.dataset.ta)});
  document.querySelectorAll(".langs button").forEach(b=>b.setAttribute("aria-checked",String(b.dataset.lang===LANG)));
  if(statusKey)status(statusKey);
  render();
}

// ---- static decoration (from the design) ----
const SIDE=[["pear",260,"l",-71,130,-16],["eggplant",300,"r",-82,150,20],["tomato",720,"l",-66,120,0],["lemon",820,"r",-66,120,-18],["grapes",1220,"l",-77,140,-10],["broccoli",1300,"r",-66,120,8],["carrot",1720,"l",-77,140,-30],["strawberry",1780,"r",-60,110,12],["cherries",2200,"l",-66,120,-6],["pumpkin",2260,"r",-82,150,0]];
// gentle floating: each piece gets its own speed and starting point
const fl=(i,base)=>`--t:${(base+(i*7%5)*.45).toFixed(2)}s;--d:-${(i*1.3%4).toFixed(1)}s;`;
$("side").innerHTML=SIDE.map(([n,tp,s,o,w,r],i)=>`<img class="bob" src="${im(n)}" alt="" style="${fl(i,4.5)}top:${tp}px;${s==="l"?"left":"right"}:${o}px;width:${w}px;transform:rotate(${r}deg)">`).join("");
const LEAF=[[50.77,1.37,9],[58.26,5.59,27],[64.64,13.62,45],[69.27,24.68,63],[71.71,37.67,81],[71.71,51.33,99],[69.27,64.32,117],[64.64,75.38,135],[58.26,83.41,153],[50.77,87.63,171],[42.89,87.63,189],[35.39,83.41,207],[29.01,75.38,225],[24.38,64.32,243],[21.94,51.33,261],[21.94,37.67,279],[24.38,24.68,297],[29.01,13.62,315],[35.39,5.59,333],[42.89,1.37,351]];
const RING=[["tomato",46.15,1.67,7.69,0],["cherries",54.65,6.82,5.19,6],["broccoli",60.28,9.62,7.69,13],["blueberries",66.38,21.6,5.19,19],["lemon",69.02,30.46,7.69,25],["radish",70.87,45.5,5.19,31],["eggplant",69.02,56.21,7.69,38],["peapod",66.38,69.4,5.19,44],["strawberry",60.28,77.04,7.69,50],["flower",54.65,84.18,5.19,57],["grapes",46.15,85,7.69,63],["cherries",40.15,84.18,5.19,69],["pear",32.02,77.04,7.69,76],["blueberries",28.42,69.4,5.19,82],["carrot",23.29,56.21,7.69,88],["radish",23.94,45.5,5.19,94],["tomato",23.29,30.46,7.69,101],["peapod",28.42,21.6,5.19,107],["lemon",32.02,9.62,7.69,113],["flower",40.15,6.82,5.19,120]];
const SEATS=[[4.9,18.17,-7,-14],[4.9,62.33,6,12],[82.79,18.17,7,14],[82.79,62.33,-6,-12]];
function drawDeco(){
  let h=LEAF.map(([l,tp,r])=>`<img src="${im("leaf")}" alt="" style="left:${l}%;top:${tp}%;width:6.35%;transform:rotate(${r}deg)">`).join("");
  h+=RING.map(([n,l,tp,w,r],i)=>`<img${i%2?"":` class="bobs"`} src="${im(n)}" alt="" style="${i%2?"":fl(i,4)}left:${l}%;top:${tp}%;width:${w}%;transform:rotate(${r}deg)">`).join("");
  h+=SEATS.map(([l,tp,r1,r2],i)=>{const s=STY[i],name=P[i];
    return `<div class="mat" style="left:${l}%;top:${tp}%;width:13.85%;height:24%;background:${s.mat};transform:rotate(${r1}deg)"></div>`+
    `<div class="dish" style="left:${l-.19}%;top:${tp}%;width:12.69%;height:22%"></div>`+
    `<img class="bobs" src="${im(s.icon)}" alt="" style="${fl(i+3,3.8)}left:${l+3.08}%;top:${tp+5.66}%;width:6.15%;transform:rotate(${r2}deg)">`+
    `<img src="${im("fork")}" alt="" style="left:${l-2.69}%;top:${tp+2.66}%;width:1.63%;height:16.67%">`+
    `<img src="${im("knife")}" alt="" style="left:${l+13.37}%;top:${tp+2.66}%;width:1.63%;height:16.67%">`+
    (name?`<div class="tag" style="left:${l+6.16}%;top:${tp+24.66}%;--r:${r1>0?2.4:-2.8}deg">${esc(name)}</div>`:"")}).join("");
  h+=`<img src="${im("radish")}" alt="" style="left:3.85%;top:48.33%;width:3.85%;transform:rotate(-14deg)"><img src="${im("cherries")}" alt="" style="left:92.31%;top:48%;width:4.23%;transform:rotate(12deg)">`;
  $("deco").innerHTML=h;
}
drawDeco();

// ---- schedule logic ----
function stats(y){
  const rows=ALL.filter(d=>d.getFullYear()===y).map(d=>{const k=key(d);return{d,k,e:data[k]||{},past:d<today}});
  const c={};P.forEach(p=>c[p]={done:0,plan:0,last:""});
  rows.forEach(r=>{const h=r.e.host;if(!r.e.off&&c[h]){r.past?c[h].done++:c[h].plan++;if(r.k>c[h].last)c[h].last=r.k}});
  const counted=rows.filter(r=>!r.e.off).length;
  const sim={},last={};P.forEach(p=>{sim[p]=c[p].done+c[p].plan;last[p]=c[p].last});
  rows.forEach(r=>{if(r.past||r.e.off||c[r.e.host])return;
    const s=[...P].sort((a,b)=>sim[a]-sim[b]||(last[a]<last[b]?-1:last[a]>last[b]?1:0)||P.indexOf(a)-P.indexOf(b))[0];
    r.sug=s;sim[s]++;last[s]=r.k});
  return{rows,c,fair:counted/Math.max(P.length,1),counted};
}
const half=x=>{const r=Math.round(x*2)/2,w=Math.floor(r);return r%1?(w?w:"")+"½":String(r)};
const nice=d=>t("sunday",d.getDate(),t("months")[d.getMonth()]);
const fork=`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3v8a2 2 0 0 0 2 2v8"></path><path d="M5 3v5a2 2 0 0 0 4 0V3"></path><path d="M17 21V3c-2 1-3 4-3 7s1 4 3 4"></path></svg>`;

function render(){
  if(!P.length)return;
  const MON=t("months"),S=stats(year);
  // next Sunday card: neutral until someone has signed up
  const N=stats(nextSun.getFullYear()).rows.find(r=>r.k===key(nextSun));
  const has=P.includes(N.e.host),s=has?sty(N.e.host):null;
  const days=Math.round((nextSun-today)/864e5);
  let body;
  if(N.e.off)body=`<div class="big disp">${t("offBig")}</div><p>${t("offSmall")}</p>`;
  else if(has)body=`<div class="big disp">${esc(t("bringing",N.e.host))}</div><p>${N.e.note?esc(N.e.note):t("sorted")}</p>`;
  else body=`<div class="big disp">${t("empty")}</div><p>${t("anyone")}</p>`;
  $("next").innerHTML=`<div class="nxt" style="background:${has?s.pastel:"#EADFCD"}"><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><div class="kick disp" id="up-next">${t("next")}</div><div class="pill">${days===0?t("today"):days===1?t("tomorrow"):t("inDays",days)}</div></div><h2 class="disp">${nice(nextSun)}</h2>${has?`<img src="${im(s.icon)}" alt="">`:`<img src="${im("leaf")}" alt="" style="opacity:.35">`}</div>`+
    `<div class="nxb">${body}<div class="go"><button type="button" class="btn ${has||N.e.off?"ghost":""}" data-k="${N.k}" ${live?"":"disabled"}>${fork}<span>${has||N.e.off?t("change"):t("bring")}</span></button></div></div>`;
  // people tiles
  {
    const slots=Math.max(1,Math.ceil(S.fair));
    $("ppl").innerHTML=`<div class="tiles">`+P.map(p=>{const x=S.c[p],st=sty(p),n=x.done+x.plan;
      let sl="";for(let i=0;i<Math.max(slots,n);i++)sl+=i<n?`<div class="slot f"><img src="${im(st.icon)}" alt=""></div>`:`<div class="slot" style="border-color:${st.dash}"></div>`;
      return `<div class="tile" style="background:${st.pastel}"><img src="${im(st.icon)}" alt=""><div class="nm disp">${esc(p)}</div><div class="sm">${n?t("planned",x.plan,x.done):t("nothing")}</div><div class="slots" aria-hidden="true">${sl}</div></div>`}).join("")+`</div>`+
      `<p class="fair">${t("fair",S.counted,year,half(S.fair))}</p>`;
  }
  // schedule: colours only appear once a date is taken
  $("sched").textContent=year;
  $("legend").innerHTML=P.map(p=>`<div class="chip" style="background:${sty(p).pastel}"><img src="${im(sty(p).icon)}" alt="">${esc(p)}</div>`).join("");
  const early=[];for(let y=2027;y<year;y++)early.push(...stats(y).rows.filter(r=>!r.past));
  const months=[];[...early,...S.rows].forEach(r=>{let m=months[months.length-1];if(!m||m.i!==r.d.getMonth()||m.y!==r.d.getFullYear()){m={i:r.d.getMonth(),y:r.d.getFullYear(),rows:[]};months.push(m)}m.rows.push(r)});
  $("months").innerHTML=months.map(m=>`<div class="mo"><div class="moh"><img src="${im(SEASON[m.i])}" alt=""><h3 class="disp">${MON[m.i]}${m.y!==year?" "+m.y:""}</h3></div>`+m.rows.map(r=>{
    const h=r.e.host,hs=P.includes(h),d=r.d.getDate();let ti,sub="",st=null,cls="row",rs,cs,btn="";
    const memo=r.e.note?esc(r.e.note):"";
    if(r.e.off){ti=t("skippedT");sub=t("noFSsub")+(memo?" · "+memo:"");rs="background:#F6EFE4;border-color:#EADFCD";cs="background:#fff";cls+=" t"}
    else if(hs){st=sty(h);ti=esc(h);sub=(r.past?t("brought"):t("isBringing"))+(memo?" · "+memo:"");rs=`background:${st.pastel};border-color:${st.pastel}`;cs="background:#fff";cls+=" t"}
    else if(r.past){ti=t("nobody");rs="background:#fff;border-color:#EADFCD";cs="background:#F6EFE4"}
    else{ti=t("open");sub=memo;rs="background:#fff;border-color:#D8CCB8";cs="background:#F6EFE4"}
    if(r.past)cls+=" past";
    else btn=`<button type="button" class="btn ${hs||r.e.off?"ghost":""}" data-k="${r.k}" aria-label="${esc(hs||r.e.off?t("changeFor",d,MON[m.i]):t("signupFor",d,MON[m.i]))}" ${live?"":"disabled"}>${hs||r.e.off?t("change"):t("signup")}</button>`;
    const icon=st?`<img src="${im(st.icon)}" alt="">`:"";
    return `<div class="${cls}" style="${rs}"><div class="circ" style="${cs}"><span class="disp">${d}</span>${icon}</div><div class="rt"><b>${ti}</b>${sub?`<span>${sub}</span>`:""}</div>${btn}</div>`}).join("")+`</div>`).join("");
}

function status(k){statusKey=k||"";const s=$("status");s.textContent=k?t(k):"";s.classList.toggle("on",!!k)}
let tt;function toast(k){const e=$("toast");e.textContent=t(k);e.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>e.classList.remove("on"),2600)}

// ---- popups: slide and spring in, fade out ----
let lastFocus=null;
function openOv(ov,focusSel){lastFocus=document.activeElement;ov.classList.add("on");void ov.offsetWidth;requestAnimationFrame(()=>ov.classList.add("show"));setTimeout(()=>{const f=ov.querySelector(focusSel);f&&f.focus()},120)}
function closeOv(ov){ov.classList.remove("show");setTimeout(()=>{if(!ov.classList.contains("show"))ov.classList.remove("on")},220);lastFocus&&lastFocus.focus&&lastFocus.focus()}

function openSheet(k){
  const d=ALL.find(x=>key(x)===k);if(!d)return;
  cur=k;const e=data[k]||{};sel=P.includes(e.host)?e.host:"";
  const r=stats(d.getFullYear()).rows.find(x=>x.k===k);
  $("sh").textContent=nice(d)+" "+d.getFullYear();
  $("shsug").textContent=r&&r.sug?t("sugLine",r.sug):t("who");
  $("memo").value=e.note||"";$("off").checked=!!e.off;
  $("picks").innerHTML=P.map((p,i)=>`<button type="button" data-p="${esc(p)}" aria-pressed="${sel===p}" style="background:${sty(p).pastel};transition-delay:${30+i*40}ms;animation-delay:${30+i*40}ms">${r&&r.sug===p?`<span class="badge">${t("suggested")}</span>`:""}<img src="${im(sty(p).icon)}" alt="">${esc(p)}</button>`).join("");
  openOv($("ov"),"#picks button");
}
function updatePicks(){$("picks").querySelectorAll("button[data-p]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.p===sel)))}
function close(){closeOv($("ov"));cur=null}
async function save(){
  if(!db||!cur)return;const k=cur,note=$("memo").value.trim().slice(0,80),off=$("off").checked;
  const ref=FS.doc(db,"families",CODE,"sundays",k);$("save").disabled=true;
  try{
    if(!sel&&!off&&!note){if(data[k])await FS.deleteDoc(ref)}
    else await FS.setDoc(ref,{host:sel,note,off,updated:Date.now()});
    close();toast(sel||off?"saved":"cleared");
  }catch(err){toast("saveFail");console.log(err)}
  $("save").disabled=false;
}

document.addEventListener("click",e=>{
  const b=e.target.closest("button[data-k]");if(b&&!b.disabled)openSheet(b.dataset.k);
});
$("picks").addEventListener("click",e=>{const b=e.target.closest("button[data-p]");if(!b)return;sel=sel===b.dataset.p?"":b.dataset.p;if(sel)$("off").checked=false;updatePicks()});
$("off").addEventListener("change",()=>{if($("off").checked){sel="";updatePicks()}});
$("cancel").addEventListener("click",close);
function placeTip(){const tip=$("tip");tip.style.left="-10px";tip.style.setProperty("--ax","16px");const r=tip.getBoundingClientRect(),over=r.right-(document.documentElement.clientWidth-16);if(over>0){tip.style.left=(-10-over)+"px";tip.style.setProperty("--ax",(16+over)+"px")}}
const setInfo=o=>{if(o)placeTip();$("info").classList.toggle("open",o);$("ib").setAttribute("aria-expanded",String(o))};
$("info").addEventListener("mouseenter",placeTip);
$("ib").addEventListener("click",e=>{e.stopPropagation();setInfo(!$("info").classList.contains("open"))});
document.addEventListener("click",e=>{if(!e.target.closest("#info"))setInfo(false)});
$("save").addEventListener("click",save);
$("ov").addEventListener("click",e=>{if(e.target.id==="ov")close()});
$("gear").addEventListener("click",()=>openOv($("ovs"),".langs button[aria-checked=true]"));
$("sclose").addEventListener("click",()=>closeOv($("ovs")));
$("ovs").addEventListener("click",e=>{if(e.target.id==="ovs")closeOv($("ovs"))});
document.querySelectorAll(".langs button").forEach(b=>b.addEventListener("click",()=>{LANG=b.dataset.lang;try{localStorage.setItem(LL,LANG)}catch(x){}applyLang()}));
document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;setInfo(false);if($("ovs").classList.contains("show"))closeOv($("ovs"));else if(cur)close()});
$("codef").addEventListener("submit",e=>{e.preventDefault();const v=$("code").value.trim();if(!/^[A-Za-z0-9_-]{10,64}$/.test(v)){toast("badCode");return}try{localStorage.setItem(LS,v)}catch(x){}location.reload()});
$("chg").addEventListener("click",()=>{try{localStorage.removeItem(LS)}catch(x){}location.reload()});

applyLang();
(async()=>{
  let cfg=null;
  try{cfg=(await import("./firebase-config.js")).firebaseConfig}catch(e){}
  if(!cfg){status("noDb");return}
  if(!CODE){$("codef").classList.add("on");$("chg").hidden=true;return}
  status("connecting");
  try{
    const V="10.14.1";
    const [A,F]=await Promise.all([import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`),import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`)]);
    FS=F;db=F.getFirestore(A.initializeApp(cfg));
  }catch(e){status("unreach");console.log(e);return}
  const timer=setTimeout(()=>status("slow"),10000);
  let ps=null;
  try{ps=await FS.getDoc(FS.doc(db,"families",CODE,"config","people"))}catch(e){console.log(e)}
  if(!ps||!ps.exists()||!Array.isArray(ps.data().names)){clearTimeout(timer);status("wrong");return}
  setPeople(ps.data().names);drawDeco();
  $("app").hidden=false;render();
  FS.onSnapshot(FS.collection(db,"families",CODE,"sundays"),snap=>{
    clearTimeout(timer);const m={};
    snap.docs.forEach(d=>{m[d.id]=d.data()});
    data=m;live=true;status("");render();
  },err=>{clearTimeout(timer);status("loadFail");console.log(err)});
})();
}
