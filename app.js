{
const U=[
 {id:'877272',t:'3-bedroom villa with private heated pool',c:'villa',loc:'El Gouna area',br:3,beds:6,ba:2,g:6,r:null,cv:0,tags:['Private heated pool','High privacy']},
 {id:'791266',t:'4-bedroom villa, Ancient Hills',c:'villa',loc:'Ancient Hills',br:4,beds:5,ba:3,g:7,r:'New',cv:0,tags:['Private heated pool']},
 {id:'781852',t:'Family Camp: 3-bedroom villa with private pool',c:'villa',loc:'Maraya, El Gouna',br:3,beds:5,ba:3.5,g:7,r:null,cv:0,tags:['Private pool','Family size']},
 {id:'265096',t:'Stylish 2-bedroom, Mangroovy',c:'apt',loc:'Mangroovy, El Gouna',br:2,beds:4,ba:1,g:5,r:null,cv:0,tags:['Beach access','Pool view']},
 {id:'738710',t:'Stylish 1-bedroom, Shedwan',c:'apt',loc:'Shedwan, El Gouna',br:1,beds:1,ba:1.5,g:3,r:null,cv:1,tags:['Terrace']},
 {id:'516096',t:'Peaceful 1-bedroom, beachfront',c:'apt',loc:'Beachfront, Hurghada',br:1,beds:2,ba:1,g:3,r:'4.88',cv:1,tags:['Beachfront','Free beach and pool']},
 {id:'846454',t:'Family studio for 3, rooftop pool',c:'studio',loc:'Imperial Resort, near El Gouna',br:0,beds:2,ba:1,g:3,r:'4.75',cv:1,tags:['Rooftop pool','Sleeps 3']},
 {id:'110648',t:'Studio 608',c:'studio',loc:'Imperial Resort, near El Gouna',br:0,beds:1,ba:1,g:2,r:'New',cv:3,tags:['4 pools']},
 {id:'196028',t:'Studio 609',c:'studio',loc:'Imperial Resort, near El Gouna',br:0,beds:1,ba:1,g:2,r:'New',cv:4,tags:['4 pools']},
 {id:'963584',t:'Studio 611',c:'studio',loc:'Imperial Resort, near El Gouna',br:0,beds:1,ba:1,g:2,r:'New',cv:2,tags:['4 pools']},
 {id:'076239',t:'Studio 618',c:'studio',loc:'Imperial Resort, near El Gouna',br:0,beds:1,ba:1,g:2,r:'New',cv:2,tags:['4 pools']},
 {id:'201923',t:'Family studio 613',c:'studio',loc:'Imperial Resort, near El Gouna',br:0,beds:2,ba:1,g:3,r:'New',cv:2,tags:['4 pools','Sleeps 3']},
 {id:'554967',t:'Family studio 619',c:'studio',loc:'Imperial Resort, near El Gouna',br:0,beds:2,ba:1,g:3,r:'New',cv:1,tags:['4 pools','Sleeps 3']}
];
const C={villa:{n:'Pool villas',d:'Private pools, room for families',img:'791266_0'},apt:{n:'Apartments',d:'Mangroovy, Shedwan and the beach',img:'265096_0'},studio:{n:'Resort studios',d:'Imperial Resort, four pools',img:'110648_0'}};
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const img=(u,i)=>`img/${u.id}_${i}.jpg`;
const rooms=u=>u.br?`${u.br} bedroom${u.br>1?'s':''}`:'Studio';
let filt='all',minG=1;
// This file is requested after page load, so card photos can start at once.
const later='src';
$('#a2s').srcset=$('#a2s').dataset.srcset;
document.querySelectorAll('img[data-src]').forEach(i=>{i.src=i.dataset.src;i.removeAttribute('data-src');});
$('#cols').innerHTML=Object.entries(C).map(([k,v])=>`<a class="col" href="#stays" data-f="${k}"><div class="arch"><img loading="lazy" ${later}="img/${v.img}.jpg" alt="${esc(v.n)}"></div><div><h3>${v.n}</h3><small>${U.filter(u=>u.c===k).length} homes · ${v.d}</small></div></a>`).join('');
const F=[['all','All'],['villa','Pool villas'],['apt','Apartments'],['studio','Studios']];
function chips(){$('#chips').innerHTML=F.map(([k,n])=>`<button type="button" class="chip" data-f="${k}" aria-pressed="${filt===k}">${n}</button>`).join('')}
function grid(){
  const L=U.filter(u=>(filt==='all'||u.c===filt)&&u.g>=minG);
  $('#count').textContent=`${L.length} of ${U.length} homes`+(minG>1?` for ${minG}+ guests`:'');
  $('#grid').innerHTML=L.length?L.map(u=>`<a class="u" href="#u-${u.id}"><div class="arch"><img loading="lazy" ${later}="${img(u,u.cv)}" alt="${esc(u.t)}"></div><div class="row"><h3>${esc(u.t)}</h3>${u.r?`<span class="star">★ ${u.r}</span>`:''}</div><div class="meta">${esc(u.loc)} · ${rooms(u)} · ${u.g} guests</div></a>`).join(''):`<div class="empty">No home fits ${minG} guests in this group. Try all stays.</div>`;
}
chips();grid();
document.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;filt=b.dataset.f;chips();grid();});
const t0=new Date();const d=n=>{const x=new Date(t0);x.setDate(x.getDate()+n);return x.toISOString().slice(0,10)};
$('#s-in').min=d(1);$('#s-out').min=d(2);
$('#search').addEventListener('submit',e=>{e.preventDefault();minG=+$('#s-g').value;grid();$('#stays').scrollIntoView();});
function copyBtn(id,text){return `<div class="out" id="${id}">${esc(text)}</div><button type="button" class="btn-o" data-copy="${id}">Copy message</button><p class="note">The WhatsApp button connects here once the business number is added.</p>`}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;try{await navigator.clipboard.writeText($('#'+b.dataset.copy).textContent);b.textContent='Copied';}catch(_){b.textContent='Select the text above to copy';}});
$('#ownf').addEventListener('submit',e=>{e.preventDefault();const m=`Hello La Porta Homes,\nI own a home and would like you to manage it.\nName: ${$('#o-n').value}\nContact: ${$('#o-c').value}\nHome: ${$('#o-h').value||'-'}`;$('#o-out').innerHTML=copyBtn('o-msg',m);});
function unit(u){
  const ph=[...Array(6).keys()];
  ph.sort((a,b)=>(a===u.cv?-1:b===u.cv?1:a-b));
  $('#uwrap').innerHTML=`<button type="button" class="back" id="back">← All stays</button>
  <div class="gal">${ph.map(i=>`<div class="ph"><img src="${img(u,i)}" alt="${esc(u.t)}, photo ${i+1}"></div>`).join('')}</div>
  <div class="ugrid"><div>
    <h1 style="font-size:clamp(30px,5vw,44px)">${esc(u.t)}</h1>
    <div class="facts"><span>${esc(u.loc)}</span><span>${rooms(u)}</span><span>${u.beds} bed${u.beds>1?'s':''}</span><span>${u.ba} bath${u.ba>1?'s':''}</span><span>Up to ${u.g} guests</span>${u.r?`<span>★ ${u.r}</span>`:''}</div>
    <div class="tags">${u.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>
    <h3 style="margin-top:22px">Good to know</h3>
    <ul class="rules"><li>Self check-in from 3 pm to midnight</li><li>Check-out before 10 am</li><li>Checked by our team before you arrive</li></ul>
    <p class="note">Full description, amenities and map come from the listing in the next round.</p>
  </div>
  <form class="box" id="req"><h3>Request these dates</h3>
    <div class="two"><label>Check-in<input type="date" id="r-in" required min="${d(1)}"></label><label>Check-out<input type="date" id="r-out" required min="${d(2)}"></label></div>
    <label>Guests<select id="r-g">${[...Array(u.g).keys()].map(i=>`<option ${i+1===Math.min(2,u.g)?'selected':''}>${i+1}</option>`).join('')}</select></label>
    <label>Your name<input id="r-n" required autocomplete="name"></label>
    <button class="btn-c" type="submit">Prepare request</button>
    <p class="note" style="margin:0">We confirm availability and send one final price. Nothing is charged now.</p>
    <div id="r-out"></div>
  </form></div>`;
  $('#back').addEventListener('click',()=>{location.hash='stays';});
  $('#req').addEventListener('submit',e=>{e.preventDefault();const a=$('#r-in').value,b=$('#r-out').value;if(b<=a){$('#r-out').innerHTML='<p class="note">Check-out must be after check-in.</p>';return;}
    const m=`Hello La Porta Homes,\nI'd like to request: ${u.t}\nDates: ${a} to ${b}\nGuests: ${$('#r-g').value}\nName: ${$('#r-n').value}`;$('#r-out').innerHTML=copyBtn('r-msg',m);});
}
function route(){const m=location.hash.match(/^#u-(\d{6})$/);const u=m&&U.find(x=>x.id===m[1]);
  if(u){unit(u);document.body.classList.add('unit-open');window.scrollTo(0,0);document.title=u.t+' · La Porta Homes';}
  else{document.body.classList.remove('unit-open');document.title='La Porta Homes';if(location.hash.length>1){const t=document.getElementById(location.hash.slice(1));if(t)t.scrollIntoView();}}}
window.addEventListener('hashchange',route);route();
}
