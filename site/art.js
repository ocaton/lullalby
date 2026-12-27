// Placeholder drawings. Each one disappears once a month has a real photo.
const R='var(--you)',D='#161616',P='#e6e6e2',M='#c4c4be',Y='var(--tint)',W='#fff';
const c=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const r=(x,y,w,h,f,q=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
const p=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const l=(d,s,w=4)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const svg=(bg,x)=>`<svg viewBox="0 0 200 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${r(0,0,200,150,bg)}${x}</svg>`;
// Two small figures seen from a distance
const pair=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${p('M-24 40V8q0-12 11-12T-2 8v32zM2 40V12Q2 0 13 0t11 12v28z',D)}${r(2,10,22,30,R,8)}${c(-13,-13,9,W)}${c(13,-9,9,W)}${p('M-23-12q0-12 10-12t10 11q-10 0-13-5-2 5-7 6z',D)}${p('M3 6Q2-20 13-20T24 6h-4l-1-15q-7 1-11-3-1 9-1 18z',D)}</g>`;
const ART={
coffee:()=>svg(M,r(0,104,200,46,D)+[62,138].map(x=>p(`M${x-24} 66h48v22q0 20-24 20t-24-20z`,W)+l(`M${x+24} 73q14 0 12 11t-15 9`,W,5)+l(`M${x-7} 54q-6-8 0-16t0-14M${x+8} 54q-6-8 0-16t0-14`,W,3)+r(x-30,108,60,5,P,2)).join('')),
rain:()=>svg(M,l('M20 20l-6 18M50 8l-6 18M172 24l-6 18M186 70l-6 18M30 70l-6 18M160 110l-6 18M42 112l-6 18',W,3)+r(0,136,200,14,D)+pair(100,96)+l('M100 100V40',D,3)+p('M44 64q4-42 56-42t56 42q-14-9-28 0-14-9-28 0-14-9-28 0-14-9-28 0z',Y)),
cinema:()=>svg(D,r(28,12,144,68,W,3)+p('M100 62c-26-17-22-36-9-36 5 0 8 4 9 8 1-4 4-8 9-8 13 0 17 19-9 36z',R)+[20,62,104,146].map(x=>r(x,112,36,44,R,8)).join('')+c(80,102,12,M)+c(116,104,12,M)+p('M66 104q0-18 14-18t14 18zM102 116q-2-28 14-28t14 28z','#4a4a46')),
flowers:()=>svg(Y,l('M100 128 62 60M100 128V48M100 128l38-66M100 128 82 78M100 128l20-46',D,4)+[[60,54,R],[100,38,M],[140,56,R],[80,74,W],[122,78,W]].map(([x,y,f])=>[0,72,144,216,288].map(a=>c(x+10*Math.cos(a/57.3),y+10*Math.sin(a/57.3),9,f)).join('')+c(x,y,6,f==R?Y:D)).join('')+p('M72 96h56l-16 50H88z',R)),
train:()=>svg(P,p('M0 96 50 44l34 34 40-48 76 70z',M)+r(0,124,200,26,D)+r(14,58,172,58,R,12)+[28,66,104,142].map(x=>r(x,70,28,22,Y,4)).join('')+c(80,86,6,D)+c(118,86,6,D)+[42,78,122,158].map(x=>c(x,118,9,W)).join('')),
beach:()=>svg(Y,c(150,38,19,R)+r(0,72,200,34,M)+l('M0 84q12-7 25 0t25 0 25 0 25 0 25 0 25 0 25 0 25 0',W,3)+r(0,104,200,46,P)+l('M56 128 70 60',D,4)+p('M30 66q14-28 46-20t32 34z',R)+pair(126,104,.85)),
wheel:()=>svg(D,l('M100 70 66 148M100 70l34 78',M,5)+`<circle cx="100" cy="68" r="50" fill="none" stroke="${Y}" stroke-width="4"/>`+[0,45,90,135,180,225,270,315].map((a,i)=>{const x=100+50*Math.cos(a/57.3),y=68+50*Math.sin(a/57.3);return l(`M100 68 ${x} ${y}`,Y,2)+r(x-9,y-2,18,14,i%2?R:P,4)}).join('')+c(100,68,7,W)),
hill:()=>svg(P,c(42,36,15,Y)+p('M0 150V104q60-70 116-58t84 60v44z',R)+p('M0 150v-22q80-26 200 4v18z',D)+pair(116,28,.6)),
cake:()=>svg(M,r(0,122,200,28,D)+`<g transform="rotate(4 100 110)">`+r(46,82,108,38,W,5)+r(64,52,72,32,Y,5)+p('M46 88q0-8 8-8h92q8 0 8 8 0 12-9 12t-9-8q0 14-9 14t-9-14q0 8-9 8t-9-8q0 12-9 12t-9-12q0 8-9 8t-9-8q0 10-10 10-9 0-8-14z',R)+[80,100,120].map(x=>r(x-2,34,4,18,D)+p(`M${x} 18q9 12 0 15-9-3 0-15z`,R)).join('')+'</g>'),
pumpkin:()=>svg(D,c(160,30,14,Y)+[[66,1],[136,.8]].map(([x,s],i)=>`<g transform="translate(${x} 100) scale(${s})">`+`<ellipse cx="-18" rx="24" ry="32" fill="${R}"/><ellipse cx="18" rx="24" ry="32" fill="${R}"/><ellipse rx="20" ry="34" fill="var(--you)"/>`+r(-4,-46,8,16,P,3)+(i?c(-12,-6,7,Y)+c(14,-2,5,Y)+c(2,14,8,Y):p('M-22-4l8-13 8 13zM6-4l8-13 8 13zM-22 8h44q-6 16-22 16T-22 8z',Y))+'</g>').join('')),
noodles:()=>svg(Y,l('M70 72 150 14M84 74 164 24',D,5)+p('M36 72q0-20 64-20t64 20z',W)+l('M52 70q8-13 16 0t16 0 16 0 16 0 16 0 16 0',M,5)+c(118,62,10,W)+c(118,62,5,Y)+p('M30 74h140q0 52-46 60H76q-46-8-46-60z',R)+l('M44 92q14 10 28 0t28 0 28 0 28 0',P,4)),
tree:()=>svg(R,r(0,126,200,24,W)+r(92,112,16,20,D)+p('M100 18 58 74h18l-28 42h104l-28-42h18z',D)+[[100,44],[84,66],[114,70],[70,104],[100,92],[130,104]].map(([x,y],i)=>c(x,y,5,i%2?Y:P)).join('')+c(100,16,7,Y)+r(26,108,26,24,Y,2)+r(37,108,4,24,R)+r(150,114,30,18,P,2)+r(163,114,4,18,R))
};
// Choice icons
const ICON={
coffee:svg('none',p('M58 50h72v36q0 34-36 34t-36-34z','currentColor')+l('M130 62q24 0 20 18t-24 16','currentColor',8)+l('M82 36q-7-9 0-17M106 36q-7-9 0-17',R,6)),
film:svg('none',p('M66 58h68l-9 68H75z','currentColor')+[[74,50],[92,42],[110,43],[126,51],[100,54],[84,56],[116,57]].map(a=>c(...a,11,R)).join('')),
walk:svg('none',p('M20 126 88 34l30 40 14-16 48 68z','currentColor')+c(146,34,13,R)),
cook:svg('none',p('M36 88h92q-2 34-46 34T36 88z','currentColor')+l('M126 94h46','currentColor',10)+p('M82 80q-30-6-14-32 2 10 8 10-4-22 14-36 0 18 14 28 14 24-22 30z',R)),
order:svg('none',p('M44 72h112q0 50-40 56H84q-40-6-40-56z','currentColor')+l('M92 60 150 14M108 62 166 26','currentColor',6)+l('M60 62q9-12 18 0t18 0 18 0 18 0',R,7))
};
