import { useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Download, Menu, X, Search } from "lucide-react";

import Contact from "../components/Contact";
import Knot from "../components/Knot";

const GH = "https://github.com/IsmailMarkhi";
const LINKEDIN = "https://www.linkedin.com/in/ismail-markhi-a67033317/";

const projects = [
  {
    id: "featureshoes",
    name: "FeatureShoes",
    category: "Frontend",
    summary:
      "Football footwear storefront with product listing, cart, and responsive checkout interface.",
    code: GH + "/fsh",
    demo: "https://markhifs.vercel.app/products",
    stack: ["React", "JavaScript", "Tailwind CSS"],
    detail: "E-commerce interface",
    image: "/work/featureshoes.jpg",
  },
  {
    id: "ordertrack",
    name: "OrderTrack",
    category: "Full-stack",
    summary:
      "An order tracking application split into frontend and backend, designed to organize orders and their changing states.",
    code: GH + "/ordertrack",
    stack: ["React", "Laravel", "MySQL"],
    detail: "Order management system",
  },
  {
    id: "dentist",
    name: "Dental clinic",
    category: "Frontend",
    summary:
      "Responsive dental practice landing page focused on services and a clear contact journey.",
    code: GH + "/Dentist",
    demo: "https://dentist-woad.vercel.app/",
    stack: ["JavaScript", "HTML", "CSS"],
    detail: "Business landing page",
  },
  {
    id: "myworld",
    name: "MyWorld",
    category: "Frontend",
    summary:
      "This portfolio: React components, client-side navigation and pre-rendered, search-friendly public pages.",
    code: GH + "/MyWorld",
    demo: "https://ismailmarkhi.dev/",
    stack: ["React", "Vite", "Static HTML"],
    detail: "Personal portfolio",
  },
  {
    id: "react",
    name: "React practice",
    category: "Practice",
    summary:
      "A collection of small React exercises for developing component and state-management skills.",
    code: GH + "/react-practice-projects",
    stack: ["React", "JavaScript"],
    detail: "Learning project",
  },
  {
    id: "oop",
    name: "OOP practice",
    category: "Practice",
    summary: "Programming exercises exploring object-oriented concepts and application logic.",
    code: GH + "/Poo",
    stack: ["OOP", "Programming"],
    detail: "Learning project",
  },
  {
    id: "wordpress",
    name: "WordPress practice",
    category: "Practice",
    summary: "Exploration of website content management and publishing workflows.",
    code: GH + "/worpress",
    stack: ["WordPress", "CMS"],
    detail: "Learning project",
  },
  {
    id: "clock",
    name: "Current time",
    category: "Practice",
    summary: "An interactive clock displaying the current date and time.",
    code: GH + "/Current-Time",
    stack: ["HTML", "JavaScript", "CSS"],
    detail: "Web utility",
  },
  {
    id: "stopwatch",
    name: "Stopwatch",
    category: "Practice",
    summary: "A small JavaScript timing application with start, stop and reset interactions.",
    code: GH + "/StopWatch",
    stack: ["HTML", "JavaScript", "CSS"],
    detail: "Web utility",
  },
];
const skillGroups = [
  {
    title: "Frontend",
    description: "Responsive website and application development.",
    skills: [
      "React",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Inertia.js",
      "Bootstrap",
      "Vite",
    ],
  },
  {
    title: "Backend & data",
    description: "Application logic, APIs and relational databases.",
    skills: ["PHP", "Laravel", "MySQL", "SQL", "REST APIs"],
  },
  {
    title: "Development workflow",
    description: "Design, version control, collaboration and deployment.",
    skills: ["Git", "GitHub", "GitLab", "Figma", "Jira", "Responsive design", "Technical SEO"],
  },
  {
    title: "Currently learning",
    description: "Extending my engineering knowledge through coursework and personal practice.",
    skills: [
      "TypeScript",
      "Node.js",
      "Express",
      "Python",
      "Django",
      "Next.js",
      "MongoDB",
      "Docker",
      "Linux / Fedora",
      "Testing",
      "Web security",
      "AI integration",
      "Automation",
      "CI/CD",
    ],
  },
];
const roles = [
  ["Frontend developer", "Job opportunity"],
  ["Junior full-stack developer", "Job opportunity"],
  ["Internship / junior software engineering", "Internship"],
  ["Freelance web development", "Freelance project"],
];
const contactUrl = (topic) => "/contact?topic=" + encodeURIComponent(topic);

function ContactLinks() {
  return (
    <div className="intro-actions">
      <Link to={contactUrl("Freelance project")} className="primary-button">
        Start a project <ArrowRight size={17} />
      </Link>
      <Link to={contactUrl("Job opportunity")} className="plain-link">
        Discuss a role <ArrowUpRight size={17} />
      </Link>
    </div>
  );
}

