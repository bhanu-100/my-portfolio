"use client";
import React from 'react';
import { motion } from "framer-motion";
import { BookOpen, Calendar, Tag } from 'lucide-react';
import Link from 'next/link'; // Use Next.js Link if possible

// --- BlogCard Component ---
function BlogCard({ title, description, slug, date, tags, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-gray-800/50 backdrop-blur-lg border border-white/10 p-6 rounded-xl transition hover:-translate-y-1 hover:border-blue-400/50 hover:shadow-2xl hover:shadow-blue-500/20 flex flex-col"
    >
      <div className="flex items-center text-sm text-gray-400 mb-3">
        <Calendar size={14} className="mr-2 text-yellow-400" />
        <p>{date}</p>
      </div>
      
      <h2 className="text-2xl font-bold text-white mb-2 leading-snug">{title}</h2>
      <p className="text-gray-300 text-base mb-4 flex-grow">{description}</p>

      <div className="flex flex-wrap gap-2 mb-4 pt-2 border-t border-white/5">
        <Tag size={14} className="text-yellow-400 mt-0.5" />
        {tags?.map((tag, i) => (
          <span
            key={i}
            className="text-xs px-2 py-0.5 bg-blue-500/20 text-blue-300 rounded-full font-mono"
          >
            {tag}
          </span>
        ))}
      </div>

      <Link
        href={`/blog/${slug}`}
        className="inline-flex items-center mt-3 text-blue-400 font-semibold hover:text-blue-300 transition group"
      >
        <BookOpen size={18} className="mr-2" />
        Read More
        <span className="ml-1 text-lg transition-transform group-hover:translate-x-1">→</span>
      </Link>
    </motion.div>
  );
}

// --- BlogList Component ---
function BlogList({ blogs }) {
  if (!blogs || blogs.length === 0) {
    return <p className="text-center text-gray-400 mt-8">No blogs available.</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
      {blogs.map((blog, index) => (
        <BlogCard
          key={index}
          index={index}
          title={blog.title}
          description={blog.description}
          slug={blog.slug}
          date={blog.date}
          tags={blog.tags}
        />
      ))}
    </div>
  );
}

// --- Main App Component ---
export default function App({ blogs }) {
  return (
    <div className="min-h-screen bg-[#0a0f1f] py-20 font-inter text-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-black text-center mb-4 tracking-tight"
        >
          Developer Insights
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center text-gray-400 text-lg mb-16 max-w-xl mx-auto"
        >
          A collection of thoughts, tutorials, and deep dives into the technologies I work with.
        </motion.p>
        
        <BlogList blogs={blogs} />
      </div>
    </div>
  );
}
