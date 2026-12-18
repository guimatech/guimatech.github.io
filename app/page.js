import Image from "next/image";
import CareerCounter from "./career-counter";
import ThemeToggle from "./theme-toggle";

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
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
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
    period: "jul 2026 — atual",
    role: "Rockstar Developer · Senior Software Engineer",
    company: "Critical TechWorks · BMW Group",
    description:
      "Microserviços distribuídos e orientados a eventos para o ecossistema de veículos conectados, MQTT e automação de fábrica.",
    highlight: "28M+ clientes",
  },
  {
    period: "fev 2025 — jul 2026",
    role: "Senior Software Engineer",
    company: "Capgemini Engineering · Vodafone",
    description:
      "Cybersecurity Hub e portal interno para gestão de produtos, permissões e papéis em um ambiente financeiro e regulatório complexo.",
  },
  {
    period: "set 2023 — fev 2025",
    role: "Tech Lead · Software Engineer",
    company: "NTT DATA · Serasa, Itaú",
    description:
      "Modernização de Delphi para Python/gRPC, migração de IaC para Terraform e lambdas para integração com mainframes.",
    highlight: "10K+ clientes",
  },
  {
    period: "abr 2022 — set 2023",
    role: "Software Engineer Specialist",
    company: "Dock",
    description:
      "BaaS para crédito e meios de pagamento, Gitflow, criptografia de dados sensíveis e melhoria dos pipelines de CI/CD.",
  },
];

const projects = [
  {
    name: "Clone TabNews",
    type: "Full-stack · Estudo",
    description:
      "Reconstrução da plataforma TabNews com Next.js, React, PostgreSQL, autenticação, e-mail e testes automatizados.",
    tech: ["Next.js", "React", "PostgreSQL", "Jest"],
    href: "https://github.com/guimatech/clone-tabnews",
  },
  {
    name: "Clone TabNews IA",
    type: "IA · Experimento",
    description:
      "Evolução do TabNews com agentes de IA para explorar ferramentas, automação e fluxos de desenvolvimento assistido.",
    tech: ["Next.js", "React", "IA", "Vitest"],
    href: "https://github.com/guimatech/clone-tabnews-ia",
  },
  {
    name: "TalkTime",
    type: "Aplicação full-stack",
    description:
      "Sistema de gestão legislativa com Next.js, PostgreSQL, interfaces administrativas, testes e distribuição desktop.",
    tech: ["Next.js", "PostgreSQL", "Tailwind", "Electron"],
    href: "https://github.com/guimatech/talktime",
    video: "https://youtu.be/S7AfmnLxnws?si=gSAYcxepo3MDMA8u",
  },
  {
    name: "Natixis Transaction Scheduler",
    type: "Challenge · Backend",
    description:
      "API Java para agendamento de transações bancárias, cálculo de taxas e regras de domínio simulando um PSP.",
    tech: ["Java", "Spring", "REST", "Arquitetura"],
    href: "https://github.com/guimatech/natixis-transaction-scheduler",
  },
];

