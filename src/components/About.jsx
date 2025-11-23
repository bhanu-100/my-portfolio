"use client";
import { motion } from "framer-motion";

// Custom utility class for the brutalist border effect
const customStyles = `
  .brutalist-card {
    border: 4px solid #ffffff; /* white */
    box-shadow: 8px 8px 0 0 #facc15; /* yellow-400 */
  }
`;

export default function About() {
  return (
    <section
      id="about"
      className="w-full py-20 bg-gray-900 text-white px-6"
    >
      <style>{customStyles}</style>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="brutalist-card p-8 sm:p-12 bg-gray-950/70"
        >
          {/* Header - Uppercase, bold, with yellow underline */}
          <h2 className="text-4xl sm:text-5xl font-black uppercase mb-8 text-center tracking-tighter inline-block mx-auto border-b-4 border-yellow-400 pb-1">
            About Me
          </h2>

          <p className="text-gray-300 text-lg leading-relaxed text-left mb-6 font-mono border-l-4 border-yellow-400 pl-4">
            Hi, I'm <span className="text-yellow-400 font-extrabold">BHANU PRATAP SINGH</span>, 
            a passionate and dedicated full-stack developer. I specialize in building 
            robust, scalable, and high-performance applications using modern utility stacks.
          </p>

          {/* Key Skills List - Structured block for emphasis */}
          <div className="bg-gray-800 border-2 border-white p-6 mb-8 mt-6">
            <h3 className="text-xl font-bold uppercase text-white mb-3 border-b-2 border-white/50 pb-1">
              Core Stack
            </h3>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-lg font-mono">
              <span className="text-white font-semibold">C++ (DSA Focused)</span>
              <span className="text-white font-semibold">Java (Spring Boot)</span>
              <span className="text-yellow-400 font-semibold">React.js / Next.js</span>
              <span className="text-yellow-400 font-semibold">Node.js / Express</span>
              <span className="text-white font-semibold">PostgreSQL / MongoDB</span>
            </div>
          </div>

          <p className="text-gray-400 text-lg leading-relaxed text-left font-mono">
            I love solving real-world problems, constantly challenging myself to optimize 
            performance, and focusing on clean, intuitive UI/UX design. My goal is to work 
            in a challenging environment where I can push my limits, learn new technologies, 
            and deliver impactful solutions that make a genuine difference.
          </p>
        </motion.div>
      </div>
    </section>
  );
}