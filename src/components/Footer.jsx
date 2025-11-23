"use client";
import { motion } from "framer-motion";
// Replaced Reddit with MessageSquare to fix the import error.
import { Github, Linkedin, Mail, Instagram, MessageSquare, Facebook, Youtube } from 'lucide-react'; 

// Reusable Brutalist social icon link component
const BrutalistSocialLink = ({ href, Icon, label }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="p-3 border-4 border-yellow-400 bg-gray-900 text-yellow-400 transition-all duration-200 hover:bg-yellow-400 hover:text-gray-900 hover:shadow-[4px_4px_0_0_#fff] shadow-[2px_2px_0_0_#fff]"
    aria-label={label}
  >
    <Icon size={24} />
  </a>
);

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1 }}
      // High-contrast, sharp border on top
      className="bg-gray-900 text-white py-8 border-t-4 border-white shadow-[0_-4px_0_0_#fff]"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Copyright - Bold, primary text */}
        <p className="text-xl font-black uppercase tracking-wider mb-6">
          © {new Date().getFullYear()} Bhanu Pratap Singh
        </p>

        {/* Social Icons - High-contrast boxes with yellow accent */}
        <div className="flex justify-center flex-wrap gap-4 text-3xl my-6">
          
          {/* Existing Icons */}
          <BrutalistSocialLink
            href="https://github.com/bhanu-100"
            Icon={Github}
            label="GitHub Profile"
          />
          <BrutalistSocialLink
            href="https://www.linkedin.com/in/bhanu-pratap-singh-7b7841224/"
            Icon={Linkedin}
            label="LinkedIn Profile"
          />
          <BrutalistSocialLink
            href="mailto:bhanusinghx@gmail.com"
            Icon={Mail}
            label="Email Bhanu Pratap Singh"
          />

          {/* New Icons */}
          <BrutalistSocialLink
            href="https://www.instagram.com/bhanu_thakur_bt/"
            Icon={Instagram}
            label="Instagram Profile"
          />
          <BrutalistSocialLink
            // Using MessageSquare as a substitute for Reddit icon to fix the compilation error
            href="https://www.reddit.com/user/Lazy_Knowledge6509/"
            Icon={MessageSquare}
            label="Reddit Profile"
          />
          <BrutalistSocialLink
            href="https://www.facebook.com/profile.php?id=100009914970814"
            Icon={Facebook}
            label="Facebook Profile"
          />
          <BrutalistSocialLink
            href="https://www.youtube.com/channel/UCYrDGm0xNQpHwckfLC-dHCQ"
            Icon={Youtube}
            label="YouTube Channel"
          />
        </div>

        {/* Tech Stack Message */}
        <p className="text-sm text-gray-400 font-mono mt-8">
          [UTILITY] Crafted with {'</>'} in Next.js & Tailwind CSS
        </p>
      </div>
    </motion.footer>
  );
}