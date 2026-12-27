{
const C=CONTENT,$=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,m=>`&#${m.charCodeAt()};`);
const [y,m,d]=C.start.split('-').map(Number);
$('her').textContent=C.her;$('draft').hidden=!C.draft;
$('strip').innerHTML=['smile','silly','laugh','kiss'].map(booth).join('');
$('prints').innerHTML=C.months.map((o,i)=>`<figure class="print">${o.photo?`<img src="${esc(o.photo)}" alt="${esc(o.title)}" loading="lazy">`:ART[o.art]()}<figcaption><time>${new Date(y,m-1+i,1).toLocaleDateString('en',{month:'long',year:'numeric'})}</time><h3>${esc(o.title)}</h3><p class="hand">${esc(o.note)}</p></figcaption></figure>`).join('');
const now=new Date();
$('days').textContent=Math.max(0,Math.round((Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())-Date.UTC(y,m-1,d))/864e5));
const top=Math.max(...C.counts.map(a=>a[1]));
$('bars').innerHTML=C.counts.map(([n,v])=>`<div><span>${esc(n)}</span><span><i style="width:${v/top*100}%"></i></span><b>${+v}</b></div>`).join('');
const pts=C.places;let path=`M${pts[0].x} ${pts[0].y}`;
for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],h=(a.x+b.x)/2;path+=`C${h} ${a.y} ${h} ${b.y} ${b.x} ${b.y}`}
$('map').innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M52 0Q60 22 76 40T100 48V0z" fill="#f58aa3"/><path d="M0 100V88q30-14 56-4t44-2v18z" fill="#ffdf6b"/><path d="${path}" fill="none" stroke="#c4183a" stroke-width="4" stroke-dasharray="10 9" vector-effect="non-scaling-stroke"/></svg>`+pts.map((q,i)=>`<button style="left:${q.x}%;top:${q.y}%" data-i="${i}">${esc(q.name)}</button>`).join('');
const pick=i=>{$('place').textContent=pts[i].note;$('map').querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',j==i))};
$('map').onclick=e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.i)};pick(0);
$('favs').innerHTML=C.favourites.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
$('cassette').innerHTML=CASSETTE;
$('songs').innerHTML=C.songs.map(([a,b])=>`<li><b>${esc(a)}</b>${esc(b)}</li>`).join('');
$('quiz').innerHTML=C.quiz.map((q,i)=>`<fieldset data-q="${i}"><legend>${esc(q.q)}</legend><div class="opts">${q.a.map((a,j)=>`<button data-a="${j}">${esc(a)}</button>`).join('')}</div><p class="hand" aria-live="polite"></p></fieldset>`).join('');
$('quiz').onclick=e=>{const b=e.target.closest('button');if(!b)return;const f=b.closest('fieldset'),q=C.quiz[f.dataset.q],ok=b.dataset.a==q.right;b.className=ok?'right':'no';f.querySelector('p').textContent=ok?q.reply:'Hmm, try again.'};
$('letter').innerHTML=C.letter.map(t=>`<p>${esc(t)}</p>`).join('')+`<p>${esc(C.sign)}</p>`;
$('open').onclick=()=>{const o=$('letter').hidden;$('letter').hidden=!o;$('open').setAttribute('aria-expanded',o);$('open').querySelector('span').textContent=o?'Close the letter':'Open the letter'};
let done={};try{done=JSON.parse(localStorage.getItem('year-two'))||{}}catch{}
$('next').innerHTML=C.next.map((t,i)=>`<label><input type="checkbox" id="next-${i}" ${done[t]?'checked':''}><span>${esc(t)}</span></label>`).join('');
$('next').onchange=e=>{done[C.next[+e.target.id.slice(5)]]=e.target.checked;try{localStorage.setItem('year-two',JSON.stringify(done))}catch{}};
}
