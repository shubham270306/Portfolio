"use client";

import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import GlassCard from "@/components/GlassCard";
import { education } from "@/data/portfolio";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

function RoadConnector() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 md:-translate-x-px"
      initial={{ scaleY: 0, transformOrigin: "top" }}
      animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
      transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Road surface */}
      <div
        className="absolute inset-0 w-full"
        style={{
          background: "rgba(255, 179, 71, 0.15)",
        }}
      />
      {/* Center dashes */}
      <div
        className="absolute inset-0 w-full animate-road-dash"
        style={{
          background: `repeating-linear-gradient(
            to bottom,
            rgba(255, 179, 71, 0.5) 0px,
            rgba(255, 179, 71, 0.5) 12px,
            transparent 12px,
            transparent 24px
          )`,
        }}
      />
    </motion.div>
  );
}

export default function EducationSection() {
  return (
    <section id="education" className="relative py-32 px-4">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="The Journey"
          subtitle="Pit stops and milestones that shaped my path in technology"
          mileNumber="02"
          mileLabel="Mile 02 — Education"
        />

        {/* Road Timeline */}
        <div className="relative">
          <RoadConnector />

          <div className="space-y-16">
            {education.map((item, index) => (
              <div
                key={item.id}
                className={`relative flex flex-col md:flex-row items-start gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Road milestone marker */}
                <ScrollReveal
                  animation="scaleIn"
                  delay={0.1}
                  className="absolute left-3.5 md:left-1/2 md:-translate-x-1/2 z-10"
                >
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      item.current
                        ? "border-sun-gold bg-sun-gold shadow-[0_0_20px_rgba(255,179,71,0.6)]"
                        : "border-amber-glow/60 bg-dark-surface"
                    } transition-all duration-500`}
                  >
                    {item.current && (
                      <div className="w-2 h-2 rounded-full bg-dark-surface" />
                    )}
                  </div>
                </ScrollReveal>

                {/* Content card */}
                <div className="ml-16 md:ml-0 md:w-[calc(50%-2rem)]">
                  <ScrollReveal
                    animation={index % 2 === 0 ? "fadeLeft" : "fadeRight"}
                    delay={0.2}
                  >
                    <GlassCard variant="warm">
                      {/* Year badge */}
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-2xl">{item.icon}</span>
                        <span className="text-xs font-semibold text-sun-gold bg-sun-gold/10 px-3 py-1 rounded-full">
                          {item.year}
                        </span>
                        {item.current && (
                          <span className="text-xs font-semibold text-green-400 bg-green-400/10 px-3 py-1 rounded-full animate-gentle-pulse">
                            En Route
                          </span>
                        )}
                      </div>

                      {/* Qualification */}
                      <h3 className="heading-card text-warm-white mb-1">
                        {item.qualification}
                      </h3>

                      {/* Institute */}
                      <p className="text-soft-peach/70 text-sm mb-3">
                        {item.institute}
                      </p>

                      {/* Description */}
                      <p className="body-regular mb-4">{item.description}</p>

                      {/* Score */}
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 flex-1 rounded-full bg-warm-white/5 overflow-hidden">
                          <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-sun-gold to-sunset-orange"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${parseFloat(item.score) > 10 ? parseFloat(item.score) : parseFloat(item.score) * 10}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                          />
                        </div>
                        <span className="text-sm font-bold text-sun-gold min-w-fit">
                          {item.score}
                        </span>
                      </div>
                    </GlassCard>
                  </ScrollReveal>
                </div>

                {/* Spacer for opposite side */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
