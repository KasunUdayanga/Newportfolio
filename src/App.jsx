import { useEffect, useState } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhoneAlt,
  FaWhatsapp,
  FaExternalLinkAlt,
  FaCode,
  FaServer,
  FaDatabase,
  FaCertificate,
  FaArrowRight,
  FaShieldAlt,
  FaCloud,
  FaChartLine,
  FaUserCheck,
} from "react-icons/fa";
import { HiOutlineSparkles } from "react-icons/hi2";
import heroImage from "./assets/a17cf244-2b80-4c92-8855-bba82662a8ae.jpg";
import "./App.css";

const projects = [
  {
    title: "GreenStore",
    tag: "Web Platform",
    emoji: "🛍️",
    description:
      "E-commerce platform with product catalog, shopping cart, checkout system, and admin dashboard for inventory management.",
    tech: ["PHP", "MySQL", "Tailwind CSS"],
    github: "https://github.com/KasunUdayanga/ecommerce-projectphp",
    live: "https://greenstrore.free.je/user-site/",
    color: "#06b6d4",
  },
  {
    title: "InternHub",
    tag: "Web Platform",
    emoji: "🧑‍💼",
    description:
      "Internship discovery platform with listings, application tracking, and modern dashboards.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/KasunUdayanga/InternHub",
    live: "https://intern-hub-client.vercel.app/",
    color: "#22c55e",
  },
  {
    title: "TechHaven",
    tag: "Full Stack",
    emoji: "🛍️",
    description:
      "MERN e-commerce platform with dynamic product catalog, secure authentication, and payment integration.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/kasunudayanga/techhaven",
    live: "https://techhaventcommerce.udayangakasun696.workers.dev/",
    color: "#f59e0b",
  },
  {
    title: "StudyChat",
    tag: "Real-time",
    emoji: "💬",
    description:
      "Mobile-first chat platform for students with topic-based rooms and real-time messaging.",
    tech: ["React Native", "Expo", "Appwrite"],
    github: "https://github.com/kasunudayanga/studychat",
    color: "#2563eb",
  },
  {
    title: "Doctor Appointment System",
    tag: "HealthTech",
    emoji: "🩺",
    description:
      "Appointment scheduling system with patient records, doctor availability, and admin controls.",
    tech: ["PHP", "MySQL"],
    github: "https://github.com/KasunUdayanga/doctorAppoimentSystem",
    color: "#0ea5e9",
  },
  {
    title: "Neon Sign Creator",
    tag: "E-Commerce",
    emoji: "🛍️",
    description:
      "Developed a specialized custom neon-sign e-commerce platform that allows customers to design neon sign concepts, select specifications, submit orders and manage purchases through an integrated web interface. The platform includes customer facing pages.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/KasunUdayanga/neon-store/tree/master",
    color: "#0ea5e9",
  },
];

const experiences = [
  {
    role: "IT Application Support Assistant",
    company: "MCS Computer Systems",
    period: "April 2026 – Present",
    location: "Sri Lanka",
    type: "Full-time",
    color: "#0ea5e9",
    emoji: "💼",
    points: [
      "Connected with the real-world banking system and worked with production MS SQL Server databases.",
      "Configured network settings and supported application implementation across environments.",
      "Performed QA testing in UAT environment with the Check Deposit System.",
    ],
  },
  {
    role: "Full-Stack Developer Intern",
    company: "Infinity AI Pvt Ltd",
    period: "April 2025 – Oct 2025",
    location: "Sri Lanka",
    type: "Internship",
    color: "#2563eb",
    emoji: "🚀",
    points: [
      "Contributed to the enterprise SaaS platform InfinityOS by developing REST APIs using Node.js and Express.js.",
      "Managed MongoDB databases with Mongoose and supported React.js frontend development.",
      "Worked with an Agile team and used GitHub for version control and code reviews.",
    ],
  },
];

