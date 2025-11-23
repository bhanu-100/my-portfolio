"use client";
import React from 'react';
import { motion } from "framer-motion";

// --- Data: Updated Skill List based on Bhanu_resume_july_2025.pdf ---
const skills = [
  "C++ (Competitive Programming)",
  "Java / Spring Boot",
  "Next.js (Server-Side Rendering)",
  "React.js / JavaScript",
  "Node.js / Express.js",
  "HTML5 / CSS3 / Bootstrap",
  "MongoDB",
  "PostgreSQL / SQL",
  "Git & GitHub",
  "Tailwind CSS",
  "Microservice Architecture",
  "Tools: VS Code, Postman, ChatGPT",
  "Problem Solving (500+ DSA Questions)",
  "Agile Methodologies (Industrial Training)",
];

// --- Resume File Path ---
// This is the direct link to the uploaded PDF, enabling both viewing and downloading.
const RESUME_URL = process.env.NEXT_PUBLIC_RESUME_URL;

// --- Custom Styles for Brutalist Effect ---
// This CSS defines the unique border and shadow effect used on the skill cards and the button.
const customStyles = `
  .skill-card-brutalist, .brutalist-button {
    /* Base style: thick white border, shadow is yellow-400 */
    border: 3px solid #ffffff; 
    box-shadow: 4px 4px 0 0 #facc15; 
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  }
  .skill-card-brutalist:hover, .brutalist-button:hover {
    /* Hover effect: larger shadow (orange-600) and lift/shift */
    box-shadow: 8px 8px 0 0 #f97316; 
    transform: translate(-4px, -4px); /* Moves card up and left by 4px */
  }
`;

// --- Main App Component ---
export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0f1f] py-20 font-inter">
      
      {/* Inject custom styles */}
      <style>{customStyles}</style>

      <section className="px-6 max-w-6xl mx-auto text-white">
        
        {/* Section Header */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-black uppercase text-center mb-10 tracking-tighter inline-block mx-auto border-b-4 border-yellow-400 pb-1"
        >
          Technical Skills
        </motion.h2>

        {/* Resume Download Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex justify-center mb-16"
        >
          <a
            href={RESUME_URL}
            // The 'download' attribute prompts the browser to save the file
            download="Bhanu_Pratap_Singh_Resume.pdf"
            // The 'target="_blank"' allows the user to view the PDF in a new tab if they right-click and open
            target="_blank"
            rel="noopener noreferrer"
            className="brutalist-button px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold uppercase text-lg shadow-yellow-400 inline-flex items-center space-x-2"
          >
            {/* Download Icon (SVG) */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
            <span>View / Download Resume</span>
          </a>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="p-5 bg-gray-950/70 text-center text-white font-mono uppercase text-sm skill-card-brutalist cursor-pointer select-none"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}