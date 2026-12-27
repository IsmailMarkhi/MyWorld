import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Braces, BriefcaseBusiness, Check,
  Code2, Database, Download, Github, Globe2, Layers3, LayoutDashboard,
  Mail, Menu, MonitorSmartphone, Search, ShieldCheck, ShoppingBag, Terminal,
  Workflow, X, Zap, Linkedin
} from "lucide-react";
import useSEO from "../hooks/useSEO";
import "../portfolio.css";

const GH = "https://github.com/IsmailMarkhi";
const LINKEDIN = "https://www.linkedin.com/in/ismail-markhi-a67033317/";
const EMAIL = "ismailmarkhi17@gmail.com";

const projects = [
  { id:"order", name:"OrderTrack", category:"Full-stack", type:"Operations dashboard", description:"An order tracking system that brings order states, records and workflow monitoring into one organized interface.", code:GH+"/ordertrack", stack:["React","Laravel","MySQL"], points:["Order lifecycle","Dashboard UI","Backend logic"], visual:"order", color:"mint" },
  { id:"shoes", name:"FeatureShoes", category:"Frontend", type:"E-commerce experience", description:"A responsive football footwear store concept, with product browsing, cart interactions and a checkout experience.", code:GH+"/fsh", demo:"https://markhifs.vercel.app", stack:["React","Tailwind CSS","JavaScript"], points:["Product discovery","Cart flow","Responsive storefront"], visual:"shop", color:"violet" },
  { id:"portfolio", name:"MyWorld", category:"Frontend", type:"Developer portfolio", description:"A personal portfolio rebuilt around selected work, clear service offers, contact pathways and search-friendly pages.", code:GH+"/MyWorld", demo:"https://ismailmarkhi.dev", stack:["React","Vite","SEO"], points:["Accessible navigation","Project gallery","Technical SEO"], visual:"web", color:"sand" },
  { id:"dentist", name:"Dental Clinic", category:"Frontend", type:"Service landing page", description:"A clinic-focused landing page concept designed to explain services and guide visitors toward contact.", code:GH+"/Dentist", demo:"https://dentist-woad.vercel.app/", stack:["JavaScript","HTML","CSS"], points:["Service presentation","Mobile layout","Contact actions"], visual:"clinic", color:"blue" },
  { id:"oop", name:"Python OOP", category:"Learning", type:"Programming practice", description:"A learning project exploring object-oriented programming and structured application logic.", code:GH+"/Poo", stack:["Python","OOP"], points:["Program structure","Object-oriented logic"], visual:"code", color:"sand" },
  { id:"practice", name:"React Practice", category:"Learning", type:"Component experiments", description:"A collection of exercises for strengthening React concepts and reusable interface patterns.", code:GH+"/react-practice-projects", stack:["React","JavaScript"], points:["Components","UI exercises"], visual:"code", color:"violet" },
  { id:"wordpress", name:"WordPress Practice", category:"Learning", type:"CMS exercise", description:"Course practice exploring content management, themes, pages, posts and basic deployment workflows.", code:GH+"/worpress", stack:["WordPress","PHP","MySQL"], points:["Content management","CMS setup"], visual:"web", color:"blue" },
  { id:"clock", name:"Current Time", category:"Learning", type:"Interactive utility", description:"A small real-time clock exercise using JavaScript and frontend styling.", code:GH+"/Current-Time", stack:["HTML","JavaScript","Tailwind CSS"], points:["Time-based updates","DOM interaction"], visual:"clock", color:"mint" },
  { id:"stopwatch", name:"StopWatch", category:"Learning", type:"Interactive utility", description:"Timing and interface interaction practice for a simple stopwatch.", code:GH+"/StopWatch", stack:["HTML","JavaScript","Tailwind CSS"], points:["Timing logic","User interaction"], visual:"clock", color:"blue" },
];

