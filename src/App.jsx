// App.jsx
import React, { useEffect, useState } from "react";
import styled, { keyframes } from "styled-components";
import { motion, AnimatePresence } from "framer-motion";

import photo1 from "./images/photo1.jpg";
import photo2 from "./images/photo2.jpg";
import photo3 from "./images/photo3.jpg";
// ensure you add /public/resume.pdf or adapt the path
// e.g. public/resume.pdf -> href="/resume.pdf"

///////////////
// Animations
///////////////
const gradientMove = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

/* animated logo spin / pop */
const logoPop = keyframes`
  0% { transform: scale(1) rotate(0deg); }
  50% { transform: scale(1.08) rotate(8deg); }
  100% { transform: scale(1) rotate(0deg); }
`;

/* subtle float for petals */
const floaty = keyframes`
  0% { transform: translateY(0) rotate(0deg); opacity: 0.95; }
  50% { transform: translateY(-18px) rotate(45deg); opacity: 0.7; }
  100% { transform: translateY(0) rotate(0deg); opacity: 0.95; }
`;

///////////////
// Theme vars
///////////////
const lightVars = {
  "--bg": "#fbfbfc",
  "--bg-panel": "linear-gradient(180deg, #ffffff, #fbfbfb)",
  "--text": "#0f1724",
  "--muted": "#667085",
  "--accent-start": "#ff8364",
  "--accent-end": "#ff5aa7",
  "--accent-contrast": "#ffffff",
  "--accent-soft": "rgba(255,112,96,0.18)",
  "--nav-bg-rgb": "255,255,255",
  "--border-rgb": "15,23,36",
  "--cta-bg": "linear-gradient(90deg,#ff8364,#ff5aa7)",
  "--cta-contrast": "#fff",
  "--cta-shadow": "0 10px 30px rgba(255,90,135,0.08)",
  "--section-shadow": "0 8px 30px rgba(12,10,20,0.04)",
};
const darkVars = {
  "--bg": "#06070a",
  "--bg-panel": "linear-gradient(180deg,#071327,#061021)",
  "--text": "#E6EEF6",
  "--muted": "#9aa6b2",
  "--accent-start": "#ff8364",
  "--accent-end": "#ff5aa7",
  "--accent-contrast": "#0b1020",
  "--accent-soft": "rgba(255,86,140,0.08)",
  "--nav-bg-rgb": "6,7,10",
  "--border-rgb": "230,238,246",
  "--cta-bg": "linear-gradient(90deg,#ff8364,#ff5aa7)",
  "--cta-contrast": "#071327",
  "--cta-shadow": "0 10px 30px rgba(255,90,135,0.06)",
  "--section-shadow": "0 8px 30px rgba(2,6,23,0.5)",
};

///////////////
// Styled components (kept structure you provided, tweaks & new additions)
///////////////
const AppContainer = styled.div`
  min-height: 100vh;
  font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto,
    "Helvetica Neue", Arial;
  color: var(--text);
  background: var(--bg);
  transition: background 300ms ease, color 300ms ease;
  position: relative;
  overflow-x: hidden;
`;

/* global gradient background */
const GlobalGradient = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: linear-gradient(
    120deg,
    rgba(255, 117, 86, 0.06),
    rgba(255, 85, 150, 0.04)
  );
  background-size: 200% 200%;
  animation: ${gradientMove} 18s ease infinite;
`;

/* decorative gold petals wrapper - absolute */
const PetalLayer = styled.div`
  position: absolute;
  inset: 0;
  z-index: 5;
  pointer-events: none;
  overflow: hidden;
`;

/* single petal */
const Petal = styled.div`
  position: absolute;
  width: ${(p) => p.size}px;
  height: ${(p) => Math.round(p.size * 0.6)}px;
  left: ${(p) => p.left}%;
  top: ${(p) => p.top}%;
  transform: rotate(${(p) => p.rotate}deg);
  border-radius: 50% 40% 50% 40%;
  background: radial-gradient(
    circle at 30% 30%,
    ${(p) => p.color} 0%,
    rgba(255, 255, 255, 0.06) 45%
  );
  opacity: 0.9;
  animation: ${floaty} ${(p) => p.duration}s ${(p) => p.delay}s infinite
    ease-in-out;
  filter: blur(${(p) => p.blur}px);
