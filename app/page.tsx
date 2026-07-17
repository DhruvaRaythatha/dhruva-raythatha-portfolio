"use client";

import { useEffect, useRef, useState } from "react";

const journeyStops = [
  {
    index: "01",
    label: "Scale",
    title: "75,000+ investors. One dependable journey.",
    body: "I build and own FastAPI microservices behind PaisaSmart’s chatbot-led onboarding, investments, payments and portfolio experiences.",
    proof: "Production infrastructure serving 75,000+ users",
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis"],
  },
  {
    index: "02",
    label: "Transactions",
    title: "Money moves. Every state has to be right.",
    body: "From order creation and OTP verification to webhooks, payment retries and critical notifications, I own the transaction path end to end.",
    proof: "~1,000 SIP and lump-sum transactions processed",
    stack: ["Webhooks", "Payments", "Retries", "Observability"],
  },
  {
    index: "03",
    label: "Realtime",
    title: "Conversations that stay live at production scale.",
    body: "I engineered a WebSocket layer and React chat-history portal that gives sales teams a live view of every customer conversation.",
    proof: "250,000+ realtime messages handled",
    stack: ["WebSockets", "ScyllaDB", "React", "Grafana"],
  },
  {
    index: "04",
    label: "Data",
    title: "A decade of fund data, ready when it matters.",
    body: "A DuckDB-powered ETL pipeline moves ten years of mutual-fund data from S3 into PostgreSQL with faster, cleaner analytical access.",
    proof: "30% lower data latency",
    stack: ["DuckDB", "AWS S3", "ETL", "PostgreSQL"],
  },
];

const publications = [
  {
    code: "P01",
    venue: "IEEE SMART 2024",
    title: "AR-Based Indoor Navigation System with Improved Accessibility",
    note: "Scopus indexed",
  },
  {
    code: "P02",
    venue: "ICDAM",
    title:
      "Deep Learning Based ICT Model for Enroute Confirmation of Waitlisted Tickets",
    note: "Scopus indexed · Top 20%",
  },
  {
    code: "P03",
    venue: "ICGER",
    title:
      "Empirical Analysis of Growth of the IT Sector in India and its Sustainability",
    note: "Scopus indexed",
  },
];

function PortalWorld() {
  return (
    <div className="portal-wrap" aria-label="A stylized infrastructure world">
      <div className="portal-aura" />
      <div className="portal-frame">
        <div className="portal-sky">
          <span className="star star-a" />
          <span className="star star-b" />
          <span className="star star-c" />
          <span className="star star-d" />
          <span className="world-moon" />
          <span className="mountain mountain-a" />
          <span className="mountain mountain-b" />
          <span className="mountain mountain-c" />
          <span className="service service-a">
            <i />
          </span>
          <span className="service service-b">
            <i />
          </span>
          <span className="service service-c">
            <i />
          </span>
          <span className="service service-d">
            <i />
          </span>
          <span className="route route-a" />
          <span className="route route-b" />
          <span className="route route-c" />
          <span className="hero-packet">
            <i />
          </span>
          <span className="terrain terrain-back" />
          <span className="terrain terrain-front" />
        </div>
      </div>
      <div className="portal-coordinates">
        <span>19.0760° N</span>
        <span>72.8777° E</span>
      </div>
    </div>
  );
}