const groups = [
  { title:"Frontend & interfaces", icon:MonitorSmartphone, description:"Responsive interfaces, component systems and practical user flows.", skills:["HTML5","CSS3","JavaScript","React","Tailwind CSS","Inertia.js","Bootstrap","Vite"], status:"Core toolkit" },
  { title:"Backend & data", icon:Database, description:"Application logic, APIs and structured data for business systems.", skills:["PHP","Laravel","MySQL","REST APIs","SQL"], status:"Core toolkit" },
  { title:"Design & delivery", icon:Layers3, description:"From a user interface to a versioned, deployable project.", skills:["Figma","Git","GitHub","GitLab","Responsive design","SEO","Jira"], status:"Core toolkit" },
  { title:"Expanding my stack", icon:Terminal, description:"Tools and disciplines I am actively learning and practicing.", skills:["TypeScript","Node.js","Express","Python","Django","Next.js","MongoDB","Docker","Linux / Fedora"], status:"Developing" },
  { title:"AI & automation", icon:Workflow, description:"Exploring ways to build smarter workflows and AI-assisted software.", skills:["AI integration","Prompt engineering","Workflow automation","Local AI tools","Python automation"], status:"Learning focus" },
  { title:"Engineering fundamentals", icon:ShieldCheck, description:"Building stronger foundations for production-ready applications.", skills:["Web security","Testing","CI/CD","Accessibility","Performance","Cloud deployment"], status:"Learning focus" },
];

const services = [
  { icon:MonitorSmartphone, title:"Websites & landing pages", desc:"Responsive, clear websites that present your business and guide visitors to the next step.", items:["Portfolio and business sites","Landing pages","Responsive redesigns"] },
  { icon:LayoutDashboard, title:"Web applications", desc:"Structured React and Laravel interfaces for day-to-day operations and internal tools.", items:["Dashboards & admin panels","Order tracking interfaces","CRUD and API integration"] },
  { icon:ShoppingBag, title:"E-commerce interfaces", desc:"Modern shopping and product experiences focused on clarity and conversion.", items:["Product catalogs","Cart & checkout UI","Mobile-first layouts"] },
  { icon:Code2, title:"Frontend improvements", desc:"Make an existing interface easier to use, maintain and extend.", items:["React component development","Responsive bug fixes","UI, accessibility & SEO basics"] },
];

const roles = [
  { icon:Braces, title:"Frontend Developer", topic:"Job opportunity", detail:"React • JavaScript • responsive interfaces" },
  { icon:Database, title:"Junior Full-Stack Developer", topic:"Job opportunity", detail:"React • Laravel • PHP • MySQL" },
  { icon:Workflow, title:"AI & Automation projects", topic:"Collaboration", detail:"Learning-focused collaborations and prototypes" },
  { icon:BriefcaseBusiness, title:"Freelance Web Developer", topic:"Other", detail:"Websites • digital products • business tools" }
];

function OutLink({ href, children, className="", ...props }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...props}>{children}</a>;
}
function Button({ children, to, href, secondary=false, ...props }) {
  const className="pf-button"+(secondary?" pf-button-secondary":"");
  if (to) return <Link className={className} to={to} {...props}>{children}</Link>;
  return <a className={className} href={href} {...props}>{children}</a>;
}
function SectionTitle({ label, title, text, action }) {
  return <div className="pf-section-heading"><div><p className="pf-kicker"><span/> {label}</p><h2>{title}</h2>{text&&<p className="pf-description">{text}</p>}</div>{action}</div>;
}

export function PortfolioNav() {
  const [open,setOpen]=useState(false);
  const location=useLocation();
  const links=[["Home","/"],["Work","/projects"],["Skills","/skills"],["Services","/services"]];
  return <header className="pf-nav"><div className="pf-wrap pf-navbar">
    <Link to="/" className="pf-brand" onClick={()=>setOpen(false)}><span className="pf-brandmark">IM<span>.</span></span><span>ISMAIL<span className="pf-brand-last">MARKHI</span></span></Link>
    <nav aria-label="Main navigation" className={open?"pf-navlinks pf-navlinks-open":"pf-navlinks"}>
      {links.map(([label,path])=><NavLink key={path} to={path} end={path==="/"} onClick={()=>setOpen(false)}>{label}</NavLink>)}
      <NavLink to="/contact" className="pf-mobile-contact" onClick={()=>setOpen(false)}>Contact</NavLink>
    </nav>
    <div className="pf-nav-end"><Link to="/contact" className="pf-navcta" aria-current={location.pathname==="/contact"?"page":undefined}>Let's talk <ArrowUpRight size={17}/></Link>
      <button type="button" className="pf-menu" aria-expanded={open} aria-label={open?"Close navigation":"Open navigation"} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div>
  </div></header>;
}

