"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, XCircle } from 'lucide-react';
// --- Status Toast Component ---
const StatusToast = ({ status, message, onClose }) => {
  let icon, color, title;

  switch (status) {
    case 'success':
      icon = <CheckCircle size={24} />;
      color = 'text-green-400 bg-green-900/50 border-green-400';
      title = 'Success!';
      break;
    case 'error':
      icon = <XCircle size={24} />;
      color = 'text-red-400 bg-red-900/50 border-red-400';
      title = 'Error!';
      break;
    default:
      return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 50, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className={`fixed bottom-5 right-5 p-4 rounded-lg shadow-2xl backdrop-blur-md border ${color} z-50 max-w-sm w-full`}
      role="alert"
    >
      <div className="flex items-center">
        <div className="mr-3 flex-shrink-0">
          {icon}
        </div>
        <div>
          <h4 className="text-lg font-bold">{title}</h4>
          <p className="text-sm text-gray-200">{message}</p>
        </div>
        <button onClick={onClose} className="ml-auto text-white/70 hover:text-white transition">
          <XCircle size={18} />
        </button>
      </div>
    </motion.div>
  );
};

// --- ContactForm Component ---
function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState(null); // 'sending', 'success', 'error'
  const [statusMessage, setStatusMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);
  setStatus("sending");
  setStatusMessage("Sending your message...");

  try {
    // Replace the simulated delay with a real API request
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form), // { name, email, message }
    });

    const data = await response.json();

    if (response.ok) {
      setStatus("success");
      setStatusMessage("Message sent successfully! I'll get back to you soon.");
      setForm({ name: "", email: "", message: "" });
    } else {
      throw new Error(data.error || "Failed to send message.");
    }
  } catch (error) {
    console.error("Submission error:", error);
    setStatus("error");
    setStatusMessage("Failed to send message. Please try again later.");
  } finally {
    setIsSubmitting(false);
    setTimeout(() => setStatus(null), 5000); // Clear status after 5 seconds
  }
};


  return (
    <div className="min-h-screen bg-[#0a0f1f] py-20 font-inter text-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-black text-center mb-4 tracking-tight text-white"
        >
          Let's Talk
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center text-gray-400 text-lg mb-16 max-w-xl mx-auto"
        >
          Have a project in mind or just want to chat? Fill out the form below and I will connect with you.
        </motion.p>
        
        {/* Form Container */}
        <motion.form
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          onSubmit={handleSubmit}
          className="max-w-xl mx-auto p-8 md:p-10 bg-gray-800/50 border border-white/10 rounded-2xl backdrop-blur-lg shadow-xl"
        >
          <h2 className="text-3xl font-bold text-white mb-6">Send a Message</h2>

          {/* Input Fields */}
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full mb-4 p-4 rounded-lg bg-gray-700/50 border border-white/10 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-gray-400 transition"
            required
            disabled={isSubmitting}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="w-full mb-4 p-4 rounded-lg bg-gray-700/50 border border-white/10 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-gray-400 transition"
            required
            disabled={isSubmitting}
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            className="w-full mb-6 p-4 rounded-lg bg-gray-700/50 border border-white/10 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-gray-400 transition resize-none"
            rows="5"
            required
            disabled={isSubmitting}
          />

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-4 rounded-xl text-white font-bold tracking-wider transition duration-300 flex items-center justify-center space-x-2 ${
              isSubmitting
                ? 'bg-blue-800/70 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/20'
            }`}
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {statusMessage}
              </>
            ) : (
              <>
                <Send size={20} />
                <span>Send Message</span>
              </>
            )}
          </button>
        </motion.form>
      </div>

      {/* Status Toast Notification */}
      <AnimatePresence>
        {(status === 'success' || status === 'error') && (
          <StatusToast 
            status={status} 
            message={statusMessage} 
            onClose={() => setStatus(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default ContactForm;