`;

/* cursor following orb */
const CursorOrb = styled.div`
  position: fixed;
  pointer-events: none;
  z-index: 999;
  width: 72px;
  height: 72px;
  border-radius: 999px;
  transform: translate(-50%, -50%);
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(
    circle at 40% 30%,
    rgba(255, 200, 120, 0.95),
    rgba(255, 210, 160, 0.4)
  );
  box-shadow: 0 18px 60px rgba(255, 200, 120, 0.12);
  mix-blend-mode: screen;
  transition: transform 120ms linear;
`;

/* main container with max-width */
const Container = styled.main`
  max-width: 1100px;
  margin: 0 auto;
  padding: 96px 24px 56px;
  position: relative;
  z-index: 10;
`;

/* navbar - centered top, semi translucent */
const Navbar = styled.header`
  position: fixed;
  top: 12px;
  left: 50%;
  transform: translateX(-50%);
  width: calc(100% - 48px);
  max-width: 1100px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 14px;
  background: rgba(var(--nav-bg-rgb), 0.42);
  backdrop-filter: blur(6px);
  border-radius: 12px;
  box-shadow: 0 6px 24px rgba(2, 6, 23, 0.06);
  z-index: 40;
`;

/* brand area + animated logo mark */
const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;
const LogoMark = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  color: var(--accent-contrast);
  background: linear-gradient(135deg, var(--accent-start), var(--accent-end));
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.08);
  animation: ${logoPop} 3.6s ease-in-out infinite;
  transform-origin: center;
`;

/* brand text */
const BrandText = styled.div`
  display: flex;
  flex-direction: column;
  line-height: 1;
`;
const BrandTitle = styled.div`
  font-weight: 700;
  font-size: 15px;
  color: var(--text);
`;
const BrandSub = styled.div`
  font-size: 12px;
  opacity: 0.7;
  color: var(--muted);
`;

/* nav actions */
const NavActions = styled.nav`
  display: flex;
  align-items: center;
  gap: 10px;
`;
const NavButton = styled.a`
  padding: 8px 12px;
  border-radius: 10px;
  border: 0;
  background: transparent;
  color: var(--text);
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  backdrop-filter: blur(3px);
  &:focus {
    outline: 2px dashed rgba(0, 0, 0, 0.08);
    outline-offset: 4px;
  }
`;

/* hero */
const Hero = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 48px 18px 28px;
  gap: 18px;
`;
const HeroRow = styled.div`
  display: flex;
  align-items: center;
  gap: 22px;
  flex-direction: column-reverse;
  @media (min-width: 900px) {
    flex-direction: row;
  }
`;
const HeroCopy = styled.div`
  flex: 1;
  max-width: 680px;
  text-align: left;
`;
const Greeting = styled.div`
  font-size: 14px;
  color: var(--muted);
  margin-bottom: 8px;
`;
const Heading = styled.h1`
  font-size: clamp(28px, 4.2vw, 44px);
  margin: 0;
  line-height: 1.02;
  font-weight: 800;
  background: linear-gradient(90deg, var(--accent-start), var(--accent-end));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;
const Sub = styled.p`
  margin-top: 12px;
  color: var(--muted);
  font-size: 15px;
  line-height: 1.6;
`;
const CtaRow = styled.div`
  margin-top: 18px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`;
const Cta = styled.a`
  padding: 10px 14px;
  border-radius: 12px;
  text-decoration: none;
  font-weight: 700;
  background: var(--cta-bg);
  color: var(--cta-contrast);
  box-shadow: var(--cta-shadow);
`;

/* hero image circle */
const HeroImageWrap = styled.div`
  width: 220px;
  height: 220px;
  border-radius: 999px;
  position: relative;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  box-shadow: 0 30px 80px rgba(12, 10, 20, 0.12);
`;
const HeroImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`;
const HeroGlow = styled.div`
  position: absolute;
  left: 50%;
  bottom: -4%;
  transform: translateX(-50%);
  width: 160%;
  height: 120%;
  border-radius: 50%;
  filter: blur(34px);
  opacity: 0.7;
  background: radial-gradient(
    circle at 50% 60%,
    var(--accent-soft),
    transparent 40%
  );
`;

/* generic section style */
const Section = styled.section`
  margin-top: 36px;
  background: var(--section-bg, transparent);
  padding: 20px;
  border-radius: 14px;
  box-shadow: var(--section-shadow);
`;

/* two-column layout used in About etc */
const TwoCol = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;
  @media (min-width: 900px) {
    grid-template-columns: 1fr 320px;
  }
`;

