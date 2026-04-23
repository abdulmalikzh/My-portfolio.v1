import React from 'react';
import { useInView } from 'react-intersection-observer';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { Wand2, Smartphone, Box, Film, Star } from 'lucide-react';
import Navbar from './components/Navbar';
import ContactCard from './components/ContactCard';
import BlobBackground from './components/BlobBackground';

const SECTION_GAP = 140;


/* --------------------- Design Tokens ----------------------------- */
const C = {
  ink: "#06070E",
  pink: "#F472B6",
  magenta: "#EC4899",
  purple: "#A855F7",
  lilac: "#C084FC",
  blue: "#60A5FA",
  sky: "#A5F3FC",
  cyan: "#22D3EE",
  yellow: "#FACC15",
  red: "#DC2626",
  white70: "rgba(255,255,255,0.7)",
  white60: "rgba(255,255,255,0.6)",
  white55: "rgba(255,255,255,0.55)",
  white50: "rgba(255,255,255,0.5)",
  white45: "rgba(255,255,255,0.45)",
  line: "rgba(255,255,255,0.10)",
};

const glass = {
  background: "rgba(255, 255, 255, 0.05)",
  border: `1px solid rgba(255, 255, 255, 0.1)`,
};

const glassDark = {
  background: "rgba(255, 255, 255, 0.04)",
  border: `1px solid rgba(255, 255, 255, 0.08)`,
};

const centered = () => ({
  width: "100%",
  maxWidth: 1280,
  marginLeft: "auto",
  marginRight: "auto",
  paddingLeft: "clamp(24px, 4vw, 48px)",
  paddingRight: "clamp(24px, 4vw, 48px)",
  position: "relative",
});

const gradText = (grad) => ({
  background: grad,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
});

/* --------------------- Motion Variants --------------------------- */
const staggerParent = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const staggerChild = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
  },
};

/* --------------------- Reveal wrapper ----------------------------
   viewport={{ once: true }} — animation fires a single time when
   first intersecting, then framer-motion stops observing. Scrolling
   back up no longer re-triggers layout/opacity work.                 */
const Reveal = ({ children, delay = 0, style = {}, className }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px 0px" }}
    transition={{ duration: 0.8, delay: delay / 1000, ease: [0.4, 0, 0.2, 1] }}
    style={style}
  >
    {children}
  </motion.div>
);

const StaggerGrid = ({ children, style = {}, className }) => (
  <motion.div
    className={className}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-60px 0px" }}
    variants={staggerParent}
    style={style}
  >
    {children}
  </motion.div>
);

const StaggerItem = ({ children, style = {} }) => (
  <motion.div variants={staggerChild} style={style}>
    {children}
  </motion.div>
);