const certifications = [
  {
    title: "Meta Back-Developer",
    subtitle: "Developer Specializations",
    body: "Comprehensive back-end specialization covering modern web stacks.",
    color: "#2563eb",
  },
  {
    title: "IBM Full Stack Software Developer",
    subtitle: "Professional Certificate",
    body: "Full-stack development, DevOps practices, and cloud-ready application delivery.",
    color: "#f59e0b",
  },
  {
    title: "University of Moratuwa",
    subtitle: "Front-End & Server-side Web",
    body: "Front-end web development and server-side programming foundations.",
    color: "#7c3aed",
  },
  {
    title: "Developing AI Apps with Python",
    subtitle: "Flask & APIs",
    body: "Built AI-powered web services with Python, Flask, and RESTful APIs.",
    color: "#db2777",
  },
  {
    title: "Deploying MERN on Azure",
    subtitle: "CICD Pipelines",
    body: "End-to-end deployment of MERN apps with Azure CI/CD automation.",
    color: "#0ea5e9",
  },
  {
    title: "Meta Front-End Developer",
    subtitle: "Specialization",
    body: "Advanced front-end specialization covering responsive UI, React, and UX foundations.",
    color: "#22c55e",
  },
];

const roles = [
  "Software Engineer",
  "Backend Engineer",
  "Frontend Engineer",
  "Web Developer",
  "System Administrator",
];

const skillGroups = [
  {
    title: "Languages",
    icon: FaCode,
    items: [
      "JavaScript",
      "Python",
      "PHP",
      "Java",
      "C#",
      "C++",
      "C",
      "SQL",
      "HTML",
      "CSS",
    ],
    color: "#f59e0b",
  },
  {
    title: "Frameworks & Tools",
    icon: FaServer,
    items: [
      "React",
      "Node.js",
      "Express",
      "Django",
      "Spring Boot",
      "React Native",
      "Docker",
      ".NET",
      "NextJs",
    ],
    color: "#2563eb",
  },
  {
    title: "Databases",
    icon: FaDatabase,
    items: ["MongoDB", "SQL", "Firebase", "Appwrite", "AWS", "Azure"],
    color: "#7c3aed",
  },
];

const skillLevels = [
  { name: "Full-Stack Web Development", level: 88, color: "#2563eb" },
  { name: "REST API Design", level: 82, color: "#f59e0b" },
  { name: "Database Engineering", level: 78, color: "#7c3aed" },
  { name: "Cloud & DevOps", level: 60, color: "#db2777" },
];

const stats = [
  { label: "Projects", value: "25+", emoji: "🚀" },
  { label: "Certifications", value: "20+", emoji: "🏅" },
  { label: "Tech stack", value: "10+", emoji: "⚛️" },
];

const researchWorks = [
  {
    title:
      "A Transformer-Based Study of Named Entity Recognition in Sinhala Political Text",
    date: "March 2026",
    description:
      "Evaluated transformer models (XLM-R, InfoXLM, SinBERT) to identify persons, organizations, and locations in Sinhala political text.",
    authors: "D.D.K.I Udayanga, S.A.S. Kavindya, K.M.P.S. Gunasekara",
    repo: "https://github.com/KasunUdayanga/NER-Sinhala-political-comment-identifier",
    dataset:
      "https://huggingface.co/datasets/kasunUdayanga/Sinhala_Annotation_Dataset",
  },
];

