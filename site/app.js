{
const C=CONTENT,$=i=>document.getElementById(i),stage=$('stage'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,m=>`&#${m.charCodeAt()};`),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const COLOURS=[['Orange','#ff5a1f','#1d1d1a','#ffd77a'],['Blue','#1f6bff','#fff'],['Yellow','#ffd91a','#1d1d1a'],['Green','#14b850','#1d1d1a']];

/* ---------- state ---------- */
let S={i:0,col:0,pick:{}},mute=false,run=0,W=800,busy=false;const H=400;
try{const o=JSON.parse(localStorage.getItem('two-dots'));if(o&&o.pick&&o.k)S=o}catch{}
const save=()=>{S.k=steps()[S.i];try{localStorage.setItem('two-dots',JSON.stringify(S))}catch{}};
const steps=()=>[...C.order.flatMap(k=>k=='date'?[k,S.pick.date||'coffee']:k=='friday'&&S.pick.friday=='cook'?[k,'cook']:[k]),'end'];
// Reopen at the saved chapter by name, since chapters can be added or removed
if(S.k){const at=steps().indexOf(S.k);S.i=at<0?Math.min(S.i,steps().length-1):at}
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
// Photo cut-outs with helmets on, used only on the bike: CONTENT.faces.ride
const RIDE=(C.faces&&C.faces.ride)||{};Object.values(RIDE).forEach(v=>{if(v)new Image().src=v});
const helmet=(d,who)=>{if(!RIDE[who])return null;const g=d.g.firstElementChild.lastElementChild;g.innerHTML=`<g><image href="${esc(RIDE[who])}" x="-74" y="-100" width="148" height="148"/></g>`;return g.firstChild};
// Friends: the same paper cut-outs without a marker ring
const HAIR=['M-27 2q-4-34 27-34T27 2q-10-12-27-12T-27 2z','M-27 6q-6-38 27-38T27 6q-4-16-14-18-14 6-26 2-10 4-14 16zM-9-40a10 10 0 1 1 18 0 10 10 0 1 1-18 0z','M-30-6q2-28 30-28 26 0 28 24l14 4q0 6-8 6z','M-30 8q-8-12 0-18-2-12 10-14 4-12 16-8 10-6 18 4 12 0 12 12 8 8 2 20l-8-2q2-14-6-16-18 4-30-2-8 6-6 18z','M-30 34Q-34-34 0-34T30 34H20Q26-6 10-16-12-4-20-8-22 10-20 34z'];
const friend=(i,x,y,r=27)=>{const g=add(`<g class="friend" transform="scale(${r/36})"><circle cx="2" cy="4" r="42" fill="#0002"/><circle r="42" fill="#fff"/><ellipse cy="5" rx="25" ry="28" fill="${['#cfcfc9','#bdbdb6','#dadad5','#b0b0a9','#c6c6c0'][i%5]}"/><path d="${HAIR[i%5]}" fill="${['#4a4a46','#1d1d1a','#77776f','#1d1d1a','#4a4a46'][i%5]}"/><g class="eyes"><ellipse class="eye" cx="-9" cy="6" rx="3.4" ry="4.6" style="animation-delay:-${i*.8}s"/><ellipse class="eye" cx="9" cy="6" rx="3.4" ry="4.6" style="animation-delay:-${i*.8}s"/></g><path d="${i%2?'M-8 20q8 6 16 0':'M-6 21h12'}" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/></g>`),eyes=g.querySelector('.eyes');
  const o={g,x,y,put(a,b){o.x=a;o.y=b;g.setAttribute('transform',`translate(${a} ${b})`);return o},look(a,b){const q=Math.atan2(b-o.y,a-o.x);eyes.setAttribute('transform',`translate(${Math.cos(q)*5} ${Math.sin(q)*4})`);return o}};return o.put(x,y)};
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
  $('back').disabled=!S.i;$('skip').hidden=end||k=='pick';scrollTo(0,0);$('title').textContent=end?'':C[k].title;$('when').textContent=C[k]&&C[k].when||'';$('when').hidden=end||!C[k].when;$('tag').hidden=end||!C.draft||!C[k].sample;if(!end)say(C[k].say);scraps(end?[]:C.scraps[k]||[]);SCENE[k](C[k])};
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

