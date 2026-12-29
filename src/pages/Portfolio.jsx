import { useRef, useState, useSyncExternalStore } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Download,
  Menu,
  X,
  Search,
  Github,
  Linkedin,
  Plus,
  Globe2,
} from "lucide-react";
import Contact from "../components/Contact";
import Knot from "../components/Knot";
import { GH, LINKEDIN, projects, skills, services } from "./work";

const contactUrl = (topic) => "/contact?topic=" + encodeURIComponent(topic);
const findWork = (name) => "/projects?q=" + encodeURIComponent(name);
const nav = [
  ["Home", "/"],
  ["Work", "/projects"],
  ["About", "/about"],
  ["Skills", "/skills"],
  ["Services", "/services"],
];

function External({ href, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}
function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Ismail Markhi home">
      <svg width="52" height="34" viewBox="0 0 52 34" aria-hidden="true">
        <path
          fill="currentColor"
          d="M0 30 5 4h7L7 30zm11 0 5-26h7l4 14L37 4h7l-5 26h-7l2.7-14L26 28h-3l-3.1-12L17.4 30Z"
        />
        <path fill="var(--accent)" d="M43 23h7l-1.4 7h-7Z" />
      </svg>
    </Link>
  );
}
export function PortfolioNav() {
  const [menu, setMenu] = useState(false);
  const toggle = useRef(null);
  return (
    <header
      className="site-header"
      onKeyDown={(e) => {
        if (e.key === "Escape" && menu) {
          setMenu(false);
          toggle.current.focus();
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenu(false);
      }}
    >
      <div
        className="container nav-row"
        onClickCapture={(e) => {
          if (e.target.closest("a")) setMenu(false);
        }}
      >
        <Brand />
        <button
          type="button"
          className="mobile-toggle"
          ref={toggle}
          onClick={() => setMenu(!menu)}
          aria-label={menu ? "Close menu" : "Open menu"}
          aria-expanded={menu}
          aria-controls="main-nav"
        >
          {menu ? <X /> : <Menu />}
        </button>
        <nav id="main-nav" aria-label="Main navigation" className={menu ? "open" : ""}>
          {nav.map(([name, to]) => (
            <NavLink key={name} to={to} end>
              {name}
            </NavLink>
          ))}
          <NavLink className="mobile-contact" to="/contact">
            Contact
          </NavLink>
        </nav>
        <Link className="nav-talk" to="/contact">
          Get in touch <ArrowUpRight size={17} />
        </Link>
      </div>
    </header>
  );
}
function Socials() {
  return (
    <div className="profile-links">
      <External href={GH}>
        <Github size={17} /> GitHub
      </External>
      <External href={LINKEDIN}>
        <Linkedin size={17} /> LinkedIn
      </External>
    </div>
  );
}
function ContactLinks() {
  return (
    <div className="actions">
      <Link className="primary-button" to={contactUrl("Freelance project")}>
        Start a project <ArrowUpRight size={18} />
      </Link>
      <Link className="secondary" to={contactUrl("Job opportunity")}>
        Discuss a role <ArrowUpRight size={18} />
      </Link>
    </div>
  );
}
function EndContact() {
  return (
    <section className="container end">
      <div>
        <p className="eyebrow">
          <i /> Available for work
        </p>
        <h2>
          Let’s work together<span>.</span>
        </h2>
      </div>
      <ContactLinks />
    </section>
  );
}
function Page({ children }) {
  return (
    <main id="main-content" tabIndex={-1} className="page">
      {children}
    </main>
  );
}

function Heading({ title, kicker, description }) {
  return (
    <header className="container heading">
      <p className="eyebrow">
        <b /> {kicker}
      </p>
      <h1>
        {title}
        <span>.</span>
      </h1>
      <p>{description}</p>
    </header>
  );
}
function WorkLinks({ item }) {
  return (
    <div className="links">
      {item.demo && (
        <External href={item.demo}>
          Live site <ArrowUpRight size={15} />
        </External>
      )}
      {item.repo && (
        <External href={GH + "/" + item.repo}>
          Source code <Github size={15} />
        </External>
      )}
      {!item.repo && !item.demo && (
        <Link to={contactUrl("Web application")}>
          Ask about this project <ArrowUpRight size={16} />
        </Link>
      )}
    </div>
  );
}
function Card({ item }) {
  return (
    <article className={"project " + item.tone}>
      <Link className="shot" to={findWork(item.name)} aria-label={"Explore " + item.name}>
        <img
          loading="lazy"
          decoding="async"
          width="1280"
          height="840"
          src={item.image}
          alt={item.name + " website"}
        />
      </Link>
      <div className="card-title">
        <h3>
          <Link to={findWork(item.name)}>{item.name}</Link>
        </h3>
        <External href={item.demo} aria-label={"Open " + item.name + " website"}>
          <ArrowUpRight size={23} />
        </External>
      </div>
      <p>{item.summary}</p>
      <p className="metadata">{item.stack.join("  /  ")}</p>
    </article>
  );
}
function Intro() {
  return (
    <section className="container hero">
      <div>
        <p className="eyebrow">
          <i /> Available for work
        </p>
        <h1>
          Ismail
          <br /> Markhi<span>.</span>
        </h1>
        <h2>Full-stack web developer</h2>
        <p className="bio">
          Based in Morocco. I build storefronts, dashboards and interactive tools with React and Laravel.
        </p>
        <div className="actions">
          <Link className="primary-button" to="/#work">
            View my work <ArrowDown size={18} />
          </Link>
          <External className="secondary" href="/resume.pdf">
            Résumé <Download size={17} />
          </External>
        </div>
      </div>
      <Knot />
    </section>
  );
}
function Title({ title, link, to }) {
  return (
    <div className="section-title">
      <h2>{title}</h2>
      <Link className="text-link" to={to}>
        {link}
        <ArrowUpRight size={18} />
      </Link>
    </div>
  );
}
function JobLinks() {
  return (
    <div className="job-list">
      {[
        ["Frontend developer", "Job opportunity"],
        ["Junior full-stack developer", "Job opportunity"],
        ["Internship / junior software engineering", "Internship"],
        ["Freelance web development", "Freelance project"],
      ].map(([name, topic]) => (
        <Link key={name} to={contactUrl(topic)}>
          {name} <ArrowUpRight size={17} />
        </Link>
      ))}
    </div>
  );
}
export function PortfolioHome() {
  return (
    <Page>
      <Intro />
      <section className="container section" id="work">
        <Title title="Selected work" link={"All projects (" + projects.length + ")"} to="/projects" />
        <div className="showcase">
          {projects
            .filter((item) => item.section === "showcase")
            .map((item) => (
              <Card item={item} key={item.name} />
            ))}
        </div>
      </section>
      <section className="band">
        <div className="container section">
          <Title title="Behind the interface" link="All skills" to="/skills" />
          {projects
            .filter((item) => item.section === "systems")
            .map((item) => (
              <Link key={item.name} className="systems" to={findWork(item.name)}>
                <strong>{item.name}</strong>
                <span>{item.type}</span>
                <span>{item.stack.slice(0, 3).join(" / ")}</span>
                <ArrowUpRight />
              </Link>
            ))}
        </div>
      </section>
      <section className="container section split">
        <div>
          <p className="eyebrow">
            <b /> Background
          </p>
          <h2>
            From retail to code<span>.</span>
          </h2>
          <p className="body-copy">
            Working in retail taught me what happens after someone clicks “order”. That’s why I build the
            tools behind the counter as well as the storefront.
          </p>
          <Link className="text-link" to="/about">
            Experience & education <ArrowRight size={17} />
          </Link>
        </div>
        <JobLinks />
      </section>
      <EndContact />
    </Page>
  );
}

function ProjectList({ initialQuery }) {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState(initialQuery);
  const list = projects.filter(
    (p) =>
      (filter === "All" || p.category === filter) &&
      [p.name, p.category, p.type, p.summary, p.repo, ...p.stack]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  function reset() {
    setQuery("");
    setFilter("All");
  }
  return (
    <section className="container catalogue" aria-label="Project archive">
      <div className="filters">
        <div role="group" aria-label="Project category">
          {["All", "Full-stack", "Frontend", "Learning apps", "Practice"].map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => {
                setFilter(item);
                setQuery("");
              }}
            >
              {item}
            </button>
          ))}
        </div>
        <label>
          <Search size={17} />
          <input
            aria-label="Search projects"
            type="search"
            placeholder="Search work or tools"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <div className="results">
        <span role="status">
          {list.length} {list.length === 1 ? "project" : "projects"}
        </span>
        {(query || filter !== "All") && <button onClick={reset}>Reset search</button>}
      </div>
      <div className="projects-grid">
        {list.map((item) => (
          <article key={item.name}>
            <details open={list.length === 1 || undefined}>
              <summary>
                <span className="counter">{String(projects.indexOf(item) + 1).padStart(2, "0")}</span>
                <strong>{item.name}</strong>
                <span>{item.type}</span>
                <Plus size={22} />
              </summary>
              <div className="project-info">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name + " preview"}
                    loading="lazy"
                    width="1280"
                    height="840"
                  />
                )}
                <div>
                  <p>{item.summary}</p>
                  <p>{item.detail}</p>
                  <div className="metadata">{item.stack.join(" / ")}</div>
                  <WorkLinks item={item} />
                </div>
              </div>
            </details>
          </article>
        ))}
      </div>
      {!list.length && (
        <p className="empty">No projects match that search. Try a technology like React or PHP.</p>
      )}
    </section>
  );
}
const subscribe = () => () => {};
export function PortfolioProjects() {
  const { search } = useLocation();
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const requested = ready ? new URLSearchParams(search).get("q") : null;
  // Retired project links fall back to the archive without echoing the old title.
  const initial = projects.find((item) => item.name === requested)?.name || "";
  return (
    <Page>
      <Heading
        title="Work"
        kicker="Project archive"
        description="Explore my sites, full-stack applications and experiments. Open a project for the details, code or live demo."
      />
      <ProjectList key={initial} initialQuery={initial} />
      <EndContact />
    </Page>
  );
}
export function PortfolioAbout() {
  return (
    <Page>
      <Heading
        title="About me"
        kicker="Morocco · Open to remote work"
        description="I’m Ismail Markhi, a full-stack developer. I like working on both sides of a product, from the screen a customer sees to the tools a team uses to manage it."
      />
      <div className="container background">
        <section>
          <h2>Experience</h2>
          <div>
            <article>
              <p className="metadata">Gemeni IT · Remote</p>
              <h3>Software development trainee</h3>
              <p>
                I worked in an Agile team on Angular and TypeScript components. We shared code, broke
                screens into reusable pieces and worked on changes together.
              </p>
            </article>
            <article>
              <p className="metadata">Retail & operations</p>
              <h3>Sales and inventory</h3>
              <p>
                I worked with customers, negotiated sales, handled cash and kept track of stock alongside
                my studies. That experience informs how I design catalogs and order dashboards.
              </p>
            </article>
          </div>
        </section>
        <section>
          <h2>Education</h2>
          <div>
            <article>
              <p className="metadata">2024–2026 · ISTA Hay Riad / OFPPT</p>
              <h3>Digital Development</h3>
              <p>Specialized Technician program in full-stack web development.</p>
            </article>
            <article>
              <p className="metadata">2024</p>
              <h3>Baccalaureate in Physical Sciences</h3>
            </article>
          </div>
        </section>
        <section>
          <h2>Opportunities</h2>
          <div>
            <JobLinks />
            <div className="actions">
              <External className="secondary" href="/resume.pdf">
                Résumé <Download size={17} />
              </External>
              <Socials />
            </div>
          </div>
        </section>
      </div>
      <EndContact />
    </Page>
  );
}