function ProjectVisual({ project }) {
  const visual=project.visual;
  return <div aria-hidden="true" className={"pf-visual pf-visual-"+project.color}>
    <div className="pf-visual-label"><span>{project.type}</span><span>UI concept</span></div>
    {visual==="order"?<div className="pf-mock-dashboard">
      <div className="pf-mock-sidebar"><b>↗ Track.</b><span className="mock-active">Overview</span><span>Orders</span><span>Customers</span><span>Settings</span></div>
      <div className="pf-mock-main"><div className="pf-mock-top"><b>Order overview</b><span>Dashboard</span></div><div className="pf-mock-metrics"><div>Pending<strong>—</strong></div><div>In progress<strong>—</strong></div><div>Delivered<strong>—</strong></div></div><div className="pf-mock-table"><b>Order activity</b>{["Processing","Ready","Delivered"].map((v,i)=><div key={v}><span>Order #{i+1}</span><span>{v}</span><i/></div>)}</div></div>
    </div>:visual==="shop"?<div className="pf-mock-shop"><div className="pf-mock-shopnav"><b>FEATURE / SHOES</b><span>SHOP · CART</span></div><div className="pf-mock-shopbody"><div><small>FOOTBALL COLLECTION</small><strong>BUILT<br/>FOR<br/>PLAY.</strong><span>Explore collection ↗</span></div><div className="pf-shop-tile"><ShoppingBag strokeWidth={1} size={75}/><span>01 / PRODUCT</span></div></div><div className="pf-mock-shopfoot"><span>01 · Browse</span><span>02 · Select</span><span>03 · Checkout</span></div></div>
    :visual==="web"?<div className="pf-mock-web"><div className="pf-mock-top"><b>IM.</b><span>WORK &nbsp; ABOUT &nbsp; CONTACT</span></div><small>INDEPENDENT DEVELOPER</small><strong>MAKE IT<br/>WORK<span>.</span></strong><div className="pf-mock-web-bottom"><span>React × Laravel</span><span>View work ↗</span></div></div>
    :visual==="clinic"?<div className="pf-mock-clinic"><div className="pf-mock-top"><b>CLINIC+</b><span>Services · Contact</span></div><div><small>CARE THAT COUNTS</small><strong>Good care.<br/>Better smiles.</strong><div className="pf-mock-pill">Book an appointment ↗</div></div><div className="pf-clinic-cross">+</div></div>
    :visual==="clock"?<div className="pf-mock-code"><small>interactive utility</small><strong className="pf-mock-clock">00:00<span>:00</span></strong><span>Start &nbsp; / &nbsp; Reset</span></div>
    :<div className="pf-mock-code"><div className="pf-mock-top"><b>~/projects/{project.id}</b><span>● ● ●</span></div><strong><span>function</span> build() {"{"}</strong><strong>&nbsp; return <span>ideas;</span></strong><strong>{"}"}</strong><small>Learning by building.</small></div>}
  </div>;
}

function ProjectCard({ project }) {
  return <article className="pf-project-card">
    <ProjectVisual project={project}/>
    <div className="pf-project-content"><div className="pf-project-meta"><span>{project.category}</span><span>{project.type}</span></div>
    <h3>{project.name}</h3><p>{project.description}</p>
    <div className="pf-project-focus"><span>Focus</span> {project.points.join(" · ")}</div><div className="pf-tags">{project.stack.map(t=><span key={t}>{t}</span>)}</div>
    <div className="pf-project-links"><OutLink href={project.code}><Github size={17}/> Source code <ArrowUpRight size={15}/></OutLink>{project.demo&&<OutLink href={project.demo}>Live demo <ArrowUpRight size={16}/></OutLink>}</div></div>
  </article>;
}

function WorkGallery({ featured=false }) {
  const [filter,setFilter]=useState("All");
  const [query,setQuery]=useState("");
  const list=featured?projects.slice(0,4):projects.filter(p=>(filter==="All"||p.category===filter)&&[p.name,p.description,p.type,p.code,...p.stack].join(" ").toLowerCase().includes(query.toLowerCase().trim()));
  return <section className="pf-section" id="work"><div className="pf-wrap">
    {featured&&<SectionTitle label="Selected work" title="Built to do more." text="A selection of work that demonstrates how I approach interfaces, workflows and web applications." action={<Link to="/projects" className="pf-textlink">All projects <ArrowUpRight size={18}/></Link>}/>}
    {!featured&&<div className="pf-filters"><div className="pf-filter-buttons" aria-label="Filter projects">{["All","Full-stack","Frontend","Learning"].map(x=><button type="button" aria-pressed={filter===x} className={filter===x?"selected":""} onClick={()=>setFilter(x)} key={x}>{x}</button>)}</div><label className="pf-search"><Search size={18}/><input placeholder="Search projects" aria-label="Search projects" value={query} onChange={e=>setQuery(e.target.value)}/></label></div>}
    <div className="pf-project-grid">{list.map(p=><ProjectCard key={p.id} project={p}/>)}</div>
    {list.length===0&&<div className="pf-empty">No projects match. <button onClick={()=>{setFilter("All");setQuery("");}}>Reset filters</button></div>}
  </div></section>;
}

function SkillsGrid({ compact=false }) {
  return <section id="skills" className="pf-section pf-skills-section"><div className="pf-wrap">
    {compact&&<SectionTitle label="Technical toolkit" title="Skills with direction." text="A clear distinction between the tools I use to build projects and the disciplines I’m currently developing." action={<Link to="/skills" className="pf-textlink">Explore skills <ArrowUpRight size={18}/></Link>}/>}
    <div className="pf-skill-grid">{(compact?groups.slice(0,3):groups).map(group=>{const Icon=group.icon;return <article className="pf-skill" key={group.title}><div className="pf-skill-top"><Icon size={27} strokeWidth={1.7}/><span className="pf-skill-status">{group.status}</span></div><h3>{group.title}</h3><p>{group.description}</p><div className="pf-tags">{group.skills.map(t=><span key={t}>{t}</span>)}</div></article>})}</div>
    {compact&&<div className="pf-skill-note"><Workflow size={24}/><div><strong>Looking ahead: AI engineering & automation.</strong><p>Building my knowledge of AI integration, Python automation, security and production deployment.</p></div><Link to="/skills" aria-label="See developing skills"><ArrowUpRight size={24}/></Link></div>}
  </div></section>;
}

function CareerSection() {
  return <section className="pf-section pf-career"><div className="pf-wrap pf-career-layout"><div><p className="pf-kicker"><span/> Career direction</p><h2>Open to the right opportunity.</h2><p className="pf-description">Based in Morocco, interested in joining a team, contributing to real products or collaborating with clients remotely.</p><div className="pf-actions"><Button to="/contact">Discuss an opportunity <ArrowUpRight size={20}/></Button><Button href="/resume.pdf" target="_blank" rel="noopener noreferrer" secondary>View CV <Download size={18}/></Button></div></div><div className="pf-roles">{roles.map(r=>{const Icon=r.icon;return <Link className="pf-role" key={r.title} to={"/contact?topic="+encodeURIComponent(r.topic)}><Icon size={24}/><div><strong>{r.title}</strong><span>{r.detail}</span></div><ArrowUpRight size={20}/></Link>})}</div></div></section>;
}

function ServiceGrid() {
  return <section className="pf-section"><div className="pf-wrap">
    <div className="pf-service-grid">{services.map(s=>{const Icon=s.icon;return <article className="pf-service" key={s.title}><Icon size={30} strokeWidth={1.8}/><h3>{s.title}</h3><p>{s.desc}</p><ul>{s.items.map(i=><li key={i}><Check size={16}/>{i}</li>)}</ul><Link to={"/contact?topic="+encodeURIComponent(s.title)}>Discuss your project <ArrowUpRight size={18}/></Link></article>})}</div>
  </div></section>;
}

function Hero() {
  return <section className="pf-hero"><div className="pf-wrap pf-hero-inner">
    <div className="pf-hero-copy"><div className="pf-availability"><span/> Open to work & freelance projects</div>
      <p className="pf-hero-name">Hi, I'm Ismail Markhi.</p>
      <h1>I build digital<br className="pf-desktop-break"/> products that <em>work<span>.</span></em></h1>
      <p className="pf-hero-description">Full-stack web developer focused on React, Laravel and practical digital experiences. Expanding into AI engineering and automation.</p>
      <div className="pf-actions"><Button to="/projects">Explore my work <ArrowUpRight size={20}/></Button><Button to="/contact" secondary>Hire me <ArrowRight size={20}/></Button></div>
      <div className="pf-hero-socials"><OutLink href={GH}><Github size={18}/> GitHub</OutLink><OutLink href={LINKEDIN}><Linkedin size={18}/> LinkedIn</OutLink><a href="/resume.pdf" target="_blank" rel="noopener noreferrer"><Download size={18}/> CV</a></div>
    </div>
    <aside className="pf-hero-visual"><div className="pf-hero-grid" aria-hidden="true"/><div className="pf-visual-top"><span><span className="pf-live-dot"/> MOROCCO / REMOTE</span><span>PORTFOLIO</span></div>
      <div className="pf-profile-card"><div className="pf-profile-top"><div className="pf-profile-avatar" aria-hidden="true">IM<span>.</span><img src="https://avatars.githubusercontent.com/u/174384306?v=4" alt="" width="68" height="68" onError={e=>{e.currentTarget.style.display="none";}}/></div><div><strong>Ismail Markhi</strong><span>Full-stack web developer</span></div></div><div className="pf-code-block"><div><span>const</span> developer = {"{"}</div><div>&nbsp; focus: <em>"Web development"</em>,</div><div>&nbsp; stack: [<em>"React"</em>, <em>"Laravel"</em>],</div><div>&nbsp; learning: <em>"AI & automation"</em>,</div><div>&nbsp; mindset: <em>"Keep building"</em></div><div>{"}"}</div></div></div>
      <div className="pf-visual-bottom"><div><Code2 size={23}/><span>FRONTEND</span></div><div><Database size={23}/><span>BACKEND</span></div><div><Zap size={23}/><span>AUTOMATION</span></div></div>
    </aside>
  </div><div className="pf-wrap pf-hero-bottom"><span>Design. Develop. Deliver.</span><a href="#work">Scroll to selected work <ArrowDown size={16}/></a></div></section>;
}

function CTA() {
  return <section className="pf-cta"><div className="pf-wrap pf-cta-inner"><div><p className="pf-kicker"><span/> Let's collaborate</p><h2>Have something<br/>worth building?</h2><p>Tell me about your role, idea or project.</p></div><Button to="/contact">Start a conversation <ArrowUpRight size={21}/></Button></div></section>;
}

export function PortfolioHome() {
  useSEO({title:"Ismail Markhi | Full-Stack Web Developer in Morocco",description:"Explore Ismail Markhi’s React and Laravel projects, web development services, technical skills and career interests in full-stack development, AI engineering and automation.",path:"/",schema:"all"});
  return <main className="pf-page"><Hero/><WorkGallery featured/><SkillsGrid compact/><CareerSection/><CTA/></main>;
}

function PageIntro({ title, description, label }) {
  return <section className="pf-page-intro"><div className="pf-wrap"><p className="pf-kicker"><span/> {label}</p><h1>{title}<span>.</span></h1><p>{description}</p></div></section>;
}

export function PortfolioProjects() {
  useSEO({title:"Projects | Ismail Markhi — React & Laravel Portfolio", description:"Browse Ismail Markhi’s full-stack projects, React interfaces, e-commerce concepts and learning experiments with links to available source code and demos.",path:"/projects",schema:"all"});
  return <main className="pf-page"><PageIntro label="Portfolio" title="Selected projects" description="Real projects, experiments and the code behind them. Find work by technology and discipline."/><WorkGallery/><CTA/></main>;
}
export function PortfolioSkills() {
  useSEO({title:"Skills | Ismail Markhi — Full-Stack Developer",description:"Explore Ismail Markhi’s React, Laravel, SQL, design and delivery toolkit, alongside developing skills in AI, automation, security and engineering.",path:"/skills",schema:"all"});
  return <main className="pf-page"><PageIntro label="Capabilities" title="Learning by building" description="Practical skills, a growing engineering toolkit and the next steps in my software development journey."/><SkillsGrid/><CareerSection/><CTA/></main>;
}
export function PortfolioServices() {
  useSEO({title:"Web Development Services | Ismail Markhi",description:"Explore React and Laravel web development services including landing pages, responsive sites, dashboards, product interfaces and frontend improvements.",path:"/services",schema:"all"});
  return <main className="pf-page"><PageIntro label="Services" title="Make your idea work" description="Modern websites, web applications and interfaces designed around what your users and business actually need."/><ServiceGrid/><section className="pf-section pf-process"><div className="pf-wrap"><SectionTitle label="Process" title="From idea to delivery."/><div className="pf-process-grid">{[["01","Understand","Discuss your users, objectives and scope."],["02","Design","Plan the experience and interface."],["03","Build","Implement with clear, maintainable code."],["04","Refine","Review, test and improve before delivery."]].map(([i,h,d])=><article key={i}><span>{i}</span><h3>{h}</h3><p>{d}</p></article>)}</div></div></section><CTA/></main>;
}

export function PortfolioContact() {
  const { search }=useLocation();
  const initialTopic=new URLSearchParams(search).get("topic")||"";
  const [topic,setTopic]=useState(initialTopic);
  const [name,setName]=useState("");
  const [message,setMessage]=useState("");
  const [email,setEmail]=useState("");
  const [opened,setOpened]=useState(false);
  useSEO({title:"Contact Ismail Markhi | Hire a Web Developer",description:"Contact Ismail Markhi for frontend and junior full-stack roles, freelance web development, project collaborations and internships.",path:"/contact",schema:"all"});
  const submit=e=>{e.preventDefault();const body="Hello Ismail,\n\n"+message+"\n\nName: "+name+"\nEmail: "+email;window.location.href="mailto:"+EMAIL+"?subject="+encodeURIComponent(topic||"Project / job inquiry")+"&body="+encodeURIComponent(body);setOpened(true);};
  return <main className="pf-page"><PageIntro label="Contact" title="Let's build together" description="Tell me what you’re working on. I’m open to freelance projects, developer roles, internships and meaningful collaborations."/><section className="pf-section"><div className="pf-wrap pf-contact-grid"><form className="pf-contact-form" onSubmit={submit}><h2>Start a conversation</h2><div className="pf-form-row"><label>Your name<input required value={name} onChange={e=>setName(e.target.value)} autoComplete="name" placeholder="Full name"/></label><label>Email address<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" placeholder="you@example.com"/></label></div><label>What is it about?<select required value={topic} onChange={e=>setTopic(e.target.value)}><option value="">Choose a topic</option>{[...services.map(s=>s.title),"Job opportunity","Internship","Collaboration","Other"].map(t=><option key={t}>{t}</option>)}</select></label><label>Tell me about it<textarea required rows="6" value={message} onChange={e=>setMessage(e.target.value)} placeholder="What do you need, and what would success look like?"/></label><button type="submit" className="pf-button">Open email draft <ArrowUpRight size={20}/></button><p className="pf-form-note" role="status">{opened?"Your email app should open with the draft. Please send it from there, or use the email link.":"This prepares a draft in your email application. Nothing is submitted automatically."}</p></form><aside className="pf-contact-aside"><h2>Connect directly.</h2><p>Prefer a direct message? Choose your usual channel.</p><a href={"mailto:"+EMAIL}><Mail size={24}/><span><strong>Email</strong><small>{EMAIL}</small></span><ArrowUpRight size={20}/></a><OutLink href={LINKEDIN}><Linkedin size={24}/><span><strong>LinkedIn</strong><small>Professional opportunities</small></span><ArrowUpRight size={20}/></OutLink><OutLink href={GH}><Github size={24}/><span><strong>GitHub</strong><small>Source code and projects</small></span><ArrowUpRight size={20}/></OutLink><div className="pf-contact-location"><Globe2 size={22}/> Based in Morocco · Open to remote work</div></aside></div></section></main>;
}

export function PortfolioFooter() {
  return <footer className="pf-footer"><div className="pf-wrap"><div className="pf-footer-main"><div><Link to="/" className="pf-brand"><span className="pf-brandmark">IM<span>.</span></span><span>ISMAIL<span className="pf-brand-last">MARKHI</span></span></Link><p>Full-stack web development.<br/>Building with curiosity and purpose.</p></div><div className="pf-footer-links"><Link to="/projects">Work</Link><Link to="/skills">Skills</Link><Link to="/services">Services</Link><Link to="/contact">Contact</Link><OutLink href={GH}>GitHub <ArrowUpRight size={14}/></OutLink><OutLink href={LINKEDIN}>LinkedIn <ArrowUpRight size={14}/></OutLink></div></div><div className="pf-footer-bottom"><span>© {new Date().getFullYear()} Ismail Markhi</span><span>Morocco · Remote-friendly</span><a href="#main-content">Back to top ↑</a></div></div></footer>;
}

export function PortfolioNotFound() {
  useSEO({title:"Page not found | Ismail Markhi",description:"This page is not available. Return to the portfolio to browse projects, skills and services.",path:useLocation().pathname,noindex:true,schema:"none"});
  return <main className="pf-page"><section className="pf-page-intro"><div className="pf-wrap"><p className="pf-kicker"><span/> 404 · Page not found</p><h1>This page has moved<span>.</span></h1><p>Visit the homepage to explore my work, skills and services.</p><div className="pf-actions" style={{marginTop:24}}><Button to="/">Back to homepage <ArrowUpRight size={20}/></Button></div></div></section></main>;
}