const services = [
  {
    name: "Business websites and landing pages",
    description: "Clean, accessible sites for a business, service, portfolio or product.",
    deliverables: [
      "Responsive layout",
      "Clear navigation",
      "Contact and conversion paths",
      "On-page SEO setup",
    ],
    topic: "Website or landing page",
  },
  {
    name: "Web applications and dashboards",
    description:
      "React and Laravel interfaces for working with records, orders and everyday business workflows.",
    deliverables: [
      "React user interface",
      "Laravel / PHP backend",
      "MySQL data models",
      "API integration",
    ],
    topic: "Web application",
  },
  {
    name: "E-commerce interfaces",
    description:
      "Frontend development for product catalogs, shopping flows and store presentation.",
    deliverables: [
      "Product pages",
      "Catalog browsing",
      "Cart interactions",
      "Responsive checkout UI",
    ],
    topic: "E-commerce interface",
  },
  {
    name: "Existing website improvements",
    description: "Improve an existing frontend without starting from scratch.",
    deliverables: [
      "UI refinements",
      "Mobile responsiveness",
      "React component updates",
      "Technical SEO basics",
    ],
    topic: "Website improvements",
  },
];

function External({ href, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

function Project({ project, large = false }) {
  return (
    <article className={"work-item" + (large ? " work-large" : "")}>
      {project.image && (
        <External
          href={project.demo}
          className="work-image"
          aria-label={project.name + " live website"}
        >
          <img
            src={project.image}
            alt={"Screenshot of the " + project.name + " product catalog"}
            width="1180"
            height="780"
            loading="lazy"
            decoding="async"
          />
        </External>
      )}
      <div className="work-info">
        <span className="work-type">{project.detail}</span>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <ul className="tech-list" aria-label="Technologies">
          {project.stack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="work-links">
          <External href={project.code}>
            Source code <ArrowUpRight size={14} />
          </External>
          {project.demo && (
            <External href={project.demo}>
              Visit website <ArrowUpRight size={14} />
            </External>
          )}
        </div>
      </div>
    </article>
  );
}

export function PortfolioNav() {
  const [menu, setMenu] = useState(false);
  const toggle = useRef(null);
  function onKeyDown(event) {
    if (event.key === "Escape" && menu) {
      setMenu(false);
      toggle.current?.focus();
    }
  }
  return (
    <header
      className="site-header"
      onKeyDown={onKeyDown}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenu(false);
      }}
    >
      <div className="container header-inner">
        <Link to="/" className="wordmark" onClick={() => setMenu(false)}>
          Ismail Markhi<span>.</span>
        </Link>
        <button
          ref={toggle}
          className="mobile-toggle"
          type="button"
          onClick={() => setMenu(!menu)}
          aria-expanded={menu}
          aria-controls="nav-links"
          aria-label={menu ? "Close menu" : "Open menu"}
        >
          {menu ? <X size={24} /> : <Menu size={24} />}
        </button>
        <nav
          id="nav-links"
          className={menu ? "nav-links is-open" : "nav-links"}
          aria-label="Main navigation"
        >
          {[
            ["Home", "/"],
            ["Work", "/projects"],
            ["Skills", "/skills"],
            ["Services", "/services"],
            ["Contact", "/contact"],
          ].map(([name, to]) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={() => setMenu(false)}>
              {name}
            </NavLink>
          ))}
        </nav>
        <a className="nav-cv" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
          CV <Download size={15} />
        </a>
      </div>
    </header>
  );
}

function PageHead({ title, description, shape }) {
  return (
    <header className="page-heading container">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {shape && (
        <div aria-hidden="true" className={"layers " + shape}>
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      )}
    </header>
  );
}

function EndContact() {
  return (
    <section className="contact-strip container">
      <div>
        <h2>Let’s work together.</h2>
        <p>Open to junior roles, internships and freelance projects.</p>
      </div>
      <ContactLinks />
    </section>
  );
}

