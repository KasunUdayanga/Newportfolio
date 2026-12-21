import { createElement, useEffect, useState } from "react";
import {
  FaArrowRight,
  FaAws,
  FaChartBar,
  FaDatabase,
  FaDocker,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaExternalLinkAlt,
  FaJava,
  FaNodeJs,
  FaPython,
  FaReact,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";
import {
  SiTypescript,
  SiJavascript,
  SiPhp,
  SiMongodb,
  SiMysql,
  SiFirebase,
  SiSpringboot,
  SiKubernetes,
  SiPostman,
  SiTailwindcss,
  SiExpress,
  SiNextdotjs,
  SiGit,
  SiHuggingface,
} from "react-icons/si";
import { FiMenu, FiX, FiDownload, FiSun, FiMoon } from "react-icons/fi";
import heroImage from "./assets/_RV063981 - Edited.jpg";
import logoImage from "./assets/Black White Minimalist Elegant Monogram Initial Logo.svg";
import "./App.css";

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Experience", "experience"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Research", "research"],
  ["Contact", "contact"],
];

const roles = [
  "Software Engineer",
  "Full-Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "DevOps Engineer",
];

const experiences = [
  {
    role: "IT Application Support Assistant",
    company: "MCS Computer Systems",
    period: "April 2026 - Present",
    points: [
      "Application support and implementation",
      "Production Microsoft SQL Server databases",
      "Supporting banking applications and system environments",
      "Network configuration and troubleshooting",
      "QA testing in UAT environments",
      "Working with Check Deposit Systems",
    ],
  },
  {
    role: "Full-Stack Developer Intern",
    company: "Infinity AI Pvt Ltd",
    period: "April 2025 - October 2025",
    points: [
      "MERN stack development",
      "REST API development using Node.js and Express.js",
      "MongoDB and Mongoose",
      "React frontend development",
      "User profile management",
      "Admin analytics dashboard",
      "Authentication and API optimization",
      "GitHub collaboration and Agile development",
    ],
  },
];

const skillGroups = [
  {
    title: "Frontend",
    items: [
      ["HTML5", FaReact],
      ["CSS3", FaReact],
      ["JavaScript", SiJavascript],
      ["TypeScript", SiTypescript],
      ["React.js", FaReact],
      ["Next.js", SiNextdotjs],
      ["Tailwind CSS", SiTailwindcss],
      ["C#", FaJava],
      ["C++", FaCodeFallback],
      ["C", FaCodeFallback],
    ],
  },
  {
    title: "Backend",
    items: [
      ["Node.js", FaNodeJs],
      ["Express.js", SiExpress],
      ["Java", FaJava],
      ["Spring Boot", SiSpringboot],
      ["Python", FaPython],
      ["PHP", SiPhp],
      ["REST APIs", FaServerFallback],
      ["Django", FaPython],
      ["ASP.NET", FaServerFallback],
    ],
  },
  {
    title: "Databases",
    items: [
      ["MongoDB", SiMongodb],
      ["MySQL", SiMysql],
      ["Microsoft SQL Server", FaDatabase],
      ["Firebase", SiFirebase],
      ["Appwrite", FaDatabase],
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      ["Docker", FaDocker],
      ["Kubernetes", SiKubernetes],
      ["Microsoft Azure", FaAws],
      ["Git", SiGit],
      ["GitHub", FaGithub],
      ["CI/CD", FaAws],
      ["AWS", FaAws],
    ],
  },
  {
    title: "Other Tools",
    items: [
      ["Power BI", FaChartBar],
      ["Microsoft Excel", FaAws],
      ["VS Code", FaReact],
      ["Postman", SiPostman],
    ],
  },
];

function FaServerFallback() {
  return <FaNodeJs />;
}

function FaCodeFallback() {
  return <FaJava />;
}

