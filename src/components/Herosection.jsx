import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const ROLES = [
  "Frontend Developer",
  "React Developer",
  "UI Engineer",
  "JavaScript Specialist",
  "Creative Coder",
];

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

        @keyframes blink {
          0%,100% { opacity:1 }
          50% { opacity:0 }
        }

        @keyframes pulse {
          0%,100% { opacity:1 }
          50% { opacity:0.35 }
        }
      `}</style>

      {/* GRID TEXTURE */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),
            linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)
          `,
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

      {/* MAIN CONTENT */}
      <div
        style={{
          maxWidth: "950px",
          width: "100%",
          margin: "0 auto",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* BADGE */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.1,
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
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
              Available for freelance & remote work
            </span>
          </motion.div>

          {/* GREETING */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.5 }}
            style={{
              fontSize: "15px",
              color: "rgba(255,255,255,0.45)",
              marginBottom: "10px",
              fontFamily: "'DM Sans',sans-serif",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Welcome to my digital space ✨
          </motion.p>

          {/* NAME */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              fontSize: "clamp(48px,7vw,90px)",
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-0.05em",
              margin: "0 0 16px",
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
                animate={{
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                  filter: "blur(0px)",
                }}
                transition={{
                  delay: 0.28 + i * 0.045,
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  color: "#3b82f6",
                  y: -4,
                  transition: { duration: 0.15 },
                }}
                style={{
                  display: "inline-block",
                  transformOrigin: "bottom center",
                  cursor: "default",
                }}
              >
                {letter}
              </motion.span>
            ))}
          </div>

          {/* ROLE */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.5 }}
            style={{
              fontSize: "clamp(18px,2.8vw,30px)",
              fontWeight: 600,
              color: "#3b82f6",
              marginBottom: "24px",
              minHeight: "40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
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
              fontSize: "16px",
              lineHeight: 1.9,
              color: "rgba(255,255,255,0.55)",
              maxWidth: "680px",
              margin: "0 0 36px",
              fontFamily: "'DM Sans',sans-serif",
              fontWeight: 300,
            }}
          >
            I build sleek, modern, and interactive web experiences with clean
            code and smooth animations. Passionate about crafting interfaces
            that not only look stunning but feel alive.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.5 }}
            style={{
              display: "flex",
              gap: "14px",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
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
              }}
            >
              Hire Me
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
              }}
            >
              View Projects
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
