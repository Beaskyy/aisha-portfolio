"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, ChevronRight, Menu, X } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { PortraitPlaceholder } from "./portrait-placeholder";
import { CalendarMockup, EmailMockup, ExcelMockup, TrelloMockup } from "./work-mockups";

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Services", "services"],
  ["Work", "work"],
  ["Tools", "tools"],
  ["Contact", "contact"],
] as const;

function ProjectMockup({ kind }: { kind: string }) {
  if (kind === "email") return <EmailMockup />;
  if (kind === "calendar") return <CalendarMockup />;
  if (kind === "excel") return <ExcelMockup />;
  return <TrelloMockup />;
}

export function PortfolioPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? (window.scrollY / height) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Olasupo Aishat, back to top" onClick={closeMenu}>
          <span>OA</span>
          <div><b>Olasupo Aishat</b><small>Virtual Assistant</small></div>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map(([label, id]) => (
            <a href={`#${id}`} key={id}>{label}</a>
          ))}
        </nav>
        <a className="nav-cta" href="#contact">Let&apos;s work together <ArrowUpRight /></a>
        <button className="menu-button" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map(([label, id], index) => (
            <a href={`#${id}`} key={id} onClick={closeMenu}><span>0{index + 1}</span>{label}</a>
          ))}
          <a className="mobile-nav__cta" href="#contact" onClick={closeMenu}>Let&apos;s work together <ArrowUpRight /></a>
        </nav>
      )}

      <main>
        <section className="hero" id="home">
          <div className="hero__copy" data-reveal>
            <p className="eyebrow"><span /> Virtual &amp; Administrative Support</p>
            <h1>Your behind-the-scenes partner for a <em>more organised</em> business.</h1>
            <p className="hero__intro">
              I&apos;m {portfolio.name}, a Virtual Assistant providing reliable administrative and operational support to entrepreneurs, executives, and growing businesses.
            </p>
            <div className="hero__actions">
              <a className="button button--dark" href="#work">Explore my work <ArrowDown /></a>
              <a className="text-link" href="#contact">Let&apos;s work together <ArrowUpRight /></a>
            </div>
          </div>
          <div className="hero__visual" data-reveal>
            <div className="hero__frame">
              <PortraitPlaceholder src="/image1.png" alt="Olasupo Aishat" />
            </div>
            <div className="hero__role">
              <span>01</span>
              <p>Virtual Assistant<br /><b>Lagos, Nigeria</b></p>
            </div>
            <div className="hero__seal" aria-hidden="true"><span>Reliable · Organized · Proactive · </span></div>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="section-heading" data-reveal>
            <p className="eyebrow"><span /> 01 / About</p>
            <h2>The person behind<br />the <em>organisation.</em></h2>
          </div>
          <div className="about__grid">
            <div className="about__portrait" data-reveal>
              <PortraitPlaceholder src="/image2.png" alt="Olasupo Aishat" />
              <p>Olasupo Aishat <span>Virtual Assistant</span></p>
            </div>
            <div className="about__copy" data-reveal>
              <p className="about__lead">
                I am Olasupo Aishat, a Virtual Assistant providing reliable administrative and operational support to entrepreneurs, executives, and growing businesses.
              </p>
              <p>
                I help manage emails and calendars, schedule meetings, conduct online research, handle data entry, organise documents, coordinate tasks, and support project management.
              </p>
              <p>
                My focus is on keeping things organised, improving efficiency, and helping clients make the most of their time.
              </p>
              <blockquote>More than just administrative support, I am a reliable partner committed to your productivity, efficiency, and business growth.</blockquote>
            </div>
            <div className="about__approach" data-reveal>
              {portfolio.approach.map((item, index) => (
                <div key={item}><span>{String(index + 1).padStart(2, "0")}</span><p>{item}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="section-heading section-heading--light" data-reveal>
            <p className="eyebrow"><span /> 02 / Services</p>
            <h2>What I can take<br />off your <em>plate.</em></h2>
          </div>
          <div className="services__list">
            {portfolio.services.map((service) => (
              <article className="service-row" key={service.title} data-reveal>
                <span>{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contact" aria-label={`Discuss ${service.title}`}><ChevronRight /></a>
              </article>
            ))}
          </div>
        </section>

        <section className="work section" id="work">
          <div className="work__heading" data-reveal>
            <div className="section-heading">
              <p className="eyebrow"><span /> 03 / Selected Work</p>
              <h2>Practical work.<br /><em>Clearly organised.</em></h2>
            </div>
            <p>Explore a collection of administrative demonstrations created to show how everyday business tasks can be organised, managed, and made easier.</p>
          </div>
          <div className="projects">
            {portfolio.projects.map((project) => (
              <article className={`project project--${project.kind}`} key={project.title} data-reveal>
                <div className="project__copy">
                  <p className="project__number">Project {project.number}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project__skills">
                    {project.skills.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                </div>
                <div className="project__visual"><ProjectMockup kind={project.kind} /></div>
              </article>
            ))}
          </div>
        </section>

        <section className="tools section" id="tools">
          <div className="section-heading section-heading--center" data-reveal>
            <p className="eyebrow"><span /> 04 / Tools &amp; Technology</p>
            <h2>Familiar tools.<br /><em>Efficient workflows.</em></h2>
          </div>
          <div className="tools__grid" data-reveal>
            {portfolio.tools.map((tool) => (
              <div className="tool" key={tool.name}>
                <span className="tool__mark">
                  <Image src={tool.icon} alt={`${tool.name} logo`} width={36} height={36} unoptimized />
                </span>
                <p>{tool.name}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="certificate section" id="certificate">
          <div className="certificate__copy" data-reveal>
            <p className="eyebrow"><span /> 05 / Certification</p>
            <h2>A foundation for<br /><em>professional support.</em></h2>
            <h3>{portfolio.certificate.title}</h3>
            <p>Issuing organisation</p>
            <b>{portfolio.certificate.issuer}</b>
            <details>
              <summary>View course modules <ChevronRight /></summary>
              <ul>{portfolio.certificate.modules.map((module) => <li key={module}>{module}</li>)}</ul>
            </details>
          </div>
          <div className="certificate__frame" data-reveal>
            <div className="certificate-image">
              <Image
                src="/certificate.png"
                alt="Virtual Assistant Training Certificate from EduCourse Online Learning"
                fill
                sizes="(max-width: 820px) 82vw, 38vw"
              />
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact__top" data-reveal>
            <p className="eyebrow eyebrow--light"><span /> 06 / Contact</p>
            <h2>Let&apos;s make your day-to-day operations <em>easier.</em></h2>
          </div>
          <div className="contact__grid">
            <p data-reveal>
              Whether you need help managing your inbox, organising your schedule, coordinating tasks, or keeping your business operations running smoothly, I&apos;d love to discuss how I can support you.
            </p>
            <div className="contact__links" data-reveal>
              <a href={`mailto:${portfolio.email}`}><span>Email</span><b>{portfolio.email}</b><ArrowUpRight /></a>
              <a href={`tel:${portfolio.phone}`}><span>Phone</span><b>{portfolio.phone}</b><ArrowUpRight /></a>
              <div><span>Location</span><b>{portfolio.location}</b></div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand brand--footer" href="#home"><span>OA</span><div><b>Olasupo Aishat</b><small>Virtual Assistant</small></div></a>
        <p>Virtual Assistant &amp; Administrative Support</p>
        <a href={`mailto:${portfolio.email}`}>{portfolio.email}</a>
        <a className="back-top" href="#home" aria-label="Back to top">Back to top <ArrowUpRight /></a>
        <small>© 2026 Olasupo Aishat</small>
      </footer>
    </>
  );
}