meet(t){board();const layer=add(''),me=dot('me',W>620?W*.7:W-58,205,36,layer),you=dot('you',48,205),far=me.x-you.x,txt=add('<text text-anchor="middle"></text>').firstChild,chat=add('<text text-anchor="middle"></text>').firstChild;let over=false,wait=0,shown=0;
  // Friends keep stepping between the two of them. Each bump sends one away.
  const total=t.friends.length,wall=t.friends.map((line,i)=>({line,i,d:friend(i,me.x-60,205,27)})),gone=[];root.append(you.g,txt.parentNode,chat.parentNode);
  const dist=()=>Math.hypot(me.x-you.x,me.y-you.y);
  drag(you.g,'You',()=>[you.x,you.y],(x,y)=>{if(over)return;x=clamp(x,36,W-36);y=clamp(y,40,H-40);
    if(wall.length){const a=Math.atan2(y-me.y,x-me.x),l=Math.hypot(x-me.x,y-me.y);if(l<128){x=clamp(me.x+Math.cos(a)*128,36,W-36);y=clamp(me.y+Math.sin(a)*128,40,H-40)}}you.put(x,y);
    if(!wall.length&&dist()<84){over=true;you.put(me.x-74,me.y);chat.textContent='';txt.textContent=t.hi;confetti(me.x-36,me.y);win(t.done,t.next)}});
  loop((d,n)=>{wait-=d;shown-=d;if(shown<0)chat.textContent='';const a=Math.atan2(you.y-me.y,you.x-me.x);
    wall.forEach((f,j)=>{const row=j%2,k=j-(wall.length-1)/2,r=70+row*34,p=k*(wall.length>3?34:44),tx=me.x+Math.cos(a)*r-Math.sin(a)*p,ty=me.y+Math.sin(a)*r+Math.cos(a)*p;f.d.put(lerp(f.d.x,clamp(tx,28,W-24),.1),lerp(f.d.y,ty,.1)-Math.abs(Math.sin(n*7+f.i))*1.2).look(you.x,you.y)});
    if(wait<0&&wall.length){const f=wall.reduce((p,q)=>Math.hypot(q.d.x-you.x,q.d.y-you.y)<Math.hypot(p.d.x-you.x,p.d.y-you.y)?q:p);if(Math.hypot(f.d.x-you.x,f.d.y-you.y)<70){wall.splice(wall.indexOf(f),1);gone.push(f);wait=.75;shown=1.5;chat.textContent=f.line;chat.setAttribute('x',me.x-90);chat.setAttribute('y',352);blip(300+gone.length*70,.12);if(!wall.length)say(t.alone)}}
    gone.forEach(f=>{f.v=(f.v||0)+900*d;f.d.put(f.d.x-90*d,f.d.y+(f.i%2?1:-1)*f.v*d)});
    me.look(you.x,you.y);you.look(me.x,me.y);const k=gone.length/total;
    if(over){you.put(me.x-74,205-Math.abs(Math.sin(n*5))*16);me.put(me.x,205-Math.abs(Math.sin(n*5+1))*16)}else{me.g.setAttribute('transform',`translate(${me.x+Math.sin(n*50)*k*4} ${me.y})`);txt.textContent=t.thoughts[Math.min(t.thoughts.length-1,Math.floor(k*t.thoughts.length))]}
    txt.setAttribute('x',me.x-14);txt.setAttribute('y',me.y-(wall.length>1?112:58))})},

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

