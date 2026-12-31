/* Saved questions belong to the student's account, so saving needs a login.
   localStorage cs-saved: {uid, v:{ese|raj:{questionId:[subject or null when removed, time]}}}. auth.js keeps it the same in the account. */
(()=>{
const root=document.currentScript.src.replace(/save\.js.*/,''),LS=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}};
const old=()=>LS('civil-strikers-profile'),box=()=>{const o=LS('cs-saved');return o&&o.v?o:{v:{}}};
let pend=null,msg='',asked=false,back=0,job=null,seen='';
const inn=()=>{const p=old(),u=box().uid;return !!p&&(!u||u===p.uid)};
const tell=()=>{const n=inn()+localStorage.getItem('cs-saved');if(n!==seen){seen=n;csSave.on?.()}};
window.CS_V='31 Dec 2026';window.CS_CONFIG={"apiKey": "AIzaSyD9F_vVe3g7-LPjnwZUtzA9L3_9Kh6MY1A", "authDomain": "civil-strikers.firebaseapp.com", "projectId": "civil-strikers", "storageBucket": "civil-strikers.firebasestorage.app", "messagingSenderId": "849517269002", "appId": "1:849517269002:web:4cd5ae6d9b75b378abcff3"};
const C=window.CS={mini:true,me:null,get:()=>({}),merge(){},clear(){},marks:()=>({}),qtext:()=>'',size:()=>0,
 user(){if(C.me){asked=false;if(pend){const f=pend;pend=null;scrollTo(0,back);f()}}else if(pend&&!asked){asked=true;C.login(msg)}tell()},
 shut(){pend=null;asked=false;scrollTo(0,back)},saved:tell};
const load=()=>job||=new Promise((y,n)=>{if(!document.getElementById('lg'))document.body.insertAdjacentHTML('beforeend','<section id="lg"></section><div hidden><b id="ac"></b><b id="acn"></b><button id="ada"></button><button id="aco"></button><div id="adm"></div></div>');
 const s=document.createElement('script');s.src=root+'auth.js?v=4aca8bba';s.onload=y;s.onerror=()=>{s.remove();job=null;n()};document.head.append(s)});
window.csSave={in:inn,
 /* saved questions of one page as {id: subject} */
 list(p){const r={};if(inn())for(const[k,x]of Object.entries(box().v[p]||{}))if(x[0]!=null)r[k]=x[0];return r},
 set(p,ch){const o=box(),m=o.v[p]||={},t=Date.now();for(const k in ch)m[k]=[ch[k],Math.max(t,(m[k]?.[1]||0)+1)];o.uid||=old()?.uid;try{localStorage.setItem('cs-saved',JSON.stringify(o))}catch{}seen=inn()+localStorage.getItem('cs-saved');load().then(()=>C.sync?.()).catch(()=>{})},
 /* run f now when logged in, else open the login page and run it after the login */
 need(m,f,b){if(inn())return f();back=scrollY;msg=m;pend=f;asked=false;const t=b?.textContent;if(b)b.textContent='Opening login…';
  load().then(()=>{if(C.ready)C.user()}).catch(()=>{pend=null;if(b)b.textContent='No internet. Tap again'}).finally(()=>{if(b&&b.isConnected&&b.textContent==='Opening login…')setTimeout(()=>{if(b.isConnected)b.textContent=t},1500)})}};
seen=inn()+localStorage.getItem('cs-saved');
/* already logged in: bring in what was saved on another phone */
if(old())addEventListener('load',()=>setTimeout(()=>load().catch(()=>{}),1200));
})();
