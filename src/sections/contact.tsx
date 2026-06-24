"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { socialLinks, siteConfig } from "@/data/site-data";
import { Send, GitBranch, Link2, Mail, MessageCircle } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  github: <GitBranch className="w-5 h-5" />,
  linkedin: <Link2 className="w-5 h-5" />,
  telegram: <MessageCircle className="w-5 h-5" />,
  mail: <Mail className="w-5 h-5" />,
};

export function ContactSection() {
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      formData.subject || "Portfolio Contact"
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;
    window.open(mailto);
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32">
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
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal/5 border border-teal/10 text-teal text-xs tracking-wider uppercase mb-6">
            Get In Touch
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-heading mb-4">
            Let&apos;s <span className="text-teal">Connect</span>
          </h2>
          <p className="text-body max-w-2xl mx-auto">
            Have a project in mind or just want to say hello? I&apos;d love to hear from you
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-card border border-border text-heading placeholder:text-muted focus:outline-none focus:border-teal/50 transition-colors"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-card border border-border text-heading placeholder:text-muted focus:outline-none focus:border-teal/50 transition-colors"
                />
              </div>
              <input
                type="text"
                placeholder="Subject"
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl bg-card border border-border text-heading placeholder:text-muted focus:outline-none focus:border-teal/50 transition-colors"
              />
              <textarea
                placeholder="Your Message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl bg-card border border-border text-heading placeholder:text-muted focus:outline-none focus:border-teal/50 transition-colors resize-none"
              />
              <button
                type="submit"
                className="w-full group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-teal text-bg font-medium hover:bg-teal-highlight transition-all duration-300"
              >
                {sent ? (
                  "Message Sent!"
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-4"
          >
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-heading font-semibold mb-4">
                Connect With Me
              </h3>
              <div className="space-y-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted hover:text-teal hover:bg-teal/5 transition-all duration-300 group"
                  >
                    <span className="text-teal">{iconMap[link.icon]}</span>
                    <span className="text-sm">{link.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
