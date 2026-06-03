"use client";

import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import { personalInfo } from "@/data/portfolio";
import { motion } from "framer-motion";
import { useState, FormEvent } from "react";

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // For demo purposes — would integrate with an email service
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const socialLinks = [
    {
      name: "LinkedIn",
      url: personalInfo.linkedin,
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      name: "GitHub",
      url: personalInfo.github,
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      ),
    },
    {
      name: "Email",
      url: `mailto:${personalInfo.email}`,
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
          />
        </svg>
      ),
    },
    {
      name: "Phone",
      url: `tel:${personalInfo.phone}`,
      icon: (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
          />
        </svg>
      ),
    },
  ];

  return (
    <section id="contact" className="relative py-32 px-4">
      {/* Setting sun near horizon */}
      <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none">
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px]"
          style={{
            background:
              "radial-gradient(ellipse at center bottom, rgba(255,140,0,0.15) 0%, rgba(232,84,62,0.08) 40%, transparent 70%)",
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="Get in Touch"
          subtitle="The road doesn't end here. Let's connect and keep driving."
          mileLabel="Destination"
        />

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact form */}
          <ScrollReveal animation="fadeLeft">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-warm-white/60 mb-2"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full px-5 py-3 rounded-xl glass text-warm-white placeholder-warm-white/30 focus:outline-none focus:ring-2 focus:ring-sun-gold/40 focus:border-sun-gold/40 transition-all duration-300"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-warm-white/60 mb-2"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="w-full px-5 py-3 rounded-xl glass text-warm-white placeholder-warm-white/30 focus:outline-none focus:ring-2 focus:ring-sun-gold/40 focus:border-sun-gold/40 transition-all duration-300"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-warm-white/60 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
                  className="w-full px-5 py-3 rounded-xl glass text-warm-white placeholder-warm-white/30 focus:outline-none focus:ring-2 focus:ring-sun-gold/40 focus:border-sun-gold/40 transition-all duration-300 resize-none"
                  placeholder="Tell me about your project or just say hello..."
                />
              </div>

              <motion.button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sun-gold to-amber-glow text-dark-surface font-bold text-sm tracking-wide shadow-[0_0_20px_rgba(255,179,71,0.2)] hover:shadow-[0_0_40px_rgba(255,179,71,0.4)] transition-shadow duration-500"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isSubmitted ? "✓ Message Sent!" : "Send Message"}
              </motion.button>
            </form>
          </ScrollReveal>

          {/* Contact info & social */}
          <ScrollReveal animation="fadeRight">
            <div className="flex flex-col justify-between h-full">
              {/* Info card */}
              <div className="glass-warm rounded-2xl p-8 mb-6">
                <h3
                  className="text-xl font-bold text-warm-white mb-4"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Let&apos;s build something amazing together
                </h3>
                <p className="body-regular mb-6">
                  I&apos;m always open to new opportunities, collaborations, and
                  interesting projects. Whether you have a question or just want to
                  say hi, feel free to reach out!
                </p>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3 text-warm-white/70">
                    <span className="text-sun-gold">📍</span>
                    {personalInfo.location}
                  </div>
                  <div className="flex items-center gap-3 text-warm-white/70">
                    <span className="text-sun-gold">✉️</span>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="hover:text-sun-gold transition-colors"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-warm-white/70">
                    <span className="text-sun-gold">📱</span>
                    <a
                      href={`tel:${personalInfo.phone}`}
                      className="hover:text-sun-gold transition-colors"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Resume download */}
              <ScrollReveal animation="fadeUp" delay={0.2}>
                <motion.a
                  href="#"
                  className="flex items-center justify-center gap-3 w-full px-6 py-4 rounded-xl glass-warm text-sun-gold font-semibold text-sm tracking-wide hover:bg-sun-gold/15 transition-all duration-300 mb-6"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  Download Resume
                </motion.a>
              </ScrollReveal>

              {/* Social icons */}
              <div>
                <p className="text-sm text-warm-white/40 mb-4 font-medium">
                  Find me on
                </p>
                <div className="flex gap-4">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-xl glass flex items-center justify-center text-warm-white/60 hover:text-sun-gold hover:bg-sun-gold/10 transition-all duration-300"
                      whileHover={{ scale: 1.1, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      aria-label={social.name}
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Inspirational quote */}
        <ScrollReveal animation="fadeUp" delay={0.3}>
          <div className="text-center mt-20 pt-12 border-t border-warm-white/5">
            <p className="text-lg md:text-xl text-warm-white/30 italic max-w-2xl mx-auto">
              {personalInfo.quote}
            </p>
          </div>
        </ScrollReveal>

        {/* Footer */}
        <div className="text-center mt-16">
          <p className="text-xs text-warm-white/20">
            © {new Date().getFullYear()} Shubham Ghodasara. Crafted with ❤️ and
            code.
          </p>
        </div>
      </div>
    </section>
  );
}
