// Generate the original geometric ornament used in the hero.
const fs=require('fs'),path=require('path');
const point=(cx,cy,r,a)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];
const coords=p=>p.map(([x,y])=>x.toFixed(2)+','+y.toFixed(2)).join(' ');
function star(cx,cy,outer,inner,n,angle=-Math.PI/2){
 return coords(Array.from({length:n*2},(_,i)=>point(cx,cy,i%2?inner:outer,angle+i*Math.PI/n)));
}
const poly=(p,fill,stroke,width=1)=>`<polygon points="${p}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"/>`;
const circle=(r,stroke,width)=>`<circle cx="320" cy="248" r="${r}" fill="none" stroke="${stroke}" stroke-width="${width}"/>`;
let petals='';
for(let i=0;i<16;i++){
 const a=i*Math.PI/8, p1=point(320,248,105,a), p2=point(320,248,151,a+Math.PI/32),
 p3=point(320,248,172,a),p4=point(320,248,151,a-Math.PI/32);
 petals+=poly(coords([p1,p2,p3,p4]),i%2?'url(#jade)':'url(#gold)','#e4c387',1.4);
}
let details='';
for(let i=0;i<32;i++){
 const [x,y]=point(320,248,183,i*Math.PI/16);
 details+=`<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="2.4" fill="#e9c78b"/>`;
}
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 500" role="img" aria-label="Arabesque geometric rosette">
<defs>
 <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff0ba"/><stop offset=".28" stop-color="#d9ae64"/><stop offset=".55" stop-color="#93602c"/><stop offset=".76" stop-color="#f4d796"/><stop offset="1" stop-color="#b6813d"/></linearGradient>
 <linearGradient id="jade" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a8ead7"/><stop offset=".32" stop-color="#368e83"/><stop offset=".7" stop-color="#12534e"/><stop offset="1" stop-color="#69c2ac"/></linearGradient>
 <radialGradient id="disc"><stop stop-color="#317d71"/><stop offset=".65" stop-color="#12443e"/><stop offset="1" stop-color="#082b2b"/></radialGradient>
 <pattern id="lattice" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M0 32L32 0l32 32-32 32z M0 0l64 64 M64 0L0 64" fill="none" stroke="#d7b476" stroke-opacity=".23" stroke-width="1"/></pattern>
 <filter id="shadow" x="-35%" y="-35%" width="170%" height="180%"><feGaussianBlur stdDeviation="10"/></filter>
</defs>
<path d="M72 444V217Q72 108 183 72Q248 51 320 17Q392 51 457 72Q568 108 568 217V444Z" fill="#092c2a" stroke="url(#gold)" stroke-width="3"/>
<path d="M85 433V218Q85 118 188 85Q260 60 320 31Q380 60 452 85Q555 118 555 218V433Z" fill="url(#lattice)" stroke="#b38c51" stroke-width="1.5"/>
<ellipse cx="320" cy="276" rx="182" ry="167" fill="#031615" opacity=".7" filter="url(#shadow)"/>
<circle cx="320" cy="248" r="174" fill="url(#disc)" stroke="url(#gold)" stroke-width="4"/>
${circle(164,'#b98e52',1)}${circle(151,'#d2ab67',1)}${details}
${petals}
<g transform="translate(0 8)">${poly(star(320,248,127,94,8),'#69451f','#6d4929',3)}</g>
${poly(star(320,248,127,94,8),'url(#gold)','#f3d599',2)}
${poly(star(320,248,108,79,8),'url(#jade)','#f4d59a',2)}
${circle(74,'#e9c78b',2)}
${poly(star(320,248,66,43,8),'url(#gold)','#f9dfac',1.5)}
${poly(star(320,248,48,32,8),'url(#disc)','#a8ead7',1.5)}
<circle cx="320" cy="248" r="15" fill="url(#gold)" stroke="#f8dfaa" stroke-width="2"/>
<path d="M101 450H539 M117 457H523" stroke="url(#gold)" stroke-width="2" opacity=".8"/>
</svg>`;
for(const dir of [__dirname,path.join(__dirname,'cloudflare-app')])fs.writeFileSync(path.join(dir,'arabesque-art.svg'),svg);