/* -------------------------- Hero --------------------------------- */
const Hero = () => (
  <section
    id="top"
    style={{ position: "relative", isolation: "isolate", paddingTop: 180, paddingBottom: 120 }}
  >
    <div style={{ ...centered(), textAlign: "center" }}>
      <Reveal>
        <h1
          className="font-display"
          style={{
            fontSize: "clamp(2.4rem, 6.5vw, 5rem)",
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.035em",
            color: "rgba(255,255,255,0.95)",
            margin: 0,
          }}
        >
          <span style={gradText("linear-gradient(90deg,#22D3EE,#C084FC,#F472B6)")}>
            Not just design
          </span>{" "}
          — I create digital experiences that demand attention and leave a mark.
        </h1>
      </Reveal>

      <Reveal delay={150}>
        <p
          style={{
            margin: "32px auto 0",
            maxWidth: 600,
            fontSize: 16,
            lineHeight: 1.85,
            color: C.white60,
            letterSpacing: "0.005em",
          }}
        >
          Crafting bold, immersive digital experiences that captivate and leave a
          lasting impression. Graphic Designer &amp; UI/UX Designer with 5+ years
          of experience creating impactful visual and digital experiences.
        </p>
      </Reveal>

      <Reveal delay={280}>
        <div style={{ display: "inline-flex", gap: 12, marginTop: 48 }}>
          <a
            href="#graphic-design"
            className="hero-cta"
            style={{
              padding: "12px 28px",
              fontSize: 12,
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.18em",
              color: "#fff",
              textDecoration: "none",
              borderRadius: 14,
              background: "linear-gradient(135deg,rgba(168,85,247,0.2),rgba(37,99,235,0.2))",
              border: "1px solid rgba(168,85,247,0.25)",
              boxShadow: "0 8px 24px -8px rgba(168,85,247,0.2)",
              transition: "transform 250ms ease-out, box-shadow 250ms ease-out",
            }}
          >
            View Work
          </a>
          <a
            href="#contact"
            className="hero-cta-ghost"
            style={{
              padding: "12px 28px",
              fontSize: 12,
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.18em",
              color: C.white70,
              textDecoration: "none",
              borderRadius: 14,
              ...glass,
              transition: "transform 250ms ease-out",
            }}
          >
            Get in Touch
          </a>
        </div>
      </Reveal>

      <Reveal delay={400}>
        <div
          style={{
            marginTop: 72,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 0,
          }}
        >
          <StatPill number="5+" label="Years Graphics" from={C.cyan} to={C.purple} />
          <div style={{ width: 1, height: 48, background: C.line, margin: "0 32px" }} />
          <StatPill number="2+" label="Years UI/UX" from={C.blue} to={C.sky} />
        </div>
      </Reveal>
    </div>
  </section>
);

const StatPill = ({ number, label, from, to }) => {
  const targetNumber = parseInt(number);
  const [displayNumber, setDisplayNumber] = React.useState(0);
  const hasScrambledRef = React.useRef(false);
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });

  React.useEffect(() => {
    if (inView && !hasScrambledRef.current) {
      hasScrambledRef.current = true;
      
      const scrambleInterval = setInterval(() => {
        setDisplayNumber(Math.floor(Math.random() * 10));
      }, 40);

      setTimeout(() => {
        clearInterval(scrambleInterval);
        setDisplayNumber(targetNumber);
      }, 1000);

      return () => clearInterval(scrambleInterval);
    }
  }, [inView, targetNumber]);

  return (
    <div ref={ref} style={{ textAlign: "center" }}>
      <div
        style={{
          fontSize: "5rem",
          fontWeight: 700,
          lineHeight: 1,
          display: "inline-flex",
          alignItems: "center",
        }}
      >
        <span
          className="font-display"
          style={{
            ...gradText(`linear-gradient(180deg,${from},${to})`),
            lineHeight: 1,
          }}
        >
          {displayNumber}
        </span>
        <span
          className="font-display"
          style={{
            ...gradText(`linear-gradient(180deg,${from},${to})`),
            marginLeft: 8,
            fontSize: "5rem",
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          +
        </span>
      </div>
      <div
        style={{
          marginTop: 10,
          fontSize: 10,
          fontWeight: 500,
          textTransform: "uppercase",
          letterSpacing: "0.32em",
          color: C.white45,
        }}
      >
        {label}
      </div>
    </div>
  );
};

/* ------------------------ About card ----------------------------- */
const AboutBio = () => (
  <section id="about" style={{ ...centered(), paddingTop: 8, paddingBottom: 0 }}>
    <Reveal>
      <div
        style={{
          borderRadius: 24,
          padding: "40px 48px",
          ...glass,
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), 0 16px 48px -12px rgba(0,0,0,0.3)",
        }}
      >
        <p style={{ fontSize: 16, lineHeight: 1.95, color: "rgba(255,255,255,0.82)", margin: 0 }}>
          I'm a Graphic Designer and UI/UX Designer with over 5 years of
          experience, focused on creating visually compelling and meaningful
          digital experiences.
        </p>
        <p style={{ marginTop: 20, marginBottom: 0, fontSize: 16, lineHeight: 1.95, color: "rgba(255,255,255,0.82)" }}>
          I combine creativity with strategy to deliver high-quality work across
          multiple disciplines, including 3D, visual effects, and digital content.
        </p>
      </div>
    </Reveal>
  </section>
);

