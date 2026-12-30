export const SITE = "https://ismailmarkhi.dev";
const german=path=>["/de","/kontakt"].includes(path);
const shares = {
  "/": ["Ismail Markhi | Full-Stack & AI", "I build web apps and digital products."],
  "/de": ["Ismail Markhi | Full-Stack-Entwickler", "Web-Apps, KI-Demos und digitale Produkte."],
  "/contact": ["Contact Ismail Markhi", "Discuss a role or request a quote."],
  "/kontakt": ["Kontakt | Ismail Markhi", "Stelle anbieten oder Angebot anfragen."],
  "/services": ["Services | Ismail Markhi", "Web development and product launches."],
  "/skills": ["Skills | Ismail Markhi", "React, Laravel, TypeScript and more."],
  "/about": ["About Ismail Markhi", "My training and experience in web development."],
  "/vision": ["My vision | Ismail Markhi", "Building useful software for small teams."]
};
export const PAGES = {
  "/de":{title:"Ismail Markhi | Full-Stack-Entwicklung und digitale Produkte",description:"Full-Stack-Entwickler aus Marokko. Entdecke meine Arbeit mit React und Laravel, teste das KI-Beispiel und plane einen Produktstart.",label:"Startseite"},
  "/kontakt":{title:"Kontakt | Ismail Markhi",description:"Kontakt für Stellenangebote, digitale Produkte, Webanwendungen und KI-Prototypen mit Ismail Markhi.",label:"Kontakt"},
  "/": {
    title:"Ismail Markhi | Full-Stack Developer, AI & Digital Products",
    description:"Explore Ismail Markhi’s React and Laravel skills, try a bilingual AI classifier and download a digital product checklist. Based in Morocco and open to remote work.",
    label:"Home"
  },
  "/vision":{
    title:"My Vision for Small Teams | Ismail Markhi",
    description:"How Ismail Markhi wants to help small teams in Morocco manage daily work through accessible interfaces, connected software and thoughtful automation.",
    label:"My vision"
  },
  "/about":{
    title:"About Ismail Markhi | Experience & Education",
    description:"My path from retail operations to full-stack web development, Angular and TypeScript training at Gemeni IT, and digital development at ISTA Hay Riad.",
    label:"About"
  },
  "/skills":{
    title:"React, Laravel & Technical Skills | Ismail Markhi",
    description:"Explore Ismail Markhi’s frontend, backend and development toolkit including React, JavaScript, PHP, Laravel, MySQL, Git and technical SEO, plus ongoing learning.",
    label:"What I can do"
  },
  "/services":{
    title:"Freelance Web Developer in Morocco | Ismail Markhi",
    description:"Work with Ismail Markhi on digital product launches, short-form content, dropshipping catalogs, mobile websites and React or Laravel dashboards.",
    label:"Services"
  },
  "/contact":{
    title:"Contact Ismail Markhi | Web Developer in Morocco",
    description:"Contact Ismail Markhi for a junior frontend or full-stack role, internship, freelance React or Laravel web development, or collaboration.",
    label:"Contact"
  }
};
const fallback={title:"Page not found | Ismail Markhi",description:"This page is not available. Explore Ismail Markhi’s web development portfolio.",label:"Page not found",noindex:true};
const escapeHtml=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
export function getSeo(pathname){
  const path=pathname==="/"?"/":pathname.replace(/\/+$/,"");
  const page=PAGES[path]||fallback;
  const url=SITE+(PAGES[path]?path:"/404");
  const image=SITE+"/ismail-studio-v2.jpg";
  const person={"@type":"Person","@id":SITE+"/#person",name:"Ismail Markhi",url:SITE+"/",jobTitle:"Web Developer",sameAs:["https://www.linkedin.com/in/ismail-markhi-a67033317/"],knowsAbout:["React","Laravel","JavaScript","PHP","MySQL","Web development"]};
  const website={"@type":"WebSite","@id":SITE+"/#website",url:SITE+"/",name:"Ismail Markhi",publisher:{"@id":person["@id"]},inLanguage:"en"};
  const webpage={"@type":(path==="/"||path==="/de")?"ProfilePage":"WebPage","@id":url+"#page",url,name:page.title,description:page.description,isPartOf:{"@id":website["@id"]},about:{"@id":person["@id"]},inLanguage:german(path)?"de":"en",primaryImageOfPage:{"@type":"ImageObject",url:image,width:1200,height:630}};
  webpage.inLanguage=german(path)?"de":"en";
  if(path==="/"||path==="/de")webpage.mainEntity={"@id":person["@id"]};
  const graph=[person,website,webpage];
  if(path!=="/"&&path!=="/de"&&!page.noindex)graph.push({"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:german(path)?"Startseite":"Home",item:SITE+(german(path)?"/de":"/")},{"@type":"ListItem",position:2,name:page.label,item:url}]});
  const schema=page.noindex?null:{"@context":"https://schema.org","@graph":graph};
  const [shareTitle,shareDescription]=shares[path] || [page.title,page.description];
  const locale=german(path)?"de_DE":"en_US";
  const alt=german(path)?"Ismail Markhi vor einem goldenen Mosaik":"Ismail Markhi against a gold and teal mosaic";
  return {...page,url,image,shareTitle,shareDescription,locale,alt,robots:page.noindex?"noindex, follow":"index, follow, max-image-preview:large",schema};
}
export function seoHead(path){
  const p=getSeo(path),esc=escapeHtml;
  return [
    '<title id="seo-title">'+esc(p.title)+'</title>',
    '<meta id="seo-description" name="description" content="'+esc(p.description)+'">',
    '<meta id="seo-robots" name="robots" content="'+p.robots+'">',
    '<link id="seo-canonical" rel="canonical" href="'+esc(p.url)+'">',
    '<meta id="seo-og-title" property="og:title" content="'+esc(p.shareTitle)+'">',
    '<meta id="seo-og-description" property="og:description" content="'+esc(p.shareDescription)+'">',
    '<meta id="seo-og-url" property="og:url" content="'+esc(p.url)+'">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Ismail Markhi">',
    '<meta id="seo-locale" property="og:locale" content="'+p.locale+'">',
    '<meta property="og:image" content="'+p.image+'">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta property="og:image:type" content="image/jpeg">',
    '<meta id="seo-alt" property="og:image:alt" content="'+esc(p.alt)+'">',
    '<meta id="seo-x-alt" name="twitter:image:alt" content="'+esc(p.alt)+'">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta id="seo-twitter-title" name="twitter:title" content="'+esc(p.shareTitle)+'">',
    '<meta id="seo-twitter-description" name="twitter:description" content="'+esc(p.shareDescription)+'">',
    '<meta name="twitter:image" content="'+p.image+'">',
    '<script id="seo-schema" type="application/ld+json">'+(p.schema?JSON.stringify(p.schema).replaceAll("<","\\u003c"):"null")+'</script>'
  ].join("\n    ");
}
export function applySeo(path){
  const p=getSeo(path);
  document.documentElement.lang=german(path)?"de":"en";
  document.title=p.title;
  const meta=(id,attr,key,val)=>{
    let el=document.getElementById(id);
    if(!el){el=document.createElement("meta");el.id=id;el.setAttribute(attr,key);document.head.appendChild(el);}
    el.setAttribute("content",val);
  };
  meta("seo-description","name","description",p.description);
  meta("seo-robots","name","robots",p.robots);
  meta("seo-og-title","property","og:title",p.shareTitle);
  meta("seo-og-description","property","og:description",p.shareDescription);
  meta("seo-og-url","property","og:url",p.url);
  meta("seo-twitter-title","name","twitter:title",p.shareTitle);
  meta("seo-twitter-description","name","twitter:description",p.shareDescription);
  meta("seo-locale","property","og:locale",p.locale);
  meta("seo-alt","property","og:image:alt",p.alt);
  meta("seo-x-alt","name","twitter:image:alt",p.alt);
  let canonical=document.getElementById("seo-canonical");
  if(!canonical){canonical=document.createElement("link");canonical.id="seo-canonical";canonical.rel="canonical";document.head.appendChild(canonical);}
  canonical.href=p.url;
  let schema=document.getElementById("seo-schema");
  if(!schema){schema=document.createElement("script");schema.id="seo-schema";schema.type="application/ld+json";document.head.appendChild(schema);}
  schema.textContent=JSON.stringify(p.schema);
}
