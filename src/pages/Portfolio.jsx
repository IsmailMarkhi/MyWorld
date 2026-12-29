import { useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Menu, X, Linkedin, Globe2 } from "lucide-react";
import Contact from "../components/Contact";
import Horizon from "../components/Horizon";
import ServiceArt from "../components/ServiceArt";
import House from "../components/House";
import { LINKEDIN, skills, services, vision } from "./work";

const contactUrl = (topic) => "/contact?topic=" + encodeURIComponent(topic);
const nav = [
  ["Home", "/"],
  ["Services", "/services"],
  ["What I can do", "/skills"],
  ["About", "/about"],
  ["My vision", "/vision"],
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
  const home = useLocation().pathname === "/";
  const [menu, setMenu] = useState(false);
  const toggle = useRef(null);
  return (
    <header
      className={home ? "site-header home-header" : "site-header"}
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
      <External href={LINKEDIN}>
        <Linkedin size={17} /> LinkedIn
      </External>
    </div>
  );
}
function ContactLinks() {
  return (
    <div className="actions">
      <Link className="primary-button" to={contactUrl("Freelance inquiry")}>
        Request a quote <ArrowUpRight size={18} />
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
          <i /> Morocco · Available for work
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
const highlights = [
  [
    "launch",
    "Launch a product",
    "Start with one product, a mobile sales page and three short video ideas to bring people to it.",
  ],
  [
    "content",
    "Create a campaign",
    "Show the product in action. I plan the opening shot, the demonstration and the next step.",
  ],
  ["apps", "Build a web app", "Turn a repetitive task into a dashboard your team can use from a phone."],
];

function ServiceOverview() {
  return (
    <section className="container section" id="services" tabIndex={-1}>
      <div className="section-title">
        <h2>
          Services<span>.</span>
        </h2>
        <Link className="text-link" to="/services">
          All services <ArrowRight size={17} />
        </Link>
      </div>
      <div className="service-grid">
        {highlights.map(([id, name, copy], i) => (
          <Link className="service-card" key={id} to={"/services#" + id}>
            <div className="service-number">
              <span className="counter">0{i + 1}</span>
              <ArrowUpRight size={21} />
            </div>
            <ServiceArt kind={id} />
            <h3>{name}</h3>
            <p>{copy}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

function VisionStatement({ full = false }) {
  const Title = full ? "h1" : "h2";
  return (
    <section className="outlook">
      <div className="container">
        <div>
          <p className="eyebrow">
            <b /> My vision
          </p>
          <Title>
            Small teams.
            <br />
            Bigger reach<span>.</span>
          </Title>
          <p className="body-copy">
            I want a two-person shop in Morocco to have the same command of its stock, orders and
            customer service as a national retailer.
          </p>
          {!full && (
            <Link className="text-link" to="/vision">
              Read my vision <ArrowRight size={17} />
            </Link>
          )}
        </div>
        <Horizon />
      </div>
    </section>
  );
}

function JobLinks() {
  return (
    <div className="job-list">
      {[
        ["Frontend developer", "Job opportunity"],
        ["Junior full-stack developer", "Job opportunity"],
        ["Software engineering internship", "Internship"],
        ["Freelance web development", "Freelance inquiry"],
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
      <House />
      <ServiceOverview />
      <section className="container section split">
        <div>
          <p className="eyebrow">
            <b /> About me
          </p>
          <h2>
            From retail to code<span>.</span>
          </h2>
          <p className="body-copy">
            I’ve served customers and counted stock. Now I work on both sides of the screen, from the
            video that gets someone interested to the software that keeps an order moving.
          </p>
          <Link className="text-link" to="/about">
            Experience & education <ArrowRight size={17} />
          </Link>
        </div>
        <div className="capabilities">
          <h2>What I can do</h2>
          <ul>
            {skills.slice(0, 4).map(([name], i) => (
              <li key={name}>
                <span className="counter">0{i + 1}</span>
                {name}
              </li>
            ))}
          </ul>
          <Link className="text-link" to="/skills">
            Skills & tools <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <VisionStatement />
      <EndContact />
    </Page>
  );
}

export function PortfolioVision() {
  return (
    <Page>
      <VisionStatement full />
      <div className="container rows">
        {vision.map(([name, copy], i) => (
          <section key={name}>
            <span className="counter">0{i + 1}</span>
            <h2>{name}</h2>
            <div>
              <p>{copy}</p>
            </div>
          </section>
        ))}
      </div>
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
        description="I’m Ismail Markhi, a full-stack web developer based in Morocco. I learned how a shop works from behind the counter. Now I build software for the people on both sides of it."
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
          <h2>Outside the editor</h2>
          <div>
            <article>
              <p className="metadata">Content creator</p>
              <h3>Show the useful part first</h3>
              <p>
                I plan short videos around one question a buyer would ask. For a digital product, I’d put
                the file on screen and show what someone can do with it.
              </p>
            </article>
            <article>
              <p className="metadata">Football player</p>
              <h3>Playing off the striker</h3>
              <p>
                I like to read the pitch before I receive the ball. A quick change of direction and a
                short touch can open up a run behind the defense.
              </p>
            </article>
            <article>
              <p className="metadata">In training</p>
              <h3>AI engineering</h3>
              <p>
                I’m learning to evaluate the answers a model gives and design workflows where a person
                checks the result before it goes public.
              </p>
            </article>
          </div>
        </section>
        <section>
          <h2>Opportunities</h2>
          <div>
            <JobLinks />
            <div className="actions">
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
        title="What I can do"
        kicker="Tools & methods"
        description="I build with React and Laravel. I also plan the content that brings people to a page and the next step they can take there."
      />
      <div className="container rows">
        {skills.map(([name, copy, tools], i) => (
          <section key={name}>
            <span className="counter">0{i + 1}</span>
            <h2>{name}</h2>
            <div>
              <p>{copy}</p>
              <p>{tools}</p>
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
        kicker="For clients"
        description="Start with one product, one page and one audience. Or bring me a problem in your existing store or web app. Choose a service to start a conversation."
      />
      <div className="container rows services">
        {services.map(({ id, name, copy, scope, topic }, i) => (
          <section key={id} id={id} tabIndex={-1}>
            <span className="counter">0{i + 1}</span>
            <h2>{name}</h2>
            <div>
              <p>{copy}</p>
              <p>{scope}</p>
              <div className="links">
                <Link to={contactUrl(topic)} aria-label={"Ask about this service — " + name}>
                  Ask about this service <ArrowUpRight size={15} />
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
  return <Contact linkedIn={LINKEDIN} services={services.map((s) => s.topic)} />;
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
