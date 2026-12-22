// Draws the public page from data.js
const $=s=>document.querySelector(s);
const store={get:k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const safe=u=>/^(https?:|mailto:|data:(image\/|application\/pdf))/i.test(u)?esc(u):'#';
const toast=m=>{$('#toast').textContent=m;clearTimeout(toast.t);toast.t=setTimeout(()=>$('#toast').textContent='',5000)};
const tags=a=>`<ul class="tags">${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
const list=a=>`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
const cards=(a,f)=>`<div class="grid">${a.map(x=>`<div class="card">${f(x)}</div>`).join('')}</div>`;
const btn=(label,url,cls='',extra='')=>url?`<a class="btn ${cls}" href="${safe(url)}" ${extra}>${label}</a>`:`<button class="${cls}" data-missing="${label}">${label}</button>`;
function render(d){
 const p=d.profile,c=d.contact,mail=c.email&&'mailto:'+c.email,wa=c.whatsapp.replace(/\D/g,''),ext='target="_blank" rel="noopener"';
 const links=btn('Email me',mail,'solid')+btn('LinkedIn',c.linkedin,'',ext)+btn('Download resume',c.resume,'','download="Resume.pdf"')+(wa?btn('WhatsApp','https://wa.me/'+wa,'',ext):'')+['instagram','github'].filter(k=>c[k]).map(k=>btn(k,c[k],'',ext)).join('');
 const S={
 about:['About me',p.about.split('\n').filter(Boolean).map(t=>`<p>${esc(t)}</p>`).join('')],
 experience:['Professional experience',`<div class="timeline">${d.experience.map(e=>`<article><h3>${esc(e.role)}</h3><p><b>${esc(e.company)}</b><br>${esc(e.dates)}</p>${list(e.points)}</article>`).join('')}</div>`],
 skills:['Skills',cards(d.skills,s=>`<h3>${esc(s.title)}</h3>${list(s.items)}`)],
 services:['Services',cards(d.services,s=>`<h3>${esc(s.title)}</h3><p>${esc(s.description)}</p>`)+`<h3 style="margin-top:32px">Currently learning</h3><p>Areas I am building skills in, not yet offering as an experienced professional.</p>${tags(d.learning)}<div class="row"><a class="btn solid" href="#collaborate">Collaborate with me</a></div>`],
 projects:['Projects',d.projects.length?cards(d.projects,x=>`${x.image?`<img loading="lazy" src="${safe(x.image)}" alt="${esc(x.title)}">`:''}<h3>${esc(x.title)}</h3><p><i>${esc(x.status)}</i></p><p>${esc(x.description)}</p>${tags(x.skills)}${x.link?btn('View project',x.link,'',ext):''}`):'<div class="empty"><h3>Projects coming soon</h3><p>I will share my work here as I complete it.</p></div>'],
 education:['Education',cards(d.education,e=>`<h3>${esc(e.title)}</h3><p>${esc(e.place)}<br>${esc(e.year)}</p>`)],
 community:['Community involvement',`<p>${esc(d.community.summary)}</p>${list(d.community.points)}`],
 interests:['Interests and hobbies',tags(d.interests)+'<h3>Hobbies</h3>'+(d.hobbies.length?tags(d.hobbies):'<p>More about life outside work coming soon.</p>')],
 collaborate:['Collaborate with me','<p>Have a freelance task, a project idea or a networking opportunity? Tell me about it.</p><a class="btn solid" href="#contact">Start a conversation</a>'],
 contact:['Contact',`<div class="row">${links}</div>`+(c.formEndpoint?`<form id="form" action="${safe(c.formEndpoint)}" method="post"><label>Name<input name="name" required></label><label>Email<input name="email" type="email" required></label><label>Message<textarea name="message" rows="5" required></textarea></label><button class="solid">Send message</button></form>`:'')]};
 const on=Object.keys(S).filter(k=>d.show[k]);
 $('.brand').textContent=p.name;
 $('nav').innerHTML=on.filter(k=>k!='community'&&k!='interests').map(k=>`<a href="#${k}">${k=='collaborate'?'Collaborate':k[0].toUpperCase()+k.slice(1)}</a>`).join('');
 $('main').innerHTML=`<section class="hero" id="top"><div><h1>${esc(p.name)}</h1><h3>${esc(p.headline)}</h3><p>${esc(p.intro)}</p><p>${esc(p.location)}</p><div class="row"><a class="btn solid" href="#experience">View experience</a><a class="btn" href="#contact">Contact me</a></div></div>${p.photo?`<img class="portrait" src="${safe(p.photo)}" alt="Portrait of ${esc(p.name)}">`:'<div class="portrait">Your photo here</div>'}</section>`+on.map(k=>`<section id="${k}"><h2>${S[k][0]}</h2>${S[k][1]}</section>`).join('');
 $('footer').innerHTML=`<p>© ${new Date().getFullYear()} ${esc(p.name)}</p>${c.linkedin?`<a href="${safe(c.linkedin)}" ${ext}>LinkedIn</a>`:''}${mail?`<a href="${safe(mail)}">Email</a>`:''}`;
 document.documentElement.style.setProperty('--navy',d.theme.primary);document.documentElement.style.setProperty('--gold',d.theme.accent);
}
const setMode=m=>document.documentElement.dataset.theme=m;
setMode(store.get('mode')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
$('#mode').onclick=()=>{const m=document.documentElement.dataset.theme=='dark'?'light':'dark';setMode(m);store.set('mode',m)};
$('#menu').onclick=e=>e.target.setAttribute('aria-expanded',$('nav').classList.toggle('open'));
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)};
document.addEventListener('click',e=>{const m=e.target.dataset.missing;if(m)toast(m+': not added yet.')});
document.addEventListener('submit',async e=>{if(e.target.id!='form')return;e.preventDefault();const f=e.target;
 try{const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});if(!r.ok)throw 0;f.reset();toast('Message sent.')}catch{toast('Message not sent. Please use email or LinkedIn.')}});
render(PORTFOLIO);