/* projects grid */
const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin-top: 12px;
`;

const Project = styled(motion.article)`
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.03),
    rgba(255, 255, 255, 0.01)
  );
  padding: 12px;
  border-radius: 12px;
  cursor: pointer;
  border: 1px solid rgba(var(--border-rgb), 0.06);
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 160px;
  justify-content: space-between;
`;
const ProjectImg = styled.img`
  width: 100%;
  height: 110px;
  object-fit: cover;
  border-radius: 8px;
`;
const TagRow = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 12px;
  opacity: 0.8;
  color: var(--muted);
`;

/* skills layout - spaced more from about as requested */
const SkillsWrap = styled.div`
  margin-top: 18px;
`;
const SkillsList = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 12px; /* increased spacing for breathing room */
`;
const SkillPill = styled.div`
  padding: 8px 10px;
  border-radius: 999px;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.03), transparent);
  font-weight: 600;
  font-size: 13px;
  border: 1px solid rgba(var(--border-rgb), 0.04);
`;

/* contact form */
const ContactForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 520px;
  margin: 0 auto;
  margin-top: 8px;
`;
const Input = styled.input`
  padding: 12px;
  border-radius: 10px;
  border: 1px solid rgba(var(--border-rgb), 0.06);
  background: transparent;
  color: var(--text);
`;
const Textarea = styled.textarea`
  padding: 12px;
  border-radius: 10px;
  border: 1px solid rgba(var(--border-rgb), 0.06);
  background: transparent;
  color: var(--text);
  min-height: 120px;
  resize: vertical;
`;
const SendBtn = styled.button`
  padding: 12px;
  border-radius: 10px;
  border: 0;
  background: linear-gradient(90deg, var(--accent-start), var(--accent-end));
  color: var(--accent-contrast);
  font-weight: 700;
  cursor: pointer;
`;

/* socials left column */
const Socials = styled.aside`
  position: fixed;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 60;
`;
const SocialInitial = styled.a`
  width: 44px;
  height: 44px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  background: rgba(var(--nav-bg-rgb), 0.4);
  color: var(--text);
  text-decoration: none;
  border: 1px solid rgba(var(--border-rgb), 0.06);
`;

/* floating WhatsApp icon (we keep this as requested) */
const WhatsApp = styled.a`
  position: fixed;
  right: 18px;
  bottom: 26px;
  width: 64px;
  height: 64px;
  border-radius: 999px;
  background: linear-gradient(135deg, #25d366, #1ebc5d);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 22px;
  z-index: 80;
  box-shadow: 0 12px 40px rgba(37, 211, 102, 0.12);
`;

/* footer */
const Footer = styled.footer`
  margin-top: 28px;
  padding: 28px 10px;
  text-align: center;
  color: var(--muted);
  font-size: 13px;
`;

/* modal for project details */
const ModalBackdrop = styled(motion.div)`
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(2, 6, 23, 0.6);
  z-index: 120;
  padding: 20px;
`;
const ModalCard = styled(motion.div)`
  width: 100%;
  max-width: 920px;
  background: var(--bg-panel);
  border-radius: 14px;
  padding: 18px;
  border: 1px solid rgba(var(--border-rgb), 0.08);
  box-shadow: 0 30px 80px rgba(2, 6, 23, 0.6);
`;

/* resume card (coded resume section) */
const ResumeCard = styled.div`
  padding: 18px;
  border-radius: 12px;
  background: var(--bg-panel);
  border: 1px solid rgba(var(--border-rgb), 0.06);
  box-shadow: var(--section-shadow);
`;

