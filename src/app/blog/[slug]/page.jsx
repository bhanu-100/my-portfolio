import React from "react";
import Link from 'next/link';
import ReactMarkdown from "react-markdown";
import { getBlogBySlug } from "@/lib/getBlogBySlug";

export default async function BlogPage({ params }) {
  const { slug } = await params; // unwrap the promise as Next.js App Router expects
  const blog = getBlogBySlug(slug);

  return (
    
    <div className="min-h-screen bg-[#0a0f1f] text-white py-20 px-6 max-w-4xl mx-auto font-inter">
    {/* Home Link */}
      <Link
        href="/"
        className="inline-block mb-6 text-blue-400 font-semibold hover:text-blue-300"
      >
        ← Back to Home
      </Link>
      <h1 className="text-5xl font-bold mb-6">{blog.title}</h1>
      <p className="text-gray-400 mb-8">{blog.description}</p>

      {/* Markdown Content */}
      <div className="prose prose-invert max-w-none">
        <ReactMarkdown>{blog.content}</ReactMarkdown>
      </div>
    </div>
  );
}
