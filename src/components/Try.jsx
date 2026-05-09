import { useState, useEffect, useRef, useCallback } from “react”;

const CAPABILITIES = [
“Crafting Interactive Experiences”,
“Architecting Scalable React Applications”,
“Engineering Clean, Performant JavaScript Logic”,
];

const GLITCH_CHARS = “!<>-_\/[]{}—=+*^?#@$%”;

function useGlitchTyper(words, typingSpeed = 55, glitchDuration = 380, pauseDuration = 2200) {
const [display, setDisplay] = useState(””);
const [phase, setPhase] = useState(“typing”); // typing | pause | glitching | clearing
const [wordIndex, setWordIndex] = useState(0);
const frameRef = useRef(null);

const Try = useCallback((target, onDone) => {
let iterations = 0;
const max = 12;
const interval = setInterval(() => {
setDisplay(
target
.split(””)
.map((ch, i) => {
if (i < target.length - Math.floor((max - iterations) * (target.length / max))) return ch;
return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
})
.join(””)
);
if (++iterations >= max) {
clearInterval(interval);
setDisplay(””);
onDone();
}
}, glitchDuration / max);
return () => clearInterval(interval);
}, [glitchDuration]);

useEffect(() => {
const word = CAPABILITIES[wordIndex];
let i = 0;

```
if (phase === "typing") {
  const type = () => {
    if (i <= word.length) {
      setDisplay(word.slice(0, i));
      i++;
      frameRef.current = setTimeout(type, typingSpeed);
    } else {
      setPhase("pause");
    }
  };
  frameRef.current = setTimeout(type, 100);
} else if (phase === "pause") {
  frameRef.current = setTimeout(() => setPhase("glitching"), pauseDuration);
} else if (phase === "glitching") {
  const cleanup = glitch(word, () => {
    setWordIndex((prev) => (prev + 1) % CAPABILITIES.length);
    setPhase("typing");
  });
  return cleanup;
}

return () => clearTimeout(frameRef.current);
```

}, [phase, wordIndex, glitch, typingSpeed, pauseDuration]);

return display;
}

// Neural Network Canvas
function NeuralCanvas() {
const canvasRef = useRef(null);
const mouseRef = useRef({ x: 0, y: 0 });
const animRef = useRef(null);
const nodesRef = useRef([]);

useEffect(() => {
const canvas = canvasRef.current;
const ctx = canvas.getContext(“2d”);

```
const resize = () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
};
resize();
window.addEventListener("resize", resize);

const onMouse = (e) => {
  mouseRef.current = { x: e.clientX, y: e.clientY };
};
window.addEventListener("mousemove", onMouse);

// Create nodes
const count = Math.floor((window.innerWidth * window.innerHeight) / 14000);
nodesRef.current = Array.from({ length: count }, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  vx: (Math.random() - 0.5) * 0.28,
  vy: (Math.random() - 0.5) * 0.28,
  r: Math.random() * 1.8 + 0.4,
  pulse: Math.random() * Math.PI * 2,
}));

const draw = () => {
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const nodes = nodesRef.current;
  const mx = mouseRef.current.x;
  const my = mouseRef.current.y;

  // Update
  nodes.forEach((n) => {
    n.pulse += 0.018;
    const dx = mx - n.x;
    const dy = my - n.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 180) {
      n.vx -= (dx / dist) * 0.012;
      n.vy -= (dy / dist) * 0.012;
    }
    n.vx *= 0.992;
    n.vy *= 0.992;
    n.x += n.vx;
    n.y += n.vy;
    if (n.x < 0 || n.x > w) n.vx *= -1;
    if (n.y < 0 || n.y > h) n.vy *= -1;
  });

  // Draw connections
  const maxDist = 160;
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < maxDist) {
        const alpha = (1 - d / maxDist) * 0.35;
        ctx.beginPath();
        ctx.strokeStyle = `rgba(130, 180, 255, ${alpha})`;
        ctx.lineWidth = 0.6;
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(nodes[j].x, nodes[j].y);
        ctx.stroke();
      }
    }
  }

  // Draw mouse-reactive lines
  nodes.forEach((n) => {
    const dx = mx - n.x;
    const dy = my - n.y;
    const d = Math.sqrt(dx * dx + dy * dy);
    if (d < 220) {
      const alpha = (1 - d / 220) * 0.55;
      ctx.beginPath();
      ctx.strokeStyle = `rgba(100, 200, 255, ${alpha})`;
      ctx.lineWidth = 0.8;
      ctx.moveTo(n.x, n.y);
      ctx.lineTo(mx, my);
      ctx.stroke();
    }
  });

  // Draw nodes
  nodes.forEach((n) => {
    const glow = 0.6 + Math.sin(n.pulse) * 0.4;
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r * glow, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(160, 210, 255, ${0.5 + Math.sin(n.pulse) * 0.3})`;
    ctx.fill();
  });

  animRef.current = requestAnimationFrame(draw);
};

