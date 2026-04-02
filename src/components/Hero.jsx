import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center text-center bg-black overflow-hidden">

      {/* 🔥 Animated Background Blobs */}
      <div className="absolute w-[500px] h-[500px] bg-purple-700 rounded-full blur-3xl opacity-30 top-[-100px] left-[-100px] animate-pulse"></div>
      <div className="absolute w-[400px] h-[400px] bg-blue-700 rounded-full blur-3xl opacity-30 bottom-[-100px] right-[-100px] animate-pulse"></div>

      {/* 🌌 Glass Container */}
      <div className="z-10 backdrop-blur-md bg-white/5 border border-white/10 p-10 rounded-3xl shadow-2xl">

        {/* 👋 Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-extrabold mb-4"
        >
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            Lakindu
          </span>{" "}
          👋
        </motion.h1>

        {/* ⚡ Typing Animation */}
        <TypeAnimation
          sequence={[
            "Full Stack Developer 🚀",
            2000,
            "MERN Stack Developer 💻",
            2000,
            "Software Engineer ⚡",
            2000,
          ]}
          speed={50}
          repeat={Infinity}
          className="text-xl md:text-2xl text-gray-300 mb-6"
        />

        {/* 🎯 Buttons */}
        <div className="flex gap-4 justify-center flex-wrap">

          <motion.a
            href="#projects"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full shadow-lg hover:shadow-blue-500/50 transition"
          >
            🚀 View Projects
          </motion.a>

          <motion.a
            href="/cv.pdf"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border border-white/20 rounded-full hover:bg-white/10 transition"
          >
            📄 Download CV
          </motion.a>

        </div>

      </div>
    </section>
  );
}