export function PortfolioSkills() {
  return (
    <Page>
      <Heading
        title="Skills"
        kicker="Tools & methods"
        description="React and Laravel are my main tools. Here’s how I use them, what else I’ve worked with and what I’m learning."
      />
      <div className="container rows">
        {skills.map(([name, copy, tools, work], i) => (
          <section key={name}>
            <span className="counter">0{i + 1}</span>
            <h2>{name}</h2>
            <div>
              <p>{copy}</p>
              <p>{tools}</p>
              {i < 5 && (
                <Link className="text-link" to={findWork(work)}>
                  Explore {work} <ArrowUpRight size={16} />
                </Link>
              )}
            </div>
          </section>
        ))}
      </div>
      <EndContact />
    </Page>
  );
}
export function PortfolioServices() {
  return (
    <Page>
      <Heading
        title="Services"
        kicker="Freelance work"
        description="Start with a website, add a feature to an existing app or build a tool for your team."
      />
      <div className="container rows services">
        {services.map(([name, copy, scope, topic, work], i) => (
          <section key={name}>
            <span className="counter">0{i + 1}</span>
            <h2>{name}</h2>
            <div>
              <p>{copy}</p>
              <p>{scope}</p>
              <div className="links">
                <Link to={contactUrl(topic)}>
                  Discuss your project <ArrowUpRight size={15} />
                </Link>
                <Link to={findWork(work)}>
                  See {work} <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </section>
        ))}
      </div>
      <EndContact />
    </Page>
  );
}
export function PortfolioContact() {
  return <Contact github={GH} linkedIn={LINKEDIN} services={services.map((s) => s[3])} />;
}
export function PortfolioNotFound() {
  return (
    <Page>
      <Heading title="Page not found" kicker="Error 404" description="That address is unavailable." />
      <div className="container section">
        <Link className="primary-button" to="/">
          Homepage <ArrowRight size={17} />
        </Link>
      </div>
    </Page>
  );
}
export function PortfolioFooter() {
  return (
    <footer className="container footer">
      <Brand />
      <span>
        <Globe2 size={15} /> Morocco · Remote
      </span>
      <Socials />
      <Link className="text-link" to="/contact">
        Contact <ArrowUpRight size={15} />
      </Link>
    </footer>
  );
}
