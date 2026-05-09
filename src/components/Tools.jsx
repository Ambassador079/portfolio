// import { motion } from "framer-motion";

// import reactIcon from "../assets/icons/react.png";
// import tailwindIcon from "../assets/icons/tailwind.png";
// import jsIcon from "../assets/icons/javascripts.png";
// import framerIcon from "../assets/icons/framer.png";
// import css from "../assets/icons/css.png";
// import chatgpt from "../assets/icons/chatgpt.png";
// import git from "../assets/icons/git.png";
// import html from "../assets/icons/html.png";

// const tools = [
//   { name: "React", icon: reactIcon },
//   { name: "Tailwind CSS", icon: tailwindIcon },
//   { name: "JavaScript", icon: jsIcon },
//   { name: "Framer Motion", icon: framerIcon },
//   { name: "CSS3", icon: css },
//   { name: "ChatGPT", icon: chatgpt },
//   { name: "Git", icon: git },
//   { name: "HTML5", icon: html },
// ];

// /* duplicate for infinity effect */
// const loopTools = [...tools, ...tools];

// export default function Tools() {
//   return (
//     <section className="bg-black text-white py-24 overflow-hidden relative">
//       {/* BACKGROUND GLOW */}
//       <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

//       {/* GRID BG */}
//       <div
//         className="absolute inset-0 opacity-[0.03]"
//         style={{
//           backgroundImage: `
//             linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
//           `,
//           backgroundSize: "60px 60px",
//         }}
//       />

//       <div className="max-w-7xl mx-auto relative z-10">
//         {/* TITLE */}
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7 }}
//           viewport={{ once: true }}
//           className="text-center px-6"
//         >
//           <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
//             My Creative Stack 🛠️
//           </h2>

//           <p className="text-white/40 mt-5 max-w-2xl mx-auto leading-relaxed">
//             Tools I use to craft modern interfaces, smooth interactions, and
//             digital experiences that feel alive.
//           </p>
//         </motion.div>

//         {/* INFINITE SLIDER */}
//         <div className="mt-20 relative">
//           {/* fade left */}
//           <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-black to-transparent z-20 pointer-events-none" />

//           {/* fade right */}
//           <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-black to-transparent z-20 pointer-events-none" />

//           <motion.div
//             animate={{
//               x: ["0%", "-50%"],
//             }}
//             transition={{
//               duration: 22,
//               repeat: Infinity,
//               ease: "linear",
//             }}
//             className="flex gap-8 w-max"
//           >
//             {loopTools.map((tool, i) => (
//               <motion.div
//                 key={i}
//                 whileHover={{
//                   y: -10,
//                   scale: 1.08,
//                 }}
//                 className="group relative"
//               >
//                 {/* CARD */}
//                 <div
//                   className="
//                     relative
//                     w-24
//                     h-24
//                     rounded-3xl
//                     border
//                     border-white/10
//                     bg-white/[0.03]
//                     backdrop-blur-xl
//                     flex
//                     items-center
//                     justify-center
//                     overflow-hidden
//                     transition-all
//                     duration-300
//                   "
//                 >
//                   {/* glow */}
//                   <div
//                     className="
//                       absolute
//                       inset-0
//                       opacity-0
//                       group-hover:opacity-100
//                       transition
//                       duration-500
//                       bg-blue-500/10
//                     "
//                   />

//                   {/* shine */}
//                   <motion.div
//                     animate={{
//                       x: ["-150%", "250%"],
//                     }}
//                     transition={{
//                       duration: 3,
//                       repeat: Infinity,
//                       repeatDelay: 1,
//                       ease: "linear",
//                     }}
//                     className="
//                       absolute
//                       top-0
//                       left-0
//                       w-1/2
//                       h-full
//                       bg-gradient-to-r
//                       from-transparent
//                       via-white/20
//                       to-transparent
//                       skew-x-[-20deg]
//                     "
//                   />

//                   {/* ICON */}
//                   <img
//                     src={tool.icon}
//                     alt={tool.name}
//                     className="
//                       w-9
//                       h-9
//                       object-contain
//                       relative
//                       z-10
//                       transition-transform
//                       duration-300
//                       group-hover:scale-110
//                     "
//                   />
//                 </div>