export function PortfolioHome() {
  return (
    <main id="main-content" tabIndex={-1} className="page">
      <section className="home-intro container">
        <div className="intro-main">
          <p className="intro-location">
            <span aria-hidden="true" /> Available for work · Morocco / Remote
          </p>
          <h1>
            Ismail Markhi<span>.</span>
          </h1>
          <h2>Full-stack web developer</h2>
          <p className="intro-copy">
            I build websites and web apps with React, Laravel and MySQL, from product catalogs to
            tools that help teams track orders.
          </p>
          <ContactLinks />
          <div className="profile-links">
            <Link to="/projects">
              View work <ArrowRight size={14} />
            </Link>
            <External href={GH}>
              GitHub <ArrowUpRight size={14} />
            </External>
            <External href={LINKEDIN}>
              LinkedIn <ArrowUpRight size={14} />
            </External>
            <External href="/resume.pdf">
              Résumé <Download size={14} />
            </External>
          </div>
        </div>
        <Knot />
      </section>
      <section className="container featured">
        <div className="section-heading">
          <div>
            <h2>Selected work</h2>
            <p>Explore the code or try a live demo.</p>
          </div>
          <Link to="/projects" className="plain-link">
            All projects <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="featured-grid">
          <Project project={projects[0]} large />
          <div className="other-projects">
            {[projects[1], projects[2], projects[3]].map((p) => (
              <Project key={p.id} project={p} />
            ))}
          </div>
        </div>
      </section>
      <section className="container skills-summary">
        <div className="section-heading">
          <div>
            <h2>Technical skills</h2>
            <p>My development toolkit and ongoing learning.</p>
          </div>
          <Link to="/skills" className="plain-link">
            All skills <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="skills-row">
          {skillGroups.slice(0, 3).map((g) => (
            <div key={g.title}>
              <h3>{g.title}</h3>
              <p>{g.skills.join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container career">
        <div>
          <h2>What I'm looking for</h2>
          <p>
            Opportunities to contribute to real products, strengthen my engineering skills and work
            with other developers.
          </p>
        </div>
        <ul>
          {roles.map(([r, topic]) => (
            <li key={r}>
              <Link to={contactUrl(topic)}>
                {r}
                <ArrowUpRight size={17} />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <EndContact />
    </main>
  );
}

export function PortfolioProjects() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const list = projects.filter(
    (p) =>
      (filter === "All" || p.category === filter) &&
      [p.name, p.summary, p.detail, p.code, ...p.stack]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <main id="main-content" tabIndex={-1} className="page">
      <PageHead
        shape="sheets"
        title="Projects"
        description="Web applications, responsive websites and practice projects. Explore the code or visit an available demo."
      />
      <section className="container projects-section">
        <div className="filters">
          <div className="filters-buttons" aria-label="Filter projects">
            {["All", "Full-stack", "Frontend", "Practice"].map((x) => (
              <button
                type="button"
                className={filter === x ? "active" : ""}
                aria-pressed={filter === x}
                onClick={() => setFilter(x)}
                key={x}
              >
                {x}
              </button>
            ))}
          </div>
          <label className="search">
            <Search size={18} />
            <input
              aria-label="Search projects"
              placeholder="Search projects"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </div>
        <div className="projects-grid">
          {list.map((p) => (
            <Project project={p} key={p.id} />
          ))}
        </div>
        {!list.length && (
          <p className="empty">
            No matching projects.{" "}
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setFilter("All");
              }}
            >
              Reset search
            </button>
          </p>
        )}
      </section>
      <EndContact />
    </main>
  );
}

export function PortfolioSkills() {
  return (
    <main id="main-content" tabIndex={-1} className="page">
      <PageHead
        shape="stack"
        title="Technical skills"
        description="The languages, frameworks and tools I work with, along with technologies I am actively developing."
      />
      <section className="container skills-list">
        {skillGroups.map((g) => (
          <article key={g.title}>
            <div>
              <h2>{g.title}</h2>
              <p>{g.description}</p>
            </div>
            <ul>
              {g.skills.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <EndContact />
    </main>
  );
}

export function PortfolioServices() {
  return (
    <main id="main-content" tabIndex={-1} className="page">
      <PageHead
        shape="fan"
        title="Web development services"
        description="Practical frontend and full-stack development for small businesses, teams, and individual projects."
      />
      <section className="container services-list">
        {services.map((s) => (
          <article key={s.name}>
            <div>
              <h2>{s.name}</h2>
              <p>{s.description}</p>
              <Link to={contactUrl(s.topic)} className="plain-link">
                Discuss your project <ArrowUpRight size={16} />
              </Link>
            </div>
            <ul>
              {s.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <EndContact />
    </main>
  );
}

const serviceTopics = services.map((service) => service.topic);

export function PortfolioContact() {
  return <Contact github={GH} linkedIn={LINKEDIN} services={serviceTopics} />;
}

export function PortfolioNotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="page">
      <PageHead
        title="Page not found"
        description="This address does not exist. Return to the portfolio to view projects, skills and services."
      />
      <div className="container not-found">
        <Link className="primary-button" to="/">
          Homepage <ArrowRight size={17} />
        </Link>
      </div>
    </main>
  );
}

export function PortfolioFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <Link className="wordmark" to="/">
            Ismail Markhi<span>.</span>
          </Link>
          <p>Web developer · Morocco</p>
        </div>
        <div className="footer-links">
          <Link to="/projects">Work</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
          <External href={GH}>
            GitHub <ArrowUpRight size={13} />
          </External>
          <External href={LINKEDIN}>
            LinkedIn <ArrowUpRight size={13} />
          </External>
        </div>
        <p className="copyright">© {new Date().getUTCFullYear()} Ismail Markhi</p>
      </div>
    </footer>
  );
}