function JourneyWorld({ active }: { active: number }) {
  const current = journeyStops[active];

  return (
    <div className={`journey-console is-chapter-${active + 1}`}>
      <div className="console-bar">
        <span className="console-live">
          <i />
          LIVE SYSTEM
        </span>
        <span>ROUTE / 0{active + 1}</span>
      </div>
      <div className="journey-world" aria-hidden="true">
        <div className="journey-sky" />
        <span className="journey-orb" />
        <span className="journey-ridge ridge-one" />
        <span className="journey-ridge ridge-two" />
        <span className="journey-road" />
        <span className="road-mark mark-one" />
        <span className="road-mark mark-two" />
        <span className="road-mark mark-three" />
        <span className="checkpoint checkpoint-one">
          <i>API</i>
        </span>
        <span className="checkpoint checkpoint-two">
          <i>TXN</i>
        </span>
        <span className="checkpoint checkpoint-three">
          <i>WS</i>
        </span>
        <span className="checkpoint checkpoint-four">
          <i>ETL</i>
        </span>
        <span className="moving-packet">
          <i />
        </span>
        <span className="world-ground" />
      </div>
      <div className="console-readout" aria-live="polite">
        <div>
          <span>NOW EXPLORING</span>
          <strong>{current.label}</strong>
        </div>
        <div>
          <span>SIGNAL</span>
          <strong>HEALTHY</strong>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [activeChapter, setActiveChapter] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;

    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      root.style.setProperty("--page-progress", progress.toFixed(4));
      rafRef.current = null;
    };

    const onScroll = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(updateProgress);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          const next = Number(
            (visible.target as HTMLElement).dataset.chapter ?? 0,
          );
          setActiveChapter(next);
        }
      },
      { rootMargin: "-32% 0px -42% 0px", threshold: [0.15, 0.35, 0.65] },
    );

    document
      .querySelectorAll<HTMLElement>("[data-chapter]")
      .forEach((chapter) => observer.observe(chapter));

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePortalPointer = (
    event: React.PointerEvent<HTMLDivElement>,
  ) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--pointer-x", x.toFixed(3));
    event.currentTarget.style.setProperty("--pointer-y", y.toFixed(3));
  };

  return (
    <main className="site-shell">
      <div className="progress-rail" aria-hidden="true">
        <span />
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="Dhruva Raythatha home">
          <span className="brand-mark">DR</span>
          <span className="brand-copy">
            <strong>INFRA.WORLD</strong>
            <small>MUMBAI · INDIA</small>
          </span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#systems">Systems</a>
          <a href="#research">Research</a>
          <a href="#contact">Contact</a>
        </nav>
        <a
          className="header-status"
          href="mailto:dhruva.raythatha18@gmail.com"
        >
          <i />
          Available for software engineering roles
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">
            BACKEND ENGINEER · PYTHON · FASTAPI · DISTRIBUTED SYSTEMS
          </p>
          <h1>
            I BUILD SYSTEMS
            <span>YOU DON&apos;T NOTICE</span>
            <em>UNTIL THEY SCALE.</em>
          </h1>
          <p className="hero-intro">
            I&apos;m Dhruva Raythatha. I build the quiet infrastructure behind
            financial products people trust—from transaction workflows to
            realtime conversations and data pipelines.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#work">
              ENTER THE SYSTEMS <span>↗</span>
            </a>
            <a
              className="text-action"
              href="/Dhruva_Raythatha_Resume_2026.pdf"
              download
            >
              DOWNLOAD RÉSUMÉ <span>↓</span>
            </a>
          </div>
        </div>

        <div className="hero-world" onPointerMove={handlePortalPointer}>
          <div className="world-label">
            <span>SELECTED ENVIRONMENT</span>
            <strong>PRODUCTION</strong>
          </div>
          <PortalWorld />
          <div className="world-code">
            <span>async def scale():</span>
            <span> &nbsp;return resilient</span>
          </div>
        </div>

        <div className="impact-strip" aria-label="Selected impact">
          <div className="impact-title">
            <span>SELECTED IMPACT</span>
            <small>01—04</small>
          </div>
          <div>
            <strong>75K+</strong>
            <span>USERS SERVED</span>
          </div>
          <div>
            <strong>250K+</strong>
            <span>LIVE MESSAGES</span>
          </div>
          <div>
            <strong>~1,000</strong>
            <span>TRANSACTIONS</span>
          </div>
          <div>
            <strong>30%</strong>
            <span>LOWER LATENCY</span>
          </div>
        </div>

        <a className="scroll-cue" href="#work">
          <span>SCROLL TO TRAVEL</span>
          <i />
        </a>
      </section>

      <section className="journey-section" id="work">
        <div className="section-heading">
          <p className="section-index">01 / PRODUCTION JOURNEY</p>
          <h2>
            Four checkpoints.
            <span>One system that holds up.</span>
          </h2>
          <p>
            Follow a request through the infrastructure I build and operate at
            PaisaSmart.
          </p>
        </div>

        <div className="journey-layout">
          <div className="journey-sticky">
            <JourneyWorld active={activeChapter} />
          </div>

          <div className="chapter-list">
            {journeyStops.map((stop, index) => (
              <article
                className={activeChapter === index ? "is-active" : ""}
                data-chapter={index}
                key={stop.index}
              >
                <div className="chapter-topline">
                  <span>{stop.index}</span>
                  <span>{stop.label}</span>
                </div>
                <h3>{stop.title}</h3>
                <p>{stop.body}</p>
                <strong className="chapter-proof">{stop.proof}</strong>
                <ul aria-label={`${stop.label} technologies`}>
                  {stop.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="systems-section" id="systems">
        <div className="systems-title">
          <p className="section-index">02 / SYSTEM MAP</p>
          <h2>
            THE QUIET MACHINERY
            <span>BEHIND PRODUCTS PEOPLE TRUST.</span>
          </h2>
        </div>

        <div className="systems-map">
          <div className="map-orbit orbit-one" />
          <div className="map-orbit orbit-two" />
          <span className="map-core">DR</span>
          <article className="system-card card-backend">
            <span>SYS.01</span>
            <h3>Backend</h3>
            <p>Microservices, REST APIs, cron jobs and PDF reporting.</p>
            <small>PYTHON · FASTAPI · PYDANTIC</small>
          </article>
          <article className="system-card card-data">
            <span>SYS.02</span>
            <h3>Data</h3>
            <p>Reliable pipelines across analytical and operational stores.</p>
            <small>POSTGRES · DUCKDB · S3</small>
          </article>
          <article className="system-card card-realtime">
            <span>SYS.03</span>
            <h3>Realtime</h3>
            <p>Live conversations, events and customer-visible state.</p>
            <small>WEBSOCKETS · SCYLLADB · REDIS</small>
          </article>
          <article className="system-card card-reliability">
            <span>SYS.04</span>
            <h3>Reliability</h3>
            <p>Production ownership from dashboards to the final hotfix.</p>
            <small>GRAFANA · DOCKER · PYTEST</small>
          </article>
          <div className="map-caption">
            <span>CURRENT SIGNAL</span>
            <strong>ALL SERVICES HEALTHY</strong>
          </div>
        </div>

        <div className="experience-band">
          <div>
            <span>2025—NOW</span>
            <strong>Backend Engineer</strong>
            <p>Elixir Equities · PaisaSmart</p>
          </div>
          <div>
            <span>2024</span>
            <strong>Machine Learning Intern</strong>
            <p>HackVeda · Fraud detection and market prediction</p>
          </div>
          <div>
            <span>2025</span>
            <strong>BTech · Information Technology</strong>
            <p>NMIMS MPSTME · 3.8 / 4.0 CGPA</p>
          </div>
        </div>
      </section>

      <section className="research-section" id="research">
        <div className="research-lead">
          <p className="section-index">03 / RESEARCH SIGNALS</p>
          <h2>
            BUILDING BEYOND
            <span>THE REQUEST–RESPONSE CYCLE.</span>
          </h2>
          <p>
            Three Scopus-indexed publications, with work spanning accessible
            augmented reality, predictive systems and technology research.
          </p>
        </div>

        <div className="ar-feature">
          <div className="ar-visual" aria-hidden="true">
            <span className="ar-grid" />
            <span className="ar-marker marker-a">A</span>
            <span className="ar-marker marker-b">B</span>
            <span className="ar-route route-one" />
            <span className="ar-route route-two" />
            <span className="ar-user" />
          </div>
          <div className="ar-copy">
            <span>FEATURED PROJECT · IEEE SMART 2024</span>
            <h3>AR Indoor Navigation</h3>
            <p>
              A GPS-free indoor navigation system built with Unity and Vuforia,
              using marker-based and marker-less tracking to overlay accessible
              realtime directions.
            </p>
            <div>
              <span>UNITY</span>
              <span>VUFORIA</span>
              <span>COMPUTER VISION</span>
            </div>
          </div>
        </div>

        <div className="publication-list">
          {publications.map((publication) => (
            <article key={publication.code}>
              <span>{publication.code}</span>
              <div>
                <small>{publication.venue}</small>
                <h3>{publication.title}</h3>
              </div>
              <strong>{publication.note}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-orbit" aria-hidden="true">
          <span />
          <i />
        </div>
        <p className="section-index">04 / OPEN CHANNEL</p>
        <h2>
          HAVE A SYSTEM
          <span>THAT NEEDS TO HOLD UP?</span>
        </h2>
        <p className="contact-intro">
          I&apos;m looking for software engineering roles where I can build
          reliable products and systems at scale.
        </p>
        <div className="contact-actions">
          <a
            className="primary-action"
            href="mailto:dhruva.raythatha18@gmail.com"
          >
            START A CONVERSATION <span>↗</span>
          </a>
          <a
            className="text-action"
            href="https://linkedin.com/in/dhruva-raythatha-99442b265"
            target="_blank"
            rel="noreferrer"
          >
            LINKEDIN <span>↗</span>
          </a>
          <a
            className="text-action"
            href="/Dhruva_Raythatha_Resume_2026.pdf"
            download
          >
            RÉSUMÉ <span>↓</span>
          </a>
        </div>
        <a
          className="email-line"
          href="mailto:dhruva.raythatha18@gmail.com"
        >
          dhruva.raythatha18@gmail.com
        </a>
      </section>

      <footer>
        <span>© 2026 DHRUVA RAYTHATHA</span>
        <span>ENGINEERED IN MUMBAI · INDIA</span>
        <a href="#home">BACK TO ORIGIN ↑</a>
      </footer>
    </main>
  );
}
