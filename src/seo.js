export const SITE = "https://ismailmarkhi.dev";
export const PAGES = {
  "/": {
    title:"Ismail Markhi | React & Laravel Web Developer in Morocco",
    description:"Ismail Markhi is a web developer in Morocco working with React, Laravel, PHP and MySQL. Explore selected projects, skills, freelance services and contact details.",
    label:"Home"
  },
  "/projects":{
    title:"Web Development Projects | Ismail Markhi",
    description:"Explore Ismail Markhi’s public React and Laravel projects: FeatureShoes, DayDrop, OrderTrack, interactive courses and dashboards, with source code and live demos.",
    label:"Projects"
  },
  "/about":{
    title:"About Ismail Markhi | Experience & Education",
    description:"My path from retail operations to full-stack web development, Angular and TypeScript training at Gemeni IT, and digital development at ISTA Hay Riad.",
    label:"About"
  },
  "/skills":{
    title:"React, Laravel & Technical Skills | Ismail Markhi",
    description:"Explore Ismail Markhi’s frontend, backend and development toolkit: React, JavaScript, PHP, Laravel, MySQL, Git and technical SEO, plus ongoing learning.",
    label:"Skills"
  },
  "/services":{
    title:"Freelance Web Developer in Morocco | Ismail Markhi",
    description:"Web development services in Morocco and remotely: responsive business websites, React interfaces, Laravel web applications, dashboards and website improvements.",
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
  const image=SITE+"/social-card.jpg";
  const person={"@type":"Person","@id":SITE+"/#person",name:"Ismail Markhi",url:SITE+"/",jobTitle:"Web Developer",sameAs:["https://github.com/IsmailMarkhi","https://www.linkedin.com/in/ismail-markhi-a67033317/"],knowsAbout:["React","Laravel","JavaScript","PHP","MySQL","Web development"]};
  const website={"@type":"WebSite","@id":SITE+"/#website",url:SITE+"/",name:"Ismail Markhi",publisher:{"@id":person["@id"]},inLanguage:"en"};
  const webpage={"@type":path==="/"?"ProfilePage":"WebPage","@id":url+"#page",url,name:page.title,description:page.description,isPartOf:{"@id":website["@id"]},about:{"@id":person["@id"]},inLanguage:"en",primaryImageOfPage:{"@type":"ImageObject",url:image,width:1200,height:630}};
  if(path==="/")webpage.mainEntity={"@id":person["@id"]};
  const graph=[person,website,webpage];
  if(path!=="/"&&!page.noindex)graph.push({"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:SITE+"/"},{"@type":"ListItem",position:2,name:page.label,item:url}]});
  const schema=page.noindex?null:{"@context":"https://schema.org","@graph":graph};
  return {...page,url,image,robots:page.noindex?"noindex, follow":"index, follow, max-image-preview:large",schema};
}
export function seoHead(path){
  const p=getSeo(path),esc=escapeHtml;
  return [
    '<title id="seo-title">'+esc(p.title)+'</title>',
    '<meta id="seo-description" name="description" content="'+esc(p.description)+'">',
    '<meta id="seo-robots" name="robots" content="'+p.robots+'">',
    '<link id="seo-canonical" rel="canonical" href="'+esc(p.url)+'">',
    '<meta id="seo-og-title" property="og:title" content="'+esc(p.title)+'">',
    '<meta id="seo-og-description" property="og:description" content="'+esc(p.description)+'">',
    '<meta id="seo-og-url" property="og:url" content="'+esc(p.url)+'">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Ismail Markhi">',
    '<meta property="og:locale" content="en_US">',
    '<meta property="og:image" content="'+p.image+'">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta property="og:image:alt" content="Ismail Markhi, web developer — React and Laravel">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta id="seo-twitter-title" name="twitter:title" content="'+esc(p.title)+'">',
    '<meta id="seo-twitter-description" name="twitter:description" content="'+esc(p.description)+'">',
    '<meta name="twitter:image" content="'+p.image+'">',
    '<script id="seo-schema" type="application/ld+json">'+(p.schema?JSON.stringify(p.schema).replaceAll("<","\\u003c"):"null")+'</script>'
  ].join("\n    ");
}
export function applySeo(path){
  const p=getSeo(path);
  document.title=p.title;
  const meta=(id,attr,key,val)=>{
    let el=document.getElementById(id);
    if(!el){el=document.createElement("meta");el.id=id;el.setAttribute(attr,key);document.head.appendChild(el);}
    el.setAttribute("content",val);
  };
  meta("seo-description","name","description",p.description);
  meta("seo-robots","name","robots",p.robots);
  meta("seo-og-title","property","og:title",p.title);
  meta("seo-og-description","property","og:description",p.description);
  meta("seo-og-url","property","og:url",p.url);
  meta("seo-twitter-title","name","twitter:title",p.title);
  meta("seo-twitter-description","name","twitter:description",p.description);
  let canonical=document.getElementById("seo-canonical");
  if(!canonical){canonical=document.createElement("link");canonical.id="seo-canonical";canonical.rel="canonical";document.head.appendChild(canonical);}
  canonical.href=p.url;
  let schema=document.getElementById("seo-schema");
  if(!schema){schema=document.createElement("script");schema.id="seo-schema";schema.type="application/ld+json";document.head.appendChild(schema);}
  schema.textContent=JSON.stringify(p.schema);
}
