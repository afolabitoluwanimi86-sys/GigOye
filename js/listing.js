// Listing pages. DATA must come from the server API once the backend exists.
const DATA=[];
const f=document.getElementById('filters'),out=document.getElementById('results'),count=document.getElementById('count');
function render(){const d=Object.fromEntries(new FormData(f));const q=(d.q||'').toLowerCase();
 let r=DATA.filter(x=>(!q||x.title.toLowerCase().includes(q))&&(!d.cat||x.category===d.cat));
 if(d.price){const[a,b]=d.price.split('-').map(Number);r=r.filter(x=>x.priceKobo>=a&&x.priceKobo<=b)}
 const s={lo:(a,b)=>a.priceKobo-b.priceKobo,hi:(a,b)=>b.priceKobo-a.priceKobo,new:(a,b)=>b.created-a.created,rate:(a,b)=>b.rating-a.rating}[d.sort];if(s)r.sort(s);
 const active=q||d.cat||d.price;count.textContent=r.length+' results';
 out.innerHTML=r.length?r.map(x=>`<article class="card"><h3>${x.title}</h3></article>`).join(''):
 `<div class="empty" style="grid-column:1/-1"><h3>${active?'No matches found':'Nothing here yet'}</h3><p>${active?'Try a different keyword or clear the filters.':'Listings appear here once they are published and approved.'}</p><a class="btn ${active?'ghost':''}" href="${active?'#':out.dataset.href}" ${active?'data-clear':''}>${active?'Clear filters':out.dataset.cta}</a></div>`}
f.addEventListener('input',render);f.addEventListener('reset',()=>setTimeout(render));f.addEventListener('submit',e=>e.preventDefault());render();
out.addEventListener('click',e=>{if(e.target.matches('[data-clear]')){e.preventDefault();f.reset()}});