/* ---------------------- Experience ------------------------------- */
const ExperienceSection = () => (
  <section id="experience" style={{ ...centered(), paddingTop: SECTION_GAP, paddingBottom: 0 }}>
    <Reveal>
      <h2
        className="font-display"
        style={{
          position: "relative",
          display: "inline-block",
          fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
          fontWeight: 700,
          letterSpacing: "-0.03em",
          color: "#fff",
          margin: 0,
        }}
      >
        Experience
        <span
          style={{
            position: "absolute",
            bottom: -10,
            left: 0,
            height: 3,
            width: 80,
            borderRadius: 9999,
            background: "linear-gradient(90deg,#22D3EE,#A855F7 60%,transparent)",
          }}
        />
      </h2>
    </Reveal>

    <StaggerGrid className="exp-grid" style={{ marginTop: 56 }}>
      <StaggerItem>
        <ExperienceCard
          tag="Last Job"
          title="The Office, SA"
          subtitle="Graphic & UI/UX Designer"
          subtitleColor={C.cyan}
          bullets={[
            "Orchestrating visual identities and high-impact marketing collateral for premium corporate clients across Saudi Arabia.",
            "Implementing grid-based design systems that unify brand messaging across multiple digital and physical touchpoints.",
          ]}
          showIcon
        />
      </StaggerItem>

      <StaggerItem>
        <ExperienceCard
          tag="Past Job"
          title="Al Metrek Holding Group"
          subtitle="Graphic Designer & Content Writer"
          subtitleColor={C.lilac}
          paragraph={
            "\u201CSpecialized in translating complex holding strategies into engaging visual narratives and social media content.\u201D"
          }
          compact
        />
      </StaggerItem>
    </StaggerGrid>

    <StaggerGrid className="skill-grid" style={{ marginTop: 40 }}>
      {[
        { icon: Wand2,      label: "Graphic Design", sub: "Branding & Social Media", color: C.pink },
        { icon: Smartphone, label: "UI/UX",          sub: "Web & App",              color: C.lilac },
        { icon: Box,        label: "3D & Interior",  sub: "Beginner",               color: "#EF4444" },
        { icon: Film,       label: "Video Editing",  sub: "Video Content",          color: C.blue },
      ].map((s) => (
        <StaggerItem key={s.label}>
          <SkillCard {...s} />
        </StaggerItem>
      ))}
    </StaggerGrid>
  </section>
);

