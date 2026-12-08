"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { stats, siteConfig } from "@/data/site-data";

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
        >
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal/5 border border-teal/10 text-teal text-xs tracking-wider uppercase">
              About Me
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-heading">
              Passionate About
              <br />
              <span className="text-teal">Creating Impact</span>
            </h2>
            <p className="text-body leading-relaxed">
              I am a passionate Full Stack Developer and UI/UX Designer dedicated
              to creating intuitive, accessible, and visually engaging digital
              experiences. I enjoy transforming ideas into responsive
              applications that solve real-world problems through thoughtful
              design and modern technology.
            </p>
            <p className="text-body leading-relaxed">
              My journey in tech started with curiosity about how websites work,
              which evolved into a deep passion for building things on the web.
              I specialize in React, Next.js, and TypeScript, while also
              designing beautiful interfaces with Figma.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href={siteConfig.resumeUrl}
                download
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border text-heading hover:border-teal/50 hover:text-teal transition-all duration-300"
              >
                <Download className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
                Download Resume
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="relative group"
              >
                <div className="absolute -inset-0.5 bg-teal/5 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative p-6 rounded-2xl bg-card border border-border group-hover:border-teal/30 transition-all duration-300">
                  <div className="text-4xl font-bold text-teal mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted">{stat.label}</div>
                </div>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="relative group"
            >
              <div className="absolute -inset-0.5 bg-teal/5 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative p-6 rounded-2xl bg-card border border-border group-hover:border-teal/30 transition-all duration-300">
                <div className="text-4xl font-bold text-teal mb-2">
                  Open
                </div>
                <div className="text-sm text-muted">Available for Opportunities</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