const projects = [
  {
    title: "InternHub",
    category: "Full-stack platform",
    description: "An internship management platform connecting students and internship opportunities.",
    tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/KasunUdayanga/InternHub",
    live: "https://intern-hub-client.vercel.app/",
  },
  {
    title: "TechHaven",
    category: "E-commerce application",
    description: "A full-stack technology e-commerce application.",
    tech: ["MERN", "Payment integration", "Cloudflare Workers"],
    github: "https://github.com/KasunUdayanga/techhaven",
    live: "https://techhaventcommerce.udayangakasun696.workers.dev/",
  },
  {
    title: "GreenStore",
    category: "E-commerce application",
    description: "An e-commerce application with product browsing and shopping functionality.",
    tech: ["PHP", "MySQL", "Tailwind CSS"],
    github: "https://github.com/KasunUdayanga/ecommerce-projectphp",
    live: "http://greenstrore.free.je/user-site/",
  },
  {
    title: "Sinhala Political Text NER",
    category: "Research project",
    description: "Named Entity Recognition research for Sinhala political text.",
    tech: ["Python", "XLM-RoBERTa", "NLP", "Transformers"],
    github: "https://github.com/KasunUdayanga/NER-Sinhala-political-comment-identifier",
    dataset: "https://huggingface.co/datasets/kasunUdayanga/Sinhala_Annotation_Dataset",
  },
  {
    title: "StudyChat",
    category: "Mobile application",
    description: "A mobile application for collaborative learning and communication.",
    tech: ["React Native", "Expo", "Appwrite"],
    github: "https://github.com/KasunUdayanga/studychat",
  },
  {
    title: "Doctor Appointment System",
    category: "Web application",
    description: "A web-based doctor appointment management system.",
    tech: ["PHP", "MySQL"],
    github: "https://github.com/KasunUdayanga/doctorAppoimentSystem",
  },
  {
    title: "Neon Sign Creator",
    category: "E-commerce application",
    description: "A custom neon-sign e-commerce platform for designing concepts, selecting specifications, submitting orders, and managing purchases.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/KasunUdayanga/neon-store/tree/master",
  },
];

const certifications = [
  "Meta Back-End Developer",
  "IBM Full Stack Software Developer",
  "Meta Front-End Developer",
  "University of Moratuwa Front-End Development",
  "University of Moratuwa Server-Side Web Development",
  "MERN Stack Development on Azure",
  "AI Applications with Python",
];

