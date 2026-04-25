import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const ROLES = [
  "Frontend Developer",
  "React Developer",
  "UI Engineer",
  "JavaScript Specialist",
  "Creative Coder",
];
const TECH = ["React", "Tailwind CSS", "JavaScript", "Framer Motion"];

function useTypingEffect(words, typingSpeed = 80, pauseDuration = 1800) {
  const [displayed, setDisplayed] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    let t;
    if (!deleting && charIndex < current.length)
      t = setTimeout(() => setCharIndex((c) => c + 1), typingSpeed);
    else if (!deleting && charIndex === current.length)
      t = setTimeout(() => setDeleting(true), pauseDuration);
    else if (deleting && charIndex > 0)
      t = setTimeout(() => setCharIndex((c) => c - 1), typingSpeed / 2);
    else {
      setDeleting(false);
      setWordIndex((w) => (w + 1) % words.length);
    }
    setDisplayed(current.slice(0, charIndex));
    return () => clearTimeout(t);
  }, [charIndex, deleting, wordIndex, words, typingSpeed, pauseDuration]);

  return displayed;
}

/* Split "Ambassador" into individual letters for the cinematic entrance */
const NAME = "Ambassador".split("");

export default function Hero() {
  const role = useTypingEffect(ROLES);

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        backgroundColor: "#080808",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "100px 24px 60px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        @keyframes blink  { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes pulse  { 0%,100%{opacity:1} 50%{opacity:0.35} }
      `}</style>

      {/* GRID TEXTURE */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),
                         linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)`,
          backgroundSize: "60px 60px",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%,black 40%,transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%,black 40%,transparent 100%)",
        }}
      />

      {/* AMBIENT GLOWS */}
      <div
        style={{
          position: "absolute",
          top: "15%",
          left: "-8%",
          width: "520px",
          height: "520px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle,rgba(37,99,235,0.13) 0%,transparent 70%)",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "5%",
          right: "-5%",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle,rgba(37,99,235,0.08) 0%,transparent 70%)",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      {/* MAIN LAYOUT */}
      <div
        style={{
          maxWidth: "1100px",
          width: "100%",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
          gap: "60px",
          alignItems: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* ══ LEFT — TEXT ══ */}
        <div>
          {/* AVAILABLE BADGE */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ marginBottom: "22px" }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "6px 14px",
                borderRadius: "999px",
                border: "1px solid rgba(37,99,235,0.4)",
                backgroundColor: "rgba(37,99,235,0.1)",
                fontSize: "12px",
                fontWeight: 500,
                color: "#93c5fd",
                fontFamily: "'DM Sans',sans-serif",
                letterSpacing: "0.04em",
              }}
            >
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  backgroundColor: "#3b82f6",
                  boxShadow: "0 0 6px #3b82f6",
                  display: "inline-block",
                  animation: "pulse 2s infinite",
                }}
              />
              Open to opportunities
            </span>
          </motion.div>

          {/* GREETING */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.5 }}
            style={{
              fontSize: "15px",
              color: "rgba(255,255,255,0.4)",
              marginBottom: "10px",
              fontFamily: "'DM Sans',sans-serif",
              letterSpacing: "0.02em",
              margin: "0 0 10px",
            }}
          >
            👋 Hi there, I'm
          </motion.p>

          {/* ── CINEMATIC NAME ── */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: "clamp(44px,6.5vw,80px)",
              fontWeight: 800,
              lineHeight: 1.0,
              letterSpacing: "-0.03em",
              margin: "0 0 14px",

              overflow: "visible",
            }}
          >
            {NAME.map((letter, i) => (
              <motion.span
                key={i}
                initial={{
                  opacity: 0,
                  y: 60,
                  rotateX: 90,
                  filter: "blur(8px)",
                }}
                animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
                transition={{
                  delay: 0.28 + i * 0.045,
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  display: "inline-block",
                  transformOrigin: "bottom center",
                  /* shimmer on hover */
                  cursor: "default",
                }}
                whileHover={{
                  color: "#3b82f6",
                  y: -4,
                  transition: { duration: 0.15 },
                }}
              >
                {letter}
              </motion.span>
            ))}
          </div>

          {/* ANIMATED ROLE */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.5 }}
            style={{
              fontSize: "clamp(18px,2.8vw,30px)",
              fontWeight: 600,
              color: "#3b82f6",
              marginBottom: "22px",
              minHeight: "40px",
              display: "flex",
              alignItems: "center",
              fontFamily: "'Syne',sans-serif",
            }}
          >
            {role}
            <span
              style={{
                display: "inline-block",
                width: "2px",
                height: "1.1em",
                backgroundColor: "#3b82f6",
                marginLeft: "3px",
                animation: "blink 1s step-end infinite",
              }}
            />
          </motion.div>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.82, duration: 0.5 }}
            style={{
              fontSize: "15px",
              lineHeight: 1.8,
              color: "rgba(255,255,255,0.48)",
              maxWidth: "460px",
              margin: "0 0 28px",
              fontFamily: "'DM Sans',sans-serif",
              fontWeight: 300,
            }}
          >
            I craft modern, responsive, and high-performance web experiences.
            Passionate about clean code, pixel-perfect UI, and turning ideas
            into products people love.
          </motion.p>

          {/* TECH BADGES */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.88, duration: 0.5 }}
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginBottom: "34px",
            }}
          >
            {TECH.map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + i * 0.055, duration: 0.28 }}
                whileHover={{
                  scale: 1.08,
                  borderColor: "rgba(59,130,246,0.5)",
                  color: "rgba(255,255,255,0.9)",
                }}
                style={{
                  padding: "4px 12px",
                  borderRadius: "6px",
                  border: "1px solid rgba(255,255,255,0.1)",
                  backgroundColor: "rgba(255,255,255,0.05)",
                  fontSize: "12px",
                  fontWeight: 500,
                  color: "rgba(255,255,255,0.5)",
                  fontFamily: "'DM Sans',sans-serif",
                  letterSpacing: "0.02em",
                  cursor: "default",
                  transition: "border-color 0.2s, color 0.2s",
                }}
              >
                {t}
              </motion.span>
            ))}
          </motion.div>

          {/* CTA BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.5 }}
            style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "13px 28px",
                borderRadius: "12px",
                backgroundColor: "#2563eb",
                color: "#fff",
                fontSize: "14px",
                fontWeight: 600,
                textDecoration: "none",
                fontFamily: "'DM Sans',sans-serif",
                boxShadow: "0 0 32px rgba(37,99,235,0.38)",
                transition: "background-color 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#3b82f6")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#2563eb")
              }
            >
              Hire Me
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.a>

            <motion.a
              href="#projects"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "13px 28px",
                borderRadius: "12px",
                border: "1px solid rgba(255,255,255,0.15)",
                backgroundColor: "rgba(255,255,255,0.05)",
                color: "rgba(255,255,255,0.8)",
                fontSize: "14px",
                fontWeight: 600,
                textDecoration: "none",
                fontFamily: "'DM Sans',sans-serif",
                transition: "background-color 0.2s, border-color 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor =
                  "rgba(255,255,255,0.05)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
              }}
            >
              View Projects
            </motion.a>
          </motion.div>
        </div>

        {/* ══ RIGHT — IMAGE (clean, no overlapping cards) ══ */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: "flex",
            justifyContent: "center",
            position: "relative",
          }}
        >
          {/* Glow blob */}
          <div
            style={{
              position: "absolute",
              width: "300px",
              height: "300px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle,rgba(37,99,235,0.28) 0%,transparent 70%)",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              zIndex: 0,
            }}
          />

          {/* Slow rotating dashed ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            style={{
              position: "absolute",
              width: "360px",
              height: "360px",
              borderRadius: "50%",
              border: "1px dashed rgba(37,99,235,0.22)",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              zIndex: 0,
            }}
          />

          {/* Second counter-rotating ring for depth */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
            style={{
              position: "absolute",
              width: "420px",
              height: "420px",
              borderRadius: "50%",
              border: "1px dashed rgba(255,255,255,0.06)",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              zIndex: 0,
            }}
          />

          {/* PHOTO — pill shape, nothing overlapping it */}
          <div
            style={{
              position: "relative",
              zIndex: 1,
              width: "270px",
              height: "330px",
              borderRadius: "135px 135px 110px 110px",
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow:
                "0 0 70px rgba(37,99,235,0.22), 0 32px 80px rgba(0,0,0,0.65)",
            }}
          >
            <img
              src="src/assets/images/amb.jpg"
              alt="Ambassador"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              onError={(e) => {
                e.currentTarget.style.display = "none";
                const p = e.currentTarget.parentElement;
                p.style.background =
                  "linear-gradient(160deg,#1e3a5f 0%,#0f172a 100%)";
                p.insertAdjacentHTML(
                  "beforeend",
                  `
                  <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;">
                    <div style="width:76px;height:76px;border-radius:50%;background:rgba(37,99,235,0.3);display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800;color:#93c5fd;font-family:'Syne',sans-serif;">A</div>
                    <p style="color:rgba(255,255,255,0.3);font-size:12px;font-family:'DM Sans',sans-serif;margin:0;">Add your photo here</p>
                  </div>`,
                );
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
