{
const C=CONTENT,$=i=>document.getElementById(i),stage=$('stage'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,m=>`&#${m.charCodeAt()};`),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const COLOURS=[['Orange','#ff5a1f','#1d1d1a','#ffd77a'],['Blue','#1f6bff','#fff'],['Yellow','#ffd91a','#1d1d1a'],['Green','#14b850','#1d1d1a']];

/* ---------- state ---------- */
let S={i:0,col:0,pick:{}},mute=false,run=0,W=800,busy=false;const H=400;
try{const o=JSON.parse(localStorage.getItem('two-dots'));if(o&&o.pick&&o.i>=0)S=o}catch{}
const save=()=>{try{localStorage.setItem('two-dots',JSON.stringify(S))}catch{}};
const steps=()=>['pick','meet','date',S.pick.date||'coffee','rain','official','trip','friday',S.pick.friday=='cook'&&'cook','noodle','pile','hold','end'].filter(Boolean);
const paint=()=>{const s=document.documentElement.style,k=COLOURS[S.col]||COLOURS[0];s.setProperty('--you',k[1]);s.setProperty('--eye',k[2]);k[3]?s.setProperty('--tint',k[3]):s.removeProperty('--tint')};

/* ---------- small tools ---------- */
let ac;const blip=(f=440,d=.14)=>{if(mute)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(f,ac.currentTime);o.frequency.exponentialRampToValueAtTime(f*1.25,ac.currentTime+d);g.gain.setValueAtTime(.12,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch{}};
const tune=()=>[523,659,784].forEach((f,i)=>setTimeout(()=>blip(f,.22),i*90));
const say=t=>{$('say').textContent=t};
const loop=fn=>{const me=run;let last=performance.now();const f=n=>{if(me!=run)return;fn(Math.min(.05,(n-last)/1000),n/1000);last=n;requestAnimationFrame(f)};requestAnimationFrame(f)};
const NS='http://www.w3.org/2000/svg';let root;
const board=()=>{stage.innerHTML='';root=document.createElementNS(NS,'svg');W=H*stage.clientWidth/Math.max(1,stage.clientHeight);root.setAttribute('viewBox',`0 0 ${W} ${H}`);stage.append(root);return root};
const add=(html,to=root)=>{const g=document.createElementNS(NS,'g');g.innerHTML=html;to.append(g);return g};
const at=e=>{const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(root.getScreenCTM().inverse());return[q.x,q.y]};
// Cut-out heads. A real photo in CONTENT.faces replaces the drawing.
const RING='M-38 8C-46-30-14-52 14-45S52-10 43 17 10 52-15 45-44 26-35-8';
const HEAD=who=>{const f=C.faces&&C.faces[who],ring=`<path d="${RING}" fill="none" stroke="${who=='you'?'var(--you)':'var(--ink)'}" stroke-width="5.5" stroke-linecap="round"/>`;
  if(f)return`<circle cx="2" cy="4" r="41" fill="#0002"/><circle r="41" fill="#fff"/><clipPath id="f-${who}"><circle r="37"/></clipPath><image href="${esc(f)}" x="-37" y="-37" width="74" height="74" preserveAspectRatio="xMidYMid slice" clip-path="url(#f-${who})"/>${ring}<g class="eyes"></g>`;
  const eyes='<g class="eyes"><ellipse class="eye" cx="-9" cy="5" rx="3.4" ry="4.6"/><ellipse class="eye" cx="9" cy="5" rx="3.4" ry="4.6"/></g><path d="M-8 18q8 8 16 0" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>';
  return who=='you'?`<path d="M-34 38Q-38-36 0-36T34 38z" fill="#0002" stroke="#0002" stroke-width="5" stroke-linejoin="round" transform="translate(2 3)"/><path d="M-34 38Q-38-36 0-36T34 38z" fill="var(--ink)" stroke="#fff" stroke-width="12" stroke-linejoin="round" paint-order="stroke"/><ellipse cy="5" rx="22" ry="26" fill="#d6d6d0"/><path d="M-24 6q-2-35 24-35T24 6Q8-1 0-15-8-1-24 6z" fill="var(--ink)"/>${eyes}${ring}`
  :`<circle cx="2" cy="4" r="41" fill="#0002"/><circle r="41" fill="#fff"/><circle cx="-26" cy="7" r="6" fill="#bdbdb6"/><circle cx="26" cy="7" r="6" fill="#bdbdb6"/><ellipse cy="5" rx="26" ry="28" fill="#d6d6d0"/><path d="M-29 3q-4-37 28-37T29 3l-6-12q-20 4-31-6-5 11-14 10z" fill="var(--ink)"/>${eyes}${ring}`};
const dot=(who,x,y,r=36,to)=>{const g=add(`<g class="${who}"><circle class="${who}-f" r="${r}" fill="transparent"/><g transform="scale(${r/36})">${HEAD(who)}</g></g>`,to),eyes=g.querySelector('.eyes');
  const o={g,x,y,r,s:1,put(nx=o.x,ny=o.y,s=o.s){o.x=nx;o.y=ny;o.s=s;g.setAttribute('transform',`translate(${nx} ${ny}) scale(${s})`);return o},look(tx,ty){const a=Math.atan2(ty-o.y,tx-o.x);eyes.setAttribute('transform',`translate(${Math.cos(a)*5} ${Math.sin(a)*4})`);return o}};return o.put()};
const name=(el,label,cls)=>{el.classList.add(cls);el.setAttribute('tabindex',0);el.setAttribute('role','button');el.setAttribute('aria-label',label)};
// Drag with a finger, a mouse or the arrow keys
const drag=(el,label,get,move,end=()=>{})=>{name(el,label+'. Use the arrow keys to move.','grab');let off=null;
  el.addEventListener('pointerdown',e=>{const[x,y]=at(e),[a,b]=get();off=[a-x,b-y];try{el.setPointerCapture(e.pointerId)}catch{}blip(330,.06);e.preventDefault()});
  el.addEventListener('pointermove',e=>{if(off){const[x,y]=at(e);move(x+off[0],y+off[1])}});
  const up=()=>{if(off){off=null;end()}};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  el.addEventListener('keydown',e=>{const k={ArrowLeft:[-22,0],ArrowRight:[22,0],ArrowUp:[0,-22],ArrowDown:[0,22]}[e.key];if(k){e.preventDefault();const[a,b]=get();move(a+k[0],b+k[1]);end(true)}})};
const press=(el,label,down,up=()=>{})=>{name(el,label,'press');let on=false;const d=e=>{if(!on){on=true;down(e)}},u=()=>{if(on){on=false;up()}};
  el.addEventListener('pointerdown',e=>{try{el.setPointerCapture(e.pointerId)}catch{}e.preventDefault();d(e)});el.addEventListener('pointerup',u);el.addEventListener('pointercancel',u);
  el.addEventListener('keydown',e=>{if(e.key==' '||e.key=='Enter'){e.preventDefault();if(!e.repeat)d(e)}});el.addEventListener('keyup',u);el.addEventListener('blur',u)};
const win=(text,label)=>{say(text);tune();const b=$('go');b.textContent=label;b.hidden=false;b.onclick=()=>go(S.i+1)};
const confetti=(x,y)=>{if(calm)return;for(let i=0;i<14;i++){const a=i/14*6.28,g=add(`<circle r="${4+i%3*2}" fill="${i%2?'var(--you)':'var(--ink)'}"/>`);g.animate([{transform:`translate(${x}px,${y}px)`},{transform:`translate(${x+Math.cos(a)*110}px,${y+Math.sin(a)*110}px) scale(0)`}],{duration:750,easing:'cubic-bezier(.1,.8,.4,1)'}).onfinish=()=>g.remove()}};

/* ---------- moving between chapters ---------- */
const flood=async fn=>{if(busy)return;busy=true;const f=$('flood');f.hidden=false;const o=(a,b,m,e)=>{f.animate([{transform:`translateY(${a}) rotate(-3deg)`},{transform:`translateY(${b}) rotate(-3deg)`}],{duration:m,easing:e,fill:'forwards'});return new Promise(r=>setTimeout(r,m))};
  try{if(!calm)await o('125%','0%',380,'cubic-bezier(.3,0,.2,1)');fn()}finally{busy=false}
  if(!calm)await o('0%','-125%',420,'cubic-bezier(.6,0,.8,.6)');if(!busy)f.hidden=true};
const go=i=>flood(()=>{S.i=clamp(i,0,steps().length-1);save();show()});
const show=()=>{run++;paint();const all=steps();S.i=clamp(S.i,0,all.length-1);const k=all[S.i],end=k=='end';
  $('go').hidden=true;$('game').hidden=end;$('end').hidden=!end;$('draft').hidden=!C.draft||k!='pick';
  $('line').style.setProperty('--p',S.i/(all.length-1));$('line').setAttribute('aria-label',`Chapter ${S.i+1} of ${all.length}`);
  $('back').disabled=!S.i;$('skip').hidden=end||k=='pick';scrollTo(0,0);$('title').textContent=end?'':C[k].title;$('when').textContent=C[k]&&C[k].when||'';$('when').hidden=end||!C[k].when;if(!end)say(C[k].say);scraps(end?[]:C.scraps[k]||[]);SCENE[k](C[k])};
// Loose paper on the desk
const slide=e=>{let q=null;e.addEventListener('pointerdown',v=>{q=[v.clientX-(e.dx||0),v.clientY-(e.dy||0)];e.setPointerCapture(v.pointerId);e.classList.add('up');v.preventDefault()});e.addEventListener('pointermove',v=>{if(q){e.dx=v.clientX-q[0];e.dy=v.clientY-q[1];e.style.translate=`${e.dx}px ${e.dy}px`}});const u=()=>{q=null;e.classList.remove('up')};e.addEventListener('pointerup',u);e.addEventListener('pointercancel',u)};
const print=(o,i)=>`<i class="tape"></i>${pic(o)}<span>${esc(when(i))}</span>`;
const scraps=list=>{$('scraps').innerHTML='';list.forEach(([kind,v,x,y,r])=>{const e=document.createElement('div');e.className='scrap '+kind;e.style.cssText=`left:${x}%;top:${y}%;rotate:${r}deg`;e.innerHTML=kind=='photo'?print(C.months[v],v):esc(v);slide(e);$('scraps').append(e)})};
const choose=(key,options)=>{stage.innerHTML='<div class="choose">'+options.map((o,i)=>`<button data-i="${i}"><i class="tape"></i>${ICON[o.id]}<span>${esc(o.label)}</span></button>`).join('')+'</div>';
  stage.firstChild.onclick=e=>{const b=e.target.closest('button');if(!b||busy)return;S.pick[key]=options[b.dataset.i].id;blip(600);go(S.i+1)}};

/* ---------- chapters ---------- */
const SCENE={
pick(){stage.innerHTML='<div class="picks">'+COLOURS.map((k,i)=>`<button data-i="${i}" style="--c:${k[1]};--t:${[-7,4,-3,8][i]}deg"><svg viewBox="0 0 80 230" aria-hidden="true"><path d="M31 8 50 2v30H31z" fill="${k[1]}"/><path d="M27 30h27l8 34H19z" fill="#1d1d1a"/><rect x="14" y="62" width="53" height="150" rx="5" fill="#fff"/><rect x="14" y="84" width="53" height="96" fill="${k[1]}"/><rect x="14" y="204" width="53" height="22" rx="5" fill="${k[1]}"/><rect x="56" y="62" width="11" height="164" fill="#0002"/></svg><span>${k[0]}</span></button>`).join('')+'</div>';
  stage.firstChild.onclick=e=>{const b=e.target.closest('button');if(!b||busy)return;S={i:0,col:+b.dataset.i,pick:{}};paint();tune();go(1)}},

meet(t){board();const me=dot('me',W-64,200),you=dot('you',60,200),far=me.x-you.x,txt=add(`<text text-anchor="middle"></text>`).firstChild;let over=false;
  const near=()=>1-clamp((Math.hypot(me.x-you.x,me.y-you.y)-74)/(far-74),0,1);
  drag(you.g,'You',()=>[you.x,you.y],(x,y)=>{if(over)return;you.put(clamp(x,36,W-36),clamp(y,40,H-40));
    if(near()>.96){over=true;you.put(me.x-73,me.y);txt.textContent=t.hi;confetti(me.x-36,me.y);win(t.done,t.next)}});
  loop((d,n)=>{const k=near();me.look(you.x,you.y);you.look(me.x,me.y);if(over){you.put(me.x-73,200-Math.abs(Math.sin(n*5))*16);me.put(me.x,200-Math.abs(Math.sin(n*5+1))*16)}else{me.g.setAttribute('transform',`translate(${me.x+Math.sin(n*50)*k*4} ${me.y})`);txt.textContent=t.thoughts[Math.min(t.thoughts.length-1,Math.floor(k*t.thoughts.length))]}
    txt.setAttribute('x',me.x-6);txt.setAttribute('y',me.y-56)})},

date(t){choose('date',t.options)},
friday(t){choose('friday',t.options)},

coffee(t){board();const x=W/2;let lv=0,on=false,over=false;
  add(`<clipPath id="cup"><path d="M${x-80} 130h160v110q0 80-80 80t-80-80z"/></clipPath>`);
  const drip=add(`<rect x="${x-6}" y="0" width="12" height="320" rx="6" fill="var(--you)" clip-path="url(#none)"/>`);drip.style.display='none';
  const g=add(`<g><path d="M${x+78} 160q62-4 54 48t-70 46" fill="none" stroke="var(--ink)" stroke-width="14"/><path d="M${x-80} 130h160v110q0 80-80 80t-80-80z" fill="var(--soft)"/><g clip-path="url(#cup)"><rect id="lv" x="${x-80}" width="160" height="200" y="330" fill="var(--you)"/></g><path d="M${x-80} 130h160v110q0 80-80 80t-80-80z" fill="none" stroke="var(--ink)" stroke-width="8"/><path d="M${x-80} 166h160" stroke="var(--ink)" stroke-width="4" stroke-dasharray="10 9"/></g>`);
  const me=dot('me',x-98,352,32),you=dot('you',x+98,352,32);
  const pad=add(`<rect width="${W}" height="${H}" fill="transparent"/>`),fin=s=>{over=true;on=false;drip.style.display='none';confetti(x,120);win(s,t.next)};
  press(pad,'Press and hold to pour',()=>{if(!over){on=true;drip.style.display=''}},()=>{if(over)return;on=false;drip.style.display='none';lv>.7?fin(t.done):say(t.more)});
  loop((d,n)=>{if(on){lv+=d*.36;if(Math.random()<.2)blip(200+lv*400,.05);if(lv>1.04)fin(t.spill)}g.querySelector('#lv').setAttribute('y',320-lv*190+(on?Math.sin(n*30)*1.5:0));const ly=320-lv*190;me.look(x,ly);you.look(x,ly);if(over)[me,you].forEach((o,i)=>o.put(o.x,352-Math.abs(Math.sin(n*4+i))*12))})},

film(t){board();let x=W/2,n=0,caught=0,wait=0,over=false,bits=[];
  add(`<rect x="${W/2-120}" y="0" width="240" height="96" rx="8" fill="var(--ink)"/><path d="M${W/2-12} 28v40l36-20z" fill="#fff"/>`);
  const layer=add(''),b=add(`<g></g><path d="M-58 0H58L44 76H-44z" fill="var(--you)" stroke="#fff" stroke-width="12" stroke-linejoin="round" paint-order="stroke"/><path d="M-20 0-15 76M20 0 15 76" stroke="var(--bg)" stroke-width="8"/><rect x="-24" y="16" width="48" height="42" rx="21" fill="var(--bg)"/><text y="44" text-anchor="middle" class="n">0</text>`),num=b.querySelector('text');
  const me=dot('me',-34,-20,24,b.firstElementChild),you=dot('you',34,-20,24,b.firstElementChild),put=()=>b.setAttribute('transform',`translate(${x} 312)`);put();
  drag(b,'Popcorn bucket',()=>[x,312],a=>{x=clamp(a,62,W-62);put()});
  loop((d,s)=>{if(over)return;wait-=d;if(wait<0){wait=.5;const w=Math.min(W/2-30,300),g=add(`<g stroke="var(--ink)" stroke-width="5"><circle r="9"/><circle cx="9" cy="-6" r="8"/><circle cx="-7" cy="-8" r="7"/></g><g fill="#fff"><circle r="9"/><circle cx="9" cy="-6" r="8"/><circle cx="-7" cy="-8" r="7"/></g>`,layer);bits.push({g,x:W/2+(Math.random()*2-1)*w,y:-20,v:120+Math.random()*70})}
    let low=null;bits=bits.filter(p=>{p.y+=p.v*d;p.g.setAttribute('transform',`translate(${p.x} ${p.y}) rotate(${p.y})`);
      if(p.y>285&&p.y<330&&Math.abs(p.x-x)<62){p.g.remove();n++;caught++;blip(500+n*40,.08);if(caught==6){n--;say(t.steal)}num.textContent=n;return false}
      if(p.y>H+20){p.g.remove();return false}if(!low||p.y>low.y)low=p;return true});
    if(low)[me,you].forEach(o=>{const a=Math.atan2(low.y-292,low.x-x);o.g.querySelector('.eyes').setAttribute('transform',`translate(${Math.cos(a)*5} ${Math.sin(a)*4})`)});
    if(n>=10){over=true;confetti(x,280);win(t.done,t.next)}})},

walk(t){board();const tx=W*.6,ty=130,x0=66,y0=352;let k=0,goal=0,over=false;
  const yy=u=>lerp(y0,ty,u*u*(3-2*u)),sun=add(`<circle r="30" fill="var(--you)"/>`);
  let d=`M0 ${y0}`;for(let i=0;i<=40;i++)d+=`L${lerp(x0,tx,i/40)} ${yy(i/40)}`;for(let i=40;i>=0;i--)d+=`L${lerp(W+20,tx,i/40)} ${lerp(330,ty,(i/40)**2*(3-2*i/40))}`;
  add(`<path d="${d}V${H+60}H-40V${y0}z" fill="var(--soft)"/>`);
  const g=add('<rect x="-64" y="-70" width="128" height="88" fill="transparent"/>'),me=dot('me',-28,-26,25,g),you=dot('you',28,-26,25,g),txt=add('<text text-anchor="middle"></text>').firstChild;me.look(99,-26);you.look(999,-26);
  drag(g,'The two of us',()=>[lerp(x0,tx,k),yy(k)],x=>{goal=clamp((x-x0)/(tx-x0),0,1)},key=>{if(!key)goal=k});
  loop((dt,n)=>{if(!over){const v=clamp(goal-k,-.5*dt,.26*dt);k+=v;if(k>.985){over=true;k=1;txt.textContent='';confetti(tx,ty-30);win(t.done,t.next)}else txt.textContent=t.thoughts[Math.floor(k*t.thoughts.length)]}
    const hop=over||goal-k>.01?Math.abs(Math.sin(n*9))*7:0,px=lerp(x0,tx,k),py=yy(k);g.setAttribute('transform',`translate(${px} ${py-hop})`);txt.setAttribute('x',clamp(px,70,W-70));txt.setAttribute('y',py-70);sun.setAttribute('transform',`translate(${W*.84} ${lerp(330,60,k)})`)})},

rain(t){board();let x=W*.25,y=190,dry=0,over=false;const top='M-92 0Q-86-74 0-74T92 0Q76-13 61 0 46-13 31 0 15-13 0 0-15-13-31 0-46-13-61 0-76-13-92 0z';
  const drops=Array.from({length:Math.round(W/11)},()=>({x:Math.random()*W,y:Math.random()*H,v:380+Math.random()*180})),rn=add('<path fill="none" stroke="#8a8a84" stroke-width="3" stroke-linecap="round"/>').firstChild;
  const me=dot('me',W/2-60,344),you=dot('you',W/2+60,344),u=add(`<path d="${top}" fill="#fff" stroke="#fff" stroke-width="17" stroke-linejoin="round"/><clipPath id="dry"><rect x="-95" width="190" height="84" y="4"/></clipPath><path d="M0-80V96q0 16 15 16t15-14" fill="none" stroke="var(--ink)" stroke-width="7" stroke-linecap="round"/><path d="${top}" fill="var(--soft)"/><path d="${top}" fill="var(--you)" clip-path="url(#dry)"/><path d="${top}" fill="none" stroke="var(--ink)" stroke-width="5" stroke-linejoin="round"/>`),fill=u.querySelector('clipPath rect');
  drag(u,'Umbrella',()=>[x,y],(a,b)=>{x=clamp(a,40,W-40);y=clamp(b,130,220)});
  loop((d,n)=>{const c=W/2+Math.sin(n*.75)*Math.min(W/2-100,230),gap=lerp(56,37,dry),cov=o=>Math.abs(o.x-x)<78,wet=[me,you].map(o=>!cov(o));
    if(over)x=lerp(x,c,.12);else{dry=clamp(dry+(wet[0]||wet[1]?-.12:.23)*d,0,1);if(dry>=1){over=true;confetti(x,y);win(t.done,t.next)}}
    fill.setAttribute('y',4-dry*82);u.setAttribute('transform',`translate(${x} ${y})`);
    [me,you].forEach((o,i)=>{o.put(c+(i?gap:-gap)+(wet[i]&&!over?Math.sin(n*60)*2.5:0),344-Math.abs(Math.sin(n*5+i))*6).look(x,y)});
    let s='';for(const p of drops){p.y+=p.v*d;const hit=Math.abs(p.x-x)<90&&p.y>y-70+Math.abs(p.x-x)*.5&&p.y<y+30;if(p.y>H+40||hit){p.y=-20-Math.random()*60;p.x=Math.random()*W}s+=`M${p.x} ${p.y}v14`}rn.setAttribute('d',s)})},

official(t){board();const me=dot('me',W/2-46,350,34),you=dot('you',W/2+46,350,34),n=document.createElement('div');let tries=0,over=false;n.className='ask';
  n.innerHTML=`<i class="tape"></i><p>${esc(t.q)}</p><div><button id="yes"><i></i><span>${esc(t.yes)}</span></button><button id="no"><i></i><span>${esc(t.no[0])}</span></button></div>`;stage.append(n);const no=n.querySelector('#no'),last=t.no.length-1;
  const yes=b=>{if(over)return;over=true;b.classList.add('ticked');confetti(W/2,330);win(t.done,t.next)};
  const dodge=()=>{if(over||tries>=last)return;tries++;no.style.translate=tries==last?'0 0':[[-60,-92],[34,46],[-150,56],[10,-60]][(tries-1)%4].map(v=>v+'px').join(' ');no.lastChild.textContent=t.no[tries];blip(240-tries*20,.1)};
  let seen=0;no.onpointerenter=e=>{if(e.pointerType=='mouse'){seen=performance.now();dodge()}};no.onclick=()=>{if(performance.now()-seen<350)return;tries>=last?yes(no):dodge()};n.querySelector('#yes').onclick=e=>yes(e.currentTarget);
  loop((d,s)=>{me.look(W/2,0);you.look(W/2,0);if(over)[me,you].forEach((o,i)=>o.put(o.x,350-Math.abs(Math.sin(s*5+i))*16));else me.put(W/2-46+Math.sin(s*45)*(1+tries),350)})},

trip(t){board();const pl=t.places.map(p=>({...p,X:clamp(p.x*W,46,W-46)}));let k=1,over=false,pts=[[pl[0].X,pl[0].y]];
  add(`<g transform="rotate(-.6 ${W/2} 200)"><rect x="8" y="36" width="${W-8}" height="356" fill="#0001"/><rect x="4" y="30" width="${W-8}" height="358" fill="#fff"/>${[.25,.5,.75].map(f=>`<path d="M${W*f} 30v358" stroke="var(--soft)" stroke-width="2"/>`).join('')}<path d="M4 209h${W-8}" stroke="var(--soft)" stroke-width="2"/></g>`);
  const line=add('<path fill="none" stroke="var(--you)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>').firstChild,
  marks=pl.map((p,i)=>add(`<circle cx="${p.X}" cy="${p.y}" r="15" fill="${i?'var(--soft)':'var(--ink)'}"/><text x="${p.X}" y="${p.y+58}" text-anchor="middle">${esc(p.name)}</text>`)),lit=()=>marks.forEach((m,i)=>{m.firstChild.classList.toggle('pulse',i==k);m.firstChild.setAttribute('fill',i<=k?'var(--ink)':'var(--soft)')});lit();
  const me=dot('me',pl[0].X,pl[0].y,24),you=dot('you',pl[0].X,pl[0].y,28);
  drag(you.g,'You',()=>[you.x,you.y],(a,b)=>{if(over)return;you.put(clamp(a,28,W-28),clamp(b,28,H-28));const l=pts[pts.length-1];if(Math.hypot(you.x-l[0],you.y-l[1])>7){pts.push([you.x,you.y]);line.setAttribute('d','M'+pts.map(q=>q.map(Math.round).join(' ')).join('L'))}
    const p=pl[k];if(Math.hypot(you.x-p.X,you.y-p.y)<36){blip(500+k*90,.2);confetti(p.X,p.y);k++;if(k==pl.length){over=true;lit();win(t.done,t.next)}else{say(p.note);lit()}}});
  let f=0;loop((d,n)=>{const lag=Math.max(0,pts.length-9);f=Math.min(lag,f+d*70);const q=pts[Math.floor(f)];me.put(lerp(me.x,q[0],.2),lerp(me.y,q[1],.2)).look(you.x,you.y);const p=pl[Math.min(k,pl.length-1)];you.look(p.X,p.y);if(over)you.put(you.x,you.y,1+Math.sin(n*8)*.06)})},

cook(t){board();const x=W/2;let left=7,back=2;add(`<path d="M${x-125} 268h250q-4 80-125 80t-125-80z" fill="var(--ink)"/><path d="M${x+110} 286H${Math.min(W+30,x+260)}" stroke="var(--ink)" stroke-width="20" stroke-linecap="round"/>`);
  const me=dot('me',Math.max(34,x-190),120,30),fs=[];
  const mk=(i)=>{const fx=x-102+i*34,fy=266-(i%2)*34,g=add(`<g><path d="M0 0q-44-8-24-52 4 14 12 14-6-34 18-56 0 30 18 44 18 42-24 50z" fill="var(--you)"/><path d="M0-4q-18-6-6-26 12 6 14 14 2 10-8 12z" fill="var(--bg)"/></g>`),o={g,fx,fy,p:i};fs.push(o);
    press(g,'Flame, tap to put out',()=>{if(o.out)return;o.out=true;left--;blip(180,.1);g.remove();if(back&&left<4){back--;left++;say(t.again);mk(i)}else if(!left){confetti(x,250);win(t.done,t.next)}})};
  for(let i=0;i<7;i++)mk(i);loop((d,n)=>{fs.forEach(o=>o.g.setAttribute('transform',`translate(${o.fx} ${o.fy}) scale(${1+Math.sin(n*11+o.p)*.07} ${1+Math.sin(n*9+o.p*2)*.13})`));me.put(me.x+(left?Math.sin(n*40)*.8:0)).look(x,220)})},

noodle(t){board();const full=W-128;let gap=full,shown=full,over=false;const ndl=add('<path fill="none" stroke="var(--ink)" stroke-width="15" stroke-linecap="round"/><path fill="none" stroke="var(--tint)" stroke-width="9" stroke-linecap="round"/>'),me=dot('me',64,200,40),you=dot('you',W-64,200,40);
  const pad=add(`<rect width="${W}" height="${H}" fill="transparent"/>`);
  press(pad,'Slurp',()=>{if(over)return;gap-=(full-80)/13;blip(300+(1-gap/full)*500,.12);if(gap<=80){gap=80;over=true;confetti(W/2,190);const h=add(`<path d="M0 0c-34-22-34-50-16-50 9 0 14 6 16 12 2-6 7-12 16-12 18 0 18 28-16 50z" fill="var(--you)"/>`);h.setAttribute('transform',`translate(${W/2} 128)`);win(t.done,t.next)}});
  loop((d,n)=>{if(!over)gap=Math.min(full,gap+d*full*.022);shown=lerp(shown,gap,.2);const a=W/2-shown/2,b=W/2+shown/2;me.put(a,200,1+(shown-gap)/full*1.2).look(b,200);you.put(b,200,1+(shown-gap)/full*1.2).look(a,200);
    const slack=26*(shown/full);let p='';for(let i=0;i<=40;i++){const u=i/40;p+=`${i?'L':'M'}${lerp(a+20,b-20,u)} ${208+Math.sin(u*Math.PI)*slack*1.8+Math.sin(u*22+n*6)*slack*.4*Math.sin(u*Math.PI)}`}for(const q of ndl.children)q.setAttribute('d',p)})},

pile(t){board();const env=document.createElement('div');env.className='env';env.innerHTML=`<svg viewBox="0 0 300 190" aria-hidden="true"><rect width="300" height="190" rx="10" fill="var(--you)"/><path d="M4 6 150 112 296 6" fill="none" stroke="#161616" stroke-width="6" stroke-linejoin="round"/></svg>`;stage.append(env);
  const cards=C.months.map((o,i)=>{const e=document.createElement('div');e.className='card';e.innerHTML='<i class="tape"></i>'+pic(o)+`<b>${esc(o.title)}</b><span>${when(i)}. ${esc(o.note)}</span>`;return e});
  [...cards].reverse().forEach(e=>stage.append(e));let k=0;const pose=(e,i,x=0,yy=0)=>e.style.transform=`translate(calc(-50% + ${x}px),calc(-50% + ${yy}px)) rotate(${(i%2?1:-1)*(1.5+i%3)+x*.05}deg)`;
  const arm=()=>{cards.forEach((c,i)=>c.inert=i!=k);const e=cards[k];if(!e)return win(t.done,t.next);let x=0,yy=0;const i=k,had=k>0;
    drag(e,C.months[i].title+', photo. Throw it aside',()=>[x,yy],(a,b)=>{if(k!=i)return;x=a;yy=b;pose(e,i,x,yy)},key=>{if(k!=i)return;if(key?Math.hypot(x,yy)>20:Math.hypot(x,yy)>60){const l=Math.hypot(x,yy);e.classList.add('fly');pose(e,i,x/l*700,yy/l*700);blip(400+k*45,.12);k++;setTimeout(()=>e.remove(),520);arm()}else{x=yy=0;pose(e,i)}});if(had&&document.activeElement==cards[i-1])e.focus()};
  cards.forEach((e,i)=>pose(e,i));arm()},

hold(t){board();const x=W/2,d='M0 118C-190-10-140-150-64-150-24-150 0-116 0-92 0-116 24-150 64-150 140-150 190-10 0 118z';let k=0,on=false,over=false;
  const h=add(`<path d="${d}" fill="none" stroke="var(--soft)" stroke-width="12" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="var(--you)" stroke-width="12" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="1"/>`);h.setAttribute('transform',`translate(${x} 215)`);const ln=h.lastChild,me=dot('me',x-38,200),you=dot('you',x+38,200);me.look(W,200);you.look(0,200);
  press(add(`<rect width="${W}" height="${H}" fill="transparent"/>`),'Press and hold',()=>{on=true},()=>{on=false;if(!over)say(t.slip)});
  loop((dt,n)=>{if(over)return;k=clamp(k+(on?dt/3:-dt/2),0,1);if(on&&Math.random()<.12)blip(300+k*500,.06);ln.setAttribute('stroke-dashoffset',1-k);ln.style.opacity=k?1:0;const s=on?1+Math.sin(n*(8+k*14))*.05:1;me.put(x-38,200,s);you.put(x+38,200,s);if(k>=1){over=true;tune();go(S.i+1)}})},

end(){const lab=(q,v)=>(C[q].options.find(o=>o.id==v)||C[q].options[0]).recap,[y,m,d]=C.met.split('-').map(Number),now=new Date(),since=Math.max(0,d?Math.round((Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())-Date.UTC(y,m-1,d))/864e5):(now.getFullYear()-y)*12+now.getMonth()+1-m);
  $('end').innerHTML=`<section class="letter"><div><h2>${esc(C.letterTitle)}</h2><div class="loose">${[8,12,1].filter(i=>C.months[i]).map((i,n)=>`<div class="photo" style="rotate:${[-7,5,-2][n]}deg">${print(C.months[i],i)}</div>`).join('')}</div></div><div class="page">${C.letter.map(x=>`<p>${esc(x)}</p>`).join('')}<p class="sign">${esc(C.sign)}</p></div></section>
  <section class="stats"><div><b>${since}</b><p>${d?'days':'months'} since I met you</p></div>${C.counts.map(([n,l])=>`<div><b>${esc(n)}</b><p>${esc(l)}</p></div>`).join('')}</section>
  <section><h2>The whole year</h2><div class="sheet">${C.months.map((o,i)=>`<figure class="photo" style="rotate:${[-3,2,-1,4,-4,1.5][i%6]}deg"><i class="tape"></i>${pic(o)}<figcaption><b>${esc(o.title)}</b>${when(i)}</figcaption></figure>`).join('')}<figure class="photo" style="rotate:-2deg"><i class="tape"></i><div class="blank"></div><figcaption><b>${esc(C.blank)}</b></figcaption></figure></div></section>
  <section><h2>${esc(C.next.say)}</h2><div class="asks" id="asks">${C.next.options.map((o,i)=>`<button data-i="${i}" aria-pressed="${S.pick.next===i}">${esc(o)}</button>`).join('')}</div><p class="reply" id="reply" aria-live="polite">${S.pick.next>=0?esc(C.next.reply):''}</p>
  <p class="path">In this version we ${esc(lab('date',S.pick.date))} and ${esc(lab('friday',S.pick.friday))}. There are other ways it could have gone.</p><button class="go" id="again">Play it differently</button></section>`;
  $('end').querySelectorAll('.photo').forEach(slide);
  $('asks').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.pick.next=+b.dataset.i;save();tune();$('asks').querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',q==b));$('reply').textContent=C.next.reply};
  $('again').onclick=()=>go(0)}
};
const pic=o=>o.photo?`<img src="${esc(o.photo)}" alt="${esc(o.title)}" draggable="false">`:ART[o.art]();
const when=i=>{const[y,m]=C.met.split('-').map(Number);return new Date(y,m-1+i,1).toLocaleDateString('en',{month:'long',year:'numeric'})};

$('back').onclick=()=>go(S.i-1);$('skip').onclick=()=>go(S.i+1);
$('sound').onclick=()=>{mute=!mute;$('sound').setAttribute('aria-pressed',!mute);$('sound').textContent=mute?'Sound off':'Sound on'};
let ww=innerWidth;addEventListener('resize',()=>{if(innerWidth!=ww){ww=innerWidth;if(steps()[S.i]!='end')show()}});
show();
}