const ExperienceCard = React.memo(({
  tag, title, subtitle, subtitleColor, bullets, paragraph, showIcon, compact,
}) => (
  <div
    className="exp-card"
    style={{
      position: "relative",
      height: "100%",
      overflow: "hidden",
      borderRadius: 22,
      padding: 32,
      ...glassDark,
      transition: "transform 400ms ease-out, box-shadow 400ms ease-out",
    }}
  >
    <div style={{ position: "relative", display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <span style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.32em", color: C.white45 }}>
          {tag}
        </span>
        <h3 style={{ margin: "12px 0 0", fontSize: 21, fontWeight: 600, letterSpacing: "-0.01em", color: "#fff" }}>
          {title}
        </h3>
        <p style={{ margin: "5px 0 0", fontSize: 13, fontWeight: 500, color: subtitleColor }}>
          {subtitle}
        </p>

        {bullets && (
          <ul style={{ marginTop: 24, marginBottom: 0, padding: 0, listStyle: "none" }}>
            {bullets.map((b, i) => (
              <li key={i} style={{ display: "flex", gap: 12, marginBottom: 14, fontSize: 13, lineHeight: 1.7, color: C.white70 }}>
                <Star style={{ marginTop: 3, width: 14, height: 14, flexShrink: 0, color: i === 0 ? C.cyan : C.lilac, fill: "currentColor" }} />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}

        {paragraph && (
          <p style={{ marginTop: 24, marginBottom: 0, fontSize: 13, fontStyle: "italic", lineHeight: 1.8, color: "rgba(255,255,255,0.60)" }}>
            {paragraph}
          </p>
        )}
      </div>

      {showIcon && !compact && (
        <div style={{ position: "relative", width: 64, height: 64, flexShrink: 0, borderRadius: 14, ...glass }}>
          <svg viewBox="0 0 24 24" style={{ position: "absolute", inset: 0, margin: "auto", width: 32, height: 32, color: C.white60 }}>
            <path fill="none" stroke="currentColor" strokeWidth="1.4" d="M12 3C7 3 3 6.5 3 11c0 3 2.2 5.5 5 5.8.4 0 .7-.3.7-.7 0-.2-.1-.4-.2-.5-.3-.3-.5-.7-.5-1.1 0-.9.7-1.5 1.5-1.5H12c4 0 7-2.5 7-5.5S16.5 3 12 3Z" />
            <circle cx="7.5" cy="10" r="1" fill="currentColor" />
            <circle cx="10.5" cy="7" r="1" fill="currentColor" />
            <circle cx="14" cy="7" r="1" fill="currentColor" />
            <circle cx="16.5" cy="10" r="1" fill="currentColor" />
          </svg>
        </div>
      )}
    </div>
  </div>
));

const SkillCard = React.memo(({ icon, label, sub, color }) => {
  const Icon = icon;
  return (
    <div
      className="skill-card"
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 18,
        padding: "28px 20px",
        textAlign: "center",
        ...glass,
        transition: "transform 300ms ease-out, box-shadow 300ms ease-out",
      }}
    >
      <div
        style={{
          margin: "0 auto",
          width: 44,
          height: 44,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 13,
          background: `${color}18`,
          border: `1px solid ${color}40`,
        }}
      >
        <Icon style={{ width: 20, height: 20, color }} />
      </div>
      <div style={{ marginTop: 18, fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em", color: "#fff" }}>
        {label}
      </div>
      <div style={{ marginTop: 5, fontSize: 10, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.22em", color: C.white45 }}>
        {sub}
      </div>
    </div>
  );
});

/* ------------------- Creative Graphic Design -------------------- */
const GRAPHIC_PROJECTS = [
  {
    tag: "Rotana",
    title: "Press Conference",
    desc: "I designed the entire conference banner and visual identity on my own.",
    image: "/rotana.jpg",
    top: 0,
    left: 0,
    delay: 0,
    duration: 4,
  },
  {
    tag: "Nayifat Finance",
    title: "Social Media",
    desc: "I worked on designing social media posts for various platforms.",
    image: "/nayifat-finance.png",
    top: 0,
    left: 45,
    delay: 0.5,
    duration: 5,
  },
  {
    tag: "DHIMAN 4x4",
    title: "Brand Identity",
    desc: "I designed the brand identity and visual assets for this project.",
    image: "/dhiman4x4.png",
    top: 55,
    left: 0,
    delay: 1,
    duration: 4.5,
  },
  {
    tag: "City Cement",
    title: "Social Media",
    desc: "I designed social media posts using AI tools and 3D elements in 2021.",
    image: "/city-cement.jpeg",
    top: 55,
    left: 40,
    delay: 1.5,
    duration: 5.5,
  },
];

const GraphicDesignSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.01,
    rootMargin: "300px 0px",
  });

  return (
    <section
      id="graphic-design"
      ref={ref}
      style={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 24px",
        background: "transparent",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background text - absolute positioned */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <div
          className="font-display"
          style={{
            fontSize: "clamp(6rem, 15vw, 12rem)",
            fontWeight: 900,
            letterSpacing: "-0.05em",
            ...gradText("linear-gradient(90deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))"),
            whiteSpace: "nowrap",
          }}
        >
          GRAPHIC DESIGN
        </div>
      </div>

      {/* Main content container for two columns */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: 1400,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "60px",
          flexWrap: "wrap",
        }}
      >
        {/* Left Side: Title and Description */}
        <div
          style={{
            flex: 1,
            minWidth: "300px",
            maxWidth: "500px",
            textAlign: "left",
          }}
        >
          <Reveal>
            <div
              className="font-display"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 700, color: "rgba(255,255,255,0.65)" }}
            >
              Creative
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div
              className="font-display"
              style={{
                marginTop: 8,
                fontSize: "clamp(2.8rem, 6vw, 4.75rem)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                ...gradText("linear-gradient(90deg,#A5F3FC 0%,#C084FC 50%,#F472B6 100%)"),
              }}
            >
              Graphic Design
            </div>
          </Reveal>
          <Reveal delay={160}>
            <p style={{ margin: "20px 0 0", fontSize: 15, lineHeight: 1.8, color: C.white55 }}>
              Exploring the intersection of geometric precision and celestial
              aesthetics. A curated collection of branding, identity systems, and
              high-impact digital campaigns.
            </p>
          </Reveal>
        </div>

        {/* Right Side: 3D Gallery */}
        {inView && (
          <div
            style={{
              flex: 1,
              minWidth: "320px",
              position: "relative",
              width: "100%",
              maxWidth: 900,
              height: 650,
              perspective: "1200px",
              perspectiveOrigin: "50% 50%",
              marginRight: "100px",
              transform: "translateX(-60px)",
            }}
          >
            {GRAPHIC_PROJECTS.map((project, index) => (
              <motion.div
                key={project.tag}
                initial={{ opacity: 0, y: 40, rotateY: -22, rotateX: 5 }}
                animate={{ opacity: 1, y: [0, -30, 0], rotateY: -22, rotateX: 5 }}
                transition={{
                  opacity: { duration: 0.6, delay: index * 0.15 },
                  y: { duration: project.duration, delay: project.delay, repeat: Infinity, ease: "easeInOut" },
                  rotateY: { duration: 0.5 },
                  rotateX: { duration: 0.5 },
                }}
                whileHover={{
                  rotateY: 0,
                  rotateX: 0,
                  scale: 1.1,
                  zIndex: 100,
                }}
                style={{
                  position: "absolute",
                  top: `${project.top}%`,
                  left: `${project.left}%`,
                  width: 400,
                  height: 270,
                  transformStyle: "preserve-3d",
                  filter: "drop-shadow(-15px 25px 35px rgba(0, 0, 0, 0.75))",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: 4,
                    overflow: "hidden",
                    position: "relative",
                    ...glass,
                  }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(to top, rgba(6,7,14,0.95) 0%, transparent 55%)",
                    }}
                  />
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: 20 }}>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.32em",
                        color: C.cyan,
                      }}
                    >
                      {project.tag}
                    </span>
                    <h3
                      style={{
                        margin: "8px 0 0",
                        fontSize: 18,
                        fontWeight: 600,
                        letterSpacing: "-0.01em",
                        color: "#fff",
                      }}
                    >
                      {project.title}
                    </h3>
                    <p
                      style={{
                        margin: "8px 0 0",
                        fontSize: 12,
                        lineHeight: 1.6,
                        color: C.white70,
                      }}
                    >
                      {project.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

/* --------------------- UI/UX Section ----------------------------- */
const UIUXSection = () => {
  const [showProjects, setShowProjects] = React.useState(false);
  const sectionRef = React.useRef(null);
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePosition({ x, y });
  };

  return (
    <section
      id="ui-ux"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        width: "100%",
        position: "relative",
        overflow: "hidden",
        isolation: "isolate",
      }}
    >

      {/* STATE 1: The static glass button */}
      <motion.button
        type="button"
        onClick={() => setShowProjects(true)}
        initial={false}
        animate={showProjects
          ? { opacity: 0, scale: 0.95, pointerEvents: "none", transform: "translate(-50%, -50%) scale(0.95)" }
          : { opacity: 1, scale: 1, pointerEvents: "auto", transform: "translate(-50%, -50%) scale(1)" }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 3,
          width: 400,
          height: 110,
          padding: 0,
          fontFamily: "'Sora', sans-serif",
          fontSize: 14,
          fontWeight: 700,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: "#fff",
          borderRadius: 14,
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(30px)",
          WebkitBackdropFilter: "blur(30px)",
          border: "1px solid rgba(255,255,255,0.2)",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.25), inset 0 0 40px rgba(34,211,238,0.08), 0 20px 60px rgba(0,0,0,0.45)",
          cursor: "pointer",
          textShadow: "0 0 20px rgba(34,211,238,0.4)",
        }}
      >
        EXPLORE UI/UX PROJECTS
      </motion.button>

      {/* STATE 2: 3D reveal row — centered with perspective */}
      <motion.div
        initial={false}
        animate={showProjects
          ? { opacity: 1, pointerEvents: "auto" }
          : { opacity: 0, pointerEvents: "none" }}
        transition={{ duration: 0.6, delay: showProjects ? 0.25 : 0, ease: [0.4, 0, 0.2, 1] }}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 2,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
          perspective: "1000px",
        }}
      >
        <motion.div
          initial={false}
          animate={showProjects ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
          transition={{ duration: 0.6, delay: showProjects ? 0.55 : 0 }}
          style={{
            whiteSpace: "nowrap",
            fontFamily: "'Sora', sans-serif",
            fontSize: 36,
            fontWeight: 700,
            letterSpacing: "0.05em",
            color: "rgba(255,255,255,0.9)",
            textShadow: "0 0 30px rgba(34,211,238,0.6), 0 0 60px rgba(34,211,238,0.3)",
          }}
        >
          COACHEI
        </motion.div>

        <motion.div
          initial={false}
          animate={showProjects ? { 
            opacity: 1, 
            x: 0, 
            scale: 1,
            rotateY: 20 + mousePosition.x * 15,
            rotateX: -mousePosition.y * 10
          } : { 
            opacity: 0, 
            x: -80, 
            scale: 0.9,
            rotateY: 20,
            rotateX: 0
          }}
          transition={{ 
            type: "spring", 
            stiffness: 60, 
            damping: 18, 
            delay: showProjects ? 0.35 : 0,
            rotateY: { duration: 0.3, ease: "easeOut" },
            rotateX: { duration: 0.3, ease: "easeOut" }
          }}
          style={{
            width: 200,
            height: 400,
            flexShrink: 0,
            borderRadius: 20,
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.2)",
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.15), rgba(255,255,255,0.05))",
            boxShadow:
              "-20px 25px 45px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.3)",
            transformStyle: "preserve-3d",
          }}
        >
          <img
            src="/coachei.png"
            alt="COACHEI"
            style={{ width: "120%", height: "120%", objectFit: "cover", display: "block", marginLeft: "-1.0%", marginTop: "-6%" }}
          />
        </motion.div>

        <motion.div
          initial={false}
          animate={showProjects ? { 
            opacity: 1, 
            x: 0, 
            scale: 1,
            rotateY: -20 + mousePosition.x * 15,
            rotateX: -mousePosition.y * 10
          } : { 
            opacity: 0, 
            x: 80, 
            scale: 0.9,
            rotateY: -20,
            rotateX: 0
          }}
          transition={{ 
            type: "spring", 
            stiffness: 60, 
            damping: 18, 
            delay: showProjects ? 0.45 : 0,
            rotateY: { duration: 0.3, ease: "easeOut" },
            rotateX: { duration: 0.3, ease: "easeOut" }
          }}
          style={{
            width: 200,
            height: 400,
            flexShrink: 0,
            borderRadius: 20,
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.2)",
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.15), rgba(255,255,255,0.05))",
            boxShadow:
              "20px 25px 45px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.3)",
            transformStyle: "preserve-3d",
          }}
        >
          <img
            src="/dhimanapp.png"
            alt="DHIMAN 4x4"
            style={{ width: "110%", height: "110%", objectFit: "cover", display: "block", marginLeft: "0%", marginTop: "-5%" }}
          />
        </motion.div>

        <motion.div
          initial={false}
          animate={showProjects ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
          transition={{ duration: 0.6, delay: showProjects ? 0.65 : 0 }}
          style={{
            whiteSpace: "nowrap",
            fontFamily: "'Sora', sans-serif",
            fontSize: 36,
            fontWeight: 700,
            letterSpacing: "0.05em",
            color: "rgba(255,255,255,0.9)",
            textShadow: "0 0 30px rgba(168,85,247,0.6), 0 0 60px rgba(168,85,247,0.3)",
          }}
        >
          DHIMAN 4x4
        </motion.div>
      </motion.div>
    </section>
  );
};

