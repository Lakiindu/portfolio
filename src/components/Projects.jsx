import { motion } from "framer-motion";

const projects = [
  {
    title: "Gym Management System",
    desc: "Full-stack PHP + PostgreSQL system with admin & member dashboards.",
    image: "https://via.placeholder.com/600x400",
    github: "https://github.com/",
    live: "#",
    tech: ["PHP", "PostgreSQL", "Tailwind"],
  },
  {
    title: "Jewellery Management System",
    desc: "MERN stack app with authentication and inventory management.",
    image: "https://via.placeholder.com/600x400",
    github: "https://github.com/",
    live: "#",
    tech: ["MongoDB", "Express", "React", "Node"],
  },
  {
    title: "IoT Smart Irrigation",
    desc: "Sensor-based irrigation system with real-time monitoring.",
    image: "https://via.placeholder.com/600x400",
    github: "https://github.com/",
    live: "#",
    tech: ["IoT", "Arduino", "Sensors"],
  },
  {
    title: "Selenium Automation",
    desc: "Automated testing scripts for real-world user workflows.",
    image: "https://via.placeholder.com/600x400",
    github: "https://github.com/",
    live: "#",
    tech: ["Java", "Selenium"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 bg-black text-white">
      
      {/* 🔥 Title */}
      <h2 className="text-4xl font-bold text-center mb-16">
        🚀 My Projects
      </h2>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">

        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            viewport={{ once: true }}
            className="group relative bg-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 hover:border-blue-500/40 transition"
          >

            {/* 🖼 Image */}
            <div className="overflow-hidden">
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-52 object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            {/* 📦 Content */}
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">{p.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{p.desc}</p>

              {/* ⚡ Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-4">
                {p.tech.map((t, index) => (
                  <span
                    key={index}
                    className="text-xs px-3 py-1 bg-blue-600/20 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* 🔗 Buttons */}
              <div className="flex gap-4">
                <a
                  href={p.github}
                  target="_blank"
                  className="text-sm px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition"
                >
                  💻 Code
                </a>

                <a
                  href={p.live}
                  target="_blank"
                  className="text-sm px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-500 transition"
                >
                  🌐 Live
                </a>
              </div>
            </div>

            {/* ✨ Glow Effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-gradient-to-r from-blue-500/10 to-purple-500/10"></div>

          </motion.div>
        ))}

      </div>
    </section>
  );
}