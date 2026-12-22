// Private editor: add #edit to your site address. Publishing needs your GitHub token.
(()=>{
const box=$('#editor'),copy=o=>JSON.parse(JSON.stringify(o));let d,saved;
const blank={experience:{role:'',company:'',dates:'',points:[]},skills:{title:'',items:[]},services:{title:'',description:''},projects:{title:'',description:'',image:'',skills:[],link:'',status:''},education:{title:'',place:'',year:''}};
const lines=['points','items','skills','learning','interests','hobbies'];
const get=path=>path.reduce((o,k)=>o[k],d);
function field(v,path){
 const k=path.at(-1),id=esc(path.join('.')),name=esc(isNaN(k)?k:'item '+(+k+1));
 if(Array.isArray(v)&&blank[k]&&path.length==1)return group(name,v.map((x,i)=>group(esc(x.title||x.role||'item '+(i+1)),fields(x,[...path,i])+`<button data-a="up" data-p="${id}.${i}">Move up</button><button data-a="down" data-p="${id}.${i}">Move down</button><button data-a="del" data-p="${id}.${i}">Delete</button>`)).join('')+`<button data-a="add" data-p="${id}">Add new</button>`);
 if(Array.isArray(v))return`<label>${name} (one per line)<textarea rows="5" data-p="${id}">${esc(v.join('\n'))}</textarea></label>`;
 if(typeof v=='object')return group(name,fields(v,path));
 if(typeof v=='boolean')return`<label><input type="checkbox" data-p="${id}" ${v?'checked':''}>Show ${name}</label>`;
 if(['photo','image','resume'].includes(k))return`<label>${name} ${v?'(added)':''}<input type="file" data-p="${id}" accept="${k=='resume'?'application/pdf':'image/*'}"></label>${v?`<button data-a="clear" data-p="${id}">Remove ${name}</button>`:''}`;
 if(['about','intro','description','summary'].includes(k))return`<label>${name}<textarea rows="4" data-p="${id}">${esc(v)}</textarea></label>`;
 return`<label>${name}<input type="${path[0]=='theme'?'color':'text'}" data-p="${id}" value="${esc(v)}"></label>`;
}
const fields=(o,path)=>Object.keys(o).map(k=>field(o[k],[...path,k])).join('');
const group=(n,h)=>`<details data-n="${n}"><summary>${n}</summary><fieldset>${h}</fieldset></details>`;
function draw(){
 const open=[...box.querySelectorAll('details[open]')].map(x=>x.dataset.n),top=box.scrollTop,g=store.get('gh')||{owner:'',repo:'',branch:'main'},token=$('#token')?.value||'';
 const hist=store.get('history')||[];
 box.innerHTML=`<h2>Edit portfolio</h2><p><b>Save</b> keeps a draft on this device only. <b>Publish</b> updates the live website.</p>
 <button data-a="preview">Preview</button><button data-a="save">Save on this device</button><button data-a="cancel">Cancel changes</button><button data-a="close">Close</button>
 ${Object.keys(d).filter(k=>k!='updated').map(k=>field(d[k],[k])).join('')}
 ${group('Backup and versions',`<button data-a="export">Export backup</button><button data-a="live">Load live version</button><label>Import backup<input type="file" id="imp" accept=".json"></label>${hist.map((h,i)=>`<button data-a="restore" data-p="${i}">Restore ${esc(h.when)}</button>`).join('')}`)}
 ${group('Publish to live website',['owner','repo','branch'].map(k=>`<label>GitHub ${k}<input id="gh-${k}" value="${esc(g[k])}"></label>`).join('')+`<label>Access token (not stored)<input type="password" id="token" value="${esc(token)}" autocomplete="off"></label><button class="solid" data-a="publish">Publish</button>`)}`;
 box.querySelectorAll('details').forEach(x=>x.open=open.includes(x.dataset.n));box.scrollTop=top;
}
const change=()=>render(d);
const set=(p,v)=>{const a=p.split('.'),k=a.pop();get(a)[k]=v;change()};
const read=(file,how)=>new Promise((ok,no)=>{const r=new FileReader;r.onload=()=>ok(r.result);r.onerror=no;r[how](file)});
async function shrink(file){const img=new Image;img.src=await read(file,'readAsDataURL');await img.decode();const s=Math.min(1,900/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*s;c.height=img.height*s;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.8)}
const valid=o=>o&&Object.keys(PORTFOLIO).every(k=>k in o);
box.addEventListener('input',e=>{const t=e.target,p=t.dataset.p;if(!p||t.type=='file')return;set(p,t.type=='checkbox'?t.checked:t.tagName=='TEXTAREA'&&lines.includes(p.split('.').at(-1))?t.value.split('\n').filter(x=>x.trim()):t.value)});
box.addEventListener('change',async e=>{const t=e.target,f=t.files?.[0];if(!f)return;
 try{if(t.id=='imp'){const o=JSON.parse(await read(f,'readAsText'));if(!valid(o))throw 0;d=o;change()}
 else if(t.accept=='application/pdf'){if(f.size>1.5e6)return toast('Use a PDF under 1.5 MB.');set(t.dataset.p,await read(f,'readAsDataURL'))}
 else set(t.dataset.p,await shrink(f));draw();toast('File added. Remember to save.')}catch{toast('That file could not be read.')}});
async function publish(){
 const g={};['owner','repo','branch'].forEach(k=>g[k]=$('#gh-'+k).value.trim());const token=$('#token').value.trim();
 if(!g.owner||!g.repo||!g.branch||!token)return toast('Fill in all four publish fields.');store.set('gh',g);
 const url=`https://api.github.com/repos/${encodeURIComponent(g.owner)}/${encodeURIComponent(g.repo)}/contents/data.js`,h={Authorization:'Bearer '+token,Accept:'application/vnd.github.object+json'};
 try{toast('Publishing…');const r=await fetch(url+'?ref='+encodeURIComponent(g.branch),{headers:h,cache:'no-store'});if(!r.ok)throw r.status;const {sha}=await r.json();
 const out={...d,updated:Date.now()},bytes=new TextEncoder().encode('window.PORTFOLIO='+JSON.stringify(out,null,1)+';\n');let bin='';bytes.forEach(b=>bin+=String.fromCharCode(b));
 const put=await fetch(url,{method:'PUT',headers:h,body:JSON.stringify({message:'Update portfolio',content:btoa(bin),sha,branch:g.branch})});if(!put.ok)throw put.status;
 d=out;saved=copy(d);store.set('draft',d);toast('Published. The live site can take a few minutes to update.')}catch(x){toast('Not published (error '+x+'). Check the names and token.')}
}
function close(){box.hidden=true;$('#back')?.remove();history.replaceState(null,'',location.pathname);render(PORTFOLIO)}
box.addEventListener('click',e=>{const a=e.target.dataset.a,p=e.target.dataset.p;if(!a)return;
 if(a=='publish')return publish();if(a=='close')return close();
 if(a=='preview'){box.hidden=true;const b=document.createElement('button');b.id='back';b.textContent='Back to editor';b.onclick=()=>{box.hidden=false;b.remove()};return document.body.append(b)}
 if(a=='save'){const h=store.get('history')||[];h.unshift({when:new Date().toLocaleString(),data:saved});const ok=store.set('draft',d);if(ok){saved=copy(d);for(let n=5;n&&!store.set('history',h.slice(0,n));n--);}toast(ok?'Saved on this device only.':'Storage is full or blocked. Export a backup.')}
 if(a=='export'){const l=document.createElement('a');l.href=URL.createObjectURL(new Blob([JSON.stringify(d)],{type:'application/json'}));l.download='portfolio-backup.json';l.click()}
 if(a=='cancel')d=copy(saved);if(a=='live')d=copy(PORTFOLIO);if(a=='restore')d=copy(store.get('history')[p].data);
 if(a=='add')get(p.split('.')).push(copy(blank[p]));if(a=='clear')set(p,'');
 if(['up','down','del'].includes(a)){const path=p.split('.'),i=+path.pop(),arr=get(path);if(a=='del')arr.splice(i,1);else{const j=i+(a=='up'?-1:1);if(arr[j])[arr[i],arr[j]]=[arr[j],arr[i]]}}
 change();draw()});
function start(){if(location.hash!='#edit')return;const s=store.get('draft');d=copy(valid(s)?s:PORTFOLIO);saved=copy(d);box.hidden=false;change();draw();if(d.updated!=PORTFOLIO.updated)toast('Your draft differs from the live version. Use "Load live version" for the latest.')}
addEventListener('hashchange',start);start();
})();
