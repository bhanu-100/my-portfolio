import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import BlogList from "@/components/BlogList";
import ContactForm from "@/components/ContactForm";
import { getAllBlogs } from "@/lib/getBlogs";

// In App Router, the default component can be async
export default async function Home() {
  const blogs = getAllBlogs();

  return (
    <main className="bg-gray-50 text-gray-900">

      {/* Hero Section */}
      <section id="home">
        <Hero />
      </section>

      {/* About Section */}
      <section id="about">
        <About />
      </section>

      {/* Skills Section */}
      <section id="skills">
        <Skills />
      </section>

      {/* Projects Section */}
      <section id="projects">
        <Projects />
      </section>

      {/* Blog Section */}
      <section id="blog">
        <BlogList blogs={blogs} />
      </section>

      {/* Contact Section */}
      <section id="contact">
        <ContactForm />
      </section>

    </main>
  );
}