draw();

return () => {
  cancelAnimationFrame(animRef.current);
  window.removeEventListener("resize", resize);
  window.removeEventListener("mousemove", onMouse);
};
```

}, []);

return (
<canvas
ref={canvasRef}
style={{
position: “absolute”,
inset: 0,
width: “100%”,
height: “100%”,
pointerEvents: “none”,
}}
/>
);
}

export default function HeroSection() {
const glitchText = useGlitchTyper(CAPABILITIES);
const [mounted, setMounted] = useState(false);
const [hoverTalk, setHoverTalk] = useState(false);
const [hoverProjects, setHoverProjects] = useState(false);

useEffect(() => {
setTimeout(() => setMounted(true), 100);
}, []);

return (
<div style={styles.root}>
{/* Imports */}
<style>{`
@import url(‘https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Mono:wght@300;400&family=Outfit:wght@300;400;500&display=swap’);

```
    * { box-sizing: border-box; margin: 0; padding: 0; }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(28px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    @keyframes scanline {
      0%   { transform: translateY(-100%); }
      100% { transform: translateY(100vh); }
    }
    @keyframes borderPulse {
      0%,100% { box-shadow: 0 0 12px rgba(100,200,255,0.4), 0 0 30px rgba(100,200,255,0.15), inset 0 0 12px rgba(100,200,255,0.08); }
      50%      { box-shadow: 0 0 22px rgba(100,200,255,0.7), 0 0 55px rgba(100,200,255,0.28), inset 0 0 18px rgba(100,200,255,0.12); }
    }
    @keyframes cursorBlink {
      0%,100% { opacity: 1; }
      50%      { opacity: 0; }
    }
    @keyframes subtleFloat {
      0%,100% { transform: translateY(0px); }
      50%      { transform: translateY(-6px); }
    }
    @keyframes gridReveal {
      from { opacity: 0; }
      to   { opacity: 1; }
    }

    .cursor::after {
      content: '|';
      display: inline-block;
      margin-left: 2px;
      color: #64c8ff;
      animation: cursorBlink 0.9s ease-in-out infinite;
      font-weight: 300;
    }

    .btn-talk {
      transition: all 0.35s cubic-bezier(0.23, 1, 0.32, 1);
    }
    .btn-talk:hover {
      animation: borderPulse 1.8s ease-in-out infinite;
      background: rgba(100,200,255,0.15) !important;
      transform: translateY(-2px);
    }
    .btn-projects {
      transition: all 0.35s cubic-bezier(0.23, 1, 0.32, 1);
    }
    .btn-projects:hover {
      background: rgba(100,200,255,0.1) !important;
      border-color: rgba(100,200,255,0.8) !important;
      color: #a8e6ff !important;
      transform: translateY(-2px);
      box-shadow: 0 0 20px rgba(100,200,255,0.2);
    }
  `}</style>

  {/* Background layers */}
  <div style={styles.bg} />
  <div style={styles.bgGrid} />
  <div style={styles.bgVignette} />
  <div style={styles.scanlineWrap}>
    <div style={styles.scanline} />
  </div>

  {/* Neural Canvas */}
  <NeuralCanvas />

  {/* Hero Content */}
  <div style={styles.container}>

    {/* Eyebrow label */}
    <div style={{
      ...styles.eyebrow,
      opacity: mounted ? 1 : 0,
      animation: mounted ? "fadeUp 0.7s ease 0.1s both" : "none",
    }}>
      <span style={styles.eyebrowDot} />
      <span style={styles.eyebrowText}>PORTFOLIO · 2025</span>
    </div>

    {/* Primary Heading */}
    <h1 style={{
      ...styles.heading,
      opacity: mounted ? 1 : 0,
      animation: mounted ? "fadeUp 0.85s cubic-bezier(0.16,1,0.3,1) 0.25s both" : "none",
    }}>
      <span style={styles.headingHi}>Hi, I'm</span>
      <br />
      <span style={styles.headingName}>Ambassador.</span>
    </h1>

    {/* Hook */}
    <p style={{
      ...styles.hook,
      opacity: mounted ? 1 : 0,
      animation: mounted ? "fadeUp 0.85s cubic-bezier(0.16,1,0.3,1) 0.45s both" : "none",
    }}>
      I bridge the gap between{" "}
      <span style={styles.hookAccent}>complex logic</span> and{" "}
      <span style={styles.hookAccent}>human-centric design</span>, transforming
      abstract ideas into high-performance digital reality.
    </p>

    {/* Why line */}
    <p style={{
      ...styles.why,
      opacity: mounted ? 1 : 0,
      animation: mounted ? "fadeUp 0.7s ease 0.6s both" : "none",
    }}>
      A front-end developer doesn't just make sites — they{" "}
      <em style={{ color: "#a0d4f5", fontStyle: "italic" }}>engineer the first impression</em>{" "}
      and architect every step of the user's journey.
    </p>

    {/* Divider */}
    <div style={{
      ...styles.divider,
      opacity: mounted ? 1 : 0,
      animation: mounted ? "fadeUp 0.6s ease 0.75s both" : "none",
    }} />

    {/* Dynamic Capability */}
    <div style={{
      ...styles.capabilityWrap,
      opacity: mounted ? 1 : 0,
      animation: mounted ? "fadeUp 0.7s ease 0.85s both" : "none",
    }}>
      <span style={styles.capabilityLabel}>Currently —</span>
      <span className="cursor" style={styles.capabilityText}>
        {glitchText}
      </span>
    </div>

    {/* CTAs */}
    <div style={{
      ...styles.ctaRow,
      opacity: mounted ? 1 : 0,
      animation: mounted ? "fadeUp 0.7s ease 1.05s both" : "none",
    }}>
      {/* Primary CTA */}
      <button
        className="btn-talk"
        style={styles.btnTalk}
      >
        <span style={styles.btnTalkGlow} />
        <span style={styles.btnLabel}>Let's Talk</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 8 }}>
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </button>

      {/* Secondary CTA */}
      <button
        className="btn-projects"
        style={styles.btnProjects}
      >
        <span style={styles.btnLabel}>My Projects</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 8 }}>
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="14" y="14" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
        </svg>
      </button>
    </div>

    {/* Scroll indicator */}
    <div style={{
      ...styles.scrollIndicator,
      opacity: mounted ? 1 : 0,
      animation: mounted ? "fadeIn 1s ease 1.5s both, subtleFloat 3s ease-in-out 2s infinite" : "none",
    }}>
      <div style={styles.scrollLine} />
      <span style={styles.scrollText}>Scroll</span>
    </div>
  </div>

  {/* Corner accents */}
  <div style={{ ...styles.cornerTL }} />
  <div style={{ ...styles.cornerBR }} />

  {/* Status bar */}
  <div style={styles.statusBar}>
    <div style={styles.statusDot} />
    <span style={styles.statusText}>Available for work · Remote-ready</span>
  </div>
