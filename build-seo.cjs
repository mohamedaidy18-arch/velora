// Rebuild localized pages. Pass the final public origin as the first argument.
const fs=require('fs'),path=require('path'),root=__dirname;
const source=fs.readFileSync(path.join(root,'app.js'),'utf8');
const data=new Function(source.slice(0,source.indexOf('let lang='))+'; return {t,plans,services,extras}')();
Object.assign(data.t.ar,{headline:'نصمم حضور علامتك',accent:'ليُرى ويُتذكر.',intro:'أرابيسك استوديو للهوية البصرية والمحتوى والتسويق. استكشف الخدمات والباقات وجهّز ملخص مشروعك.',studio:'أرابيسك · استوديو إبداعي'});
Object.assign(data.t.en,{headline:'A brand worth',accent:'remembering.',intro:'Arabesque is a creative studio for brand identity, content and marketing. Explore services and packages and prepare your project brief.',studio:'Arabesque Creative Studio'});
const base=(process.argv[2]||'').replace(/\/$/,'');
if(base&&!/^https?:\/\/[^/]+(?:\/[^?#]*)?$/.test(base))throw Error('Pass the public site URL');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const template=fs.readFileSync(path.join(root,'home.template.html'),'utf8');
const titles={ar:'أرابيسك | تصميم الهوية البصرية والمحتوى والتسويق',en:'Arabesque | Brand Identity, Content and Marketing Studio'};
const desc={ar:'استوديو أرابيسك لتصميم الهويات البصرية والمحتوى والحملات التسويقية. استعرض الخدمات والباقات واطلب مشروعك.',en:'Arabesque is a creative studio for brand identity, social content and digital marketing. Explore services and request a project.'};
function page(lang,sub){
 const d=data.t[lang],i=lang==='ar'?0:1,prefix=sub?'../':'';
 let html=template.replace(/<html lang="[^"]*" dir="[^"]*">/,'<html lang="'+lang+'" dir="'+(i?'ltr':'rtl')+'">')
 .replace(/<title>.*?<\/title>/,'<title>'+esc(titles[lang])+'</title>')
 .replace(/<meta name="description"[^>]*>/,'<meta name="description" content="'+esc(desc[lang])+'">');
 html=html.replace(/(data-t="([^"]+)"[^>]*>)([^<]*)(<)/g,(all,start,key,old,end)=>start+esc(d[key]??old)+end);
 const cards=data.services.map(s=>'<article class="card"><h3>'+esc(s[0][i])+'</h3><p>'+esc(s[1][i])+'</p></article>').join('');
 html=html.replace('<div class="service-grid" id="serviceGrid"></div>','<div class="service-grid" id="serviceGrid">'+cards+'</div>');
 const plans=data.plans.map(p=>'<article class="plan"><h3>'+esc(p.name)+'</h3><p>'+p.egp.toLocaleString('en-US')+' EGP</p><ul>'+p.items.map(x=>'<li>'+esc(x[i])+'</li>').join('')+'</ul></article>').join('');
 html=html.replace('<div class="plan-grid" id="planGrid"></div>','<div class="plan-grid" id="planGrid">'+plans+'</div>');
 const extras=data.extras.map(x=>'<article class="extra"><strong>'+esc(x[0][i])+'</strong><span>'+x[1]+' EGP</span></article>').join('');
 html=html.replace('<div class="extras-grid" id="extrasGrid"></div>','<div class="extras-grid" id="extrasGrid">'+extras+'</div>');
 const links='<div class="language-links"><a href="'+prefix+'ar/" lang="ar">العربية</a> <a href="'+prefix+'en/" lang="en">English</a></div>';
 html=html.replace('</header>',links+'</header>');
 if(sub)html=html.replace(/(src|href)="(style\.css|theme\.css|signature\.css|arabesque\.css|arabesque\.js|portfolio\.js|team\.js|studio-console\.css|studio-console\.js|arabesque-art\.svg|logo\.svg|app\.js|depth\.css|depth\.js|login-preview\.html(?:\?view=site)?|tracking\.js|payments\.js|admin\.html|ops\.html)"/g,'$1="../$2"');
 if(base){
  const url=base+'/'+(sub?lang+'/':'');
  const tags='<link rel="canonical" href="'+url+'"><link rel="alternate" hreflang="ar" href="'+base+'/ar/"><link rel="alternate" hreflang="en" href="'+base+'/en/"><link rel="alternate" hreflang="x-default" href="'+base+'/">';
  const ld={'@context':'https://schema.org','@type':'ProfessionalService',name:'ARABESQUE',alternateName:'أرابيسك',url:base+'/',description:desc[lang]};
  html=html.replace('</head>',tags+'<script type="application/ld+json">'+JSON.stringify(ld)+'</script></head>');
 }
 return html;
}
fs.writeFileSync(path.join(root,'index.html'),page('ar',false));
fs.writeFileSync(path.join(root,'studio.html'),page('ar',false));
for(const lang of ['ar','en']){const dir=path.join(root,lang);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),page(lang,true))}
fs.writeFileSync(path.join(root,'robots.txt'),'User-agent: *\nAllow: /\n'+(base?'Sitemap: '+base+'/sitemap.xml\n':''));
if(base){
 const urls=['/','/studio.html','/portal.html','/ar/','/en/'].map(p=>'<url><loc>'+base+p+'</loc></url>').join('');
 fs.writeFileSync(path.join(root,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls+'</urlset>');
}
