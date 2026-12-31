/* Saved questions belong to the student's account, so saving needs a login.
   localStorage cs-saved: {uid, v:{ese|raj:{questionId:[subject or null when removed, time]}}}. auth.js keeps it the same in the account. */
(()=>{
const root=document.currentScript.src.replace(/save\.js.*/,''),LS=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}};
const old=()=>LS('civil-strikers-profile'),box=()=>{const o=LS('cs-saved');return o&&o.v?o:{v:{}}};
let pend=null,msg='',asked=false,back=0,job=null,seen='';
const inn=()=>{const p=old(),u=box().uid;return !!p&&(!u||u===p.uid)};
const tell=()=>{const n=inn()+localStorage.getItem('cs-saved');if(n!==seen){seen=n;const l=document.querySelector('.mn>:last-child');if(l&&/Log in|Account/.test(l.lastChild.textContent))l.lastChild.textContent=inn()?'Account':'Log in';csSave.on?.()}};
window.CS_V='31 Dec 2026';window.CS_CONFIG={"apiKey": "AIzaSyD9F_vVe3g7-LPjnwZUtzA9L3_9Kh6MY1A", "authDomain": "civil-strikers.firebaseapp.com", "projectId": "civil-strikers", "storageBucket": "civil-strikers.firebasestorage.app", "messagingSenderId": "849517269002", "appId": "1:849517269002:web:4cd5ae6d9b75b378abcff3"};
const C=window.CS={mini:true,me:null,get:()=>({}),merge(){},clear(){},marks:()=>({}),qtext:()=>'',size:()=>0,
 user(){if(C.me){asked=false;if(pend){const f=pend;pend=null;scrollTo(0,back);f()}}else if(pend&&!asked){asked=true;C.login(msg)}tell();if(C.me&&RK().length)flush()},
 shut(){pend=null;asked=false;scrollTo(0,back)},saved:tell};
const load=()=>job||=new Promise((y,n)=>{if(!document.getElementById('lg'))document.body.insertAdjacentHTML('beforeend','<section id="lg"></section><div hidden><b id="ac"></b><b id="acn"></b><button id="ada"></button><button id="aco"></button><div id="adm"></div></div>');
 const s=document.createElement('script');s.src=root+'auth.js?v=7a70212c';s.onload=y;s.onerror=()=>{s.remove();job=null;n()};document.head.append(s)});
window.csSave={in:inn,
 /* saved questions of one page as {id: subject} */
 list(p){const r={};if(inn())for(const[k,x]of Object.entries(box().v[p]||{}))if(x[0]!=null)r[k]=x[0];return r},
 set(p,ch){const o=box(),m=o.v[p]||={},t=Date.now();for(const k in ch)m[k]=[ch[k],Math.max(t,(m[k]?.[1]||0)+1)];o.uid||=old()?.uid;try{localStorage.setItem('cs-saved',JSON.stringify(o))}catch{}seen=inn()+localStorage.getItem('cs-saved');load().then(()=>C.sync?.()).catch(()=>{})},
 /* run f now when logged in, else open the login page and run it after the login */
 need(m,f,b){if(inn())return f();back=scrollY;msg=m;pend=f;asked=false;const t=b?.textContent;if(b)b.textContent='Opening login…';
  load().then(()=>{if(C.ready)C.user()}).catch(()=>{pend=null;if(b)b.textContent='No internet. Tap again'}).finally(()=>{if(b&&b.isConnected&&b.textContent==='Opening login…')setTimeout(()=>{if(b.isConnected)b.textContent=t},1500)})}};
seen=inn()+localStorage.getItem('cs-saved');
/* Ranks of the test series. A finished test waits in cs-rk until the account has it: [{u, id, title, s, n, r, w, t, at}]. Only the first attempt of a student counts, because the answers open after a test. */
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]),RK=()=>{const l=LS('cs-rk');return Array.isArray(l)?l:[]},put=l=>{try{localStorage.setItem('cs-rk',JSON.stringify(l))}catch{}};
const node={},bad={};let busy=null,todo=[];
const flush=()=>busy||=(async()=>{for(const x of RK()){const p=old();if(!C.me||!p||x.u!==p.uid)continue;const{u,...r}=x;
  try{await C.sub(r);delete bad[x.id];put(RK().filter(y=>!(y.u===x.u&&y.id===x.id&&y.at===x.at)))}catch(e){console.warn(e);bad[x.id]=e.code||'network'}delete node[x.id]}})().finally(()=>{busy=null;paint()});
