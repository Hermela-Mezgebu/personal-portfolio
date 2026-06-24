"use client";

import { siteConfig, navLinks, socialLinks } from "@/data/site-data";
import { GitBranch, Link2, Mail, MessageCircle } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  github: <GitBranch className="w-4 h-4" />,
  linkedin: <Link2 className="w-4 h-4" />,
  telegram: <MessageCircle className="w-4 h-4" />,
  mail: <Mail className="w-4 h-4" />,
};

export function Footer() {
  const scrollToSection = (href: string) => {
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-3 gap-8 items-start">
          <div>
            <button
              onClick={() => scrollToSection("#home")}
              className="text-2xl font-bold text-heading hover:text-teal transition-colors"
            >
              {siteConfig.initials}
            </button>
            <p className="mt-2 text-sm text-muted max-w-xs">
              {siteConfig.title}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-heading mb-4">
              Navigation
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-sm text-muted hover:text-teal transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-heading mb-4">
              Connect
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-card border border-border text-muted hover:text-teal hover:border-teal/30 transition-all duration-300"
                  aria-label={link.name}
                >
                  {iconMap[link.icon]}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted">
            &copy; 2026 {siteConfig.name}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