clean(t){board();const nw=Math.min(W-28,600),nh=168,nx=W/2-nw/2,ny=8,cols=nw>450?7:5,rows=3;
  add(`<g transform="rotate(-1.2 ${W/2} 90)"><rect x="${nx+4}" y="${ny+7}" width="${nw}" height="${nh}" fill="#0002"/><rect x="${nx}" y="${ny}" width="${nw}" height="${nh}" fill="#fff"/></g>`);
  // Lay the reply out word by word, so each word shows once the prints over it are gone
  const size=nw>450?54:43,words=t.reply.split(' ').map(w=>{const e=add(`<text style="font-size:${size}px;stroke:none">${esc(w)}</text>`).firstChild;return{e,w:e.getComputedTextLength()}}),lines=[[]];let run=0;
  words.forEach(o=>{if(run+o.w>nw-50){lines.push([]);run=0}lines[lines.length-1].push(o);run+=o.w+13});
  lines.forEach((l,i)=>{let x=W/2-(l.reduce((s,o)=>s+o.w+13,-13))/2;const y=ny+nh/2+size*.3+(i-(lines.length-1)/2)*size*.98;l.forEach(o=>{o.x=x+o.w/2;o.y=y-size*.3;o.e.setAttribute('x',x);o.e.setAttribute('y',y);o.e.style.opacity=0;x+=o.w+13})});
  const layer=add(''),mark=(x,y)=>{const g=add(PAW,layer),o={g,x,y,h:1,on:false,r:Math.random()*50-25};g.setAttribute('transform',`translate(${x} ${y}) rotate(${o.r+20})`);g.style.opacity=0;return o};
  let prints=[];for(let i=0;i<cols*rows;i++){const c=i%cols,r=Math.floor(i/cols);prints.push(mark(nx+nw*(c+.5)/cols+(r%2?9:-9),ny+nh*(r+.5)/rows+(c%2?5:-5)))}
  const total=prints.length;let sx=nw>450?W/2+220:W-50,sy=nw>450?290:352,over=false,again=true,hop=0,bubble=0,clock=calm?9:0;
  const pad=add(`<rect x="${nx-10}" y="0" width="${nw+20}" height="${nh+30}" fill="transparent" class="press"/>`).firstChild,cat=add(CAT),legs=[...cat.querySelectorAll('.leg')],tail=cat.querySelector('.tail'),lids=cat.querySelector('.lids'),txt=add('<text text-anchor="middle"></text>').firstChild,
  cloth=add('<rect x="-40" y="-34" width="80" height="68" fill="transparent"/><path d="M-32-22q16-8 32 0t32 0l3 42q-17 9-34 1t-34 1z" fill="var(--you)" stroke="#fff" stroke-width="9" stroke-linejoin="round" paint-order="stroke"/><path d="M-20-12l2 26M0-11v26M20-12l-1 26" stroke="var(--eye)" stroke-width="3" opacity=".45"/>');
  const talk=s=>{txt.textContent=s;bubble=2.4};
  const move=(x,y)=>{x=clamp(x,24,W-24);y=clamp(y,16,H-20);const l=Math.hypot(x-sx,y-sy);sx=x;sy=y;if(over||clock<2.2)return;
    prints.forEach(p=>{if(Math.hypot(p.x-x,p.y-y)<44)p.h-=Math.min(.5,l/85)});const n=prints.length;prints=prints.filter(p=>{if(p.h>0)return true;p.g.remove();return false});if(prints.length<n)blip(420+(total-prints.length)*18,.07);
    if(again&&prints.length<total*.45){again=false;hop=.8;blip(180,.2);talk(t.cat[1]);setTimeout(()=>{if(over||!pad.isConnected)return;[-1,0,1].forEach(i=>{const p=mark(W/2+i*62,ny+nh/2+(i?-16:22));p.on=true;prints.push(p)})},calm?0:330)}
    else if(!prints.length&&hop<=0&&!again){over=true;confetti(W/2,90);talk(t.cat[2]);win(t.done,t.next)}};
  drag(cloth,'Cloth, rub the paw prints away',()=>[sx,sy],move);
  let rub=false;pad.addEventListener('pointerdown',e=>{rub=true;try{pad.setPointerCapture(e.pointerId)}catch{}move(...at(e));e.preventDefault()});pad.addEventListener('pointermove',e=>{if(rub)move(...at(e))});['pointerup','pointercancel'].forEach(k=>pad.addEventListener(k,()=>rub=false));
  let was=0;loop((d,n)=>{clock+=d;hop=Math.max(0,hop-d);bubble-=d;if(bubble<0)txt.textContent='';
    let x,y,walk=true,flip=1;if(clock<2.2){x=lerp(-110,W+110,clock/2.2);y=98}else if(clock<3.6){x=lerp(W+110,W/2-20,1-(1-(clock-2.2)/1.4)**2);y=304;flip=-1}else{x=W/2-20;y=322;walk=false;flip=-1}
    if(!walk&&was)talk(t.cat[0]);was=walk;
    prints.forEach(p=>{if(!p.on&&(clock>=2.2||x>p.x+10)){p.on=true}p.g.style.opacity=p.on?clamp(p.h,0,1):0});
    words.forEach(o=>{const m=prints.reduce((a,p)=>Math.abs(p.x-o.x)<o.w/2+16&&Math.abs(p.y-o.y)<44?Math.max(a,p.h):a,0);o.e.style.opacity=clock<2.2?0:clamp(1-m*1.3,0,1)});
    const j=hop?Math.sin((.8-hop)/.8*Math.PI):0;y-=j*175;legs.forEach((l,i)=>{l.style.display=walk||j?'':'none';l.setAttribute('transform',`rotate(${walk?Math.sin(n*13+i*1.7)*24:0} ${l.dataset.x} 26)`)});
    tail.setAttribute('transform',`rotate(${Math.sin(n*(walk?6:2))*(walk?9:14)} -58 14)`);lids.setAttribute('transform',`translate(0 ${walk||j||over?-5:Math.sin(n*.9)*1.5})`);
    cat.setAttribute('transform',`translate(${x} ${y+(walk?-Math.abs(Math.sin(n*13))*5:0)}) scale(${flip*1.05} ${1.05+(walk?0:Math.sin(n*2.2)*.018)})`);txt.setAttribute('x',clamp(x,120,W-120));txt.setAttribute('y',y-74);cloth.setAttribute('transform',`translate(${sx} ${sy}) rotate(${Math.sin(sx*.09)*9})`)})},

