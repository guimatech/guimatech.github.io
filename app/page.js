"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import CareerCounter from "./career-counter";
import ThemeToggle from "./theme-toggle";
import { translations } from "./translations";

const technologies = [
  {
    name: "Java",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  },
  {
    name: "Spring",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
  },
  {
    name: "Python",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  {
    name: "JavaScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "TypeScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  {
    name: "AWS",
    icon: "/icons/aws.svg",
  },
  {
    name: "Azure",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg",
  },
  {
    name: "Terraform",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg",
  },
  {
    name: "Docker",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  {
    name: "Kubernetes",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-original.svg",
  },
  {
    name: "PostgreSQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  { name: "Microservices" },
  {
    name: "PHP",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
  },
];

const experience = [
  {
    role: "Rockstar Developer · Senior Software Engineer",
    company: "Critical TechWorks · BMW Group",
  },
  {
    role: "Senior Software Engineer",
    company: "Capgemini Engineering · Vodafone",
  },
  {
    role: "Tech Lead · Software Engineer",
    company: "NTT DATA · Serasa, Itaú",
  },
  {
    role: "Software Engineer Specialist",
    company: "Dock",
  },
];

const projects = [
  {
    name: "Clone TabNews",
    tech: ["Next.js", "React", "PostgreSQL", "Jest"],
    href: "https://github.com/guimatech/clone-tabnews",
  },
  {
    name: "Clone TabNews IA",
    tech: ["Next.js", "React", "IA", "Vitest"],
    href: "https://github.com/guimatech/clone-tabnews-ia",
  },
  {
    name: "TalkTime",
    tech: ["Next.js", "PostgreSQL", "Tailwind", "Electron"],
    href: "https://github.com/guimatech/talktime",
    video: "https://youtu.be/S7AfmnLxnws?si=gSAYcxepo3MDMA8u",
  },
  {
    name: "Natixis Transaction Scheduler",
    tech: ["Java", "Spring", "REST", "Arquitetura"],
    href: "https://github.com/guimatech/natixis-transaction-scheduler",
  },
];

const articles = [
  {
    title: "Como XP continua fazendo sentido na era dos agentes de IA",
    date: "2026-04-10",
    href: "https://www.linkedin.com/pulse/como-xp-continua-fazendo-sentido-na-era-dos-agentes-de-guimarães--y9jbe/",
  },
  {
    title: "Trabalhar com TI vai além de lidar com o computador",
    date: "2020-05-06",
    href: "https://www.linkedin.com/pulse/trabalhar-com-ti-vai-além-de-lidar-o-computador-lucas-guimarães-/",
  },
  {
    title: "Git para quando dá ruim",
    date: "2021-02-05",
    href: "https://www.linkedin.com/pulse/git-para-quando-dá-ruim-lucas-guimarães-/",
  },
  {
    title: "Fluxo de trabalho no Scrum",
    date: "2019-05-05",
    href: "https://www.linkedin.com/pulse/fluxo-de-trabalho-scrum-lucas-guimarães-/",
  },
];

const certificates = [
  {
    title: "Certificação LinkedIn · 1",
    src: "/certificates/certificate-1.jpg",
  },
  {
    title: "Certificação LinkedIn · 2",
    src: "/certificates/certificate-2.jpg",
  },
  {
    title: "Certificação LinkedIn · 3",
    src: "/certificates/certificate-3.jpg",
  },
  {
    title: "Certificação LinkedIn · 4",
    src: "/certificates/certificate-4.png",
  },
  {
    title: "Certificação LinkedIn · 5",
    src: "/certificates/certificate-5.jpg",
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path
        d="M3.75 2h8.5c.69 0 1.25.56 1.25 1.25v8.5c0 .69-.56 1.25-1.25 1.25h-8.5C3.06 13 2.5 12.44 2.5 11.75v-8.5C2.5 2.56 3.06 2 3.75 2Zm.75 7.25 5.25-5.25h-2.5l-5 5L4.5 11.25l5-5v2.5L4.5 13.75h2.5L12.25 8.5v2.5l-5.25 5.25H4.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function subscribeToLanguage(callback) {
  window.addEventListener("portfolio-language-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("portfolio-language-change", callback);
    window.removeEventListener("storage", callback);
  };
}

function getLanguage() {
  const saved = window.localStorage.getItem("portfolio-language");
  return Object.hasOwn(translations, saved) ? saved : "en";
}

function getServerLanguage() {
  return "en";
}

export default function Home() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [year, setYear] = useState(null);
  const certificateDialog = useRef(null);
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getLanguage,
    getServerLanguage,
  );
  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = t.lang;
  }, [t.lang]);

  useEffect(() => {
    function updateYear() {
      setYear(new Date().getFullYear());
    }

    const frame = window.requestAnimationFrame(updateYear);
    const timer = window.setInterval(updateYear, 60 * 60 * 1000);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearInterval(timer);
    };
  }, []);

  function changeLanguage(event) {
    window.localStorage.setItem("portfolio-language", event.target.value);
    window.dispatchEvent(new Event("portfolio-language-change"));
  }

  function openCertificate(certificate, index) {
    setSelectedCertificate({ ...certificate, number: index + 1 });
    certificateDialog.current.showModal();
  }

  return (
    <>
      <header className="topbar">
        <nav className="nav shell" aria-label={t.navigation}>
          <a className="brand" href="#top" aria-label={t.home}>
            <span className="brand-mark">LG</span>
            <span>Lucas Guimarães</span>
          </a>
          <div className="nav-links">
            <a href="#experience">{t.experienceNav}</a>
            <a href="#projects">{t.projectsNav}</a>
            <a href="#writing">{t.articlesNav}</a>
          </div>
          <select
            className="language-select"
            aria-label={t.language}
            value={language}
            onChange={changeLanguage}
          >
            <option value="en">EN</option>
            <option value="pt">PT</option>
            <option value="es">ES</option>
          </select>
          <ThemeToggle labels={t} />
          <a
            className="nav-contact"
            href="mailto:guimaraes-lucas@outlook.com.br"
          >
            {t.contactNav}
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero shell">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" />
              Senior Backend Engineer · Portugal
            </p>
            <h1>
              {t.heroStart}
              <span>{t.heroEnd}</span>
            </h1>
            <p className="hero-summary">{t.heroSummary}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                {t.viewProjects}
                <span aria-hidden="true">↓</span>
              </a>
              <a
                className="button button-secondary"
                href="https://github.com/guimatech"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
                <ArrowIcon />
              </a>
            </div>
            <div className="resume-actions">
              <a
                className="button button-secondary"
                href="/resumes/Lucas-Guimaraes-CV-Europe-EN.pdf"
                download
              >
                {t.downloadResumeEnglish} <span aria-hidden="true">↓</span>
              </a>
              <a
                className="button button-secondary"
                href="/resumes/Lucas-Guimaraes-Curriculo-Brasil-PT.pdf"
                download
              >
                {t.downloadResumePortuguese} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="profile-card">
            <div className="profile-photo-wrap">
              <Image
                className="profile-photo"
                src="/profile.png"
                alt={t.portrait}
                width={300}
                height={360}
                priority
              />
              <div className="profile-badge">{t.badge}</div>
            </div>
            <CareerCounter labels={t} />
          </div>
        </section>

        <section className="impact-strip" aria-label={t.impactLabel}>
          <div className="shell impact-grid">
            <div>
              <strong>55M+</strong>
              <span>{t.impact[0]}</span>
            </div>
            <div>
              <strong>17–20%</strong>
              <span>{t.impact[1]}</span>
            </div>
            <div>
              <strong>300+</strong>
              <span>{t.impact[2]}</span>
            </div>
            <div>
              <strong>10+</strong>
              <span>{t.impact[3]}</span>
            </div>
          </div>
        </section>

        <section className="tech-section shell" aria-label={t.techLabel}>
          <p>{t.techTitle}</p>
          <div className="tech-window">
            <div className="tech-rail">
              {[...technologies, ...technologies].map((technology, index) => (
                <span
                  key={`${technology.name}-${index}`}
                  aria-hidden={index >= technologies.length ? true : undefined}
                >
                  {technology.icon ? (
                    <Image
                      className={
                        technology.name === "AWS" ? "tech-icon-aws" : undefined
                      }
                      src={technology.icon}
                      alt=""
                      width="34"
                      height="34"
                      loading="lazy"
                      unoptimized
                    />
                  ) : null}
                  {technology.icon ? (
                    <span className="tech-name">{technology.name}</span>
                  ) : technology.name === "Microservices" ? (
                    t.microservices
                  ) : (
                    technology.name
                  )}
                  <i aria-hidden="true" />
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="section shell" id="experience">
          <div className="section-heading">
            <p className="eyebrow">{t.journey}</p>
            <h2>{t.experienceTitle}</h2>
          </div>

          <div className="timeline">
            {experience.map((item, index) => (
              <article className="timeline-item" key={item.company}>
                <div className="timeline-period">
                  {t.experience[index].period}
                </div>
                <div className="timeline-marker" />
                <div className="timeline-content">
                  <div className="timeline-title">
                    <div>
                      <h3>{item.role}</h3>
                      <p>{item.company}</p>
                    </div>
                    {t.experience[index].highlight && (
                      <span className="metric-label">
                        {t.experience[index].highlight}
                      </span>
                    )}
                  </div>
                  <p>{t.experience[index].description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects-section" id="projects">
          <div className="shell">
            <div className="section-heading projects-heading">
              <div>
                <p className="eyebrow">{t.publicCode}</p>
                <h2>{t.selectedProjects}</h2>
              </div>
              <a
                href="https://github.com/guimatech"
                target="_blank"
                rel="noreferrer"
              >
                {t.allGithub} <ArrowIcon />
              </a>
            </div>

            <div className="project-grid">
              {projects.map((project, index) => (
                <article className="project-card" key={project.name}>
                  <div className="project-number">0{index + 1}</div>
                  <p className="project-type">{t.projects[index].type}</p>
                  <h3>{project.name}</h3>
                  <p>{t.projects[index].description}</p>
                  <div className="project-tech">
                    {project.tech.map((technology) => (
                      <span key={technology}>
                        {technology === "IA"
                          ? t.ai
                          : technology === "Arquitetura"
                            ? t.architecture
                            : technology}
                      </span>
                    ))}
                  </div>
                  <div className="project-actions">
                    {project.video ? (
                      <a
                        className="video-link"
                        href={project.video}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t.watchVideo} <span aria-hidden="true">▶</span>
                      </a>
                    ) : null}
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${t.openGithub} ${project.name}`}
                    >
                      <ArrowIcon />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section writing shell" id="writing">
          <div className="section-heading">
            <p className="eyebrow">{t.sharedKnowledge}</p>
            <h2>{t.writingTitle}</h2>
          </div>

          <div className="articles-grid">
            {articles.map((article, index) => (
              <article className="article-card" key={article.href}>
                <div className="article-number">0{index + 1}</div>
                <p>{t.articleLabel}</p>
                <h3>{t.articles[index]}</h3>
                <span>
                  {new Intl.DateTimeFormat(t.lang, {
                    dateStyle: "medium",
                    timeZone: "UTC",
                  }).format(new Date(`${article.date}T00:00:00Z`))}
                </span>
                <a
                  href={article.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${t.readArticle}: ${t.articles[index]}`}
                >
                  {t.readArticle} <ArrowIcon />
                </a>
              </article>
            ))}
          </div>

          <div className="certificates-heading">
            <div>
              <p className="eyebrow">{t.certificates}</p>
              <h3>{t.learning}</h3>
            </div>
            <p>{t.certificateIntro}</p>
          </div>

          <div className="certificates-grid">
            {certificates.map((certificate, index) => (
              <button
                className="certificate-card"
                type="button"
                key={certificate.title}
                aria-label={`${t.open} ${t.certificate} · ${index + 1}`}
                onClick={() => openCertificate(certificate, index)}
              >
                <Image
                  src={certificate.src}
                  alt={`${t.certificate} · ${index + 1}`}
                  loading="lazy"
                  width={400}
                  height={300}
                  unoptimized
                />
                <span>
                  {t.certificate} · {index + 1}
                  <span aria-hidden="true">＋</span>
                </span>
              </button>
            ))}
          </div>
          <dialog
            ref={certificateDialog}
            className="certificate-dialog"
            aria-label={
              selectedCertificate
                ? `${t.certificate} · ${selectedCertificate.number}`
                : t.certificates
            }
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                certificateDialog.current.close();
              }
            }}
          >
            <div className="certificate-dialog-content">
              <button
                className="certificate-dialog-close"
                type="button"
                aria-label={t.closeCertificate}
                onClick={() => certificateDialog.current.close()}
                autoFocus
              >
                <span aria-hidden="true">×</span>
              </button>
              {selectedCertificate && (
                <Image
                  src={selectedCertificate.src}
                  alt={`${t.certificate} · ${selectedCertificate.number}`}
                  width={1280}
                  height={1000}
                  unoptimized
                />
              )}
            </div>
          </dialog>
        </section>

        <section className="contact-section">
          <div className="shell contact-inner">
            <p className="eyebrow">{t.letsTalk}</p>
            <h2>{t.contactTitle}</h2>
            <div className="contact-actions">
              <a
                className="button button-primary"
                href="mailto:guimaraes-lucas@outlook.com.br"
              >
                {t.email}
              </a>
              <a
                className="button button-secondary"
                href="https://www.linkedin.com/in/lucas-dos-santos-guima/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="shell footer-inner">
          <span>© {year ? `${year} ` : ""}Lucas Guimarães</span>
          <div>
            <a
              href="https://github.com/guimatech"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/lucas-dos-santos-guima/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