/* --------------------- Footer ------------------------------------ */
const Footer = () => (
  <footer style={{ ...centered(), paddingBottom: 40 }}>
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        borderTop: `1px solid ${C.line}`,
        paddingTop: 24,
        textAlign: "center",
        fontSize: 10,
        textTransform: "uppercase",
        letterSpacing: "0.22em",
        color: "rgba(255,255,255,0.28)",
      }}
    >
      <span>© 2026 Abdulmalik Alzahrani</span>
      <span>Designed · Coded · Crafted</span>
    </div>
  </footer>
);

/* =========================== APP ================================= */
export default function Portfolio() {
  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        overflowX: "hidden",
        width: "100%",
        background: "transparent",
        color: "#fff",
        fontFamily: "'Manrope', ui-sans-serif, system-ui, -apple-system, sans-serif",
        WebkitFontSmoothing: "antialiased",
        MozOsxFontSmoothing: "grayscale",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=Sora:wght@500;600;700;800&display=swap');

        * { box-sizing: border-box; }
        html, body { margin: 0; padding: 0; width: 100%; }
        html { scroll-behavior: smooth; scrollbar-gutter: stable; }
        body {
          font-family: 'Manrope', ui-sans-serif, system-ui, -apple-system, sans-serif;
          background: #06070E;
          color: #fff;
          -webkit-font-smoothing: antialiased;
        }

        .font-display { font-family: 'Sora', 'Manrope', sans-serif; letter-spacing: -0.02em; }
        a { color: inherit; }
        ::selection { background: rgba(34,211,238,0.28); color: #fff; }



        .nav-link { transition: color 250ms ease-out; }
        .nav-link:hover { color: #fff; }
        .hire-btn:hover {
          transform: translateY(-2px);
          box-shadow: inset 0 0 0 1px rgba(255,255,255,0.18), 0 14px 40px -8px rgba(34,211,238,0.7);
        }

        .hero-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 16px 48px -8px rgba(168,85,247,0.6);
        }
        .hero-cta-ghost:hover { transform: translateY(-2px); }

        .exp-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 24px 64px -12px rgba(34,211,238,0.1);
        }
        .skill-card:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 16px 48px -8px rgba(37,99,235,0.22);
        }

        .exp-grid     { display: grid; gap: 24px; grid-template-columns: 1fr; align-items: center; justify-content: center; }
        .skill-grid   { display: grid; gap: 16px; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: center; justify-content: center; }

        @media (min-width: 768px) {
          .exp-grid { grid-template-columns: 1.55fr 1fr; align-items: center; justify-content: center; }
          .skill-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); align-items: center; justify-content: center; }
        }

        /* --- Image defaults for perf: lazy-safe rendering + no jank --- */
        img { max-width: 100%; display: block; }

        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; transition: none !important; }
        }
      `}</style>

      <BlobBackground />
      <Navbar />

      <main style={{ width: "100%", position: "relative" }}>
        <Hero />
        <AboutBio />
        <ExperienceSection />
        <GraphicDesignSection />
        <UIUXSection />

        <section
          id="contact"
          style={{
            width: "100%",
            display: "grid",
            placeItems: "center",
            paddingTop: 40,
            paddingBottom: 80,
            paddingLeft: "clamp(16px, 4vw, 48px)",
            paddingRight: "clamp(16px, 4vw, 48px)",
            margin: "0 auto",
          }}
        >
          <div style={{ width: "100%", maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "center" }}>
            <ContactCard />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
