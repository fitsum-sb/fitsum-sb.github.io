import { useEffect, useState } from "react";
import {
  publications,
  posters,
  recognition,
  selectedEngineering,
  service,
  updates,
  type Link,
  type Publication,
} from "./content";

type Theme = "light" | "dark";

const navigation = [
  { href: "about", label: "about" },
  { href: "news", label: "news" },
  { href: "publications", label: "publications" },
  { href: "research-tools", label: "tools" },
];

function ThemeIcon({ theme }: { theme: Theme }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {theme === "light" ? (
        <path d="M20.5 13.2A8.5 8.5 0 0 1 10.8 3.5a8.5 8.5 0 1 0 9.7 9.7Z" />
      ) : (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </>
      )}
    </svg>
  );
}

function SocialIcon({
  name,
}: {
  name: "email" | "github" | "linkedin" | "scholar";
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === "email" && (
        <>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m3 6 9 7 9-7" />
        </>
      )}
      {name === "github" && (
        <>
          <path d="M9 19c-4.3 1.3-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.9a5.4 5.4 0 0 0-1.5-3.7 5.1 5.1 0 0 0-.1-3.7s-1.2-.4-3.9 1.4a13.4 13.4 0 0 0-7 0C5.1.9 3.9 1.3 3.9 1.3a5.1 5.1 0 0 0-.1 3.7 5.4 5.4 0 0 0-1.5 3.7c0 5.4 3.2 6.6 6.2 6.9a3.4 3.4 0 0 0-.9 2.6V22" />
        </>
      )}
      {name === "linkedin" && (
        <>
          <rect x="2" y="2" width="20" height="20" rx="2" />
          <path d="M7 10v7m5 0v-7m0 3a3 3 0 0 1 6 0v4" />
          <circle cx="7" cy="6.7" r=".7" fill="currentColor" stroke="none" />
        </>
      )}
      {name === "scholar" && (
        <>
          <path d="m1.5 8.5 10.5-6 10.5 6L12 14.5zM5 11v5c3.8 2.8 10.2 2.8 14 0v-5M22.5 8.5V16" />
          <path d="M9 21h6" />
        </>
      )}
    </svg>
  );
}

function LinkList({ links }: { links: Link[] }) {
  if (!links.length) return null;
  return (
    <div className="resource-links">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}

function WorkVisual({
  src,
  alt,
  href,
  fit = "contain",
  poster = false,
}: {
  src?: string;
  alt?: string;
  href?: string;
  fit?: "cover" | "contain";
  poster?: boolean;
}) {
  if (!src) return null;
  return (
    <a
      className={`work-visual work-visual--${fit}`}
      href={href || src}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        poster
          ? `View full poster: ${alt || "Research poster"}`
          : `View ${alt || "project"}`
      }
    >
      <img
        src={src}
        alt={alt || ""}
        loading="lazy"
        decoding="async"
        width="340"
        height="240"
      />
      {poster && <span className="visual-caption">View poster</span>}
    </a>
  );
}

