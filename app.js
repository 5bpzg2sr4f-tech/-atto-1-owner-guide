const paths=[
'M13 2 4 14h7l-1 8 10-13h-8z',
'M3 11l2-6q.4-1 2-1h10q1.5 0 2 1l2 6M3 11h18q1 0 1 2v5H2v-5q0-2 1-2M4 18v2h2v-2m12 0v2h2v-2M6 14h2m8 0h2',
'M14 14a6 6 0 1 0-4-4L2 18v4h4v-3h3v-3h3zM16 8h.2',
'M3 4h18v13H3zM8 21h8m-4-4v4M7 9h4m-4 4h8',
'M12 2 3 6v5q0 7 9 11 9-4 9-11V6zM8 12l3 3 5-6',
'M3 6h11a2.5 2.5 0 1 0-2.5-2.5M2 11h17a2.5 2.5 0 1 1-2.5 2.5M4 16h6a2.5 2.5 0 1 1-2.5 2.5',
'M21 5l-5 5-3-3 5-5a6 6 0 0 0-8 8L3 17a2.8 2.8 0 0 0 4 4l7-7a6 6 0 0 0 7-9z',
'M4 20a10 10 0 1 1 16 0zM12 15l5-6M6 13h1m4-6v1m-4 1 1 1m9 4h1',
'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
'M4 6h16M4 12h16M4 18h16',
'M6 3h12v18l-6-4-6 4z',
'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
'M10.4 4a1.85 1.85 0 0 1 3.2 0l8 14a1.8 1.8 0 0 1-1.6 2.7H4A1.8 1.8 0 0 1 2.4 18zM12 9v4m0 4v.1',
'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0zM16 16l5 5',
'M5 12h14m-6-6 6 6-6 6','M6 6l12 12M6 18 18 6','M15 6l-6 6 6 6','M9 6l6 6-6 6','M6 18 18 6M7 6h11v11']
const icon=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>'
const $=s=>document.querySelector(s),out=$('#results'),q=$('input'),modal=$('dialog'),nav=$('nav')
const colors=['148359 e1f7ec','2469d7 e4efff','8850ce f0e9ff','0b839f dff5fa','d47b14 fff0da','ce557c ffe8f1','4e6486 e8eef7','4a56d1 e9eaff']
function ico(i){let [fg,bg]=colors[i].split(' ');return '<span class="ico" style="--fg:#'+fg+';--bg:#'+bg+'">'+icon(i)+'</span>'}
const navs={home:'Overview',all:'All guides',saved:'Bookmarks',manual:'Manual'}
let view='home',pages=[],toc=[],saved=[],error=false
try{saved=JSON.parse(localStorage.atto1||'[]')}catch{}
const ids=data.map((_,i)=>i),find=t=>ids.find(i=>data[i][1].startsWith(t)),popular=['Charge at home','Check tyre','Read dashboard','Schedule','Connect your','Start with a flat'].map(find)
$('#logo').innerHTML=icon(11);$('#sos').innerHTML=icon(12)+'Emergency';$('#searchicon').innerHTML=icon(13)
$('.chips').innerHTML=['Tyre pressure','Warning lights','Charging'].map((x,i)=>'<button onclick="guide('+popular[[1,2,0][i]]+')">'+x+'</button>').join('')
function go(v){view=v;q.value='';render();window.scrollTo(0,0)}
function mark(i){return '<button aria-label="Bookmark '+data[i][1]+'" aria-pressed="'+saved.includes(i)+'" class="mark '+(saved.includes(i)?'saved':'')+'" onclick="toggle('+i+')">'+icon(10)+'</button>'}
function toggle(i){saved=saved.includes(i)?saved.filter(j=>i!==j):[...saved,i];try{localStorage.atto1=JSON.stringify(saved)}catch{error=true}render();if(modal.open)guide(i)}
function list(arr,detail=false){return '<div class="list">'+arr.map(i=>'<div class="row"><button onclick="guide('+i+')">'+ico(data[i][0])+'<span>'+data[i][1]+(detail?'<small>'+categories[data[i][0]]+' · p. '+data[i][2]+'</small>':'')+'</span></button>'+mark(i)+'</div>').join('')+'</div>'}
const headings=(t,b='')=>'<div class="bar"><h2>'+t+'</h2>'+b+'</div>'
const allLink='<button class="blue" onclick="go(\'all\')">All guides '+icon(14)+'</button>'
const normal=s=>s.toLowerCase().replaceAll('tyre','tire').replaceAll('bonnet','hood').replaceAll('windscreen','windshield').replaceAll('boot','trunk').replace(/[^a-z0-9]+/g,' ').trim()
const escapeHTML=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function pageRow(t,p,sub=''){return '<div class="row"><button onclick="reader('+p+')"><span class="blue" style="min-width:44px">p. '+p+'</span><span>'+escapeHTML(t)+(sub?'<small>'+escapeHTML(sub)+'</small>':'')+'</span></button>'+icon(17)+'</div>'}
function render(){
let search=q.value.trim(),v=search?'search':view
$('.hero').classList.toggle('compact',v!=='home')
nav.innerHTML=Object.keys(navs).map((k,i)=>'<button class="'+(v===k?'on':'')+'" onclick="go(\''+k+'\')">'+icon(i+8)+navs[k]+'</button>').join('')
let h=''
if(v==='home'){
const desc=['Plug in, schedules & care','Drive modes, cruise & hold','Doors, locks & smart key','Dashboard, lights & wipers','Warnings & driver assistance','Climate, phone & BYD app','Tyres, servicing & cleaning','Range, dimensions & data']
h=headings('Browse by topic',allLink)+'<div class="grid">'+categories.map((c,i)=>'<button class="tile" onclick="go('+i+')"><div class="bar">'+ico(i)+icon(18)+'</div><strong>'+c+'</strong><small>'+desc[i]+'</small></button>').join('')+'</div>'+headings('Popular guides')+'<div class="pair">'+list(popular.slice(0,3))+list(popular.slice(3))+'</div>'
}else if(v==='help'){
h=headings('Emergency help')+'<div class="notice"><b>Fire, injury or immediate danger in Australia? <a href="tel:000">Call 000</a></b><p>Move away from traffic, smoke and damaged parts. Tell responders the car is electric. Do not touch orange cables or leaking fluid.</p></div>'+list(['Collision,','Flat tyre','Arrange','Brake,','Battery,','Start with a flat','Wake a','Release a'].map(find),true)
}else if(v==='manual'){
h=headings('Original manual','<button class="pill" onclick="reader(1)">Open page 1</button>')+'<div class="panel sub">ATTO-1 Manual.pdf · 184 pages · EQEAX / EQEBX<p>These are the pages of your supplied copy. Asterisks mark optional equipment. For model-year changes check the <a href="https://bydautomotive.com.au/brochures/BYD-ATTO-1-Owners-Handbook-2026.pdf" target="_blank">Australian 2026 handbook</a>, which uses different page numbers. Follow the labels on your vehicle and its current service booklet.</p>Jump to page '+selectPage(1)+'</div><div class="list">'+pageRow('Illustrated index',9)+toc.filter(([t,p],i)=>i===0||t!==toc[i-1][0]).map(([t,p])=>pageRow(t,p)).join('')+'</div>'
}else if(v==='saved'){
h=headings('Bookmarks')+'<p class="sub">'+(error?'Saved for this session only.':'Saved in this browser on this device.')+'</p>'+(saved.length?list(saved,true):'<div class="panel">Tap the bookmark beside a guide to keep it here.<p>'+allLink+'</p></div>')
}else if(v==='search'){
let terms=normal(search).split(' ').filter(t=>!['the','i','how','to','do','my','a','is'].includes(t)),match=s=>terms.length&&terms.every(t=>normal(s).includes(t))
let a=ids.filter(i=>match(data[i].slice(1).join(' '))).sort((i,j)=>Number(match(data[j][1]))-Number(match(data[i][1])))
let b=pages.flatMap((s,i)=>{if(!match(s)&&String(i+1)!==search)return [];let k=Math.max(0,normal(s).indexOf(terms[0])-40);return [pageRow(toc.filter(x=>x[1]<=i+1).at(-1)?.[0]||'Manual',i+1,(k?'…':'')+s.slice(k,k+140)+'…')]})
h=headings('Search results','<button class="pill" onclick="go(view)">Clear '+icon(15)+'</button>')+(a.length?'<h3>Guides ('+a.length+')</h3>'+list(a,true):'')+(b.length?'<h3>Manual pages ('+b.length+')</h3><div class="list">'+b.join('')+'</div>':'')+(!a.length&&!b.length?'<div class="panel">No matches. Try a shorter term like “charge”, “ABS” or “key”.</div>':'')
}else{
let arr=ids.filter(i=>v==='all'||+data[i][0]===v)
h=headings(v==='all'?'All guides':categories[v],v==='all'?'<small>'+arr.length+' guides</small>':allLink)+'<p class="sub">Equipment and menus vary by trim and software. Check fitted features before use.</p>'+list(arr,true)
}
out.innerHTML=h
}
function selectPage(p){return '<select aria-label="Jump to page" onchange="reader(+this.value)">'+Array.from({length:184},(_,i)=>'<option value="'+(i+1)+'" '+(i+1===p?'selected':'')+'>Page '+(i+1)+'</option>').join('')+'</select>'}
const closeBtn='<button aria-label="Close" onclick="modal.close()">'+icon(15)+'</button>'
function show(s,reader=false){modal.className=reader?'reader':'';modal.innerHTML=s;if(!modal.open)modal.showModal();modal.scrollTop=0}
function guide(i){
let [c,t,ref,k,...steps]=data[i],nums=ref.split(',').flatMap(s=>{let [a,b]=s.split('-').map(Number);return Array.from({length:(b||a)-a+1},(_,j)=>a+j)})
show('<div class="bar tools"><div class="flex">'+ico(c)+categories[c]+'</div><div class="flex">'+mark(i)+closeBtn+'</div></div><div class="content"><h2>'+t+'</h2>'+steps.map((s,j)=>'<div class="step"><b>'+(j+1)+'</b><div>'+s+'</div></div>').join('')+(t.startsWith('Essential')?'<a target="_blank" href="https://bydautomotive.com.au/byd-showcase">BYD Australia · Essential figures ↗</a>':'')+'<h3>Original manual</h3><div class="flex">'+nums.map(p=>'<button class="pill" onclick="reader('+p+','+i+')">'+icon(11)+' Page '+p+'</button>').join('')+'</div><p class="sub">Check the illustrated instructions and cautions before use. Features marked * may vary by vehicle.</p></div>')
}
function reader(p,i=-1){
show('<div class="tools bar">'+(i>=0?'<button class="blue" onclick="guide('+i+')">Guide</button>':'')+'<button aria-label="Previous page" '+(p===1?'disabled':'')+' onclick="reader('+(p-1)+','+i+')">'+icon(16)+'</button>'+selectPage(p).replace('this.value)','this.value,'+i+')')+'<button aria-label="Next page" '+(p===184?'disabled':'')+' onclick="reader('+(p+1)+','+i+')">'+icon(17)+'</button><button aria-label="Toggle zoom" onclick="document.querySelector(\'.zoom img\').classList.toggle(\'big\')">'+icon(13)+'</button>'+closeBtn+'</div><div class="zoom"><img src="pages/'+p+'.webp" alt="Manual page '+p+'"></div><details><summary>Extracted page text</summary><p>'+escapeHTML(pages[p-1]||'')+'</p></details>',true)
}
q.oninput=render;document.onkeydown=e=>{if(e.key==='/'&&!modal.open&&document.activeElement!==q){e.preventDefault();q.focus()}if(e.key==='Escape'&&!modal.open&&q.value)go(view)}
modal.onclick=e=>{if(e.target===modal)modal.close()}
render()
fetch('pages.json').then(r=>r.json()).then(([p,t])=>{pages=p;toc=t;render()}).catch(()=>out.insertAdjacentHTML('afterbegin','<p>Page index unavailable. Reload to retry.</p>'))