//                 {/* TOOLTIP */}
//                 <div
//                   className="
//                     absolute
//                     left-1/2
//                     -translate-x-1/2
//                     mt-3
//                     px-3
//                     py-1.5
//                     rounded-lg
//                     bg-[#111]
//                     border
//                     border-white/10
//                     text-xs
//                     text-white
//                     whitespace-nowrap
//                     opacity-0
//                     group-hover:opacity-100
//                     transition-all
//                     duration-300
//                     pointer-events-none
//                   "
//                 >
//                   {tool.name}
//                 </div>
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }
import { motion } from "framer-motion";

import reactIcon from "../assets/icons/react.png";
import tailwindIcon from "../assets/icons/tailwind.png";
import jsIcon from "../assets/icons/javascripts.png";
import framerIcon from "../assets/icons/framer.png";
import cssIcon from "../assets/icons/css.png";
import chatgptIcon from "../assets/icons/chatgpt.png";
import claude from "../assets/icons/claude.png";
import vercel from "../assets/icons/vercel.png";
import gitIcon from "../assets/icons/git.png";
import htmlIcon from "../assets/icons/html.png";

const tools = [
  { name: "React", icon: reactIcon },
  { name: "Tailwind CSS", icon: tailwindIcon },
  { name: "JavaScript", icon: jsIcon },
  { name: "Framer Motion", icon: framerIcon },
  { name: "CSS3", icon: cssIcon },
  { name: "ChatGPT", icon: chatgptIcon },
  { name: "Claude", icon: claude },
  { name: "Git", icon: gitIcon },
  { name: "HTML5", icon: htmlIcon },
  { name: "vercel", icon: vercel },
];

/* duplicate for infinite effect */
const infiniteTools = [...tools, ...tools];

export default function Tools() {
  return (
    <section
      className="
        relative
        overflow-hidden
        bg-black
        text-white
        py-28
      "
    >
      {/* BG GLOW */}
      <div
        className="
          absolute
          top-1/2
          left-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-[700px]
          h-[700px]
          rounded-full
          bg-blue-500/10
          blur-3xl
          pointer-events-none
        "
      />

      {/* GRID */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10">
        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center px-6"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            My Creative Stack 🛠️
          </h2>

          <p className="mt-5 text-white/40 max-w-2xl mx-auto leading-relaxed">
            Tools I use to craft immersive interfaces and smooth user
            experiences.
          </p>
        </motion.div>

        {/* SLIDER */}
        <div className="relative mt-24">
          {/* fade left */}
          <div
            className="
              absolute
              left-0
              top-0
              bottom-0
              w-40
              bg-gradient-to-r
              from-black
              to-transparent
              z-20
              pointer-events-none
            "
          />

          {/* fade right */}
          <div
            className="
              absolute
              right-0
              top-0
              bottom-0
              w-40
              bg-gradient-to-l
              from-black
              to-transparent
              z-20
              pointer-events-none
            "
          />

          {/* infinite row */}
          <motion.div
            animate={{
              x: ["0%", "-50%"],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex items-center gap-20 w-max"
          >
            {infiniteTools.map((tool, i) => (
              <motion.div
                key={i}
                whileHover={{
                  y: -10,
                  scale: 1.15,
                }}
                className="relative group flex items-center justify-center"
              >
                {/* ICON ONLY */}
                <img
                  src={tool.icon}
                  alt={tool.name}
                  className="
                    w-10
                    h-10
                    object-contain
                    transition-all
                    duration-300
                    drop-shadow-[0_0_12px_rgba(37,99,235,0.15)]
                    group-hover:drop-shadow-[0_0_24px_rgba(37,99,235,0.6)]
                  "
                />

                {/* TOOLTIP */}
                <div
                  className="
                    absolute
                    top-14
                    left-1/2
                    -translate-x-1/2
                    px-3
                    py-1.5
                    rounded-lg
                    bg-[#111]
                    border
                    border-white/10
                    text-xs
                    text-white
                    whitespace-nowrap
                    opacity-0
                    group-hover:opacity-100
                    transition-all
                    duration-300
                    pointer-events-none
                  "
                >
                  {tool.name}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