function ProjectPreview({ title, index }) {
  const labels = ["INTERNHUB", "TECHHAVEN", "GREENSTORE", "SINHALA NER", "STUDYCHAT", "APPOINTMENTS", "NEON STORE"];
  return (
    <div className={`project-preview preview-${index + 1}`}>
      <div className="preview-browser">
        <span /><span /><span />
      </div>
      <div className="preview-content">
        <div className="preview-kicker">{labels[index]}</div>
        <div className="preview-title">{title}</div>
        <div className="preview-lines"><i /><i /><i /></div>
        <div className="preview-button" />
      </div>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => (
    window.localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark"
  ));
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [formStatus, setFormStatus] = useState("");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const updateActiveSection = () => {
      const headerHeight = document.querySelector(".header")?.getBoundingClientRect().height ?? 0;
      const activationPoint = headerHeight + window.innerHeight * 0.3;
      let currentSection = "home";

      navItems.forEach(([, id]) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= activationPoint) {
          currentSection = id;
        }
      });

      setActiveSection(currentSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  useEffect(() => {
    const current = roles[roleIndex];
    const timer = window.setTimeout(() => {
      if (!deleting) {
        setTypedRole(current.slice(0, typedRole.length + 1));
        if (typedRole.length + 1 === current.length) {
          window.setTimeout(() => setDeleting(true), 1200);
        }
      } else {
        setTypedRole(current.slice(0, typedRole.length - 1));
        if (typedRole.length === 1) {
          setDeleting(false);
          setRoleIndex((index) => (index + 1) % roles.length);
        }
      }
    }, deleting ? 45 : 75);
    return () => window.clearTimeout(timer);
  }, [roleIndex, typedRole, deleting]);

  useEffect(() => {
    document.querySelectorAll(".reveal").forEach((element) => {
      if (!element.classList.contains("reveal-ready")) element.classList.add("reveal-ready");
    });
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name")?.toString().trim();
    const email = data.get("email")?.toString().trim();
    const subject = data.get("subject")?.toString().trim();
    const message = data.get("message")?.toString().trim();
    if (!name || !email || !subject || !message) {
      setFormStatus("Please complete every field.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormStatus("Please enter a valid email address.");
      return;
    }
    setFormStatus("Opening your email application...");
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:udayangakasun696@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="portfolio">
      <header className="header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label="Kasun Udayanga home" onClick={closeMenu}>
            <img src={logoImage} alt="" />
          </a>
          <nav className={menuOpen ? "nav open" : "nav"} aria-label="Primary navigation">
            {navItems.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className={activeSection === id ? "active" : ""}
                onClick={() => {
                  setActiveSection(id);
                  closeMenu();
                }}
              >
                {label}
              </a>
            ))}
          </nav>
          <a className="header-cv" href="/Kasun-Udayanga-CV.pdf" download="Kasun-Udayanga-CV.pdf">
            <FiDownload /> Download CV
          </a>
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            onClick={() => setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"))}
          >
            {theme === "dark" ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
          </button>
          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-grid" aria-hidden="true" />
          <div className="container hero-layout">
            <div className="hero-copy reveal">
              <div className="status"><span /> Available for opportunities</div>
              <p className="hero-name">Kasun Udayanga</p>
              <h1><span>{typedRole}</span><b aria-hidden="true">|</b></h1>
              <p className="hero-intro">
                I'm a BICT (Hons) graduate from the University of Jaffna, passionate about
                building reliable software applications, modern web experiences, and practical technology solutions.
              </p>
              <div className="hero-actions">
                <a className="button primary" href="#projects">View Projects <FaArrowRight /></a>
                <a className="button secondary" href="/Kasun-Udayanga-CV.pdf" download="Kasun-Udayanga-CV.pdf"><FiDownload /> Download CV</a>
                <a className="button secondary" href="#contact">Get in touch</a>
              </div>
              <div className="social-links" aria-label="Social links">
                <a href="https://github.com/KasunUdayanga" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
                <a href="https://www.linkedin.com/in/kasunimashaudayanga/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
                <a href="mailto:udayangakasun696@gmail.com" aria-label="Email"><FaEnvelope /></a>
                <a href="https://wa.me/94765855386" target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
              </div>
            </div>
            <div className="hero-portrait reveal">
              <div className="portrait-code-panel" aria-hidden="true">
                <div className="portrait-code-top"><span /><span /><span /><code>profile.jsx</code></div>
                <pre><span>const</span> engineer = {"{"}{"\n"}  focus: <b>"software"</b>,{"\n"}  mindset: <b>"build"</b>{"\n"}{"}"};</pre>
              </div>
              <span className="portrait-code-tag" aria-hidden="true">&lt; build /&gt;</span>
              <div className="portrait-frame">
                <img src={heroImage} alt="Kasun Udayanga" />
                <div className="portrait-caption">
                  <span>Based in Sri Lanka</span>
                  <strong>Software Engineer</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <span className="section-code-tag" aria-hidden="true">
            <span className="section-code-file"><span className="code-window-dots"><i /><i /><i /></span>profile.json</span>
            <code><i>const</i> profile = "BICT";</code>
          </span>
          <div className="container">
            <div className="section-heading reveal">
              <span>01 / About</span>
              <h2>Engineer, problem solver, lifelong learner.</h2>
            </div>
            <div className="about-layout reveal">
              <p>
                I am a BICT (Hons) graduate from the University of Jaffna with a Second Lower degree
                classification. My experience spans full-stack web development, production application
                support, databases, and modern software delivery.
              </p>
              <div className="about-facts">
                <div><span>Location</span><strong>Karandeniya, Sri Lanka</strong></div>
                <div><span>Current role</span><strong>IT Application Support Assistant</strong></div>
                <div><span>Previous role</span><strong>Full-Stack Developer Intern</strong></div>
                <div><span>Core interests</span><strong>Backend, databases, cloud, DevOps</strong></div>
                <div><span>GPA</span><strong>3.21 / 4.0</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="section section-tinted">
          <span className="section-code-tag" aria-hidden="true">
            <span className="section-code-file"><span className="code-window-dots"><i /><i /><i /></span>experience.ts</span>
            <code><i>role</i>: "Application Support"</code>
          </span>
          <div className="container">
            <div className="section-heading reveal">
              <span>02 / Experience</span>
              <h2>Professional experience</h2>
            </div>
            <div className="timeline">
              {experiences.map((experience) => (
                <article className="timeline-item reveal" key={experience.role}>
                  <div className="timeline-marker" />
                  <div className="timeline-period">{experience.period}</div>
                  <div className="timeline-card">
                    <h3>{experience.role}</h3>
                    <p className="company">{experience.company}</p>
                    <ul>
                      {experience.points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <span className="section-code-tag" aria-hidden="true">
            <span className="section-code-file"><span className="code-window-dots"><i /><i /><i /></span>stack.config</span>
            <code><i>stack</i>: React + Node.js</code>
          </span>
          <div className="container">
            <div className="section-heading reveal">
              <span>03 / Skills</span>
              <h2>Technology stack</h2>
            </div>
            <div className="skills-grid">
              {skillGroups.map((group) => (
                <article className="skill-group reveal" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="skill-list">
                    {group.items.map(([name, Icon]) => (
                      <span key={name}>{createElement(Icon)} {name}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section section-tinted">
          <span className="section-code-tag" aria-hidden="true">
            <span className="section-code-file"><span className="code-window-dots"><i /><i /><i /></span>projects.json</span>
            <code><i>open</i>( "selected work" )</code>
          </span>
          <div className="container">
            <div className="section-heading heading-row reveal">
              <div>
                <span>04 / Projects</span>
                <h2>Selected work</h2>
              </div>
              <a className="text-link" href="https://github.com/KasunUdayanga?tab=repositories" target="_blank" rel="noreferrer">
                View GitHub <FaExternalLinkAlt />
              </a>
            </div>
            <div className="projects-grid">
              {projects.map((project, index) => (
                <article className="project-card reveal" key={project.title}>
                  <ProjectPreview title={project.title} index={index} />
                  <div className="project-info">
                    <span className="project-category">{project.category}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="tags">
                      {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
                    </div>
                    <div className="project-links">
                      {project.github && <a href={project.github} target="_blank" rel="noreferrer"><FaGithub /> Code</a>}
                      {project.live && <a href={project.live} target="_blank" rel="noreferrer"><FaExternalLinkAlt /> Live</a>}
                      {project.dataset && <a href={project.dataset} target="_blank" rel="noreferrer"><SiHuggingface /> Dataset</a>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section">
          <span className="section-code-tag" aria-hidden="true">
            <span className="section-code-file"><span className="code-window-dots"><i /><i /><i /></span>education.md</span>
            <code><i>degree</i>: BICT (Hons)</code>
          </span>
          <div className="container education-layout">
            <div className="section-heading reveal">
              <span>05 / Education</span>
              <h2>Academic foundation</h2>
            </div>
            <article className="education-card reveal">
              <div className="education-card-mark">
                <span className="education-year">University of Jaffna</span>
                <img
                  className="education-logo"
                  src="/university-of-jaffna-logo.png"
                  alt="University of Jaffna crest"
                  width="300"
                  height="300"
                />
              </div>
              <h3>Bachelor of Information and Communication Technology (Honours)</h3>
              <p>Second Lower</p>
            </article>
            <div className="certifications reveal">
              <h3>Professional certifications</h3>
              <div className="cert-list">
                {certifications.map((certification) => (
                  <a href="https://www.credly.com/users/kasun-udayanga.822e289c" target="_blank" rel="noreferrer" key={certification}>
                    {certification} <FaExternalLinkAlt />
                  </a>
                ))}
              </div>
              <a className="text-link credly-link" href="https://www.credly.com/users/kasun-udayanga.822e289c" target="_blank" rel="noreferrer">
                View Credly profile <FaExternalLinkAlt />
              </a>
            </div>
          </div>
        </section>

        <section id="research" className="section section-tinted">
          <span className="section-code-tag" aria-hidden="true">
            <span className="section-code-file"><span className="code-window-dots"><i /><i /><i /></span>research.ipynb</span>
            <code><i>model</i>: XLM-RoBERTa</code>
          </span>
          <div className="container">
            <div className="section-heading reveal">
              <span>06 / Research</span>
              <h2>Named Entity Recognition in Sinhala political text</h2>
            </div>
            <article className="research-card reveal">
              <div>
                <span className="research-label">Research title</span>
                <h3>A Transformer-Based Study of Named Entity Recognition in Sinhala Political Text</h3>
              </div>
              <div className="research-details">
                <p>
                  Research focused on Sinhala NLP, Named Entity Recognition, XLM-RoBERTa,
                  transformer-based models, and dataset annotation and preparation.
                </p>
                <p className="research-authors">
                  D.D.K.I Udayanga, S.A.S. Kavindya, K.M.P.S. Gunasekara
                </p>
                <div className="research-tags">
                  {["Sinhala NLP", "Named Entity Recognition", "XLM-RoBERTa", "Transformers"].map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <div className="project-links">
                  <a href="https://github.com/KasunUdayanga/NER-Sinhala-political-comment-identifier" target="_blank" rel="noreferrer"><FaGithub /> Repository</a>
                  <a href="https://huggingface.co/datasets/kasunUdayanga/Sinhala_Annotation_Dataset" target="_blank" rel="noreferrer"><SiHuggingface /> Dataset</a>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <span className="section-code-tag" aria-hidden="true">
            <span className="section-code-file"><span className="code-window-dots"><i /><i /><i /></span>contact.sh</span>
            <code><i>echo</i> "Let's connect"</code>
          </span>
          <div className="container contact-layout">
            <div className="contact-copy reveal">
              <span>07 / Contact</span>
              <h2>Let’s work together.</h2>
              <p>Have an opportunity or project in mind? Send a message or reach out directly.</p>
              <div className="contact-links">
                <a href="mailto:udayangakasun696@gmail.com"><FaEnvelope /> udayangakasun696@gmail.com</a>
                <a href="tel:+94765855386"><FaPhoneAlt /> +94 76 585 5386</a>
                <a href="https://wa.me/94765855386" target="_blank" rel="noreferrer"><FaWhatsapp /> WhatsApp</a>
                <a href="https://github.com/KasunUdayanga" target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>
              </div>
            </div>
            <form className="contact-form reveal" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <label>Name<input name="name" type="text" autoComplete="name" /></label>
                <label>Email<input name="email" type="email" autoComplete="email" /></label>
              </div>
              <label>Subject<input name="subject" type="text" /></label>
              <label>Message<textarea name="message" rows="5" /></label>
              {formStatus && <p className="form-status" role="status">{formStatus}</p>}
              <button className="button primary" type="submit">Send message <FaArrowRight /></button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a className="brand" href="#home" aria-label="Back to top"><img src={logoImage} alt="" /></a>
          <p>© {new Date().getFullYear()} Kasun Udayanga</p>
          <div>
            <a href="https://github.com/KasunUdayanga" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/kasunimashaudayanga/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="mailto:udayangakasun696@gmail.com" aria-label="Email"><FaEnvelope /></a>
            <a href="https://wa.me/94765855386" target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
          </div>
        </div>
      </footer>
      <a
        className="whatsapp-float"
        href="https://wa.me/94765855386"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
}
