"use client";

import { motion } from "framer-motion";
import { education } from "@/data/site-data";
import { GraduationCap } from "lucide-react";

export function EducationSection() {
  return (
    <section id="education" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal/5 border border-teal/10 text-teal text-xs tracking-wider uppercase mb-6">
            Learning
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-heading mb-4">
            Education &{" "}
            <span className="text-teal">Certifications</span>
          </h2>
          <p className="text-body max-w-2xl mx-auto">
            My academic background and professional certifications
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="relative group"
            >
              <div className="absolute -inset-0.5 bg-teal/5 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative p-6 rounded-2xl bg-card border border-border group-hover:border-teal/30 transition-all duration-300 h-full">
                <div className="p-3 rounded-xl bg-teal/10 text-teal w-fit mb-4">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-heading mb-1">
                  {edu.degree}
                </h3>
                <p className="text-sm text-teal mb-2">{edu.institution}</p>
                <span className="inline-block px-3 py-1 text-xs rounded-full bg-teal/5 text-teal border border-teal/10 mb-3">
                  {edu.period}
                </span>
                <p className="text-sm text-body leading-relaxed">
                  {edu.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
