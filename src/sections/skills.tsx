"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { skills, categoryIcons } from "@/data/site-data";

const categories = ["All", "Frontend", "Backend", "Design", "Tools"];

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="relative py-24 lg:py-32">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(122,217,216,0.05), transparent 60%)",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal/5 border border-teal/10 text-teal text-xs tracking-wider uppercase mb-6">
            Skills & Expertise
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-heading mb-4">
            My <span className="text-teal">Toolkit</span>
          </h2>
          <p className="text-body max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-teal text-bg"
                  : "bg-card border border-border text-muted hover:text-heading hover:border-teal/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((skill, i) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: (i % 8) * 0.05 }}
                className="relative group"
              >
                <div className="absolute -inset-0.5 bg-teal/5 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative p-5 rounded-2xl bg-card border border-border group-hover:border-teal/30 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-teal/10 text-teal">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-heading">
                      {skill.name}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-bg-secondary overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="h-full rounded-full bg-gradient-to-r from-teal-secondary to-teal"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