pack(t){let tick=()=>{};S.pick.extra=false;loop((d,n)=>tick(d,n));
  const words=(x,y)=>{const e=add('<text text-anchor="middle"></text>').firstChild;e.setAttribute('x',x);e.setAttribute('y',y);return e};
  const ground=()=>add(`<path d="M0 354H${W}" stroke="var(--ink)" stroke-width="5"/>`);
  // Both of you on the bike. Riders sit between the far side and the frame.
  const ride=(x,{her=true,coat=false,bag=false}={})=>{const g=add(''),o={g,x,roll:0};
    if(bag)add(`<g transform="translate(-88 -36) scale(.62)">${THING.bag}</g>`,g);
    const back=add(`<g${her?'':' style="display:none"'}><path d="M-62-6Q-60-44-44-44T-22-6z" fill="${coat?'#6f6d6b':'var(--you)'}" stroke="#fff" stroke-width="9" paint-order="stroke"/></g>`,g).firstChild;
    add('<path d="M-22-6Q-12-50 6-50T24-6z" fill="#a08f7c" stroke="#fff" stroke-width="9" paint-order="stroke"/>',g);add(BIKE,g);
    const leg=add(`<g${her?'':' style="display:none"'}><path d="M-34-8q18 4 12 32" fill="none" stroke="#d6d6d0" stroke-width="9" stroke-linecap="round"/>${coat?'<path d="M-29 16h13v10q12 2 12 10h-25z" fill="var(--ink)"/>':'<path d="M-28 22q14 0 26 14h-12l-10-6v12h-4z" fill="#e3261b"/>'}</g>`,g).firstChild;
    add('<path d="M14-38Q24-26 34-38" fill="none" stroke="#a08f7c" stroke-width="10" stroke-linecap="round"/>',g);
    o.you=dot('you',-50,-66,24,g);o.me=dot('me',8,-76,25,g);const heads=[helmet(o.you,'you'),helmet(o.me,'me')];if(!her)o.you.g.style.display='none';
    o.seat=()=>[back,leg,o.you.g].forEach(e=>e.style.display='');o.wheels=g.querySelectorAll('.wheel');
    o.put=(nx,bump=0)=>{o.x=nx;g.setAttribute('transform',`translate(${nx} ${298-bump})`);o.wheels.forEach(e=>e.setAttribute('transform',`rotate(${o.roll})`));heads.forEach((e,i)=>e&&e.setAttribute('transform',`rotate(${bump*(i?1.1:-1.4)+(i?1:-3)} 0 45)`))};o.put(x);return o};
  // Town on the left, wilderness on the right
  const land=(town=true)=>{const far=add(''),near=add(''),span=2500,from=town?1330:-200;
    for(let x=town?900:-300;x<span+W;x+=330)add(`<path d="M${x-40} 354 ${x+130} ${170+x%3*24}l70 66 60-52 170 ${120}z" fill="${x%2?'#c4c4be':'#d6d6d0'}"/>`,far);
    if(town)near.innerHTML=HOUSE(-110,120,190,'#c4c4be')+HOUSE(160,170,130,'#dadad5',esc(t.signs[0]))+HOUSE(390,120,230,'#8f8f88')+HOUSE(590,220,120,'#c4c4be',esc(t.signs[1]))+HOUSE(880,130,170,'#dadad5')+HOUSE(1080,110,110,'#8f8f88');
    for(let i=0,x=from;x<span+W;i++,x+=[120,74,150,96][i%4])add(TREE(x,[.8,1.15,.65,.95][i%4],i%3?'#0d8a3a':'#14b850'),near);
    return s=>{far.setAttribute('transform',`translate(${-s*.45} 0)`);near.setAttribute('transform',`translate(${-s} 0)`)}};

  const dressed=()=>{board();const move=land();move(0);ground();const bike=ride(W>620?W*.66:W-108,{her:false}),txt=words(116,128);let on=false;
    const you=dot('you',74,196,34);const body=document.createElementNS(NS,'g');body.innerHTML='<path d="M-10 84v52M12 84v52" stroke="#fff" stroke-width="20" stroke-linecap="round"/><path d="M-10 84v52M12 84v52" stroke="#bdbdb6" stroke-width="9" stroke-linecap="round"/><path d="M-18 134h12l14 16h-9l-9-7v9h-5zM6 134h12l14 16h-9l-9-7v9H9z" fill="#e3261b" stroke="#fff" stroke-width="7" paint-order="stroke"/><path d="M-16 34h34l24 66q-41 16-82 0z" fill="var(--you)" stroke="#fff" stroke-width="10" stroke-linejoin="round" paint-order="stroke"/>';you.g.prepend(body);
    txt.textContent=t.plan;
    const hop=()=>{if(on||Math.hypot(you.x-(bike.x-46),you.y-226)>74)return;on=true;you.g.remove();bike.seat();txt.textContent='';confetti(bike.x-40,230);blip(520,.2);setTimeout(()=>{if(bike.g.isConnected)out(bike.x)},calm?200:650)};
    drag(you.g,'You, in heels',()=>[you.x,you.y],(x,y)=>{if(on)return;you.put(clamp(x,40,W-40),clamp(y,44,204));txt.setAttribute('x',clamp(you.x+10,116,W-116));txt.setAttribute('y',Math.max(28,you.y-58));hop()});
    tick=(d,n)=>{bike.me.look(you.x-bike.x,you.y-298);you.look(bike.x,220);if(!on)bike.put(bike.x,Math.abs(Math.sin(n*22))*1.2)}};

  const out=x0=>{board();const move=land();move(0);ground();const bike=ride(x0),txt=words(x0,150),end=2150,puffs=add('');let s=0,v=0,hold=false,done=false,cold=0,next=0;say(t.ride);
    press(add(`<rect width="${W}" height="${H}" fill="transparent"/>`),'Hold to ride',()=>{hold=true},()=>{hold=false});
    tick=(d,n)=>{v=lerp(v,hold&&!done?560:0,done?.12:.06);s=Math.min(end,s+v*d);move(s);bike.roll+=v*d*2.1;const c=W/2+24;bike.put(lerp(bike.x,s>20?c:bike.x,.04),v>40?Math.abs(Math.sin(n*17))*3:0);bike.me.look(400,0);bike.you.look(done?-90:400,done?90:0);
      txt.setAttribute('x',clamp(bike.x-20,120,W-120));if(!done)txt.textContent=t.thoughts[Math.min(t.thoughts.length-1,Math.floor(s/end*t.thoughts.length))];
      if(v>120&&n>next){next=n+.22;blip(74+v*.08,.1);if(!calm){const p=add('<circle r="7" fill="#b0b0a9"/>',puffs);p.animate([{transform:`translate(${bike.x-86}px,326px)`,opacity:.9},{transform:`translate(${bike.x-170}px,300px) scale(2)`,opacity:0}],{duration:600}).onfinish=()=>p.remove()}}
      if(s>=end&&!done){done=true;say(t.arrive);txt.textContent=t.cold;blip(170,.3)}
      if(done){cold+=d;bike.you.put(-50+(calm?0:Math.sin(n*48)*2.4),-66);if(cold>2.8){tick=()=>{};repack()}}}};

  const repack=()=>{board();say(t.repack);const wide=W>700,k=wide?1:.84,bx=W/2,by=wide?300:312;let shake=0,quiet=0;S.pick.extra=false;const left=new Set(t.items.filter(i=>i.need).map(i=>i.id));let over=false;
    const bag=add('');add('<path d="M-86-50q86-26 172 0v30H-86z" fill="#4a4a46"/><path d="M-34-62q0-46 34-46t34 46" fill="none" stroke="var(--ink)" stroke-width="10"/>',bag);const inside=add('',bag);
    add('<path d="M-88-40H88l12 122q1 18-18 18H-82q-19 0-18-18z" fill="var(--you)" stroke="#fff" stroke-width="12" stroke-linejoin="round" paint-order="stroke"/><rect x="-54" y="12" width="108" height="62" rx="8" fill="none" stroke="var(--eye)" stroke-width="4"/><path d="M-54 32h108" stroke="var(--eye)" stroke-width="4"/>',bag);
    const side=wide?205:bx-42,you=dot('you',bx-side,338,wide?36:30),me=dot('me',bx+side,338,wide?36:30),hers=words(wide?you.x:Math.max(you.x,62),wide?284:290),his=words(wide?me.x:Math.min(me.x,W-50),wide?284:290),quip=words(bx,168);his.textContent=t.sorry;
    const mood=()=>{const m=t.needs.find(q=>t.items.some(i=>i.need==q.id&&left.has(i.id)));hers.textContent=m?m.say:t.ready;return m};mood();
    t.items.forEach((it,i)=>{const c=t.items.length,u=i/(c-1)*2-1,hx=wide?bx+u*Math.min(W/2-60,430):W*(i%4+.5)/4,hy=wide?236-Math.sqrt(1-u*u)*180:46+Math.floor(i/4)*106,g=add(`<rect x="-42" y="-46" width="84" height="104" fill="transparent"/>${THING[it.id]}<text y="60" text-anchor="middle" style="font-size:25px">${esc(it.label)}</text>`);let x=hx,y=hy,inb=false;const put=()=>g.setAttribute('transform',`translate(${x} ${y}) scale(${k})`);put();
      drag(g,it.label+', drag into the bag',()=>[x,y],(p,q)=>{if(inb)return;x=clamp(p,30,W-30);y=clamp(q,30,H-30);put()},key=>{if(inb||over)return;if(Math.abs(x-bx)<100&&y>206){inb=true;g.querySelector('text').remove();g.classList.remove('grab');g.removeAttribute('tabindex');inside.append(g);g.setAttribute('transform',`translate(${(i-(c-1)/2)*17} -58) rotate(${(i-(c-1)/2)*5}) scale(.86)`);
        if(!it.need){shake=.7;quiet=2.2;if(wide)quip.textContent=it.quip;else say(it.quip);blip(160,.2);if(it.id=='heels')S.pick.extra=true}else{left.delete(it.id);blip(420+(6-left.size)*70,.12);if(!mood()){over=true;his.textContent='';confetti(bx,220);tune();setTimeout(()=>{if(bag.isConnected)again()},calm?500:1100)}}}else if(!key){x=hx;y=hy;put()}})});
    tick=(d,n)=>{shake=Math.max(0,shake-d);if(quiet>0&&(quiet-=d)<=0){quip.textContent='';if(!wide)say(t.repack)}bag.setAttribute('transform',`translate(${bx+(shake?Math.sin(n*60)*9*shake:0)} ${by}) rotate(${shake?Math.sin(n*45)*5*shake:0}) scale(${wide?1:.86})`);const m=t.needs[0],cold=t.items.some(i=>i.need==m.id&&left.has(i.id));
      you.put(bx-side+(cold&&!calm?Math.sin(n*48)*2:0),338-(over?Math.abs(Math.sin(n*8))*12:0)).look(bx,180);me.put(bx+side,338-(over?Math.abs(Math.sin(n*8+1))*12:0)).look(you.x,you.y)}};

  const again=()=>{board();const move=land(false);ground();const bike=ride(W/2+24,{coat:true,bag:true}),hers=words(W/2-70,150),his=words(W/2+80,150);let s=0,q=0;win(t.done,t.next);
    tick=(d,n)=>{q+=d;const v=calm?0:190;s=(s+v*d)%1760;move(s);bike.roll+=v*d*2.1;bike.put(bike.x,v?Math.abs(Math.sin(n*12))*2.5:0);bike.me.look(q>2?-300:300,0);bike.you.look(300,0);hers.textContent=q>.6&&q<2.6?t.pretty[0]:'';his.textContent=q>2.6?t.pretty[1]:''}};
  dressed()},

