import { motion } from "framer-motion";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">

      {/* NAVBAR */}
      <header className="fixed top-0 w-full flex justify-between items-center px-8 py-5 bg-black/60 backdrop-blur-md border-b border-white/10 z-50">
        <h1 className="text-xl font-bold">Laki.dev</h1>

        <nav className="space-x-6 text-sm text-gray-300">
          <a href="#home" className="hover:text-white">Home</a>
          <a href="#about" className="hover:text-white">About</a>
          <a href="#projects" className="hover:text-white">Projects</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold"
        >
          Hi, I'm <span className="text-blue-500">Laki</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-400 mt-4 text-lg"
        >
          Full-Stack Developer | React • PHP • PostgreSQL
        </motion.p>

        <div className="flex gap-4 mt-8">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.1 }}
            className="px-6 py-3 bg-blue-600 rounded-full"
          >
            View Work
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.1 }}
            className="px-6 py-3 border border-white/20 rounded-full"
          >
            Contact Me
          </motion.a>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 px-6 text-center bg-black/40">
        <h2 className="text-3xl font-bold mb-4">About Me</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          I’m a full-stack developer who builds modern, scalable web applications
          with clean UI/UX and strong backend systems using PHP, React, and PostgreSQL.
        </p>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">Projects</h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

          {[
            { title: "Gym System", desc: "Full-stack gym management platform." },
            { title: "E-Commerce", desc: "Shopping system with cart & checkout." },
            { title: "Portfolio", desc: "Modern animated developer portfolio." }
          ].map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 p-6 rounded-xl border border-white/10"
            >
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="text-gray-400 mt-2 text-sm">{p.desc}</p>
            </motion.div>
          ))}

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 px-6 text-center bg-black/40">
        <h2 className="text-3xl font-bold mb-6">Contact Me</h2>

        <form className="max-w-xl mx-auto space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 bg-white/5 border border-white/10 rounded"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 bg-white/5 border border-white/10 rounded"
          />

          <textarea
            placeholder="Your Message"
            className="w-full p-3 bg-white/5 border border-white/10 rounded h-32"
          />

          <button
            type="button"
            className="w-full bg-blue-600 py-3 rounded hover:scale-105 transition"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-gray-500 border-t border-white/10">
        <p>© 2026 Laki.dev — Built with React & Tailwind</p>
        <p className="text-sm mt-2">Designed to impress recruiters 🚀</p>
      </footer>

    </div>
  );
}