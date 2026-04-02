import { motion } from "framer-motion";

const skills = [
  "React", "JavaScript", "PHP", "Python",
  "Java", "PostgreSQL", "MongoDB", "Tailwind CSS"
];

export default function Skills() {
  return (
    <section className="py-20 bg-gray-900">
      <h2 className="text-3xl font-bold text-center mb-10">Skills</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.1 }}
            className="bg-gray-800 p-6 rounded-xl text-center shadow-lg hover:bg-blue-600 transition duration-300"
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </section>
  );
}