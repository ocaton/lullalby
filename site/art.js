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
hello:()=>svg(P,p('M26 24h86q12 0 12 12v34q0 12-12 12H62L42 102V82H26q-12 0-12-12V36q0-12 12-12z',D)+c(46,53,6,W)+c(69,53,6,W)+c(92,53,6,W)+p('M112 62h64q12 0 12 12v30q0 12-12 12h-8v20l-20-20h-36q-12 0-12-12V74q0-12 12-12z',R)+l('M124 94q20 14 40 0',W,6)),
lights:()=>svg(D,l('M-4 26Q50 78 100 40T204 34',W,3)+[[18,43],[50,56],[84,48],[114,34],[146,30],[178,36]].map(([x,y],i)=>p(`M${x-5} ${y}h10v7h-10z`,M)+c(x,y+16,10,[R,Y,W][i%3])).join('')+r(0,138,200,12,W)+pair(100,98)),
calendar:()=>svg(M,r(46,26,108,106,W,4)+r(46,26,108,28,R,4)+r(66,16,8,22,D,4)+r(126,16,8,22,D,4)+p('M100 118c-34-22-29-47-12-47 7 0 11 5 12 10 1-5 5-10 12-10 17 0 22 25-12 47z',R)+l('M66 86q-6-32 34-30t36 34-34 38-38-26',D,3)),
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
Object.assign(ART,{
bike:()=>svg(Y,p('M0 150V96L46 44l34 40 34-52 86 74v44z',M)+`<g transform="translate(0 -36) scale(.5)">${TREE(40,.8,'#0d8a3a')}${TREE(350,1,'#14b850')}</g>`+r(0,134,200,16,D)+`<g transform="translate(92 92) scale(.78)">${BIKE}</g>`),
heels:()=>svg(Y,r(0,122,200,28,D)+[[44,0],[104,8]].map(([x,y])=>p(`M${x} ${52+y}q10 34 34 44 20 8 24 18H${x+28}Q${x+20} ${96+y} ${x+8} ${88+y}l-2 ${34-y}h-5z`,R)).join('')),
marks:()=>svg(P,`<g transform="rotate(-4 100 75)">`+r(48,14,104,122,W,3)+l('M112 66q-2-26-22-24t-16 24 24 14 14-14q2 32-20 38',R,10)+l('M64 122h54',M,4)+'</g>'+c(140,34,17,D)+l('M133 34l5 6 9-12',W,4)),
sock:()=>svg(D,`<g transform="translate(76 70) rotate(-10) scale(1.35)">${THING.sock}</g>`+`<path d="M150 92c-20-14-17-30-7-30 4 0 6 3 7 6 1-3 3-6 7-6 10 0 13 16-7 30z" fill="${R}"/>`),
dessert:()=>svg(D,`<g transform="translate(66 76) scale(1.3)">${THING.mango}</g><g transform="translate(138 78) scale(1.15)">${THING.dalle}</g>`+r(0,132,200,18,R))
});
// Small objects, each drawn around 0,0 and about 80 units tall
var THING={
jacket:p('M-16-34Q0-24 16-34L38-14 29 10 21 4V36H-21V4L-29 10-38-14z',R)+p('M-16-34Q0-24 16-34L10-20Q0-14-10-20z',D)+l('M0-16V36',W,3)+l('M-15 18h8M7 18h8',W,3),
gloves:p('M-34 32V-2q0-16 13-16T-8-2v6q6-8 10-3t-4 13l-6 8v10z',D)+p('M36 22V-12q0-16-13-16T10-12v6Q4-14 0-9t4 13l6 8v10z',R)+r(-34,24,26,8,W)+r(10,14,26,8,W),
shoes:p('M-36-26h22V0q18 4 22 16v10h-44z',D)+r(-37,24,46,7,'#c98a3c',2)+p('M-4-34h22v26q18 4 22 16v10H-4z','#6b6b64')+r(-5,16,46,7,'#c98a3c',2)+l('M4-24h10M4-16h10M4-8h12',W,3),
lipstick:r(-11,2,22,34,D,3)+r(-8,-9,16,12,'#ffd91a')+p('M-7-9v-14L7-34v25z','#e3261b'),
flask:r(-15,-24,30,62,R,7)+r(-15,-4,30,8,W)+r(-11,-38,22,16,D,4),
snack:p('M-24-32l6 5 6-5 6 5 6-5 6 5 6-5 6 5 6-5V34l-6-5-6 5-6-5-6 5-6-5-6 5-6-5-6 5z',D)+c(0,2,13,'#ffd91a')+c(-4,-1,3,W)+c(5,5,3,W),
sandwich:p('M-34 22 0-30l34 52z','#f1d9a4')+p('M-36 22h72v7q-9 7-18 0t-18 0-18 0-18 0z','#14b850')+r(-34,30,68,8,'#c98a3c',4),
heels:p('M-34-24Q-26 2-4 10 14 16 18 26H-8Q-14 10-26 4l-2 24h-5z',D)+p('M-8-26Q0 0 20 8 36 14 38 24H14Q8 8 0 2l-2 24h-5z','#77776f'),
rack:r(-44,-36,6,80,D)+r(38,-36,6,80,D)+r(-44,-4,88,6,D)+r(-44,30,88,6,D)+p('M-32-4v-14q10 0 14 6t14 4v4zM4-4v-14q10 0 14 6t14 4v4zM-32 30V16q10 0 14 6t14 4v4z',R),
bed:r(-46,-26,7,66,D,2)+r(39,-2,7,42,D,2)+r(-42,12,84,18,W)+r(-42,12,84,18,D,4)+r(-36,-4,24,16,'#fff',5)+p('M-10 14Q-8-6 10-6h20q12 0 12 14v6z',R),
bag:l('M-14-22q0-20 14-20t14 20',D,6)+r(-30,-24,60,66,R,14)+r(-20,8,40,24,D,5)+r(-20,-8,40,5,W),
sock:p('M-14-34h26v34q0 6 8 12l10 8q8 8 0 15t-18 2l-20-14q-8-6-8-16z',W)+p('M-14-34h26v11h-26zM16 9l14 11q8 8 0 15-4 4-10 4-8-12-4-30z',R),
mango:p('M-24-26h48l-9 58h-30z','#fff')+p('M-22-12h44l-6 42h-32z','#ffb52e')+[[-12,2],[0,8],[11,1],[-7,16],[7,18],[0,-4]].map(a=>c(...a,4,'#fff')).join('')+p('M-6-26q0-14 16-14-2 14-16 14z','#14b850')+l('M-24-26h48l-9 58h-30z',D,3),
dalle:r(-24,-22,48,56,'#fff',9)+[[-11,20],[3,22],[14,15],[-13,4],[0,8],[13,1]].map(([x,y])=>c(x,y,8,'#e3261b')+l(`M${x} ${y-8}v-4`,'#14b850',3)).join('')+`<rect x="-24" y="-22" width="48" height="56" rx="9" fill="none" stroke="${D}" stroke-width="3"/>`+r(-20,-36,40,14,D,4),
pork:p('M-30 6Q-34-24-4-26 30-28 32 0 32 26 4 28-26 28-30 6z','#9c4a2c')+p('M-22 6q-4-22 18-24 26-2 28 18 0 20-20 21-24 0-26-15z','#c97b55')+c(6,0,7,'#fff'),
peas:p('M-36-8Q0 34 36-8 34 30 0 32-34 30-36-8z','#0d8a3a')+[-18,-6,6,18].map((x,i)=>c(x,[2,8,8,2][i],8,'#38d671')).join('')
};
// The new bike, facing right, wheels on y=54: khaki tank with a white stripe, chunky tyres, high exhaust
const K='#66734a',G='#a5a59e';
const wheel=(x,q)=>`<g transform="translate(${x} ${54-q})"><circle r="${q+5}" fill="#fff"/><g class="wheel"><circle r="${q-2}" fill="none" stroke="${D}" stroke-width="5" stroke-dasharray="6 3.4"/>`+c(0,0,q-2.5,D)+c(0,0,q-9,P)+[0,72,144,216,288].map(d=>`<path d="M0 0V${9-q}" stroke="${D}" stroke-width="4" transform="rotate(${d})"/>`).join('')+c(0,0,6,D)+c(0,0,2.5,G)+'</g></g>';
const BIKE=wheel(-64,26)+wheel(72,29)+`<path d="M-88-20h58l14 4 16-18h30l8-14 14 4 14 14 4 14-6 10 12 40-14 2-20-36-10 40h-52l-14-18-44-10z" fill="#fff" stroke="#fff" stroke-width="12" stroke-linejoin="round"/>`+
l('M-64 28-18 22',D,7)+l('M-34-6-50 20','#6b6b64',6)+l('M-34-6-50 20',W,1.5)+
l('M50-30 72 25',D,8)+l('M55-18 61-2','#6b6b64',10)+l('M44 3q24-20 56 2',D,6)+
p('M-22 0h48l-4 30-12 8h-28l-8-12z','#4a4a46')+l('M-6 5h26M-6 10h25M-6 15h24',G,2.5)+c(-4,25,9,G)+c(-4,25,4.5,'#4a4a46')+l('M30 4 24 34-14 42',G,5)+
p('M-38-10h22l-2 16h-16z',D)+p('M-92-22q22-7 42-3l2 10h-34q-8-1-10-7z',D)+p('M-49-19q16 1 28 8l2 6h-26q-6-4-4-14z','#2b2b28')+l('M-88-12-96-2',D,5)+r(-96,-20,7,6,'#e3261b',2)+
p('M-24-4Q-16-31 12-32t34 14Q38 0 18 2h-36z',K)+p('M-22-10Q4-24 45-19L42-11Q8-15-23-4z',W)+l('M8-33h9',D,4)+
l('M22 6q12 12 0 17-14 4-30-6l-22-7',G,6)+`<g transform="rotate(14 -34 8)">`+r(-80,2,48,14,D,6)+r(-70,5,26,3,G,1.5)+c(-80,6,3.5,G)+c(-80,12,3.5,G)+'</g>'+
l('M48-30 38-46H26',D,5)+l('M42-39 30-39',G,3)+p('M24-52q16-6 24 6l-5 7q-6-8-19-6z',D)+
c(62,-28,12,D)+c(63,-28,9,'#ffe27a')+l('M57-34v12M63-37v18M69-34v12',D,2.2);
const TREE=(x,s,f)=>`<g transform="translate(${x} 352) scale(${s})">`+r(-6,-26,12,28,'#5b4636')+`<path d="M0-170 34-112H20L50-66H28L62-18H-62L-28-66H-50L-20-112H-34z" fill="${f}" stroke="#fff" stroke-width="10" stroke-linejoin="round" paint-order="stroke"/></g>`;
const HOUSE=(x,w,h,f,sign)=>r(x-5,347-h,w+10,h+6,W)+r(x,352-h,w,h,f)+[...Array(Math.max(1,Math.floor((h-70)/44)))].map((_,j)=>[...Array(Math.floor(w/42))].map((_,i)=>r(x+14+i*42,366-h+j*44,20,24,j%2^i%2?'#ffd91a':W)).join('')).join('')+r(x+w/2-13,304,26,48,D)+(sign?`<path d="M${x-8} 300h${w+16}l-8-26H${x}z" fill="var(--you)" stroke="#fff" stroke-width="6" paint-order="stroke"/><text x="${x+w/2}" y="264" text-anchor="middle">${sign}</text>`:'');
const PAW='<g fill="#5b4636"><path d="M0 24q-17 0-17-12 0-7 7-12 5-6 10-6t10 6q7 5 7 12 0 12-17 12z"/><ellipse cx="-19" cy="-7" rx="6.5" ry="9" transform="rotate(-22 -19 -7)"/><ellipse cx="-7" cy="-18" rx="6.5" ry="9.5" transform="rotate(-8 -7 -18)"/><ellipse cx="7" cy="-18" rx="6.5" ry="9.5" transform="rotate(8 7 -18)"/><ellipse cx="19" cy="-7" rx="6.5" ry="9" transform="rotate(22 19 -7)"/></g>';
// A lazy ginger cat of our own, facing right
const CAT=`<g>`+[-42,-22,16,36].map(x=>`<g class="leg" data-x="${x}"><rect x="${x-9}" y="20" width="18" height="54" rx="9" fill="#ec8a2c" stroke="#fff" stroke-width="10" paint-order="stroke"/></g>`).join('')+
`<g class="tail"><path d="M-58 14q-38 4-40-26 0-18 13-18" fill="none" stroke="#fff" stroke-width="28" stroke-linecap="round"/><path d="M-58 14q-38 4-40-26 0-18 13-18" fill="none" stroke="#ec8a2c" stroke-width="17" stroke-linecap="round"/><path d="M-94 0l-9 3M-97-14l-9-1" stroke="#c4641a" stroke-width="5" stroke-linecap="round"/></g>`+
`<path d="M-74 38Q-82-24-22-26 40-28 62 38 62 44 54 44H-66q-8 0-8-6z" fill="#ec8a2c" stroke="#fff" stroke-width="11" stroke-linejoin="round" paint-order="stroke"/>`+l('M-48-14l5 17M-28-21l3 18M-8-21l1 16','#c4641a',6)+
`<g transform="translate(46 -12)"><path d="M-36-10-33-42-12-29H12L33-42 36-10Q40 28 0 28T-36-10z" fill="#ec8a2c" stroke="#fff" stroke-width="11" stroke-linejoin="round" paint-order="stroke"/>`+p('M-28-32l3 12 9-6zM28-32l-3 12-9-6z','#c4641a')+l('M0-27v9M-8-25l2 7M8-25l-2 7','#c4641a',4)+`<ellipse cy="13" rx="17" ry="11" fill="#fbe3bf"/>`+c(-14,-3,7.5,'#fff')+c(14,-3,7.5,'#fff')+c(-12,-1,4,D)+c(16,-1,4,D)+`<g class="lids">`+p('M-23-13h18v9q-9 4-18 0zM5-13h18v9q-9 4-18 0z','#ec8a2c')+l('M-22-4q9 4 17 0M5-4q9 4 18 0',D,2.5)+'</g>'+p('M-4 7h8l-4 5z',D)+l('M0 12q-1 5-7 4M0 12q1 5 7 4',D,2.5)+l('M-19 11l-17-3M-19 15l-16 3M19 11l17-3M19 15l16 3',D,1.8)+'</g></g>';
// Choice icons
const ICON={
coffee:svg('none',p('M58 50h72v36q0 34-36 34t-36-34z','currentColor')+l('M130 62q24 0 20 18t-24 16','currentColor',8)+l('M82 36q-7-9 0-17M106 36q-7-9 0-17',R,6)),
film:svg('none',p('M66 58h68l-9 68H75z','currentColor')+[[74,50],[92,42],[110,43],[126,51],[100,54],[84,56],[116,57]].map(a=>c(...a,11,R)).join('')),
walk:svg('none',p('M20 126 88 34l30 40 14-16 48 68z','currentColor')+c(146,34,13,R)),
cook:svg('none',p('M36 88h92q-2 34-46 34T36 88z','currentColor')+l('M126 94h46','currentColor',10)+p('M82 80q-30-6-14-32 2 10 8 10-4-22 14-36 0 18 14 28 14 24-22 30z',R)),
order:svg('none',p('M44 72h112q0 50-40 56H84q-40-6-40-56z','currentColor')+l('M92 60 150 14M108 62 166 26','currentColor',6)+l('M60 62q9-12 18 0t18 0 18 0 18 0',R,7))
};
