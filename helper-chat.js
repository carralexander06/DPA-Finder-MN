/* DPA Finder helper. Rule-based questions on this device. Not an AI service. */
(function(){
const PLACES=[
 {label:'Minneapolis',county:'hennepin',city:'minneapolis',quiz:'Minneapolis'},
 {label:'Saint Paul',county:'ramsey',city:'st paul',quiz:'Saint Paul'},
 {label:'Hennepin County',county:'hennepin',city:'',quiz:'Hennepin County'},
 {label:'Ramsey County',county:'ramsey',city:'',quiz:'Ramsey County'},
 {label:'Dakota County',county:'dakota',city:'',quiz:'Dakota County'},
 {label:'Anoka County',county:'anoka',city:'',quiz:'Anoka County'},
 {label:'Washington County',county:'washington',city:'',quiz:'Washington County'},
 {label:'Scott County',county:'scott',city:'',quiz:'Scott County'},
 {label:'Woodbury',county:'washington',city:'woodbury',quiz:'Woodbury'},
 {label:'Shoreview',county:'ramsey',city:'shoreview',quiz:'Shoreview'},
 {label:'Duluth',county:'st. louis',city:'duluth',quiz:'Duluth'},
 {label:'St. Cloud',county:'stearns',city:'st. cloud',quiz:'St. Cloud'},
 {label:'Anywhere in Minnesota',county:'',city:'',quiz:'Anywhere in Minnesota',any:true}
];
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function parseMoney(text){
 const raw=String(text||'').toLowerCase();
 const t=raw.replace(/[$,]/g,'').trim();
 const m=t.match(/(\d+(?:\.\d+)?)\s*(k|m|thousand|million)?/);
 if(!m) return null;
 let n=parseFloat(m[1]);
 const u=m[2]||'';
 if(u==='k'||u==='thousand') n*=1000;
 else if(u==='m'||u==='million') n*=1000000;
 else if(n<1000 && /\bk\b/.test(raw)) n*=1000;
 if(!isFinite(n)||n<0||n>10000000) return null;
 return Math.round(n);
}
function parsePeople(text){
 const t=String(text||'').toLowerCase();
 const m=t.match(/(\d+)/);
 if(!m) return null;
 const n=+m[1];
 if(n<1||n>12) return null;
 return {n:n, kids:/\b(kid|kids|child|children)\b/.test(t)};
}
function parsePlace(text){
 const t=String(text||'').toLowerCase().replace(/\./g,'').replace(/\s+/g,' ').trim();
 if(!t) return null;
 if(/anywhere|whole state|all of minnesota/.test(t)) return PLACES.find(p=>p.any);
 let best=null;
 PLACES.forEach(p=>{
  const name=p.label.toLowerCase().replace(/\./g,'');
  if(t===name||t===name.replace(' county','')||name.indexOf(t)===0||t.indexOf(name)===0) best=p;
 });
 return best;
}
function parseYes(text){
 const t=String(text||'').toLowerCase();
 if(/\b(not sure|unsure|don.?t know)\b/.test(t)) return 'unsure';
 if(/\b(no|nope|nah)\b/.test(t)) return false;
 if(/\b(yes|yeah|yep|first)\b/.test(t)) return true;
 return null;
}
window.__parseHelper={parseMoney,parsePeople,parsePlace,parseYes};
window.__helperLive=function(){return {hh:ans&&ans.hh,kids:ans&&ans.kids,part:part};};

const css=document.createElement('style');
css.textContent=`
#helper{position:fixed;inset:0;z-index:80;background:rgba(18,40,46,.45);display:flex;align-items:flex-end;justify-content:center;padding:10px}
#helper[hidden]{display:none}
.helper-box{background:#fff;width:min(520px,100%);max-height:min(92vh,760px);overflow:auto;border-radius:16px;padding:0 14px 14px;position:relative}
.helper-x{position:absolute;top:8px;right:8px;z-index:2;width:36px;height:36px;border-radius:50%;background:#eef3f4;color:#12343d;flex:none;padding:0}
.helper-kicker{font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#1f4f5c;margin:8px 0 0}
#helper-title{font-size:22px;line-height:1.2;margin:2px 0 8px;color:#12343d}
#helper-log{display:flex;flex-direction:column;gap:8px;margin:8px 0}
.bub{max-width:92%;padding:10px 12px;border-radius:14px;font-size:15px;line-height:1.35}
.bub.a{background:#e7f3f4;color:#12343d;align-self:flex-start}
.bub.u{background:#0a5;color:#fff;align-self:flex-end}
#helper-chips{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
#helper-chips button{flex:none;background:#fff;color:#0a5;border:2px solid #0a5;border-radius:999px;padding:8px 12px;min-height:44px}
#helper-chips button.on{background:#0a5;color:#fff}
#helper-type{display:flex;gap:8px;margin:4px 0 8px}
#helper-type input{flex:1;font-size:16px;padding:10px;border:2px solid #dde;border-radius:10px}
#helper-type button{flex:none;min-width:72px}
.reels{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin:10px 0}
.reel{background:#12343d;color:#fff;border-radius:10px;min-height:64px;display:flex;align-items:center;justify-content:center;text-align:center;padding:8px;font-weight:700;font-size:13px}
#helper-out .vc{margin:8px 0}
.helper-legal{font-size:12px;color:#334;margin:8px 0 0}
.js-prog{cursor:pointer}
#next-steps{position:fixed;inset:0;z-index:90;background:rgba(18,40,46,.5);display:flex;align-items:flex-end;justify-content:center;padding:10px}
#next-steps[hidden]{display:none}
.next-box{background:#fff;width:min(520px,100%);max-height:min(92vh,760px);overflow:auto;border-radius:16px;padding:0 14px 14px;position:relative}
.next-box h3{margin:8px 0 4px}
.next-box ol{margin:8px 0 8px 18px;padding:0}
.next-box li{margin:8px 0}
.next-x{position:absolute;top:8px;right:8px;z-index:2;width:36px;height:36px;border-radius:50%;background:#eef3f4;color:#12343d;flex:none;padding:0}
@media (prefers-reduced-motion:reduce){.reel{transition:none}}
`;
document.head.appendChild(css);

let root,log,chips,form,spin,out,step,ans,part,timer;
function reduceMotion(){return window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;}
function ensure(){
 if(root) return;
 root=document.createElement('div');
 root.id='helper';
 root.hidden=true;
 root.setAttribute('role','dialog');
 root.setAttribute('aria-modal','true');
 root.setAttribute('aria-labelledby','helper-title');
 root.innerHTML=`<div class="helper-box"><button type="button" class="helper-x" aria-label="Close">×</button>${window.skylineBar?skylineBar():''}<p class="helper-kicker">DPA Finder helper</p><h3 id="helper-title">You're one play away from home.</h3><div id="helper-log"></div><div id="helper-chips"></div><form id="helper-type"><input aria-label="Or type an answer" placeholder="Or type an answer"><button type="submit">Send</button></form><div id="helper-spin" hidden></div><div id="helper-out" hidden></div><p class="helper-legal">Not a loan offer. Equal Housing Opportunity.</p></div>`;
 document.body.appendChild(root);
 log=root.querySelector('#helper-log');
 chips=root.querySelector('#helper-chips');
 form=root.querySelector('#helper-type');
 spin=root.querySelector('#helper-spin');
 out=root.querySelector('#helper-out');
 root.querySelector('.helper-x').onclick=close;
 root.addEventListener('click',e=>{if(e.target===root) close();});
 form.onsubmit=e=>{e.preventDefault();const v=form.querySelector('input').value;form.querySelector('input').value='';if(v.trim()) onType(v.trim());};
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&root&&!root.hidden) close();});
}
function close(){if(timer){clearInterval(timer);timer=null;}if(root) root.hidden=true;document.body.style.overflow='';}
function say(who,text){const d=document.createElement('div');d.className='bub '+(who==='you'?'u':'a');d.textContent=text;log.appendChild(d);log.scrollTop=log.scrollHeight;}
function setChips(list){
 chips.innerHTML=list.map(([lab])=>`<button type="button">${esc(lab)}</button>`).join('');
 [...chips.children].forEach((b,i)=>b.onclick=()=>pick(list[i][0],list[i][1]));
}
function placeChips(){
 const cur=ans.label;
 const list=[[`Keep ${cur}`,ans.place]];
 PLACES.forEach(p=>{if(p.label!==cur) list.push([p.label,p]);});
 return list.slice(0,8);
}
const STEPS=[
 {id:'place',ask:()=>`You picked ${ans.label}. Keep it, or pick another place.`,chips:placeChips},
 {id:'hh',ask:()=>'How many people live in the home?',chips:()=>[['1',1],['2',2],['3',3],['4',4],['5+',5]]},
 {id:'income',ask:()=>'Yearly pay for everyone in the home? Before taxes.',chips:()=>[['$40k',40000],['$60k',60000],['$90k',90000],['$120k',120000]]},
 {id:'home',ask:()=>'Is this your first home?',chips:()=>[['Yes',true],['No',false]]},
 {id:'save',ask:()=>'About how much have you saved?',chips:()=>[['$0',0],['$5k',5000],['$15k',15000],['$30k',30000]]}
];
function ask(){
 const s=STEPS[step];
 if(!s) return finish();
 part=s.id==='home'?0:null;
 say('bot',s.ask());
 setChips(s.chips());
 form.hidden=false;
}
function applyPlace(p){
 ans.place=p;ans.label=p.label;ans.county=p.county;ans.city=p.city;ans.any=!!p.any;ans.quiz=p.quiz;
}
function next(){step++;ask();}
function afterHome(val){
 ans.ft=val;
 say('bot','First in your family to own a home?');
 setChips([['Yes',true],['No',false],['Not sure','unsure']]);
 part=1;
}
function pick(label,val){
 say('you',label);
 if(STEPS[step].id==='place'){applyPlace(val);return next();}
 if(STEPS[step].id==='hh'){if(part==='adults'){ans.hh=val+(ans.kids||0);part=null;return next();}ans.kids=0;ans.hh=val;return next();}
 if(STEPS[step].id==='income'){ans.income=val;return next();}
 if(STEPS[step].id==='home'&&part!==1) return afterHome(val);
 if(STEPS[step].id==='home'){ans.fg=val===true;return next();}
 if(STEPS[step].id==='save'){ans.saved=val;return next();}
}
function onType(text){
 const id=STEPS[step]&&STEPS[step].id;
 if(id==='place'){const p=parsePlace(text);if(!p){say('bot','Try a city or county, like Minneapolis.');return;}say('you',text);applyPlace(p);return next();}
 if(id==='hh'&&part==='adults'){const t=text.toLowerCase();let adults=null;if(/\b(just me|only me|myself|alone)\b/.test(t))adults=1;else if(/\b(partner|spouse|two adults|2 adults)\b/.test(t))adults=2;if(!adults){say('bot','Tap Just me or Me + partner.');return;}say('you',text);ans.hh=adults+(ans.kids||0);part=null;return next();}
 if(id==='hh'){const parsed=parsePeople(text);if(!parsed){say('bot','Type a number, like 3 or 2 kids.');return;}say('you',text);if(parsed.kids){ans.kids=parsed.n;part='adults';say('bot','Just you, or a partner too?');setChips([['Just me',1],['Me + partner',2]]);return;}ans.kids=0;ans.hh=parsed.n;return next();}
 if(id==='income'||id==='save'){const n=parseMoney(text);if(n==null){say('bot','Type a number, like $60k.');return;}say('you',text);if(id==='income')ans.income=n;else ans.saved=n;return next();}
 if(id==='home'){const y=parseYes(text);if(y==null){say('bot','Tap Yes or No.');return;}say('you',text);if(part!==1) return afterHome(y===true);ans.fg=y===true;return next();}
}
function contextsFor(p){
 if(ans.any&&window.anyCtxs) return anyCtxs(p);
 return [{county:ans.county||'',city:ans.city||''}];
}
function judge(p){
 let best=null;
 contextsFor(p).forEach(a=>{
  const b={hh:ans.hh,qual:ans.income,hhinc:ans.income,income:ans.income,ft:ans.ft,fg:ans.fg,edu:false,county:a.county||'',city:a.city||''};
  const e=evaluate(p,b);
  if(e.fail.some(x=>/^This program (only covers|is only for homes in)/.test(x))) return;
  const ic=incomeCheck(p,b);
  let v=e.fail.length?'red':(ic.unk||ic.mid||/confirm with lender|ask Alex|participating lender/.test(ic.text))?'yellow':'green';
  if(/^Associated Bank PATH/.test(p.name)){const c2=incomeCheck(p,b);if(c2.over)v='red';else if(ans.ft&&!c2.mid)v='green';else v='yellow';}
  if(typeof RULES!=='undefined'&&RULES[p.name]&&RULES[p.name].minHR&&v==='green') v='yellow';
  const rank={green:0,yellow:1,red:2}[v];
  if(!best||rank<best.rank) best={p,v,rank};
 });
 return best;
}
function matches(){
 const rows=[];
 (typeof PROGRAMS==='undefined'?[]:PROGRAMS).forEach(p=>{
  const hit=judge(p);
  if(!hit||hit.v==='red') return;
  const s=st(p.funding_status);
  if(s[1]==='Closed'||(typeof RULES!=='undefined'&&RULES[p.name]&&RULES[p.name].closed)) return;
  rows.push({p,s,v:hit.v});
 });
 rows.sort((a,b)=>(/^Associated Bank PATH/.test(b.p.name)-/^Associated Bank PATH/.test(a.p.name))||(a.s[1]==='Open'?0:1)-(b.s[1]==='Open'?0:1));
 return rows;
}
function card(row){
 const p=row.p,path=/^Associated Bank PATH/.test(p.name);
 const name=path?'PATH Grant':p.name;
 const amt=window.showAmt?showAmt(p,path):(p.assistance_amount||'Amount varies');
 const when=window.checkedOn?checkedOn(p.date_checked):'';
 const word=window.moneyWord?moneyWord(row.s):(row.s[1]==='Open'?'Money available':'Running low');
 const where=window.whereText?whereText(p):'';
 return `<div class="vc ${row.v} js-prog" data-prog="${encodeURIComponent(p.name)}"><b>${esc(name)}</b><div class="va">${esc(amt)}</div><span class="st ${row.s[0]}">${esc(word)}</span><div class="sm">${esc(when)}</div><details><summary>Details</summary><div>${esc(where)}</div>${path?'':`<div><a href="${esc(p.source_url||p.url||'')}" target="_blank" rel="noopener">Program page</a></div>`}</details></div>`;
}
function showResults(rows){
 spin.hidden=true;
 chips.innerHTML='';
 form.hidden=true;
 out.hidden=false;
 const sms='sms:6124773614?&body='+encodeURIComponent('Hi Alex — I want to live in '+ans.label+' and have a question.');
 let h=rows.length?rows.map(card).join(''):'<p>None right now for these answers.</p>';
 h+=`<div class="place-actions"><button type="button" class="primary" id="help-class">Find a class</button><button type="button" class="secondary" id="help-quiz">Take the quiz</button><a class="primary" href="${sms}">Talk to a lender</a></div>`;
 h+='<p class="sm">What you saved stays on this phone. It does not change this list.</p>';
 out.innerHTML=h;
 out.querySelector('#help-class').onclick=()=>{close();go(1);};
 out.querySelector('#help-quiz').onclick=()=>{close();if(ans.quiz&&window.startHere) startHere(ans.quiz);else go(0);};
}
function showReels(names){
 spin.hidden=false;
 spin.innerHTML=`<div class="reels">${names.map(n=>`<div class="reel">${esc(n)}</div>`).join('')}</div><p class="sm">Spinning your matches…</p>`;
}
function finish(){
 const rows=matches();
 const names=rows.slice(0,3).map(r=>/^Associated Bank PATH/.test(r.p.name)?'PATH Grant':r.p.name);
 while(names.length<3) names.push(rows.length?'Your matches':'None right now');
 chips.innerHTML='';
 form.hidden=true;
 if(reduceMotion()&&!window.__holdSpin){showResults(rows);return;}
 let tick=0;
 const pool=names.concat(['Metro help','City help','Grant','Home loan']);
 showReels(pool.slice(0,3));
 const reels=[...spin.querySelectorAll('.reel')];
 if(window.__holdSpin){
  timer=setInterval(()=>{tick++;reels.forEach((el,i)=>{el.textContent=pool[(tick+i)%pool.length];});},120);
  window.__releaseSpin=()=>{clearInterval(timer);timer=null;reels.forEach((el,i)=>{el.textContent=names[i];});showResults(rows);};
  return;
 }
 const started=Date.now();
 timer=setInterval(()=>{
  tick++;
  reels.forEach((el,i)=>{el.textContent=pool[(tick+i)%pool.length];});
  if(Date.now()-started>2400){clearInterval(timer);timer=null;reels.forEach((el,i)=>{el.textContent=names[i];});setTimeout(()=>showResults(rows),350);}
 },90);
}
function quizFor(place){
 const known=PLACES.find(p=>p.label===place.label);
 if(known) return known.quiz||'';
 if(typeof AREAS!=='undefined'){
  const keys=AREAS.flatMap(g=>g.a.map(a=>a.k));
  if(keys.includes(place.label)) return place.label;
 }
 return '';
}
window.openHelper=function(place){
 ensure();
 if(timer){clearInterval(timer);timer=null;}
 const known=place&&PLACES.find(p=>p.label===place.label);
 const base=known||{
  label:place?place.label:'Hennepin County',
  county:place?(place.type==='t'?(place.county||''):place.key):'hennepin',
  city:place&&place.type==='t'?place.key:'',
  any:false,
  quiz:place?quizFor(place):'Hennepin County'
 };
 ans={label:base.label,county:base.county,city:base.city,any:!!base.any,quiz:base.quiz||'',place:base,hh:1,income:0,ft:false,fg:false,saved:0};
 step=0;part=null;
 log.innerHTML='';chips.innerHTML='';spin.hidden=true;spin.innerHTML='';out.hidden=true;out.innerHTML='';form.hidden=false;
 root.hidden=false;
 document.body.style.overflow='hidden';
 ask();
};
const CLASS_URL='https://www.hocmn.org/for-homebuyers/homebuyer-education/';
function extraLine(p){
 const edu=String(p.homebuyer_education||'');
 const blob=(edu+' '+String(p.notes||'')).toLowerCase();
 if(/before purchase agreement/.test(blob)) return 'Take the class before you sign a purchase agreement.';
 if(/before offer|60\+ days before offer/.test(blob)) return 'Do this before you make an offer.';
 if(/before closing/.test(blob)) return 'Take the class before closing.';
 if(/at least one borrower/.test(edu.toLowerCase())) return 'At least one buyer needs the class.';
 if(/only if all borrowers first-time|if all fthb/.test(edu.toLowerCase())) return 'Needed if everyone on the loan is buying a first home.';
 return '';
}
let stepsEl;
function openNextSteps(p){
 if(!stepsEl){
  stepsEl=document.createElement('div');
  stepsEl.id='next-steps';
  stepsEl.hidden=true;
  stepsEl.setAttribute('role','dialog');
  stepsEl.setAttribute('aria-modal','true');
  stepsEl.setAttribute('aria-labelledby','next-title');
  document.body.appendChild(stepsEl);
  stepsEl.addEventListener('click',e=>{if(e.target===stepsEl||e.target.closest('.next-x')) stepsEl.hidden=true;});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&stepsEl&&!stepsEl.hidden){stepsEl.hidden=true;e.stopPropagation();}},true);
 }
 const s=st(p.funding_status);
 const word=moneyWord(s);
 const when=checkedOn(p.date_checked);
 const extra=extraLine(p);
 const show=p.name.replace(/^Associated Bank /,'');
 const sms='sms:6124773614?&body='+encodeURIComponent('Hi Alex — I want to ask about '+show+'.');
 stepsEl.innerHTML=`<div class="next-box"><button type="button" class="next-x" aria-label="Close">×</button>${window.skylineBar?skylineBar():''}<p class="sm">${esc(show)}</p><span class="st ${s[0]}">${esc(word)}</span><div class="sm">${esc(when)}</div><h3 id="next-title">How to get this money</h3><ol><li><b>Take a class.</b> You need an approved homebuyer class to reserve this money. <a href="${CLASS_URL}" target="_blank" rel="noopener">Find a class</a>. An online class called Framework is also an option. Your certificate is good for about a year.</li><li><b>Talk to a lender.</b> A lender reviews your file and reserves the money for you. Talking to a lender can also open up other loan programs you may qualify for.</li><li><b>Get approved, then shop.</b></li></ol>${extra?`<p>${esc(extra)}</p>`:''}<div class="place-actions"><a class="primary" href="${CLASS_URL}" target="_blank" rel="noopener">Find a class</a><a class="primary" href="${sms}">Talk to Alex</a></div><p class="sm">Text or call <a href="sms:6124773614">612-477-3614</a> · Office <a href="tel:+16513061775">651-306-1775</a></p><p class="helper-legal">Not a loan offer. Equal Housing Opportunity.</p></div>`;
 stepsEl.hidden=false;
}
window.openNextStepsByName=function(enc){
 const name=decodeURIComponent(enc||'');
 let p=(typeof PROGRAMS==='undefined'?[]:PROGRAMS).find(x=>x.name===name);
 if(!p&&/^PATH/.test(name)) p=PROGRAMS.find(x=>/^Associated Bank PATH/.test(x.name));
 if(p) openNextSteps(p);
};
document.addEventListener('click',e=>{
 if(e.target.closest('a,button,summary,details')) return;
 const card=e.target.closest('.js-prog');
 if(!card) return;
 window.openNextStepsByName(card.getAttribute('data-prog'));
});
})();
