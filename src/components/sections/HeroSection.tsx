"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { personalInfo, stats } from "@/data/portfolio";

const Sun3D = dynamic(() => import("@/components/Sun3D"), { ssr: false });

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col overflow-hidden"
    >
      {/* 3D Sun — dimmed background element */}
      <div className="absolute inset-0 flex items-end justify-center pb-[15vh]">
        <div className="w-[600px] h-[600px] md:w-[800px] md:h-[800px]">
          <Sun3D />
        </div>
      </div>

      {/* Horizon line — road-style */}
      <div className="absolute bottom-[18vh] left-0 right-0">
        <div className="h-px bg-gradient-to-r from-transparent via-sun-gold/15 to-transparent" />
        {/* Highway dashed line */}
        <div className="road-line-horizontal mt-2 opacity-20" />
      </div>

      {/* Ground reflection */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[18vh]"
        style={{
          background:
            "linear-gradient(180deg, rgba(180,100,30,0.03) 0%, rgba(15,12,10,0.5) 50%, rgba(10,8,8,0.9) 100%)",
        }}
      />

      {/* Spacer to push content down */}
      <div className="flex-1" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto w-full">
        {/* Status badge */}
        <motion.div
          className="flex justify-center mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.2em] uppercase text-sun-gold bg-sun-gold/10 border border-sun-gold/20">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-gentle-pulse" />
            Currently en route
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          className="heading-hero text-glow mb-6"
          style={{ color: "#FFF8F0" }}
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          A portfolio built like a{" "}
          <span className="sunset-gradient-text">road trip.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-base md:text-lg text-soft-peach/70 font-light mb-2 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          {personalInfo.heroDescription}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          <a
            href="#education"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-amber-glow to-sunset-orange text-white font-semibold text-sm tracking-wide hover:shadow-[0_0_30px_rgba(255,140,0,0.4)] transition-all duration-500 hover:scale-105"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            Start the Journey
          </a>
          <a
            href="#projects"
            className="px-8 py-3 rounded-full border border-sun-gold/30 text-sun-gold font-semibold text-sm tracking-wide hover:bg-sun-gold/10 hover:border-sun-gold/50 transition-all duration-500"
          >
            View Projects
          </a>
        </motion.div>
      </div>

      {/* Spacer between content and stats */}
      <div className="flex-1" />

      {/* Stats Bar + Scroll Indicator — in normal flow at the bottom */}
      <motion.div
        className="relative z-10 flex flex-col items-center gap-5 pb-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.3 }}
      >
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex justify-center gap-8 md:gap-16">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.4 + i * 0.1 }}
              >
                <span
                  className="block text-2xl md:text-3xl font-black sunset-gradient-text"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {stat.display}
                </span>
                <span className="text-[0.65rem] md:text-xs font-semibold text-sun-gold/60 uppercase tracking-[0.15em]">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
        >
          <span className="text-warm-white/30 text-[0.6rem] tracking-[0.25em] uppercase font-medium">
            Scroll
          </span>
          <motion.svg
            className="w-4 h-4 text-sun-gold/40"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={2}
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </motion.svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
