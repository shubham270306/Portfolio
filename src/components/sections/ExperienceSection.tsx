"use client";

import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import GlassCard from "@/components/GlassCard";
import { achievements } from "@/data/portfolio";
import { motion } from "framer-motion";

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-32 px-4">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="Experience & Achievements"
          subtitle="Milestones that mark growth along the road"
          mileNumber="05"
        />

        {/* Milestone path */}
        <div className="relative">
          {/* Vertical road */}
          <div className="absolute left-8 md:left-12 top-0 bottom-0 w-0.5">
            <div
              className="absolute inset-0"
              style={{ background: "rgba(255, 179, 71, 0.12)" }}
            />
            <div
              className="absolute inset-0 animate-road-dash"
              style={{
                background: `repeating-linear-gradient(
                  to bottom,
                  rgba(255, 179, 71, 0.4) 0px,
                  rgba(255, 179, 71, 0.4) 10px,
                  transparent 10px,
                  transparent 20px
                )`,
              }}
            />
          </div>

          <div className="space-y-12">
            {achievements.map((achievement, index) => (
              <ScrollReveal
                key={achievement.id}
                animation="fadeRight"
                delay={index * 0.15}
              >
                <div className="relative flex items-start gap-6 md:gap-10 pl-2">
                  {/* Milestone marker */}
                  <div className="relative z-10 flex-shrink-0">
                    <motion.div
                      className="w-12 h-12 md:w-16 md:h-16 rounded-full glass-warm flex items-center justify-center text-xl md:text-2xl"
                      whileHover={{
                        scale: 1.15,
                        boxShadow: "0 0 30px rgba(255,179,71,0.4)",
                      }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {achievement.icon}
                    </motion.div>

                    {/* Pulse ring */}
                    <div className="absolute inset-0 rounded-full border border-sun-gold/20 animate-gentle-pulse" />
                  </div>

                  {/* Achievement card */}
                  <GlassCard className="flex-1" variant="warm">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-3">
                      <h3 className="heading-card text-warm-white">
                        {achievement.title}
                      </h3>
                      <span className="text-xs font-semibold text-sun-gold bg-sun-gold/10 px-3 py-1 rounded-full w-fit">
                        {achievement.date}
                      </span>
                    </div>

                    <p className="text-sm text-sunset-orange/80 font-medium mb-2">
                      {achievement.organization}
                    </p>

                    <p className="body-regular">{achievement.description}</p>
                  </GlassCard>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