grade(t){board();const wide=W>620,me=wide&&dot('me',W/2-250,250,44),you=wide&&dot('you',W/2+250,250,44),n=document.createElement('div');n.className='ask grade';let over=false;
  n.innerHTML=`<i class="tape"></i><b>5</b><input id="mark" type="range" min="1" max="10" value="5" aria-label="${esc(t.label)}"><p aria-live="polite"></p><button class="go" id="hand">${esc(t.hand)}</button>`;stage.append(n);const r=n.querySelector('input'),show=()=>{const v=+r.value;n.querySelector('b').textContent=v;n.querySelector('p').textContent=t.lines[v]||(v<5?t.low:t.mid);r.style.setProperty('--f',(v-1)/9*100+'%')};show();
  r.oninput=()=>{show();blip(200+r.value*55,.06)};n.querySelector('#hand').onclick=()=>{if(over)return;if(+r.value==10){r.value=9;show();blip(170,.2);return say(t.full)}over=true;r.disabled=true;S.pick.grade=+r.value;save();n.querySelector('#hand').style.visibility='hidden';confetti(W/2,190);win(t.done,t.next)};
  loop((d,q)=>{if(!wide)return;const v=+r.value;me.put(W/2-250,250+(5-v)*7-(v>8?Math.abs(Math.sin(q*6))*14:0));you.put(W/2+250,250-(over?Math.abs(Math.sin(q*6))*14:0));me.look(W/2,200);you.look(W/2,200)})},

