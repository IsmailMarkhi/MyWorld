import { readFile, writeFile, rm } from "node:fs/promises";
import { resolve } from "node:path";
import { routes, renderPage } from "../.ssr/entry-server.js";

const template=await readFile(resolve("dist/index.html"),"utf8");
if(!template.includes('<meta name="portfolio-seo-placeholder" content="">')&&!template.includes('name="portfolio-seo-placeholder"'))throw new Error("SEO placeholder missing");
if(!template.includes('<div id="root"></div>'))throw new Error("Root placeholder missing");
for(const path of routes){
  const {body,head}=renderPage(path);
  const file=path==="/"?"index.html":path.slice(1)+".html";
  const html=template.replace('<html lang="en"',["/de","/kontakt"].includes(path)?'<html lang="de"':'<html lang="en"').replace(/<meta\s+name="portfolio-seo-placeholder"\s+content=""\s*\/?>/,()=>head).replace('<div id="root"></div>',()=>'<div id="root">'+body+"</div>");
  if(!html.includes("<h1")||html.includes("portfolio-seo-placeholder"))throw new Error("Failed to prerender "+path);
  await writeFile(resolve("dist",file),html);
  console.log("Prerendered",path,"→",file);
}
await rm(resolve(".ssr"),{recursive:true,force:true});

// Keep the old résumé and portfolio screenshots out of the public deployment.
for (const asset of ["resume.pdf", "resume1.pdf", "work/featureshoes.jpg", "work/wor.jpg", "work/dental.jpg"]) {
  await rm(resolve("dist", asset), { force: true });
}
