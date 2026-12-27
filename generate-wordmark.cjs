const fs=require('fs'),path=require('path');
const icon=fs.readFileSync(path.join(__dirname,'logo.svg'),'utf8').trim()
 .replace('<svg ','<svg x="12" y="12" width="176" height="176" ');
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 200" role="img" aria-label="Arabesque Creative Studio">
<defs><linearGradient id="word" x2="1" y2=".3"><stop stop-color="#a7edff"/><stop offset=".55" stop-color="#62c8ff"/><stop offset="1" stop-color="#a58cff"/></linearGradient></defs>
${icon}
<text x="218" y="108" fill="url(#word)" font-family="Avenir Next,Segoe UI,Arial,sans-serif" font-weight="600" font-size="72" letter-spacing="7">ARABESQUE</text>
<path d="M220 128h90" stroke="#63d3ff" stroke-width="2"/>
<text x="325" y="135" fill="#83b6d1" font-family="Segoe UI,Arial,sans-serif" font-weight="600" font-size="15" letter-spacing="4">CREATIVE STUDIO</text>
</svg>`;
for(const dir of [__dirname,path.join(__dirname,'cloudflare-app')])fs.writeFileSync(path.join(dir,'arabesque-wordmark.svg'),svg);