find(t){board();const w=Math.min(W,760),k=Math.min(1.35,w/340),ps=[];let tries=0,got=false,over=false,h=0,on=false;const at3=Math.random()<.5?2:3;
  t.places.forEach((p,i)=>{const x=W/2+(i-1)*w/3,g=add(`<g transform="scale(${k*.95})"><rect x="-52" y="-50" width="104" height="130" fill="transparent"/>${THING[p.id]}<text y="74" text-anchor="middle" style="font-size:${26/k+2}px">${esc(p.label)}</text></g>`),o={g,x,y:190,j:0};ps.push(o);
    press(g,'Look in: '+p.label,()=>{if(got||o.done)return;o.done=true;o.j=.5;tries++;if(tries<at3){g.style.opacity=.4;blip(200,.12);return say(t.miss[tries-1])}got=true;tune();say(t.found);
      const sock=add(`<g transform="scale(1.3)">${THING.sock}</g>`);sock.animate([{transform:`translate(${x}px,190px)`},{transform:`translate(${W/2}px,60px)`}],{duration:calm?1:600,easing:'cubic-bezier(.2,.8,.3,1)',fill:'forwards'});setTimeout(()=>{ps.forEach(q=>q.g.remove());heart()},calm?1:650)})});
  const heart=()=>{const D='M0 62C-100-8-72-78-34-78-13-78 0-60 0-48 0-60 13-78 34-78 72-78 100-8 0 62z',g=add(`<path d="${D}" fill="#fff" stroke="var(--ink)" stroke-width="7" stroke-linejoin="round"/><clipPath id="hf"><rect x="-100" width="200" height="150" y="64"/></clipPath><path d="${D}" fill="var(--you)" clip-path="url(#hf)"/><text y="122" text-anchor="middle">${esc(t.send)}</text>`),r=g.querySelector('clipPath rect');g.setAttribute('transform',`translate(${W/2} 230)`);press(g,'Hold to send',()=>on=true,()=>on=false);
    loop((d,q)=>{if(over)return;h=clamp(h+(on?d/1.6:-d),0,1);r.setAttribute('y',64-h*146);g.setAttribute('transform',`translate(${W/2} 230) scale(${1+(on?Math.sin(q*16)*.05:0)+h*.12})`);if(h>=1){over=true;confetti(W/2,220);win(t.done,t.next)}})};
  loop(d=>ps.forEach(o=>{o.j=Math.max(0,o.j-d);o.g.setAttribute('transform',`translate(${o.x+Math.sin(o.j*50)*o.j*14} ${o.y})`)}))},