const articles = [
  {
    title: "Como XP continua fazendo sentido na era dos agentes de IA",
    date: "10 abr 2026",
    href: "https://www.linkedin.com/pulse/como-xp-continua-fazendo-sentido-na-era-dos-agentes-de-guimarães--y9jbe/",
  },
  {
    title: "Trabalhar com TI vai além de lidar com o computador",
    date: "6 maio 2020",
    href: "https://www.linkedin.com/pulse/trabalhar-com-ti-vai-além-de-lidar-o-computador-lucas-guimarães-/",
  },
  {
    title: "Git para quando dá ruim",
    date: "5 fev 2021",
    href: "https://www.linkedin.com/pulse/git-para-quando-dá-ruim-lucas-guimarães-/",
  },
  {
    title: "Fluxo de trabalho no Scrum",
    date: "5 maio 2019",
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
    src: "https://media.licdn.com/dms/image/v2/C4D2DAQGDECsSvaQG7w/profile-treasury-document-images_1280/profile-treasury-document-images_1280/1/1602621831499?e=1798675200&v=beta&t=vifCRKqTVZQG7w",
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

export default function Home() {
  return (
    <>
      <header className="topbar">
        <nav className="nav shell" aria-label="Navegação principal">
          <a
            className="brand"
            href="#top"
            aria-label="Lucas Guimarães — início"
          >
            <span className="brand-mark">LG</span>
            <span>Lucas Guimarães</span>
          </a>
          <div className="nav-links">
            <a href="#experience">Experiência</a>
            <a href="#projects">Projetos</a>
            <a href="#writing">Artigos</a>
          </div>
          <ThemeToggle />
          <a
            className="nav-contact"
            href="mailto:guimaraes-lucas@outlook.com.br"
          >
            Entrar em contato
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
              Construindo sistemas que
              <span> escalam sem perder contexto.</span>
            </h1>
            <p className="hero-summary">
              Especialista em backend, sistemas distribuídos e cloud, com
              experiência em modernizar plataformas críticas e liderar equipes
              em banking, fintech e telecom.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Ver projetos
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
          </div>

          <div className="profile-card">
            <div className="profile-photo-wrap">
              <Image
                className="profile-photo"
                src="/profile.png"
                alt="Retrato de Lucas Guimarães"
                width={300}
                height={360}
                priority
              />
              <div className="profile-badge">Arquitetura · Cloud · Backend</div>
            </div>
            <CareerCounter />
          </div>
        </section>

        <section className="impact-strip" aria-label="Resultados profissionais">
          <div className="shell impact-grid">
            <div>
              <strong>55M+</strong>
              <span>clientes em plataformas de fraude</span>
            </div>
            <div>
              <strong>17–20%</strong>
              <span>economia estimada em infraestrutura</span>
            </div>
            <div>
              <strong>300+</strong>
              <span>clientes atendidos em soluções BaaS</span>
            </div>
            <div>
              <strong>10+</strong>
              <span>anos construindo software</span>
            </div>
          </div>
        </section>

        <section className="tech-section shell" aria-label="Tecnologias">
          <p>Tecnologias e práticas</p>
          <div className="tech-rail">
            {[...technologies, ...technologies].map((technology, index) => (
              <span key={`${technology}-${index}`}>
                {technology.icon ? (
                  <Image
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
                ) : (
                  technology.name
                )}
                <i aria-hidden="true" />
              </span>
            ))}
          </div>
        </section>

        <section className="section shell" id="experience">
          <div className="section-heading">
            <p className="eyebrow">Trajetória</p>
            <h2>Experiência com impacto real.</h2>
          </div>

          <div className="timeline">
            {experience.map((item) => (
              <article
                className="timeline-item"
                key={`${item.company}-${item.period}`}
              >
                <div className="timeline-period">{item.period}</div>
                <div className="timeline-marker" />
                <div className="timeline-content">
                  <div className="timeline-title">
                    <div>
                      <h3>{item.role}</h3>
                      <p>{item.company}</p>
                    </div>
                    {item.highlight && (
                      <span className="metric-label">{item.highlight}</span>
                    )}
                  </div>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects-section" id="projects">
          <div className="shell">
            <div className="section-heading projects-heading">
              <div>
                <p className="eyebrow">Código público</p>
                <h2>Projetos selecionados.</h2>
              </div>
              <a
                href="https://github.com/guimatech"
                target="_blank"
                rel="noreferrer"
              >
                Ver todos no GitHub <ArrowIcon />
              </a>
            </div>

            <div className="project-grid">
              {projects.map((project, index) => (
                <article className="project-card" key={project.name}>
                  <div className="project-number">0{index + 1}</div>
                  <p className="project-type">{project.type}</p>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((technology) => (
                      <span key={technology}>{technology}</span>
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
                        Ver vídeo <span aria-hidden="true">▶</span>
                      </a>
                    ) : null}
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Abrir ${project.name} no GitHub`}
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
            <p className="eyebrow">Conhecimento compartilhado</p>
            <h2>Artigos, mentoria e arquitetura.</h2>
          </div>

          <div className="articles-grid">
            {articles.map((article, index) => (
              <article className="article-card" key={article.href}>
                <div className="article-number">0{index + 1}</div>
                <p>LinkedIn · Artigo</p>
                <h3>{article.title}</h3>
                <span>{article.date}</span>
                <a
                  href={article.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Ler ${article.title}`}
                >
                  Ler artigo <ArrowIcon />
                </a>
              </article>
            ))}
          </div>

          <div className="certificates-heading">
            <div>
              <p className="eyebrow">Certificados</p>
              <h3>Aprendizado contínuo.</h3>
            </div>
            <p>Formação técnica e profissional registrada no LinkedIn.</p>
          </div>

          <div className="certificates-grid">
            {certificates.map((certificate, index) => (
              <a
                className="certificate-card"
                href={certificate.src}
                target="_blank"
                rel="noreferrer"
                key={certificate.title}
                aria-label={`Abrir ${certificate.title}`}
              >
                <Image
                  src={certificate.src}
                  alt={certificate.title}
                  loading="lazy"
                  width={400}
                  height={300}
                  unoptimized
                />
                <span>
                  {certificate.title}
                  <ArrowIcon />
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="contact-section">
          <div className="shell contact-inner">
            <p className="eyebrow">Vamos conversar</p>
            <h2>Tem um sistema complexo que precisa evoluir?</h2>
            <div className="contact-actions">
              <a
                className="button button-primary"
                href="mailto:guimaraes-lucas@outlook.com.br"
              >
                Enviar e-mail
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
          <span>© {new Date().getFullYear()} Lucas Guimarães</span>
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
