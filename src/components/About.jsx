import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-black text-white relative overflow-hidden"
    >
      {/* 🌌 Background Glow */}
      <div className="absolute w-[400px] h-[400px] bg-purple-700 blur-3xl opacity-20 top-[-100px] left-[-100px]"></div>

      {/* Container */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto text-center"
      >
        {/* Title */}
        <h2 className="text-4xl font-bold mb-10">
          About <span className="text-blue-500">Me</span>
        </h2>

        {/* Glass Card */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl">

          {/* Description */}
          <p className="text-gray-300 leading-relaxed text-lg">
            I am a <span className="text-blue-400 font-semibold">Software Engineering undergraduate</span> 
            passionate about building modern, scalable, and high-performance web applications.  
            I specialize in <span className="text-purple-400">MERN Stack</span>, PHP, and PostgreSQL, 
            and I enjoy turning complex problems into clean, efficient solutions.
          </p>

          <p className="text-gray-400 mt-6">
            I focus on writing <span className="text-white">clean code</span>, 
            creating <span className="text-white">beautiful UI/UX</span>, 
            and developing systems that solve real-world problems.
          </p>

          {/* 🔥 Stats */}
          <div className="grid grid-cols-3 gap-6 mt-10 text-center">

            <div>
              <h3 className="text-3xl font-bold text-blue-400">10+</h3>
              <p className="text-gray-400 text-sm">Projects</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-purple-400">4+</h3>
              <p className="text-gray-400 text-sm">Technologies</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-pink-400">∞</h3>
              <p className="text-gray-400 text-sm">Learning</p>
            </div>

          </div>

        </div>
      </motion.div>
    </section>
  );
}