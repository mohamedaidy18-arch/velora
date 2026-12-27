const fs=require('fs'),path=require('path');
const out=path.join(__dirname,'dist');
fs.mkdirSync(out,{recursive:true});
for(const name of ['index.html','studio.html','portal.html','app.js','cloud.js','style.css','theme.css','signature.css','arabesque.css','arabesque.js','arabesque-art.svg','portfolio.js','team.js','team-roles.json','studio-console.css','studio-console.js','depth.css','depth.js','login-preview.html','login-preview.css','login-preview.js','portfolio-forma.svg','portfolio-maison.svg','portfolio-volt.svg','logo.svg','arabesque-wordmark.svg','robots.txt','sitemap.xml','ar/index.html','en/index.html']){
 const dest=path.join(out,name);
 fs.mkdirSync(path.dirname(dest),{recursive:true});
 fs.copyFileSync(path.join(__dirname,name),dest);
}
