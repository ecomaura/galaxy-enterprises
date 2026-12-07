/* Galaxy Enterprises — scripts v1.0.0 */
(()=>{const WA='919999999999',$=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const h=$('header'),bar=$('#bar'),hb=$('.hero .bg');
const onS=()=>{const y=scrollY,m=document.body.scrollHeight-innerHeight;h.classList.toggle('sc',y>20);bar.style.width=(m>0?y/m*100:0)+'%';if(hb)hb.style.transform=`translateY(${y*.12}px)`};
addEventListener('scroll',onS,{passive:true});onS();
const b=$('.burger'),mn=$('.menu');b.addEventListener('click',()=>{const o=mn.classList.toggle('open');b.setAttribute('aria-expanded',o)});
/* reveal */
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15});
$$('.rv').forEach(el=>{const p=el.parentElement,i=[...p.children].indexOf(el);el.style.setProperty('--d',Math.min(i,5)*.09+'s');io.observe(el)});
/* counters */
const co=new IntersectionObserver(e=>e.forEach(x=>{if(!x.isIntersecting)return;co.unobserve(x.target);const t=+x.target.dataset.n,s=performance.now();(function f(n){const p=Math.min((n-s)/1800,1);x.target.textContent=Math.round(t*(1-Math.pow(1-p,4)))+(x.target.dataset.s||'');if(p<1)requestAnimationFrame(f)})(s)}),{threshold:.6});
$$('[data-n]').forEach(el=>co.observe(el));
/* ripple */
$$('.btn').forEach(bt=>bt.addEventListener('click',e=>{const r=bt.getBoundingClientRect(),s=document.createElement('i');s.className='rip';s.style.cssText=`width:60px;height:60px;left:${e.clientX-r.left-30}px;top:${e.clientY-r.top-30}px`;bt.appendChild(s);setTimeout(()=>s.remove(),700)}));
/* page transitions */
$$('a[href]').forEach(a=>{const u=a.getAttribute('href');if(/^(#|mailto|tel|https?:)/.test(u)||a.target)return;a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=u,330)})});
addEventListener('pageshow',e=>{if(e.persisted)document.body.classList.remove('leaving')});
/* gallery */
const fb=$$('.filters button'),gi=$$('.gi');fb.forEach(x=>x.addEventListener('click',()=>{fb.forEach(y=>y.classList.remove('on'));x.classList.add('on');gi.forEach(g=>g.classList.toggle('hide',x.dataset.f!=='all'&&g.dataset.c!==x.dataset.f))}));
const lb=$('#lb');if(lb){gi.forEach(g=>g.addEventListener('click',()=>{lb.querySelector('.ph').dataset.l=g.querySelector('.ph').dataset.l;lb.classList.add('on')}));lb.addEventListener('click',e=>{if(e.target===lb||e.target.tagName==='BUTTON')lb.classList.remove('on')});addEventListener('keydown',e=>e.key==='Escape'&&lb.classList.remove('on'))}
/* whatsapp form */
const f=$('#qf');if(f)f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f);const t=encodeURIComponent(`Hello Galaxy Enterprises,
Name: ${d.get('name')}
Phone: ${d.get('phone')}
Product: ${d.get('product')}
Location: ${d.get('city')}
Message: ${d.get('msg')}`);open(`https://wa.me/${WA}?text=${t}`,'_blank','noopener')});
})();
