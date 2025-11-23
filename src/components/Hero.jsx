"use client";
import { motion } from "framer-motion";

// Custom utility class for the brutalist shadow effect
const customStyles = `
  .brutalist-shadow {
    box-shadow: 6px 6px 0 0 #facc15; /* yellow-400 */
    transition: all 0.2s ease-in-out;
  }
  .brutalist-shadow:hover {
    box-shadow: 10px 10px 0 0 #f97316; /* orange-600 */
    transform: translate(-4px, -4px);
  }
`;

export default function Hero() {
  // Function to scroll to a section smoothly
  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const section = document.querySelector(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center text-center px-6 bg-gray-900 pt-20 pb-12">
      <style>{customStyles}</style>
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl"
      >
        <p className="text-sm md:text-base text-white mb-4 tracking-widest uppercase font-mono border-b-2 border-yellow-400 inline-block px-2 pb-1">
          Hello, I'm
        </p>

        <h1 className="text-6xl sm:text-7xl md:text-8xl font-black mb-4 leading-none tracking-tighter">
          <span className="text-white border-b-8 border-yellow-400 pb-2">BHANU PRATAP</span>
          <br />
          <span className="text-yellow-400 text-6xl sm:text-7xl md:text-8xl">SINGH</span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-2xl md:text-3xl text-yellow-400 font-extrabold tracking-wide mb-8 border-t-4 border-b-4 border-white/10 py-3 mx-auto max-w-xl"
        >
          FULL-STACK DEVELOPER & PROBLEM SOLVER
        </motion.p>

        <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed font-mono">
          I build modern web applications using <span className="text-yellow-400">Next.js</span>,  
          <span className="text-orange-400"> Spring Boot</span>,  
          <span className="text-green-400"> MERN stack</span> and  
          <span className="text-white"> Java/C++</span>.  
          Passionate about creating products that solve real-world problems.
        </p>

        <div className="flex items-center justify-center gap-6 mt-8">
          {/* Scroll to Projects Section */}
          <button
            onClick={(e) => scrollToSection(e, "#projects")}
            className="px-8 py-3 bg-yellow-400 text-gray-900 font-bold uppercase tracking-wider text-lg border-4 border-white cursor-pointer brutalist-shadow"
          >
            View Projects
          </button>

          {/* Scroll to Contact Section */}
          <button
            onClick={(e) => scrollToSection(e, "#contact")}
            className="px-8 py-3 bg-gray-900 text-white font-bold uppercase tracking-wider text-lg border-4 border-white hover:bg-gray-800 cursor-pointer"
          >
            Contact Me
          </button>
        </div>
      </motion.div>
    </section>
  );
}
