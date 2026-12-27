const fs=require('fs'),path=require('path');
const out=path.join(__dirname,'dist');
fs.mkdirSync(out,{recursive:true});
for(const name of ['index.html','app.js','cloud.js','style.css','theme.css','signature.css','logo.svg','robots.txt','sitemap.xml','ar/index.html','en/index.html']){
 const dest=path.join(out,name);
 fs.mkdirSync(path.dirname(dest),{recursive:true});
 fs.copyFileSync(path.join(__dirname,name),dest);
}
fs.writeFileSync(path.join(out,'_routes.json'),JSON.stringify({version:1,include:['/api/*'],exclude:[]}));
