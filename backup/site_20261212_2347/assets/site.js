const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const NS='http://www.w3.org/2000/svg',W='https://upload.wikimedia.org/wikipedia/commons/thumb/';
const img=p=>W+p+'/960px-'+p.split('/').pop();
const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
const fmt=(n,d=0)=>n.toLocaleString('en-IN',{minimumFractionDigits:d,maximumFractionDigits:d});
function boot(){
 $$('[data-img]').forEach(e=>{const u=img(e.dataset.img);if(e.tagName=='IMG')e.src=u;else e.style.backgroundImage=`url('${u}')`});
 const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');
   x.target.querySelectorAll('[data-count]').forEach(cnt);if(x.target.dataset.count)cnt(x.target);
   x.target.querySelectorAll('.bar i[data-w]').forEach(b=>b.style.width=b.dataset.w+'%');io.unobserve(x.target)}}),{threshold:.12});
 $$('.rv,.rl,.rs,svg.chart,.funnel,.gates,[data-count]').forEach(e=>io.observe(e));
 function cnt(e){if(e.dataset.done)return;e.dataset.done=1;const t=+e.dataset.count,d=+(e.dataset.dec||0),t0=performance.now();
  (function f(n){const p=Math.min((n-t0)/1400,1),v=t*(1-Math.pow(1-p,3));e.textContent=fmt(v,d);if(p<1)requestAnimationFrame(f)})(t0)}
 const pr=$('.prog');addEventListener('scroll',()=>{const h=document.documentElement;if(pr)pr.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';
  let cur='';$$('section[id]').forEach(s=>{if(s.getBoundingClientRect().top<120)cur=s.id});$$('#links a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+cur))},{passive:true});
 $$('.card.glow').forEach(c=>c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}));
}
document.readyState=='loading'?document.addEventListener('DOMContentLoaded',boot):boot();
