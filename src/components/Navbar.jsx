import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const GitHubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 w-full z-50 border-b border-white/10 backdrop-blur-xl"
        style={{
          backgroundColor: scrolled
            ? "rgba(10,10,10,0.9)"
            : "rgba(10,10,10,0.5)",
        }}
      >
        {/* 🔥 animated surface */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            background: [
              "linear-gradient(120deg, transparent, rgba(255,255,255,0.05), transparent)",
              "linear-gradient(300deg, transparent, rgba(255,255,255,0.05), transparent)",
            ],
          }}
          transition={{ duration: 6, repeat: Infinity }}
        />

        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between relative z-10">
          {/* LOGO */}
          <motion.a
            href="#home"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3"
          >
            <div className="w-9 h-9 rounded-lg overflow-hidden border border-white/20 bg-blue-600 flex items-center justify-center">
              <img
                src="src/assets/images/IMG_3562.jpg"
                alt="logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="leading-none">
              <p className="text-white font-semibold text-sm">Ambassador</p>
              <p className="text-white/30 text-[10px] tracking-widest uppercase">
                Labs
              </p>
            </div>
          </motion.a>

          {/* DESKTOP NAV */}
          {!isMobile && (
            <nav className="flex items-center gap-2">
              {LINKS.map(({ label, href }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  whileHover="hover"
                  className="relative px-4 py-2 text-sm text-white/60 rounded-lg"
                >
                  {label}

                  {/* hover bg */}
                  <motion.span
                    variants={{
                      hover: { opacity: 1, scale: 1 },
                      initial: { opacity: 0, scale: 0.8 },
                    }}
                    className="absolute inset-0 bg-white/10 rounded-lg"
                  />

                  {/* underline */}
                  <motion.span
                    className="absolute left-2 right-2 bottom-1 h-[2px] bg-gradient-to-r from-purple-400 to-blue-400"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    style={{ originX: 0 }}
                  />
                </motion.a>
              ))}

              {/* github */}
              <motion.a
                href="https://github.com"
                target="_blank"
                whileHover={{ scale: 1.2, rotate: 10 }}
                className="p-2 text-white/50 hover:text-white"
              >
                <GitHubIcon />
              </motion.a>
            </nav>
          )}

          {/* RIGHT */}
          <div className="flex items-center gap-3">
            {/* CTA */}
            {!isMobile && (
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="relative px-6 py-2 rounded-full font-semibold text-white overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, #7c3aed, #2563eb)",
                }}
              >
                Let’s Chat
                <motion.span
                  className="absolute inset-0 bg-white/20 blur-xl"
                  animate={{ opacity: [0.2, 0.5, 0.2] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.a>
            )}

            {/* MOBILE BUTTON */}
            {isMobile && (
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="w-9 h-9 flex items-center justify-center text-white/70"
              >
                ☰
              </button>
            )}
          </div>
        </div>
      </motion.header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && isMobile && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <motion.div
              initial={{ opacity: 0, y: -30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="fixed top-20 left-4 right-4 bg-black/95 border border-white/10 rounded-2xl p-4 z-50"
            >
              {LINKS.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-3 text-white/70 hover:text-white hover:bg-white/10 rounded-lg"
                >
                  {label}
                </a>
              ))}

              <a
                href="#contact"
                className="block mt-4 text-center bg-blue-600 py-3 rounded-lg text-white font-semibold"
              >
                Let’s Chat
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
