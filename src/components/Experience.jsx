"use client";
import { motion } from "framer-motion";

const experiences = [
  {
    role: "Backend Developer Intern",
    company: "XYZ Company",
    duration: "Jan 2024 – June 2024",
    details: [
      "Worked on real-time backend modules using Java, Spring Boot, and MySQL.",
      "Implemented REST APIs, JWT auth, and optimized SQL queries.",
      "Collaborated in code reviews, debugging, and microservice development.",
    ],
  },
  {
    role: "Full Stack Developer – Freelance",
    company: "Multiple Clients",
    duration: "2023 – Present",
    details: [
      "Built full-stack web apps using Next.js, MERN, & Spring Boot.",
      "Integrated payment gateways like Paytm & Razorpay.",
      "Deployed production-ready apps on Vercel & AWS.",
    ],
  },
  {
    role: "Open Source Contributor",
    company: "GitHub",
    duration: "2022 – Present",
    details: [
      "Contributed to projects involving JavaScript, React, and backend fixes.",
      "Improved documentation, UI components, and performance issues.",
    ],
  },
];

export default function Experience() {
  return (
    <section className="py-20 px-6 max-w-4xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold text-center mb-12"
      >
        Experience
      </motion.h2>

      <div className="relative border-l border-white/10 pl-6">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="mb-10"
          >
            {/* Dot */}
            <div className="absolute -left-3 w-6 h-6 bg-blue-600 rounded-full border-4 border-black"></div>

            <h3 className="text-2xl font-semibold">{exp.role}</h3>
            <p className="text-gray-400 text-sm mb-2">
              {exp.company} • {exp.duration}
            </p>

            <ul className="text-gray-300 list-disc ml-5">
              {exp.details.map((d, i) => (
                <li key={i} className="mb-1">{d}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
