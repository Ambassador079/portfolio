import { motion } from "framer-motion";

const projects = [
  {
    title: "Ucanada immigration & opportunity platform",
    description:
      "A platform design to guild user seeking opportunity in Canada, providing structured information on jobs, studypathways, and relaocation steps.",
    image: "src/assets/images/ucanada.png",
    tech: ["React", "Tailwind", "JavaScript", "Framer"],
    live: "https://ucanada.vercel.app",
    github: "https://github.com/Ambassador079/Ucanada",
  },
  {
    title: "Chiamaka weekend's meal",
    description:
      "A modern online store with cart, filtering and search features.",
    image: "src/assets/images/chiamaka.png",
    tech: ["React", "Tailwind", "JavaScript"],
    live: "https://chi-amaka.vercel.app/",
    github: "https://github.com/Ambassador079/chi-amaka",
  },
  {
    title: "Portfolio Website",
    description: "Personal portfolio with animations and responsive design.",
    image: "src/assets/images/portfolio.png",
    tech: ["React", "Framer Motion"],
    live: "https://portfolio-amb.vercel.app/",
    github: "#",
  },
  {
    title: "Kassy beauty",
    description: "Clean admin dashboard with charts and analytics layout.",
    image: "src/assets/images/kassy.png",
    tech: ["React", "Chart.js"],
    live: "https://kassy-beauty.vercel.app/",
    github: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-[#0a0a0a] text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* SECTION TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold mb-12"
        >
          My Projects
        </motion.h2>

        {/* PROJECT GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              className="group rounded-2xl overflow-hidden border border-white/10 bg-[#111]"
            >
              {/* IMAGE */}
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              {/* CONTENT */}
              <div className="p-5">
                <h3 className="text-lg font-semibold">{project.title}</h3>

                <p className="text-sm text-white/60 mt-2">
                  {project.description}
                </p>

                {/* TECH STACK */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {project.tech.map((t, index) => (
                    <span
                      key={index}
                      className="text-xs px-2 py-1 rounded bg-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* BUTTONS */}
                <div className="flex gap-3 mt-4">
                  <a
                    href={project.live}
                    className="text-sm text-blue-400 hover:underline"
                  >
                    Live
                  </a>

                  <a
                    href={project.github}
                    className="text-sm text-white/60 hover:text-white"
                  >
                    Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
