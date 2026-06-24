"use client";

import { motion } from "framer-motion";
import { experiences } from "@/data/site-data";
import { Briefcase } from "lucide-react";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 lg:py-32">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 70% 50%, rgba(122,217,216,0.05), transparent 60%)",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal/5 border border-teal/10 text-teal text-xs tracking-wider uppercase mb-6">
            Career Path
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-heading mb-4">
            Work <span className="text-teal">Experience</span>
          </h2>
          <p className="text-body max-w-2xl mx-auto">
            My professional journey and the experiences that shaped me
          </p>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.title + exp.period}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.15 }}
                className="relative pl-20"
              >
                <div className="absolute left-4 top-1 w-9 h-9 rounded-full bg-card border border-border flex items-center justify-center z-10">
                  <Briefcase className="w-4 h-4 text-teal" />
                </div>

                <div className="p-6 rounded-2xl bg-card border border-border hover:border-teal/30 transition-all duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-lg font-semibold text-heading">
                        {exp.title}
                      </h3>
                      <p className="text-sm text-teal">{exp.company}</p>
                    </div>
                    <span className="px-3 py-1 text-xs rounded-full bg-teal/5 text-teal border border-teal/10 whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {exp.description.map((item, j) => (
                      <li key={j} className="text-sm text-body flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal/50 mt-1.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