favs(t){board();let x=W/2,wait=0,over=false,bits=[],bag=[],nap=0;const good=t.items.filter(i=>i.good),got={},goal=t.each,layer=add(''),b=add('<path d="M-62 34H62Q56 84 24 84H-24Q-56 84-62 34z" fill="var(--you)" stroke="#fff" stroke-width="12" stroke-linejoin="round" paint-order="stroke"/>'),you=dot('you',0,4,38,b),lids=[...you.g.querySelectorAll('.eye')];b.prepend(you.g);
  const tally=add('<text x="0" text-anchor="middle"></text>').firstChild,z=add('<text style="font-size:44px"></text>').firstChild,left=()=>good.map(i=>`${i.label} ${got[i.id]||0}/${goal}`).join(', ');tally.setAttribute('x',W/2);tally.setAttribute('y',H-2);tally.style.fontSize='25px';tally.textContent=left();const put=()=>b.setAttribute('transform',`translate(${x} 278)`);put();
  drag(b,'You, with a bowl',()=>[x,278],a=>{x=clamp(a,64,W-64);put()});
  loop((d,q)=>{const sum=good.reduce((a,i)=>a+Math.min(goal,got[i.id]||0),0);nap+=((over?1:sum/(good.length*goal)*.72)-nap)*.05;lids.forEach(e=>e.setAttribute('ry',4.6*(1-nap)+.7));
    if(over){z.textContent='z'.repeat(1+Math.floor(q*1.6)%3);z.setAttribute('x',clamp(x+44,0,W-60));z.setAttribute('y',240-(q*14%16));you.put(0,4+Math.sin(q*2)*2);return}
    wait-=d;if(wait<0){wait=.85;if(!bag.length)bag=t.items.flatMap(i=>i.good?[i,i]:[i]).sort(()=>Math.random()-.5);const i=bag.pop();if(!(i.good&&got[i.id]>=goal)){const w=Math.min(W/2-48,280),g=add(`<g transform="scale(.8)">${THING[i.id]}</g><text y="54" text-anchor="middle" style="font-size:24px">${esc(i.label)}</text>`,layer);bits.push({g,i,x:W/2+(Math.random()*2-1)*w,y:-40,v:105+Math.random()*45})}}
    bits=bits.filter(p=>{p.y+=p.v*d;p.g.setAttribute('transform',`translate(${p.x} ${p.y})`);if(p.y>262&&p.y<325&&Math.abs(p.x-x)<70){p.g.remove();if(p.i.good){got[p.i.id]=Math.min(goal,(got[p.i.id]||0)+1);blip(500+sum*50,.1);tally.textContent=left();say(t.say)}else{say(p.i.no);blip(160,.2)}return false}if(p.y>H+60){p.g.remove();return false}return true});
    if(good.every(i=>got[i.id]>=goal)){over=true;bits.forEach(p=>p.g.remove());confetti(x,240);win(t.done,t.next)}})},