</div>
```

);
}

const styles = {
root: {
position: “relative”,
width: “100%”,
minHeight: “100vh”,
background: “#040810”,
overflow: “hidden”,
display: “flex”,
alignItems: “center”,
justifyContent: “center”,
fontFamily: “‘Outfit’, sans-serif”,
},
bg: {
position: “absolute”,
inset: 0,
background: “radial-gradient(ellipse 80% 60% at 30% 40%, rgba(15,35,70,0.9) 0%, rgba(4,8,16,0) 70%), radial-gradient(ellipse 50% 40% at 70% 70%, rgba(5,20,50,0.7) 0%, transparent 60%)”,
zIndex: 0,
},
bgGrid: {
position: “absolute”,
inset: 0,
backgroundImage: “linear-gradient(rgba(100,180,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(100,180,255,0.03) 1px, transparent 1px)”,
backgroundSize: “60px 60px”,
zIndex: 0,
animation: “gridReveal 2s ease forwards”,
opacity: 0,
},
bgVignette: {
position: “absolute”,
inset: 0,
background: “radial-gradient(ellipse at center, transparent 40%, rgba(4,8,16,0.85) 100%)”,
zIndex: 1,
pointerEvents: “none”,
},
scanlineWrap: {
position: “absolute”,
inset: 0,
overflow: “hidden”,
zIndex: 1,
pointerEvents: “none”,
opacity: 0.04,
},
scanline: {
width: “100%”,
height: “3px”,
background: “rgba(150,210,255,1)”,
animation: “scanline 8s linear infinite”,
},
container: {
position: “relative”,
zIndex: 10,
maxWidth: 820,
width: “90%”,
padding: “60px 0”,
},
eyebrow: {
display: “flex”,
alignItems: “center”,
gap: 10,
marginBottom: 28,
},
eyebrowDot: {
width: 6,
height: 6,
borderRadius: “50%”,
background: “#64c8ff”,
boxShadow: “0 0 10px #64c8ff”,
display: “inline-block”,
animation: “cursorBlink 2.5s ease-in-out infinite”,
},
eyebrowText: {
fontFamily: “‘DM Mono’, monospace”,
fontSize: “0.72rem”,
letterSpacing: “0.25em”,
color: “rgba(100,200,255,0.7)”,
fontWeight: 400,
},
heading: {
fontFamily: “‘Syne’, sans-serif”,
lineHeight: 1.0,
marginBottom: 28,
letterSpacing: “-0.02em”,
},
headingHi: {
fontSize: “clamp(2rem, 5vw, 3.2rem)”,
fontWeight: 700,
color: “rgba(180,210,240,0.75)”,
display: “block”,
marginBottom: 4,
},
headingName: {
fontSize: “clamp(3.8rem, 10vw, 7.5rem)”,
fontWeight: 800,
color: “#ffffff”,
background: “linear-gradient(135deg, #ffffff 30%, #8ecfef 70%, #64c8ff 100%)”,
WebkitBackgroundClip: “text”,
WebkitTextFillColor: “transparent”,
backgroundClip: “text”,
display: “block”,
filter: “drop-shadow(0 0 40px rgba(100,200,255,0.15))”,
},
hook: {
fontSize: “clamp(1rem, 2.2vw, 1.18rem)”,
lineHeight: 1.75,
color: “rgba(200,220,240,0.78)”,
fontWeight: 300,
maxWidth: 620,
marginBottom: 16,
letterSpacing: “0.01em”,
},
hookAccent: {
color: “#a8deff”,
fontWeight: 500,
},
why: {
fontSize: “0.9rem”,
lineHeight: 1.7,
color: “rgba(150,180,210,0.55)”,
fontWeight: 300,
maxWidth: 560,
marginBottom: 32,
letterSpacing: “0.01em”,
},
divider: {
width: 48,
height: 1,
background: “linear-gradient(90deg, rgba(100,200,255,0.6), transparent)”,
marginBottom: 28,
},
capabilityWrap: {
display: “flex”,
alignItems: “baseline”,
gap: 14,
marginBottom: 44,
minHeight: 36,
},
capabilityLabel: {
fontFamily: “‘DM Mono’, monospace”,
fontSize: “0.7rem”,
color: “rgba(100,200,255,0.45)”,
letterSpacing: “0.12em”,
whiteSpace: “nowrap”,
fontWeight: 300,
},
capabilityText: {
fontFamily: “‘DM Mono’, monospace”,
fontSize: “clamp(0.9rem, 2vw, 1.05rem)”,
color: “#64c8ff”,
fontWeight: 400,
letterSpacing: “0.04em”,
minWidth: 0,
},
ctaRow: {
display: “flex”,
gap: 16,
flexWrap: “wrap”,
marginBottom: 64,
},
btnTalk: {
position: “relative”,
display: “inline-flex”,
alignItems: “center”,
padding: “14px 32px”,
background: “rgba(100,200,255,0.08)”,
border: “1px solid rgba(100,200,255,0.45)”,
borderRadius: 4,
color: “#a8e6ff”,
fontSize: “0.9rem”,
fontWeight: 500,
fontFamily: “‘Outfit’, sans-serif”,
letterSpacing: “0.06em”,
cursor: “pointer”,
backdropFilter: “blur(12px)”,
WebkitBackdropFilter: “blur(12px)”,
boxShadow: “0 0 12px rgba(100,200,255,0.15), inset 0 0 8px rgba(100,200,255,0.05)”,
overflow: “hidden”,
},
btnTalkGlow: {
position: “absolute”,
inset: 0,
background: “radial-gradient(ellipse at 50% -20%, rgba(100,200,255,0.15), transparent 70%)”,
pointerEvents: “none”,
},
btnProjects: {
display: “inline-flex”,
alignItems: “center”,
padding: “14px 32px”,
background: “transparent”,
border: “1px solid rgba(140,180,220,0.3)”,
borderRadius: 4,
color: “rgba(170,200,230,0.7)”,
fontSize: “0.9rem”,
fontWeight: 500,
fontFamily: “‘Outfit’, sans-serif”,
letterSpacing: “0.06em”,
cursor: “pointer”,
},
btnLabel: {
position: “relative”,
zIndex: 1,
},
scrollIndicator: {
display: “flex”,
flexDirection: “column”,
alignItems: “center”,
gap: 8,
position: “absolute”,
bottom: -20,
left: “50%”,
transform: “translateX(-50%)”,
},
scrollLine: {
width: 1,
height: 40,
background: “linear-gradient(to bottom, rgba(100,200,255,0.6), transparent)”,
},
scrollText: {
fontFamily: “‘DM Mono’, monospace”,
fontSize: “0.65rem”,
letterSpacing: “0.2em”,
color: “rgba(100,200,255,0.4)”,
},
cornerTL: {
position: “absolute”,
top: 24,
left: 24,
width: 40,
height: 40,
borderTop: “1px solid rgba(100,200,255,0.3)”,
borderLeft: “1px solid rgba(100,200,255,0.3)”,
zIndex: 10,
pointerEvents: “none”,
},
cornerBR: {
position: “absolute”,
bottom: 24,
right: 24,
width: 40,
height: 40,
borderBottom: “1px solid rgba(100,200,255,0.3)”,
borderRight: “1px solid rgba(100,200,255,0.3)”,
zIndex: 10,
pointerEvents: “none”,
},
statusBar: {
position: “absolute”,
bottom: 28,
left: “50%”,
transform: “translateX(-50%)”,
display: “flex”,
alignItems: “center”,
gap: 8,
zIndex: 10,
},
statusDot: {
width: 6,
height: 6,
borderRadius: “50%”,
background: “#4ade80”,
boxShadow: “0 0 10px #4ade80”,
animation: “cursorBlink 2s ease-in-out infinite”,
},
statusText: {
fontFamily: “‘DM Mono’, monospace”,
fontSize: “0.65rem”,
letterSpacing: “0.15em”,
color: “rgba(120,180,150,0.55)”,
},
};