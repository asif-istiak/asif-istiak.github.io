const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
function menu(open){
 $('#nav').classList.toggle('open',open);
 $('#burger').setAttribute('aria-expanded',String(open));
 $('#burger').setAttribute('aria-label',open?'Close menu':'Menu');
}
$('#burger').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))menu(false)});

$('#nav').addEventListener('focusout',e=>{
 if(!$('#nav').contains(e.relatedTarget) && e.relatedTarget!==$('#burger')) menu(false);
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && $('#burger').getAttribute('aria-expanded')==='true'){
  menu(false);$('#burger').focus();
 }
});
if($('#research')){
 const home=$('nav a[href="#about"]'),projectsLink=$('nav a[href="#research"]');
 function readingSection(){
   const inResearch=$('#research').getBoundingClientRect().top<=142;
   [home,projectsLink].forEach((a,i)=>{
     if(i===Number(inResearch)) a.setAttribute('aria-current','location');
     else a.removeAttribute('aria-current');
   });
 }
 window.addEventListener('scroll',readingSection,{passive:true});
 readingSection();
}
function choose(parent,selected){$$(parent+' button').forEach(b=>b.setAttribute('aria-pressed',String(b===selected)))}
const modal=$('#modal'),content=$('#content');
function openPanel(html,wide=false){
 modal.classList.toggle('wide',wide);content.innerHTML=html;modal.showModal();modal.scrollTop=0
}
$('#dismiss').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
modal.onclose=()=>content.replaceChildren();
$$('.enlarge').forEach(btn=>btn.onclick=()=>{
 const image=btn.querySelector('img').cloneNode();
 image.removeAttribute('width'); image.removeAttribute('height');
 image.className='media';
 openPanel('<h2 id="mtitle">TRIO Upward Bound</h2>'+image.outerHTML+
  '<p>Engineering fundamentals at the University of Louisiana at Lafayette.</p>',true);
});
if($('#cards')){
$('#watch').onclick=()=>{
 openPanel('<h2 id="mtitle">Research reel</h2><video class="media" controls autoplay playsinline muted aria-label="Silent lab footage with on-screen descriptions" src="assets/reel.mp4"></video><details><summary>Video description</summary><p>Fluorescence microscopy brings cells into focus at different depths. Two nozzles print hydrogel in a dish. A CAD animation assembles an adhesive joint fixture. A motorized winding system collects polymer fibers for reinforced adhesives.</p></details>',true);
};
function showProject(p){
 const related=p.papers.map(i=>'<a class="related" target="_blank" rel="noopener" href="https://doi.org/'+papers[i][4]+'">'+papers[i][1]+'</a>').join('');
 openPanel('<span class="tag">'+p.area+'</span><h2 id="mtitle">'+p.title+'</h2>'+(p.image?'<img src="assets/'+p.image+'.webp" alt="'+p.alt+'">':'')+p.text.map(t=>'<p>'+t+'</p>').join('')+'<p><b>'+p.tools+'</b></p>'+related+(p.resource?'<a class="related" href="'+p.resource[1]+'">'+p.resource[0]+'</a>':''))
}
function renderProjects(group){
 const cards=$('#cards');cards.replaceChildren();
 const filtered=group==='Featured'?projects.slice(0,3):group==='All'?projects:projects.filter(p=>p.group===group);
 filtered.forEach((p,i)=>{
   let card=document.createElement('button');card.className='card';card.style.animationDelay=Math.min(i,4)*.045+'s';
   card.innerHTML='<span class="cover '+p.cover+'"></span><span class="plus">'+icon('plus')+'</span><span class="cardbody"><span class="tag">'+p.area+'</span><span class="title">'+p.title+'</span><span class="desc">'+p.summary+'</span></span>';
   card.onclick=()=>showProject(p);cards.append(card)
 });
 $('#show').setAttribute('aria-expanded',group==='All');
 $('#show').innerHTML=group==='All'?'Show featured projects':icon('plus')+'View all projects';
 $('#show').onclick=()=>{
   const collapse=group==='All';choose('#research .filters',collapse?$('#research .filters button'):null);
   renderProjects(collapse?'Featured':'All');
   if(collapse)$('#research').scrollIntoView()
 }
}
$$('#research .filters button').forEach(b=>b.onclick=()=>{choose('#research .filters',b);renderProjects(b.textContent)});
renderProjects('Featured');
}
if($('#list')){
 const search=$('#search'), year=$('#year'), all=$('#allpapers'), reset=$('.reset');
 let expanded=false;
 function renderPapers(){
  const key=search.value.trim().toLowerCase();
  const filtered=papers.filter(p=>(!year.value||p[0]==year.value)&&p.join(' ').toLowerCase().includes(key));
  const active=!!(key||year.value), visible=active||expanded?filtered:filtered.slice(0,4);
  $('#paperTotal').textContent='Showing '+visible.length+' of '+papers.length+' papers';
  reset.hidden=!active;
  $('#list').innerHTML=visible.map(([date,title,authors,journal,doi])=>
   '<article class="paper"><time>'+date+'</time><div><h3><a target="_blank" rel="noopener" href="https://doi.org/'+doi+'">'+title+'</a></h3>'+
   '<p>'+authors.replace('A. Istiak','<strong>A. Istiak</strong>')+'</p><em>'+journal+'</em></div>'+
   '<a class="textlink" href="https://doi.org/'+doi+'" target="_blank" rel="noopener" aria-label="Read '+title+'">'+icon('book')+'Read paper</a></article>'
  ).join('')||'<p>No papers match these filters. Try another title or year.</p>';
  all.hidden=active||papers.length<=4;
  all.textContent=expanded?'Show fewer papers':'View all '+papers.length+' papers';
 }
 all.onclick=()=>{expanded=!expanded;renderPapers();if(!expanded)$('#publications').scrollIntoView()};
 reset.onclick=()=>{year.value=search.value='';renderPapers();search.focus()};
 search.oninput=year.onchange=renderPapers;renderPapers();
}
if($('#gallery')){
const photos=[
 ['talk','Three Minute Thesis, UL Lafayette','First place and People’s Choice Award, 2025'],
 ['lab','Histology training','New Iberia Research Center, Louisiana'],
 ['poster','Orthopaedic Research Society, 2026','Postdoctoral Fellow Match poster session'],
 ['ors','Cartilage research at ORS, 2026','With colleagues at our poster on collagen degradation'],
 ['award','Research communication','Three Minute Thesis awards at UL Lafayette'],
 ['mayo','Mayo Clinic','Rochester, Minnesota']
];
function photo(i){
 let [f,t,c]=photos[i],img='<img loading="lazy" alt="'+t+'" src="assets/'+f+'.webp">';
 $('.galleryPhoto').innerHTML=img;$('.galleryPhoto').setAttribute('aria-label','Enlarge '+t);
 $('figcaption').innerHTML='<strong>'+t+'</strong>'+c;
 $('.galleryPhoto').onclick=()=>openPanel('<h2 id="mtitle">'+t+'</h2>'+img.replace('loading="lazy"','class="media"')+'<p>'+c+'</p>',true);
 choose('#thumbs',$$('#thumbs button')[i])
}
photos.forEach(([file,title],i)=>{
 const button=document.createElement('button');
 button.innerHTML='<img loading="lazy" src="assets/'+file+'.webp" alt="'+title+'">';
 button.onclick=()=>photo(i);$('#thumbs').append(button)
});photo(0);
const career={
Roles:[
['Aug 2026 – Present','Research Fellow, Motion Analysis Laboratory','Mayo Clinic · Department of Orthopedic Surgery'],
['Oct 2026 – Present','Academic Specialist, part-time','University of Louisiana at Lafayette · Special Services'],
['2023 – 2026','Graduate Research & Teaching Assistant','University of Louisiana at Lafayette · 4M Lab'],
['2021 – 2023','Graduate Research Assistant','Andong National University · SMMS Lab'],
['Bangladesh','Mechanical design and boiler inspection','Silver Boiler Energy and PCF Feed Industries'],['2018','Engineering Intern','Chhatak Cement Company Limited, Bangladesh']],
Education:[
['2026','Ph.D. in Systems Engineering','Mechanical Engineering concentration · University of Louisiana at Lafayette'],
['2025','M.Sc. in Mechanical Engineering','University of Louisiana at Lafayette'],
['2023','M.Sc. in Mechanical Design Engineering','Andong National University, South Korea'],
['2019','B.Sc. in Mechanical Engineering','Bangladesh University of Engineering and Technology']],
Honors:[
['2026','First Place, Research Showcase Video','University of Louisiana at Lafayette'],
['2026','State and Regional Finalist','Three Minute Thesis'],
['2025','Champion and People’s Choice Award','UL Lafayette Three Minute Thesis'],
['2025','Louisiana Sustainable Development Goal Impact Award','Research grant · UL Lafayette'],
['2023','Excellent Graduate Student and Researcher','Andong National University'],
['2024 & 2025','Research Presentation Runner-Up','Engineering and Technology Week, UL Lafayette'],['2024','Research and Travel Grant and Graduate Student Association Scholarship','University of Louisiana at Lafayette'],['2022 – 2023','Bangladesh–Sweden Trust Fund Travel Grant','Graduate research travel'],['2022','Best Paper and Poster Award','Korean Society of Mechanical Engineers'],['2021 – 2022','Global Leader Scholarship and NRF research funding','Andong National University, South Korea'],['2021','Research Scholarship','Korea Ministry of Trade, Industry and Energy'],['2016 – 2018','Technical Scholarship','BUET, Bangladesh'],['2002 – 2011','Hermann Gmeiner Scholarship','Khulna, Bangladesh']]
};
function timeline(key){$('#timeline').innerHTML=career[key].map(([d,t,c])=>'<article><time>'+d+'</time><h3>'+t+'</h3><span>'+c+'</span></article>').join('')}
timeline('Roles');$$('#career button').forEach(b=>b.onclick=()=>{choose('#career',b);timeline(b.textContent)});
}
if($('#wave')){
const wave=$('#wave'),ctx=wave.getContext('2d');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
function draw(t=0){
 let w=wave.clientWidth,h=wave.clientHeight,k=Math.min(devicePixelRatio,1.6);
 if(wave.width!==Math.round(w*k)||wave.height!==Math.round(h*k)){wave.width=Math.round(w*k);wave.height=Math.round(h*k)}
 ctx.setTransform(k,0,0,k,0,0);ctx.clearRect(0,0,w,h);
 const mobile=w<736;
 let n=Math.ceil(w/11),prev=[];
 for(let j=0;j<36;j++){
   let v=j/35,pts=[];
   for(let i=mobile?-1:Math.floor(.24*n);i<=n+1;i++){
     let u=i/n,x=u*w,q=mobile?.43+u*.6:u;
     const a=12*q+v*2.4+t*.23,b=q*8.5-v*2.9-t*.18;
     let y=h*(.66+.18*Math.sin(a)+.085*Math.sin(b)+.37*(v-.5)-.11*Math.cos(q*7+v*2));
     pts.push([x,y])
   }
   ctx.lineWidth=.7;ctx.strokeStyle='rgba(47,211,218,'+(.12+.23*Math.sin(v*Math.PI))+')';
   ctx.beginPath();pts.forEach(([x,y],i)=>{if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)});ctx.stroke();
   ctx.beginPath();
   pts.forEach(([x,y],i)=>{if(j){ctx.moveTo(x,y);ctx.lineTo(...prev[i]);if(i&&j%2===0)ctx.lineTo(...pts[i-1])}});
   ctx.strokeStyle='rgba(71,205,254,.11)';ctx.stroke();
   ctx.fillStyle='rgba(99,234,250,'+(.32+.48*Math.sin(Math.PI*v))+')';ctx.beginPath();
   pts.forEach(([x,y],i)=>{let r=((i*13+7*j)%43===0)?1.8:.86;ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,Math.PI*2)});ctx.fill();prev=pts
 }
 for(let i=1;i<45;i++){
   let x=((i*97)%151)/151*w,y=h*((i*43)%83)/83+Math.sin(t*.4+i)*6,r=i%5==0?1.9:.86;
   ctx.fillStyle='rgba(104,217,255,'+(.34+.25*Math.sin(i+t*.36))+')';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()
 }
}
let timer;
function animate(){clearInterval(timer);draw();if(!reduce.matches&&!document.hidden)timer=setInterval(()=>{if(wave.getBoundingClientRect().bottom>0&&!modal.open)draw(performance.now()/1000)},66)}
window.addEventListener('resize',animate);document.addEventListener('visibilitychange',animate);reduce.addEventListener('change',animate);animate();
}
if($('#records')){
const eventYear=$('#eventYear'),eventType=$('#type'),eventSearch=$('#eventSearch'),expandEvents=$('#expandEvents');
[...new Set(events.map(e=>e[0]))].forEach(y=>eventYear.add(new Option(y,y)));
function eventPhoto(i){
 const [date,kind,title,venue,city,who,award,pic]=events[i];
 openPanel('<h2 id="mtitle">'+venue+' · '+date+'</h2><img class="media" src="assets/'+pic+'.webp" alt="'+title+'"><p>'+title+'</p>',true);
}
$$('[data-event]').forEach(b=>b.onclick=()=>eventPhoto(+b.dataset.event));
let limit=6;
function showEvents(){
 const key=eventSearch.value.trim().toLowerCase(),filter=eventType.value;
 const matches=events.filter(e=>(!eventYear.value||e[0]==eventYear.value)&&(!filter||e[1]===filter)&&(!key||e.join(' ').toLowerCase().includes(key)));
 const visible=matches.slice(0,limit);
 $('#eventTotal').textContent='Showing '+visible.length+' of '+matches.length+' '+(matches.length===1?'entry':'entries');
 $('.reset').hidden=!(filter||key||eventYear.value);
 $('#records').innerHTML=visible.map(e=>{
 const [year,kind,name,venue,place,byline,prize,image]=e;
 return '<article class="event"><div><time>'+year+'</time><span class="format">'+(kind==='Session'?'Poster match':kind)+'</span></div><div><h3>'+name+'</h3>'+(byline?'<p>'+byline.replace('A. Istiak','<b>A. Istiak</b>')+'</p>':'')+'<p class="venue">'+venue+(place?' · '+place:'')+'</p>'+(prize?'<strong>'+prize+'</strong>':'')+'</div>'+(image?'<button data-photo="'+events.indexOf(e)+'" aria-label="View photo from '+venue+' '+year+'">View photo</button>':'')+'</article>';
 }).join('')||'<p>No matching entries. Try another topic, year or format.</p>';
 $$('[data-photo]').forEach(b=>b.onclick=()=>eventPhoto(+b.dataset.photo));
 expandEvents.hidden=matches.length<=6;
 expandEvents.textContent=matches.length>limit?'Show more entries':'Show fewer entries';
 expandEvents.onclick=()=>{
   if(matches.length>limit){limit+=8;showEvents()}
   else{limit=6;showEvents();$('.tools').scrollIntoView()}
 };
}
$('.reset').onclick=()=>{eventYear.value=eventType.value=eventSearch.value='';limit=6;showEvents();eventSearch.focus()};
eventSearch.oninput=eventType.onchange=eventYear.onchange=()=>{limit=6;showEvents()};
showEvents();
}
const films={examples:['Finite element simulations','Five examples from the deal.II library, visualized in ParaView. Steps 4, 5, 38, 69 and 70 show how the computational geometry and the solution change across examples.'],spinning:['Melt spinning','A robotic arm feeds polymer to an extruder while a motor rotates the collecting mandrel.'],winding:['Filament winding','The motor drives a mandrel while a guide lays the fiber along its length.']};
$$('[data-film]').forEach(b=>b.onclick=()=>{
 const f=b.dataset.film,[title,caption]=films[f];
 openPanel('<h2 id="mtitle">'+title+'</h2><video controls autoplay muted playsinline class="media" aria-label="'+title+'" src="assets/'+f+'.mp4"></video><p>'+caption+'</p>',true);
});
function anchorDetails(){
 const item=document.getElementById(location.hash.slice(1));
 if(item?.tagName==='DETAILS'){item.open=true;item.scrollIntoView()}
 if($('#career')&&(location.hash==='#education'||location.hash==='#honors')){
   $$('#career button')[location.hash==='#education'?1:2].click();
   $('#career').scrollIntoView();
 }
}
window.addEventListener('hashchange',anchorDetails);anchorDetails();
