"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio-data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Mail, MapPin } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 relative border-t border-white/5 bg-white/[0.02]">
      <div className="container mx-auto px-6">
        <SectionHeading>Get In Touch</SectionHeading>

        <div className="max-w-2xl mx-auto mt-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h3 className="text-3xl font-bold mb-6">Let&apos;s talk about your next project.</h3>
            <p className="text-gray-400 mb-10 leading-relaxed max-w-md mx-auto">
              Whether you have a question, a project idea, or just want to say hi, I&apos;ll try my best to get back to you!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <div className="flex items-center gap-4 text-left">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Email</p>
                  <a href={`mailto:${portfolioData.personal.email}`} className="text-white hover:text-primary transition-colors text-lg">
                    {portfolioData.personal.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4 text-left">
                <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Location</p>
                  <p className="text-white text-lg">Remote / Global</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-8 border-t border-white/5 text-center">
      <div className="container mx-auto px-6">
        <p className="text-gray-500 font-medium">
          {new Date().getFullYear()} {portfolioData.personal.name}. Designed & Built with Next.js & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