///////////////
// Helper - week number
///////////////
function getWeekNumber(d) {
  // Copy date so don't modify original
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  // Set to nearest Thursday: current date + 4 - current day number
  date.setUTCDate(date.getUTCDate() + 4 - (date.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((date - yearStart) / 86400000 + 1) / 7);
  return weekNo;
}

///////////////
// Main App
///////////////
export default function App() {
  // theme stored in localStorage (light | dark)
  const [theme, setTheme] = useState(
    () => localStorage.getItem("sarah:theme") || "light"
  );

  // modal open project
  const [open, setOpen] = useState(null);

  // projects + skills (from your code, kept as-is)
  const projects = [
    {
      id: 1,
      title: "Tech for Kids Fiesta",
      desc: "AI-driven learning games & mini-courses for children.",
      img: photo1,
      tags: ["React", "Education", "AI"],
    },
    {
      id: 2,
      title: "3B Brand Website",
      desc: "Brand + portfolio site for creative businesses.",
      img: photo2,
      tags: ["React", "Design"],
    },
    {
      id: 3,
      title: "Recipe Atlas",
      desc: "A searchable atlas of African spices and dishes.",
      img: photo3,
      tags: ["Next.js", "CMS"],
    },
  ];

  const skills = [
    "React",
    "HTML",
    "CSS",
    "JavaScript",
    "Figma",
    "Teaching",
    "Storytelling",
    "Accessibility",
  ];

  // cursor orb position
  const [cursor, setCursor] = useState({ x: -200, y: -200 });

  // set theme variables to :root
  useEffect(() => {
    const vars = theme === "light" ? lightVars : darkVars;
    Object.entries(vars).forEach(([k, v]) =>
      document.documentElement.style.setProperty(k, v)
    );
    localStorage.setItem("sarah:theme", theme);
  }, [theme]);

  // mousemove listener for cursor orb (debounced-ish by requestAnimationFrame)
  useEffect(() => {
    let raf = null;
    const onMove = (e) => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setCursor({ x: e.clientX, y: e.clientY });
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // generate petals (randomized) once per session
  const [petals] = useState(() => {
    const arr = [];
    const colors = ["#F2C94C", "#F7D88A", "#FFDFA6"];
    for (let i = 0; i < 24; i++) {
      arr.push({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 8 + Math.random() * 48,
        rotate: Math.random() * 360,
        color: colors[Math.floor(Math.random() * colors.length)],
        duration: 6 + Math.random() * 10,
        delay: Math.random() * 6,
        blur: Math.random() * 2,
      });
    }
    return arr;
  });

  // time & greeting updater
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const weekday = now.toLocaleDateString(undefined, { weekday: "long" });
  const day = now.getDate();
  const month = now.toLocaleDateString(undefined, { month: "long" });
  const year = now.getFullYear();
  const time = now.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const weekNumber = getWeekNumber(now);

  // accessibility: close modal on escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <AppContainer>
      <GlobalGradient />

      {/* Petal layer (gold dust petals) */}
      <PetalLayer aria-hidden>
        {petals.map((p) => (
          <Petal
            key={p.id}
            left={p.left}
            top={p.top}
            size={p.size}
            rotate={p.rotate}
            color={p.color}
            duration={p.duration}
            delay={p.delay}
            blur={p.blur}
            style={{ transformOrigin: "center" }}
          />
        ))}
      </PetalLayer>

      {/* Cursor-following orb */}
      <CursorOrb style={{ left: cursor.x, top: cursor.y }} aria-hidden>
        {/* subtle inner content for stylistic center */}
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            background: "rgba(255,240,210,0.9)",
          }}
        />
      </CursorOrb>

      <Container>
        <Navbar role="navigation" aria-label="Main navigation">
          <Brand>
            <LogoMark aria-hidden>SE</LogoMark>
            <BrandText>
              <BrandTitle>Sarah Eja</BrandTitle>
              <BrandSub>Chef • Counsellor • Front-end</BrandSub>
            </BrandText>
          </Brand>

          <NavActions>
            <NavButton href="#projects">Projects</NavButton>
            <NavButton href="#resume">Resume</NavButton>
            <NavButton href="#contact">Contact</NavButton>
            <NavButton
              as="button"
              onClick={() =>
                setTheme((t) => (t === "light" ? "dark" : "light"))
              }
              aria-label="Toggle theme"
            >
              {theme === "light" ? "Dark" : "Light"}
            </NavButton>
          </NavActions>
        </Navbar>

        {/* HERO */}
        <Hero aria-labelledby="hero-heading" id="home">
          <HeroRow>
            <HeroCopy>
              {/* Greeting component (dynamic). EXACT copy of requested text structure */}
              <Greeting>
                Hello Stranger, thank you for stopping by on my page... it is{" "}
                {weekday}, Week {weekNumber}, {day} {month} {year} and the time{" "}
                {time}
              </Greeting>

              {/* Hero heading & copy */}
              <Heading id="hero-heading">
                Whichi the text, I'm Sarah — I blend design, code and
                storytelling
              </Heading>
              <Sub>
                I blend design, code and storytelling to create learning tools
                and experiences for children, parents and schools. I cook, I
                counsel, I code.
              </Sub>

              {/* CTAs: Download resume (PDF) + View coded resume */}
              <CtaRow>
                {/* Download resume (will open provided file or initiate download). Put resume.pdf into public folder. */}
                <Cta
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                >
                  Download resume
                </Cta>

                {/* View coded resume section on the page */}
                <Cta
                  href="#resume"
                  style={{
                    background: "transparent",
                    color: "var(--accent-start)",
                    border: "1px solid rgba(var(--border-rgb),0.06)",
                  }}
                >
                  View resume
                </Cta>

                {/* Projects anchor */}
                <Cta
                  href="#projects"
                  style={{
                    background: "transparent",
                    color: "var(--accent-end)",
                    border: "1px solid rgba(var(--border-rgb),0.06)",
                  }}
                >
                  View projects
                </Cta>
              </CtaRow>
            </HeroCopy>

            {/* Hero Image */}
            <div
              style={{
                flex: "0 0 260px",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <HeroImageWrap>
                <HeroImg src="../src/images/me2.jpg" alt="Sarah headshot" />
                <HeroGlow />
              </HeroImageWrap>
            </div>
          </HeroRow>
        </Hero>

        {/* ABOUT + SKILLS */}
        <Section aria-labelledby="about">
          <TwoCol>
            <div>
              <h3 id="about">About</h3>
              <p style={{ color: "var(--muted)", marginTop: 8 }}>
                I teach kids and families how to use technology creatively and
                safely. My background combines culinary storytelling, counseling
                and front-end development — which helps me design experiences
                that are caring, clear and delightful.
              </p>

              {/* Skills moved into own block with more spacing from About */}
              <SkillsWrap id="skills" aria-labelledby="skills-heading">
                <h4 id="skills-heading" style={{ marginTop: 18 }}>
                  Skills
                </h4>
                <SkillsList>
                  {skills.map((s) => (
                    <SkillPill key={s}>{s}</SkillPill>
                  ))}
                </SkillsList>
              </SkillsWrap>

              <h4 style={{ marginTop: 22 }}>Selected projects</h4>
              <TagRow style={{ marginTop: 8 }}>
                Case studies, games, learning platforms — written with empathy
                for kids and parents.
              </TagRow>
            </div>

            {/* intentionally empty aside column for future content (e.g. testimonial, awards) */}
            <div
              aria-hidden
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* placeholder box (keeps layout balanced on wide screens) */}
              <div
                style={{
                  width: "100%",
                  maxWidth: 280,
                  textAlign: "center",
                  color: "var(--muted)",
                }}
              >
                <div
                  style={{
                    height: 160,
                    borderRadius: 12,
                    border: "1px dashed rgba(0,0,0,0.05)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 12,
                  }}
                >
                  Your showcase / testimonial / awards
                </div>
              </div>
            </div>
          </TwoCol>
        </Section>

        {/* PROJECTS */}
        <Section id="projects" aria-labelledby="projects-heading">
          <h3 id="projects-heading">Projects</h3>
          <ProjectsGrid>
            {projects.map((p) => (
              <Project
                key={p.id}
                whileHover={{ y: -6 }}
                onClick={() => setOpen(p)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter") setOpen(p);
                }}
                aria-label={`Open project ${p.title}`}
              >
                <div>
                  <ProjectImg src={p.img} alt={p.title} />
                </div>
                <div>
                  <div style={{ fontWeight: 700 }}>{p.title}</div>
                  <div style={{ marginTop: 6, color: "var(--muted)" }}>
                    {p.desc}
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 8,
                  }}
                >
                  <TagRow>
                    {p.tags.map((t) => (
                      <span key={t}>#{t}</span>
                    ))}
                  </TagRow>
                  <div style={{ fontSize: 12, opacity: 0.7 }}>View</div>
                </div>
              </Project>
            ))}
          </ProjectsGrid>
        </Section>

        {/* CODED RESUME SECTION - accessible and visible */}
        <Section id="resume" aria-labelledby="resume-heading">
          <h3 id="resume-heading">Resume</h3>
          <ResumeCard>
            {/* Short summary + structured resume (you can expand the content as needed) */}
            <div style={{ display: "flex", gap: 16, flexDirection: "column" }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: 12,
                    overflow: "hidden",
                    flexShrink: 0,
                  }}
                >
                  <img
                    src="../src/images/me2.jpg"
                    alt="Sarah headshot"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
                <div>
                  <div style={{ fontWeight: 800 }}>Sarah Eja</div>
                  <div style={{ color: "var(--muted)", marginTop: 6 }}>
                    Chef • Counsellor • Front-end developer
                  </div>
                </div>
              </div>

              <div>
                <strong>Summary</strong>
                <p style={{ marginTop: 8, color: "var(--muted)" }}>
                  I design learning experiences for children and families,
                  combining culinary storytelling, counseling and front-end
                  engineering to create accessible, empathetic digital tools.
                </p>
              </div>

              <div
                style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12 }}
              >
                <div>
                  <strong>Experience</strong>
                  <ul style={{ marginTop: 8 }}>
                    <li>
                      <strong>Founder / Educator</strong> — Tech for Kids
                      (2023–Present)
                    </li>
                    <li>
                      <strong>Frontend Developer</strong> — Freelance
                      (2021–Present)
                    </li>
                  </ul>
                </div>

                <div>
                  <strong>Education</strong>
                  <ul style={{ marginTop: 8 }}>
                    <li>Chef School — Culinary Arts</li>
                    <li>Certificate in Counseling</li>
                  </ul>
                </div>

                <div>
                  <strong>Skills</strong>
                  <SkillsList style={{ marginTop: 8 }}>
                    {skills.map((s) => (
                      <SkillPill key={s}>{s}</SkillPill>
                    ))}
                  </SkillsList>
                </div>
              </div>
            </div>
          </ResumeCard>
          <p style={{ marginTop: 12, color: "var(--muted)" }}>
            Tip: this coded resume is good for accessibility and SEO. Use the
            Download button above to provide a printable/print-ready resume
            file.
          </p>
        </Section>

        {/* CONTACT */}
        <Section id="contact" aria-labelledby="contact-heading">
          <h3 id="contact-heading">Contact</h3>
          <p style={{ color: "var(--muted)", marginTop: 8 }}>
            Want to collaborate or book a talk? Send a message or reach me on
            WhatsApp.
          </p>
          <ContactForm
            onSubmit={(e) => {
              e.preventDefault();
              alert("Message sent — replace with real form integration");
            }}
          >
            <Input placeholder="Your name" aria-label="Name" />
            <Input placeholder="Your email" aria-label="Email" />
            <Textarea placeholder="Message" aria-label="Message" />
            <div style={{ display: "flex", gap: 10 }}>
              <SendBtn type="submit">Send message</SendBtn>
              {/* Removed the inline 'Message on WhatsApp' CTA as requested since the floating icon already exists */}
              <Cta
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                Download resume
              </Cta>
            </div>
          </ContactForm>
        </Section>

        <Footer>
          © {new Date().getFullYear()} Sarah Eja — Built with care • Inspired by
          portfolios I love
        </Footer>
      </Container>

      {/* Left socials (keeps current links, you can change hrefs) */}
      <Socials aria-hidden>
        <SocialInitial
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          IG
        </SocialInitial>
        <SocialInitial
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          TW
        </SocialInitial>
        <SocialInitial
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          GH
        </SocialInitial>
      </Socials>

      {/* Floating WhatsApp icon kept (your primary quick contact) */}
      <WhatsApp
        title="Chat on WhatsApp"
        href="https://wa.me/2347033594070"
        target="_blank"
        rel="noopener noreferrer"
      >
        💬
      </WhatsApp>

      {/* Project modal */}
      <AnimatePresence>
        {open && (
          <ModalBackdrop
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <ModalCard
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                style={{ display: "flex", gap: 18, alignItems: "flex-start" }}
              >
                <img
                  src={open.img}
                  alt={open.title}
                  style={{
                    width: 220,
                    height: 140,
                    objectFit: "cover",
                    borderRadius: 12,
                  }}
                />
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: 0 }}>{open.title}</h4>
                  <p style={{ color: "var(--muted)", marginTop: 8 }}>
                    {open.desc}
                  </p>
                  <div style={{ marginTop: 12 }}>
                    <strong>Highlights</strong>
                    <ul>
                      <li>
                        Problem → approach → impact (write real copy here)
                      </li>
                      <li>Tech: React, CSS, tiny animations</li>
                      <li>Role: design, front-end, testing</li>
                    </ul>
                  </div>
                </div>
                <div
                  style={{
                    minWidth: 80,
                    display: "flex",
                    justifyContent: "flex-end",
                  }}
                >
                  <button
                    onClick={() => setOpen(null)}
                    style={{
                      background: "transparent",
                      border: 0,
                      fontSize: 14,
                      cursor: "pointer",
                    }}
                  >
                    Close
                  </button>
                </div>
              </div>
            </ModalCard>
          </ModalBackdrop>
        )}
      </AnimatePresence>
    </AppContainer>
  );
}
