"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { certifications } from "@/data/site-data";
import { Award, ExternalLink } from "lucide-react";

export function CertificatesSection() {
  return (
    <section id="certifications" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal/5 border border-teal/10 text-teal text-xs tracking-wider uppercase mb-6">
            Achievements
          </div>

          <h2 className="text-4xl sm:text-5xl font-bold text-heading mb-4">
            Professional <span className="text-teal">Certificates</span>
          </h2>

          <p className="text-body max-w-2xl mx-auto">
            Certifications, achievements, and professional development milestones.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl border border-border bg-card hover:border-teal/30 transition-all duration-300">
                <a
                  href={cert.credentialUrl || cert.image}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="relative overflow-hidden">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      width={800}
                      height={600}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                      <ExternalLink className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    </div>
                  </div>
                </a>

                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Award className="w-5 h-5 text-teal" />
                    <span className="text-xs px-3 py-1 rounded-full bg-teal/10 text-teal">
                      {cert.period}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-heading mb-2">
                    {cert.title}
                  </h3>

                  <p className="text-body text-sm">
                    {cert.issuer}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}