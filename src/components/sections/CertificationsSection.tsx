"use client";

import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import { certifications } from "@/data/portfolio";
import { motion } from "framer-motion";

export default function CertificationsSection() {
  return (
    <section id="certifications" className="relative py-32 px-4">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="Certifications"
          subtitle="Badges collected along the route"
          mileNumber="06"
        />

        <div className="grid md:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <ScrollReveal
              key={cert.id}
              animation="fadeUp"
              delay={index * 0.15}
            >
              <motion.div
                className="relative group h-full"
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {/* Background glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-sun-gold/10 to-sunset-orange/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl" />

                {/* Card */}
                <div className="relative h-full glass-warm rounded-2xl p-6 overflow-hidden transition-all duration-500 group-hover:sunset-border-glow-hover">
                  {/* Decorative corner glow */}
                  <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-sun-gold/5 group-hover:bg-sun-gold/10 transition-all duration-700" />

                  {/* Badge icon */}
                  <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-sun-gold/20 to-amber-glow/10 flex items-center justify-center mb-4">
                    <svg
                      className="w-6 h-6 text-sun-gold"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z"
                      />
                    </svg>
                  </div>

                  <h3 className="heading-card text-warm-white mb-2">
                    {cert.title}
                  </h3>

                  <p className="text-sm text-sun-gold/70 font-medium mb-1">
                    {cert.issuer}
                  </p>

                  <p className="text-xs text-warm-white/40 mb-4">{cert.date}</p>

                  <p className="body-regular text-sm">{cert.description}</p>

                  {/* Bottom decorative line */}
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sun-gold/20 to-transparent" />
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
