// GIGOye shared script. Money is stored as integer kobo and shown in Naira.
export const naira = k => new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN'}).format(k/100);
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
function toast(m){const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),3500)}
// Mobile menu
const menu=$('.menu'),links=$('.links');
menu?.addEventListener('click',()=>{const o=links.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
// Placeholder auth adapter. Replace with real server-side auth (Netlify Functions) later.
// Passwords are never stored or kept in the browser.
const auth={async signUp(d){return{name:d.name,mode:d.mode}},async logIn(){return{name:'Guest',mode:'buyer'}}};
const session={get:()=>JSON.parse(sessionStorage.getItem('gigoye')||'null'),set:u=>sessionStorage.setItem('gigoye',JSON.stringify(u))};
function fail(f,msg){const i=f.querySelector('[name='+msg[0]+']'),e=f.querySelector('#err-'+msg[0]);i.setAttribute('aria-invalid','true');e.textContent=msg[1];i.focus();return true}
function validate(f,rules){$$('[aria-invalid]',f).forEach(i=>i.removeAttribute('aria-invalid'));$$('.err',f).forEach(e=>e.textContent='');
 for(const [n,ok,m] of rules){const i=f.elements[n];if(!ok(i)){return fail(f,[n,m])}}return false}
const mailOk=i=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value);
if($('.tabs')){
 $$('.tabs button').forEach(b=>b.addEventListener('click',()=>{$$('.tabs button').forEach(x=>x.setAttribute('aria-selected',x===b));$('#login').classList.toggle('hidden',b.dataset.t!=='login');$('#signup').classList.toggle('hidden',b.dataset.t!=='signup')}));
 $$('.pw button').forEach(b=>b.addEventListener('click',()=>{const i=b.previousElementSibling,s=i.type==='password';i.type=s?'text':'password';b.textContent=s?'Hide':'Show'}));
 $('#login').addEventListener('submit',async e=>{e.preventDefault();const f=e.target;
  if(validate(f,[['email',mailOk,'Enter a valid email address.'],['password',i=>i.value.length>0,'Enter your password.']]))return;
  session.set(await auth.logIn());location.href='dashboard.html'});
 $('#signup').addEventListener('submit',async e=>{e.preventDefault();const f=e.target;
  if(validate(f,[['name',i=>i.value.trim().length>1,'Enter your full name.'],['email',mailOk,'Enter a valid email address.'],
   ['phone',i=>!i.value||/^[+\d][\d\s-]{7,15}$/.test(i.value),'Enter a valid phone number or leave it empty.'],
   ['password',i=>i.value.length>=8,'Use at least 8 characters.'],['terms',i=>i.checked,'Accept the Terms and Privacy Policy to continue.']]))return;
  session.set(await auth.signUp({name:f.name.value.trim(),mode:f.mode.value}));location.href='dashboard.html'});
}
// Dashboard
const dash=$('#dash');
if(dash){
 const u=session.get()||{name:'Guest',mode:'buyer'};let mode=u.mode==='seller'?'seller':'buyer';
 const NAV={buyer:['Overview','Browse Services','Find Freelancers','Post a Project','My Orders','My Projects','Proposals Received','Messages','Saved','Payments','Reviews','Notifications','Settings'],
  seller:['Overview','My Services','Create Service','Orders','Find Jobs','My Proposals','Active Projects','Messages','Portfolio','Earnings','Withdrawals','Reviews','Analytics','Notifications','Settings']};
 const STATS={buyer:['Active orders','Ongoing projects','Wallet balance'],seller:['Active orders','Active projects','Available earnings']};
 const draw=()=>{$$('.mode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===mode));
  $('#nav').innerHTML=NAV[mode].map((n,i)=>`<a href="#${encodeURIComponent(n)}">${n}</a>`).join('');
  $('#stats').innerHTML=STATS[mode].map((s,i)=>`<div class="card stat"><b>${i===2?naira(0):0}</b><span>${s}</span></div>`).join('');
  $('#welcome').textContent='Welcome, '+u.name;
  $('#empty').innerHTML=mode==='buyer'?'<h3>No orders yet</h3><p>Browse services or post a project to get started.</p><a class="btn" href="#">Post a project</a>':'<h3>No services yet</h3><p>Create your first service so buyers can find you.</p><a class="btn" href="#">Create a service</a>'};
 $$('.mode button').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.m;draw();window.dispatchEvent(new Event('dash-ready'));toast('Switched to '+mode+' mode')}));
  draw();window.dispatchEvent(new Event('dash-ready'));
}

if(location.hash==='#signup')$('[data-t=signup]')?.click();
