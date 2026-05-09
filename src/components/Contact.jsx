import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative bg-black text-white py-24 px-6 overflow-hidden"
    >
      {/* 🌌 Subtle Background Glow */}
      <motion.div
        className="absolute w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-3xl top-[-100px] left-[-100px]"
        animate={{ x: [0, 80, -60, 0], y: [0, -60, 60, 0] }}
        transition={{ duration: 18, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-3xl bottom-[-120px] right-[-100px]"
        animate={{ x: [0, -80, 60, 0], y: [0, 60, -60, 0] }}
        transition={{ duration: 20, repeat: Infinity }}
      />

      <div className="relative max-w-4xl mx-auto text-center">
        {/* 🧠 Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-semibold mb-4"
        >
          Let’s build something meaningful.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="text-white/50 max-w-xl mx-auto"
        >
          Got an idea, a project, or just want to connect? I’m always open to
          conversations that lead to something great.
        </motion.p>

        {/* ✉️ Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="mt-12 p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10"
        >
          <form className="flex flex-col gap-5">
            {/* Name */}
            <motion.input
              whileFocus={{ scale: 1.02 }}
              type="text"
              placeholder="Your Name"
              required
              className="bg-black/60 border border-white/10 rounded-xl py-3 px-4 outline-none focus:border-white/30 transition"
            />

            {/* Email */}
            <motion.input
              whileFocus={{ scale: 1.02 }}
              type="email"
              placeholder="Your Email"
              required
              className="bg-black/60 border border-white/10 rounded-xl py-3 px-4 outline-none focus:border-white/30 transition"
            />

            {/* Message */}
            <motion.textarea
              whileFocus={{ scale: 1.02 }}
              placeholder="Your Message"
              required
              className="bg-black/60 border border-white/10 rounded-xl py-3 px-4 h-32 resize-none outline-none focus:border-white/30 transition"
            />

            {/* Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="relative overflow-hidden rounded-xl py-3 font-medium text-white"
              style={{
                background: "linear-gradient(135deg, #7c3aed, #2563eb)",
              }}
            >
              Send Message
              {/* Glow Pulse */}
              <motion.span
                className="absolute inset-0 bg-white/20 blur-xl"
                animate={{ opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