function getThemeForCurrentTime(date = new Date()) {
  const hour = date.getHours();
  return hour >= 6 && hour < 18 ? "light" : "dark";
}

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function App() {
  const [theme, setTheme] = useState(() => getThemeForCurrentTime());

  useEffect(() => {
    const applyTheme = () => {
      setTheme(getThemeForCurrentTime());
    };

    applyTheme();
    const timer = window.setInterval(applyTheme, 60 * 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useScrollReveal();

  const handleContactSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const subject = formData.get("subject")?.toString().trim();
    const message = formData.get("message")?.toString().trim();

    const mailSubject = subject || "Portfolio inquiry";
    const bodyLines = [
      name ? `Name: ${name}` : null,
      email ? `Email: ${email}` : null,
      "",
      message || "",
    ].filter(Boolean);

    const mailto = `mailto:udayangakasun696@gmail.com?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

    window.location.href = mailto;
  };
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const typingSpeed = isDeleting ? 60 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedRole(currentRole.substring(0, displayedRole.length + 1));

        if (displayedRole === currentRole) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setDisplayedRole(currentRole.substring(0, displayedRole.length - 1));

        if (displayedRole === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedRole, isDeleting, roleIndex]);
  return (
    <div className="root">
      {/* ─── HEADER ─── */}
      <header className="header">
        <div className="header-inner">
          <a href="#home" className="logo">
            <span className="logo-name">
              KIU<span className="logo-dot">.</span>
            </span>
          </a>
          <nav className="desktop-nav">
            {[
              "about",
              "skills",
              "projects",
              "experience",
              "research",
              "contact",
            ].map((n) => (
              <a key={n} href={`#${n}`} className="nav-link">
                {n.charAt(0).toUpperCase() + n.slice(1)}
              </a>
            ))}
          </nav>

          <div className="header-end">
            <a href="#contact" className="hire-btn">
              Hire Me <FaArrowRight />
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* ─── HERO ─── */}
        <section id="home" className="hero">
          <div className="blob b1" />
          <div className="blob b2" />
          <div className="blob b3" />

          <div className="hero-layout">
            {/* Left */}
            <div className="hero-text reveal">
              <div className="avail-badge">
                <span className="a-dot" />
                Available
              </div>

              <h1 className="h-title">
                Hi, I'm <span className="h-name">Kasun</span>
                <br />
                <span className="h-role">
                  <span className="h-squiggle">{displayedRole}</span>
                  <span className="typing-cursor">|</span>
                </span>
              </h1>

              <p className="h-body">
                BICT (Hons) graduate focused on building modern
                <strong> full-stack web applications</strong> with reliable
                APIs, responsive interfaces, and scalable databases. I enjoy
                turning complex problems into fast, maintainable products.
              </p>

              <div className="h-cta">
                <a href="#projects" className="btn-primary">
                  View My Work <FaArrowRight />
                </a>
                <a href="#contact" className="btn-secondary">
                  Get In Touch
                </a>
              </div>
            </div>

            {/* Right */}
            <div className="hero-visual reveal">
              <div className="hero-card hero-card-profile">
                <div className="hc-shine" />
                <img
                  src={heroImage}
                  alt="Kasun Udayanga"
                  className="hero-img hero-img-profile"
                />
                <div className="hero-caption">
                  <h3>Kasun Udayanga</h3>
                  <p>BICT (Hons) Graduate • Software Developer</p>
                </div>
              </div>
              <div className="hero-minis">
                <div className="mini">
                  <span className="mini-label">Experience</span>
                  <span className="mini-val">3+ Years</span>
                  <span className="mini-sub">Academic + projects</span>
                </div>
                <div className="mini">
                  <span className="mini-label">Focus</span>
                  <span className="mini-val">Full-Stack</span>
                  <span className="mini-sub">Web, APIs & cloud</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="container">
          <div className="h-stats reveal">
            {stats.map((s) => (
              <div key={s.label} className="h-stat">
                <span className="hs-emoji">{s.emoji}</span>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ─── ABOUT ─── */}
        <section id="about" className="section">
          <div className="container">
            <div className="about-layout">
              <div className="about-left reveal">
                <span className="eyebrow">About Me</span>
                <h2 className="sec-title">
                  Building systems
                  <br />
                  that <em>just work</em>
                </h2>
                <p className="sec-body">
                  I'm a motivated BICT (Hons) graduate at the University of
                  Jaffna with a GPA of 3.21/4.0. My focus is full-stack
                  development, cloud computing, and building high-quality
                  RESTful APIs with responsive user interfaces. I also have
                  internship experience as a Full-Stack Developer at Infinity
                  AI.
                </p>
                <div className="about-cards">
                  <div className="a-card">
                    <h4>Skills & Interests</h4>
                    <p>
                      API design, auth flows, microservices, cloud deployment,
                      DevOps automation.
                    </p>
                  </div>
                  <div className="a-card">
                    <h4>Career Objective</h4>
                    <p>
                      Join an ambitious team, contribute to production systems,
                      and grow every day.
                    </p>
                  </div>
                </div>
              </div>

              <div className="about-right reveal">
                <div className="brings-card">
                  <h3> What I Bring</h3>
                  <ul className="brings-list">
                    <li>
                      <span
                        className="bl-dot"
                        style={{ background: "#0d9488" }}
                      />
                      Fullstack-first mindset with clean, documented APIs.
                    </li>
                    <li>
                      <span
                        className="bl-dot"
                        style={{ background: "#f97316" }}
                      />
                      Experience collaborating with UI teams and product owners.
                    </li>
                    <li>
                      <span
                        className="bl-dot"
                        style={{ background: "#8b5cf6" }}
                      />
                      Passion for learning cloud-native and DevOps practices.
                    </li>
                  </ul>
                </div>
                <div className="facts-card">
                  <h3> Quick Facts</h3>
                  <div className="facts-grid">
                    {[
                      ["Location", "Karandeniya  🇱🇰"],
                      ["Focus", "Full-stack "],
                      ["Education", "BICT (Hons) "],
                      ["GPA", "3.21 / 4.0"],
                    ].map(([l, v]) => (
                      <div key={l} className="fact-row">
                        <span className="fact-label">{l}</span>
                        <span className="fact-val">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── SKILLS ─── */}
        <section id="skills" className="section section-alt">
          <div className="container">
            <div className="sec-head reveal">
              <span className="eyebrow">Skills</span>
              <h2 className="sec-title">Technical Toolkit</h2>
              <p className="sec-sub">
                Languages, frameworks, and tools I use to craft full-stack web
                products.
              </p>
            </div>

            <div className="skills-grid">
              {skillGroups.map((g, i) => {
                const Icon = g.icon;
                return (
                  <div
                    key={g.title}
                    className="skill-card reveal"
                    style={{ "--c": g.color, animationDelay: `${i * 0.1}s` }}
                  >
                    <div className="sc-header">
                      <span className="sc-icon">
                        <Icon />
                      </span>
                      <h3>{g.title}</h3>
                    </div>
                    <ul className="sc-list">
                      {g.items.map((item) => (
                        <li key={item}>
                          <span className="sc-dot" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            <div className="strengths reveal">
              <h3>⚡ Core Strengths</h3>
              <div className="strength-grid">
                {skillLevels.map((sk) => (
                  <div key={sk.name} className="strength-row">
                    <div className="sr-top">
                      <span>{sk.name}</span>
                      <span style={{ color: sk.color, fontWeight: 700 }}>
                        {sk.level}%
                      </span>
                    </div>
                    <div className="sr-track">
                      <div
                        className="sr-fill"
                        style={{ "--w": `${sk.level}%`, "--c": sk.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─── PROJECTS ─── */}
        <section id="projects" className="section">
          <div className="container">
            <div className="sec-head-row reveal">
              <div>
                <span className="eyebrow">Projects</span>
                <h2 className="sec-title">Selected Work</h2>
                <p className="sec-sub">
                  Full-stack builds that highlight my technical range.
                </p>
              </div>
              <a
                href="https://github.com/KasunUdayanga?tab=repositories"
                className="gh-link"
              >
                <FaGithub /> View All <FaExternalLinkAlt className="xs" />
              </a>
            </div>

            <div className="proj-grid">
              {projects.map((p, i) => (
                <article
                  key={p.title}
                  className="proj-card reveal"
                  style={{ "--pc": p.color, animationDelay: `${i * 0.08}s` }}
                >
                  <div className="pc-top">
                    <span className="pc-emoji">{p.emoji}</span>
                    <span className="pc-tag">{p.tag}</span>
                  </div>
                  <h3 className="pc-title">{p.title}</h3>
                  <p className="pc-desc">{p.description}</p>
                  <div className="pc-techs">
                    {p.tech.map((t) => (
                      <span key={t} className="pc-tech">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="pc-footer">
                    <a href={p.github} className="pf-link">
                      <FaGithub /> Code
                    </a>
                    {p.live && (
                      <a
                        href={p.live}
                        className="pf-link"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <FaExternalLinkAlt /> Live
                      </a>
                    )}
                  </div>
                  <div className="pc-accent-bar" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ─── EXPERIENCE (TIMELINE) ─── */}
        <section id="experience" className="section section-alt">
          <div className="container">
            <div className="sec-head reveal">
              <span className="eyebrow">Experience</span>
              <h2 className="sec-title">Where I've Worked</h2>
              <p className="sec-sub">
                Real-world roles where I've shipped production code, supported
                enterprise systems, and grown as an engineer.
              </p>
            </div>

            <div className="timeline">
              {experiences.map((exp, i) => (
                <div
                  key={exp.role + exp.company}
                  className="tl-item reveal"
                  style={{
                    "--tc": exp.color,
                    animationDelay: `${i * 0.1}s`,
                  }}
                >
                  {/* Left column — period */}
                  <div className="tl-period">
                    <span className="tl-date">{exp.period}</span>
                    <span className="tl-type">{exp.type}</span>
                  </div>

                  {/* Center column — dot + line */}
                  <div className="tl-axis">
                    <span className="tl-dot">
                      <span className="tl-dot-inner" />
                    </span>
                    <span className="tl-line" />
                  </div>

                  {/* Right column — content card */}
                  <div className="tl-card">
                    <div className="tl-card-top">
                      <span className="tl-emoji">{exp.emoji}</span>
                      <div>
                        <h3 className="tl-role">{exp.role}</h3>
                        <p className="tl-company">
                          {exp.company} · {exp.location}
                        </p>
                      </div>
                    </div>
                    <ul className="tl-points">
                      {exp.points.map((p) => (
                        <li key={p}>
                          <span className="tl-bullet" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CERTIFICATIONS ─── */}
        <section className="section">
          <div className="container">
            <div className="sec-head reveal">
              <span className="eyebrow">Certifications</span>
              <h2 className="sec-title">Credentials & Training</h2>
              <p className="sec-sub">
                Continuous learning through recognized professional programs.
              </p>
              <br />
              <a
                href="https://www.credly.com/users/kasun-udayanga.822e289c"
                className="gh-link"
                target="_blank"
                rel="noreferrer"
              >
                View Credly Profile <FaExternalLinkAlt className="xs" />
              </a>
            </div>

            <div className="cert-grid">
              {certifications.map((c, i) => (
                <div
                  key={c.title}
                  className="cert-card reveal"
                  style={{ "--cc": c.color, animationDelay: `${i * 0.1}s` }}
                >
                  <div className="cc-badge">
                    <FaCertificate /> Certified
                  </div>
                  <h3>{c.title}</h3>
                  <p className="cc-sub">{c.subtitle}</p>
                  <p className="cc-body">{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── RESEARCH ─── */}
        <section id="research" className="section section-alt">
          <div className="container">
            <div className="sec-head reveal">
              <span className="eyebrow">Research</span>
              <h2 className="sec-title">Research Highlights</h2>
              <p className="sec-sub">
                Publications and datasets focused on Sinhala NLP and transformer
                evaluation.
              </p>
            </div>

            <div className="research-grid">
              {researchWorks.map((r, i) => (
                <article
                  key={r.title}
                  className="research-card reveal"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="research-top">
                    <h3>{r.title}</h3>
                    <span>{r.date}</span>
                  </div>
                  <p className="research-body">{r.description}</p>
                  <p className="research-authors">{r.authors}</p>
                  <div className="research-links">
                    <a
                      href={r.repo}
                      className="gh-link"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaGithub /> Repository
                    </a>
                    <a
                      href={r.dataset}
                      className="gh-link"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaExternalLinkAlt className="xs" /> Dataset
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CONTACT ─── */}
        <section id="contact" className="section">
          <div className="container">
            <div className="contact-layout">
              <div className="contact-left reveal">
                <span className="eyebrow">Contact</span>
                <h2 className="sec-title">
                  Let's build something
                  <br />
                  <em>amazing</em>
                </h2>
                <p className="sec-sub">
                  Have a job opportunity or full-stack challenge? My inbox is
                  always open.
                </p>

                <div className="contact-items">
                  {[
                    {
                      Icon: FaEnvelope,
                      label: "Email",
                      val: "udayangakasun696@gmail.com",
                      href: "mailto:udayangakasun696@gmail.com",
                      c: "#f97316",
                    },
                    {
                      Icon: FaPhoneAlt,
                      label: "Phone",
                      val: "+94 76 585 5386",
                      href: "tel:+94765855386",
                      c: "#0d9488",
                    },
                    {
                      Icon: FaLinkedin,
                      label: "LinkedIn",
                      val: "kasun Imasha Udayanga",
                      href: "https://www.linkedin.com/in/kasunimashaudayanga/",
                      c: "#0077b5",
                    },
                    {
                      Icon: FaGithub,
                      label: "GitHub",
                      val: "Kasun Udayanga",
                      href: "https://github.com/KasunUdayanga",
                      c: "#6b7280",
                    },
                  ].map(({ label, val, href, c }) => (
                    <a key={label} href={href} className="ci-item">
                      <span
                        className="ci-icon"
                        style={{ background: c + "15", color: c }}
                      >
                        {label === "Email" && <FaEnvelope />}
                        {label === "Phone" && <FaPhoneAlt />}
                        {label === "LinkedIn" && <FaLinkedin />}
                        {label === "GitHub" && <FaGithub />}
                      </span>
                      <div>
                        <span className="ci-label">{label}</span>
                        <span className="ci-val">{val}</span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="contact-right reveal">
                <form className="c-form" onSubmit={handleContactSubmit}>
                  <h3>✉️ Drop a Message</h3>
                  <div className="cf-2col">
                    <div className="cf-group">
                      <label>Full Name</label>
                      <input type="text" name="name" placeholder="Your name" />
                    </div>
                    <div className="cf-group">
                      <label>Email</label>
                      <input
                        type="email"
                        name="email"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div className="cf-group">
                    <label>Subject</label>
                    <input
                      type="text"
                      name="subject"
                      placeholder="Job or Project Idea"
                    />
                  </div>
                  <div className="cf-group">
                    <label>Message</label>
                    <textarea
                      rows="4"
                      name="message"
                      placeholder="Tell me about..."
                    />
                  </div>
                  <button type="submit" className="cf-btn">
                    Send Message <FaArrowRight />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* ─── CTA ─── */}
        <section className="cta-wrap">
          <div className="container">
            <div className="cta-box reveal">
              <div className="cta-blob" />
              <span className="eyebrow" style={{ color: "#0d9488" }}>
                Let's Work Together
              </span>
              <h2 className="cta-title">
                Ready to bring your
                <br />
                mind ideas to life?
              </h2>
              <p className="cta-body">
                Actively seeking Job opportunities to contribute, learn, and
                grow alongside an ambitious team.
              </p>
              <div className="cta-actions">
                <a href="#contact" className="btn-primary">
                  Schedule a Call <FaArrowRight />
                </a>
                <a href="#projects" className="btn-secondary">
                  View Projects
                </a>
              </div>
              <div className="cta-chips">
                <span>
                  <FaUserCheck /> Open to roles
                </span>
                <span>
                  <FaChartLine /> Full-stack focus
                </span>
                <span>
                  <FaCloud /> Remote-friendly
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ─── FOOTER ─── */}
      <footer className="footer">
        <div className="footer-inner">
          <p>© 2026 Kasun Udayanga </p>
          <div className="footer-socials">
            <a href="https://github.com/KasunUdayanga">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/kasunimashaudayanga/">
              <FaLinkedin />
            </a>
            <a href="mailto:udayangakasun696@gmail.com">
              <FaEnvelope />
            </a>
          </div>
        </div>
      </footer>
      <a
        href="https://wa.me/94765855386"
        className="whatsapp-float"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
}
