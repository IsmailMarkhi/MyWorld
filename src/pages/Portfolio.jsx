import { useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Menu, X, Linkedin, Globe2 } from "lucide-react";
import Studio from "../components/Studio";
import Contact from "../components/Contact";
import Horizon from "../components/Horizon";
import ServiceArt from "../components/ServiceArt";
import House from "../components/House";
import { LINKEDIN, skills, services, vision } from "./work";

const contactUrl = (topic) => "/contact?topic=" + encodeURIComponent(topic);
const nav = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Skills", "/skills"],
  ["About", "/about"],
  ["Vision", "/vision"],
];

function External({ href, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}
function Brand() {
  const de = useGerman();
  return (
    <Link
      to={de ? "/de" : "/"}
      className="brand"
      aria-label={de ? "Ismail Markhi Startseite" : "Ismail Markhi home"}
    >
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
function useGerman() {
  return ["/de", "/kontakt"].includes(useLocation().pathname);
}
export function PortfolioNav() {
  const de = useGerman();
  const { pathname, search } = useLocation();
  const home = ["/", "/de"].includes(pathname);
  const contact = de ? "/kontakt" : "/contact";
  const target = pathname === contact ? (de ? "/contact" : "/kontakt") + search : de ? "/" : "/de";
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
          aria-label={de ? (menu ? "Menü schließen" : "Menü öffnen") : menu ? "Close menu" : "Open menu"}
          aria-expanded={menu}
          aria-controls="main-nav"
        >
          {menu ? <X /> : <Menu />}
        </button>
        <nav
          id="main-nav"
          aria-label={de ? "Hauptnavigation" : "Main navigation"}
          className={menu ? "open" : ""}
        >
          {de
            ? [
                ["Studio", "studio"],
                ["Leistungen", "leistungen"],
                ["Über mich", "profil"],
                ["Vision", "vision"],
              ].map(([name, id]) => (
                <Link key={id} to={"/de#" + id}>
                  {name}
                </Link>
              ))
            : nav.map(([name, to]) => (
                <NavLink key={name} to={to} end>
                  {name}
                </NavLink>
              ))}
          <NavLink className="mobile-contact" to={contact}>
            {de ? "Kontakt" : "Contact"}
          </NavLink>
        </nav>
        <Link
          className="language"
          to={target}
          lang={de ? "en" : "de"}
          aria-label={de ? "English" : "Deutsch"}
        >
          <Globe2 size={16} />
          {de ? "EN" : "DE"}
        </Link>
        <Link className="nav-talk" to={contact}>
          {de ? "Kontakt" : "Get in touch"} <ArrowUpRight size={17} />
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

function PortraitIntro({ de = false }) {
  const ask = (topic) => (de ? "/kontakt" : "/contact") + "?topic=" + encodeURIComponent(topic);
  return (
    <section className="identity" aria-labelledby="my-name">
      <div className="container identity-grid">
        <div className="profile-copy">
          <p className="eyebrow">
            <i /> {de ? "Verfügbar · Marokko" : "Available for work · Morocco"}
          </p>
          <h1 id="my-name">
            Ismail <em>Markhi</em>
          </h1>
          <p className="profession">
            {de
              ? "Full-Stack · KI · Digitale Produkte"
              : "Full-stack · AI engineering · Digital products"}
          </p>
          <p className="positioning">
            {de
              ? "Ich entwickle Webanwendungen mit React und Laravel und begleite digitale Produkte vom ersten Entwurf bis zum Launch. In der KI-Entwicklung lerne ich, wann ein Modell eine Entscheidung abgeben sollte."
              : "I build web apps with React and Laravel and help creators launch digital products. I’m learning AI engineering by testing when a model should ask a person for help."}
          </p>
          <div className="actions">
            <Link className="primary-button" to={ask("Job opportunity")}>
              {de ? "Stelle anbieten" : "Discuss a role"} <ArrowUpRight size={18} />
            </Link>
            <Link className="secondary" to={ask("Freelance inquiry")}>
              {de ? "Angebot anfragen" : "Request a quote"} <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="profile-nav">
            <Link to={de ? "/de#studio" : "/#studio"}>
              {de ? "KI testen" : "Try the AI demo"} <ArrowRight size={15} />
            </Link>
            <Link to={de ? "/de#leistungen" : "/#services"}>
              {de ? "Leistungen" : "Services"} <ArrowRight size={15} />
            </Link>
            <External href={LINKEDIN}>
              LinkedIn <ArrowUpRight size={15} />
            </External>
          </div>
        </div>
        <div className="arch">
          <img
            src="/ismail.webp"
            width="840"
            height="1050"
            fetchPriority="high"
            alt={
              de
                ? "Ismail Markhi vor einem goldenen Mosaik"
                : "Portrait of Ismail Markhi against a gold and teal mosaic"
            }
          />
          <svg aria-hidden="true" viewBox="0 0 100 100">
            {[0, 22.5, 45, 67.5].map((angle) => (
              <rect
                key={angle}
                x="17"
                y="17"
                width="66"
                height="66"
                transform={`rotate(${angle} 50 50)`}
              />
            ))}
            <path d="M50 7 Q54 46 93 50 Q54 54 50 93 Q46 54 7 50 Q46 46 50 7" />
          </svg>
        </div>
      </div>
      <div className="stack-band">
        <div className="container">
          {["React", "TypeScript", "Laravel", "MySQL", "Python", "Angular"].map((name) => (
            <span key={name}>{name}</span>
          ))}
          <Link to={de ? "/de#profil" : "/skills"}>
            {de ? "Erfahrung" : "All skills"} <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function PortfolioHome() {
  return (
    <Page>
      <PortraitIntro />
      <Studio />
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
            Working in retail taught me why a stock count has to be right when a customer is waiting. I
            took that experience into full-stack training at ISTA Hay Riad and built Angular components
            with the remote team at Gemeni IT. I’m also learning German.
          </p>
          <Link className="text-link" to="/about">
            Experience & education <ArrowRight size={17} />
          </Link>
        </div>
        <div className="capabilities">
          <h2>What I can do</h2>
          <ul>
            {skills.slice(0, 6).map(([name], i) => (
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
      <House />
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
export function PortfolioContact({ de = false }) {
  return <Contact de={de} linkedIn={LINKEDIN} services={services.map((s) => s.topic)} />;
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
  const de = useGerman();
  return (
    <footer className="container footer">
      <Brand />
      <span>
        <Globe2 size={15} /> {de ? "Marokko" : "Morocco"} · Remote
      </span>
      <Socials />
      <Link className="text-link" to={de ? "/kontakt" : "/contact"}>
        {de ? "Kontakt" : "Contact"} <ArrowUpRight size={15} />
      </Link>
    </footer>
  );
}

export function GermanHome() {
  return (
    <Page>
      <PortraitIntro de />
      <Studio de />
      <section className="container section" id="leistungen" tabIndex={-1}>
        <div className="section-title">
          <h2>
            Leistungen<span>.</span>
          </h2>
        </div>
        <div className="service-grid">
          {[
            [
              "apps",
              "Webanwendungen",
              "Ich entwickle Oberflächen mit React, APIs mit Laravel und Datenbanken mit MySQL. So kann ein Team zum Beispiel Bestellungen prüfen und Bestände aktualisieren.",
              "Web application",
            ],
            [
              "launch",
              "Digitale Produkte",
              "Ich gestalte Produktseiten für Smartphones, plane eine aussagekräftige Vorschau und verbinde die Seite mit deinem bestehenden Shop.",
              "Product launch",
            ],
            [
              "content",
              "Content und Marketing",
              "Ich entwickle ein Kurzvideo mit zwei Einstiegen, einem konkreten Beispiel und einem klaren nächsten Schritt für die Zuschauer.",
              "Content and marketing",
            ],
          ].map(([kind, name, copy, topic], i) => (
            <Link className="service-card" key={kind} to={"/kontakt?topic=" + encodeURIComponent(topic)}>
              <div className="service-number">
                <span className="counter">0{i + 1}</span>
                <ArrowUpRight size={21} />
              </div>
              <ServiceArt kind={kind} />
              <h3>{name}</h3>
              <p>{copy}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="container section split" id="profil" tabIndex={-1}>
        <div>
          <p className="eyebrow">
            <b />
            Über mich
          </p>
          <h2>
            Vom Handel zur Software<span>.</span>
          </h2>
          <p className="body-copy">
            Im Einzelhandel habe ich Kunden beraten und den Warenbestand geprüft. Heute nutze ich diese
            Erfahrung, wenn ich Onlineshops und interne Werkzeuge entwickle.
          </p>
          <p className="body-copy">
            Bei Gemeni IT habe ich in einem Remote-Team mit Angular und TypeScript gearbeitet. Am ISTA
            Hay Riad in Marokko habe ich mich auf Full-Stack-Entwicklung spezialisiert (2024–2026).
          </p>
        </div>
        <div>
          <h2>Was ich lerne</h2>
          <p className="body-copy">
            Ich lerne Deutsch und beschäftige mich mit KI-Entwicklung. Besonders interessiert mich, wie
            ein Team falsche Vorschläge eines Modells erkennt und korrigiert.
          </p>
          <p className="body-copy">
            Auf dem Fußballplatz spiele ich gern als zweite Spitze. Am liebsten starte ich in die Lücke,
            bevor der Pass kommt.
          </p>
          <Socials />
        </div>
      </section>
      <section className="outlook" id="vision" tabIndex={-1}>
        <div className="container">
          <div>
            <p className="eyebrow">
              <b />
              Meine Vision
            </p>
            <h2>
              Mehr Zeit für Kunden<span>.</span>
            </h2>
            <p className="body-copy">
              Ein kleiner Laden in Marokko sollte Bestände nur einmal ändern müssen. Der Onlineshop und
              das Team sollten danach denselben Stand sehen, auch auf einem einfachen Smartphone.
            </p>
            <Link className="text-link" to="/kontakt">
              Kontakt aufnehmen <ArrowUpRight size={16} />
            </Link>
          </div>
          <Horizon />
        </div>
      </section>
      <section className="container end">
        <h2>
          Zusammenarbeiten<span>.</span>
        </h2>
        <Link className="primary-button" to="/kontakt">
          Nachricht schreiben <ArrowUpRight size={16} />
        </Link>
      </section>
    </Page>
  );
}