official(t){board();const me=dot('me',W/2-46,350,34),you=dot('you',W/2+46,350,34),n=document.createElement('div');let tries=0,over=false;n.className='ask';
  n.innerHTML=`<i class="tape"></i><p>${esc(t.q)}</p><div><button id="yes"><i></i><span>${esc(t.yes)}</span></button><button id="no"><i></i><span>${esc(t.no[0])}</span></button></div>`;stage.append(n);const no=n.querySelector('#no'),last=t.no.length-1,crew=[-1,1,-2,2].filter(v=>Math.abs(v)==1||W>480).map((v,i)=>friend(i,W/2+v*66+Math.sign(v)*62,H+60,26));
  const yes=b=>{if(over)return;over=true;b.classList.add('ticked');confetti(W/2,330);win(t.done,t.next)};
  const dodge=()=>{if(over||tries>=last)return;tries++;no.style.translate=tries==last?'0 0':[[-60,-92],[34,46],[-150,56],[10,-60]][(tries-1)%4].map(v=>v+'px').join(' ');no.lastChild.textContent=t.no[tries];blip(240-tries*20,.1)};
  let seen=0;no.onpointerenter=e=>{if(e.pointerType=='mouse'){seen=performance.now();dodge()}};no.onclick=()=>{if(performance.now()-seen<350)return;tries>=last?yes(no):dodge()};n.querySelector('#yes').onclick=e=>yes(e.currentTarget);
  loop((d,s)=>{me.look(W/2,0);you.look(W/2,0);if(over)crew.forEach((o,i)=>o.put(o.x,lerp(o.y,362-Math.abs(Math.sin(s*7+i*1.3))*20,.12)).look(W/2,300));if(over)[me,you].forEach((o,i)=>o.put(o.x,350-Math.abs(Math.sin(s*5+i))*16));else me.put(W/2-46+Math.sin(s*45)*(1+tries),350)})},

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
  <p class="path">In this version we ${esc(['date','friday'].filter(k=>C.order.includes(k)).map(k=>lab(k,S.pick[k])).filter(Boolean).join(' and ')||'took the long way')}. ${S.pick.grade?esc(C.grade.recap.replace('#',S.pick.grade)):''} ${S.pick.extra?esc(C.pack.recap):''} There are other ways it could have gone.</p><button class="go" id="again">Play it differently</button></section>`;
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