const paint=()=>document.querySelectorAll('.csrk').forEach(e=>e.dataset.w==='1'&&show(e));
const show=e=>{const{r,t}=e._d,id=r.id,p=old();const say=(m,b,f)=>{e.dataset.w='1';e.innerHTML=`<h3>Your rank</h3><p class="hint">${m}</p>`+(b?`<button class="tool">${b}</button>`:'');if(b)e.querySelector('button').onclick=x=>f(x.currentTarget)};
 if(!inn())return say('Log in to see your rank. Other students see only your name and marks in the rank list.','Log in',b=>csSave.need('Log in to see your rank in this test.',()=>csSave.on(),b));
 if(t&&!t.u)return say('This test was given without login, so it is not in the rank list.','Add my marks to the rank list',()=>{t.u=csSave.done(r,t.at);csSave.keep?.();show(e)});
 if(t&&t.u!==p.uid)return say('This test was given from another account. Take it again to get your own rank.');
 if(RK().some(x=>x.id===id&&x.u===p.uid)){const c=bad[id];return say(c?/permission/.test(c)?'Your marks could not be added to the rank list. They are safe on this phone. Please tell us on Telegram: t.me/CivilStrikers':'Your marks are safe on this phone. They go to the rank list when the internet is back.':'Adding your marks to the rank list…',c&&'Try again',()=>{delete bad[id];show(e);send()})}
 e.dataset.w='0';if(node[id])return e.replaceChildren(node[id]);
 e.innerHTML='<h3>Rank list</h3><div class="hint">Loading ranks…</div>';const n=document.createElement('div');n.innerHTML='<h3>Rank list</h3><div></div>';
 load().then(async()=>{for(let i=0;i<80&&!C.me;i++)await new Promise(y=>setTimeout(y,150));if(!C.me)throw 0;if(!e.isConnected)return;e.replaceChildren(n);node[id]=n;await C.rank(id,n.lastChild);if(/need internet|Loading/.test(n.textContent))delete node[id]}).catch(()=>say('Ranks need internet.','Try again',()=>show(e)))};
const send=()=>load().then(()=>{if(C.me)return flush()}).catch(()=>{for(const x of RK())bad[x.id]='network';paint()});
Object.assign(csSave,{
 /* call when a test ends. Returns the account id, or undefined when nobody is logged in */
 done(r,at){const p=old();if(!inn())return;put([...RK(),{u:p.uid,...r,at:at||Date.now()}]);delete node[r.id];send();return p.uid},
 /* html of the rank box; r: the marks, t: the finished test, or nothing to show the list only */
 board(r,t){const k='k'+Math.random().toString(36).slice(2);queueMicrotask(()=>{const e=document.getElementById(k);if(e){e._d={r,t};show(e)}});return`<div class="csrk" id="${k}"></div>`},
 dialog(id,title,b){csSave.need('Log in to see the rank list.',()=>{let d=document.getElementById('csd');if(!d){document.body.insertAdjacentHTML('beforeend','<dialog id="csd"></dialog>');d=document.getElementById('csd')}
  d.innerHTML=`<h2>${E(title)}</h2>${csSave.board({id})}<button class="tool" id="csx">Close</button>`;d.querySelector('#csx').onclick=()=>d.close();d.showModal()},b)}});
addEventListener('online',()=>RK().length&&send());
document.head.insertAdjacentHTML('beforeend','<style>.csrk{border:1px solid var(--line);border-radius:12px;padding:14px 16px;margin:14px 0;background:var(--bg)}.csrk h3{margin:0 0 4px}.csrk .hint{color:var(--mut);font-size:15px;margin:6px 0 10px}.csrk .rkb{font-size:18px;margin:2px 0 8px}.csrk .rkb b{font:800 32px/1 "Barlow Condensed",sans-serif}.csrk .al{display:flex;gap:12px;align-items:center;border-bottom:1px solid var(--line);padding:9px 0}.csrk .al div{flex:1;min-width:0;overflow-wrap:anywhere}.csrk .al span{display:block;color:var(--mut);font-size:14.5px}.csrk .al strong{font-size:19px;white-space:nowrap}.csrk .al small{font-size:14px;color:var(--mut);font-weight:400}.csrk .al em{font:800 18px/1 "Barlow Condensed",sans-serif;min-width:26px;color:var(--mut)}.csrk .al.you{background:var(--warn);margin:0 -10px;padding:9px 10px;border-radius:8px}.csrk .act{margin-top:10px}#csd{border:0;border-radius:14px;padding:18px;width:min(520px,calc(100vw - 24px));max-height:86vh;overflow:auto;background:var(--bg);color:var(--ink)}#csd::backdrop{background:rgba(0,0,0,.55)}#csd h2{font-size:26px;margin:0}</style>');
/* already logged in: bring in what was saved on another phone */
if(old())addEventListener('load',()=>setTimeout(()=>load().then(()=>RK().length&&C.me&&flush()).catch(()=>{}),1200));
})();
