"use client";
import React from 'react';
import { motion } from "framer-motion";
import { Link as LinkIcon, Github } from 'lucide-react';

// === TEMPORARY SIMULATED CODE FOR CANVAS ENVIRONMENT ===
// Simulates next/link or standard <a> behavior
const Link = ({ href, children, className, onClick, target, rel }) => (
  <a href={href} className={className} onClick={(e) => {
      // Prevent actual navigation to simulate client-side routing
      if (href.startsWith('/')) { 
          e.preventDefault();
          if (onClick) onClick(href);
      }
    }}
    target={target}
    rel={rel}
  >{children}</a>
);
// =======================================================


// --- ProjectCard Component (Derived from previous steps) ---
// This component is included here for the file to be self-contained.
function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="p-6 bg-gray-800/50 backdrop-blur-lg border-2 border-white/20 rounded-xl hover:bg-gray-700/60 hover:border-yellow-400 transition flex flex-col shadow-xl"
    >
      <h3 className="text-2xl font-black mb-2 text-yellow-400 tracking-tight">{project.title}</h3>
      <p className="text-gray-300 text-sm mb-4 flex-grow">{project.description}</p>

      {/* Tech Stack Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tech.map((tech, i) => (
          <span
            key={i}
            className="px-3 py-1 text-xs font-mono bg-blue-500/20 text-blue-300 rounded-full border border-blue-400/50"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="mt-auto flex justify-between pt-4 border-t border-white/10">
        <Link
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-2 text-blue-400 font-bold text-base hover:text-blue-300 transition hover:translate-x-1"
        >
          <LinkIcon size={18} />
          <span>Live Demo</span>
        </Link>
        <Link
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-2 text-gray-400 font-bold text-base hover:text-white transition hover:scale-105"
        >
          <Github size={18} />
          <span>GitHub</span>
        </Link>
      </div>
    </motion.div>
  );
}


// --- Project Data ---
const projects = [
  {
    title: "Ietianswear (E-Commerce)",
    description:
      "Full-stack e-commerce platform built with Next.js, MongoDB, JWT Auth, Paytm integration, automatic emails, and admin dashboard.",
    tech: ["Next.js", "MongoDB", "Node.js", "Tailwind"],
    link: "https://ietianswear.netlify.app/",
    github: "https://github.com/bhanu-100/codeswear1",
  },
  {
    title: "CLC Project",
    description:
      "A college-level counseling web application to assist students in course selection and career guidance, Role-based access control implemented.",
    tech: ["React.js", "Spring Boot", "PostgreSQL", "JWT Auth"],
    link: "https://github.com/bhanu-100/NucleusTeq/tree/master/CollegeLevelCounselling_project",
    github: "https://github.com/bhanu-100/NucleusTeq/tree/master/CollegeLevelCounselling_project",
  },
  {
    title: "Online Chat App",
    description:
      "A real-time chat application with one-on-one and video chat features, built using React, Socket.io, and Node.js.",
    tech: ["React", "Vite", "Socket.io", "WebRTC", "Express.js"],
    link: "https://omegle-beta.vercel.app/",
    github: "https://github.com/bhanu-100/omegle",
  },
  {
    title: "LoFiList (Music App)",
    description:
      "A music streaming web app for lo-fi beats with playlist management, built using Spotify API, React, and Tailwind CSS.",
    tech: ["HTML", "JavaScript", "CSS"],
    link: "https://lofilist.netlify.app/",
    github: "https://github.com/bhanu-100/spotify",
  },
  {
    title: "Hotel Booking System",
    description:
      "A comprehensive hotel booking system with user authentication, room management, and booking features, built with MERN stack.",
    tech: ["React", "MongoDB","Spring Boot", "JavaScript"],
    link: "https://github.com/bhanu-100/Hotel_frontend_server",
    github: "https://github.com/bhanu-100/Hotel_frontend_server",
  },
  {
    title: "GYM Website",
    description:
      "A responsive gym website with modern design and smooth animations, built using React and Tailwind CSS.",
    tech: ["React.js", "Tailwind"],
    link: "https://fattofitfgym.netlify.app/",
    github: "https://github.com/bhanu-100/Gym",
  },
];


// --- Main Projects Component ---
export default function Projects() {
    
  // Custom styles for the high-contrast heading shadow
  const customStyles = `
    .brutalist-heading {
      color: #fff;
      text-shadow: 4px 4px 0 #facc15; /* yellow-400 */
    }
  `;

  return (
    <div className="min-h-screen bg-[#0a0f1f] py-20 font-inter">
      <style>{customStyles}</style>
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="brutalist-heading text-5xl sm:text-6xl font-black uppercase text-center mb-16 tracking-tighter"
        >
          Featured Projects
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}