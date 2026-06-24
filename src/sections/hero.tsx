"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { siteConfig } from "@/data/site-data";

const codeSnippet = `const developer = {
  name: "Hermela Mezgebu",
  role: "Frontend Developer",
  skills: [
    "React",
    "Next.js",
    "TypeScript",
    "UI/UX"
  ],
  passion: "Design & Development",
  status: "Available for Opportunities"
};`;

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(122,217,216,0.12), transparent 60%), #0D1015",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal/5 border border-teal/10 text-teal text-xs tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
              {siteConfig.title}
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="text-heading">Building</span>
              <br />
              <span className="text-heading">Digital</span>
              <br />
              <span className="text-teal">Experiences</span>
              <br />
              <span className="text-heading">That Matter</span>
            </h1>

            <p className="text-lg text-body max-w-md leading-relaxed">
              {siteConfig.description}
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollToSection("projects")}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal text-bg font-medium hover:bg-teal-highlight transition-all duration-300"
              >
                View Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border text-heading hover:border-teal/50 hover:text-teal transition-all duration-300"
              >
                Get In Touch
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:flex justify-center"
          >
            <div className="animate-float">
              <div className="relative">
                <div className="absolute -inset-4 bg-teal/5 rounded-2xl blur-xl" />
                <div className="relative bg-card border border-border rounded-2xl p-6 shadow-2xl w-[420px]">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-3 h-3 rounded-full bg-red-500" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500" />
                    <span className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="ml-2 text-xs text-muted">developer.js</span>
                  </div>
                  <pre className="text-sm leading-relaxed overflow-x-auto">
                    <code>
                      {codeSnippet.split("\n").map((line, i) => (
                        <div key={i} className="whitespace-pre">
                          <span className="text-muted select-none mr-4">
                            {String(i + 1).padStart(2, " ")}
                          </span>
                          {line.includes("//") ? (
                            <>
                              <span className="text-muted italic">{line}</span>
                            </>
                          ) : line.includes('"') && !line.includes(":") ? (
                            <>
                              <span className="text-teal">{line.split('"')[0]}"</span>
                              <span className="text-yellow-400">
                                {line.split('"')[1]}
                              </span>
                              <span className="text-teal">"</span>
                              {line.split('"').slice(2).join('"')}
                            </>
                          ) : line.includes(":") && line.includes("Available") ? (
                            <>
                              <span className="text-purple-400">
                                {line.split(":")[0]}:
                              </span>
                              <span className="text-green-400">
                                {line.split(":")[1]}
                              </span>
                            </>
                          ) : line.includes(":") ? (
                            <>
                              <span className="text-purple-400">
                                {line.split(":")[0]}:
                              </span>
                              <span className="text-yellow-400">
                                {line.split(":")[1]}
                              </span>
                            </>
                          ) : (
                            <span className="text-heading">{line}</span>
                          )}
                        </div>
                      ))}
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
