"use client";

import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#0f172a] text-white">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full bg-black/40 backdrop-blur-lg border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            Bilal.dev
          </h1>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 text-sm">
            <a href="#about" className="hover:text-blue-400 transition">About</a>
            <a href="#skills" className="hover:text-blue-400 transition">Skills</a>
            <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
            <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
          </div>

          {/* Mobile Button */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-black/90 px-6 py-4 space-y-4">
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
            <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </div>
        )}
      </nav>

      <div className="px-6 md:px-20 pt-32">

        {/* HERO */}
        <section className="min-h-screen flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Bilal Shah
            </span>
          </h1>

          <p className="mt-6 text-gray-400 max-w-2xl">
            Full Stack Developer specializing in React, Next.js & .NET.
            I build scalable, modern and high-performance web applications.
          </p>

          <div className="mt-10 flex gap-6 flex-wrap justify-center">
            <a
              href="#projects"
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-105 transition transform"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="px-8 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition"
            >
              Hire Me
            </a>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-24 max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 text-center">About Me</h2>

          <p className="text-gray-400 text-center leading-relaxed">
            I am a passionate Full Stack Developer with hands-on experience
            building real-world applications including a Hospital Management
            System using .NET and property management platforms using React.
            I focus on clean code, performance, and modern UI design.
          </p>
        </section>

        {/* SKILLS */}
        <section id="skills" className="py-24">
          <h2 className="text-3xl font-bold text-center mb-12">Skills</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              "HTML",
              "CSS",
              "JavaScript",
              "React",
              "Next.js",
              ".NET",
              "MySQL",
              "Git & GitHub",
            ].map((skill) => (
              <div
                key={skill}
                className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl text-center hover:scale-105 transition transform"
              >
                {skill}
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="py-24">
          <h2 className="text-3xl font-bold text-center mb-12">Projects</h2>

          <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">

            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl hover:scale-105 transition">
              <h3 className="text-xl font-semibold mb-4">
                Hospital Management System
              </h3>
              <p className="text-gray-400">
                Developed using .NET with authentication, role management,
                database integration and full CRUD operations.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl hover:scale-105 transition">
              <h3 className="text-xl font-semibold mb-4">
                Real Estate Website
              </h3>
              <p className="text-gray-400">
                Built with React featuring property listing, filtering,
                responsive UI and optimized performance.
              </p>
            </div>

          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-24 text-center">
          <h2 className="text-3xl font-bold mb-6">Contact Me</h2>

          <p className="text-gray-400 mb-4">
            Interested in working together? Let's connect.
          </p>

          <a
            href="mailto:bs9615602@email.com"
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-105 transition transform inline-block"
          >
            Send Email
          </a>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-white/10 py-6 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Bilal Shah. All rights reserved.
        </footer>

      </div>
    </main>
  );
}