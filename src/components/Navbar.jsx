import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <nav className="fixed w-full top-0 bg-black/30 backdrop-blur-md z-50 px-6 py-4 flex justify-between">
      <h1 className="text-xl font-bold text-white">Lakindu</h1>

      <div className="space-x-6 text-gray-300">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}