function PublicationEntry({
  publication,
  poster = false,
}: {
  publication: Publication;
  poster?: boolean;
}) {
  const primaryLink = publication.links[0]?.href || publication.image;
  return (
    <article
      className={`publication${publication.image ? " publication--with-image" : ""}`}
    >
      <WorkVisual
        src={publication.image}
        alt={publication.imageAlt}
        href={poster ? publication.image : primaryLink}
        fit={publication.imageFit}
        poster={poster}
      />
      <div className="publication-content">
        <h3>
          {primaryLink ? (
            <a href={primaryLink} target="_blank" rel="noopener noreferrer">
              {publication.title}
            </a>
          ) : (
            publication.title
          )}
        </h3>
        <p className="authors">
          {publication.authors
            .split(/(Fitsum Sileshi Beyene)/g)
            .map((part, index) =>
              part === "Fitsum Sileshi Beyene" ? (
                <strong key={index}>{part}</strong>
              ) : (
                part
              ),
            )}
        </p>
        <p className="publication-venue">
          {publication.venue}
          <span className="publication-year"> · {publication.year}</span>
        </p>
        <LinkList links={publication.links} />
      </div>
    </article>
  );
}

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      return localStorage.getItem("fitsum-theme") === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "light" ? "#ffffff" : "#1b1b1f");
    try {
      localStorage.setItem("fitsum-theme", theme);
    } catch {
      /* Theme works without persistent storage. */
    }
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActiveSection(current.target.id);
      },
      { rootMargin: "-12% 0px -65% 0px" },
    );
    for (const { href } of navigation) {
      const section = document.getElementById(href);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        document.querySelector<HTMLButtonElement>(".menu-button")?.focus();
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <a
            className="site-name"
            href="#about"
            onClick={() => setMenuOpen(false)}
          >
            Fitsum S. Beyene
          </a>
          <div className="header-actions">
            <nav
              id="primary-nav"
              className={menuOpen ? "nav nav--open" : "nav"}
              aria-label="Primary navigation"
            >
              {navigation.map(({ href, label }) => (
                <a
                  key={href}
                  href={`#${href}`}
                  aria-current={activeSection === href ? "location" : undefined}
                  onClick={() => {
                    setMenuOpen(false);
                    setActiveSection(href);
                  }}
                >
                  {label}
                </a>
              ))}
            </nav>
            <button
              className="theme-toggle icon-button"
              type="button"
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              onClick={() =>
                setTheme((current) => (current === "light" ? "dark" : "light"))
              }
            >
              <ThemeIcon theme={theme} />
            </button>
            <button
              className="menu-button icon-button"
              type="button"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="primary-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <path d="m6 6 12 12M6 18 18 6" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main id="main" className="site-main" tabIndex={-1}>
        <section
          id="about"
          className="about-section"
          aria-labelledby="about-heading"
        >
          <header className="about-heading">
            <h1 id="about-heading">Fitsum S. Beyene</h1>
            <p className="about-subtitle">
              Computer vision, multimodal AI, and human–AI interaction.
            </p>
          </header>
          <div className="about-layout">
            <div className="biography">
              <p>
                I am a Ph.D. candidate in{" "}
                <a
                  href="https://www.eecs.psu.edu/departments/EECS-Departments-Computer-Science-Engineering3.aspx"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Computer Science and Engineering
                </a>{" "}
                at{" "}
                <a
                  href="https://www.psu.edu/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  The Pennsylvania State University
                </a>
                , where I conduct research with{" "}
                <a
                  href="https://www.ime.psu.edu/department/directory-detail-g.aspx?q=cld5070"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Prof. Christopher L. Dancy
                </a>{" "}
                at the{" "}
                <a
                  href="https://thicc-lab.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  THiCC Lab
                </a>
                .
              </p>
              <p>
                My research focuses on{" "}
                <strong>
                  computer vision, multimodal AI, and human–AI interaction
                </strong>
                . Drawing on cognitive theories of learning and decision-making,
                I build human-in-the-loop systems and reproducible evaluation
                pipelines.
              </p>
              <p>
                I study uncertainty, calibration, and human correction to
                understand how human judgment can improve the reliability and
                evaluation of visual and multimodal AI systems.
              </p>
              <p className="availability">
                Available for Summer 2027 opportunities.{" "}
                <a href="mailto:fsb5110@psu.edu">Get in touch</a>.
              </p>
            </div>
            <aside className="profile" aria-label="Profile and social links">
              <img
                className="profile-photo"
                src="/assets/profile.webp"
                alt="Profile portrait"
                width="970"
                height="1280"
                fetchPriority="high"
                decoding="async"
              />
              <div className="profile-links" aria-label="Profile links">
                <a
                  href="mailto:fsb5110@psu.edu"
                  aria-label="Email"
                  title="Email"
                >
                  <SocialIcon name="email" />
                </a>
                <a
                  href="https://github.com/FII78"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <SocialIcon name="github" />
                </a>
                <a
                  href="https://www.linkedin.com/in/fitsum-sileshi"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <SocialIcon name="linkedin" />
                </a>
                <a
                  href="https://scholar.google.com/citations?user=_zQLZUYAAAAJ&amp;hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Scholar"
                  title="Google Scholar"
                >
                  <SocialIcon name="scholar" />
                </a>
              </div>
              <a className="profile-email" href="mailto:fsb5110@psu.edu">
                fsb5110@psu.edu
              </a>
            </aside>
          </div>
        </section>

        <section
          id="news"
          className="content-section news-section"
          aria-labelledby="news-heading"
        >
          <h2 id="news-heading">news</h2>
          <ul className="news-list">
            {updates.map((item) => (
              <li className="news-item" key={`${item.date}-${item.text}`}>
                <time>{item.date}</time>
                <p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.text}
                    </a>
                  ) : (
                    item.text
                  )}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="publications"
          className="content-section"
          aria-labelledby="publications-heading"
        >
          <h2 id="publications-heading">publications</h2>
          <h3 className="subsection-title">Peer-reviewed papers</h3>
          <div className="publication-list">
            {publications.map((publication) => (
              <PublicationEntry
                publication={publication}
                key={publication.title}
              />
            ))}
          </div>
          <h3 className="subsection-title">Posters</h3>
          <div className="publication-list">
            {posters.map((poster) => (
              <PublicationEntry
                publication={poster}
                poster
                key={`${poster.year}-${poster.title}`}
              />
            ))}
          </div>
        </section>

        <section
          id="research-tools"
          className="content-section tools-section"
          aria-labelledby="tools-heading"
        >
          <h2 id="tools-heading">tools</h2>
          <p className="section-note">Selected engineering work.</p>
          <div className="tool-list">
            {selectedEngineering.map((work) => (
              <article
                className={`tool-entry${work.image ? " tool-entry--with-image" : ""}`}
                key={work.name}
              >
                <WorkVisual
                  src={work.image}
                  alt={work.imageAlt}
                  href={work.links[0]?.href}
                  fit={work.imageFit}
                />
                <div className="tool-content">
                  <h3>{work.name}</h3>
                  <p className="tool-role">{work.role}</p>
                  <p>{work.description}</p>
                  <LinkList links={work.links} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="academic-details">
          <section
            className="content-section"
            aria-labelledby="service-heading"
          >
            <h2 id="service-heading">academic service</h2>
            <ul className="detail-list">
              {service.map((item) => (
                <li key={`${item.year}-${item.title}`}>
                  <span className="detail-year">{item.year}</span>
                  <div>
                    <h3>{item.title}</h3>
                    {item.conferences ? (
                      <ul className="conference-list">
                        {item.conferences.map((conference) => (
                          <li key={conference.label}>
                            {conference.href ? (
                              <a
                                href={conference.href}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {conference.label}
                              </a>
                            ) : (
                              conference.label
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p>
                        {item.href ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {item.organization}
                          </a>
                        ) : (
                          item.organization
                        )}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <section
            className="content-section"
            aria-labelledby="recognition-heading"
          >
            <h2 id="recognition-heading">recognition</h2>
            <ul className="detail-list">
              {recognition.map((item) => (
                <li key={`${item.year}-${item.title}`}>
                  <span className="detail-year">{item.year}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item.organization}
                        </a>
                      ) : (
                        item.organization
                      )}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <span>© {new Date().getFullYear()} Fitsum S. Beyene</span>
          <a href="#about">Back to top</a>
        </div>
      </footer>
    </>
  );
}

export default App;
